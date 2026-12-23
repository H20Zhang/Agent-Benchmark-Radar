from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
SITE_URL = "https://h20zhang.github.io/awesome-agent-benchmarks/"
STANDALONE_LIB_MODULES = (
    "publication.mjs",
    "readme-localization.mjs",
    "registry.mjs",
    "release-time.mjs",
    "repository-path.mjs",
    "results.mjs",
)


class WebPublicationContractTest(unittest.TestCase):
    def test_pages_workflow_deploys_zero_build_explorer_only(self):
        text = (ROOT / ".github/workflows/pages.yml").read_text(encoding="utf-8")
        self.assertIn("workflow_dispatch", text)
        self.assertIn("actions/deploy-pages", text)
        self.assertIn("cp -R explorer data assets exports _site/", text)
        for forbidden in (
            "withastro/action",
            "npm run build",
            "npm ci",
            "web/",
        ):
            self.assertNotIn(forbidden, text)

    def test_validation_prioritizes_readme_without_a_website_build(self):
        text = (ROOT / ".github/workflows/validate.yml").read_text(encoding="utf-8")
        self.assertIn("node scripts/render-readme.mjs --check", text)
        self.assertIn("python scripts/validate_reading.py", text)
        self.assertNotIn("npm run build", text)
        self.assertNotIn("smoke-live.py", text)

    def test_directory_links_to_localized_explorer(self):
        for readme_name, suffix in (("README.zh-CN.md", ""), ("README.md", ".en")):
            text = (ROOT / readme_name).read_text(encoding="utf-8")
            self.assertIn(SITE_URL, text)
            for area in ("agent-memory", "rag", "data-agent"):
                self.assertIn(f"DIRECTORY:{area}:START", text)
            lang = "en" if suffix else "zh"
            self.assertIn(f"?lang={lang}&benchmark=locomo)", text)
            self.assertNotIn("<!-- benchmark-id:", text)

    def test_retired_web_directory_removed_and_renderer_lib_is_standalone(self):
        self.assertFalse((ROOT / "web").exists())
        lib_dir = ROOT / "scripts" / "lib"
        self.assertTrue(lib_dir.is_dir())
        for filename in STANDALONE_LIB_MODULES:
            module_path = lib_dir / filename
            with self.subTest(module=filename):
                self.assertTrue(module_path.is_file())
                source = module_path.read_text(encoding="utf-8")
                self.assertNotIn("web/", source)


if __name__ == "__main__":
    unittest.main()
