from pathlib import Path
import json
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
AREAS = (
    "agent-memory",
    "rag",
    "data-agent",
    "coding-swe",
    "computer-use",
    "tool-workflow",
)
AREA_SUFFIX = {
    "agent-memory": "memory",
    "rag": "rag",
    "data-agent": "data",
    "coding-swe": "coding",
    "computer-use": "gui",
    "tool-workflow": "tool",
}
ID_RE = re.compile(r"<!--\s*benchmark-id:([a-z0-9-]+)\s*-->")
HTML_COMMENT_RE = re.compile(r"<!--.*?-->", re.S)


class CitationProjectionTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = json.loads((ROOT / "data" / "benchmarks.json").read_text(encoding="utf-8"))
        cls.by_id = {record["id"]: record for record in cls.records}

    def test_every_record_has_auditable_citation_state(self):
        for record in self.records:
            with self.subTest(benchmark=record["id"]):
                citation = record.get("citations")
                self.assertIsInstance(citation, dict)
                self.assertIn(citation.get("source"), {"semantic-scholar", "openalex"})
                self.assertRegex(citation.get("updated_at", ""), r"^\d{4}-\d{2}-\d{2}$")
                self.assertIn(citation.get("status"), {"ok", "no-paper", "unmatched"})
                if citation.get("status") == "ok":
                    self.assertIsInstance(citation.get("count"), int)
                    self.assertGreaterEqual(citation["count"], 0)
                    self.assertTrue(citation.get("paper_id"))
                    self.assertTrue(citation.get("url"))
                else:
                    self.assertIsNone(citation.get("count"))

    def test_complete_area_tables_show_registry_counts(self):
        for filename in ("README.md", "README.zh-CN.md"):
            text = (ROOT / filename).read_text(encoding="utf-8")
            with self.subTest(filename=filename):
                self.assertIn("CITATION-META:START", text)
                registry_heading = text.index('<a id="all-benchmarks"></a>')
                citation_context = text.index("<!-- CITATION-META:START -->")
                first_registry = text.index('<a id="registry-memory"></a>')
                self.assertLess(registry_heading, citation_context)
                self.assertLess(citation_context, first_registry)

        for area in AREAS:
            sfx = AREA_SUFFIX[area]
            expected_ids = [record["id"] for record in self.records if record["area"] == area]
            for ext in (".md", ".zh-CN.md"):
                rel = f"domains/{sfx}{ext}"
                text = (ROOT / rel).read_text(encoding="utf-8")
                with self.subTest(page=rel):
                    block = text.split(f"<!-- DOMAIN-FULL:AREA:{area}:START -->", 1)[1].split(
                        f"<!-- DOMAIN-FULL:AREA:{area}:END -->", 1
                    )[0]
                    rows = [line for line in block.splitlines() if ID_RE.search(line)]
                    self.assertEqual(len(expected_ids), len(rows))
                    for line in rows:
                        identity = ID_RE.search(line).group(1)
                        cleaned = HTML_COMMENT_RE.sub("", line).strip()
                        cells = [cell.strip() for cell in cleaned.split("|")[1:-1]]
                        self.assertEqual(6, len(cells))
                        citation = self.by_id[identity]["citations"]
                        if citation["status"] == "ok":
                            self.assertIn(
                                f"📚 [{citation['count']:,}]({citation['url']})",
                                cells[2],
                            )
                        else:
                            self.assertIn("📚 —", cells[2])
                            self.assertNotIn("[0]", cells[2])


if __name__ == "__main__":
    unittest.main()
