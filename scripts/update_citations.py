#!/usr/bin/env python3
from __future__ import annotations

import argparse
import html
import json
import os
import re
import subprocess
import sys
import time
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = ROOT / "data" / "benchmarks.json"

S2_BATCH = "https://api.semanticscholar.org/graph/v1/paper/batch?fields=title,citationCount,url,externalIds"
S2_MATCH = "https://api.semanticscholar.org/graph/v1/paper/search/match"
S2_SEARCH = "https://api.semanticscholar.org/graph/v1/paper/search"
S2_BATCH_SIZE = 100

OPENALEX_WORKS = "https://api.openalex.org/works"
OPENALEX_BATCH_SIZE = 40
DEFAULT_OPENALEX_MAILTO = "agent-benchmark-radar@users.noreply.github.com"

TRANSIENT_HTTP_STATUS = {429, 500, 502, 503, 504}


def _s2_external_id(record: dict[str, object]) -> str | None:
    artifacts = record.get("artifacts")
    if not isinstance(artifacts, dict):
        return None
    paper = artifacts.get("preprint") or artifacts.get("paper")
    if not isinstance(paper, str) or not paper.strip():
        return None
    url = paper.strip()
    parsed = urlsplit(url)
    host = parsed.netloc.lower()
    path = parsed.path.strip("/")

    if host.endswith("arxiv.org"):
        match = re.search(r"(?:^|/)(?:abs|pdf)/([^/?#]+)", parsed.path)
        if match:
            arxiv_id = match.group(1).removesuffix(".pdf")
            arxiv_id = re.sub(r"v\d+$", "", arxiv_id)
            return f"ARXIV:{arxiv_id}"
    if host.endswith("aclanthology.org") and path:
        return f"DOI:10.18653/v1/{path.split('/')[0]}"
    if host.endswith("doi.org") and path:
        return f"DOI:{path}"
    if host.endswith("semanticscholar.org"):
        return f"URL:{url}"
    if host.endswith("acm.org") or host.endswith("biorxiv.org") or host.endswith("aclweb.org"):
        return f"URL:{url}"
    return None


def _normalize_doi(doi: str) -> str:
    value = doi.strip()
    lower = value.casefold()
    for prefix in ("https://doi.org/", "http://doi.org/", "https://dx.doi.org/", "http://dx.doi.org/", "doi:"):
        if lower.startswith(prefix):
            value = value[len(prefix) :]
            break
    return value.strip().casefold()


def _url_to_doi(url: str) -> str | None:
    cleaned = url.strip()
    if not cleaned:
        return None
    parsed = urlsplit(cleaned)
    host = parsed.netloc.lower()
    path = parsed.path.strip("/")

    if host.endswith("arxiv.org"):
        match = re.search(r"(?:^|/)(?:abs|pdf)/([^/?#]+)", parsed.path)
        if match:
            arxiv_id = match.group(1).removesuffix(".pdf")
            arxiv_id = re.sub(r"v\d+$", "", arxiv_id)
            return f"10.48550/arxiv.{arxiv_id.lower()}"
    if host.endswith("aclanthology.org") and path:
        anthology_id = path.split("/")[0].removesuffix(".pdf")
        if anthology_id:
            return f"10.18653/v1/{anthology_id}"
    if host.endswith("doi.org") and path:
        return path
    return None


def _openalex_doi(record: dict[str, object]) -> str | None:
    artifacts = record.get("artifacts")
    if not isinstance(artifacts, dict):
        return None
    for key in ("preprint", "paper"):
        candidate = artifacts.get(key)
        if isinstance(candidate, str) and candidate.strip():
            doi = _url_to_doi(candidate)
            if doi:
                return doi
    return None


def _openalex_mailto() -> str:
    return os.environ.get("OPENALEX_MAILTO", "").strip() or DEFAULT_OPENALEX_MAILTO


def _request_json(url: str, *, payload: dict[str, object] | None = None) -> object:
    body = None if payload is None else json.dumps(payload).encode("utf-8")
    host = urlsplit(url).netloc.lower()
    mailto = _openalex_mailto()
    headers = {
        "Accept": "application/json",
        "User-Agent": f"Agent-Benchmark-Radar/1.0 (+https://github.com/H20Zhang/Awesome-Agent-Benchmarks; mailto:{mailto})",
    }
    if body is not None:
        headers["Content-Type"] = "application/json"
    if host.endswith("semanticscholar.org"):
        api_key = os.environ.get("S2_API_KEY")
        if api_key:
            headers["x-api-key"] = api_key
    request = Request(url, data=body, headers=headers, method="POST" if body is not None else "GET")

    delay = 2.0
    last_error: Exception | None = None
    for attempt in range(4):
        try:
            with urlopen(request, timeout=45) as response:
                return json.loads(response.read().decode("utf-8"))
        except HTTPError as exc:
            last_error = exc
            if exc.code not in TRANSIENT_HTTP_STATUS or attempt == 3:
                raise
        except URLError as exc:
            last_error = exc
            if attempt == 3:
                raise
        time.sleep(delay)
        delay *= 2
    assert last_error is not None
    raise last_error


class _CitationTitleParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.title: str | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag.lower() != "meta" or self.title is not None:
            return
        values = {key.lower(): value for key, value in attrs if key and value}
        if values.get("name", "").lower() == "citation_title":
            title = html.unescape(values.get("content", "")).strip()
            self.title = title or None


def _request_text(url: str) -> str:
    headers = {
        "Accept": "text/html,application/xhtml+xml",
        "User-Agent": "Agent-Benchmark-Radar/1.0 (+https://github.com/H20Zhang/Awesome-Agent-Benchmarks)",
    }
    request = Request(url, headers=headers, method="GET")
    delay = 2.0
    last_error: Exception | None = None
    for attempt in range(4):
        try:
            with urlopen(request, timeout=45) as response:
                return response.read().decode("utf-8", errors="replace")
        except HTTPError as exc:
            last_error = exc
            if exc.code not in TRANSIENT_HTTP_STATUS or attempt == 3:
                raise
        except URLError as exc:
            last_error = exc
            if attempt == 3:
                raise
        time.sleep(delay)
        delay *= 2
    assert last_error is not None
    raise last_error


def _normalized_title(value: str) -> str:
    return " ".join(re.sub(r"[\W_]+", " ", html.unescape(value).casefold()).split())


def _s2_title_fallback(record: dict[str, object]) -> dict[str, object] | None:
    artifacts = record.get("artifacts")
    if not isinstance(artifacts, dict):
        return None
    paper_url = artifacts.get("paper")
    if not isinstance(paper_url, str) or not urlsplit(paper_url).netloc.lower().endswith("aclanthology.org"):
        return None

    try:
        parser = _CitationTitleParser()
        parser.feed(_request_text(paper_url))
        if not parser.title:
            return None
        target = _normalized_title(parser.title)
        fields = "title,citationCount,url,externalIds"

        # Semantic Scholar documents /paper/search/match as the endpoint
        # intended for retrieving one paper by closest title match. This
        # avoids the relevance-search failure mode for hyphenated titles.
        time.sleep(1.05)
        match_query = urlencode({"query": parser.title, "fields": fields})
        match_response = _request_json(f"{S2_MATCH}?{match_query}")
        match_candidates: list[dict[str, object]] = []
        if isinstance(match_response, dict):
            data = match_response.get("data")
            if isinstance(data, list):
                match_candidates = [item for item in data if isinstance(item, dict)]
            elif isinstance(match_response.get("paperId"), str):
                match_candidates = [match_response]
        exact_match = [
            candidate
            for candidate in match_candidates
            if isinstance(candidate.get("title"), str)
            and _normalized_title(candidate["title"]) == target
        ]
        if len(exact_match) == 1:
            return exact_match[0]

        # Conservative fallback to relevance search: replace hyphens,
        # then accept only a unique normalized exact-title match.
        time.sleep(1.05)
        search_title = re.sub(r"[-‐‑‒–—]", " ", parser.title)
        query = urlencode(
            {
                "query": search_title,
                "limit": 10,
                "fields": fields,
            }
        )
        response = _request_json(f"{S2_SEARCH}?{query}")
    except (HTTPError, URLError, UnicodeError, ValueError):
        return None

    if not isinstance(response, dict) or not isinstance(response.get("data"), list):
        return None
    matches = [
        candidate
        for candidate in response["data"]
        if isinstance(candidate, dict)
        and isinstance(candidate.get("title"), str)
        and _normalized_title(candidate["title"]) == target
    ]
    if len(matches) == 1:
        return matches[0]

    anthology_id = urlsplit(paper_url).path.strip("/").split("/")[0]
    expected_doi = f"10.18653/v1/{anthology_id}".casefold()
    doi_matches = [
        candidate
        for candidate in matches
        if isinstance(candidate.get("externalIds"), dict)
        and str(candidate["externalIds"].get("DOI", "")).casefold() == expected_doi
    ]
    return doi_matches[0] if len(doi_matches) == 1 else None


def _valid_cached_citation(value: object) -> bool:
    return (
        isinstance(value, dict)
        and value.get("status") == "ok"
        and isinstance(value.get("count"), int)
        and not isinstance(value.get("count"), bool)
        and value.get("count") >= 0
        and isinstance(value.get("paper_id"), str)
        and bool(value.get("paper_id"))
        and isinstance(value.get("url"), str)
        and bool(value.get("url"))
    )


def _s2_citation(paper: object, today: str) -> dict[str, object] | None:
    if not isinstance(paper, dict):
        return None
    count = paper.get("citationCount")
    paper_id = paper.get("paperId")
    paper_url = paper.get("url")
    if (
        not isinstance(count, int)
        or isinstance(count, bool)
        or count < 0
        or not isinstance(paper_id, str)
        or not paper_id.strip()
    ):
        return None
    clean_id = paper_id.strip()
    return {
        "count": count,
        "source": "semantic-scholar",
        "updated_at": today,
        "status": "ok",
        "paper_id": clean_id,
        "url": paper_url if isinstance(paper_url, str) and paper_url.strip() else f"https://www.semanticscholar.org/paper/{clean_id}",
    }


def _openalex_citation(work: object, today: str) -> dict[str, object] | None:
    if not isinstance(work, dict):
        return None
    count = work.get("cited_by_count")
    work_id = work.get("id")
    if (
        not isinstance(count, int)
        or isinstance(count, bool)
        or count < 0
        or not isinstance(work_id, str)
        or not work_id.strip()
    ):
        return None
    clean_url = work_id.strip()
    paper_id = clean_url.rstrip("/").rsplit("/", 1)[-1]
    if not paper_id:
        return None
    return {
        "count": count,
        "source": "openalex",
        "updated_at": today,
        "status": "ok",
        "paper_id": paper_id,
        "url": clean_url,
    }


def _unmatched_citation(source: str, today: str, *, status: str = "unmatched") -> dict[str, object]:
    return {
        "count": None,
        "source": source,
        "updated_at": today,
        "status": status,
        "paper_id": None,
        "url": None,
    }


def _s2_batch_lookup(indexed: list[tuple[dict[str, object], str]]) -> list[object]:
    results: list[object] = []
    for start in range(0, len(indexed), S2_BATCH_SIZE):
        chunk = indexed[start : start + S2_BATCH_SIZE]
        response = _request_json(S2_BATCH, payload={"ids": [external_id for _, external_id in chunk]})
        if not isinstance(response, list) or len(response) != len(chunk):
            raise RuntimeError("Semantic Scholar batch response shape drift")
        results.extend(response)
    return results


def _openalex_batch_lookup(
    records_with_ids: list[tuple[dict[str, object], str]],
    *,
    strict: bool = True,
) -> dict[str, dict[str, object]]:
    unique_dois: list[str] = []
    seen: set[str] = set()
    for _record, doi in records_with_ids:
        norm = _normalize_doi(doi)
        if norm and norm not in seen:
            seen.add(norm)
            unique_dois.append(norm)

    works_by_doi: dict[str, dict[str, object]] = {}
    mailto = _openalex_mailto()
    for chunk_index, start in enumerate(range(0, len(unique_dois), OPENALEX_BATCH_SIZE)):
        chunk = unique_dois[start : start + OPENALEX_BATCH_SIZE]
        filter_value = "|".join(f"https://doi.org/{doi}" for doi in chunk)
        query = urlencode(
            {
                "filter": f"doi:{filter_value}",
                "per-page": "50",
                "select": "id,doi,cited_by_count,title",
                "mailto": mailto,
            },
            safe=":|/,",
        )
        url = f"{OPENALEX_WORKS}?{query}"
        if chunk_index > 0:
            time.sleep(0.2)
        try:
            response = _request_json(url)
        except (HTTPError, URLError, TimeoutError):
            if strict:
                raise
            break

        if not isinstance(response, dict) or not isinstance(response.get("results"), list):
            if strict:
                raise RuntimeError("OpenAlex response shape drift")
            continue

        for work in response["results"]:
            if not isinstance(work, dict):
                continue
            raw_doi = work.get("doi")
            if not isinstance(raw_doi, str) or not raw_doi.strip():
                continue
            norm_doi = _normalize_doi(raw_doi)
            if norm_doi:
                works_by_doi[norm_doi] = work
    return works_by_doi


def _has_paper_artifact(record: dict[str, object]) -> bool:
    artifacts = record.get("artifacts")
    return isinstance(artifacts, dict) and bool(artifacts.get("paper") or artifacts.get("preprint"))


def _apply_citation(record: dict[str, object], desired: dict[str, object]) -> bool:
    if record.get("citations") != desired:
        record["citations"] = desired
        return True
    return False


def _apply_non_indexed(records: list[dict[str, object]], source: str, today: str) -> bool:
    changed = False
    for record in records:
        has_paper = _has_paper_artifact(record)
        if has_paper and _valid_cached_citation(record.get("citations")):
            continue
        desired = _unmatched_citation(source, today, status="unmatched" if has_paper else "no-paper")
        changed |= _apply_citation(record, desired)
    return changed


def _apply_openalex_targets(
    oa_targets: list[tuple[dict[str, object], str]],
    works_by_doi: dict[str, dict[str, object]],
    today: str,
) -> bool:
    changed = False
    for record, doi in oa_targets:
        citation = _openalex_citation(works_by_doi.get(_normalize_doi(doi)), today)
        if citation is not None:
            changed |= _apply_citation(record, citation)
        elif not _valid_cached_citation(record.get("citations")):
            changed |= _apply_citation(record, _unmatched_citation("openalex", today))
    return changed


def _refresh_citations(records: list[dict[str, object]], today: str, *, source: str = "auto") -> bool:
    if source not in {"auto", "s2", "openalex"}:
        raise ValueError(f"unsupported citation source: {source}")

    changed = False
    if source == "openalex":
        oa_targets: list[tuple[dict[str, object], str]] = []
        non_indexed: list[dict[str, object]] = []
        for record in records:
            doi = _openalex_doi(record)
            if doi is None:
                non_indexed.append(record)
            else:
                oa_targets.append((record, doi))

        works_by_doi = _openalex_batch_lookup(oa_targets, strict=True) if oa_targets else {}
        changed |= _apply_non_indexed(non_indexed, "openalex", today)
        changed |= _apply_openalex_targets(oa_targets, works_by_doi, today)
        return changed

    indexed: list[tuple[dict[str, object], str]] = []
    non_indexed: list[dict[str, object]] = []
    for record in records:
        external_id = _s2_external_id(record)
        if external_id is None:
            non_indexed.append(record)
        else:
            indexed.append((record, external_id))

    s2_response: list[object] | None = None
    s2_error: Exception | None = None
    if indexed:
        try:
            s2_response = _s2_batch_lookup(indexed)
        except HTTPError as exc:
            if source != "auto" or exc.code not in TRANSIENT_HTTP_STATUS:
                raise
            s2_error = exc
        except (URLError, TimeoutError) as exc:
            if source != "auto":
                raise
            s2_error = exc

    if s2_error is not None:
        oa_targets: list[tuple[dict[str, object], str]] = []
        oa_unmappable: list[dict[str, object]] = []
        for record, _external_id in indexed:
            doi = _openalex_doi(record)
            if doi is not None:
                oa_targets.append((record, doi))
            else:
                oa_unmappable.append(record)
        if not oa_targets:
            raise s2_error

        print(
            f"Semantic Scholar unavailable ({s2_error}); falling back to OpenAlex for {len(oa_targets)} records.",
            file=sys.stderr,
        )
        works_by_doi = _openalex_batch_lookup(oa_targets, strict=True)
        changed |= _apply_non_indexed(non_indexed, "openalex", today)
        changed |= _apply_openalex_targets(oa_targets, works_by_doi, today)
        for record in oa_unmappable:
            if not _valid_cached_citation(record.get("citations")) and not isinstance(record.get("citations"), dict):
                changed |= _apply_citation(record, _unmatched_citation("openalex", today))
        return changed

    changed |= _apply_non_indexed(non_indexed, "semantic-scholar", today)
    if not indexed or s2_response is None:
        return changed

    s2_unmatched: list[dict[str, object]] = []
    for (record, _external_id), paper in zip(indexed, s2_response):
        if not isinstance(paper, dict):
            paper = _s2_title_fallback(record)
        citation = _s2_citation(paper, today)
        if citation is not None:
            changed |= _apply_citation(record, citation)
        else:
            s2_unmatched.append(record)

    if s2_unmatched:
        works_by_doi: dict[str, dict[str, object]] = {}
        if source == "auto":
            oa_fallback_targets = [
                (record, doi)
                for record in s2_unmatched
                if (doi := _openalex_doi(record)) is not None
            ]
            if oa_fallback_targets:
                works_by_doi = _openalex_batch_lookup(oa_fallback_targets, strict=False)

        for record in s2_unmatched:
            oa_citation: dict[str, object] | None = None
            if source == "auto":
                doi = _openalex_doi(record)
                if doi is not None:
                    oa_citation = _openalex_citation(works_by_doi.get(_normalize_doi(doi)), today)
            if oa_citation is not None:
                changed |= _apply_citation(record, oa_citation)
            elif not _valid_cached_citation(record.get("citations")):
                changed |= _apply_citation(record, _unmatched_citation("semantic-scholar", today))

    return changed


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Refresh benchmark citation metadata.")
    parser.add_argument("--migrate", action="store_true", help="retired compatibility flag (no-op)")
    parser.add_argument("--date", default=date.today().isoformat(), help="citation refresh date (YYYY-MM-DD)")
    parser.add_argument(
        "--source",
        choices=("auto", "s2", "openalex"),
        default="auto",
        help="citation provider strategy: auto (S2 primary with OpenAlex fallback), s2, or openalex",
    )
    parser.add_argument(
        "--no-render",
        action="store_true",
        help="skip running scripts/render-readme.mjs after updating data/benchmarks.json",
    )
    args = parser.parse_args(argv)

    records = json.loads(REGISTRY.read_text(encoding="utf-8"))
    if not isinstance(records, list):
        raise RuntimeError("benchmark registry must be a JSON array")

    changed = _refresh_citations(records, args.date, source=args.source)
    if changed:
        REGISTRY.write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
    if not args.no_render:
        subprocess.run(["node", str(ROOT / "scripts/render-readme.mjs")], check=True)
    if args.migrate:
        print("Legacy --migrate is retired; README-first generation is already active.")

    print("citation refresh changed files" if changed else "citation refresh: no changes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
