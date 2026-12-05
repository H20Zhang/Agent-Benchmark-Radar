#!/usr/bin/env python3
"""Saturation-aware SOTA inspection scheduler for Agent-Benchmark-Radar.

Tracks per-benchmark SOTA check freshness inside each ``data/results/<id>.json``:
- ``sota_checked_at``: ISO date (``YYYY-MM-DD``) of the last primary-source SOTA check
- ``sota_check_cadence``: ``"weekly"`` | ``"biweekly"`` | ``"monthly"`` | ``"quarterly"`` | ``"paused"``
- ``next_sota_check_at``: ISO date (``YYYY-MM-DD``) when next due, or ``null`` when paused
- ``sota_check_override`` (optional): manual override (e.g., ``"quarterly"`` for iconic
  saturated live leaderboards that still warrant low-frequency re-verification).

Default saturation-aware policy:
- ``saturated`` (>=80%): ``paused`` (``next_sota_check_at = null``), EXCEPT iconic active
  live leaderboards configured with ``sota_check_override = "quarterly"`` (90d).
- ``frontier`` (<50%) / ``climbing`` (50-80%): ``biweekly`` (14d) for ``live`` boards or
  flagship benchmarks; ``monthly`` (30d) for static paper/verified snapshots.
- ``unbounded``: ``monthly`` (30d) if ``live``, ``paused`` if ``diagnostic``, else ``quarterly`` (90d).

Pure Python 3 standard library. Writes deterministic UTF-8 JSON with LF line endings.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from collections import Counter, defaultdict
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

CADENCE_DAYS: dict[str, int | None] = {
    "weekly": 7,
    "biweekly": 14,
    "monthly": 30,
    "quarterly": 90,
    "paused": None,
}
VALID_CADENCES = frozenset(CADENCE_DAYS.keys())

# Curated iconic active leaderboards that keep low-frequency quarterly (90d)
# verification even after crossing the 80% saturation threshold.
ICONIC_SATURATED_LIVE_BOARDS: frozenset[str] = frozenset(
    {
        "locomo",
        "longmemeval",
        "browsecomp",
        "browsecomp-plus",
        "spider-2",
        "bird",
        "dabstep",
        "data-agent-benchmark",
        "swe-bench-verified",
        "livecodebench",
        "terminal-bench-2-1",
        "osworld-verified",
        "webarena",
        "online-mind2web",
        "bfcl",
        "gaia",
        "appworld",
        "tau2-bench",
    }
)


def _parse_iso_date(value: object) -> date | None:
    if not isinstance(value, str) or len(value) != 10:
        return None
    try:
        return date.fromisoformat(value)
    except ValueError:
        return None


def _stagger_days(benchmark_id: str, cadence: str) -> int:
    days = CADENCE_DAYS.get(cadence)
    if days is None or days <= 7:
        return 0
    spread = min(days // 2, 14)
    if spread <= 1:
        return 0
    digest = hashlib.sha256(benchmark_id.encode("utf-8")).digest()
    return int.from_bytes(digest[:4], "big") % spread


def determine_cadence(
    benchmark_id: str,
    *,
    saturation_tier: str,
    tracking_status: str | None,
    is_flagship: bool,
    release_ref_status: str | None,
    explicit_override: str | None = None,
) -> tuple[str, str | None]:
    """Return ``(cadence, override_to_persist)``."""
    if explicit_override in VALID_CADENCES:
        return explicit_override, explicit_override

    if saturation_tier == "saturated":
        if benchmark_id in ICONIC_SATURATED_LIVE_BOARDS:
            return "quarterly", "quarterly"
        return "paused", None

    if saturation_tier in ("frontier", "climbing"):
        if tracking_status == "live" or is_flagship:
            return "biweekly", None
        return "monthly", None

    # unbounded / protocol-only
    if tracking_status == "live":
        return "monthly", None
    if release_ref_status == "diagnostic":
        return "paused", None
    return "quarterly", None


def compute_next_check(
    checked_at: str,
    cadence: str,
    *,
    benchmark_id: str = "",
    stagger: bool = False,
) -> str | None:
    days = CADENCE_DAYS.get(cadence)
    if days is None:
        return None
    base = _parse_iso_date(checked_at)
    if base is None:
        return None
    offset = _stagger_days(benchmark_id, cadence) if stagger else 0
    # Subtract a small stagger offset (or add for quarterly) so initial due dates spread smoothly.
    delta = max(7, days - offset) if cadence in ("biweekly", "monthly") else days + offset
    return (base + timedelta(days=delta)).isoformat()


def _order_result_keys(rset: dict) -> dict:
    """Keep deterministic, readable top-level key ordering in data/results/*.json."""
    preferred = [
        "benchmark_id",
        "tracking_status",
        "verified_at",
        "sota_checked_at",
        "sota_check_cadence",
        "next_sota_check_at",
        "sota_check_override",
        "extraction_source",
        "comparability_notes",
        "tracks",
    ]
    out: dict = {}
    for k in preferred:
        if k in rset:
            out[k] = rset[k]
    for k, v in rset.items():
        if k not in out:
            out[k] = v
    return out


def _load_context(root: Path) -> tuple[dict[str, dict], dict[str, dict], set[str], dict[str, dict]]:
    benchmarks = json.loads((root / "data" / "benchmarks.json").read_text(encoding="utf-8"))
    by_id = {b["id"]: b for b in benchmarks}
    eval_summary = json.loads((root / "data" / "eval-summary.json").read_text(encoding="utf-8"))
    eval_bms = eval_summary.get("benchmarks", {})
    flagship_set: set[str] = set()
    for ids in (eval_summary.get("flagship_ids") or {}).values():
        flagship_set.update(ids)
    rel_refs_path = root / "data" / "release-references.json"
    rel_refs = (
        json.loads(rel_refs_path.read_text(encoding="utf-8")).get("benchmarks", {})
        if rel_refs_path.is_file()
        else {}
    )
    return by_id, eval_bms, flagship_set, rel_refs


def sync_schedules(
    root: Path,
    *,
    stagger: bool = False,
    check_only: bool = False,
    mark_ids: set[str] | None = None,
    mark_date: str | None = None,
    override_target: tuple[str, str] | None = None,
) -> tuple[int, list[str]]:
    by_id, eval_bms, flagship_set, rel_refs = _load_context(root)
    results_dir = root / "data" / "results"
    changed: list[str] = []
    errors: list[str] = []
    counts: Counter[str] = Counter()

    for path in sorted(results_dir.glob("*.json")):
        raw = path.read_text(encoding="utf-8")
        rset = json.loads(raw)
        bid = rset.get("benchmark_id") or path.stem
        if bid not in by_id:
            continue

        ev = eval_bms.get(bid) or {}
        tier = ev.get("saturation_tier") or "unbounded"
        tracking_status = rset.get("tracking_status")
        ref_status = (rel_refs.get(bid) or {}).get("status")

        explicit_override = rset.get("sota_check_override")
        if override_target and override_target[0] == bid:
            explicit_override = None if override_target[1] == "clear" else override_target[1]

        cadence, persist_override = determine_cadence(
            bid,
            saturation_tier=tier,
            tracking_status=tracking_status,
            is_flagship=bid in flagship_set,
            release_ref_status=ref_status,
            explicit_override=explicit_override,
        )

        checked_at = rset.get("sota_checked_at") or rset.get("verified_at")
        if mark_ids and bid in mark_ids and mark_date:
            checked_at = mark_date
            rset["verified_at"] = mark_date

        if not _parse_iso_date(checked_at):
            errors.append(f"{bid}: invalid sota_checked_at {checked_at!r}")
            continue

        prev_cadence = rset.get("sota_check_cadence")
        prev_checked = rset.get("sota_checked_at")
        prev_next = rset.get("next_sota_check_at")

        # Recompute next_sota_check_at when uninitialized, cadence changed, checked date moved,
        # paused, or --stagger explicitly requested.
        must_recompute = (
            stagger
            or prev_cadence != cadence
            or prev_checked != checked_at
            or (cadence == "paused" and prev_next is not None)
            or (cadence != "paused" and _parse_iso_date(prev_next) is None)
            or (mark_ids is not None and bid in mark_ids)
            or (override_target is not None and override_target[0] == bid)
        )
        next_at = (
            compute_next_check(checked_at, cadence, benchmark_id=bid, stagger=stagger)
            if must_recompute
            else prev_next
        )

        updated = dict(rset)
        updated["sota_checked_at"] = checked_at
        updated["sota_check_cadence"] = cadence
        updated["next_sota_check_at"] = next_at
        if persist_override:
            updated["sota_check_override"] = persist_override
        else:
            updated.pop("sota_check_override", None)

        ordered = _order_result_keys(updated)
        rendered = json.dumps(ordered, indent=2, ensure_ascii=False) + "\n"
        counts[cadence] += 1

        if rendered != raw:
            changed.append(bid)
            if not check_only:
                path.write_text(rendered, encoding="utf-8", newline="\n")

    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1, changed

    if check_only:
        if changed:
            print(
                f"SOTA schedule check failed: {len(changed)} file(s) out of sync: "
                + ", ".join(changed[:15])
                + ("..." if len(changed) > 15 else ""),
                file=sys.stderr,
            )
            return 1, changed
        print(
            f"SOTA schedule verified across {sum(counts.values())} result file(s): "
            + ", ".join(f"{k}={counts[k]}" for k in ("biweekly", "monthly", "quarterly", "paused") if counts[k])
        )
        return 0, []

    print(
        f"Synced SOTA schedules ({len(changed)} file(s) updated across {sum(counts.values())} total): "
        + ", ".join(f"{k}={counts[k]}" for k in ("biweekly", "monthly", "quarterly", "paused") if counts[k])
    )
    return 0, changed


def print_due_queue(root: Path, due_on: str, area_filter: str | None, as_json: bool) -> int:
    cutoff = _parse_iso_date(due_on)
    if cutoff is None:
        print(f"ERROR: invalid --due-on date {due_on!r} (expected YYYY-MM-DD)", file=sys.stderr)
        return 1

    by_id, eval_bms, flagship_set, _ = _load_context(root)
    results_dir = root / "data" / "results"
    due_by_area: dict[str, list[dict]] = defaultdict(list)
    stats: Counter[str] = Counter()

    for path in sorted(results_dir.glob("*.json")):
        rset = json.loads(path.read_text(encoding="utf-8"))
        bid = rset.get("benchmark_id") or path.stem
        b = by_id.get(bid)
        if not b:
            continue
        if area_filter and b["area"] != area_filter:
            continue
        cadence = rset.get("sota_check_cadence") or "unscheduled"
        stats[cadence] += 1
        next_at = _parse_iso_date(rset.get("next_sota_check_at"))
        if next_at is not None and next_at <= cutoff:
            ev = eval_bms.get(bid) or {}
            due_by_area[b["area"]].append(
                {
                    "id": bid,
                    "name": b["name"],
                    "area": b["area"],
                    "tier": ev.get("saturation_tier"),
                    "saturation_pct": ev.get("saturation_pct"),
                    "tracking_status": rset.get("tracking_status"),
                    "flagship": bid in flagship_set,
                    "cadence": cadence,
                    "sota_checked_at": rset.get("sota_checked_at"),
                    "next_sota_check_at": rset.get("next_sota_check_at"),
                    "leaderboard": (b.get("artifacts") or {}).get("leaderboard"),
                }
            )

    for items in due_by_area.values():
        items.sort(key=lambda x: (x["next_sota_check_at"], not x["flagship"], x["saturation_pct"] or 999, x["id"]))

    total_due = sum(len(v) for v in due_by_area.values())
    if as_json:
        print(
            json.dumps(
                {
                    "due_on": due_on,
                    "total_due": total_due,
                    "cadence_totals": dict(stats),
                    "due_by_area": dict(due_by_area),
                },
                indent=2,
                ensure_ascii=False,
            )
        )
        return 0

    print(
        f"SOTA check queue on {due_on}: {total_due} due "
        f"(biweekly={stats['biweekly']}, monthly={stats['monthly']}, "
        f"quarterly={stats['quarterly']}, paused={stats['paused']})"
    )
    for area, items in sorted(due_by_area.items()):
        print(f"\n[{area}] ({len(items)} due):")
        for item in items:
            pct = "—" if item["saturation_pct"] is None else f"{item['saturation_pct']:.1f}%"
            star = "★" if item["flagship"] else " "
            print(
                f"  {star} {item['id']:28s} | {str(item['tier']):9s} {pct:>6s} | "
                f"{item['cadence']:9s} | checked={item['sota_checked_at']} next={item['next_sota_check_at']}"
            )
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--sync", action="store_true", help="Sync schedule fields across all data/results/*.json")
    parser.add_argument("--stagger", action="store_true", help="Stagger next_sota_check_at across days during --sync")
    parser.add_argument("--check", action="store_true", help="Verify all result files have synced schedule metadata")
    parser.add_argument("--due-on", type=str, help="List benchmarks due for SOTA verification on/before YYYY-MM-DD")
    parser.add_argument("--area", type=str, help="Optional area filter for --due-on")
    parser.add_argument("--json", action="store_true", help="Emit JSON for --due-on")
    parser.add_argument("--mark-checked", nargs="+", help="Mark specific benchmark IDs checked on --date")
    parser.add_argument("--date", type=str, default=date.today().isoformat(), help="ISO date for --mark-checked")
    parser.add_argument(
        "--set-override",
        nargs=2,
        metavar=("BENCHMARK_ID", "CADENCE_OR_CLEAR"),
        help="Set or clear sota_check_override (weekly|biweekly|monthly|quarterly|paused|clear)",
    )
    args = parser.parse_args(argv)
    root = args.root.resolve()

    if args.due_on:
        return print_due_queue(root, args.due_on, args.area, args.json)
    if args.set_override:
        bid, val = args.set_override
        if val != "clear" and val not in VALID_CADENCES:
            parser.error(f"Invalid override {val!r}; expected one of {sorted(VALID_CADENCES)} or 'clear'")
        code, _ = sync_schedules(root, override_target=(bid, val))
        return code
    if args.mark_checked:
        code, _ = sync_schedules(root, mark_ids=set(args.mark_checked), mark_date=args.date)
        return code
    if args.check:
        code, _ = sync_schedules(root, check_only=True)
        return code
    if args.sync:
        code, _ = sync_schedules(root, stagger=args.stagger)
        return code

    parser.print_help()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
