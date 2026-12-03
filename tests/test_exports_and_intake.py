from __future__ import annotations

import copy
import csv
import io
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

import export_artifacts
import intake
import validate_reading
import verify_arxiv_dates


MOCK_ARXIV_SINGLE_XML = """<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xmlns:arxiv="http://arxiv.org/schemas/atom">
  <title type="html">ArXiv Query: id_list=2611.14765</title>
  <entry>
    <id>http://arxiv.org/abs/2611.14765v1</id>
    <updated>2026-11-12T10:00:00Z</updated>
    <published>2026-11-10T21:43:12Z</published>
    <title>SynthCorp: Event-Driven Enterprise
      Data-Agent Benchmarks</title>
    <summary>  We introduce SynthCorp, a provenance-audited benchmark generator
      for evaluating data agents across relational tables and documents.  </summary>
    <author><name>Ada Lovelace</name></author>
    <author><name>Alan Turing</name></author>
    <category term="cs.DB" scheme="http://arxiv.org/schemas/atom"/>
    <category term="cs.AI" scheme="http://arxiv.org/schemas/atom"/>
  </entry>
</feed>
"""

MOCK_ARXIV_BATCH_XML = """<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <id>http://arxiv.org/abs/2410.10813v2</id>
    <published>2024-10-14T17:55:01Z</published>
    <updated>2025-03-01T12:00:00Z</updated>
    <title>LongMemEval: Benchmarking Chat Assistants on Long-Term Interactive Memory</title>
  </entry>
  <entry>
    <id>http://arxiv.org/abs/2608.03451v1</id>
    <published>2026-08-04T09:12:30Z</published>
    <updated>2026-08-04T09:12:30Z</updated>
    <title>DataSpace: End-to-End Workspace Evaluation</title>
  </entry>
</feed>
"""


def _check_balanced_braces(text: str) -> bool:
    depth = 0
    escaped = False
    for ch in text:
        if escaped:
            escaped = False
            continue
        if ch == "\\":
            escaped = True
            continue
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth < 0:
                return False
    return depth == 0


class ExportArtifactsTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.benchmarks = json.loads((ROOT / "data" / "benchmarks.json").read_text(encoding="utf-8"))
        cls.freshness = json.loads((ROOT / "data" / "freshness.json").read_text(encoding="utf-8"))
        cls.recipes = json.loads((ROOT / "data" / "recipes.json").read_text(encoding="utf-8"))
        cls.opportunities = json.loads((ROOT / "data" / "opportunities.json").read_text(encoding="utf-8"))

    def test_export_artifacts_check_exits_zero(self) -> None:
        proc = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "export_artifacts.py"), "--check"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(0, proc.returncode, f"stdout={proc.stdout}\nstderr={proc.stderr}")

    def test_export_artifacts_check_fails_when_stale(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tmp_root = Path(tmp)
            shutil.copytree(ROOT / "data", tmp_root / "data")
            export_artifacts.write_artifacts(tmp_root)
            self.assertEqual([], export_artifacts.check_artifacts(tmp_root))

            # Mutate one generated artifact to simulate staleness.
            (tmp_root / "llms.txt").write_text("# Stale\n", encoding="utf-8", newline="\n")
            stale = export_artifacts.check_artifacts(tmp_root)
            self.assertEqual(["llms.txt (out of date)"], stale)

            proc = subprocess.run(
                [
                    sys.executable,
                    str(ROOT / "scripts" / "export_artifacts.py"),
                    "--check",
                    "--root",
                    str(tmp_root),
                ],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(1, proc.returncode)
            self.assertIn("llms.txt", proc.stderr)

    def test_bibtex_export_valid_and_complete(self) -> None:
        bib_path = ROOT / "exports" / "benchmarks.bib"
        raw = bib_path.read_bytes()
        self.assertNotIn(b"\r\n", raw, "exports/benchmarks.bib must use LF line endings")

        text = raw.decode("utf-8")
        self.assertTrue(_check_balanced_braces(text), "BibTeX file has unbalanced braces")

        entries = re.findall(r"^@(\w+)\{([^,]+),", text, flags=re.M)
        self.assertEqual(len(self.benchmarks), len(entries))
        self.assertGreaterEqual(len(entries), 160)

        keys = [key for _, key in entries]
        self.assertEqual(len(keys), len(set(keys)), "Duplicate BibTeX citation keys detected")

        entry_map = {key: etype for etype, key in entries}
        self.assertEqual("misc", entry_map["synthcorp2026"])
        self.assertEqual("inproceedings", entry_map["locomo2024"])
        self.assertIn("archivePrefix = {arXiv}", text)
        self.assertIn("eprint = {2611.14765}", text)
        self.assertIn(r"BrowseComp-Plus\_CM", text)

        escaped = export_artifacts.escape_bibtex(r"100% A&B_C #1 {x} $5 ~ ^ \end")
        self.assertIn(r"100\%", escaped)
        self.assertIn(r"A\&B\_C", escaped)
        self.assertIn(r"\#1", escaped)
        self.assertIn(r"\{x\}", escaped)
        self.assertIn(r"\textbackslash{}", escaped)
        self.assertTrue(_check_balanced_braces("{" + escaped + "}"))

    def test_csv_export_valid_and_complete(self) -> None:
        csv_path = ROOT / "exports" / "benchmarks.csv"
        raw = csv_path.read_bytes()
        self.assertNotIn(b"\r\n", raw, "exports/benchmarks.csv must use LF line endings")

        text = raw.decode("utf-8")
        rows = list(csv.reader(io.StringIO(text)))
        expected_header = list(export_artifacts.CSV_COLUMNS)
        self.assertEqual(expected_header, rows[0])
        self.assertEqual(len(self.benchmarks), len(rows) - 1)
        self.assertGreaterEqual(len(rows) - 1, 160)

        csv_ids = {row[0] for row in rows[1:]}
        expected_ids = {item["id"] for item in self.benchmarks}
        self.assertEqual(expected_ids, csv_ids)

        # Ensure real 0 citations stays "0" and None stays "".
        sample = [
            {
                "id": "zero-cit",
                "name": "ZeroCit",
                "area": "rag",
                "released": "2026-01-01",
                "evolution_role": "frontier",
                "importance": 3,
                "summary": "Zero citation test.",
                "citations": {"count": 0, "source": "semantic-scholar"},
                "artifacts": {"paper": "https://arxiv.org/abs/2601.00001"},
                "facet_assignments": {"evaluator": ["deterministic", "executable"]},
            }
        ]
        rendered = export_artifacts.render_csv(sample, {"zero-cit": {"summary": "零引用测试。"}})
        parsed = list(csv.reader(io.StringIO(rendered)))
        self.assertEqual("0", parsed[1][7])
        self.assertEqual("deterministic;executable", parsed[1][13])
        self.assertEqual("零引用测试。", parsed[1][15])

    def test_llms_txt_complete_and_structured(self) -> None:
        llms_path = ROOT / "llms.txt"
        raw = llms_path.read_bytes()
        self.assertNotIn(b"\r\n", raw, "llms.txt must use LF line endings")

        text = raw.decode("utf-8")
        self.assertTrue(text.startswith("# Agent Benchmark Radar\n"))
        self.assertIn(self.freshness["discovery_scan_at"], text)

        for item in self.benchmarks:
            self.assertIn(f"- {item['id']} | ", text)
        for recipe in self.recipes:
            self.assertIn(f"- {recipe['id']} | ", text)
        for opp in self.opportunities:
            self.assertIn(f"- {opp['id']} | ", text)


class IntakeScaffoldTest(unittest.TestCase):
    def test_parse_arxiv_atom(self) -> None:
        meta = intake.parse_arxiv_atom(MOCK_ARXIV_SINGLE_XML)
        self.assertEqual("2611.14765", meta["arxiv_id"])
        self.assertEqual("2026-11-10", meta["published_date"])
        self.assertEqual("2026-11-10T21:43:12Z", meta["published_utc"])
        self.assertEqual("SynthCorp: Event-Driven Enterprise Data-Agent Benchmarks", meta["title"])
        self.assertEqual(["Ada Lovelace", "Alan Turing"], meta["authors"])
        self.assertEqual(["cs.DB", "cs.AI"], meta["categories"])
        self.assertEqual("https://arxiv.org/abs/2611.14765v1", meta["abs_url"])
        self.assertEqual("https://arxiv.org/html/2611.14765v1", meta["html_url"])
        self.assertIn("provenance-audited benchmark generator", meta["abstract"])

    def test_normalize_arxiv_id(self) -> None:
        self.assertEqual("2611.14765", intake.normalize_arxiv_id("2611.14765"))
        self.assertEqual("2611.14765", intake.normalize_arxiv_id("https://arxiv.org/abs/2611.14765v2"))
        self.assertEqual("2611.14765", intake.normalize_arxiv_id("https://arxiv.org/pdf/2611.14765v1.pdf"))

    def test_build_scaffold_record_arxiv_and_non_arxiv(self) -> None:
        meta = intake.parse_arxiv_atom(MOCK_ARXIV_SINGLE_XML)
        fixed_now = datetime(2026, 11, 20, 8, 30, 0, tzinfo=timezone.utc)

        record = intake.build_scaffold_record(
            record_id="synthcorp-v2",
            area="data-agent",
            name="SynthCorp v2",
            paper_url=meta["abs_url"],
            released=meta["published_date"],
            published_utc=meta["published_utc"],
            full_text_url=meta["html_url"],
            code_url="https://github.com/example/synthcorp-v2",
            data_url="https://huggingface.co/datasets/example/synthcorp-v2",
            now_utc=fixed_now,
        )
        self.assertEqual("native_v2", record["time_provenance"])
        self.assertEqual("2026-11-10", record["first_public_at"])
        self.assertEqual("2026-11-10T21:43:12Z", record["published_at"])
        self.assertEqual("2026-11-20T08:30:00Z", record["first_seen_at"])
        self.assertEqual("2026-11-20T08:30:00Z", record["radar_published_at"])
        self.assertEqual("checked", record["release_date_evidence"]["first_public_at"]["status"])
        self.assertEqual("unmatched", record["citations"]["status"])
        self.assertIsNone(record["citations"]["count"])
        self.assertEqual([], validate_reading.validate_record_time_contract(record))

        # Non-arXiv calendar-day record uses published_at_precision per SCHEMA.md.
        non_arxiv = intake.build_scaffold_record(
            record_id="open-eval",
            area="rag",
            name="OpenEval",
            paper_url="https://example.org/open-eval",
            released="2026-11-15",
            published_utc=None,
            evidence_kind="primary-release",
            now_utc=fixed_now,
        )
        self.assertEqual("day", non_arxiv["published_at_precision"])
        self.assertEqual("2026-11-15", non_arxiv["published_at"])
        self.assertEqual([], validate_reading.validate_record_time_contract(non_arxiv))

    def test_build_note_templates_and_write_scaffold(self) -> None:
        fixed_now = datetime(2026, 11, 20, 8, 30, 0, tzinfo=timezone.utc)
        record = intake.build_scaffold_record(
            record_id="sample-bench",
            area="agent-memory",
            name="SampleBench",
            paper_url="https://arxiv.org/abs/2611.99999v1",
            released="2026-11-18",
            published_utc="2026-11-18T12:00:00Z",
            now_utc=fixed_now,
        )
        zh_stub = intake.build_zh_locale_stub(record)
        zh_note, en_note = intake.build_note_templates(record)

        for note in (zh_note, en_note):
            self.assertIn("<!-- RELEASE-REFERENCE:START -->", note)
            self.assertIn("<!-- RELEASE-REFERENCE:END -->", note)
            for block in ("reading", "method", "setup", "result-1", "limitations"):
                self.assertIn(f"<!-- EVIDENCE:{block}:START -->", note)
                self.assertIn(f"<!-- EVIDENCE:{block}:END -->", note)
            self.assertGreaterEqual(len(note), 450)

        with tempfile.TemporaryDirectory() as tmp:
            tmp_root = Path(tmp)
            (tmp_root / "data" / "locales" / "zh").mkdir(parents=True)
            (tmp_root / "benchmarks").mkdir()
            (tmp_root / "data" / "benchmarks.json").write_text("[]\n", encoding="utf-8", newline="\n")
            (tmp_root / "data" / "locales" / "zh" / "benchmarks.json").write_text("{}\n", encoding="utf-8", newline="\n")

            written = intake.write_scaffold(tmp_root, record, zh_stub, zh_note, en_note)
            self.assertEqual(4, len(written))
            for path in written:
                self.assertNotIn(b"\r\n", path.read_bytes())

            # Duplicate ID must be rejected.
            with self.assertRaises(ValueError):
                intake.write_scaffold(tmp_root, record, zh_stub, zh_note, en_note)


class VerifyArxivDatesTest(unittest.TestCase):
    def test_parse_arxiv_batch(self) -> None:
        parsed = verify_arxiv_dates.parse_arxiv_batch(MOCK_ARXIV_BATCH_XML)
        self.assertEqual({"2410.10813", "2608.03451"}, set(parsed.keys()))
        self.assertEqual("2024-10-14", parsed["2410.10813"]["v1_date"])
        self.assertEqual("https://arxiv.org/abs/2410.10813v1", parsed["2410.10813"]["v1_url"])
        self.assertEqual("2026-08-04", parsed["2608.03451"]["v1_date"])

    def test_find_candidates_skips_verified_and_non_arxiv(self) -> None:
        records = [
            {
                "id": "already-verified",
                "first_public_at": "2024-02-27",
                "artifacts": {"paper": "https://arxiv.org/abs/2402.17753"},
            },
            {
                "id": "needs-verify",
                "first_public_at": None,
                "artifacts": {"paper": "https://arxiv.org/abs/2410.10813"},
            },
            {
                "id": "acl-only",
                "first_public_at": None,
                "artifacts": {"paper": "https://aclanthology.org/2026.acl-long.100/"},
            },
        ]
        found = verify_arxiv_dates.find_candidates(records)
        self.assertEqual(1, len(found))
        self.assertEqual("needs-verify", found[0][0]["id"])
        self.assertEqual("2410.10813", found[0][1])

    def test_apply_verified_date_preserves_legacy_and_never_overwrites_verified(self) -> None:
        parsed = verify_arxiv_dates.parse_arxiv_batch(MOCK_ARXIV_BATCH_XML)

        legacy_record = {
            "id": "longmemeval",
            "released": "2024-10",
            "first_public_at": None,
            "publication_at": None,
            "data_release_at": None,
            "artifacts": {"paper": "https://arxiv.org/abs/2410.10813"},
            "release_date_evidence": {
                "legacy_recorded_at": {
                    "date": "2024-10",
                    "precision": "month",
                    "source": "https://arxiv.org/abs/2410.10813",
                    "status": "event-type-unclassified",
                }
            },
        }
        original_legacy = copy.deepcopy(legacy_record["release_date_evidence"]["legacy_recorded_at"])

        changed = verify_arxiv_dates.apply_verified_date(
            legacy_record,
            parsed["2410.10813"],
            verified_at="2026-11-28",
        )
        self.assertTrue(changed)
        self.assertEqual("2024-10-14", legacy_record["first_public_at"])
        self.assertEqual("2024-10-14", legacy_record["released"])
        self.assertEqual(
            original_legacy,
            legacy_record["release_date_evidence"]["legacy_recorded_at"],
            "legacy_recorded_at must be preserved verbatim",
        )
        self.assertEqual(
            {
                "source": "https://arxiv.org/abs/2410.10813v1",
                "precision": "day",
                "kind": "preprint-v1",
                "verified_at": "2026-11-28",
                "status": "checked",
            },
            legacy_record["release_date_evidence"]["first_public_at"],
        )

        # Explicit legacy_unknown record must keep published_at == released to stay valid.
        explicit_legacy = {
            "id": "dataspace",
            "released": "2026-08",
            "published_at": "2026-08",
            "first_seen_at": None,
            "radar_published_at": None,
            "time_provenance": "legacy_unknown",
            "map_delta": "early_signal",
            "first_public_at": None,
            "artifacts": {"paper": "https://arxiv.org/abs/2608.03451"},
            "release_date_evidence": {
                "legacy_recorded_at": {
                    "date": "2026-08",
                    "precision": "month",
                    "source": "https://arxiv.org/abs/2608.03451",
                    "status": "event-type-unclassified",
                }
            },
        }
        self.assertTrue(
            verify_arxiv_dates.apply_verified_date(
                explicit_legacy, parsed["2608.03451"], verified_at="2026-11-28"
            )
        )
        self.assertEqual("2026-08-04", explicit_legacy["published_at"])
        self.assertEqual([], validate_reading.validate_record_time_contract(explicit_legacy))

        # Already-verified record must NEVER be overwritten.
        snapshot = copy.deepcopy(legacy_record)
        self.assertFalse(
            verify_arxiv_dates.apply_verified_date(
                legacy_record,
                {"v1_date": "2020-01-01", "v1_url": "https://arxiv.org/abs/2410.10813v1"},
                verified_at="2026-11-28",
            )
        )
        self.assertEqual(snapshot, legacy_record)


class CommunityFilesTest(unittest.TestCase):
    def test_governance_files_exist_with_lf_line_endings(self) -> None:
        expected = [
            ROOT / "CONTRIBUTING.md",
            ROOT / ".github" / "PULL_REQUEST_TEMPLATE.md",
            ROOT / ".github" / "ISSUE_TEMPLATE" / "nominate-benchmark.yml",
            ROOT / ".github" / "ISSUE_TEMPLATE" / "correct-record.yml",
            ROOT / ".github" / "ISSUE_TEMPLATE" / "config.yml",
            ROOT / ".github" / "workflows" / "scout.yml",
        ]
        for path in expected:
            self.assertTrue(path.exists(), f"Missing file: {path}")
            raw = path.read_bytes()
            self.assertNotIn(b"\r\n", raw, f"CRLF detected in {path}")

        scout_text = (ROOT / ".github" / "workflows" / "scout.yml").read_text(encoding="utf-8")
        self.assertIn("contents: read", scout_text)
        self.assertIn("GITHUB_STEP_SUMMARY", scout_text)
        self.assertNotIn("git push", scout_text)
        self.assertNotIn("git commit", scout_text)


if __name__ == "__main__":
    unittest.main()
