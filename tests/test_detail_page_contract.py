from pathlib import Path
import json
import subprocess
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1]


class DetailPageContractTest(unittest.TestCase):
    def setUp(self):
        self.records = json.loads(
            (ROOT / "data" / "benchmarks.json").read_text(encoding="utf-8")
        )

    def test_every_record_has_detail_page_baseline_fields(self):
        for item in self.records:
            with self.subTest(id=item.get("id")):
                for field in ("summary", "measurement_strength", "scale", "coverage_gap"):
                    self.assertIsInstance(item.get(field), str)
                    self.assertTrue(item[field].strip())
                for field in ("environment", "protocol", "confounders"):
                    self.assertIsInstance(item.get(field), list)
                    self.assertTrue(item[field])
                self.assertTrue(
                    any(
                        isinstance(url, str) and url.startswith("https://")
                        for url in (item.get("artifacts") or {}).values()
                    )
                )

    def test_existing_deep_notes_are_bilingual_pairs(self):
        notes = ROOT / "benchmarks"
        for path in notes.glob("*.md"):
            if path.name.endswith(".en.md"):
                counterpart = notes / path.name.replace(".en.md", ".md")
            else:
                counterpart = notes / path.name.replace(".md", ".en.md")
            with self.subTest(path=path.name):
                self.assertTrue(counterpart.exists())
                self.assertGreaterEqual(len(path.read_text(encoding="utf-8").strip()), 450)

    def test_standalone_renderer_lib_loads_benchmark_and_result_metadata(self):
        registry_module = ROOT / "scripts" / "lib" / "registry.mjs"
        results_module = ROOT / "scripts" / "lib" / "results.mjs"

        self.assertFalse((ROOT / "web").exists())
        self.assertTrue(registry_module.is_file())
        self.assertTrue(results_module.is_file())

        probe = (
            f"import {{ loadRegistry }} from {json.dumps(registry_module.as_uri())};"
            f"import {{ loadAllResultSets, presentResult }} from {json.dumps(results_module.as_uri())};"
            "const registry = loadRegistry();"
            "const results = loadAllResultSets();"
            "const sample = [...results.values()][0];"
            "const presented = presentResult(sample, 'en');"
            "console.log(JSON.stringify({"
            "  registryIds: registry.map((item) => item.id).sort(),"
            "  resultIds: [...results.keys()].sort(),"
            "  samplePresented: presented ? { score: presented.score, label: presented.label, scope: presented.scope } : null"
            "}));"
        )
        with tempfile.TemporaryDirectory() as unrelated_cwd:
            completed = subprocess.run(
                ["node", "--input-type=module", "-e", probe],
                cwd=unrelated_cwd,
                text=True,
                capture_output=True,
                check=False,
            )
        self.assertEqual(0, completed.returncode, completed.stderr)
        payload = json.loads(completed.stdout)
        expected_ids = sorted(item["id"] for item in self.records)
        self.assertEqual(expected_ids, payload["registryIds"])
        self.assertTrue(payload["resultIds"])
        self.assertTrue(set(payload["resultIds"]).issubset(set(expected_ids)))
        self.assertIsNotNone(payload["samplePresented"])
        self.assertTrue(payload["samplePresented"]["label"])
        self.assertTrue(payload["samplePresented"]["scope"])

    def test_detail_validator_is_part_of_ci(self):
        workflow = (ROOT / ".github" / "workflows" / "validate.yml").read_text(
            encoding="utf-8"
        )
        self.assertIn("python scripts/validate_detail_pages.py", workflow)


if __name__ == "__main__":
    unittest.main()
