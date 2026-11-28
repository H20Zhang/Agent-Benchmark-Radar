"""Scheduled citation refresh: retain the last verified snapshot on API outages.

The updater saves the registry only after its network phase completes. Transient
network failure therefore leaves every file and verification date untouched.
Malformed responses, authentication errors and publication failures still fail.
"""
from __future__ import annotations

import json
import os
import sys
from datetime import date
from pathlib import Path
from urllib.error import HTTPError, URLError

import update_citations as updater

TRANSIENT_STATUS = {429, 500, 502, 503, 504}
DEFAULT_MAX_AGE_DAYS = 21


def _parse_date(value: date | str | None) -> date:
    if value is None:
        return date.today()
    if isinstance(value, date):
        return value
    return date.fromisoformat(value)


def check_citation_staleness(
    registry_path: Path | str = updater.REGISTRY,
    today: date | str | None = None,
    max_age_days: int = DEFAULT_MAX_AGE_DAYS,
) -> dict[str, object]:
    """Inspect latest verified ok citation date and emit warnings when stale."""
    today_date = _parse_date(today)
    records = json.loads(Path(registry_path).read_text(encoding="utf-8"))
    if not isinstance(records, list):
        raise RuntimeError("benchmark registry must be a JSON array")

    ok_dates: list[date] = []
    for record in records:
        if not isinstance(record, dict):
            continue
        citation = record.get("citations")
        if not isinstance(citation, dict) or citation.get("status") != "ok":
            continue
        updated_at = citation.get("updated_at")
        if not isinstance(updated_at, str):
            continue
        try:
            ok_dates.append(date.fromisoformat(updated_at))
        except ValueError:
            continue

    latest_date = max(ok_dates) if ok_dates else None
    age_days = (today_date - latest_date).days if latest_date is not None else None
    stale = latest_date is None or (age_days is not None and age_days > max_age_days)

    if stale:
        if latest_date is not None:
            message = (
                f"Citation metadata is stale: latest verified ok refresh is "
                f"{latest_date.isoformat()} ({age_days} days old, threshold {max_age_days} days)."
            )
            summary_lines = [
                "### Citation Refresh Staleness Warning",
                "",
                f"- **Latest verified `ok` citation date**: `{latest_date.isoformat()}` ({age_days} days old; threshold: {max_age_days} days)",
                f"- **Records with `status=ok`**: {len(ok_dates)} / {len(records)}",
                "- **Action**: Check Semantic Scholar / OpenAlex API availability and `S2_API_KEY` or `OPENALEX_MAILTO` configuration.",
                "",
            ]
        else:
            message = "Citation metadata is stale: no records have status=ok with a valid updated_at date."
            summary_lines = [
                "### Citation Refresh Staleness Warning",
                "",
                f"- **Latest verified `ok` citation date**: none (threshold: {max_age_days} days)",
                f"- **Records with `status=ok`**: 0 / {len(records)}",
                "- **Action**: Check Semantic Scholar / OpenAlex API availability and registry citation fields.",
                "",
            ]

        print(f"::warning::{message}", file=sys.stderr)
        summary_target = os.environ.get("GITHUB_STEP_SUMMARY", "").strip()
        if summary_target:
            with Path(summary_target).open("a", encoding="utf-8", newline="\n") as handle:
                handle.write("\n".join(summary_lines))

    return {
        "stale": stale,
        "latest_updated_at": latest_date.isoformat() if latest_date is not None else None,
        "age_days": age_days,
        "max_age_days": max_age_days,
        "ok_count": len(ok_dates),
        "total_count": len(records),
    }


def run() -> int:
    try:
        rc = updater.main()
    except HTTPError as exc:
        if exc.code not in TRANSIENT_STATUS:
            raise
        reason = f"citation provider returned HTTP {exc.code}"
    except (URLError, TimeoutError) as exc:
        reason = f"citation provider unavailable ({type(exc).__name__})"
    else:
        if rc == 0 and Path(updater.REGISTRY).exists():
            check_citation_staleness(updater.REGISTRY)
        return rc

    # No replacement count, freshness bump or partial publication is fabricated.
    print(
        "::warning::Citation refresh deferred: " + reason
        + ". Existing counts and verification dates were retained; no refresh completed.",
        file=sys.stderr,
    )
    if Path(updater.REGISTRY).exists():
        check_citation_staleness(updater.REGISTRY)
    return 0


if __name__ == "__main__":
    raise SystemExit(run())
