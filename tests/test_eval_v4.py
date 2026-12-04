"""Contract tests for Agent-Benchmark-Radar v4 evaluation analytics, charts, matrices, and explorer."""
from __future__ import annotations

from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import unittest
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]

LINK_RE = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")
ANCHOR_RE = re.compile(r'<a\s+id="([^"]+)"></a>')
MODEL_ID_RE = re.compile(r"^[a-z0-9][a-z0-9.-]*$")
PICTURE_SRC_RE = re.compile(r'\b(?:src|srcset)="([^"]+)"')
CSS_EXTERNAL_IMPORT_RE = re.compile(
    r"@import\s+(?:url\(\s*)?['\"]?(?:https?:|//)",
    re.IGNORECASE,
)


def _reject_duplicate_json_keys(pairs: list[tuple[str, object]]) -> dict[str, object]:
    result: dict[str, object] = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Duplicate JSON key: {key!r}")
        result[key] = value
    return result


class _AssetTagCollector(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.scripts: list[str] = []
        self.links: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k.lower(): (v or "").strip() for k, v in attrs}
        if tag.lower() == "script" and attr_map.get("src"):
            self.scripts.append(attr_map["src"])
        elif tag.lower() == "link" and attr_map.get("href"):
            self.links.append(attr_map["href"])


class EvalV4ContractTests(unittest.TestCase):
    def test_models_catalog_schema_and_pure_lf(self) -> None:
        path = ROOT / "data/models.json"
        self.assertTrue(path.is_file(), "Missing data/models.json")
        raw = path.read_bytes()
        self.assertNotIn(b"\r\n", raw, "CRLF detected in data/models.json")

        data = json.loads(
            raw.decode("utf-8"),
            object_pairs_hook=_reject_duplicate_json_keys,
        )
        self.assertEqual(data.get("schema_version"), 1)

        matrix_groups = data.get("matrix_groups")
        self.assertIsInstance(matrix_groups, list)
        self.assertEqual(len(matrix_groups), 8, "Expected exactly 8 flagship matrix_groups")

        group_ids: list[str] = []
        for group in matrix_groups:
            self.assertIsInstance(group, dict)
            gid = group.get("id")
            self.assertIsInstance(gid, str)
            self.assertTrue(gid.strip())
            self.assertRegex(gid, MODEL_ID_RE)
            self.assertIsInstance(group.get("label"), str)
            self.assertTrue(group["label"].strip())
            self.assertIsInstance(group.get("family"), str)
            self.assertTrue(group["family"].strip())
            self.assertIsInstance(group.get("open_weights"), bool)
            group_ids.append(gid)
        self.assertEqual(len(group_ids), len(set(group_ids)), "Duplicate matrix_group IDs")

        valid_groups = set(group_ids) | {"other"}
        models = data.get("models")
        self.assertIsInstance(models, dict)
        self.assertGreaterEqual(len(models), 50, "Expected >= 50 canonical models in data/models.json")

        seen_aliases: dict[str, str] = {}
        for model_id, info in models.items():
            with self.subTest(model_id=model_id):
                self.assertRegex(model_id, MODEL_ID_RE)
                self.assertIsInstance(info, dict)
                self.assertIsInstance(info.get("display"), str)
                self.assertTrue(info["display"].strip())
                self.assertIsInstance(info.get("family"), str)
                self.assertTrue(info["family"].strip())
                self.assertIn(info.get("matrix_group"), valid_groups)
                self.assertIsInstance(info.get("open_weights"), bool)

                aliases = info.get("aliases")
                self.assertIsInstance(aliases, list)
                self.assertTrue(aliases, f"{model_id}: aliases must be non-empty")
                for alias in aliases:
                    self.assertIsInstance(alias, str)
                    norm = (
                        alias.replace("\u2013", "-")
                        .replace("\u2014", "-")
                        .replace("\u2212", "-")
                        .strip()
                    )
                    self.assertTrue(norm, f"{model_id}: empty alias")
                    low = norm.lower()
                    if low in seen_aliases:
                        self.assertEqual(
                            seen_aliases[low],
                            model_id,
                            f"Ambiguous alias {alias!r} shared by {seen_aliases[low]!r} and {model_id!r}",
                        )
                    else:
                        seen_aliases[low] = model_id

    def test_normalize_results_check_exits_zero(self) -> None:
        proc = subprocess.run(
            [sys.executable, str(ROOT / "scripts/normalize_results.py"), "--all", "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
            timeout=60,
        )
        self.assertEqual(0, proc.returncode, proc.stdout + proc.stderr)

    def test_snapshot_compatibility_ranks_only_preregistered_nq_400(self) -> None:
        benchmark_id = "snapshot-compatibility-audit"
        canonical = json.loads((ROOT / "data/results" / f"{benchmark_id}.json").read_text())
        tracks = {track["track_id"]: track for track in canonical["tracks"]}
        primary = next(track for track in tracks.values() if track["primary"])
        self.assertEqual([entry["id"] for entry in primary["entries"]], ["nq-400-deepseek-v4-flash"])
        replication = tracks["nq-100-post-hoc-replication"]
        self.assertFalse(replication["primary"])
        self.assertNotEqual(primary["split"], replication["split"])
        self.assertEqual(replication["entries"][0]["score"], 8.75)

        row = json.loads((ROOT / "data/eval-summary.json").read_text())["benchmarks"][benchmark_id]
        for winner in (row["best_recorded"], row["sota_by_group"]["deepseek"]):
            self.assertEqual(winner["model_id"], "deepseek-v4-flash")
            self.assertEqual(winner["score"], 10.25)
        self.assertNotIn("deepseek-v4-pro", row["sota_by_model"])

    def test_build_eval_index_check_and_summary_contract(self) -> None:
        proc = subprocess.run(
            [sys.executable, str(ROOT / "scripts/build_eval_index.py"), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
            timeout=60,
        )
        self.assertEqual(0, proc.returncode, proc.stdout + proc.stderr)

        summary_path = ROOT / "data/eval-summary.json"
        self.assertTrue(summary_path.is_file(), "Missing data/eval-summary.json")
        raw = summary_path.read_bytes()
        self.assertNotIn(b"\r\n", raw, "CRLF detected in data/eval-summary.json")

        summary = json.loads(raw.decode("utf-8"))
        self.assertEqual(summary.get("schema_version"), 4)

        totals = summary.get("totals") or {}
        self.assertGreaterEqual(totals.get("benchmarks_with_results", 0), 145)
        self.assertGreaterEqual(totals.get("unique_models", 0), 50)
        self.assertGreaterEqual(totals.get("benchmarks_with_charts", 0), 100)
        self.assertEqual(len(summary.get("matrix_groups") or []), 8)

        registry = json.loads((ROOT / "data/benchmarks.json").read_text(encoding="utf-8"))
        self.assertEqual(totals.get("benchmarks"), len(registry))
        benchmarks_map = summary.get("benchmarks") or {}
        self.assertEqual(set(benchmarks_map), {item["id"] for item in registry})
        self.assertEqual(
            totals.get("benchmarks_with_charts"),
            sum(1 for bm in benchmarks_map.values() if bm.get("has_chart")),
        )

        valid_tiers = ("frontier", "climbing", "saturated", "unbounded")
        sat_tiers = totals.get("saturation_tiers")
        self.assertIsInstance(sat_tiers, dict)
        self.assertEqual(set(sat_tiers.keys()), set(valid_tiers))
        self.assertGreaterEqual(sum(sat_tiers.values()), 160)
        self.assertEqual(sum(sat_tiers.values()), len(registry))

        observed_tiers = {tier: 0 for tier in valid_tiers}
        for bid, bm in benchmarks_map.items():
            with self.subTest(benchmark=bid):
                self.assertIn("saturation_pct", bm)
                self.assertIn("saturation_tier", bm)
                tier = bm["saturation_tier"]
                pct = bm["saturation_pct"]
                self.assertIn(tier, valid_tiers)
                observed_tiers[tier] += 1
                if tier == "unbounded":
                    self.assertIsNone(pct)
                else:
                    self.assertIsInstance(pct, (int, float))
                    self.assertGreaterEqual(pct, 0.0)
                    self.assertLessEqual(pct, 100.0)
                    if tier == "frontier":
                        self.assertLess(pct, 50.0)
                    elif tier == "climbing":
                        self.assertGreaterEqual(pct, 50.0)
                        self.assertLess(pct, 80.0)
                    else:
                        self.assertGreaterEqual(pct, 80.0)
        self.assertEqual(sat_tiers, observed_tiers)

        claimprobe = benchmarks_map.get("claimprobe")
        self.assertIsInstance(claimprobe, dict)
        self.assertEqual(
            (claimprobe.get("primary_track") or {}).get("direction"),
            "lower",
        )
        self.assertIsNotNone(claimprobe.get("saturation_pct"))

    def test_render_benchmark_charts_check_and_all_svgs_valid(self) -> None:
        env = {**os.environ, "PYTHON": sys.executable}
        proc = subprocess.run(
            ["node", str(ROOT / "scripts/render-benchmark-charts.mjs"), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
            env=env,
            timeout=120,
        )
        self.assertEqual(0, proc.returncode, proc.stdout + proc.stderr)

        summary = json.loads((ROOT / "data/eval-summary.json").read_text(encoding="utf-8"))
        chartable_ids = sorted(
            bm["id"]
            for bm in (summary.get("benchmarks") or {}).values()
            if bm and bm.get("has_chart")
        )
        self.assertGreaterEqual(len(chartable_ids), 100)

        charts_dir = ROOT / "assets/charts"
        self.assertTrue(charts_dir.is_dir(), "Missing assets/charts directory")
        svg_paths = sorted(charts_dir.glob("*.svg"))
        expected_names = {
            f"{bid}-{theme}.svg" for bid in chartable_ids for theme in ("light", "dark")
        }
        actual_names = {p.name for p in svg_paths}
        self.assertEqual(actual_names, expected_names)

        for svg_path in svg_paths:
            with self.subTest(chart=svg_path.name):
                raw = svg_path.read_bytes()
                self.assertNotIn(b"\r\n", raw, f"CRLF detected in {svg_path.name}")
                text = raw.decode("utf-8")
                self.assertNotIn("<filter", text)
                self.assertNotIn("NaN", text)
                self.assertNotIn("undefined", text)
                ET.fromstring(text)

    def test_explorer_static_assets_pure_lf_and_zero_external_cdn(self) -> None:
        explorer_files = (
            "explorer/index.html",
            "explorer/style.css",
            "explorer/app.js",
            "explorer/README.md",
        )
        for rel in explorer_files:
            path = ROOT / rel
            with self.subTest(file=rel):
                self.assertTrue(path.is_file(), f"Missing explorer file: {rel}")
                raw = path.read_bytes()
                self.assertTrue(len(raw) > 0, f"Empty explorer file: {rel}")
                self.assertNotIn(b"\r\n", raw, f"CRLF detected in {rel}")

        index_path = ROOT / "explorer/index.html"
        collector = _AssetTagCollector()
        collector.feed(index_path.read_text(encoding="utf-8"))
        for src in collector.scripts:
            self.assertFalse(
                src.lower().startswith(("http://", "https://", "//")),
                f"External CDN <script> forbidden in explorer/index.html: {src}",
            )
            if not src.lower().startswith("data:"):
                file_part = src.split("#", 1)[0].split("?", 1)[0]
                self.assertTrue(
                    (index_path.parent / file_part).resolve().is_file(),
                    f"Broken local <script> src in explorer/index.html: {src}",
                )
        for href in collector.links:
            self.assertFalse(
                href.lower().startswith(("http://", "https://", "//")),
                f"External CDN <link> forbidden in explorer/index.html: {href}",
            )
            if not href.lower().startswith("data:"):
                file_part = href.split("#", 1)[0].split("?", 1)[0]
                self.assertTrue(
                    (index_path.parent / file_part).resolve().is_file(),
                    f"Broken local <link> href in explorer/index.html: {href}",
                )

        css_text = (ROOT / "explorer/style.css").read_text(encoding="utf-8")
        self.assertIsNone(
            CSS_EXTERNAL_IMPORT_RE.search(css_text),
            "External CDN @import forbidden in explorer/style.css",
        )

    def test_matrix_pages_exist_pure_lf_and_valid_local_links(self) -> None:
        matrix_pages = (
            "matrix/model-x-benchmark.md",
            "matrix/model-x-benchmark.zh-CN.md",
            "matrix/method-adoption.md",
            "matrix/method-adoption.zh-CN.md",
            "views/frontier.md",
            "views/frontier.zh-CN.md",
            "views/most-tested.md",
            "views/most-tested.zh-CN.md",
        )
        for rel in matrix_pages:
            page = ROOT / rel
            with self.subTest(page=rel):
                self.assertTrue(page.is_file(), f"Missing matrix page: {rel}")
                raw = page.read_bytes()
                self.assertTrue(len(raw) > 0, f"Empty matrix page: {rel}")
                self.assertNotIn(b"\r\n", raw, f"CRLF detected in {rel}")
                text = raw.decode("utf-8")
                anchors = set(ANCHOR_RE.findall(text))
                for target in LINK_RE.findall(text):
                    if target.startswith(("http://", "https://", "mailto:")):
                        continue
                    if target.startswith("#"):
                        self.assertIn(target[1:], anchors, f"Broken anchor {target} in {rel}")
                        continue
                    file_part = target.split("#", 1)[0].split("?", 1)[0]
                    if file_part:
                        resolved = (page.parent / file_part).resolve()
                        self.assertTrue(resolved.exists(), f"Broken local link {target} in {rel}")
                for asset_ref in PICTURE_SRC_RE.findall(text):
                    if asset_ref.startswith(("http://", "https://", "data:")):
                        continue
                    resolved = (page.parent / asset_ref).resolve()
                    self.assertTrue(resolved.is_file(), f"Broken embedded image {asset_ref} in {rel}")

        # Verify pre-filtered Frontier view matches eval-summary frontier tier count and ascending saturation order
        summary = json.loads((ROOT / "data/eval-summary.json").read_text(encoding="utf-8"))
        bms = summary["benchmarks"]
        expected_frontier = {bid for bid, b in bms.items() if b.get("saturation_tier") == "frontier"}
        bm_id_re = re.compile(r"<!--\s*benchmark-id:([a-z0-9-]+)\s*-->")
        for rel in ("views/frontier.md", "views/frontier.zh-CN.md"):
            found = bm_id_re.findall((ROOT / rel).read_text(encoding="utf-8"))
            self.assertEqual(len(found), len(set(found)), f"Duplicate IDs in {rel}")
            self.assertEqual(set(found), expected_frontier, f"Frontier filter mismatch in {rel}")
            sats = [float(bms[bid]["saturation_pct"]) for bid in found]
            self.assertEqual(sats, sorted(sats), f"Frontier view not sorted lowest-saturation-first in {rel}")

    def test_timeline_pages_exist_pure_lf_and_valid_recent_blocks(self) -> None:
        if str(ROOT / "scripts") not in sys.path:
            sys.path.insert(0, str(ROOT / "scripts"))
        from readme_contract import validate_timeline

        timeline_pages = ("library/timeline.md", "library/timeline.en.md")
        texts: dict[str, str] = {}
        for rel in timeline_pages:
            page = ROOT / rel
            with self.subTest(page=rel):
                self.assertTrue(page.is_file(), f"Missing timeline page: {rel}")
                raw = page.read_bytes()
                self.assertTrue(len(raw) > 0, f"Empty timeline page: {rel}")
                self.assertNotIn(b"\r\n", raw, f"CRLF detected in {rel}")
                text = raw.decode("utf-8")
                texts[rel] = text
                self.assertEqual(1, text.count("<!-- TABLE-FIRST:RECENT:START -->"))
                self.assertEqual(1, text.count("<!-- TABLE-FIRST:RECENT:END -->"))
                anchors = set(ANCHOR_RE.findall(text))
                visible = re.sub(r"<!--[\s\S]*?-->", "", text)
                for target in LINK_RE.findall(visible):
                    if target.startswith(("http://", "https://", "mailto:")):
                        continue
                    if target.startswith("#"):
                        self.assertIn(target[1:], anchors, f"Broken anchor {target} in {rel}")
                        continue
                    file_part = target.split("#", 1)[0].split("?", 1)[0]
                    if file_part:
                        resolved = (page.parent / file_part).resolve()
                        self.assertTrue(resolved.exists(), f"Broken local link {target} in {rel}")
                for asset_ref in PICTURE_SRC_RE.findall(text):
                    if asset_ref.startswith(("http://", "https://", "data:")):
                        continue
                    resolved = (page.parent / asset_ref).resolve()
                    self.assertTrue(resolved.is_file(), f"Broken embedded image {asset_ref} in {rel}")

        registry = json.loads((ROOT / "data/benchmarks.json").read_text(encoding="utf-8"))
        self.assertEqual(
            [],
            validate_timeline(
                texts["library/timeline.md"],
                texts["library/timeline.en.md"],
                registry,
            ),
        )


if __name__ == "__main__":
    unittest.main()
