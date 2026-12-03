#!/usr/bin/env python3
"""Deterministic normalizer for Agent-Benchmark-Radar structured result files.

Enriches every entry in ``data/results/*.json`` with three v4 schema fields:
- ``model_id``: canonical backbone LLM ID from ``data/models.json``, or ``None``
  when model-agnostic, retrieval-only, multi-model ensemble, commercial product
  without a disclosed backbone version, or unreported.
- ``method_name``: clean system / scaffold / protocol label separated from the
  backbone model name.
- ``source_kind``: one of ``"benchmark-paper"``, ``"method-paper"``,
  ``"official-leaderboard"``, or ``"third-party-audit"``.

Backward-compatibility guarantees:
- NEVER adds a ``"model"`` key to an entry that did not already have one.
- NEVER mutates ``id``, ``method``, ``model``, ``score``, ``date``, ``source``,
  or any other pre-existing field.
- Writes deterministic UTF-8 JSON with LF (``\\n``) line endings.
"""

from __future__ import annotations

import argparse
import collections
import json
import re
import sys
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

VALID_SOURCE_KINDS = frozenset(
    {
        "benchmark-paper",
        "method-paper",
        "official-leaderboard",
        "third-party-audit",
    }
)

# Substrings that look like LLM family names but actually identify harnesses,
# embedding/retrieval models, or commercial products without disclosed versions.
_NON_LLM_MASK_PATTERNS = (
    # Agent harnesses containing model brand names
    re.compile(r"\bClaude\s+Code\b", re.IGNORECASE),
    # Embedding / dense-retriever models containing LLM family names
    re.compile(r"\bQwen\d*(?:\.\d+)?(?:[- ]VL)?[- ]Emb(?:edding)?(?:[- ][A-Za-z0-9.]+)*\b", re.IGNORECASE),
    re.compile(r"\bGTE[- ]Qwen\d*[- ][A-Za-z0-9.-]+\b", re.IGNORECASE),
    re.compile(r"\bEmbeddingGemma(?:[- ][A-Za-z0-9.]+)?\b", re.IGNORECASE),
    re.compile(r"\bNemotron[- ]\d+[- ]Embed[- ][A-Za-z0-9.]+\b", re.IGNORECASE),
    re.compile(r"\bpplx[- ]embed[- ][A-Za-z0-9.-]+\b", re.IGNORECASE),
    re.compile(r"\btext[- ]embedding[- ][A-Za-z0-9.-]+\b", re.IGNORECASE),
    # Bundled commercial products without a disclosed backbone model version
    re.compile(r"\bOpenAI\s+Deep\s+Research\b", re.IGNORECASE),
    re.compile(r"\bGemini\s+Deep\s+Research\b(?!\s+\d)", re.IGNORECASE),
    re.compile(r"\bGrok\s+Deeper\s+Search\b", re.IGNORECASE),
    re.compile(r"\bPerplexity\s+Deep\s+Research\b", re.IGNORECASE),
    re.compile(r"\bGoogle\s+Search\s+AI\s+Mode\b", re.IGNORECASE),
)

# Placeholder values in entry["model"] that carry no specific model identity,
# allowing fallback inspection of entry["method"].
_PLACEHOLDER_MODELS = frozenset(
    {
        "",
        "paper best",
        "paper system",
        "paper generic judge",
        "llm judge",
        "generic judge",
        "unknown",
        "unreported",
        "n/a",
        "none",
    }
)

# Family-only or very short aliases that require strict hyphen boundaries so
# they never match prefixes of newer/unknown model variants (e.g., o1 vs o1-x,
# DeepSeek vs DeepSeek-V5, Gemini-3 vs Gemini-3-Ultra).
_STRICT_RIGHT_BOUNDARY_ALIASES = frozenset(
    {
        "o1",
        "o3",
        "deepseek",
        "gemini-3",
        "gemini 3",
        "llama-4",
        "llama 4",
    }
)

# Optional dated/checkpoint suffix immediately following a matched alias when
# stripping model names out of entry["method"].
_TRAILING_SNAPSHOT_RE = re.compile(
    r"^(?:-(?:20\d{2}-\d{2}-\d{2}|20\d{6}|\d{4}|preview|latest|exp|instruct|chat|it|fp8|fp4|sft|tee))+",
    re.IGNORECASE,
)

# Evaluation condition metadata segments (e.g., DataAgentBench) that do not
# name a scaffold on their own.
_CONDITION_SEGMENT_RE = re.compile(
    r"^(?:tuned|hints|no hints|n=\d+(?:[-–]\d+)?|k=\d+|zero[- ]shot|few[- ]shot)$",
    re.IGNORECASE,
)

# Reasoning / effort parentheticals that refine a direct model call.
_EFFORT_MODES = frozenset(
    {
        "low",
        "medium",
        "med",
        "high",
        "xhigh",
        "max",
        "minimal",
        "thinking",
        "no thinking",
        "w/ think",
        "w/o think",
        "no think",
    }
)

# Third-party comparative audit / benchmark repositories.
_THIRD_PARTY_AUDIT_REPOS = frozenset(
    {
        "vectorize-io/hindsight-benchmarks",
    }
)

_ACADEMIC_HOSTS = frozenset(
    {
        "arxiv.org",
        "aclanthology.org",
        "openreview.net",
        "proceedings.neurips.cc",
        "proceedings.mlr.press",
        "dl.acm.org",
        "doi.org",
        "ojs.aaai.org",
        "papers.nips.cc",
    }
)

_LEADERBOARD_HOSTS = frozenset(
    {
        "aicrowd.com",
        "eval.ai",
        "codalab.lisn.upsaclay.fr",
    }
)


def _normalize_dashes(text: str) -> str:
    return text.replace("\u2013", "-").replace("\u2014", "-").replace("\u2212", "-")


def _mask_non_llm(text: str) -> str:
    """Replace known non-LLM substrings with spaces of equal length."""
    masked = text
    for pattern in _NON_LLM_MASK_PATTERNS:
        masked = pattern.sub(lambda m: " " * (m.end() - m.start()), masked)
    return masked


def load_model_catalog(path: Path | None = None) -> dict[str, Any]:
    if path is None:
        path = Path(__file__).resolve().parents[1] / "data" / "models.json"
    return json.loads(path.read_text(encoding="utf-8"))


class AliasMatcher:
    """Deterministic longest-alias-first canonical backbone model matcher."""

    def __init__(self, model_catalog: dict[str, Any]) -> None:
        self.catalog = model_catalog
        models = model_catalog.get("models", {})
        seen_lower: dict[str, str] = {}
        alias_entries: list[tuple[str, str]] = []

        for model_id, info in models.items():
            for alias in info.get("aliases", []):
                norm = _normalize_dashes(alias).strip()
                if not norm:
                    continue
                low = norm.lower()
                if low in seen_lower and seen_lower[low] != model_id:
                    raise ValueError(
                        f"Ambiguous alias {alias!r}: maps to both {seen_lower[low]!r} and {model_id!r}"
                    )
                if low not in seen_lower:
                    seen_lower[low] = model_id
                    alias_entries.append((norm, model_id))

        # Longest alias first; deterministic tie-break on model_id and alias.
        alias_entries.sort(key=lambda item: (-len(item[0]), item[1], item[0].lower()))

        self._compiled: list[tuple[re.Pattern[str], str, str]] = []
        self._by_model: dict[str, list[tuple[re.Pattern[str], str]]] = collections.defaultdict(list)
        for alias, model_id in alias_entries:
            low = alias.lower()
            left = r"(?<![A-Za-z0-9._-])" if len(alias) <= 3 else r"(?<![A-Za-z0-9.])"
            if len(alias) <= 3 or low in _STRICT_RIGHT_BOUNDARY_ALIASES:
                right = r"(?![A-Za-z0-9.-])"
            else:
                right = r"(?![A-Za-z0-9.])"
            pattern = re.compile(f"{left}{re.escape(alias)}{right}", re.IGNORECASE)
            self._compiled.append((pattern, model_id, alias))
            self._by_model[model_id].append((pattern, alias))

    def find_matches(self, text: str) -> list[tuple[int, int, str, str]]:
        """Return non-overlapping matches ``(start, end, model_id, matched_text)``."""
        norm = _normalize_dashes(text)
        masked = _mask_non_llm(norm)
        occupied = [False] * len(masked)
        found: list[tuple[int, int, str, str]] = []

        for pattern, model_id, _alias in self._compiled:
            for match in pattern.finditer(masked):
                start, end = match.span()
                if any(occupied[start:end]):
                    continue
                for idx in range(start, end):
                    occupied[idx] = True
                found.append((start, end, model_id, norm[start:end]))

        found.sort(key=lambda item: item[0])
        return found

    def find_matches_for_model(self, text: str, model_id: str) -> list[tuple[int, int, str]]:
        """Return non-overlapping matches of ``model_id`` aliases inside ``text``."""
        norm = _normalize_dashes(text)
        masked = _mask_non_llm(norm)
        occupied = [False] * len(masked)
        found: list[tuple[int, int, str]] = []

        for pattern, _alias in self._by_model.get(model_id, []):
            for match in pattern.finditer(masked):
                start, end = match.span()
                if any(occupied[start:end]):
                    continue
                for idx in range(start, end):
                    occupied[idx] = True
                found.append((start, end, norm[start:end]))

        found.sort(key=lambda item: item[0])
        return found


_MATCHER_CACHE: dict[int, AliasMatcher] = {}


def build_alias_matcher(model_catalog: dict[str, Any]) -> AliasMatcher:
    key = id(model_catalog)
    matcher = _MATCHER_CACHE.get(key)
    if matcher is None:
        matcher = AliasMatcher(model_catalog)
        _MATCHER_CACHE[key] = matcher
    return matcher


def _resolve_from_text(text: str, matcher: AliasMatcher) -> tuple[str | None, str | None]:
    """Resolve a single unambiguous canonical model_id from text.

    Returns ``(model_id, matched_text)``. Multi-model ensembles (two or more
    distinct LLM backbones combined in the same clause) return ``(None, None)``
    to avoid misattributing ensemble scores to a single model.
    """
    if not text or not text.strip():
        return None, None

    # Handle semicolon-separated role declarations such as:
    # "Gemini-3-Flash-preview (reader); Gemini-2.5-Flash (internal memory calls)"
    if ";" in text:
        segments = [seg.strip() for seg in text.split(";") if seg.strip()]
        primary_segments = [
            seg
            for seg in segments
            if re.search(r"\b(?:reader|primary|agent|backbone|answer|generator)\b", seg, re.IGNORECASE)
        ]
        target_segment = primary_segments[0] if primary_segments else segments[0]
        resolved = _resolve_from_text(target_segment, matcher)
        if resolved[0] is not None:
            return resolved

    matches = matcher.find_matches(text)
    if not matches:
        return None, None

    distinct_ids = list(dict.fromkeys(m[2] for m in matches))
    if len(distinct_ids) == 1:
        return distinct_ids[0], matches[0][3]

    # Multiple distinct LLM models matched (e.g., "Fable-5 + Claude-Opus-4.8",
    # "GPT-5.5 + Claude Sonnet 4.6", "Sonnet 4.6 + GPT5.5-mini + Haiku 4.5").
    # Do not misattribute a multi-model ensemble to a single backbone model.
    return None, None


def resolve_model_id(
    entry: dict[str, Any],
    matcher: AliasMatcher,
) -> tuple[str | None, str | None, str | None]:
    """Resolve ``(model_id, matched_in, matched_text)`` for a result entry."""
    raw_model = entry.get("model")
    if isinstance(raw_model, str) and raw_model.strip():
        if raw_model.strip().lower() not in _PLACEHOLDER_MODELS:
            model_id, matched_text = _resolve_from_text(raw_model, matcher)
            # If entry["model"] explicitly names a non-LLM system/retriever/
            # embedding model (e.g. "Qwen3-Embedding-8B", "BM25", "OpenAI Deep Research"),
            # do NOT fall back to entry["method"], which could hold an abbreviated
            # retriever label like "Qwen3-8B".
            return model_id, ("model" if model_id else None), matched_text

    raw_method = entry.get("method")
    if isinstance(raw_method, str) and raw_method.strip():
        model_id, matched_text = _resolve_from_text(raw_method, matcher)
        return model_id, ("method" if model_id else None), matched_text

    return None, None, None


def _strip_model_spans(text: str, model_id: str, matcher: AliasMatcher) -> tuple[str, bool]:
    """Strip all aliases of ``model_id`` (plus trailing snapshot suffix) from ``text``."""
    matches = matcher.find_matches_for_model(text, model_id)
    if not matches:
        return text, False

    out_parts: list[str] = []
    cursor = 0
    for start, end, _matched in matches:
        if start < cursor:
            continue
        out_parts.append(text[cursor:start])
        # Absorb trailing dated/variant checkpoint suffix if present
        suffix_match = _TRAILING_SNAPSHOT_RE.match(text[end:])
        if suffix_match:
            end += suffix_match.end()
        cursor = end
    out_parts.append(text[cursor:])
    return "".join(out_parts), True


def _clean_connectors(text: str) -> str:
    """Clean dangling separators left after stripping a model name."""
    cleaned = re.sub(r"\(\s*\)|\[\s*\]", "", text)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    # Collapse repeated '+' connectors: "DAIL-SQL +  + Self-Consistency" -> "DAIL-SQL + Self-Consistency"
    cleaned = re.sub(r"\s*\+\s*(?:\+\s*)+", " + ", cleaned)
    # Strip leading/trailing '+' or '/' or '·' or '-' or ':' or ','
    cleaned = re.sub(r"^[\s+·/:,-]+|[\s+·/:,-]+$", "", cleaned)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned


def extract_method_name(
    entry: dict[str, Any],
    model_id: str | None,
    matched_in: str | None,
    matched_text: str | None,
    matcher: AliasMatcher,
) -> str:
    """Extract a clean, human-readable method/scaffold label separated from the model."""
    raw_method = re.sub(r"\s+", " ", str(entry.get("method") or "").strip())
    if not raw_method:
        return "Direct / Base"

    if model_id is None:
        return raw_method

    low_method = raw_method.lower()

    # Crisp normalization for prose baseline descriptions (e.g. DABstep)
    if low_method.startswith("paper baseline;"):
        if "react" in low_method:
            return "ReAct baseline"
        if "reasoning" in low_method:
            return "Reasoning baseline"
        return "Paper baseline"

    # Special case: "Gemini Deep Research 2.5 Pro" carries "Deep Research" inside
    # the matched alias itself.
    matches_in_method = matcher.find_matches_for_model(raw_method, model_id)
    if not matches_in_method:
        return raw_method

    if any("deep research" in m[2].lower() for m in matches_in_method):
        stripped, _ = _strip_model_spans(raw_method, model_id, matcher)
        residual = _clean_connectors(stripped)
        return f"Deep Research · {residual}" if residual else "Deep Research"

    # Case 1: Structured dot-delimited (" · ") or slash-delimited (" / ") segments
    delimiter = " · " if " · " in raw_method else (" / " if " / " in raw_method else None)
    if delimiter is not None:
        raw_segments = [seg.strip() for seg in raw_method.split(delimiter)]
        kept_segments: list[str] = []
        for seg in raw_segments:
            stripped_seg, did_strip = _strip_model_spans(seg, model_id, matcher)
            cleaned_seg = _clean_connectors(stripped_seg) if did_strip else seg
            if cleaned_seg:
                kept_segments.append(cleaned_seg)

        if not kept_segments:
            return "Direct / Base"

        # If every remaining segment is purely evaluation condition metadata
        # (e.g., "GPT-5.2 · hints · n=50" -> ["hints", "n=50"]), prepend "Direct / Base".
        if all(_CONDITION_SEGMENT_RE.match(seg) for seg in kept_segments):
            return " · ".join(["Direct / Base", *kept_segments])

        # Normalize single-token modifier segments if they stood alongside the model
        if len(kept_segments) == 1:
            single_low = kept_segments[0].lower()
            if single_low in {"agent", "benchmark agent", "base agent", "default agent"}:
                return "Agent baseline"

        return " · ".join(kept_segments)

    # Case 2: Unstructured / plus-delimited / parenthesized method string
    stripped, _ = _strip_model_spans(raw_method, model_id, matcher)
    residual = _clean_connectors(stripped)

    if not residual:
        return "Direct / Base"

    # Unwrap a single outer parenthesized group, e.g. "(OpenHands CLI)" or "(xhigh)"
    paren_match = re.fullmatch(r"\(([^()]+)\)", residual)
    if paren_match:
        inner = paren_match.group(1).strip()
        if inner.lower() in _EFFORT_MODES:
            return f"Direct ({inner})"
        return inner

    low_res = residual.lower()
    if low_res in {"agent", "benchmark agent", "base agent", "default agent"}:
        return "Agent baseline"
    if low_res == "judge":
        return "LLM judge"
    if low_res in {"finetuned", "fine-tuned"}:
        return "Fine-tuned"
    if low_res in _EFFORT_MODES:
        return f"Direct ({residual})"
    if low_res == "deep research":
        return "Deep Research"

    return residual


def _extract_arxiv_id(url: str) -> str | None:
    match = re.search(r"arxiv\.org/(?:abs|pdf|html)/(\d{4}\.\d{4,5})", url, re.IGNORECASE)
    return match.group(1) if match else None


def _extract_acl_id(url: str) -> str | None:
    match = re.search(r"aclanthology\.org/([A-Za-z0-9.\-]+?)(?:\.pdf)?/?(?:[?#].*)?$", url, re.IGNORECASE)
    return match.group(1).lower() if match else None


def _extract_github_repo(url: str) -> str | None:
    match = re.search(r"github\.com/([^/]+/[^/?#]+)", url, re.IGNORECASE)
    if not match:
        return None
    repo = match.group(1).lower()
    if repo.endswith(".git"):
        repo = repo[:-4]
    return repo


def _extract_host_path(url: str) -> tuple[str, str]:
    parsed = urlparse(url)
    host = parsed.netloc.lower()
    if host.startswith("www."):
        host = host[4:]
    path = parsed.path.rstrip("/").lower()
    return host, path


def _extract_paper_year(url: str) -> int | None:
    arxiv_id = _extract_arxiv_id(url)
    if arxiv_id:
        return 2000 + int(arxiv_id[:2])
    acl_id = _extract_acl_id(url)
    if acl_id:
        m_new = re.match(r"^(20\d{2})\.", acl_id)
        if m_new:
            return int(m_new.group(1))
        m_old = re.match(r"^[a-z](\d{2})-", acl_id)
        if m_old:
            yy = int(m_old.group(1))
            return (1900 + yy) if yy >= 70 else (2000 + yy)
    return None


def _benchmark_release_year(benchmark: dict[str, Any] | None) -> int | None:
    if not benchmark:
        return None
    released = str(benchmark.get("released") or "")
    match = re.match(r"^(\d{4})", released)
    return int(match.group(1)) if match else None


def _same_url_resource(source: str, artifact_url: str) -> bool:
    if not source or not artifact_url:
        return False
    s_arxiv, a_arxiv = _extract_arxiv_id(source), _extract_arxiv_id(artifact_url)
    if s_arxiv and a_arxiv:
        return s_arxiv == a_arxiv
    s_acl, a_acl = _extract_acl_id(source), _extract_acl_id(artifact_url)
    if s_acl and a_acl:
        return s_acl == a_acl
    s_gh, a_gh = _extract_github_repo(source), _extract_github_repo(artifact_url)
    if s_gh and a_gh:
        return s_gh == a_gh
    s_host, s_path = _extract_host_path(source)
    a_host, a_path = _extract_host_path(artifact_url)
    if not s_host or s_host != a_host:
        return False
    if not a_path:
        return True
    return s_path == a_path or s_path.startswith(a_path + "/")


def classify_source_kind(
    entry: dict[str, Any],
    benchmark: dict[str, Any] | None,
    result_set: dict[str, Any],
    track: dict[str, Any] | None = None,
) -> str:
    """Classify provenance of a result entry into one of 4 canonical source kinds."""
    source = str(entry.get("source") or "").strip()
    artifacts = (benchmark or {}).get("artifacts") or {}
    tracking_status = str(result_set.get("tracking_status") or "").strip()
    track_id = str((track or {}).get("track_id") or "").lower()
    protocol_version = str((track or {}).get("protocol_version") or "").lower()

    source_gh = _extract_github_repo(source)
    source_host, source_path = _extract_host_path(source)
    source_arxiv = _extract_arxiv_id(source)
    source_acl = _extract_acl_id(source)

    # 1. Explicit third-party comparative audit repositories / harnesses
    if source_gh in _THIRD_PARTY_AUDIT_REPOS or "third-party" in protocol_version or "third-party" in track_id:
        return "third-party-audit"

    # 2. Official leaderboard (live tracking, explicit leaderboard artifact, or
    #    official project/competition leaderboard pages)
    if tracking_status == "live":
        return "official-leaderboard"

    leaderboard_url = artifacts.get("leaderboard")
    if leaderboard_url and _same_url_resource(source, leaderboard_url):
        return "official-leaderboard"

    if source_host in _LEADERBOARD_HOSTS or "/leaderboards" in source_path or "/leaderboard" in source_path:
        return "official-leaderboard"

    if source_host == "huggingface.co" and source_path.startswith("/spaces/"):
        return "official-leaderboard"

    if tracking_status == "verified-snapshot" and source_host.endswith(".github.io"):
        return "official-leaderboard"

    # Official GitHub repository hosting a maintained leaderboard snapshot
    # (e.g. openai/mle-bench, salesforce/WikiSQL)
    bench_id = str((benchmark or {}).get("id") or result_set.get("benchmark_id") or "").lower()
    bench_slug = bench_id.replace("-", "")
    code_or_project = [artifacts.get("code"), artifacts.get("project")]
    is_official_repo = any(u and _same_url_resource(source, u) for u in code_or_project) or (
        source_gh is not None and bool(bench_slug) and bench_slug in source_gh.replace("-", "")
    )
    if is_official_repo and ("leaderboard" in protocol_version or "leaderboard" in track_id):
        return "official-leaderboard"

    # 3. Benchmark paper (matches paper/preprint/code/data artifact or paired
    #    preprint <-> camera-ready proceedings version of the benchmark itself)
    for key in ("paper", "preprint", "code", "data"):
        art_url = artifacts.get(key)
        if art_url and _same_url_resource(source, art_url):
            return "benchmark-paper"

    # Cross-venue preprint <-> proceedings match for the same benchmark
    # (e.g., Bright-Pro ACL 2026 <-> arXiv 2605.04018; RAGTruth arXiv 2401.00396
    # <-> ACL 2024; BrowseComp-Plus arXiv 2508.06600 <-> ACL 2026)
    paper_urls = [u for u in (artifacts.get("paper"), artifacts.get("preprint"), artifacts.get("proceedings")) if u]
    if (source_arxiv or source_acl) and paper_urls:
        # Different arXiv IDs or different ACL IDs are NEVER the same paper.
        same_venue_conflict = False
        for purl in paper_urls:
            p_arxiv = _extract_arxiv_id(purl)
            p_acl = _extract_acl_id(purl)
            if source_arxiv and p_arxiv and source_arxiv != p_arxiv:
                same_venue_conflict = True
            if source_acl and p_acl and source_acl != p_acl:
                same_venue_conflict = True

        if not same_venue_conflict:
            src_year = _extract_paper_year(source)
            rel_year = _benchmark_release_year(benchmark)
            year_close = (
                src_year is not None
                and rel_year is not None
                and abs(src_year - rel_year) <= 1
            )
            paper_track_signal = (
                track_id.startswith("paper-")
                or "paper" in protocol_version
                or tracking_status == "paper-snapshot"
            )
            if year_close and paper_track_signal:
                return "benchmark-paper"

    # Official benchmark release post whose URL contains the benchmark slug
    # (e.g., https://openai.com/index/browsecomp/ for browsecomp)
    if bench_slug and bench_slug in source_path.replace("-", "") and tracking_status == "paper-snapshot":
        return "benchmark-paper"

    # 4. External method paper or external method repository
    if source_host in _ACADEMIC_HOSTS or source_gh is not None:
        return "method-paper"

    # 5. Fallback for non-academic external comparative pages
    if tracking_status == "verified-snapshot":
        return "third-party-audit"
    if tracking_status == "paper-snapshot":
        return "benchmark-paper"
    return "method-paper"


def normalize_entry(
    entry: dict[str, Any],
    benchmark: dict[str, Any] | None,
    result_set: dict[str, Any],
    model_catalog: dict[str, Any],
    *,
    track: dict[str, Any] | None = None,
    matcher: AliasMatcher | None = None,
) -> dict[str, Any]:
    """Return a normalized copy of ``entry`` with ``model_id``, ``method_name``, ``source_kind``.

    Guarantees:
    - Never mutates pre-existing fields.
    - Never inserts a ``"model"`` key if it was absent in ``entry``.
    """
    active_matcher = matcher or build_alias_matcher(model_catalog)
    model_id, matched_in, matched_text = resolve_model_id(entry, active_matcher)
    method_name = extract_method_name(entry, model_id, matched_in, matched_text, active_matcher)
    source_kind = classify_source_kind(entry, benchmark, result_set, track=track)

    if source_kind not in VALID_SOURCE_KINDS:
        raise ValueError(f"Invalid source_kind {source_kind!r}")

    normalized = dict(entry)
    normalized["model_id"] = model_id
    normalized["method_name"] = method_name
    normalized["source_kind"] = source_kind
    return normalized


def normalize_result_set(
    result_set: dict[str, Any],
    benchmark: dict[str, Any] | None,
    model_catalog: dict[str, Any],
    *,
    matcher: AliasMatcher | None = None,
) -> dict[str, Any]:
    """Normalize every entry across all tracks of ``result_set``."""
    active_matcher = matcher or build_alias_matcher(model_catalog)
    updated = dict(result_set)
    new_tracks = []
    for track in result_set.get("tracks", []):
        new_track = dict(track)
        new_track["entries"] = [
            normalize_entry(
                entry,
                benchmark,
                result_set,
                model_catalog,
                track=track,
                matcher=active_matcher,
            )
            for entry in track.get("entries", [])
        ]
        new_tracks.append(new_track)
    updated["tracks"] = new_tracks
    return updated


def _resolve_target_files(root: Path, files: list[str] | None, all_files: bool) -> list[Path]:
    results_dir = root / "data" / "results"
    if all_files:
        return sorted(results_dir.glob("*.json"))
    if not files:
        raise ValueError("Specify --files <file...> or --all")
    resolved: list[Path] = []
    for raw in files:
        candidate = Path(raw)
        if not candidate.is_absolute():
            if (root / candidate).is_file():
                candidate = root / candidate
            elif (results_dir / candidate).is_file():
                candidate = results_dir / candidate
        if not candidate.is_file():
            raise FileNotFoundError(f"Result file not found: {raw}")
        resolved.append(candidate)
    return resolved


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Normalize data/results/*.json entries with model_id, method_name, and source_kind."
    )
    parser.add_argument(
        "--files",
        nargs="+",
        help="Explicit result JSON files to normalize (relative to repo root or data/results/).",
    )
    parser.add_argument(
        "--all",
        action="store_true",
        help="Normalize all data/results/*.json files.",
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Dry-run check: exit with code 1 if any target file is not normalized.",
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=Path(__file__).resolve().parents[1],
        help="Repository root directory.",
    )
    parser.add_argument(
        "--summary",
        action="store_true",
        help="Print normalization summary statistics.",
    )
    args = parser.parse_args(argv)

    if args.files and args.all:
        parser.error("Use either --files or --all, not both.")
    if not args.files and not args.all:
        parser.error("Specify --files <file...> or --all.")

    root = args.root.resolve()
    model_catalog = load_model_catalog(root / "data" / "models.json")
    matcher = build_alias_matcher(model_catalog)
    benchmarks_list = json.loads((root / "data" / "benchmarks.json").read_text(encoding="utf-8"))
    benchmarks_by_id = {b["id"]: b for b in benchmarks_list}

    target_files = _resolve_target_files(root, args.files, args.all)

    changed_files: list[Path] = []
    total_entries = 0
    resolved_models = 0
    source_kinds: collections.Counter[str] = collections.Counter()
    matrix_groups: collections.Counter[str] = collections.Counter()
    models_meta = model_catalog.get("models", {})

    for path in target_files:
        original_text = path.read_text(encoding="utf-8")
        result_set = json.loads(original_text)
        benchmark = benchmarks_by_id.get(result_set.get("benchmark_id", ""))
        normalized = normalize_result_set(
            result_set,
            benchmark,
            model_catalog,
            matcher=matcher,
        )

        for track in normalized.get("tracks", []):
            for entry in track.get("entries", []):
                total_entries += 1
                mid = entry.get("model_id")
                if mid is not None:
                    resolved_models += 1
                    group = models_meta.get(mid, {}).get("matrix_group", "other")
                    matrix_groups[group] += 1
                else:
                    matrix_groups["(unassigned)"] += 1
                source_kinds[entry["source_kind"]] += 1

        new_text = json.dumps(normalized, indent=2, ensure_ascii=False) + "\n"
        if new_text != original_text:
            changed_files.append(path)
            if not args.check:
                path.write_text(new_text, encoding="utf-8", newline="\n")

    if args.summary or args.check:
        pct = (resolved_models / total_entries * 100.0) if total_entries else 0.0
        print(
            f"Processed {len(target_files)} files, {total_entries} entries "
            f"({resolved_models}/{total_entries} = {pct:.1f}% resolved model_id)."
        )
        print(f"source_kind breakdown: {dict(source_kinds)}")
        print(f"matrix_group breakdown: {dict(matrix_groups)}")
        print(f"{'Would update' if args.check else 'Updated'} {len(changed_files)} files.")

    if args.check and changed_files:
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
