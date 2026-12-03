from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
HTML_COMMENT_RE = re.compile(r"<!--.*?-->", re.S)


class TableFirstReadmeContractTest(unittest.TestCase):
    def setUp(self):
        self.readmes = {
            "README.zh-CN.md": (ROOT / "README.zh-CN.md").read_text(encoding="utf-8"),
            "README.md": (ROOT / "README.md").read_text(encoding="utf-8"),
        }

    @staticmethod
    def _block(text: str, label: str) -> str:
        return text.split(f"<!-- {label}:START -->", 1)[1].split(f"<!-- {label}:END -->", 1)[0]

    def test_release_table_precedes_compact_benchmark_map(self):
        for language, text in self.readmes.items():
            with self.subTest(language=language):
                release = text.index('<a id="release-timeline"></a>')
                field_map = text.index('<a id="field-map"></a>')
                self.assertLess(release, field_map)
                self.assertNotIn("<details", text[release:field_map].lower())
                for heading in (
                    "## 最新条目深读",
                    "## 7 天 / 30 天：评价对象发生了什么变化",
                    "## 三个方向的演化",
                    "## 7 days / 30 days: What Changed in the Evaluation Object",
                    "## Three Areas",
                ):
                    self.assertNotIn(heading, text)

    def test_main_tables_use_one_what_it_tests_column(self):
        for language, text in self.readmes.items():
            with self.subTest(language=language):
                for label in (
                    "TABLE-FIRST:AREA:agent-memory",
                    "TABLE-FIRST:AREA:rag",
                    "TABLE-FIRST:AREA:data-agent",
                ):
                    block = self._block(text, label)
                    for line in block.splitlines():
                        visible = HTML_COMMENT_RE.sub("", line).strip()
                        if visible.startswith("|"):
                            self.assertTrue(visible.endswith("|"), (language, label, line))
                            self.assertEqual(
                                6,
                                len(visible.split("|")[1:-1]),
                                (language, label, line),
                            )
                    self.assertNotIn("相较以往", block)
                    self.assertNotIn("带来的变化", block)
                    self.assertNotIn("What changed", block)
                    self.assertNotIn("Why it changed the question", block)

        for rel in ("library/timeline.md", "library/timeline.en.md"):
            with self.subTest(timeline=rel):
                path = ROOT / rel
                self.assertTrue(path.is_file(), f"Missing timeline hub: {rel}")
                block = self._block(path.read_text(encoding="utf-8"), "TABLE-FIRST:RECENT")
                for line in block.splitlines():
                    visible = HTML_COMMENT_RE.sub("", line).strip()
                    if visible.startswith("|"):
                        self.assertTrue(visible.endswith("|"), (rel, "TABLE-FIRST:RECENT", line))
                        self.assertEqual(
                            6,
                            len(visible.split("|")[1:-1]),
                            (rel, "TABLE-FIRST:RECENT", line),
                        )
                self.assertNotIn("相较以往", block)
                self.assertNotIn("带来的变化", block)
                self.assertNotIn("What changed", block)
                self.assertNotIn("Why it changed the question", block)

    def test_each_map_area_has_an_accessible_capability_map(self):
        sections = (
            ("agent-memory", "benchmark-memory", "benchmark-rag"),
            ("rag", "benchmark-rag", "benchmark-data"),
            ("data-agent", "benchmark-data", "evaluation-frontiers"),
        )
        for filename in self.readmes:
            suffix = ".en" if filename == "README.md" else ""
            text = (ROOT / f"docs/reading-guide{suffix}.md").read_text(encoding="utf-8")
            for area, start_anchor, end_anchor in sections:
                with self.subTest(filename=filename, area=area):
                    start = text.index(f'<a id="{start_anchor}"></a>')
                    end = text.index(f'<a id="{end_anchor}"></a>', start)
                    section = text[start:end]
                    start_marker = f"<!-- CAPABILITY-MAP:{area}:START -->"
                    end_marker = f"<!-- CAPABILITY-MAP:{area}:END -->"
                    self.assertEqual(1, section.count(start_marker))
                    self.assertEqual(1, section.count(end_marker))
                    diagram = section.split(start_marker, 1)[1].split(end_marker, 1)[0]
                    self.assertEqual(1, diagram.count("```mermaid"))
                    self.assertEqual(1, diagram.count("flowchart TB"))
                    self.assertIn("accTitle:", diagram)
                    self.assertIn("accDescr:", diagram)
                    for stage in ("Foundation", "Transition", "Frontier"):
                        self.assertIn(stage, diagram)
                    self.assertNotIn("**主干：**", section)
                    self.assertNotIn("**Defining chain:**", section)

    def test_complete_area_tables_remain_in_main_readme(self):
        for language, text in self.readmes.items():
            with self.subTest(language=language):
                self.assertNotIn("TABLE-FIRST:RECENT:START", text)
                before_library = text[: text.index('<a id="library"></a>')]
                for area in ("agent-memory", "rag", "data-agent"):
                    self.assertIn(f"TABLE-FIRST:AREA:{area}:START", before_library)


if __name__ == "__main__":
    unittest.main()
