#!/usr/bin/env python3
"""Auditable arXiv v1 release-date verification utility for Agent-Benchmark-Radar.

Scans data/benchmarks.json for records lacking a verified `first_public_at`
whose `artifacts.preprint` or `artifacts.paper` points to arxiv.org, queries
the public arXiv Atom API in polite rate-limited batches, and either prints an
audit table (--dry-run, default) or updates `first_public_at`, `released`, and
`release_date_evidence.first_public_at` while preserving `legacy_recorded_at`
(--apply).

Never overwrites an existing verified `first_public_at`.
Pure Python 3 standard library.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = ROOT / "data" / "benchmarks.json"
ATOM_NS = {"atom": "http://www.w3.org/2005/Atom"}
ARXIV_PATH_RE = re.compile(
    r"(?:^|/)(?:abs|pdf|html)/([a-z-]+/\d{7}|\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?(?:$|/)",
    re.IGNORECASE,
)
USER_AGENT = "Agent-Benchmark-Radar/1.0 (+https://github.com/H20Zhang/Awesome-Agent-Benchmarks)"


def _clean_ws(value: str | None) -> str:
    if not value:
        return ""
    return re.sub(r"\s+", " ", value).strip()


def extract_arxiv_id(url: str | None) -> str | None:
    """Return canonical versionless arXiv ID from an arxiv.org URL, or None."""
    if not url:
        return None
    parsed = urlsplit(url.strip())
    if not parsed.netloc.lower().endswith("arxiv.org"):
        return None
    match = ARXIV_PATH_RE.search(parsed.path)
    if not match:
        return None
    return match.group(1)


def find_candidates(records: list[dict]) -> list[tuple[dict, str, str]]:
    """Find records missing `first_public_at` with an arxiv.org preprint/paper URL.

    Returns a list of (record, arxiv_base_id, matched_url).
    """
    candidates: list[tuple[dict, str, str]] = []
    for record in records:
        if record.get("first_public_at"):
            continue
        artifacts = record.get("artifacts") or {}
        for field in ("preprint", "paper"):
            url = artifacts.get(field)
            arxiv_id = extract_arxiv_id(url)
            if arxiv_id and isinstance(url, str):
                candidates.append((record, arxiv_id, url.strip()))
                break
    return candidates


def parse_arxiv_batch(xml_text: str) -> dict[str, dict]:
    """Parse an arXiv Atom API batch response into {base_arxiv_id: metadata}.

    Pure function (no network) suitable for offline unit testing.
    """
    root = ET.fromstring(xml_text)
    results: dict[str, dict] = {}
    for entry in root.findall("atom:entry", ATOM_NS):
        id_text = _clean_ws(entry.findtext("atom:id", default="", namespaces=ATOM_NS))
        published_raw = _clean_ws(entry.findtext("atom:published", default="", namespaces=ATOM_NS))
        title = _clean_ws(entry.findtext("atom:title", default="", namespaces=ATOM_NS))
        if not id_text or not published_raw:
            continue
        arxiv_id = extract_arxiv_id(id_text)
        if not arxiv_id:
            continue
        dt = datetime.fromisoformat(published_raw.replace("Z", "+00:00")).astimezone(timezone.utc)
        published_utc = dt.strftime("%Y-%m-%dT%H:%M:%SZ")
        v1_date = published_utc[:10]
        results[arxiv_id] = {
            "arxiv_id": arxiv_id,
            "v1_date": v1_date,
            "published_utc": published_utc,
            "v1_url": f"https://arxiv.org/abs/{arxiv_id}v1",
            "title": title,
        }
    return results


def fetch_arxiv_batch(
    arxiv_ids: list[str],
    *,
    batch_size: int = 20,
    delay_seconds: float = 3.0,
    timeout: int = 45,
) -> dict[str, dict]:
    """Fetch arXiv v1 submission metadata in polite rate-limited batches."""
    unique_ids = list(dict.fromkeys(arxiv_ids))
    merged: dict[str, dict] = {}
    for offset in range(0, len(unique_ids), batch_size):
        chunk = unique_ids[offset : offset + batch_size]
        query = urlencode({"id_list": ",".join(chunk), "max_results": len(chunk)})
        url = f"https://export.arxiv.org/api/query?{query}"
        req = Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/atom+xml"})
        with urlopen(req, timeout=timeout) as resp:
            xml_text = resp.read().decode("utf-8")
        merged.update(parse_arxiv_batch(xml_text))
        if offset + batch_size < len(unique_ids) and delay_seconds > 0:
            time.sleep(delay_seconds)
    return merged


def legacy_date_of(record: dict) -> str:
    evidence = record.get("release_date_evidence") or {}
    legacy = evidence.get("legacy_recorded_at") or {}
    return str(legacy.get("date") or record.get("released") or "")


def apply_verified_date(
    record: dict,
    verified_info: dict,
    *,
    verified_at: str | None = None,
) -> bool:
    """Update a record lacking `first_public_at` while preserving `legacy_recorded_at`.

    Returns True if the record was updated, False if skipped (e.g. already verified).
    """
    if record.get("first_public_at"):
        return False

    v1_date = str(verified_info.get("v1_date") or "").strip()
    v1_url = str(verified_info.get("v1_url") or "").strip()
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", v1_date) or not v1_url.startswith("https://"):
        raise ValueError(f"Invalid verified arXiv info: {verified_info!r}")

    checked_day = verified_at or datetime.now(timezone.utc).strftime("%Y-%m-%d")

    evidence = record.get("release_date_evidence")
    if not isinstance(evidence, dict):
        evidence = {}
        record["release_date_evidence"] = evidence

    if "legacy_recorded_at" not in evidence and record.get("released"):
        prev = str(record["released"])
        artifacts = record.get("artifacts") or {}
        source_url = artifacts.get("paper") or artifacts.get("preprint") or v1_url
        evidence["legacy_recorded_at"] = {
            "date": prev,
            "precision": "month" if len(prev) == 7 else "day",
            "source": source_url,
            "status": "event-type-unclassified",
        }

    record["first_public_at"] = v1_date
    record["released"] = v1_date
    if record.get("time_provenance") == "legacy_unknown" and "published_at" in record:
        record["published_at"] = v1_date

    evidence["first_public_at"] = {
        "source": v1_url,
        "precision": "day",
        "kind": "preprint-v1",
        "verified_at": checked_day,
        "status": "checked",
    }
    return True


def classify_delta(legacy_date: str, v1_date: str | None) -> str:
    if not v1_date:
        return "unmatched"
    if legacy_date == v1_date:
        return "verified-same-day"
    if len(legacy_date) == 7 and v1_date.startswith(legacy_date + "-"):
        return "upgraded-month-to-day"
    return "date-shifted"


def format_audit_table(rows: list[dict[str, str]]) -> str:
    lines = [
        "| Benchmark ID | Legacy Recorded | arXiv ID | Verified v1 Date | Status |",
        "|---|---|---|---|---|",
    ]
    for row in rows:
        lines.append(
            f"| {row['id']} | {row['legacy_recorded_at']} | {row['arxiv_id']} | "
            f"{row['verified_v1_date']} | {row['status']} |"
        )
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Audit and optionally backfill arXiv v1 first_public_at dates."
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        default=True,
        help="Print audit table without modifying data/benchmarks.json (default).",
    )
    parser.add_argument(
        "--apply",
        action="store_true",
        help="Apply verified v1 dates to data/benchmarks.json while preserving legacy_recorded_at.",
    )
    parser.add_argument(
        "--registry",
        type=Path,
        default=REGISTRY,
        help="Path to data/benchmarks.json.",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=None,
        help="Optional cap on the number of candidate records to inspect.",
    )
    parser.add_argument(
        "--batch-size",
        type=int,
        default=20,
        help="Number of arXiv IDs per Atom API request (default: 20).",
    )
    parser.add_argument(
        "--delay",
        type=float,
        default=3.0,
        help="Seconds to pause between arXiv API batches (default: 3.0).",
    )
    args = parser.parse_args(argv)

    records = json.loads(args.registry.read_text(encoding="utf-8"))
    candidates = find_candidates(records)
    if args.limit is not None:
        candidates = candidates[: args.limit]

    if not candidates:
        print("No unverified arXiv-backed records found.")
        return 0

    arxiv_ids = [arxiv_id for _, arxiv_id, _ in candidates]
    verified_map = fetch_arxiv_batch(
        arxiv_ids,
        batch_size=args.batch_size,
        delay_seconds=args.delay,
    )

    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    audit_rows: list[dict[str, str]] = []
    updated_count = 0

    for record, arxiv_id, _ in candidates:
        legacy = legacy_date_of(record)
        info = verified_map.get(arxiv_id)
        v1_date = info["v1_date"] if info else None
        status = classify_delta(legacy, v1_date)
        audit_rows.append(
            {
                "id": str(record["id"]),
                "legacy_recorded_at": legacy or "—",
                "arxiv_id": arxiv_id,
                "verified_v1_date": v1_date or "unmatched",
                "status": status,
            }
        )
        if args.apply and info:
            if apply_verified_date(record, info, verified_at=today):
                updated_count += 1

    print(f"Audited {len(candidates)} unverified arXiv candidate(s):\n")
    print(format_audit_table(audit_rows))

    if args.apply:
        with args.registry.open("w", encoding="utf-8", newline="\n") as fh:
            fh.write(json.dumps(records, indent=2, ensure_ascii=False) + "\n")
        print(f"\nApplied {updated_count} verified arXiv v1 date(s) to {args.registry}.")
        print("Next: regenerate projections with `node scripts/render-readme.mjs` and `python scripts/export_artifacts.py`.")
    else:
        matched = sum(1 for r in audit_rows if r["status"] != "unmatched")
        print(f"\nDry run complete ({matched}/{len(candidates)} matched). Pass --apply to write updates.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
