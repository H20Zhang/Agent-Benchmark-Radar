"""Rank benchmark refreshes. One work item covers every method and model.

Examples:
    python scripts/refresh_queue.py --limit 10
    python scripts/refresh_queue.py --area agent-memory --due-only --json
    python scripts/refresh_queue.py --id locomo --json

Read-only. After checking primary sources (even if scores did not change),
update data/results/<id>.json, then run:
    python scripts/normalize_results.py --files data/results/<id>.json
    python scripts/sota_check_queue.py --mark-checked <id> --date YYYY-MM-DD
    python scripts/build_eval_index.py

Do not mark an incomplete check. The legacy cadence fields remain for older
clients. This planner recomputes intervals and honors explicit overrides.
"""
from __future__ import annotations

import argparse
import json
import math
import re
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
OVERRIDES = {"weekly": 7, "biweekly": 14, "monthly": 30, "quarterly": 90, "paused": None}
WEIGHTS = {"citations": .30, "papers": .35, "visibility": .20, "live": .15}


def day(value):
    try:
        return date.fromisoformat(value)
    except (TypeError, ValueError):
        return None


def paper_key(url):
    """Merge URL variants and versions. A repository, board or audit isn't a paper."""
    if not isinstance(url, str):
        return None
    parsed = urlsplit(url)
    host = (parsed.hostname or "").lower().removeprefix("www.")
    path = parsed.path.lower().rstrip("/").removesuffix(".pdf")
    if host in {"arxiv.org", "export.arxiv.org"}:
        match = re.fullmatch(r"/(?:abs|pdf|html)/(\d{4}\.\d{4,5})(?:v\d+)?", path)
        return "arxiv:" + match[1] if match else None
    if host == "aclanthology.org" and path:
        return "acl:" + path[1:]
    if host in {"doi.org", "dx.doi.org"} and path.startswith("/10."):
        return "doi:" + path[1:]
    if host == "openreview.net":
        from urllib.parse import parse_qs
        pid = parse_qs(parsed.query).get("id", [""])[0]
        return "openreview:" + pid if pid else None
    return None


def uses(benchmark, tracks):
    own = {paper_key(v) for v in (benchmark.get("artifacts") or {}).values()}
    papers = {paper_key(row.get("source"))
              for track in tracks for row in track.get("entries", [])
              if row.get("source_kind") == "method-paper"}
    return sorted(papers - own - {None})


def plan_one(b, ev, result, flagship, as_of):
    """Use check age for urgency, never the date of the newest score."""
    record = result if result is not None else ev
    stamp = day(record.get("sota_checked_at"))
    released = day(b.get("first_public_at")) or day(b.get("released"))
    # Freeze age at the last check to keep a quiet benchmark's due date stable.
    age = max(0, ((stamp or as_of) - released).days) if released else 0
    tracks = result.get("tracks", []) if result is not None else [ev.get("primary_track") or {}]
    papers = uses(b, tracks)
    citations = b.get("citations") or {}
    count = citations.get("count")
    if not isinstance(count, (int, float)) or count < 0:
        count = None
    importance = max(0, min(1, (b.get("importance") or 0) / 5))
    signals = {
        "citations": min(1., math.log1p(count or 0) / math.log1p(1000)),
        "papers": min(1., math.log1p(len(papers)) / math.log1p(10)),
        "visibility": .55 * int(flagship) + .45 * importance,
        "live": float(record.get("tracking_status") == "live"),
    }
    attention = sum(WEIGHTS[key] * value for key, value in signals.items())
    pct = ev.get("saturation_pct")  # Already direction-adjusted by build_eval_index.
    near_ceiling = max(0, min(1, (pct - 70) / 30)) if isinstance(pct, (int, float)) else 0
    age_penalty = 1 + min(age / 1095, 1)
    ceiling_penalty = 1 + 2.5 * near_ceiling ** 2
    interval = min(180, max(7, round(42 * 2 ** (-2.8 * attention) * age_penalty * ceiling_penalty)))
    override = record.get("sota_check_override")
    if override:
        interval = OVERRIDES[override]
    due = stamp + timedelta(days=interval) if stamp and interval else None
    if not interval:
        status = "paused"
    elif not stamp:
        status = "unchecked"
    else:
        status = "due" if due <= as_of else "upcoming"
    elapsed = (as_of - stamp).days if stamp else None
    # An overdue low-profile benchmark eventually outranks newer popular ones.
    priority = elapsed / interval + .35 * attention if interval and stamp else None
    return dict(id=b["id"], name=b["name"], area=b["area"], status=status,
                checked_at=stamp.isoformat() if stamp else None, days_since_check=elapsed,
                next_check=due.isoformat() if due else None, interval_days=interval,
                priority=round(priority, 4) if priority is not None else None,
                citations=count, citations_as_of=citations.get("updated_at"),
                paper_count=len(papers), paper_ids=papers,
                evidence="all_tracks" if result is not None else "primary_index",
                flagship=flagship, importance=b.get("importance"), live=bool(signals["live"]),
                saturation_pct=pct, age_days_at_check=age, override=override,
                attention=round(attention, 4), results_path="data/results/" + b["id"] + ".json")


def queue(root, as_of, area=None, bid=None):
    def read(path):
        return json.loads(path.read_text(encoding="utf-8"))

    index = read(root / "data/eval-summary.json")
    flags = {v for ids in index["flagship_ids"].values() for v in ids}
    rows = []
    for b in read(root / "data/benchmarks.json"):
        key = b["id"]
        if (area and area != b["area"]) or (bid and key != bid):
            continue
        path = root / "data/results" / (key + ".json")
        result = read(path) if path.is_file() else None
        if result is not None and result.get("benchmark_id") != key:
            raise ValueError(f"Benchmark ID mismatch in {path}")
        rows.append(plan_one(b, index["benchmarks"].get(key, {}), result, key in flags, as_of))
    order = {"unchecked": 0, "due": 1, "upcoming": 2, "paused": 3}
    return sorted(rows, key=lambda r: (order[r["status"]],
                  r["next_check"] if r["status"] == "upcoming" else "",
                  -(r["priority"] or 0), -r["attention"], r["id"]))


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--date", type=date.fromisoformat,
                        default=datetime.now(timezone(timedelta(hours=8))).date(), help="Plan date (UTC+8)")
    parser.add_argument("--area")
    parser.add_argument("--id", help="Inspect one benchmark, including paused items")
    parser.add_argument("--limit", type=int, default=10)
    parser.add_argument("--all", action="store_true", help="Remove limit and include paused items")
    parser.add_argument("--due-only", action="store_true", help="Only unchecked or due items")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()
    if args.limit <= 0:
        parser.error("--limit must be positive")
    rows = queue(ROOT, args.date, args.area, args.id)
    if not rows and (args.area or args.id):
        parser.error("No matching benchmark or area")
    if args.due_only:
        rows = [r for r in rows if r["status"] in ("unchecked", "due")]
    if not args.all and not args.id:
        rows = [r for r in rows if r["status"] != "paused"][:args.limit]
    if args.json:
        print(json.dumps({"as_of": args.date.isoformat(), "weights": WEIGHTS, "queue": rows},
                         indent=2, ensure_ascii=False))
        return
    print(f"{args.date}  Refresh models + methods by benchmark (recorded method papers only)")
    print(f"{'Benchmark':32} {'Status':10} {'Checked':10} {'Next':10} {'Days':>4} {'Cites':>6} {'Papers':>6} {'Score%':>7}")
    for r in rows:
        pct = r["saturation_pct"]
        score = f"{pct:.1f}" if pct is not None else "-"
        cites = r["citations"] if r["citations"] is not None else "-"
        print(f"{r['id']:32} {r['status']:10} {r['checked_at'] or '-':10} {r['next_check'] or '-':10} "
              f"{r['interval_days'] or '-':>4} {cites:>6} {r['paper_count']:>6} {score:>7}")
    if not rows:
        print("No checks due.")


if __name__ == "__main__":
    main()
