from pathlib import Path
import json
import os
import re
import subprocess
import sys
import unittest
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from readme_contract import ID, table_block, validate, validate_timeline

LINK_RE = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")
ANCHOR_RE = re.compile(r'<a\s+id="([^"]+)"></a>')
HTML_COMMENT_RE = re.compile(r"<!--[\s\S]*?-->")


class ReadmePrimary(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.zh = (ROOT / "README.zh-CN.md").read_text(encoding="utf-8")
        cls.en = (ROOT / "README.md").read_text(encoding="utf-8")
        cls.tl_zh = (ROOT / "library/timeline.md").read_text(encoding="utf-8")
        cls.tl_en = (ROOT / "library/timeline.en.md").read_text(encoding="utf-8")
        cls.records = json.loads((ROOT / "data/benchmarks.json").read_text(encoding="utf-8"))

    def test_publication_is_deterministic_and_current(self):
        env = {**os.environ, "PYTHON": sys.executable}
        p = subprocess.run(
            ["node", str(ROOT / "scripts/render-readme.mjs"), "--check"],
            capture_output=True,
            text=True,
            env=env,
        )
        self.assertEqual(0, p.returncode, p.stdout + p.stderr)

    def test_missing_or_duplicate_rows_are_rejected(self):
        line = next(
            x
            for x in table_block(self.zh, "DIRECTORY:agent-memory").splitlines()
            if "&benchmark=" in x
        )
        self.assertTrue(validate(self.zh.replace(line, "", 1), self.en, self.records))
        self.assertTrue(
            validate(self.zh.replace(line, line + "\n" + line, 1), self.en, self.records)
        )

    def test_directory_links_preserve_language_and_identity(self):
        self.assertEqual([], validate(self.zh, self.en, self.records))
        for wrong in ("lang=zh&benchmark=locomo", "lang=en&benchmark=unknown"):
            edited = self.en.replace("lang=en&benchmark=locomo)", wrong + ")", 1)
            self.assertNotEqual(edited, self.en)
            self.assertTrue(validate(self.zh, edited, self.records))

    def test_date_uncertainty_cannot_be_erased(self):
        self.assertTrue(
            validate_timeline(self.tl_zh.replace("2026-09-01†", "2026-09-01", 1), self.tl_en, self.records)
        )

    def test_wrong_summary_is_rejected(self):
        locales = json.loads((ROOT / "data/locales/zh/benchmarks.json").read_text(encoding="utf-8"))
        target_summary = locales["locomo"]["summary"]
        self.assertIn(target_summary, self.tl_zh)
        self.assertTrue(
            validate_timeline(
                self.tl_zh.replace(target_summary, "这是错误描述", 1),
                self.tl_en,
                self.records,
            )
        )

    def test_wrong_language_note_is_rejected(self):
        self.assertIn("benchmarks/locomo.en.md", self.tl_en)
        self.assertTrue(
            validate_timeline(
                self.tl_zh,
                self.tl_en.replace("benchmarks/locomo.en.md", "benchmarks/locomo.md", 1),
                self.records,
            )
        )

    def test_direct_code_resource_cannot_be_removed(self):
        self.assertTrue(
            validate_timeline(
                self.tl_zh.replace(
                    "https://github.com/snap-research/locomo", "https://example.invalid"
                ),
                self.tl_en,
                self.records,
            )
        )

    def test_citations_do_not_confuse_zero_and_unknown(self):
        sample = next(
            (
                r["citations"]
                for r in self.records
                if r.get("citations", {}).get("status") == "ok"
                and (r["citations"].get("count") or 0) > 0
            ),
            None,
        )
        self.assertIsNotNone(sample, "Expected at least one non-zero verified citation")
        token = f"📚 [{sample['count']:,}]({sample['url']})"
        self.assertIn(token, self.tl_zh)
        self.assertTrue(
            validate_timeline(
                self.tl_zh.replace(token, f"📚 [0]({sample['url']})", 1),
                self.tl_en,
                self.records,
            )
        )
        unknown_sample = next(
            (r for r in self.records if r.get("citations", {}).get("status") != "ok"),
            None,
        )
        if unknown_sample is not None:
            area_sfx = {
                "agent-memory": "memory",
                "rag": "rag",
                "data-agent": "data",
                "coding-swe": "coding",
                "computer-use": "gui",
                "tool-workflow": "tool",
            }[unknown_sample["area"]]
            domain_zh = (ROOT / f"domains/{area_sfx}.zh-CN.md").read_text(encoding="utf-8")
            self.assertIn("📚 —", domain_zh)
            if "📚 —" in self.tl_zh:
                self.assertTrue(
                    validate_timeline(self.tl_zh.replace("📚 —", "📚 0", 1), self.tl_en, self.records)
                )

    def test_root_has_no_score_ranking_or_hidden_rows(self):
        for text in (self.zh, self.en):
            self.assertNotIn("<details", text)
            self.assertNotIn("```mermaid", text)
            self.assertNotIn("RESULT-SNAPSHOTS:START", text)
            self.assertNotIn("TABLE-FIRST:RECENT:START", text)

    def test_both_languages_keep_the_same_month_jumps(self):
        tl_zh_path = ROOT / "library/timeline.md"
        tl_en_path = ROOT / "library/timeline.en.md"
        self.assertTrue(tl_zh_path.is_file(), "Missing library/timeline.md")
        self.assertTrue(tl_en_path.is_file(), "Missing library/timeline.en.md")
        tl_zh = tl_zh_path.read_text(encoding="utf-8")
        tl_en = tl_en_path.read_text(encoding="utf-8")
        z = re.findall(r'id="month-([0-9-]+)"', tl_zh)
        e = re.findall(r'id="month-([0-9-]+)"', tl_en)
        self.assertTrue(z)
        self.assertEqual(z, e)
        self.assertEqual([], validate_timeline(tl_zh, tl_en, self.records))
        # Full By-Time timeline must contain every canonical benchmark exactly once
        all_ids = {r["id"] for r in self.records}
        for label, text in (("library/timeline.md", tl_zh), ("library/timeline.en.md", tl_en)):
            found = ID.findall(text)
            self.assertEqual(len(found), len(set(found)), f"Duplicate benchmark IDs in {label}")
            self.assertEqual(set(found), all_ids, f"Incomplete By-Time archive in {label}")

    def test_repo_is_not_mislabeled_as_paper(self):
        self.assertNotRegex(self.zh, r"\[论文\]\(https://github.com/[^)]+(?<!\.pdf)\)")
        self.assertNotRegex(self.zh, r"\[📄 论(?:&#8288;)?文\]\(https://github.com/[^)]+(?<!\.pdf)\)")
        self.assertNotRegex(self.zh, r"\[📄\]\(https://github.com/[^)]+(?<!\.pdf)\)")

    def test_awesome_directory_has_direct_comparison_and_contribution_links(self):
        self.assertTrue((ROOT / "agent.md").is_file())
        for lang, text in (("en", self.en), ("zh", self.zh)):
            with self.subTest(lang=lang):
                intro = table_block(text, "ONBOARDING")
                self.assertIn("# Awesome Agent Benchmarks ", intro)
                self.assertIn("[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)", intro)
                self.assertIn("[agent.md](agent.md)", intro)
                for tab in ("models", "methods"):
                    self.assertIn(f"?lang={lang}&tab={tab}&scores=1)", intro)
                for anchor in re.findall(r'<a id="(registry-[^"]+)"></a>', text):
                    self.assertIn(f"](#{anchor})", text.split("<!-- DIRECTORY:", 1)[0])

    def test_dual_theme_bilingual_svg_assets_exist_and_are_valid(self):
        suites = (
            "hero",
            "overview",
            "latest-radar",
            "landscape",
            "taxonomy-matrix",
            "model-matrix",
            "progress-dumbbell",
            "method-adoption",
        )
        expected = [
            f"assets/{kind}-{lang}-{theme}.svg"
            for kind in suites
            for lang in ("zh", "en")
            for theme in ("light", "dark")
        ]
        self.assertEqual(32, len(expected))
        for rel in expected:
            path = ROOT / rel
            with self.subTest(asset=rel):
                self.assertTrue(path.is_file(), f"Missing SVG asset: {rel}")
                raw = path.read_bytes()
                self.assertNotIn(b"\r\n", raw, f"CRLF detected in {rel}")
                text = raw.decode("utf-8")
                self.assertNotIn("<filter", text)
                self.assertNotIn("NaN", text)
                self.assertNotIn("undefined", text)
                ET.fromstring(text)

        picture_re = re.compile(r"<picture>[\s\S]*?</picture>")

        def assert_picture_embed(
            page_text: str, page_name: str, kind: str, lang: str, prefix: str = ""
        ):
            blocks = picture_re.findall(page_text)
            dark_ref = f"{prefix}assets/{kind}-{lang}-dark.svg"
            light_ref = f"{prefix}assets/{kind}-{lang}-light.svg"
            matched = [b for b in blocks if dark_ref in b and light_ref in b]
            self.assertTrue(
                matched,
                f"Expected <picture> embedding {dark_ref} and {light_ref} in {page_name}",
            )

        def assert_no_picture_embed(
            page_text: str, page_name: str, kind: str, lang: str, prefix: str = ""
        ):
            blocks = picture_re.findall(page_text)
            token = f"{prefix}assets/{kind}-{lang}-"
            matched = [b for b in blocks if token in b]
            self.assertFalse(
                matched,
                f"Did not expect <picture> embedding {token}* in {page_name}",
            )

        for kind in suites:
            assert_no_picture_embed(self.zh, "README.zh-CN.md", kind, "zh")
            assert_no_picture_embed(self.en, "README.md", kind, "en")
        self.assertFalse(
            (ROOT / "README.en.md").exists(),
            "Legacy README.en.md should not remain when README.md is English",
        )

        for lang, suffix in (("zh", ""), ("en", ".en")):
            matrix_suffix = ".zh-CN" if lang == "zh" else ""
            timeline_page = ROOT / f"library/timeline{suffix}.md"
            facet_page = ROOT / f"library/by-facet{suffix}.md"
            opp_page = ROOT / f"docs/opportunities{suffix}.md"
            model_matrix_page = ROOT / f"matrix/model-x-benchmark{matrix_suffix}.md"
            method_adoption_page = ROOT / f"matrix/method-adoption{matrix_suffix}.md"
            assert_picture_embed(
                timeline_page.read_text(encoding="utf-8"),
                f"library/timeline{suffix}.md",
                "latest-radar",
                lang,
                "../",
            )
            assert_picture_embed(
                facet_page.read_text(encoding="utf-8"),
                f"library/by-facet{suffix}.md",
                "taxonomy-matrix",
                lang,
                "../",
            )
            assert_picture_embed(
                opp_page.read_text(encoding="utf-8"),
                f"docs/opportunities{suffix}.md",
                "overview",
                lang,
                "../",
            )
            assert_picture_embed(
                opp_page.read_text(encoding="utf-8"),
                f"docs/opportunities{suffix}.md",
                "landscape",
                lang,
                "../",
            )
            model_matrix_text = model_matrix_page.read_text(encoding="utf-8")
            method_adoption_text = method_adoption_page.read_text(encoding="utf-8")
            assert_picture_embed(
                model_matrix_text,
                f"matrix/model-x-benchmark{matrix_suffix}.md",
                "model-matrix",
                lang,
                "../",
            )
            assert_picture_embed(
                method_adoption_text,
                f"matrix/method-adoption{matrix_suffix}.md",
                "method-adoption",
                lang,
                "../",
            )
            assert_picture_embed(
                method_adoption_text,
                f"matrix/method-adoption{matrix_suffix}.md",
                "progress-dumbbell",
                lang,
                "../",
            )

    def test_facet_and_opportunity_pages_exist_and_stay_in_sync(self):
        taxonomy = json.loads((ROOT / "data/taxonomy.json").read_text(encoding="utf-8"))
        opportunities = json.loads((ROOT / "data/opportunities.json").read_text(encoding="utf-8"))
        shifts = json.loads((ROOT / "data/frontier_shifts.json").read_text(encoding="utf-8"))
        genealogy = json.loads((ROOT / "data/genealogy.json").read_text(encoding="utf-8"))

        for lang, suffix in (("zh", ""), ("en", ".en")):
            matrix_suffix = ".zh-CN" if lang == "zh" else ""
            timeline_path = ROOT / f"library/timeline{suffix}.md"
            facet_path = ROOT / f"library/by-facet{suffix}.md"
            opp_path = ROOT / f"docs/opportunities{suffix}.md"
            model_matrix_path = ROOT / f"matrix/model-x-benchmark{matrix_suffix}.md"
            method_adoption_path = ROOT / f"matrix/method-adoption{matrix_suffix}.md"
            for page in (
                timeline_path,
                facet_path,
                opp_path,
                model_matrix_path,
                method_adoption_path,
            ):
                with self.subTest(page=str(page.relative_to(ROOT))):
                    self.assertTrue(page.is_file())
                    raw = page.read_bytes()
                    self.assertNotIn(b"\r\n", raw)
                    text = raw.decode("utf-8")
                    anchors = set(ANCHOR_RE.findall(text))
                    for target in LINK_RE.findall(HTML_COMMENT_RE.sub("", text)):
                        if target.startswith(("http://", "https://", "mailto:")):
                            continue
                        if target.startswith("#"):
                            self.assertIn(target[1:], anchors, f"Broken anchor {target}")
                            continue
                        file_part = target.split("#", 1)[0].split("?", 1)[0]
                        if file_part:
                            resolved = (page.parent / file_part).resolve()
                            self.assertTrue(resolved.exists(), f"Broken local link {target}")

            facet_text = facet_path.read_text(encoding="utf-8")
            for facet in taxonomy["facets"]:
                self.assertIn(f'<a id="facet-{facet["id"]}"></a>', facet_text)
                self.assertIn(facet["label"][lang], facet_text)

            opp_text = opp_path.read_text(encoding="utf-8")
            for shift in shifts:
                self.assertIn(shift["title"][lang], opp_text)
            for opp in opportunities:
                self.assertIn(f'<a id="opp-{opp["id"]}"></a>', opp_text)
                self.assertIn(opp["title"][lang], opp_text)
            for area in genealogy["areas"]:
                self.assertIn(area["thesis"][lang], opp_text)


if __name__ == "__main__":
    unittest.main()
