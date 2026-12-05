#!/usr/bin/env python3
"""Build canonical v4 evaluation analytics index (data/eval-summary.json).

Pure Python 3 standard library. Deterministically aggregates:
- Flagship master overview coordinates
- Model Family & Individual Model x Benchmark SOTA matrices (strictly scoped to
  comparable primary-track metrics)
- Cross-benchmark Paper / Method adoption & baseline-to-SOTA progress metrics
- Per-benchmark chart eligibility and sorted entry series

Supports --check for CI staleness verification.
"""
from __future__ import annotations

import argparse
import json
import math
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

GENERIC_METHODS = {
    "direct / base",
    "direct baseline",
    "paper baseline",
    "agent baseline",
    "best reported agent",
    "best baseline",
    "baseline",
    "base model",
    "zero-shot",
    "few-shot",
    "default",
    "standard",
    "unknown",
    "none",
    "—",
    "-",
}

METHOD_CANONICAL_ALIASES: dict[str, tuple[str, str]] = {
    "amem": ("a-mem", "A-Mem"),
    "a-mem": ("a-mem", "A-Mem"),
    "full-context": ("full-context", "Full-context / Long-context"),
    "long-context": ("full-context", "Full-context / Long-context"),
    "mem0-graph": ("mem0-graph", "Mem0-Graph"),
    "mem0": ("mem0", "Mem0"),
    "memgpt": ("memgpt", "MemGPT"),
    "memoryos": ("memoryos", "MemoryOS"),
    "hindsight": ("hindsight", "Hindsight"),
    "zep": ("zep", "Zep"),
    "bm25": ("bm25", "BM25"),
    "claude-code": ("claude-code", "Claude Code"),
    "deep-research": ("deep-research", "Deep Research"),
}

CURATED_FLAGSHIP_SEEDS: dict[str, list[str]] = {
    "agent-memory": [
        "locomo",
        "longmemeval",
        "longmemeval-v2",
        "memoryagentbench",
        "ama-bench",
        "structmemeval",
        "memprobe-stability-plasticity",
        "dolphinbench",
        "compaction-cliff",
        "injecmem",
        "scale-qa",
        "dreambench-swe",
    ],
    "rag": [
        "beir",
        "kilt",
        "hotpotqa",
        "bright",
        "bright-pro",
        "browsecomp",
        "browsecomp-plus",
        "evobrowsecomp",
        "deepresearch-bench",
        "ragcap-bench",
        "sgr-bench",
        "searchauditbench",
    ],
    "data-agent": [
        "spider",
        "spider-2",
        "bird",
        "ds-1000",
        "mle-bench",
        "dabstep",
        "da-code",
        "datascibench",
        "data-agent-benchmark",
        "insightbench",
        "deltaml-bench",
        "synthcorp",
    ],
    "coding-swe": [
        "humaneval",
        "mbpp",
        "swe-bench",
        "swe-bench-verified",
        "swe-bench-multilingual",
        "swe-bench-multimodal",
        "swe-bench-pro",
        "swe-bench-live",
        "terminal-bench",
        "livecodebench",
        "bigcodebench",
        "swe-lancer",
    ],
    "computer-use": [
        "miniwob-plus-plus",
        "mind2web",
        "webarena",
        "visualwebarena",
        "workarena",
        "workarena-plus-plus",
        "osworld",
        "osworld-verified",
        "androidworld",
        "windowsagentarena",
        "screenspot-pro",
        "online-mind2web",
    ],
    "tool-workflow": [
        "toolbench",
        "bfcl",
        "gaia",
        "tau-bench",
        "tau2-bench",
        "appworld",
        "workbench",
        "theagentcompany",
        "crmarena",
        "crmarena-pro",
        "mcp-bench",
        "mcp-universe",
    ],
}

NUM_RE = re.compile(r"[-+]?\d+(?:\.\d+)?")
SLUG_RE = re.compile(r"[^a-z0-9]+")
SATURATION_TIERS: tuple[str, ...] = ("frontier", "climbing", "saturated", "unbounded")


def _slug(value: str) -> str:
    return SLUG_RE.sub("-", value.strip().casefold()).strip("-")


def _normalize_pct(score: float, metric: dict, all_scores: list[float]) -> float | None:
    if not isinstance(score, (int, float)) or not math.isfinite(score):
        return None
    rng = metric.get("range")
    unit = str(metric.get("unit") or "").strip().casefold()
    label = str(metric.get("label") or "").strip().casefold()
    family = str(metric.get("family") or "").strip().casefold()

    if (
        isinstance(rng, (list, tuple))
        and len(rng) == 2
        and isinstance(rng[0], (int, float))
        and isinstance(rng[1], (int, float))
        and rng[1] > rng[0]
    ):
        lo, hi = float(rng[0]), float(rng[1])
        if lo == 0.0 and hi == 100.0:
            return round(float(score), 2)
        if lo == 0.0 and hi == 1.0:
            return round(float(score) * 100.0, 2)
        return round((float(score) - lo) / (hi - lo) * 100.0, 2)

    if "%" in unit or "percent" in unit:
        if all(0.0 <= s <= 100.0 for s in all_scores):
            return round(float(score), 2)

    unit_or_label = f"{unit} {label} {family}"
    bounded_keywords = (
        "accuracy",
        "acc",
        "f1",
        "ndcg",
        "recall",
        "precision",
        "mrr",
        "map",
        "em",
        "exact match",
        "pass@",
        "success",
        "rate",
        "auc",
        "auroc",
    )
    if any(
        (kw in unit_or_label if kw.endswith("@") else re.search(rf"(?<![a-z0-9]){re.escape(kw)}(?![a-z0-9])", unit_or_label))
        for kw in bounded_keywords
    ):
        if all(0.0 <= s <= 1.0 for s in all_scores) and max(all_scores) <= 1.0:
            return round(float(score) * 100.0, 2)
        if all(0.0 <= s <= 100.0 for s in all_scores) and max(all_scores) > 1.0:
            return round(float(score), 2)
    return None


def _compute_saturation(best_recorded: dict | None, direction: str) -> tuple[float | None, str]:
    if not isinstance(best_recorded, dict) or best_recorded.get("normalized_pct") is None:
        return None, "unbounded"
    norm = float(best_recorded["normalized_pct"])
    if not math.isfinite(norm):
        return None, "unbounded"
    if direction == "lower":
        sat = round(max(0.0, min(100.0, 100.0 - norm)), 2)
    else:
        sat = round(max(0.0, min(100.0, norm)), 2)
    if sat == 0.0:
        sat = 0.0
    if sat < 50.0:
        tier = "frontier"
    elif sat < 80.0:
        tier = "climbing"
    else:
        tier = "saturated"
    return sat, tier


def _is_better(candidate: float, current: float, direction: str) -> bool:
    return candidate < current if direction == "lower" else candidate > current


def _sort_entries(entries: list[dict], direction: str) -> list[dict]:
    if direction == "lower":
        return sorted(entries, key=lambda e: (e["score"], e["method_name"].casefold(), e["id"]))
    return sorted(entries, key=lambda e: (-e["score"], e["method_name"].casefold(), e["id"]))


def _comparable_primary_entries(result_set: dict) -> tuple[dict, list[dict]]:
    """Return primary track and entries from all strictly comparable sibling tracks.

    Some benchmarks (e.g. DABstep, BEIR, Compaction Cliff) encode each model as a
    singleton track sharing the exact same metric id, unit, direction, and split.
    Pooling only tracks with identical (metric.id, unit, direction, split) unlocks
    multi-model comparisons without ever mixing different splits or metrics.
    """
    tracks = result_set.get("tracks") or []
    primary = next((t for t in tracks if t.get("primary")), tracks[0])
    p_metric = primary.get("metric") or {}
    p_key = (
        str(p_metric.get("id") or "").strip().casefold(),
        str(p_metric.get("unit") or "").strip().casefold(),
        str(p_metric.get("direction") or "higher"),
        str(primary.get("split") or "").strip().casefold(),
    )

    combined: list[dict] = []
    seen_ids: set[str] = set()

    def _add_track(track: dict) -> None:
        for raw in track.get("entries") or []:
            eid = str(raw.get("id") or "")
            unique_eid = eid if eid not in seen_ids else f"{track.get('track_id')}__{eid}"
            seen_ids.add(unique_eid)
            copy = dict(raw)
            copy["_unique_id"] = unique_eid
            combined.append(copy)

    _add_track(primary)
    # Pool sibling tracks only when primary track has 1 entry (singleton-per-model layout)
    # and sibling has exact matching metric id, unit, direction, and split.
    if len(primary.get("entries") or []) == 1:
        for track in tracks:
            if track is primary:
                continue
            t_metric = track.get("metric") or {}
            t_key = (
                str(t_metric.get("id") or "").strip().casefold(),
                str(t_metric.get("unit") or "").strip().casefold(),
                str(t_metric.get("direction") or "higher"),
                str(track.get("split") or "").strip().casefold(),
            )
            if t_key == p_key and p_key[0] and p_key[3]:
                _add_track(track)
    return primary, combined


def _parse_release_baseline(
    rel_ref: dict | None,
    primary_metric: dict,
    all_scores: list[float],
) -> dict | None:
    if not isinstance(rel_ref, dict) or rel_ref.get("status") == "unverified":
        return None
    results = rel_ref.get("results") or []
    if not results:
        return None
    first = results[0]
    score_str = str(first.get("score") or "")
    m = NUM_RE.search(score_str.replace(",", ""))
    if not m:
        return None
    val = float(m.group(0))
    has_pct = "%" in score_str
    p_unit = str(primary_metric.get("unit") or "").strip().casefold()
    p_rng = primary_metric.get("range")

    # Guard against scale mismatch (e.g., 0-100 % vs 0-1 ratio or ms vs %).
    if has_pct and p_rng == [0, 1]:
        val = round(val / 100.0, 4)
    elif not has_pct and "%" in p_unit and 0.0 <= val <= 1.0 and all_scores and max(all_scores) > 1.0:
        val = round(val * 100.0, 2)
    elif has_pct and not ("%" in p_unit or (p_rng in ([0, 100], [0, 1])) or (all_scores and max(all_scores) <= 100.0)):
        return None

    # If primary metric has an explicit range and baseline falls wildly outside, skip.
    if isinstance(p_rng, list) and len(p_rng) == 2:
        if val < p_rng[0] or val > p_rng[1]:
            return None

    norm = _normalize_pct(val, primary_metric, all_scores + [val])
    return {
        "score": round(val, 4) if val != int(val) else val,
        "normalized_pct": norm,
        "system": str(first.get("system") or "").strip(),
        "metric": str(first.get("metric") or "").strip(),
        "source": str(first.get("source") or rel_ref.get("source") or ""),
    }


def _clean_method_key(name: str) -> str | None:
    cleaned = re.sub(r"\s+", " ", str(name or "").strip())
    if not cleaned or len(cleaned) < 2:
        return None
    low = cleaned.casefold()
    if low in GENERIC_METHODS:
        return None
    # Skip long descriptive sentences that are not reusable named methods/frameworks.
    if len(cleaned) > 42 or ";" in cleaned:
        return None
    return _slug(cleaned)


def build_eval_summary(root: Path) -> dict:
    benchmarks = json.loads((root / "data" / "benchmarks.json").read_text(encoding="utf-8"))
    freshness = json.loads((root / "data" / "freshness.json").read_text(encoding="utf-8"))
    models_data = json.loads((root / "data" / "models.json").read_text(encoding="utf-8"))
    rel_refs = json.loads((root / "data" / "release-references.json").read_text(encoding="utf-8")).get("benchmarks", {})

    models_catalog: dict[str, dict] = models_data.get("models", {})
    matrix_groups: list[dict] = models_data.get("matrix_groups", [])
    valid_group_ids = {g["id"] for g in matrix_groups}

    results_dir = root / "data" / "results"
    result_sets: dict[str, dict] = {}
    if results_dir.is_dir():
        for path in sorted(results_dir.glob("*.json")):
            data = json.loads(path.read_text(encoding="utf-8"))
            result_sets[data["benchmark_id"]] = data

    bm_summaries: dict[str, dict] = {}
    model_benchmarks: dict[str, set[str]] = defaultdict(set)
    method_registry: dict[str, dict] = {}

    total_tracks = 0
    total_entries = 0

    for item in benchmarks:
        bid = item["id"]
        area = item["area"]
        rset = result_sets.get(bid)

        if not rset:
            sat_pct, sat_tier = _compute_saturation(None, "higher")
            bm_summaries[bid] = {
                "id": bid,
                "name": item["name"],
                "area": area,
                "released": item["released"],
                "evolution_role": item["evolution_role"],
                "importance": item["importance"],
                "has_results": False,
                "has_chart": False,
                "tracking_status": None,
                "verified_at": None,
                "sota_checked_at": None,
                "sota_check_cadence": "unscheduled",
                "next_sota_check_at": None,
                "sota_check_override": None,
                "primary_track": None,
                "entry_count": 0,
                "unique_methods": 0,
                "unique_models": 0,
                "source_kinds": [],
                "launch_baseline": None,
                "best_recorded": None,
                "saturation_pct": sat_pct,
                "saturation_tier": sat_tier,
                "sota_by_group": {},
                "sota_by_model": {},
            }
            continue

        tracks = rset.get("tracks") or []
        total_tracks += len(tracks)

        all_track_entries: list[dict] = []
        all_source_kinds: set[str] = set()
        all_method_names: set[str] = set()
        all_model_ids: set[str] = set()

        for tr in tracks:
            for e in tr.get("entries") or []:
                all_track_entries.append(e)
                total_entries += 1
                sk = e.get("source_kind")
                if sk:
                    all_source_kinds.add(sk)
                mname = str(e.get("method_name") or e.get("method") or "").strip()
                if mname:
                    all_method_names.add(mname)
                mid = e.get("model_id")
                if mid and mid in models_catalog:
                    all_model_ids.add(mid)
                    model_benchmarks[mid].add(bid)

        primary_track, raw_primary_entries = _comparable_primary_entries(rset)
        p_metric = primary_track.get("metric") or {}
        direction = p_metric.get("direction", "higher")
        raw_scores = [float(e["score"]) for e in raw_primary_entries if isinstance(e.get("score"), (int, float))]

        enriched_entries: list[dict] = []
        for e in raw_primary_entries:
            mid = e.get("model_id")
            mmeta = models_catalog.get(mid) if mid else None
            method_name = str(e.get("method_name") or e.get("method") or "").strip()
            score = e["score"]
            norm = _normalize_pct(score, p_metric, raw_scores)
            entry_obj = {
                "id": e.get("_unique_id", e["id"]),
                "method_name": method_name,
                "method": str(e.get("method") or method_name),
                "model_id": mid if mmeta else None,
                "model_display": mmeta["display"] if mmeta else (str(e.get("model") or "—") or "—"),
                "model_family": mmeta["family"] if mmeta else "Other",
                "matrix_group": mmeta["matrix_group"] if mmeta else None,
                "open_weights": bool(mmeta["open_weights"]) if mmeta else False,
                "score": score,
                "normalized_pct": norm,
                "date": e["date"],
                "source": e["source"],
                "source_kind": e.get("source_kind", "benchmark-paper"),
            }
            enriched_entries.append(entry_obj)

        sorted_entries = _sort_entries(enriched_entries, direction)
        best = sorted_entries[0] if sorted_entries else None

        # Compute SOTA per flagship matrix_group and per individual model_id on comparable primary entries.
        sota_by_group: dict[str, dict] = {}
        sota_by_model: dict[str, dict] = {}
        for entry in sorted_entries:
            grp = entry["matrix_group"]
            if grp and grp in valid_group_ids:
                prev = sota_by_group.get(grp)
                if prev is None or _is_better(entry["score"], prev["score"], direction):
                    sota_by_group[grp] = {
                        "score": entry["score"],
                        "normalized_pct": entry["normalized_pct"],
                        "method_name": entry["method_name"],
                        "model_display": entry["model_display"],
                        "model_id": entry["model_id"],
                        "source": entry["source"],
                        "date": entry["date"],
                        "source_kind": entry["source_kind"],
                    }
            mid = entry["model_id"]
            if mid:
                prev_m = sota_by_model.get(mid)
                if prev_m is None or _is_better(entry["score"], prev_m["score"], direction):
                    sota_by_model[mid] = {
                        "score": entry["score"],
                        "normalized_pct": entry["normalized_pct"],
                        "method_name": entry["method_name"],
                        "source": entry["source"],
                        "date": entry["date"],
                        "source_kind": entry["source_kind"],
                    }

        # Register named methods appearing on primary_track into cross-benchmark adoption registry.
        seen_method_keys_for_bm: set[str] = set()
        for entry in sorted_entries:
            mkey = _clean_method_key(entry["method_name"])
            if not mkey:
                continue
            display_mname = entry["method_name"]
            if mkey in METHOD_CANONICAL_ALIASES:
                mkey, display_mname = METHOD_CANONICAL_ALIASES[mkey]
            if mkey in seen_method_keys_for_bm:
                continue
            # Do not treat a pure model name as a cross-benchmark "method"
            if mkey in models_catalog:
                continue
            seen_method_keys_for_bm.add(mkey)
            rec = method_registry.setdefault(
                mkey,
                {"id": mkey, "name": display_mname, "benchmarks": []},
            )
            rec["benchmarks"].append(
                {
                    "benchmark_id": bid,
                    "benchmark_name": item["name"],
                    "area": area,
                    "score": entry["score"],
                    "normalized_pct": entry["normalized_pct"],
                    "unit": str(p_metric.get("unit") or ""),
                    "metric_label": str(p_metric.get("label") or ""),
                    "model_display": entry["model_display"],
                    "model_id": entry["model_id"],
                    "source": entry["source"],
                    "source_kind": entry["source_kind"],
                }
            )

        launch_baseline = _parse_release_baseline(rel_refs.get(bid), p_metric, raw_scores)
        # Guard against incompatible metric/split in release-references.json:
        # if the historical launch baseline appears strictly better than the best recorded
        # score on this primary track (e.g. DataSciBench CR 64.51% vs Pass@1 19.82%), it is
        # measuring a different metric or split and must not be plotted as Launch -> SOTA.
        if (
            launch_baseline is not None
            and best is not None
            and _is_better(launch_baseline["score"], best["score"], direction)
        ):
            launch_baseline = None

        # If no verified release-reference baseline matched scale, and benchmark has external
        # method-paper/leaderboard/third-party entries alongside a benchmark-paper baseline on
        # the exact same primary track, use the best benchmark-paper entry as honest launch anchor.
        if launch_baseline is None and len(sorted_entries) >= 2:
            paper_entries = [e for e in sorted_entries if e["source_kind"] == "benchmark-paper"]
            external_entries = [e for e in sorted_entries if e["source_kind"] != "benchmark-paper"]
            if paper_entries and external_entries:
                p_best = paper_entries[0]
                launch_baseline = {
                    "score": p_best["score"],
                    "normalized_pct": p_best["normalized_pct"],
                    "system": p_best["method_name"]
                    + (f" ({p_best['model_display']})" if p_best["model_id"] else ""),
                    "metric": str(p_metric.get("label") or ""),
                    "source": p_best["source"],
                }

        p_label = primary_track.get("label")
        if isinstance(p_label, str):
            p_label = {"zh": p_label, "en": p_label}
        elif not isinstance(p_label, dict):
            p_label = {"zh": primary_track.get("track_id", ""), "en": primary_track.get("track_id", "")}

        best_recorded = (
            {
                "score": best["score"],
                "normalized_pct": best["normalized_pct"],
                "method_name": best["method_name"],
                "model_display": best["model_display"],
                "model_id": best["model_id"],
                "source": best["source"],
                "date": best["date"],
                "source_kind": best["source_kind"],
            }
            if best
            else None
        )
        sat_pct, sat_tier = _compute_saturation(best_recorded, direction)

        bm_summaries[bid] = {
            "id": bid,
            "name": item["name"],
            "area": area,
            "released": item["released"],
            "evolution_role": item["evolution_role"],
            "importance": item["importance"],
            "has_results": True,
            "has_chart": len(sorted_entries) >= 2,
            "tracking_status": rset.get("tracking_status"),
            "verified_at": rset.get("verified_at"),
            "sota_checked_at": rset.get("sota_checked_at") or rset.get("verified_at"),
            "sota_check_cadence": rset.get("sota_check_cadence") or "unscheduled",
            "next_sota_check_at": rset.get("next_sota_check_at"),
            "sota_check_override": rset.get("sota_check_override"),
            "primary_track": {
                "track_id": primary_track["track_id"],
                "label": p_label,
                "metric_label": str(p_metric.get("label") or p_metric.get("id") or "Score"),
                "unit": str(p_metric.get("unit") or ""),
                "direction": direction,
                "range": p_metric.get("range"),
                "split": str(primary_track.get("split") or ""),
                "entries": sorted_entries,
            },
            "entry_count": len(all_track_entries),
            "unique_methods": len(all_method_names),
            "unique_models": len(all_model_ids),
            "source_kinds": sorted(all_source_kinds),
            "launch_baseline": launch_baseline,
            "best_recorded": best_recorded,
            "saturation_pct": sat_pct,
            "saturation_tier": sat_tier,
            "sota_by_group": sota_by_group,
            "sota_by_model": sota_by_model,
        }

    # Finalize flagship_ids: keep curated seeds that exist in registry, preserving order.
    known_ids = {b["id"] for b in benchmarks}
    flagship_ids: dict[str, list[str]] = {}
    for area, seeds in CURATED_FLAGSHIP_SEEDS.items():
        flagship_ids[area] = [bid for bid in seeds if bid in known_ids]

    # Build sorted models list (only models evaluated on >= 1 benchmark).
    models_out: list[dict] = []
    for mid, bset in model_benchmarks.items():
        mmeta = models_catalog[mid]
        models_out.append(
            {
                "id": mid,
                "display": mmeta["display"],
                "family": mmeta["family"],
                "matrix_group": mmeta["matrix_group"],
                "open_weights": bool(mmeta["open_weights"]),
                "benchmark_count": len(bset),
                "benchmarks": sorted(bset),
            }
        )
    models_out.sort(key=lambda m: (-m["benchmark_count"], m["display"].casefold(), m["id"]))

    # Build sorted cross-benchmark methods list.
    methods_out: list[dict] = []
    for rec in method_registry.values():
        bms_sorted = sorted(rec["benchmarks"], key=lambda x: x["benchmark_id"])
        methods_out.append(
            {
                "id": rec["id"],
                "name": rec["name"],
                "benchmark_count": len(bms_sorted),
                "benchmarks": bms_sorted,
            }
        )
    methods_out.sort(key=lambda m: (-m["benchmark_count"], m["name"].casefold(), m["id"]))

    saturation_tiers: dict[str, int] = {tier: 0 for tier in SATURATION_TIERS}
    saturation_by_area: dict[str, dict[str, int]] = {
        area: {tier: 0 for tier in SATURATION_TIERS}
        for area in CURATED_FLAGSHIP_SEEDS
    }
    sota_schedule_counts: dict[str, int] = {
        "weekly": 0,
        "biweekly": 0,
        "monthly": 0,
        "quarterly": 0,
        "paused": 0,
        "unscheduled": 0,
    }
    for b in bm_summaries.values():
        tier = b["saturation_tier"]
        saturation_tiers[tier] += 1
        area_buckets = saturation_by_area.setdefault(
            b["area"], {t: 0 for t in SATURATION_TIERS}
        )
        area_buckets[tier] += 1
        cad = b.get("sota_check_cadence") or "unscheduled"
        sota_schedule_counts[cad] = sota_schedule_counts.get(cad, 0) + 1

    return {
        "schema_version": 4,
        "generated_from_scan": freshness["discovery_scan_at"],
        "totals": {
            "benchmarks": len(benchmarks),
            "benchmarks_with_results": len(result_sets),
            "benchmarks_with_charts": sum(1 for b in bm_summaries.values() if b["has_chart"]),
            "total_tracks": total_tracks,
            "total_entries": total_entries,
            "unique_models": len(models_out),
            "unique_methods": len(methods_out),
            "saturation_tiers": saturation_tiers,
            "saturation_by_area": saturation_by_area,
            "sota_schedule": sota_schedule_counts,
        },
        "matrix_groups": matrix_groups,
        "flagship_ids": flagship_ids,
        "benchmarks": bm_summaries,
        "models": models_out,
        "methods": methods_out,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Fail if data/eval-summary.json is stale")
    parser.add_argument("--root", type=Path, default=ROOT)
    args = parser.parse_args()
    root = args.root.resolve()
    out_path = root / "data" / "eval-summary.json"
    summary = build_eval_summary(root)
    rendered = json.dumps(summary, ensure_ascii=False, indent=2) + "\n"

    if args.check:
        if not out_path.is_file() or out_path.read_text(encoding="utf-8") != rendered:
            print("Stale analytics index: data/eval-summary.json")
            return 1
        t = summary["totals"]
        print(
            f"Eval summary verified: {t['benchmarks_with_results']}/{t['benchmarks']} benchmarks, "
            f"{t['total_entries']} entries, {t['unique_models']} models, {t['benchmarks_with_charts']} charts."
        )
        return 0

    out_path.write_text(rendered, encoding="utf-8", newline="\n")
    t = summary["totals"]
    print(
        f"Wrote data/eval-summary.json: {t['benchmarks_with_results']}/{t['benchmarks']} benchmarks, "
        f"{t['total_tracks']} tracks, {t['total_entries']} entries, {t['unique_models']} models, "
        f"{t['unique_methods']} named methods, {t['benchmarks_with_charts']} chartable benchmarks."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
