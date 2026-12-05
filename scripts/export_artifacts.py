#!/usr/bin/env python3
"""Deterministically generate machine-readable exports and llms.txt from canonical data.

Outputs:
  - exports/benchmarks.bib
  - exports/benchmarks.csv
  - llms.txt

Pure Python 3 standard library. Use --check in CI to fail when any export is stale.
"""

from __future__ import annotations

import argparse
import csv
import io
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]

AREA_ORDER = (
    "agent-memory",
    "rag",
    "data-agent",
    "coding-swe",
    "computer-use",
    "tool-workflow",
)
AREA_LABELS_EN = {
    "agent-memory": "Agent Memory",
    "rag": "RAG / Agentic Retrieval",
    "data-agent": "Data Agents",
    "coding-swe": "Coding & SWE Agents",
    "computer-use": "Computer-Use & GUI Agents",
    "tool-workflow": "Tool-Use & Enterprise Workflows",
}
CSV_COLUMNS = (
    "id",
    "name",
    "area",
    "released",
    "date_precision",
    "evolution_role",
    "importance",
    "citations_count",
    "citations_source",
    "paper_url",
    "code_url",
    "data_url",
    "leaderboard_url",
    "evaluator_facets",
    "summary_en",
    "summary_zh",
)

ARXIV_PATH_RE = re.compile(
    r"(?:^|/)(?:abs|pdf|html)/([a-z-]+/\d{7}|\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?(?:$|/)",
    re.IGNORECASE,
)


def normalize_ws(value: str | None) -> str:
    if not value:
        return ""
    return re.sub(r"\s+", " ", value).strip()


def resolve_release(record: dict) -> tuple[str, str, str]:
    """Return (date_str, precision, field_name) matching scripts/lib/release-time.mjs."""
    evidence = record.get("release_date_evidence") or {}
    for field in ("first_public_at", "publication_at", "data_release_at"):
        date_val = record.get(field)
        if date_val:
            ev = evidence.get(field) or {}
            precision = ev.get("precision") or ("month" if len(date_val) == 7 else "day")
            return str(date_val), str(precision), field

    legacy = evidence.get("legacy_recorded_at") or {}
    date_val = str(legacy.get("date") or record.get("released") or "")
    precision = legacy.get("precision") or ("month" if len(date_val) == 7 else "day")
    return date_val, str(precision), "legacy_recorded_at"


def sort_records(records: list[dict]) -> list[dict]:
    """Deterministically sort by release date descending, then id ascending."""
    ordered = sorted(records, key=lambda r: str(r.get("id", "")))
    ordered.sort(key=lambda r: resolve_release(r)[0], reverse=True)
    return ordered


def extract_arxiv_id(url: str | None) -> str | None:
    if not url:
        return None
    parsed = urlsplit(url.strip())
    if not parsed.netloc.lower().endswith("arxiv.org"):
        return None
    match = ARXIV_PATH_RE.search(parsed.path)
    if not match:
        return None
    return match.group(1)


def find_arxiv_id(record: dict) -> str | None:
    artifacts = record.get("artifacts") or {}
    for key in ("preprint", "paper"):
        arxiv_id = extract_arxiv_id(artifacts.get(key))
        if arxiv_id:
            return arxiv_id
    return None


def primary_url(record: dict) -> str:
    artifacts = record.get("artifacts") or {}
    for key in ("paper", "preprint", "project", "code", "data", "leaderboard"):
        val = artifacts.get(key)
        if isinstance(val, str) and val.strip():
            return val.strip()
    for val in artifacts.values():
        if isinstance(val, str) and val.startswith("https://"):
            return val.strip()
    return ""


def escape_bibtex(text: str) -> str:
    """Escape LaTeX/BibTeX special characters while preserving brace balance."""
    cleaned = normalize_ws(text)
    # Order matters: backslash first using a placeholder so added braces are not re-escaped.
    out: list[str] = []
    for ch in cleaned:
        if ch == "\\":
            out.append("\\textbackslash{}")
        elif ch == "{":
            out.append("\\{")
        elif ch == "}":
            out.append("\\}")
        elif ch == "%":
            out.append("\\%")
        elif ch == "&":
            out.append("\\&")
        elif ch == "_":
            out.append("\\_")
        elif ch == "#":
            out.append("\\#")
        elif ch == "$":
            out.append("\\$")
        elif ch == "~":
            out.append("\\textasciitilde{}")
        elif ch == "^":
            out.append("\\textasciicircum{}")
        else:
            out.append(ch)
    return "".join(out)


def infer_acl_booktitle(url: str) -> str:
    """Derive canonical venue string from an official ACL Anthology URL slug."""
    slug = urlsplit(url).path.strip("/").lower()
    if "findings-acl" in slug:
        return "Findings of the Association for Computational Linguistics (ACL)"
    if "findings-emnlp" in slug:
        return "Findings of the Association for Computational Linguistics (EMNLP)"
    if "findings-naacl" in slug:
        return "Findings of the Association for Computational Linguistics (NAACL)"
    if "findings-eacl" in slug:
        return "Findings of the Association for Computational Linguistics (EACL)"
    if ".acl-" in slug or re.match(r"^p\d{2}-", slug):
        return "Proceedings of the Annual Meeting of the Association for Computational Linguistics (ACL)"
    if ".emnlp-" in slug or re.match(r"^d\d{2}-", slug):
        return "Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP)"
    if ".naacl-" in slug or re.match(r"^n\d{2}-", slug):
        return "Proceedings of the Conference of the North American Chapter of the Association for Computational Linguistics (NAACL)"
    if ".eacl-" in slug or re.match(r"^e\d{2}-", slug):
        return "Proceedings of the Conference of the European Chapter of the Association for Computational Linguistics (EACL)"
    return "ACL Anthology"


def make_citation_key(record_id: str, year: str, used: set[str]) -> str:
    base = re.sub(r"[^a-z0-9]+", "", record_id.lower()) + year
    if not base or base[0].isdigit():
        base = "bench" + base
    key = base
    suffix_idx = 0
    while key in used:
        key = f"{base}{chr(ord('a') + suffix_idx)}"
        suffix_idx += 1
    used.add(key)
    return key


def load_inputs(root: Path = ROOT) -> tuple[list[dict], dict, dict, list[dict], list[dict]]:
    benchmarks = json.loads((root / "data" / "benchmarks.json").read_text(encoding="utf-8"))
    zh_locales = json.loads(
        (root / "data" / "locales" / "zh" / "benchmarks.json").read_text(encoding="utf-8")
    )
    freshness = json.loads((root / "data" / "freshness.json").read_text(encoding="utf-8"))
    recipes = json.loads((root / "data" / "recipes.json").read_text(encoding="utf-8"))
    opportunities = json.loads((root / "data" / "opportunities.json").read_text(encoding="utf-8"))
    return benchmarks, zh_locales, freshness, recipes, opportunities


def render_bibtex(records: list[dict], freshness: dict) -> str:
    ordered = sort_records(records)
    scan_date = freshness.get("discovery_scan_at", "unknown")
    lines = [
        "% Agent Benchmark Radar — BibTeX Export",
        f"% Records: {len(ordered)} | Discovery scan: {scan_date}",
        "% Generated deterministically by scripts/export_artifacts.py — do not edit manually.",
        "",
    ]

    used_keys: set[str] = set()
    for record in ordered:
        date_str, _, _ = resolve_release(record)
        year = date_str[:4] if len(date_str) >= 4 else "0000"
        artifacts = record.get("artifacts") or {}
        paper_url = str(artifacts.get("paper") or "").strip()
        is_acl = "aclanthology.org" in urlsplit(paper_url).netloc.lower()
        entry_type = "inproceedings" if is_acl else "misc"
        cite_key = make_citation_key(str(record["id"]), year, used_keys)
        url = primary_url(record)
        arxiv_id = find_arxiv_id(record)
        area_label = AREA_LABELS_EN.get(record.get("area", ""), str(record.get("area", "")))
        note_text = f"Area: {area_label}. {normalize_ws(record.get('summary', ''))}"

        fields: list[tuple[str, str]] = [
            ("title", "{" + escape_bibtex(str(record["name"])) + "}"),
            ("year", year),
        ]
        if is_acl:
            fields.append(("booktitle", escape_bibtex(infer_acl_booktitle(paper_url))))
        if arxiv_id:
            fields.append(("eprint", arxiv_id))
            fields.append(("archivePrefix", "arXiv"))
        if url:
            fields.append(("url", url))
        fields.append(("note", escape_bibtex(note_text)))

        lines.append(f"@{entry_type}{{{cite_key},")
        for idx, (fname, fval) in enumerate(fields):
            comma = "," if idx < len(fields) - 1 else ""
            lines.append(f"  {fname} = {{{fval}}}{comma}")
        lines.append("}")
        lines.append("")

    return "\n".join(lines)


def render_csv(records: list[dict], zh_locales: dict) -> str:
    ordered = sort_records(records)
    buf = io.StringIO()
    writer = csv.writer(buf, lineterminator="\n")
    writer.writerow(CSV_COLUMNS)

    for record in ordered:
        record_id = str(record["id"])
        date_str, precision, _ = resolve_release(record)
        citations = record.get("citations") or {}
        cit_count = citations.get("count")
        cit_count_str = "" if cit_count is None else str(cit_count)
        cit_source = str(citations.get("source") or "")
        artifacts = record.get("artifacts") or {}
        paper_url = str(artifacts.get("paper") or artifacts.get("preprint") or "").strip()
        code_url = str(artifacts.get("code") or "").strip()
        data_url = str(artifacts.get("data") or "").strip()
        leaderboard_url = str(artifacts.get("leaderboard") or "").strip()
        facets = record.get("facet_assignments") or {}
        eval_facets = ";".join(str(x) for x in (facets.get("evaluator") or []))
        summary_en = normalize_ws(record.get("summary", ""))
        summary_zh = normalize_ws((zh_locales.get(record_id) or {}).get("summary", ""))

        writer.writerow(
            [
                record_id,
                normalize_ws(record.get("name", "")),
                str(record.get("area", "")),
                date_str,
                precision,
                str(record.get("evolution_role", "")),
                str(record.get("importance", "")),
                cit_count_str,
                cit_source,
                paper_url,
                code_url,
                data_url,
                leaderboard_url,
                eval_facets,
                summary_en,
                summary_zh,
            ]
        )

    return buf.getvalue()


def _pipe_safe(value: str) -> str:
    return normalize_ws(value).replace("|", "/")


def render_llms_txt(
    records: list[dict],
    zh_locales: dict,
    freshness: dict,
    recipes: list[dict],
    opportunities: list[dict],
) -> str:
    del zh_locales  # Reserved for future bilingual projections; note_zh paths are indexed below.
    scan_date = freshness.get("discovery_scan_at", "unknown")
    area_counts = {
        area: sum(1 for r in records if r.get("area") == area) for area in AREA_ORDER
    }

    area_summary = ", ".join(
        f"{AREA_LABELS_EN[a]} ({area_counts[a]})" for a in AREA_ORDER if area_counts[a] > 0
    )

    lines = [
        "# Agent Benchmark Radar",
        "",
        (
            f"> Evidence-first, bilingual (EN/ZH) registry of **{len(records)}** reusable AI agent benchmarks "
            f"across {area_summary}. "
            f"Discovery scan: **{scan_date}**. "
            "Each record documents the evaluated object, protocol, confounders, and coverage gaps without fabricating dates or scores."
        ),
        "",
        "## Core Files & Guides",
        "",
        f"- [README.md](README.md): Primary English reading surface (Latest releases + 6-domain Flagship & Frontier <50% spotlight across {len(records)} benchmarks)",
        f"- [README.zh-CN.md](README.zh-CN.md): Primary Chinese reading surface（最新动态 + 六大领域核心与前沿未解速览，共 {len(records)} 项基准）",
        "- [domains/memory.md](domains/memory.md) / [domains/rag.md](domains/rag.md) / [domains/data.md](domains/data.md) / [domains/coding.md](domains/coding.md) / [domains/gui.md](domains/gui.md) / [domains/tool.md](domains/tool.md): Complete saturation-tiered 6-column scorecards by domain (EN; `.zh-CN.md` for ZH)",
        f"- [library/timeline.en.md](library/timeline.en.md): Full By-Time chronological 6-column saturation scorecard across all {len(records)} benchmarks (EN)",
        f"- [library/timeline.md](library/timeline.md): Full By-Time chronological 6-column saturation scorecard across all {len(records)} benchmarks (ZH)",
        "- [views/frontier.md](views/frontier.md): Pre-filtered Frontier Unsolved (<50% saturation) benchmarks sorted hardest-first (EN)",
        "- [views/frontier.zh-CN.md](views/frontier.zh-CN.md): 预过滤前沿未解（<50% 饱和度）基准按最难优先排序 (ZH)",
        "- [views/most-tested.md](views/most-tested.md): Pre-sorted Most Evaluated & Most Cited benchmarks (EN)",
        "- [views/most-tested.zh-CN.md](views/most-tested.zh-CN.md): 预排序按评测热度与高引经典榜 (ZH)",
        "- [library/README.en.md](library/README.en.md): Complete chronological and area library (EN)",
        "- [library/README.md](library/README.md): Complete chronological and area library (ZH)",
        "- [library/evaluation-recipes.en.md](library/evaluation-recipes.en.md): 15 claim-bounded evaluation recipes (EN)",
        "- [library/evaluation-recipes.md](library/evaluation-recipes.md): 15 claim-bounded evaluation recipes (ZH)",
        "- [library/results.en.md](library/results.en.md): Scope-bounded source result snapshots (EN)",
        "- [matrix/model-x-benchmark.md](matrix/model-x-benchmark.md): Cross-benchmark Model × Benchmark SOTA matrix and model coverage (EN)",
        "- [matrix/model-x-benchmark.zh-CN.md](matrix/model-x-benchmark.zh-CN.md): Cross-benchmark Model × Benchmark SOTA matrix and model coverage (ZH)",
        "- [matrix/method-adoption.md](matrix/method-adoption.md): Cross-benchmark method adoption and launch-to-best progress (EN)",
        "- [matrix/method-adoption.zh-CN.md](matrix/method-adoption.zh-CN.md): Cross-benchmark method adoption and launch-to-best progress (ZH)",
        "- [explorer/README.md](explorer/README.md): Zero-build bilingual interactive evaluation explorer guide (`explorer/index.html`)",
        "- [data/benchmarks.json](data/benchmarks.json): Canonical machine-readable benchmark registry",
        "- [data/locales/zh/benchmarks.json](data/locales/zh/benchmarks.json): Chinese benchmark summaries",
        "- [data/eval-summary.json](data/eval-summary.json): Canonical v4 evaluation analytics index (SOTA matrices, models, methods, chart series)",
        "- [data/models.json](data/models.json): Canonical backbone LLM model catalog, alias table, and 8 matrix families",
        "- [exports/benchmarks.bib](exports/benchmarks.bib): Deterministic BibTeX citations for all benchmarks",
        "- [exports/benchmarks.csv](exports/benchmarks.csv): Flat UTF-8 CSV table for spreadsheet and programmatic analysis",
        "- [SCHEMA.md](SCHEMA.md): Canonical schema, date-evidence contract, and comparison rules",
        "- [CURATION.md](CURATION.md): Inclusion policy, evolution roles, and five-question review gate",
        "- [docs/NOTE_EVIDENCE_CONTRACT.md](docs/NOTE_EVIDENCE_CONTRACT.md): Self-contained bilingual note evidence contract",
        "- [CONTRIBUTING.md](CONTRIBUTING.md): Contributor guide, intake CLI, and local validation commands",
        "",
        f"## Evaluation Recipes ({len(recipes)})",
        "",
        "Format: `recipe_id | area | claim | core | complement | claim_boundary`",
        "",
    ]

    for recipe in recipes:
        rid = _pipe_safe(str(recipe["id"]))
        area = _pipe_safe(str(recipe["area"]))
        claim = _pipe_safe((recipe.get("claim") or {}).get("en", ""))
        core = ", ".join(recipe.get("core") or [])
        complement = ", ".join(recipe.get("complement") or [])
        boundary = _pipe_safe((recipe.get("claim_boundary") or {}).get("en", ""))
        lines.append(f"- {rid} | {area} | {claim} | core: {core} | complement: {complement} | {boundary}")

    lines.extend(
        [
            "",
            f"## Open Research Opportunities ({len(opportunities)})",
            "",
            "Format: `opportunity_id | area | title | benchmarks | next_coordinate`",
            "",
        ]
    )

    for opp in opportunities:
        oid = _pipe_safe(str(opp["id"]))
        area = _pipe_safe(str(opp["area"]))
        title = _pipe_safe((opp.get("title") or {}).get("en", ""))
        benches = ", ".join(opp.get("benchmarks") or [])
        next_coord = _pipe_safe((opp.get("next_coordinate") or {}).get("en", ""))
        lines.append(f"- {oid} | {area} | {title} | {benches} | {next_coord}")

    lines.extend(
        [
            "",
            f"## Benchmark Index ({len(records)})",
            "",
            "Format: `id | date | name | area | role | primary_url | note_en | note_zh | summary_en`",
        ]
    )

    for area in AREA_ORDER:
        area_records = sort_records([r for r in records if r.get("area") == area])
        if not area_records:
            continue
        area_title = AREA_LABELS_EN[area]
        lines.extend(["", f"### {area_title} ({len(area_records)})", ""])
        for record in area_records:
            rid = _pipe_safe(str(record["id"]))
            date_str, _, _ = resolve_release(record)
            name = _pipe_safe(str(record["name"]))
            role = _pipe_safe(str(record.get("evolution_role", "")))
            url = _pipe_safe(primary_url(record))
            note_en = f"benchmarks/{rid}.en.md"
            note_zh = f"benchmarks/{rid}.md"
            summary = _pipe_safe(str(record.get("summary", "")))
            lines.append(
                f"- {rid} | {date_str} | {name} | {area} | {role} | {url} | {note_en} | {note_zh} | {summary}"
            )

    lines.append("")
    return "\n".join(lines)


def generate_all(root: Path = ROOT) -> dict[Path, str]:
    benchmarks, zh_locales, freshness, recipes, opportunities = load_inputs(root)
    return {
        root / "exports" / "benchmarks.bib": render_bibtex(benchmarks, freshness),
        root / "exports" / "benchmarks.csv": render_csv(benchmarks, zh_locales),
        root / "llms.txt": render_llms_txt(
            benchmarks, zh_locales, freshness, recipes, opportunities
        ),
    }


def check_artifacts(root: Path = ROOT) -> list[str]:
    expected = generate_all(root)
    stale: list[str] = []
    for path, content in expected.items():
        rel = path.relative_to(root).as_posix()
        if not path.exists():
            stale.append(f"{rel} (missing)")
            continue
        with path.open("r", encoding="utf-8", newline="") as fh:
            actual = fh.read()
        if actual != content:
            stale.append(f"{rel} (out of date)")
    return stale


def write_artifacts(root: Path = ROOT) -> list[Path]:
    expected = generate_all(root)
    written: list[Path] = []
    for path, content in expected.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        with path.open("w", encoding="utf-8", newline="\n") as fh:
            fh.write(content)
        written.append(path)
    return written


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Generate deterministic BibTeX, CSV, and llms.txt exports."
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Verify exports are up to date without writing files; exit 1 if stale.",
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=ROOT,
        help="Repository root directory (defaults to script parent).",
    )
    args = parser.parse_args(argv)

    if args.check:
        stale = check_artifacts(args.root)
        if stale:
            print("Export artifacts are stale or missing:", file=sys.stderr)
            for item in stale:
                print(f"  - {item}", file=sys.stderr)
            print("Run `python scripts/export_artifacts.py` to regenerate.", file=sys.stderr)
            return 1
        print("All export artifacts are up to date (exports/benchmarks.bib, exports/benchmarks.csv, llms.txt).")
        return 0

    written = write_artifacts(args.root)
    for path in written:
        print(f"Wrote {path.relative_to(args.root).as_posix()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
