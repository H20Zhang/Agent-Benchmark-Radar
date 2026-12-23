"""Offline contracts for the benchmark-level refresh planner."""
import json
import tempfile
import unittest
from datetime import date
from pathlib import Path

from scripts.refresh_queue import plan_one, queue, uses


class RefreshQueueTests(unittest.TestCase):
    def setUp(self):
        self.b = {"id":"sample", "name":"Sample", "area":"rag", "importance":3,
                  "released":"2026-01-01", "citations":{"count":12}}
        self.ev = {"sota_checked_at":"2026-01-17", "saturation_pct":40}
        self.today = date(2026, 2, 20)

    def calc(self, *, b=None, ev=None, result=None, flagship=False):
        return plan_one(b or self.b, ev or self.ev, result, flagship, self.today)

    def test_counts_papers_once_across_models_and_tracks(self):
        def source(url, kind="method-paper"):
            return {"source":url, "source_kind":kind}
        tracks = [{"entries":[source("https://arxiv.org/abs/2601.12345v2"),
                              source("https://example.com/board", "official-leaderboard")]},
                  {"entries":[source("https://arxiv.org/pdf/2601.12345.pdf?download=1"),
                              source("https://aclanthology.org/2026.acl.1/"),
                              source("https://arxiv.org/abs/2505.22222")]}]
        b = self.b | {"artifacts":{"paper":"https://arxiv.org/pdf/2505.22222v3"}}
        self.assertEqual(uses(b, tracks), ["acl:2026.acl.1", "arxiv:2601.12345"])
        self.assertLess(self.calc(result=self.ev | {"tracks":tracks})["interval_days"],
                        self.calc()["interval_days"])

    def test_weights_and_slowdown(self):
        baseline = self.calc()["interval_days"]
        self.assertLess(self.calc(b=self.b | {"citations":{"count":1500}})["interval_days"], baseline)
        self.assertLess(self.calc(flagship=True)["interval_days"], baseline)
        self.assertLess(self.calc(ev=self.ev | {"tracking_status":"live"})["interval_days"], baseline)
        self.assertGreater(self.calc(b=self.b | {"released":"2020-01-01"})["interval_days"], baseline)
        nearly_done=self.calc(ev=self.ev | {"saturation_pct":99, "sota_check_cadence":"paused"})
        self.assertGreater(nearly_done["interval_days"], baseline)
        self.assertLessEqual(nearly_done["interval_days"], 180)
        self.assertIsNotNone(nearly_done["next_check"])

    def test_override_and_missing_check(self):
        self.assertEqual(self.calc(ev=self.ev | {"sota_check_override":"paused"})["status"], "paused")
        self.assertEqual(self.calc(ev=self.ev | {"sota_check_override":"weekly"})["interval_days"], 7)
        unknown=self.calc(result={"verified_at":"2026-02-19", "tracks":[]})
        self.assertEqual(unknown["status"], "unchecked")
        self.assertIsNone(unknown["checked_at"])

    def test_uses_real_check_date_even_when_scores_do_not_change(self):
        later=self.calc(result=self.ev | {"sota_checked_at":"2026-02-20", "tracks":[]})
        self.assertEqual(later["days_since_check"], 0)
        self.assertEqual(later["status"], "upcoming")

    def test_order_and_no_writes(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            data = root / "data"
            (data / "results").mkdir(parents=True)
            ids=["sample", "fresh", "new", "pause"]
            (data / "benchmarks.json").write_text(json.dumps([self.b | {"id":i} for i in ids]))
            ev = {"sample": self.ev, "fresh":self.ev,
                  "pause":self.ev | {"sota_check_override":"paused"}}
            (data / "eval-summary.json").write_text(json.dumps({"flagship_ids":{}, "benchmarks":ev}))
            result = data / "results/fresh.json"
            original = json.dumps({"benchmark_id":"fresh", "sota_checked_at":"2026-02-19", "tracks":[]})
            result.write_text(original)
            rows = queue(root, self.today)
            self.assertEqual([r["status"] for r in rows], ["unchecked","due","upcoming","paused"])
            self.assertEqual(result.read_text(), original)
            self.assertEqual(len(queue(root,self.today,area="rag",bid="new")),1)

