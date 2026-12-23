#!/usr/bin/env python3
"""Benchmark Intake CLI Scaffold for Agent-Benchmark-Radar.

Creates schema-compliant native-v2 registry stubs, Chinese locale stubs, and
paired bilingual reading-note templates following docs/NOTE_EVIDENCE_CONTRACT.md.

Usage:
  # arXiv benchmark (dry-run preview by default)
  python scripts/intake.py --arxiv 2611.14765 --area data-agent --id my-bench

  # Non-arXiv benchmark
  python scripts/intake.py --url https://example.org/bench --title "MyBench" \\
    --released 2026-11-10 --area rag --id my-bench --write

Pure Python 3 standard library.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
VALID_AREAS = (
    "agent-memory",
    "rag",
    "data-agent",
    "coding-swe",
    "computer-use",
    "tool-workflow",
)
VALID_ROLES = ("precursor", "foundation", "transition", "frontier")
SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")
DATE_RE = re.compile(r"^\d{4}-\d{2}(?:-\d{2})?$")
ARXIV_ID_RE = re.compile(r"([a-z-]+/\d{7}|\d{4}\.\d{4,5})(?:v\d+)?$", re.IGNORECASE)
ATOM_NS = {"atom": "http://www.w3.org/2005/Atom", "arxiv": "http://arxiv.org/schemas/atom"}
USER_AGENT = "Agent-Benchmark-Radar/1.0 (+https://github.com/H20Zhang/awesome-agent-benchmarks)"


def _clean_ws(value: str | None) -> str:
    if not value:
        return ""
    return re.sub(r"\s+", " ", value).strip()


def normalize_arxiv_id(raw: str) -> str:
    """Extract canonical versionless arXiv ID from a bare ID or arxiv.org URL."""
    text = raw.strip()
    text = re.sub(r"^https?://(?:export\.)?arxiv\.org/(?:abs|pdf|html)/", "", text, flags=re.I)
    text = text.split("?", 1)[0].split("#", 1)[0].rstrip("/")
    text = re.sub(r"\.pdf$", "", text, flags=re.I)
    match = ARXIV_ID_RE.search(text)
    if not match:
        raise ValueError(f"Unrecognized arXiv identifier: {raw!r}")
    return match.group(1)


def _normalize_utc(timestamp: str) -> str:
    dt = datetime.fromisoformat(timestamp.strip().replace("Z", "+00:00")).astimezone(timezone.utc)
    return dt.strftime("%Y-%m-%dT%H:%M:%SZ")


def parse_arxiv_atom(xml_text: str) -> dict:
    """Parse an arXiv Atom API XML response into structured metadata.

    Pure function (no network) suitable for offline unit testing.
    """
    root = ET.fromstring(xml_text)
    entry = root.find("atom:entry", ATOM_NS)
    if entry is None:
        raise ValueError("arXiv Atom response contains no <entry> element")

    id_text = _clean_ws(entry.findtext("atom:id", default="", namespaces=ATOM_NS))
    title = _clean_ws(entry.findtext("atom:title", default="", namespaces=ATOM_NS))
    abstract = _clean_ws(entry.findtext("atom:summary", default="", namespaces=ATOM_NS))
    published_raw = _clean_ws(entry.findtext("atom:published", default="", namespaces=ATOM_NS))
    updated_raw = _clean_ws(entry.findtext("atom:updated", default="", namespaces=ATOM_NS))

    if not title:
        raise ValueError("arXiv entry is missing <title>")
    if not published_raw:
        raise ValueError("arXiv entry is missing <published>")

    arxiv_id = normalize_arxiv_id(id_text)
    published_utc = _normalize_utc(published_raw)
    published_date = published_utc[:10]
    updated_utc = _normalize_utc(updated_raw) if updated_raw else published_utc

    authors = [
        _clean_ws(a.findtext("atom:name", default="", namespaces=ATOM_NS))
        for a in entry.findall("atom:author", ATOM_NS)
    ]
    authors = [a for a in authors if a]

    categories = [
        c.attrib["term"]
        for c in entry.findall("atom:category", ATOM_NS)
        if c.attrib.get("term")
    ]

    return {
        "arxiv_id": arxiv_id,
        "title": title,
        "abstract": abstract,
        "authors": authors,
        "published_utc": published_utc,
        "published_date": published_date,
        "updated_utc": updated_utc,
        "abs_url": f"https://arxiv.org/abs/{arxiv_id}v1",
        "html_url": f"https://arxiv.org/html/{arxiv_id}v1",
        "categories": categories,
    }


def fetch_arxiv_metadata(arxiv_id: str, timeout: int = 30) -> dict:
    """Query the public arXiv Atom API for a single paper ID."""
    base_id = normalize_arxiv_id(arxiv_id)
    query = urlencode({"id_list": base_id})
    url = f"https://export.arxiv.org/api/query?{query}"
    req = Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/atom+xml"})
    with urlopen(req, timeout=timeout) as resp:
        xml_text = resp.read().decode("utf-8")
    return parse_arxiv_atom(xml_text)


def build_scaffold_record(
    *,
    record_id: str,
    area: str,
    name: str,
    paper_url: str,
    released: str,
    published_utc: str | None = None,
    evidence_kind: str = "preprint-v1",
    full_text_url: str | None = None,
    code_url: str | None = None,
    data_url: str | None = None,
    leaderboard_url: str | None = None,
    summary: str | None = None,
    evolution_role: str = "frontier",
    importance: int = 3,
    now_utc: datetime | None = None,
) -> dict:
    """Build a SCHEMA.md-compliant native-v2 registry stub."""
    if not SLUG_RE.fullmatch(record_id):
        raise ValueError(f"Invalid benchmark id {record_id!r}: expected lowercase [a-z0-9-]+")
    if area not in VALID_AREAS:
        raise ValueError(f"Invalid area {area!r}: expected one of {VALID_AREAS}")
    if evolution_role not in VALID_ROLES:
        raise ValueError(f"Invalid evolution_role {evolution_role!r}: expected one of {VALID_ROLES}")
    if not (1 <= importance <= 5):
        raise ValueError(f"Invalid importance {importance!r}: expected integer 1..5")
    if not DATE_RE.fullmatch(released):
        raise ValueError(f"Invalid released date {released!r}: expected YYYY-MM-DD or YYYY-MM")
    if not paper_url.startswith("https://"):
        raise ValueError(f"Primary URL must use https:// (got {paper_url!r})")

    now = (now_utc or datetime.now(timezone.utc)).astimezone(timezone.utc)
    today = now.strftime("%Y-%m-%d")
    now_iso = now.strftime("%Y-%m-%dT%H:%M:%SZ")
    precision = "month" if len(released) == 7 else "day"

    artifacts: dict[str, str] = {"paper": paper_url}
    if code_url:
        artifacts["code"] = code_url
    if data_url:
        artifacts["data"] = data_url
    if leaderboard_url:
        artifacts["leaderboard"] = leaderboard_url

    record: dict[str, object] = {
        "id": record_id,
        "name": _clean_ws(name),
        "area": area,
        "evolution_role": evolution_role,
        "released": released,
        "importance": importance,
        "status": "active",
        "summary": _clean_ws(summary)
        if summary
        else "[TODO: one-sentence description of the evaluated object and protocol]",
        "capabilities": ["[TODO: capability-tag]"],
        "environment": ["[TODO: environment-tag]"],
        "protocol": ["[TODO: protocol-tag]"],
        "scale": "[TODO: verified task/dataset scale from primary source]",
        "measurement_strength": "[TODO: most important capability or diagnostic this benchmark makes observable]",
        "coverage_gap": "[TODO: most important open capability or validity gap]",
        "confounders": ["[TODO: strongest-confounder]"],
        "artifacts": artifacts,
        "last_verified": today,
        "published_at": published_utc if published_utc else released,
    }
    if not published_utc:
        record["published_at_precision"] = precision

    record.update(
        {
            "first_seen_at": now_iso,
            "radar_published_at": now_iso,
            "time_provenance": "native_v2",
            "map_delta": "early_signal",
            "first_public_at": released,
            "publication_at": None,
            "data_release_at": None,
            "release_date_evidence": {
                "first_public_at": {
                    "source": paper_url,
                    "precision": precision,
                    "kind": evidence_kind,
                    "verified_at": today,
                    "status": "checked",
                }
            },
            "review_evidence": {
                "full_text": full_text_url or paper_url,
                "checked_at": today,
                "protocol_source": code_url or full_text_url or paper_url,
                "result_source": full_text_url or paper_url,
                "score_ceiling": "[TODO: state what headline scores causally support and do not support]",
                "next_control": "[TODO: strongest missing experimental control]",
                "publication_type": "recent-discovery",
            },
            "citations": {
                "count": None,
                "source": "semantic-scholar",
                "updated_at": today,
                "status": "unmatched",
            },
        }
    )
    return record


def build_zh_locale_stub(record: dict) -> dict[str, str]:
    """Return a Chinese locale stub for data/locales/zh/benchmarks.json."""
    return {
        "summary": f"[待填写：用一句中文准确概括 {record['name']} 的测量对象与评测协议]"
    }


def build_note_templates(record: dict) -> tuple[str, str]:
    """Generate paired (zh, en) note templates following docs/NOTE_EVIDENCE_CONTRACT.md."""
    rid = record["id"]
    name = record["name"]
    released = record["released"]
    paper_url = record["artifacts"]["paper"]
    full_text_url = record.get("review_evidence", {}).get("full_text", paper_url)

    zh = "\n".join(
        [
            f"# {name}",
            "",
            "<!-- RELEASE-REFERENCE:START -->",
            f"> **发布时最佳结果（待核验）** · 基准记录日期：{released}<br>",
            f"> 尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。 [原始来源]({paper_url})<br>",
            "> 不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。",
            "<!-- RELEASE-REFERENCE:END -->",
            "",
            f"**中文** · [English]({rid}.en.md) · [基准库](../library/README.md)",
            "",
            "<!-- EVIDENCE:reading:START -->",
            "## 阅读范围",
            f"待完成一手全文与官方协议核查（方法、实验设置、关键结果/消融与局限性）；完成核查后请同步更新 `data/note-evidence.json` 中的覆盖记录与哈希。未复现实验。",
            f"[原始来源]({full_text_url})",
            "<!-- EVIDENCE:reading:END -->",
            "",
            "<!-- EVIDENCE:method:START -->",
            "## 测量对象与构造方法",
            f"[待填写：结合具体流程或样例说明 {name} 的任务构造、输入状态与评测对象，以及它相较最近前作改变了什么。]",
            "<!-- EVIDENCE:method:END -->",
            "",
            "<!-- EVIDENCE:setup:START -->",
            "## 协议与公平比较",
            "[待填写：说明测试数据划分、被测模型、工具与交互接口、提示词或给定信息、预算约束、评分器（grader）与汇总方式，以及影响横向对比的变量。]",
            "<!-- EVIDENCE:setup:END -->",
            "",
            "<!-- EVIDENCE:result-1:START -->",
            "## 主要证据",
            "[待填写：若核心结论依赖数值，请在此给出绑定一手来源表号、数据划分、模型、指标单位与实验条件的精简事实表，并说明该对比能支持什么、最强的替代解释是什么；若为纯协议贡献，请明确说明暂无经核验的数值结果。]",
            f"[原始来源]({full_text_url})",
            "<!-- EVIDENCE:result-1:END -->",
            "",
            "<!-- EVIDENCE:limitations:START -->",
            "## 限制与下一步控制",
            "[待填写：说明最强混淆变量、开放缺口、未测量维度，以及下一次受控比较应补齐的实验控制。]",
            "<!-- EVIDENCE:limitations:END -->",
            "",
            f"[原始来源]({paper_url})",
            "",
        ]
    )

    en = "\n".join(
        [
            f"# {name}",
            "",
            "<!-- RELEASE-REFERENCE:START -->",
            f"> **Best at release (not yet verified)** · Benchmark recorded date: {released}<br>",
            f"> A best result tied to a model, metric, and protocol in the initial release has not yet been verified. [Original source]({paper_url})<br>",
            "> No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.",
            "<!-- RELEASE-REFERENCE:END -->",
            "",
            f"[中文]({rid}.md) · **English** · [Library](../library/README.en.md)",
            "",
            "<!-- EVIDENCE:reading:START -->",
            "## Reading scope",
            "Pending primary full-text and official-protocol inspection (method, experimental setup, key results/ablations, and limitations). After completing inspection, add the corresponding coverage record and note hashes in `data/note-evidence.json`. No experiments were reproduced.",
            f"[Primary source]({full_text_url})",
            "<!-- EVIDENCE:reading:END -->",
            "",
            "<!-- EVIDENCE:method:START -->",
            "## Measured object and construction",
            f"[TODO: Explain {name} through a concrete task flow or example, detailing what it measures and what changed in capability × environment × protocol relative to its nearest predecessor.]",
            "<!-- EVIDENCE:method:END -->",
            "",
            "<!-- EVIDENCE:setup:START -->",
            "## Protocol and fair comparison",
            "[TODO: Specify tested splits, models, tools/harness, supplied context or prompts, resource budgets, grader, aggregation rules, and variables that invalidate naive leaderboard comparisons.]",
            "<!-- EVIDENCE:setup:END -->",
            "",
            "<!-- EVIDENCE:result-1:START -->",
            "## Selected primary evidence",
            "[TODO: When conclusions depend on numbers, include a concise factual evidence table tied to source table/section, split, model, metric/unit, and conditions, followed by what the comparison supports and its strongest alternative explanation. If purely a protocol contribution, explicitly state the absence of verified empirical results.]",
            f"[Primary source]({full_text_url})",
            "<!-- EVIDENCE:result-1:END -->",
            "",
            "<!-- EVIDENCE:limitations:START -->",
            "## Limits and next control",
            "[TODO: Document the strongest confounders, open coverage gaps, and the next experimental control required for stronger attribution.]",
            "<!-- EVIDENCE:limitations:END -->",
            "",
            f"[Primary source]({paper_url})",
            "",
        ]
    )

    return zh, en


def write_scaffold(
    root: Path,
    record: dict,
    zh_stub: dict[str, str],
    zh_note: str,
    en_note: str,
) -> list[Path]:
    """Write scaffolded registry entry, zh locale entry, and bilingual note templates."""
    rid = record["id"]
    registry_path = root / "data" / "benchmarks.json"
    zh_locale_path = root / "data" / "locales" / "zh" / "benchmarks.json"
    zh_note_path = root / "benchmarks" / f"{rid}.md"
    en_note_path = root / "benchmarks" / f"{rid}.en.md"

    benchmarks = json.loads(registry_path.read_text(encoding="utf-8"))
    if any(item.get("id") == rid for item in benchmarks):
        raise ValueError(f"Benchmark id {rid!r} already exists in data/benchmarks.json")

    zh_locales = json.loads(zh_locale_path.read_text(encoding="utf-8"))
    if rid in zh_locales:
        raise ValueError(f"Benchmark id {rid!r} already exists in data/locales/zh/benchmarks.json")

    for note_path in (zh_note_path, en_note_path):
        if note_path.exists():
            raise FileExistsError(f"Note file already exists: {note_path}")

    benchmarks.append(record)
    zh_locales[rid] = zh_stub

    with registry_path.open("w", encoding="utf-8", newline="\n") as fh:
        fh.write(json.dumps(benchmarks, indent=2, ensure_ascii=False) + "\n")
    with zh_locale_path.open("w", encoding="utf-8", newline="\n") as fh:
        fh.write(json.dumps(zh_locales, indent=2, ensure_ascii=False) + "\n")
    with zh_note_path.open("w", encoding="utf-8", newline="\n") as fh:
        fh.write(zh_note)
    with en_note_path.open("w", encoding="utf-8", newline="\n") as fh:
        fh.write(en_note)

    return [registry_path, zh_locale_path, zh_note_path, en_note_path]


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Scaffold a schema-compliant benchmark entry and bilingual notes."
    )
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument(
        "--arxiv",
        help="arXiv identifier or URL (e.g. 2611.14765 or https://arxiv.org/abs/2611.14765).",
    )
    source.add_argument(
        "--url",
        help="Primary HTTPS URL for a non-arXiv benchmark (requires --title and --released).",
    )
    parser.add_argument("--title", help="Benchmark display name (required with --url; optional override with --arxiv).")
    parser.add_argument("--released", help="Release date YYYY-MM-DD or YYYY-MM (required with --url).")
    parser.add_argument("--area", required=True, choices=VALID_AREAS, help="Primary Radar area.")
    parser.add_argument("--id", required=True, dest="record_id", help="Lowercase URL-safe benchmark id.")
    parser.add_argument("--role", default="frontier", choices=VALID_ROLES, help="Evolution role (default: frontier).")
    parser.add_argument("--importance", type=int, default=3, choices=range(1, 6), help="Importance score 1-5 (default: 3).")
    parser.add_argument("--code", dest="code_url", help="Official code repository URL (HTTPS).")
    parser.add_argument("--data", dest="data_url", help="Official dataset URL (HTTPS).")
    parser.add_argument("--leaderboard", dest="leaderboard_url", help="Official leaderboard URL (HTTPS).")
    parser.add_argument("--summary", help="Optional one-sentence English summary.")
    parser.add_argument("--dry-run", action="store_true", default=True, help="Preview without modifying files (default).")
    parser.add_argument("--write", action="store_true", help="Write stub entries and note templates to the repository.")
    parser.add_argument("--root", type=Path, default=ROOT, help="Repository root directory.")
    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)

    if args.arxiv:
        meta = fetch_arxiv_metadata(args.arxiv)
        name = args.title or meta["title"]
        paper_url = meta["abs_url"]
        full_text_url = meta["html_url"]
        released = meta["published_date"]
        published_utc = meta["published_utc"]
        evidence_kind = "preprint-v1"
    else:
        if not args.title or not args.released:
            parser.error("--url requires both --title and --released")
        name = args.title
        paper_url = args.url
        full_text_url = args.url
        released = args.released
        published_utc = None
        evidence_kind = "primary-release"

    record = build_scaffold_record(
        record_id=args.record_id,
        area=args.area,
        name=name,
        paper_url=paper_url,
        released=released,
        published_utc=published_utc,
        evidence_kind=evidence_kind,
        full_text_url=full_text_url,
        code_url=args.code_url,
        data_url=args.data_url,
        leaderboard_url=args.leaderboard_url,
        summary=args.summary,
        evolution_role=args.role,
        importance=args.importance,
    )
    zh_stub = build_zh_locale_stub(record)
    zh_note, en_note = build_note_templates(record)

    if args.write:
        written = write_scaffold(args.root, record, zh_stub, zh_note, en_note)
        print("Wrote benchmark intake scaffold:")
        for path in written:
            print(f"  - {path.relative_to(args.root).as_posix()}")
        print("\nNext steps before committing:")
        print("  1. Replace all [TODO] / [待填写] fields using inspected primary sources.")
        print("  2. Add a source-coverage record with note hashes to data/note-evidence.json.")
        print("  3. Run: node scripts/render-readme.mjs && python scripts/export_artifacts.py")
        print("  4. Validate: python -m unittest discover -s tests -v && python scripts/validate_detail_pages.py")
        return 0

    print("=== DRY RUN (pass --write to modify files) ===")
    print("\n--- data/benchmarks.json stub ---")
    print(json.dumps(record, indent=2, ensure_ascii=False))
    print("\n--- data/locales/zh/benchmarks.json stub ---")
    print(json.dumps({args.record_id: zh_stub}, indent=2, ensure_ascii=False))
    print("\n--- Planned note files ---")
    print(f"  - benchmarks/{args.record_id}.md ({len(zh_note)} chars)")
    print(f"  - benchmarks/{args.record_id}.en.md ({len(en_note)} chars)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
