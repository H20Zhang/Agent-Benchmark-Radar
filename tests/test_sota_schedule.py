import json
from pathlib import Path
import subprocess
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

import sota_check_queue as scq


class SotaScheduleTests(unittest.TestCase):
    def test_saturated_default_pauses_unless_iconic_live_board(self):
        cad, ov = scq.determine_cadence(
            "ordinary-saturated-bench",
            saturation_tier="saturated",
            tracking_status="paper-snapshot",
            is_flagship=False,
            release_ref_status="release-best",
        )
        self.assertEqual("paused", cad)
        self.assertIsNone(ov)
        self.assertIsNone(scq.compute_next_check("2026-12-05", cad))

        cad2, ov2 = scq.determine_cadence(
            "spider-2",
            saturation_tier="saturated",
            tracking_status="live",
            is_flagship=True,
            release_ref_status="release-best",
        )
        self.assertEqual("quarterly", cad2)
        self.assertEqual("quarterly", ov2)
        self.assertEqual("2027-03-05", scq.compute_next_check("2026-12-05", cad2, stagger=False))

    def test_frontier_and_climbing_cadences_separate_live_flagship_from_static(self):
        cad_live, _ = scq.determine_cadence(
            "mle-bench",
            saturation_tier="climbing",
            tracking_status="live",
            is_flagship=True,
            release_ref_status="release-best",
        )
        self.assertEqual("biweekly", cad_live)

        cad_static, _ = scq.determine_cadence(
            "static-frontier-bench",
            saturation_tier="frontier",
            tracking_status="paper-snapshot",
            is_flagship=False,
            release_ref_status="release-best",
        )
        self.assertEqual("monthly", cad_static)

    def test_repository_sota_schedules_pass_check_and_due_query(self):
        check_proc = subprocess.run(
            [sys.executable, str(ROOT / "scripts/sota_check_queue.py"), "--check"],
            capture_output=True,
            text=True,
            cwd=ROOT,
        )
        self.assertEqual(0, check_proc.returncode, check_proc.stdout + check_proc.stderr)

        due_proc = subprocess.run(
            [sys.executable, str(ROOT / "scripts/sota_check_queue.py"), "--due-on", "2026-12-19", "--json"],
            capture_output=True,
            text=True,
            cwd=ROOT,
        )
        self.assertEqual(0, due_proc.returncode, due_proc.stdout + due_proc.stderr)
        payload = json.loads(due_proc.stdout)
        self.assertIn("total_due", payload)
        self.assertIn("paused", payload["cadence_totals"])
        self.assertGreater(payload["cadence_totals"]["paused"], 0)
        # No paused benchmark should ever appear in due_by_area
        for items in payload["due_by_area"].values():
            for item in items:
                self.assertNotEqual("paused", item["cadence"])


if __name__ == "__main__":
    unittest.main()
