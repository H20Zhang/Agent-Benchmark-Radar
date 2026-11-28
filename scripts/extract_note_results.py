#!/usr/bin/env python3
"""Extract structured benchmark results from source-reviewed Markdown evidence notes.

Reads `data/benchmarks.json`, `data/note-evidence.json`, and paired notes in
`benchmarks/<id>.en.md` and `benchmarks/<id>.md`, then writes validated
`data/results/<id>.json` files ONLY for benchmarks that do not already have a
result file in `data/results/`.

Design principles:
- Pure Python 3 standard library (zero external dependencies).
- Zero fabricated scores, dates, ranges, or citations: every score is extracted
  verbatim from an evidence table verified in `data/note-evidence.json`.
- Strict non-overwrite guarantee: pre-existing `data/results/*.json` files are
  never modified or overwritten.
- Built-in strict validation mirroring `scripts/lib/results.mjs`.
- Deterministic 2-space indented UTF-8 JSON output with LF (`\n`) line endings.
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass, field
from datetime import date
import html
import json
import math
from pathlib import Path
import re
import sys
import unicodedata
from typing import Any


ROOT_DEFAULT = Path(__file__).resolve().parents[1]

TRACKING_STATES = frozenset({"live", "paper-snapshot", "verified-snapshot"})
DIRECTIONS = frozenset({"higher", "lower"})
ISO_DAY_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
ISO_MONTH_RE = re.compile(r"^\d{4}-\d{2}$")
HTTPS_RE = re.compile(r"^https://")

MISSING_SENTINEL_RE = re.compile(
    r"^(?:[-–—−]+|n\s*/\s*a|na|nr|tbd|none|null|unreported|not\s+reported|unknown|\?|—)$",
    re.IGNORECASE,
)

# Number parsing patterns (applied after normalizing unicode minus and commas)
NUM_TOKEN = r"[-+]?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?"
POS_NUM_TOKEN = r"\d+(?:\.\d+)?(?:[eE][-+]?\d+)?"

PM_RE = re.compile(
    rf"^(?P<prefix>[$€£])?(?P<val>{NUM_TOKEN})\s*(?P<u1>%)?\s*"
    rf"(?:±|\+/-|\+\s*/\s*-)\s*(?P<sd>{POS_NUM_TOKEN})\s*(?P<u2>%)?$"
)
CI_RE = re.compile(
    rf"^(?P<val>{NUM_TOKEN})\s*(?P<u1>%)?\s*"
    rf"[\[\(]\s*(?P<lo>{NUM_TOKEN})\s*(?:[,;]|–|—|\.\.|to|-)\s*(?P<hi>{NUM_TOKEN})\s*[\]\)]$"
)
PAREN_FRAC_RE = re.compile(
    rf"^(?P<val>{NUM_TOKEN})\s*(?P<u1>%)?\s*\(\s*\d+\s*/\s*\d+\s*\)$"
)
PAREN_SD_RE = re.compile(
    rf"^(?P<val>{NUM_TOKEN})\s*(?P<u1>%)?\s*\(\s*±?\s*(?P<sd>{POS_NUM_TOKEN})\s*\)$"
)
PLAIN_NUM_RE = re.compile(
    rf"^(?P<prefix>[$€£])?(?P<val>{NUM_TOKEN})\s*"
    rf"(?P<suffix>%|pp|pts?|ms|s|sec|secs|min|h|hr|hrs|usd)?$",
    re.IGNORECASE,
)

# Header classification patterns
PERCENT_HEADER_RE = re.compile(
    r"(?:\(\s*%\s*\)|（\s*%\s*）|(?:(?<!\d)|@\d+)%\s*$|\bpercent(?:age)?\b)",
    re.IGNORECASE,
)
RANGE_0_100_HEADER_RE = re.compile(r"(?:\(\s*0\s*[–—-]\s*100\s*\)|（\s*0\s*[–—-]\s*100\s*）)")
RANGE_0_1_HEADER_RE = re.compile(r"(?:\(\s*0\s*[–—-]\s*1\s*\)|（\s*0\s*[–—-]\s*1\s*）)")
RANGE_1_5_HEADER_RE = re.compile(r"(?:\(\s*1\s*[–—-]\s*5\s*\)|（\s*1\s*[–—-]\s*5\s*）)")

PURE_UNCERTAINTY_COL_RE = re.compile(
    r"^(?:"
    r"(?:95%|90%|99%)\s*(?:ci|lower|upper|lb|ub)(?:\s+bound)?|"
    r"(?:ci|conf(?:idence)?\s*interval)\s*(?:lower|upper|lo|hi|lb|ub)?|"
    r"(?:lower|upper)\s*(?:bound|ci|limit)?|"
    r"(?:sd|std\.?|std\.?\s*dev\.?|se|sem|stderr|standard\s+(?:deviation|error)|p-?value|variance|iqr)|"
    r".+\b(?:sd|std\.?|se|sem|stderr|standard\s+(?:deviation|error)|p-?value|variance|iqr)\s*(?:\([^)]*\))?"
    r")$",
    re.IGNORECASE,
)

PURE_COUNT_META_COL_RE = re.compile(
    r"^(?:"
    r"#\s*\w.*|"
    r"num(?:ber)?\s+of\b.*|"
    r"n\b|k\b|rank\b|"
    r"sample\s+size|samples?|denominator|denominators|"
    r"tasks?|queries|questions|episodes|sessions|turns|items|examples|records|cases|worlds|instances|"
    r"agreements?|agreement\s+count|false-?positive\s+count|true-?positive\s+count|"
    r"count|counts|total\s+(?:tasks|queries|questions|samples|items|records|episodes|sessions)|"
    r"complete\s+matched\s+pairs|matched\s+pairs|human-audited(?:\s+records)?|"
    r"context(?:\s+length|\s+size|\s+window)?|"
    r"(?:user-message\s+|mean\s+|avg\.?\s+|average\s+|total\s+)?(?:input\s+|output\s+|prompt\s+|completion\s+)?tokens?(?:\s*\([km]\))?|"
    r"(?:mean\s+|avg\.?\s+|average\s+)?(?:steps?|rounds?|turns?)|"
    r"(?:mean\s+|avg\.?\s+|average\s+)?(?:search|browse|tool|model|api|get-document|llm)\s+calls?(?:/\w+)?|"
    r"(?:api\s+)?calls?/(?:query|task|question|episode|checkpoint|instance)|"
    r"completed\s*/\s*attempts?"
    r")$",
    re.IGNORECASE,
)

COST_LATENCY_COL_RE = re.compile(
    r"(?:\b(?:cost|usd|dollar|dollars|price|latency|seconds?|sec|ms|milliseconds?|"
    r"wall\s*time|runtime|duration|overhead|extra\s+tokens?)\b|\$|/(?:checkpoint|query|task|instance)\b)",
    re.IGNORECASE,
)

AGGREGATE_METRIC_RE = re.compile(
    r"\b(?:overall|macro|total\s+score|mean\s+score|weighted\s+avg|avg\.?|average|"
    r"mgs|scs\s+mean|combined|composite|end-to-end|full\s+score|all-?aspect|overall\s+em|"
    r"overall\s+accuracy|overall\s+quality)\b",
    re.IGNORECASE,
)

PRIMARY_EFFECTIVENESS_RE = re.compile(
    r"\b(?:accuracy|acc|pass@\d+|pass\s*%|pass\s+rate|success(?:\s+rate)?|task\s+success|"
    r"completion|exact(?:\s+match)?|em|f1|ndcg(?:@\d+)?|α-ndcg(?:@\d+)?|alpha-ndcg(?:@\d+)?|"
    r"mrr(?:@\d+)?|map(?:@\d+)?|recall(?:@\d+)?|precision(?:@\d+)?|auc|auroc|win\s*rate|"
    r"solve\s*rate|resolved|valid\s+decision\s+rate|decision\s+rate|correctness|agreement|"
    r"utility|preservation|fidelity|faithfulness|score|aer|crag|psr|phs|r-ves|application|"
    r"execution|hit@\d+|hits@\d+|coverage|consistency|calibration|kappa|κ|scs|rouge|bleu)\b",
    re.IGNORECASE,
)

LOWER_IS_BETTER_PRIMARY_RE = re.compile(
    r"\b(?:mae|rmse|mse|mape|smape|cer|wer|error|errors|asr|attack\s+success|hallucination|"
    r"leak|leakage|violation|violations|regret|drift|poison|poisoning|misattribution|"
    r"false\s+positive|false\s+negative|fpr|fnr|disagreement|sensitivity|severity|"
    r"perplexity|ppl|loss|flip|flips|bias|upb|timeout|failure|failures|fail\s+rate|"
    r"over-?use|under-?use|contradiction|inconsistency|ece|brier)\b",
    re.IGNORECASE,
)

HIGHER_OVERRIDE_FOR_NEGATIVE_TERMS_RE = re.compile(
    r"\b(?:free|resistance|defense|mitigation|avoidance|recovery|repair|"
    r"detection\s+(?:accuracy|acc|f1|rate|recall|precision|score)|"
    r"identification\s+(?:accuracy|acc|f1|rate|recall|precision)|"
    r"refusal\s+(?:accuracy|acc|f1|rate|precision|recall)|"
    r"abstention\s+(?:accuracy|acc|f1|rate)|"
    r"safety\s+(?:rate|score|accuracy|compliance))\b",
    re.IGNORECASE,
)

DELTA_COL_RE = re.compile(
    r"(?:^Δ|\b(?:delta|gain|diff|difference|change|drop|gap|improvement|margin)\b)",
    re.IGNORECASE,
)

BOUNDED_0_1_METRIC_RE = re.compile(
    r"\b(?:f1|ndcg|α-ndcg|alpha-ndcg|mrr|map|recall|precision|accuracy|acc|rate|"
    r"auc|auroc|exact\s+match|em|proportion|preservation|agreement|pass@|success|"
    r"correctness|ratio|coverage|fidelity|consistency|hit@|hits@|kappa|κ|rouge|bleu|"
    r"sensitivity|disagreement|leakage|violation|asr|fpr|fnr|ece|brier|b\s*\(0)\b",
    re.IGNORECASE,
)

UNBOUNDED_METRIC_RE = re.compile(
    r"\b(?:usd|cost|dollar|price|latency|seconds?|sec|ms|time|runtime|duration|"
    r"calls?|tokens?|steps?|rounds?|turns?|rmse|mae|mse|loss|perplexity|ppl|"
    r"aer|count|size|tasks?|queries|samples?|denominator|pairs?)\b",
    re.IGNORECASE,
)

SLASH_DENOMINATOR_WORD_RE = re.compile(
    r"^(?:attempts?|total|query|queries|task|tasks|checkpoint|checkpoints|"
    r"instance|instances|example|examples|doc|docs|document|documents|"
    r"turn|turns|step|steps|round|rounds|token|tokens|sec|s|min|hour|hr|day|run|runs|user|users)$",
    re.IGNORECASE,
)

MODEL_COL_HEADER_RE = re.compile(
    r"\b(?:model|backbone|llm|reader|base\s+model|checkpoint|generator)\b",
    re.IGNORECASE,
)
METHOD_COL_HEADER_RE = re.compile(
    r"\b(?:method|system|framework|agent|harness|adapter|approach|retriever|config|configuration)\b",
    re.IGNORECASE,
)

GENERIC_HEADINGS_EN = frozenset(
    {
        "selected primary evidence",
        "selected quantitative evidence",
        "primary evidence",
        "quantitative evidence",
        "key results",
        "main results",
        "results",
        "evidence and inference boundary",
    }
)
GENERIC_HEADINGS_ZH = frozenset(
    {
        "主要证据",
        "精选定量证据",
        "核心证据",
        "主要结果",
        "定量证据",
        "结果",
        "证据与推断边界",
    }
)


@dataclass
class ParsedCell:
    score: int | float
    standard_deviation: int | float | None = None
    confidence_interval: list[int | float] | None = None
    cell_unit: str | None = None
    raw: str = ""


@dataclass
class ParsedTable:
    headers: list[str]
    rows: list[list[str]]


@dataclass
class ExtractionStats:
    total_registry: int = 0
    already_exists: int = 0
    skipped_no_review: list[str] = field(default_factory=list)
    skipped_non_quantitative: list[tuple[str, str]] = field(default_factory=list)
    skipped_no_extractable_tracks: list[tuple[str, str]] = field(default_factory=list)
    created_files: list[str] = field(default_factory=list)
    validation_errors: list[str] = field(default_factory=list)
    total_tracks: int = 0
    total_entries: int = 0


def clean_markdown_text(text: str) -> str:
    """Strip inline Markdown/HTML formatting while keeping readable text."""
    s = html.unescape(text or "")
    s = re.sub(r"<sup>.*?</sup>", "", s, flags=re.IGNORECASE | re.DOTALL)
    s = re.sub(r"<sub>(.*?)</sub>", r"\1", s, flags=re.IGNORECASE | re.DOTALL)
    s = re.sub(r"<br\s*/?>", " ", s, flags=re.IGNORECASE)
    s = re.sub(r"<[^>]+>", "", s)
    # Replace markdown links [label](url) with label
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
    # Strip paired emphasis / inline code markers
    s = s.replace("**", "").replace("__", "").replace("`", "")
    s = re.sub(r"(?<!\w)\*([^*]+)\*(?!\w)", r"\1", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def clean_conditions_prose(text: str) -> str:
    """Extract clean prose from block conditions, stripping any embedded Markdown table."""
    if not text:
        return ""
    kept: list[str] = []
    for raw_line in text.replace("\r\n", "\n").splitlines():
        line = raw_line.strip()
        if not line:
            continue
        if line.startswith("|"):
            break
        if re.match(
            r"^(?:Locator|Fact\s+source|Source\s+location|Source|定位|来源)\s*[:：]",
            line,
            re.IGNORECASE,
        ):
            break
        kept.append(clean_markdown_text(line))
    return re.sub(r"\s+", " ", " ".join(kept)).strip()


def slugify(value: str, fallback: str = "item") -> str:
    """Convert arbitrary label into a clean ASCII lowercase slug."""
    normalized = unicodedata.normalize("NFKD", value or "")
    ascii_text = normalized.encode("ascii", "ignore").decode("ascii").lower()
    slug = re.sub(r"[^a-z0-9]+", "-", ascii_text).strip("-")
    slug = re.sub(r"-{2,}", "-", slug)
    if len(slug) > 64:
        slug = slug[:64].rstrip("-")
    return slug or fallback


def to_number(token: str) -> int | float:
    """Parse a numeric token, preserving int vs float representation cleanly."""
    val = float(token)
    if not math.isfinite(val):
        raise ValueError(f"Non-finite number: {token}")
    if val == 0.0:
        return 0 if ("." not in token and "e" not in token.lower()) else 0.0
    if "." not in token and "e" not in token.lower():
        return int(token)
    return val


def parse_numeric_cell(raw: str) -> ParsedCell | None:
    """Parse a single table cell into a verified numeric value (or None if missing/non-numeric)."""
    if raw is None:
        return None
    s = clean_markdown_text(raw)
    # Strip trailing footnote markers like *, †, ‡
    s = re.sub(r"[\*†‡§¶]+$", "", s).strip()
    if not s or MISSING_SENTINEL_RE.match(s):
        return None
    # Reject explicit inequality bounds rather than fabricating point scores
    if s[0] in {"<", ">", "≤", "≥"}:
        return None

    # Normalize unicode minus directly preceding a digit or currency sign
    s = re.sub(r"[−–—](?=\s*[$€£]?\d)", "-", s)
    # Remove thousands separator commas inside numbers (e.g., 1,200 -> 1200)
    s = re.sub(r"(?<=\d),(?=\d{3}(?:\D|$))", "", s)
    s = re.sub(r"\s+", " ", s).strip()

    m = PM_RE.match(s)
    if m:
        score = to_number(m.group("val"))
        sd = to_number(m.group("sd"))
        unit = "%" if (m.group("u1") or m.group("u2")) else ("USD" if m.group("prefix") == "$" else None)
        return ParsedCell(score=score, standard_deviation=sd, cell_unit=unit, raw=raw)

    m = CI_RE.match(s)
    if m:
        score = to_number(m.group("val"))
        lo = to_number(m.group("lo"))
        hi = to_number(m.group("hi"))
        unit = "%" if m.group("u1") else None
        ci = [lo, hi] if lo <= hi else [hi, lo]
        return ParsedCell(score=score, confidence_interval=ci, cell_unit=unit, raw=raw)

    m = PAREN_FRAC_RE.match(s)
    if m:
        score = to_number(m.group("val"))
        unit = "%" if m.group("u1") else None
        return ParsedCell(score=score, cell_unit=unit, raw=raw)

    m = PAREN_SD_RE.match(s)
    if m:
        score = to_number(m.group("val"))
        sd = to_number(m.group("sd"))
        unit = "%" if m.group("u1") else None
        return ParsedCell(score=score, standard_deviation=sd, cell_unit=unit, raw=raw)

    m = PLAIN_NUM_RE.match(s)
    if m:
        score = to_number(m.group("val"))
        prefix = m.group("prefix") or ""
        suffix = (m.group("suffix") or "").lower()
        unit: str | None = None
        if suffix == "%" or suffix == "pp":
            unit = "%" if suffix == "%" else "pp"
        elif prefix == "$" or suffix == "usd":
            unit = "USD"
        elif suffix in {"s", "sec", "secs"}:
            unit = "s"
        elif suffix == "ms":
            unit = "ms"
        elif suffix == "min":
            unit = "min"
        elif suffix in {"h", "hr", "hrs"}:
            unit = "h"
        elif suffix in {"pt", "pts"}:
            unit = "pts"
        return ParsedCell(score=score, cell_unit=unit, raw=raw)

    return None


def split_top_level_slash(text: str) -> list[str]:
    """Split a label on '/' or '／' outside parentheses/brackets."""
    parts: list[str] = []
    buf: list[str] = []
    depth = 0
    for ch in text:
        if ch in "([{（【":
            depth += 1
            buf.append(ch)
        elif ch in ")]}）】":
            depth = max(0, depth - 1)
            buf.append(ch)
        elif ch in {"/", "／"} and depth == 0:
            part = "".join(buf).strip()
            if part:
                parts.append(part)
            buf = []
        else:
            buf.append(ch)
    tail = "".join(buf).strip()
    if tail:
        parts.append(tail)
    return parts


def split_md_row(line: str) -> list[str]:
    """Split one Markdown table row into stripped cell strings."""
    s = line.strip()
    if s.startswith("|"):
        s = s[1:]
    if s.endswith("|") and not s.endswith(r"\|"):
        s = s[:-1]
    parts = re.split(r"(?<!\\)\|", s)
    return [p.replace(r"\|", "|").replace("&#124;", "|").strip() for p in parts]


def is_md_separator_row(cells: list[str]) -> bool:
    return bool(cells) and all(
        bool(re.fullmatch(r":?-{2,}:?", c.replace(" ", ""))) for c in cells
    )


def extract_evidence_block(note_text: str, block_id: str) -> str | None:
    """Return content between <!-- EVIDENCE:<block_id>:START/END --> with comments removed."""
    start = f"<!-- EVIDENCE:{block_id}:START -->"
    end = f"<!-- EVIDENCE:{block_id}:END -->"
    if note_text.count(start) != 1 or note_text.count(end) != 1:
        return None
    a = note_text.index(start) + len(start)
    b = note_text.index(end, a)
    if b <= a:
        return None
    body = note_text[a:b]
    return re.sub(r"<!--.*?-->", "", body, flags=re.DOTALL)


def extract_block_heading(body: str) -> str:
    """Extract first Markdown heading (## or ###) inside an evidence block."""
    for line in body.splitlines():
        m = re.match(r"^\s*#{2,4}\s+(.+?)\s*$", line)
        if m:
            return clean_markdown_text(m.group(1))
    return ""


def parse_markdown_tables(body: str) -> list[ParsedTable]:
    """Parse all pipe-delimited Markdown tables inside a block body."""
    lines = body.splitlines()
    tables: list[ParsedTable] = []
    i = 0
    n = len(lines)
    while i < n:
        line = lines[i].strip()
        if line.startswith("|") and i + 1 < n and lines[i + 1].strip().startswith("|"):
            header_cells = split_md_row(lines[i])
            sep_cells = split_md_row(lines[i + 1])
            if len(header_cells) >= 2 and is_md_separator_row(sep_cells):
                rows: list[list[str]] = []
                j = i + 2
                while j < n and lines[j].strip().startswith("|"):
                    row_cells = split_md_row(lines[j])
                    if not is_md_separator_row(row_cells):
                        # Pad or trim to header width conservatively
                        if len(row_cells) < len(header_cells):
                            row_cells.extend([""] * (len(header_cells) - len(row_cells)))
                        elif len(row_cells) > len(header_cells):
                            row_cells = row_cells[: len(header_cells)]
                        rows.append(row_cells)
                    j += 1
                if rows:
                    tables.append(
                        ParsedTable(
                            headers=[clean_markdown_text(h) for h in header_cells],
                            rows=rows,
                        )
                    )
                i = j
                continue
        i += 1
    return tables


def expand_dual_slash_columns(table: ParsedTable) -> ParsedTable:
    """Expand Layout-A columns like 'EM / F1 (%)' with '72.1 / 81.4' cells into two columns."""
    new_headers: list[str] = [table.headers[0]]
    col_plans: list[tuple[str, int, int]] = [("copy", 0, 0)]

    for col_idx in range(1, len(table.headers)):
        hdr = table.headers[col_idx]
        hdr_parts = split_top_level_slash(hdr)
        if (
            len(hdr_parts) == 2
            and not SLASH_DENOMINATOR_WORD_RE.match(hdr_parts[1].strip())
        ):
            # Check if every non-missing cell splits into 2 valid numeric cells
            non_missing = 0
            all_splittable = True
            for row in table.rows:
                cell = clean_markdown_text(row[col_idx])
                if not cell or MISSING_SENTINEL_RE.match(cell):
                    continue
                non_missing += 1
                c_parts = split_top_level_slash(cell)
                if len(c_parts) != 2 or any(parse_numeric_cell(p) is None for p in c_parts):
                    all_splittable = False
                    break
            if non_missing > 0 and all_splittable:
                # Propagate trailing unit like (%) from part 1 to part 0 if omitted
                p0, p1 = hdr_parts[0], hdr_parts[1]
                if PERCENT_HEADER_RE.search(p1) and not PERCENT_HEADER_RE.search(p0):
                    p0 = f"{p0} (%)"
                new_headers.extend([p0, p1])
                col_plans.append(("split", col_idx, 0))
                col_plans.append(("split", col_idx, 1))
                continue

        new_headers.append(hdr)
        col_plans.append(("copy", col_idx, 0))

    if len(new_headers) == len(table.headers):
        return table

    new_rows: list[list[str]] = []
    for row in table.rows:
        out_row: list[str] = []
        for mode, src_idx, sub_idx in col_plans:
            if mode == "copy":
                out_row.append(row[src_idx])
            else:
                cell = clean_markdown_text(row[src_idx])
                if not cell or MISSING_SENTINEL_RE.match(cell):
                    out_row.append("")
                else:
                    parts = split_top_level_slash(cell)
                    out_row.append(parts[sub_idx] if sub_idx < len(parts) else "")
        new_rows.append(out_row)

    return ParsedTable(headers=new_headers, rows=new_rows)


def is_long_fact_table(table: ParsedTable) -> tuple[bool, dict[str, int]]:
    """Detect Layout B ('Metric / unit' + 'Result') fact-row tables and return column indices."""
    metric_col = -1
    result_col = -1
    dataset_col = -1
    conditions_col = -1
    source_col = -1

    for idx, hdr in enumerate(table.headers):
        if idx == 0:
            continue
        low = hdr.lower().strip()
        if metric_col < 0 and re.match(r"^metric(?:\s*[/／]\s*unit)?s?$", low):
            metric_col = idx
        elif result_col < 0 and re.match(r"^(?:result|results|value|values|score|scores)$", low):
            result_col = idx
        elif dataset_col < 0 and re.search(r"\b(?:dataset|denominator|split|benchmark|subset|task)\b", low):
            dataset_col = idx
        elif conditions_col < 0 and re.search(r"\b(?:condition|conditions|setting|settings|protocol|notes?)\b", low):
            conditions_col = idx
        elif source_col < 0 and re.search(r"\b(?:source|locator|reference|table)\b", low):
            source_col = idx

    if metric_col >= 0 and result_col >= 0:
        return True, {
            "entity": 0,
            "metric": metric_col,
            "result": result_col,
            "dataset": dataset_col,
            "conditions": conditions_col,
            "source": source_col,
        }
    return False, {}


def score_metric_column(
    header: str,
    parsed_cells: list[ParsedCell | None],
    col_idx: int,
) -> tuple[float, bool]:
    """Score a Layout A numeric column; returns (priority_score, is_evaluation_metric)."""
    valid_count = sum(1 for c in parsed_cells if c is not None)
    total_count = len(parsed_cells)
    if valid_count == 0:
        return -999.0, False

    h = header.strip()
    h_low = h.lower()

    # Pure SD/SE/CI-bound columns
    if (
        PURE_UNCERTAINTY_COL_RE.match(h)
        and "mean" not in h_low
        and "±" not in h
        and "and 95%" not in h_low
    ):
        return -100.0, False

    # Pure count / metadata / size / denominator columns
    if PURE_COUNT_META_COL_RE.match(h):
        return -60.0 + (valid_count / max(total_count, 1)) - 0.01 * col_idx, False

    score = 0.0
    is_eval_metric = True

    if COST_LATENCY_COL_RE.search(h) and not PRIMARY_EFFECTIVENESS_RE.search(h):
        score -= 35.0
        is_eval_metric = False

    if AGGREGATE_METRIC_RE.search(h):
        score += 35.0

    if PRIMARY_EFFECTIVENESS_RE.search(h):
        score += 30.0
    elif LOWER_IS_BETTER_PRIMARY_RE.search(h):
        score += 18.0

    if PERCENT_HEADER_RE.search(h) or any(c and c.cell_unit == "%" for c in parsed_cells):
        score += 10.0
    elif RANGE_0_100_HEADER_RE.search(h) or RANGE_0_1_HEADER_RE.search(h):
        score += 10.0
    elif re.search(r"\b(?:mrr|ndcg|α-ndcg|alpha-ndcg|f1|em|auc|auroc|pass@)\b", h_low):
        score += 10.0

    if "non-oracle" in h_low or "non oracle" in h_low:
        score += 10.0
    elif "oracle" in h_low:
        score -= 25.0

    if re.search(r"\b(?:no rule|head-truncated)\b", h_low):
        score -= 10.0

    if DELTA_COL_RE.search(h):
        score -= 15.0

    if valid_count == total_count:
        score += 5.0
    if valid_count >= 2:
        score += 5.0

    # Gentle left-to-right tie-breaker (table authors place headline metrics first)
    score -= 0.01 * col_idx
    return score, is_eval_metric


def is_paired_sd_column(primary_header: str, next_header: str) -> bool:
    """Return True if next_header is the SD/SE column paired with primary_header."""
    nh = next_header.strip()
    nh_low = nh.lower()
    if re.fullmatch(r"(?:sd|std\.?|se|sem|stderr|std\.?\s*dev\.?|standard\s+(?:deviation|error))", nh_low):
        return True
    m = re.match(r"^(.+?)\s+(?:sd|std\.?|se|sem|stderr)$", nh_low)
    if not m:
        return False
    prefix = m.group(1).strip()
    ph_low = primary_header.strip().lower()
    # e.g. 'SCS mean' + 'SCS SD', 'Full-store B (0–1)' + 'Full-store SD'
    return ph_low.startswith(prefix)


def infer_direction(
    metric_label: str,
    conditions_en: str = "",
    conditions_zh: str = "",
    single_metric_table: bool = False,
) -> str:
    """Infer 'higher' or 'lower' direction for a metric."""
    if "↓" in metric_label:
        return "lower"
    if "↑" in metric_label:
        return "higher"

    cond_en_low = (conditions_en or "").lower()
    if (
        re.search(r"lower\s+is\s+better\s+for\s+(?:all|every)\s+column", cond_en_low)
        or "均越低越好" in (conditions_zh or "")
        or "各列均越低越好" in (conditions_zh or "")
        or (
            single_metric_table
            and ("lower is better" in cond_en_low or "越低越好" in (conditions_zh or ""))
            and "higher is better" not in cond_en_low
            and "越高越好" not in (conditions_zh or "")
        )
    ):
        return "lower"

    if HIGHER_OVERRIDE_FOR_NEGATIVE_TERMS_RE.search(metric_label):
        return "higher"

    if LOWER_IS_BETTER_PRIMARY_RE.search(metric_label):
        return "lower"

    if COST_LATENCY_COL_RE.search(metric_label) and not PRIMARY_EFFECTIVENESS_RE.search(metric_label):
        return "lower"

    return "higher"


def infer_unit(
    metric_label: str,
    parsed_cells: list[ParsedCell],
    conditions_en: str = "",
) -> str:
    """Infer clean unit string without fabricating percentage semantics."""
    # Explicit cell units first
    cell_units = [c.cell_unit for c in parsed_cells if c.cell_unit]
    if cell_units:
        # Use most frequent non-empty cell unit
        return max(set(cell_units), key=cell_units.count)

    h = metric_label.strip()
    h_low = h.lower()

    if PERCENT_HEADER_RE.search(h):
        return "%"
    if re.search(r"\b(?:usd|dollars?)\b|\$", h_low):
        return "USD"
    if re.search(r"\b(?:milliseconds?|ms)\b|\(\s*ms\s*\)", h_low):
        return "ms"
    if re.search(r"\b(?:seconds?|secs?)\b|\(\s*s\s*\)", h_low):
        return "s"
    if re.search(r"\b(?:minutes?|mins?)\b|\(\s*min\s*\)", h_low):
        return "min"
    if re.search(r"\bcalls?(?:/\w+|\s*\([^)]*\))?$", h_low):
        return "calls"
    if re.search(r"\btokens?(?:/\w+|\s*\([^)]*\))?$", h_low):
        return "tokens"
    if re.fullmatch(
        r"(?:mean|avg\.?|average|median|total|#)?\s*(?:search\s+|agent\s+|interaction\s+)?(?:steps|rounds|turns)(?:\s*\([^)]*\))?",
        h_low,
    ):
        return "steps"

    scores = [c.score for c in parsed_cells]
    # Check conditions prose for explicit percentage wording ONLY for bounded-like eval metrics
    cond_low = (conditions_en or "").lower()
    if (
        scores
        and all(0 <= s <= 100 for s in scores)
        and max(scores) > 1.0
        and not UNBOUNDED_METRIC_RE.search(h)
        and (PRIMARY_EFFECTIVENESS_RE.search(h) or LOWER_IS_BETTER_PRIMARY_RE.search(h))
        and re.search(
            r"\b(?:scores?\s+are\s+(?:four-domain\s+mean\s+)?percentages?|"
            r"is\s+in\s+percent|are\s+percentages?|percentage\s+accuracy|"
            r"both\s+columns\s+are\s+percentages?)\b",
            cond_low,
        )
    ):
        return "%"

    # Specific canonical metric units when dimensionless
    for pat, label in (
        (r"\b((?:α-|alpha-)?ndcg@\d+)\b", None),
        (r"\b(mrr@\d+)\b", None),
        (r"\b(map@\d+)\b", None),
        (r"\b(recall@\d+)\b", None),
        (r"\b(hit@\d+|hits@\d+)\b", None),
        (r"\b(pass@\d+)\b", None),
        (r"\bf1\b", "F1"),
        (r"\bem\b", "EM"),
        (r"\bauroc\b", "AUROC"),
        (r"\bauc\b", "AUC"),
        (r"\brmse\b", "RMSE"),
        (r"\bmae\b", "MAE"),
        (r"\bmse\b", "MSE"),
    ):
        m = re.search(pat, h, re.IGNORECASE)
        if m:
            return label if label is not None else m.group(1)

    return "score"


def infer_range(
    metric_label: str,
    unit: str,
    scores: list[int | float],
) -> list[int] | None:
    """Infer metric range ONLY when strictly justified and containing every score."""
    if not scores:
        return None
    if DELTA_COL_RE.search(metric_label):
        return None

    lo_s, hi_s = min(scores), max(scores)

    if unit == "%":
        return [0, 100] if (0 <= lo_s and hi_s <= 100) else None

    if RANGE_0_100_HEADER_RE.search(metric_label):
        return [0, 100] if (0 <= lo_s and hi_s <= 100) else None

    if RANGE_0_1_HEADER_RE.search(metric_label):
        return [0, 1] if (0 <= lo_s and hi_s <= 1) else None

    if RANGE_1_5_HEADER_RE.search(metric_label):
        return [1, 5] if (1 <= lo_s and hi_s <= 5) else None

    if (
        0 <= lo_s
        and hi_s <= 1
        and BOUNDED_0_1_METRIC_RE.search(metric_label)
        and not UNBOUNDED_METRIC_RE.search(metric_label)
    ):
        return [0, 1]

    return None


def infer_metric_family(metric_label: str, direction: str) -> str:
    """Classify metric into canonical family tags used by scripts/lib/results.mjs."""
    h = metric_label.lower()
    if COST_LATENCY_COL_RE.search(metric_label) and not PRIMARY_EFFECTIVENESS_RE.search(metric_label):
        return "efficiency"
    if (
        re.search(r"\b(?:calls?|tokens?)(?:/\w+|\s*\([^)]*\))?$", h)
        or re.fullmatch(
            r"(?:mean|avg\.?|average|median|total|#)?\s*(?:search\s+|agent\s+|interaction\s+)?(?:steps|rounds|turns)(?:\s*\([^)]*\))?",
            h,
        )
    ) and not PRIMARY_EFFECTIVENESS_RE.search(metric_label):
        return "efficiency"
    if re.search(r"\b(?:leak|leakage|hallucination|asr|attack|poison|violation|safety|psr|over-?use|under-?use|refusal|abstention)\b", h):
        return "safety-robustness"
    if re.search(r"\b(?:ndcg|mrr|map|recall|precision|hit@|hits@|all-?aspect|any-?aspect|aspect-?coverage|retrieval)\b", h):
        return "ranking"
    if re.search(r"\b(?:success|pass@|pass\s*%|completion|solved|resolved|execution|win\s*rate)\b", h):
        return "task-success"
    if re.search(r"\b(?:accuracy|acc|exact|em|correctness|decision\s+rate|agreement|application)\b", h):
        return "accuracy"
    if re.search(r"\b(?:mae|rmse|mse|error|regret|drift|sensitivity|disagreement|loss|perplexity|ece|brier)\b", h):
        return "error"
    if re.search(r"\b(?:f1|rouge|bleu|scs|mgs|aer|quality|score|utility|fidelity|faithfulness|preservation|kappa|κ|phs)\b", h):
        return "quality"
    return "error" if direction == "lower" else "other"


def clean_metric_display_label(raw_label: str) -> str:
    """Clean arrows and redundant whitespace from metric label."""
    s = clean_markdown_text(raw_label)
    s = re.sub(r"\s*[↑↓]\s*", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def resolve_entry_date(benchmark: dict[str, Any], reviewed_at: str) -> str:
    """Return a valid YYYY-MM-DD date from benchmark release metadata or review date."""
    candidates: list[str] = []
    for key in ("first_public_at", "released", "publication_at", "data_release_at"):
        val = benchmark.get(key)
        if isinstance(val, str) and val.strip():
            candidates.append(val.strip())

    # Prefer full YYYY-MM-DD dates first
    for val in candidates:
        if ISO_DAY_RE.match(val):
            try:
                date.fromisoformat(val)
                return val
            except ValueError:
                pass

    # Next accept YYYY-MM -> YYYY-MM-01
    for val in candidates:
        if ISO_MONTH_RE.match(val):
            day_val = f"{val}-01"
            try:
                date.fromisoformat(day_val)
                return day_val
            except ValueError:
                pass

    # Fallback to verified reviewed_at
    if ISO_DAY_RE.match(reviewed_at):
        date.fromisoformat(reviewed_at)
        return reviewed_at
    raise ValueError(f"Cannot resolve valid YYYY-MM-DD date for {benchmark.get('id')}")


def resolve_source_url(
    block: dict[str, Any],
    review: dict[str, Any],
    benchmark: dict[str, Any],
) -> str | None:
    """Resolve verified HTTPS source URL for a quantitative block."""
    url = str(block.get("source_url") or "").strip()
    if HTTPS_RE.match(url):
        return url
    for src in review.get("sources") or []:
        if isinstance(src, dict):
            s_url = str(src.get("url") or "").strip()
            if HTTPS_RE.match(s_url):
                return s_url
    artifacts = benchmark.get("artifacts") or {}
    for key in ("paper", "preprint", "project", "code", "data", "leaderboard"):
        a_url = str(artifacts.get(key) or "").strip()
        if HTTPS_RE.match(a_url):
            return a_url
    return None


def resolve_source_version(review: dict[str, Any], source_url: str) -> str:
    """Look up the declared source version string matching source_url."""
    for src in review.get("sources") or []:
        if isinstance(src, dict) and str(src.get("url") or "").strip() == source_url:
            ver = str(src.get("version") or "").strip()
            if ver:
                return ver
    for src in review.get("sources") or []:
        if isinstance(src, dict):
            ver = str(src.get("version") or "").strip()
            if ver:
                return ver
    return "primary-source"


def build_row_identity_maps(
    block: dict[str, Any],
) -> tuple[dict[str, str], dict[str, str]]:
    """Return (en_label_norm -> row_id, row_id -> zh_label)."""
    row_ids: list[str] = [str(x) for x in (block.get("row_ids") or [])]
    row_labels = block.get("row_labels") or {}
    en_map_raw = row_labels.get("en") or {k: k for k in row_ids}
    zh_map_raw = row_labels.get("zh") or {k: k for k in row_ids}

    en_to_id: dict[str, str] = {}
    for rid in row_ids:
        lbl = clean_markdown_text(str(en_map_raw.get(rid, rid)))
        en_to_id[lbl.lower()] = rid

    id_to_zh: dict[str, str] = {
        rid: clean_markdown_text(str(zh_map_raw.get(rid, rid))) for rid in row_ids
    }
    return en_to_id, id_to_zh


def match_zh_metric_label(
    zh_tables: list[ParsedTable],
    table_idx: int,
    col_idx: int,
    en_table_col_count: int,
    block: dict[str, Any],
    fallback_en: str,
) -> str:
    """Find the corresponding Chinese metric label for a Layout A column."""
    if table_idx < len(zh_tables):
        zh_tbl = expand_dual_slash_columns(zh_tables[table_idx])
        if len(zh_tbl.headers) == en_table_col_count and col_idx < len(zh_tbl.headers):
            return clean_metric_display_label(zh_tbl.headers[col_idx])

    en_labels = (block.get("metric_labels") or {}).get("en") or []
    zh_labels = (block.get("metric_labels") or {}).get("zh") or []
    if len(en_labels) == len(zh_labels) and en_labels:
        fallback_clean = clean_metric_display_label(fallback_en).lower()
        for en_l, zh_l in zip(en_labels, zh_labels):
            if clean_metric_display_label(str(en_l)).lower() == fallback_clean:
                return clean_metric_display_label(str(zh_l))
    return fallback_en


def make_entry_id(row_id: str, method_label: str, used_ids: set[str], row_index: int) -> str:
    """Create a unique, descriptive ASCII slug for a track entry."""
    if re.fullmatch(r"row-\d+", row_id.strip(), re.IGNORECASE):
        base = slugify(method_label, fallback=f"entry-{row_index + 1}")
    else:
        base = slugify(row_id, fallback=slugify(method_label, fallback=f"entry-{row_index + 1}"))
    candidate = base
    suffix = 2
    while candidate in used_ids:
        candidate = f"{base}-{suffix}"
        suffix += 1
    used_ids.add(candidate)
    return candidate


def build_track_labels(
    heading_en: str,
    heading_zh: str,
    metric_en: str,
    metric_zh: str,
    block_id: str,
    multi_track_in_block: bool,
    split_hint_en: str = "",
    split_hint_zh: str = "",
) -> dict[str, str]:
    """Construct clean bilingual track labels without duplicating generic titles."""
    h_en = heading_en.strip()
    h_zh = heading_zh.strip()
    m_en = metric_en.strip()
    m_zh = metric_zh.strip()

    is_generic_en = not h_en or h_en.lower() in GENERIC_HEADINGS_EN
    is_generic_zh = not h_zh or h_zh in GENERIC_HEADINGS_ZH

    if multi_track_in_block:
        parts_en = [p for p in (split_hint_en, m_en) if p]
        parts_zh = [p for p in (split_hint_zh, m_zh) if p]
        suffix_en = " · ".join(parts_en) if parts_en else block_id
        suffix_zh = " · ".join(parts_zh) if parts_zh else suffix_en
        label_en = suffix_en if is_generic_en else f"{h_en} · {suffix_en}"
        label_zh = suffix_zh if is_generic_zh else f"{h_zh} · {suffix_zh}"
    else:
        label_en = f"{h_en} · {m_en}" if (h_en and is_generic_en and m_en) else (h_en or m_en or block_id)
        label_zh = f"{h_zh} · {m_zh}" if (h_zh and is_generic_zh and m_zh) else (h_zh or m_zh or label_en)

    return {"zh": label_zh, "en": label_en}


def extract_long_fact_tracks(
    table: ParsedTable,
    col_map: dict[str, int],
    zh_table: ParsedTable | None,
    block: dict[str, Any],
    review: dict[str, Any],
    benchmark: dict[str, Any],
    heading_en: str,
    heading_zh: str,
    entry_date: str,
    source_url: str,
    source_version: str,
    used_track_ids: set[str],
) -> list[tuple[dict[str, Any], float, bool]]:
    """Extract homogeneous tracks from a Layout B ('Metric / unit' + 'Result') fact table."""
    block_id = str(block["id"])
    block_locator = clean_markdown_text(str(block.get("source_locator") or ""))
    cond_en = clean_conditions_prose(str((block.get("conditions") or {}).get("en") or ""))
    cond_zh = clean_conditions_prose(str((block.get("conditions") or {}).get("zh") or ""))
    en_to_id, id_to_zh = build_row_identity_maps(block)

    # Index Chinese rows by row_id for bilingual metric/dataset hints
    zh_rows_by_id: dict[str, list[str]] = {}
    zh_col_map: dict[str, int] = {}
    if zh_table is not None:
        zh_label_to_id = {v.lower(): k for k, v in id_to_zh.items()}
        for z_row in zh_table.rows:
            z_key = clean_markdown_text(z_row[0]).lower()
            if z_key in zh_label_to_id:
                zh_rows_by_id[zh_label_to_id[z_key]] = z_row
        # Align Chinese columns by index when column count matches
        if len(zh_table.headers) == len(table.headers):
            zh_col_map = dict(col_map)

    # Group observations by (normalized_metric_en, normalized_dataset_en)
    groups: dict[tuple[str, str], dict[str, Any]] = {}
    group_order: list[tuple[str, str]] = []

    for row_idx, row in enumerate(table.rows):
        entity_en = clean_markdown_text(row[col_map["entity"]])
        if not entity_en:
            continue
        row_id = en_to_id.get(entity_en.lower(), entity_en)
        raw_metric = clean_markdown_text(row[col_map["metric"]])
        raw_result = row[col_map["result"]]
        raw_dataset = clean_markdown_text(row[col_map["dataset"]]) if col_map["dataset"] >= 0 else ""
        raw_cond = clean_markdown_text(row[col_map["conditions"]]) if col_map["conditions"] >= 0 else ""
        raw_src = clean_markdown_text(row[col_map["source"]]) if col_map["source"] >= 0 else ""

        zh_row = zh_rows_by_id.get(row_id)
        zh_metric_raw = (
            clean_markdown_text(zh_row[zh_col_map["metric"]])
            if (zh_row is not None and "metric" in zh_col_map)
            else ""
        )
        zh_dataset_raw = (
            clean_markdown_text(zh_row[zh_col_map["dataset"]])
            if (zh_row is not None and "dataset" in zh_col_map and zh_col_map["dataset"] >= 0)
            else ""
        )

        # Support slash-paired dual metrics like 'PSR (%) / PHS (...)' -> '39.20 / 56.40'
        metric_parts = split_top_level_slash(raw_metric)
        result_parts = split_top_level_slash(clean_markdown_text(raw_result))
        zh_metric_parts = split_top_level_slash(zh_metric_raw) if zh_metric_raw else []

        paired: list[tuple[str, str, ParsedCell]] = []
        if (
            len(metric_parts) >= 2
            and len(metric_parts) == len(result_parts)
            and all(parse_numeric_cell(rp) is not None for rp in result_parts)
        ):
            for idx_p, (mp, rp) in enumerate(zip(metric_parts, result_parts)):
                parsed = parse_numeric_cell(rp)
                if parsed is not None:
                    zmp = zh_metric_parts[idx_p] if idx_p < len(zh_metric_parts) else mp
                    paired.append((mp, zmp, parsed))
        else:
            parsed = parse_numeric_cell(raw_result)
            if parsed is not None:
                paired.append((raw_metric, zh_metric_raw or raw_metric, parsed))

        for m_en_raw, m_zh_raw, parsed in paired:
            m_en_clean = clean_metric_display_label(m_en_raw) or "Result"
            m_zh_clean = clean_metric_display_label(m_zh_raw) or m_en_clean
            ds_key = raw_dataset.split(";")[0].strip().lower() if raw_dataset else ""
            gkey = (m_en_clean.lower(), ds_key)
            if gkey not in groups:
                groups[gkey] = {
                    "metric_raw_en": m_en_raw,
                    "metric_en": m_en_clean,
                    "metric_zh": m_zh_clean,
                    "dataset_en": raw_dataset,
                    "dataset_zh": zh_dataset_raw,
                    "items": [],
                }
                group_order.append(gkey)
            groups[gkey]["items"].append(
                {
                    "row_idx": row_idx,
                    "row_id": row_id,
                    "method": entity_en,
                    "parsed": parsed,
                    "row_conditions": raw_cond,
                    "row_locator": raw_src or block_locator,
                }
            )

    tracks_out: list[tuple[dict[str, Any], float, bool]] = []
    multi_group = len(group_order) > 1

    for g_idx, gkey in enumerate(group_order):
        grp = groups[gkey]
        items = grp["items"]
        parsed_cells = [it["parsed"] for it in items]
        scores = [c.score for c in parsed_cells]
        metric_raw_en = grp["metric_raw_en"]
        metric_en = grp["metric_en"]
        metric_zh = grp["metric_zh"]

        col_prio, is_eval = score_metric_column(metric_raw_en, parsed_cells, g_idx)
        direction = infer_direction(metric_raw_en, cond_en, cond_zh)
        unit = infer_unit(metric_raw_en, parsed_cells, cond_en)
        metric_range = infer_range(metric_raw_en, unit, scores)
        family = infer_metric_family(metric_raw_en, direction)

        base_tid = f"note-{slugify(block_id, 'results')}"
        if multi_group:
            metric_slug = slugify(metric_en, f"m{g_idx + 1}")[:28].rstrip("-")
            base_tid = f"{base_tid}-{metric_slug}"
        tid = base_tid
        suffix = 2
        while tid in used_track_ids:
            tid = f"{base_tid}-{suffix}"
            suffix += 1
        used_track_ids.add(tid)

        used_entry_ids: set[str] = set()
        entries: list[dict[str, Any]] = []
        for it in items:
            parsed: ParsedCell = it["parsed"]
            eid = make_entry_id(it["row_id"], it["method"], used_entry_ids, it["row_idx"])
            entry: dict[str, Any] = {
                "id": eid,
                "method": it["method"],
                "score": parsed.score,
                "date": entry_date,
                "source": source_url,
                "source_locator": it["row_locator"] or block_locator,
                "source_kind": "benchmark-paper",
            }
            if parsed.standard_deviation is not None:
                entry["standard_deviation"] = parsed.standard_deviation
            if parsed.confidence_interval is not None:
                entry["confidence_interval"] = parsed.confidence_interval
            if it["row_conditions"]:
                entry["conditions"] = it["row_conditions"]
            entries.append(entry)

        ds_short_en = grp["dataset_en"].split(";")[0].strip() if grp["dataset_en"] else ""
        ds_short_zh = (
            re.split(r"[;；]", grp["dataset_zh"])[0].strip()
            if grp["dataset_zh"]
            else ds_short_en
        )

        metric_obj: dict[str, Any] = {
            "id": slugify(metric_en, "score"),
            "family": family,
            "label": metric_en,
            "unit": unit,
            "direction": direction,
        }
        if metric_range is not None:
            metric_obj["range"] = metric_range

        track: dict[str, Any] = {
            "track_id": tid,
            "primary": False,
            "label": build_track_labels(
                heading_en=heading_en,
                heading_zh=heading_zh,
                metric_en=metric_en,
                metric_zh=metric_zh,
                block_id=block_id,
                multi_track_in_block=multi_group,
                split_hint_en=ds_short_en if multi_group else "",
                split_hint_zh=ds_short_zh if multi_group else "",
            ),
            "task": clean_markdown_text(str(benchmark.get("summary") or "")),
            "split": grp["dataset_en"] or block_locator or block_id,
            "protocol_version": f"{source_version} · {block_locator}" if block_locator else source_version,
            "metric": metric_obj,
            "conditions": {
                "zh": cond_zh or f"摘自原文证据表（{block_locator}）。",
                "en": cond_en or f"Extracted from primary paper evidence table ({block_locator}).",
            },
            "comparability_notes": {
                "zh": f"逐字提取自经核验的原始论文证据表（{block_locator}），严格保留原表口径与条件，不可跨协议或跨数据集混排。",
                "en": f"Extracted verbatim from the source-reviewed primary paper table ({block_locator}); preserves reported conditions without cross-protocol or cross-dataset ranking.",
            },
            "entries": entries,
        }
        tracks_out.append((track, col_prio, is_eval))

    return tracks_out


def extract_wide_table_track(
    table: ParsedTable,
    table_idx: int,
    zh_tables: list[ParsedTable],
    block: dict[str, Any],
    benchmark: dict[str, Any],
    heading_en: str,
    heading_zh: str,
    entry_date: str,
    source_url: str,
    source_version: str,
    used_track_ids: set[str],
    multi_table_in_block: bool,
) -> tuple[dict[str, Any], float, bool] | None:
    """Extract the most informative primary metric track from a Layout A wide table."""
    expanded = expand_dual_slash_columns(table)
    headers = expanded.headers
    rows = expanded.rows
    if len(headers) < 2 or not rows:
        return None

    block_id = str(block["id"])
    block_locator = clean_markdown_text(str(block.get("source_locator") or ""))
    cond_en = clean_conditions_prose(str((block.get("conditions") or {}).get("en") or ""))
    cond_zh = clean_conditions_prose(str((block.get("conditions") or {}).get("zh") or ""))
    en_to_id, _ = build_row_identity_maps(block)

    # Parse every column j >= 1
    parsed_by_col: dict[int, list[ParsedCell | None]] = {}
    text_descriptor_cols: list[int] = []
    numeric_candidates: list[tuple[float, bool, int]] = []

    for j in range(1, len(headers)):
        col_cells = [parse_numeric_cell(row[j]) for row in rows]
        parsed_by_col[j] = col_cells
        if any(c is not None for c in col_cells):
            prio, is_eval = score_metric_column(headers[j], col_cells, j)
            numeric_candidates.append((prio, is_eval, j))
        else:
            # Pure text descriptor column (e.g., 'Model' or 'Strongest non-oracle method')
            if any(clean_markdown_text(row[j]) for row in rows):
                text_descriptor_cols.append(j)

    if not numeric_candidates:
        return None

    # Choose highest-priority numeric column
    numeric_candidates.sort(key=lambda item: item[0], reverse=True)
    best_prio, best_is_eval, best_col = numeric_candidates[0]
    best_header = headers[best_col]
    best_cells = parsed_by_col[best_col]

    # Check if next column is a paired SD/SE column
    paired_sd_col: int | None = None
    if best_col + 1 < len(headers) and is_paired_sd_column(best_header, headers[best_col + 1]):
        sd_cells = parsed_by_col.get(best_col + 1) or []
        if any(c is not None and c.score >= 0 for c in sd_cells):
            paired_sd_col = best_col + 1

    # Build entries
    used_entry_ids: set[str] = set()
    entries: list[dict[str, Any]] = []
    valid_parsed: list[ParsedCell] = []

    col0_hdr = headers[0].strip()
    col0_is_model = bool(
        re.fullmatch(
            r"(?:model|backbone|llm|reader|base\s+model|checkpoint|generator)s?",
            col0_hdr,
            re.IGNORECASE,
        )
    )
    col0_counts: dict[str, int] = {}
    for row_idx, row in enumerate(rows):
        if best_cells[row_idx] is not None:
            key0 = clean_markdown_text(row[0]).lower()
            col0_counts[key0] = col0_counts.get(key0, 0) + 1

    for row_idx, row in enumerate(rows):
        parsed = best_cells[row_idx]
        if parsed is None:
            continue

        col0_val = clean_markdown_text(row[0])
        if not col0_val:
            continue
        row_id = en_to_id.get(col0_val.lower(), col0_val)

        method_parts = [col0_val]
        model_val = col0_val if col0_is_model else ""

        for d_idx in text_descriptor_cols:
            d_hdr = headers[d_idx]
            d_val = clean_markdown_text(row[d_idx])
            if not d_val or MISSING_SENTINEL_RE.match(d_val):
                continue
            if MODEL_COL_HEADER_RE.search(d_hdr) and not model_val:
                model_val = d_val
                if col0_counts.get(col0_val.lower(), 0) > 1:
                    method_parts.append(d_val)
            elif col0_is_model and METHOD_COL_HEADER_RE.search(d_hdr):
                # e.g., Backbone | Strongest non-oracle method -> 'MemGPT · Qwen3.6-35B-A3B'
                method_parts = [d_val, col0_val]
            else:
                method_parts.append(d_val)

        method_label = " · ".join(method_parts)
        eid = make_entry_id(row_id, method_label, used_entry_ids, row_idx)

        sd_val = parsed.standard_deviation
        if sd_val is None and paired_sd_col is not None:
            sd_cell = parsed_by_col[paired_sd_col][row_idx]
            if sd_cell is not None and sd_cell.score >= 0:
                sd_val = sd_cell.score

        entry: dict[str, Any] = {
            "id": eid,
            "method": method_label,
            "score": parsed.score,
            "date": entry_date,
            "source": source_url,
            "source_locator": block_locator or block_id,
            "source_kind": "benchmark-paper",
        }
        if model_val:
            entry["model"] = model_val
        if sd_val is not None:
            entry["standard_deviation"] = sd_val
        if parsed.confidence_interval is not None:
            entry["confidence_interval"] = parsed.confidence_interval

        entries.append(entry)
        valid_parsed.append(parsed)

    if not entries:
        return None

    scores = [e["score"] for e in entries]
    metric_en = clean_metric_display_label(best_header)
    metric_zh = match_zh_metric_label(
        zh_tables=zh_tables,
        table_idx=table_idx,
        col_idx=best_col,
        en_table_col_count=len(headers),
        block=block,
        fallback_en=metric_en,
    )
    direction = infer_direction(
        best_header,
        cond_en,
        cond_zh,
        single_metric_table=(len(numeric_candidates) == 1),
    )
    unit = infer_unit(best_header, valid_parsed, cond_en)
    metric_range = infer_range(best_header, unit, scores)
    family = infer_metric_family(best_header, direction)

    base_tid = f"note-{slugify(block_id, 'result')}"
    if multi_table_in_block and table_idx > 0:
        base_tid = f"{base_tid}-t{table_idx + 1}"
    tid = base_tid
    suffix = 2
    while tid in used_track_ids:
        tid = f"{base_tid}-{suffix}"
        suffix += 1
    used_track_ids.add(tid)

    metric_obj: dict[str, Any] = {
        "id": slugify(metric_en, "score"),
        "family": family,
        "label": metric_en,
        "unit": unit,
        "direction": direction,
    }
    if metric_range is not None:
        metric_obj["range"] = metric_range

    track: dict[str, Any] = {
        "track_id": tid,
        "primary": False,
        "label": build_track_labels(
            heading_en=heading_en,
            heading_zh=heading_zh,
            metric_en=metric_en,
            metric_zh=metric_zh,
            block_id=block_id,
            multi_track_in_block=multi_table_in_block,
        ),
        "task": clean_markdown_text(str(benchmark.get("summary") or "")),
        "split": block_locator or block_id,
        "protocol_version": f"{source_version} · {block_locator}" if block_locator else source_version,
        "metric": metric_obj,
        "conditions": {
            "zh": cond_zh or f"摘自原文证据表（{block_locator}）。",
            "en": cond_en or f"Extracted from primary paper evidence table ({block_locator}).",
        },
        "comparability_notes": {
            "zh": f"逐字提取自经核验的原始论文证据表（{block_locator}），严格保留原表口径与条件，不可跨协议或跨数据集混排。",
            "en": f"Extracted verbatim from the source-reviewed primary paper table ({block_locator}); preserves reported conditions without cross-protocol or cross-dataset ranking.",
        },
        "entries": entries,
    }
    return track, best_prio, best_is_eval


def extract_benchmark_result_set(
    benchmark: dict[str, Any],
    review: dict[str, Any],
    en_note_text: str,
    zh_note_text: str,
) -> dict[str, Any] | None:
    """Extract a complete structured result set dict for one quantitative benchmark."""
    bench_id = str(benchmark["id"])
    reviewed_at = str(review.get("reviewed_at") or "").strip()
    if not ISO_DAY_RE.match(reviewed_at):
        return None
    date.fromisoformat(reviewed_at)

    entry_date = resolve_entry_date(benchmark, reviewed_at)
    quant_blocks = [
        b for b in (review.get("blocks") or []) if isinstance(b, dict) and b.get("kind") == "quantitative"
    ]
    if not quant_blocks:
        return None

    used_track_ids: set[str] = set()
    candidates: list[tuple[dict[str, Any], float, bool]] = []

    for block in quant_blocks:
        block_id = str(block.get("id") or "")
        if not block_id:
            continue
        source_url = resolve_source_url(block, review, benchmark)
        if not source_url:
            continue
        source_version = resolve_source_version(review, source_url)

        en_body = extract_evidence_block(en_note_text, block_id)
        zh_body = extract_evidence_block(zh_note_text, block_id) or ""
        if not en_body:
            continue

        heading_en = extract_block_heading(en_body)
        heading_zh = extract_block_heading(zh_body) if zh_body else ""
        en_tables = parse_markdown_tables(en_body)
        zh_tables = parse_markdown_tables(zh_body) if zh_body else []
        if not en_tables:
            continue

        # Merge tables inside the same block if they share identical column headers
        merged_en: list[ParsedTable] = []
        merged_zh: list[ParsedTable] = []
        for idx, tbl in enumerate(en_tables):
            if merged_en and merged_en[-1].headers == tbl.headers:
                merged_en[-1].rows.extend(tbl.rows)
                if idx < len(zh_tables) and merged_zh:
                    merged_zh[-1].rows.extend(zh_tables[idx].rows)
            else:
                merged_en.append(ParsedTable(headers=list(tbl.headers), rows=[list(r) for r in tbl.rows]))
                if idx < len(zh_tables):
                    merged_zh.append(
                        ParsedTable(headers=list(zh_tables[idx].headers), rows=[list(r) for r in zh_tables[idx].rows])
                    )

        multi_tbl = len(merged_en) > 1
        for tbl_idx, tbl in enumerate(merged_en):
            zh_tbl = merged_zh[tbl_idx] if tbl_idx < len(merged_zh) else None
            is_long, col_map = is_long_fact_table(tbl)
            if is_long:
                extracted = extract_long_fact_tracks(
                    table=tbl,
                    col_map=col_map,
                    zh_table=zh_tbl,
                    block=block,
                    review=review,
                    benchmark=benchmark,
                    heading_en=heading_en,
                    heading_zh=heading_zh,
                    entry_date=entry_date,
                    source_url=source_url,
                    source_version=source_version,
                    used_track_ids=used_track_ids,
                )
                candidates.extend(extracted)
            else:
                extracted_one = extract_wide_table_track(
                    table=tbl,
                    table_idx=tbl_idx,
                    zh_tables=merged_zh,
                    block=block,
                    benchmark=benchmark,
                    heading_en=heading_en,
                    heading_zh=heading_zh,
                    entry_date=entry_date,
                    source_url=source_url,
                    source_version=source_version,
                    used_track_ids=used_track_ids,
                    multi_table_in_block=multi_tbl,
                )
                if extracted_one is not None:
                    candidates.append(extracted_one)

    if not candidates:
        return None

    # Drop pure corpus-size/count-only metadata tables (prio <= -55) when real tracks exist
    has_non_meta = any(prio > -55.0 for _, prio, _ in candidates)
    if has_non_meta:
        candidates = [(t, p, e) for (t, p, e) in candidates if p > -55.0]

    # Choose exactly one primary track:
    # 1) First evaluation track with >= 2 entries
    # 2) First any track with >= 2 entries
    # 3) First evaluation track (1 entry)
    # 4) First track
    primary_idx = 0
    for predicate in (
        lambda t, e: e and len(t["entries"]) >= 2,
        lambda t, e: len(t["entries"]) >= 2,
        lambda t, e: e,
    ):
        found = next(
            (i for i, (trk, _, is_eval) in enumerate(candidates) if predicate(trk, is_eval)),
            None,
        )
        if found is not None:
            primary_idx = found
            break

    tracks: list[dict[str, Any]] = []
    for i, (trk, _, _) in enumerate(candidates):
        trk["primary"] = i == primary_idx
        tracks.append(trk)

    return {
        "benchmark_id": bench_id,
        "tracking_status": "paper-snapshot",
        "verified_at": reviewed_at,
        "extraction_source": "note-evidence",
        "comparability_notes": {
            "zh": "本结构化记录逐字提取自经原文核验的评测笔记证据表，保留各轨道的原始口径、分母与实验条件；不构成跨协议排行榜或当前 SOTA 声明。",
            "en": "Extracted verbatim from source-reviewed primary-paper evidence tables in the benchmark note, preserving per-track protocols, denominators, and experimental conditions without cross-protocol ranking or current-SOTA claims.",
        },
        "tracks": tracks,
    }


def validate_result_set(
    result_set: dict[str, Any],
    registry_by_id: dict[str, dict[str, Any]],
) -> list[str]:
    """Strictly validate a result set against every rule in `scripts/lib/results.mjs`."""
    errors: list[str] = []
    bid = result_set.get("benchmark_id")
    if not isinstance(bid, str) or bid not in registry_by_id:
        errors.append(f"Result set references unknown benchmark {bid}")
        return errors

    if result_set.get("tracking_status") not in TRACKING_STATES:
        errors.append(f"{bid} has invalid tracking_status")

    verified_at = result_set.get("verified_at") or ""
    if not isinstance(verified_at, str) or not ISO_DAY_RE.match(verified_at):
        errors.append(f"{bid} has invalid verified_at: {verified_at!r}")
    else:
        try:
            date.fromisoformat(verified_at)
        except ValueError:
            errors.append(f"{bid} has non-calendar verified_at: {verified_at!r}")

    tracks = result_set.get("tracks")
    if not isinstance(tracks, list) or len(tracks) == 0:
        errors.append(f"{bid} has no result tracks")
        return errors

    track_ids: set[str] = set()
    primary_count = 0
    for track in tracks:
        if not isinstance(track, dict):
            errors.append(f"{bid} has non-object track")
            continue
        tid = track.get("track_id")
        if not isinstance(tid, str) or not tid or tid in track_ids:
            errors.append(f"{bid} has missing or duplicate track {tid!r}")
            continue
        track_ids.add(tid)
        if track.get("primary") is True:
            primary_count += 1

        label = track.get("label")
        if not isinstance(label, dict) or not str(label.get("en") or "").strip() or not str(label.get("zh") or "").strip():
            errors.append(f"{bid}/{tid} missing bilingual track label")

        metric = track.get("metric")
        if not isinstance(metric, dict) or metric.get("direction") not in DIRECTIONS:
            errors.append(f"{bid}/{tid} has invalid metric direction")
            continue

        m_range = metric.get("range")
        if m_range is not None:
            if (
                not isinstance(m_range, list)
                or len(m_range) != 2
                or any(isinstance(v, bool) or not isinstance(v, (int, float)) or not math.isfinite(v) for v in m_range)
                or m_range[0] >= m_range[1]
            ):
                errors.append(f"{bid}/{tid} has invalid metric range {m_range!r}")

        ref_target = metric.get("reference_target")
        if ref_target is not None:
            if (
                not isinstance(ref_target, dict)
                or isinstance(ref_target.get("value"), bool)
                or not isinstance(ref_target.get("value"), (int, float))
                or not math.isfinite(ref_target["value"])
                or not HTTPS_RE.match(str(ref_target.get("source") or ""))
            ):
                errors.append(f"{bid}/{tid} has unsourced reference target")

        entries = track.get("entries")
        if not isinstance(entries, list) or len(entries) == 0:
            errors.append(f"{bid}/{tid} has no entries")
            continue

        entry_ids: set[str] = set()
        for entry in entries:
            if not isinstance(entry, dict):
                errors.append(f"{bid}/{tid} has non-object entry")
                continue
            eid = entry.get("id")
            if not isinstance(eid, str) or not eid or eid in entry_ids:
                errors.append(f"{bid}/{tid} has missing or duplicate entry {eid!r}")
                continue
            entry_ids.add(eid)

            method = entry.get("method")
            if not isinstance(method, str) or not method.strip():
                errors.append(f"{bid}/{tid}/{eid} has missing method")

            score = entry.get("score")
            if isinstance(score, bool) or not isinstance(score, (int, float)) or not math.isfinite(score):
                errors.append(f"{bid}/{tid}/{eid} has invalid score {score!r}")
            elif m_range is not None and isinstance(m_range, list) and len(m_range) == 2:
                if score < m_range[0] or score > m_range[1]:
                    errors.append(f"{bid}/{tid}/{eid} score {score} is outside metric range {m_range}")

            sd = entry.get("standard_deviation")
            if sd is not None:
                if isinstance(sd, bool) or not isinstance(sd, (int, float)) or not math.isfinite(sd) or sd < 0:
                    errors.append(f"{bid}/{tid}/{eid} has invalid standard_deviation {sd!r}")

            src = entry.get("source") or ""
            if not isinstance(src, str) or not HTTPS_RE.match(src):
                errors.append(f"{bid}/{tid}/{eid} has invalid source {src!r}")

            edate = entry.get("date") or ""
            if not isinstance(edate, str) or not ISO_DAY_RE.match(edate):
                errors.append(f"{bid}/{tid}/{eid} has invalid date {edate!r}")
            else:
                try:
                    date.fromisoformat(edate)
                except ValueError:
                    errors.append(f"{bid}/{tid}/{eid} has non-calendar date {edate!r}")

    if primary_count != 1:
        errors.append(f"{bid} expected exactly 1 primary track, found {primary_count}")

    return errors


def run_extraction(
    root: Path,
    dry_run: bool = False,
    only_ids: set[str] | None = None,
    verbose: bool = False,
) -> ExtractionStats:
    """Run extraction over all missing quantitative benchmarks in `root`."""
    stats = ExtractionStats()
    benchmarks_path = root / "data" / "benchmarks.json"
    evidence_path = root / "data" / "note-evidence.json"
    results_dir = root / "data" / "results"
    notes_dir = root / "benchmarks"

    benchmarks: list[dict[str, Any]] = json.loads(benchmarks_path.read_text(encoding="utf-8"))
    evidence_doc: dict[str, Any] = json.loads(evidence_path.read_text(encoding="utf-8"))
    reviews: dict[str, Any] = evidence_doc.get("reviews") or {}
    registry_by_id = {str(item["id"]): item for item in benchmarks}

    results_dir.mkdir(parents=True, exist_ok=True)
    existing_ids = {p.stem for p in results_dir.glob("*.json")}
    stats.total_registry = len(benchmarks)

    for benchmark in sorted(benchmarks, key=lambda b: str(b["id"])):
        bid = str(benchmark["id"])
        if only_ids is not None and bid not in only_ids:
            continue

        # STRICT NON-OVERWRITE GUARD: never touch any pre-existing data/results/<id>.json
        out_path = results_dir / f"{bid}.json"
        if bid in existing_ids or out_path.exists():
            stats.already_exists += 1
            continue

        review = reviews.get(bid)
        if not isinstance(review, dict):
            stats.skipped_no_review.append(bid)
            continue

        mode = str(review.get("evidence_mode") or "unknown")
        if mode != "quantitative":
            stats.skipped_non_quantitative.append((bid, mode))
            continue

        en_note_path = notes_dir / f"{bid}.en.md"
        zh_note_path = notes_dir / f"{bid}.md"
        if not en_note_path.is_file():
            stats.skipped_no_extractable_tracks.append((bid, "missing .en.md note"))
            continue

        en_text = en_note_path.read_text(encoding="utf-8").replace("\r\n", "\n")
        zh_text = (
            zh_note_path.read_text(encoding="utf-8").replace("\r\n", "\n")
            if zh_note_path.is_file()
            else ""
        )

        result_set = extract_benchmark_result_set(benchmark, review, en_text, zh_text)
        if result_set is None:
            stats.skipped_no_extractable_tracks.append((bid, "no valid numeric score rows extracted"))
            continue

        errs = validate_result_set(result_set, registry_by_id)
        if errs:
            stats.validation_errors.extend(errs)
            continue

        if not dry_run:
            # Final race-safe guard against overwriting existing file
            if out_path.exists():
                stats.already_exists += 1
                continue
            serialized = json.dumps(result_set, indent=2, ensure_ascii=False) + "\n"
            with out_path.open("w", encoding="utf-8", newline="\n") as fh:
                fh.write(serialized)

        n_tracks = len(result_set["tracks"])
        n_entries = sum(len(t["entries"]) for t in result_set["tracks"])
        stats.created_files.append(bid)
        stats.total_tracks += n_tracks
        stats.total_entries += n_entries

        if verbose:
            primary = next(t for t in result_set["tracks"] if t.get("primary"))
            m = primary["metric"]
            print(
                f"  [+] {bid}: {n_tracks} track(s), {n_entries} entry(ies) | "
                f"primary={primary['track_id']} metric={m['label']!r} "
                f"unit={m['unit']!r} dir={m['direction']} range={m.get('range')}"
            )

    return stats


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Extract verified quantitative note evidence tables into data/results/<id>.json."
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=ROOT_DEFAULT,
        help="Repository root directory (defaults to repo containing scripts/).",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Extract and validate all missing benchmarks without writing JSON files.",
    )
    parser.add_argument(
        "--benchmark",
        action="append",
        default=[],
        help="Limit extraction to specific benchmark ID(s) (may be passed multiple times or comma-separated).",
    )
    parser.add_argument(
        "--verbose",
        action="store_true",
        help="Print per-benchmark extraction details.",
    )
    parser.add_argument(
        "--json-report",
        type=Path,
        default=None,
        help="Optional path to write a machine-readable JSON summary report.",
    )
    args = parser.parse_args(argv)

    only_ids: set[str] | None = None
    if args.benchmark:
        only_ids = set()
        for item in args.benchmark:
            for part in item.split(","):
                part = part.strip()
                if part:
                    only_ids.add(part)

    stats = run_extraction(
        root=args.root.resolve(),
        dry_run=args.dry_run,
        only_ids=only_ids,
        verbose=args.verbose,
    )

    mode_tag = "DRY-RUN" if args.dry_run else "WRITE"
    print(f"[{mode_tag}] Registry benchmarks: {stats.total_registry}")
    print(f"[{mode_tag}] Pre-existing data/results/*.json skipped: {stats.already_exists}")
    print(
        f"[{mode_tag}] Newly extracted benchmarks: {len(stats.created_files)} "
        f"({stats.total_tracks} tracks, {stats.total_entries} entries)"
    )
    print(
        f"[{mode_tag}] Total coverage after run: "
        f"{stats.already_exists + len(stats.created_files)} / {stats.total_registry}"
    )

    if stats.skipped_no_review:
        print(f"[{mode_tag}] Skipped (no note-evidence review): {stats.skipped_no_review}")
    if stats.skipped_non_quantitative:
        print(f"[{mode_tag}] Skipped (non-quantitative): {stats.skipped_non_quantitative}")
    if stats.skipped_no_extractable_tracks:
        print(
            f"[{mode_tag}] Skipped (no extractable numeric tracks): "
            f"{stats.skipped_no_extractable_tracks}"
        )
    if stats.validation_errors:
        print(f"[{mode_tag}] VALIDATION ERRORS ({len(stats.validation_errors)}):", file=sys.stderr)
        for err in stats.validation_errors:
            print(f"  - {err}", file=sys.stderr)

    if args.json_report is not None:
        report = {
            "dry_run": args.dry_run,
            "total_registry": stats.total_registry,
            "already_exists": stats.already_exists,
            "created_count": len(stats.created_files),
            "created_files": stats.created_files,
            "total_tracks": stats.total_tracks,
            "total_entries": stats.total_entries,
            "skipped_no_review": stats.skipped_no_review,
            "skipped_non_quantitative": stats.skipped_non_quantitative,
            "skipped_no_extractable_tracks": stats.skipped_no_extractable_tracks,
            "validation_errors": stats.validation_errors,
        }
        args.json_report.parent.mkdir(parents=True, exist_ok=True)
        with args.json_report.open("w", encoding="utf-8", newline="\n") as fh:
            fh.write(json.dumps(report, indent=2, ensure_ascii=False) + "\n")

    return 1 if stats.validation_errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
