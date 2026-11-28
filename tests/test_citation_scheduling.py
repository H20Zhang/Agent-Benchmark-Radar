from contextlib import redirect_stderr
import io
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
from urllib.error import HTTPError, URLError

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import refresh_citations_safe as scheduled


class ScheduledCitationRefreshTests(unittest.TestCase):
    def test_rate_limit_is_explicit_deferred_refresh(self):
        before = (ROOT / "data/benchmarks.json").read_bytes()
        error = HTTPError("https://example.test", 429, "Rate limited", {}, None)
        output = io.StringIO()
        with patch.object(scheduled.updater, "_refresh_citations", side_effect=error), \
             patch.object(sys, "argv", ["refresh_citations_safe.py"]), \
             patch.object(scheduled.updater.subprocess, "run") as render, \
             redirect_stderr(output):
            self.assertEqual(0, scheduled.run())
        self.assertEqual(before, (ROOT / "data/benchmarks.json").read_bytes())
        render.assert_not_called()
        self.assertIn("no refresh completed", output.getvalue())

    def test_network_unavailable_does_not_fake_refresh(self):
        output = io.StringIO()
        with patch.object(scheduled.updater, "main", side_effect=URLError("timeout")), redirect_stderr(output):
            self.assertEqual(0, scheduled.run())
        self.assertIn("dates were retained", output.getvalue())

    def test_nontransient_and_schema_errors_remain_fatal(self):
        for error in (HTTPError("https://example.test", 403, "Forbidden", {}, None), RuntimeError("schema drift")):
            with self.subTest(error=type(error).__name__), patch.object(scheduled.updater, "main", side_effect=error):
                with self.assertRaises(type(error)):
                    scheduled.run()

    def test_success_passes_through(self):
        with patch.object(scheduled.updater, "main", return_value=0) as refresh:
            self.assertEqual(0, scheduled.run())
            refresh.assert_called_once()

    def test_staleness_warning_emitted_and_written_to_step_summary(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            registry = Path(tmpdir) / "benchmarks.json"
            summary = Path(tmpdir) / "step_summary.md"
            registry.write_text(
                json.dumps(
                    [
                        {
                            "id": "old-ok",
                            "citations": {
                                "count": 10,
                                "source": "semantic-scholar",
                                "updated_at": "2026-09-01",
                                "status": "ok",
                                "paper_id": "p1",
                                "url": "https://www.semanticscholar.org/paper/p1",
                            },
                        },
                        {
                            "id": "newer-unmatched",
                            "citations": {
                                "count": None,
                                "source": "semantic-scholar",
                                "updated_at": "2026-09-30",
                                "status": "unmatched",
                                "paper_id": None,
                                "url": None,
                            },
                        },
                    ]
                ),
                encoding="utf-8",
            )
            output = io.StringIO()
            with patch.dict(os.environ, {"GITHUB_STEP_SUMMARY": str(summary)}), redirect_stderr(output):
                report = scheduled.check_citation_staleness(registry, today="2026-10-01", max_age_days=21)

            self.assertTrue(report["stale"])
            self.assertEqual("2026-09-01", report["latest_updated_at"])
            self.assertEqual(30, report["age_days"])
            self.assertEqual(1, report["ok_count"])
            self.assertIn("::warning::Citation metadata is stale:", output.getvalue())
            self.assertTrue(summary.exists())
            summary_text = summary.read_text(encoding="utf-8")
            self.assertIn("Citation Refresh Staleness Warning", summary_text)
            self.assertIn("2026-09-01", summary_text)
            self.assertIn("30 days old", summary_text)

    def test_fresh_citations_emit_no_staleness_warning(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            registry = Path(tmpdir) / "benchmarks.json"
            summary = Path(tmpdir) / "step_summary.md"
            registry.write_text(
                json.dumps(
                    [
                        {
                            "id": "fresh-ok",
                            "citations": {
                                "count": 5,
                                "source": "openalex",
                                "updated_at": "2026-09-25",
                                "status": "ok",
                                "paper_id": "W123",
                                "url": "https://openalex.org/W123",
                            },
                        }
                    ]
                ),
                encoding="utf-8",
            )
            output = io.StringIO()
            with patch.dict(os.environ, {"GITHUB_STEP_SUMMARY": str(summary)}), redirect_stderr(output):
                report = scheduled.check_citation_staleness(registry, today="2026-10-01", max_age_days=21)

            self.assertFalse(report["stale"])
            self.assertEqual("2026-09-25", report["latest_updated_at"])
            self.assertEqual(6, report["age_days"])
            self.assertEqual("", output.getvalue())
            self.assertFalse(summary.exists())


if __name__ == "__main__":
    unittest.main()
