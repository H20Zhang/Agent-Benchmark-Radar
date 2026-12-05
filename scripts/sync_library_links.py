#!/usr/bin/env python3
"""Keep library/README.md and library/README.en.md top navigation and note links in sync.

Standard library only. Preserves exact 4 COMPLETE-* blocks, 5-column table shape,
canonical [Name](primary_url) links, and <!-- benchmark-id:<id> --> markers.
"""
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BLOCK_LABELS = (
    'COMPLETE-TIMELINE',
    'COMPLETE-MAP:agent-memory',
    'COMPLETE-MAP:rag',
    'COMPLETE-MAP:data-agent',
    'COMPLETE-MAP:coding-swe',
    'COMPLETE-MAP:computer-use',
    'COMPLETE-MAP:tool-workflow',
)
BENCHMARK_ID_RE = re.compile(r'<!--\s*benchmark-id:([a-z0-9-]+)\s*-->')
NAV_BAR = {
    'zh': (
        '**中文** · [English](README.en.md) · [🏠 主页](../README.zh-CN.md) · '
        '[🧭 按维度速查](by-facet.md) · [🧪 评测组合](evaluation-recipes.md) · '
        '[📊 结果索引](results.md) · [📈 研究空白](../docs/opportunities.md)'
    ),
    'en': (
        '[中文](README.md) · **English** · [🏠 Home](../README.md) · '
        '[🧭 By Facet](by-facet.en.md) · [🧪 Recipes](evaluation-recipes.en.md) · '
        '[📊 Results](results.en.md) · [📈 Opportunities](../docs/opportunities.en.md)'
    ),
}
OLD_NAV_LINE = {
    'zh': re.compile(r'^\*\*中文\*\*\s*(?:\||·)\s*\[English\]\(README\.en\.md\).*$'),
    'en': re.compile(r'^\[中文\]\(README\.md\)\s*(?:\||·)\s*\*\*English\*\*.*$'),
}


def primary_url(record: dict) -> str:
    artifacts = record.get('artifacts') or {}
    for key in ('paper', 'project', 'code', 'data'):
        url = artifacts.get(key)
        if isinstance(url, str) and url:
            return url
    raise ValueError(f'{record.get("id")}: missing primary artifact URL')


def sync_row(line: str, lang: str, records: dict[str, dict], root: Path) -> str:
    ids = BENCHMARK_ID_RE.findall(line)
    if not ids:
        return line
    if len(ids) != 1:
        raise ValueError(f'Expected exactly one benchmark-id marker in row: {line}')
    ident = ids[0]
    record = records.get(ident)
    if record is None:
        raise ValueError(f'Unknown benchmark-id {ident!r} in library row')
    expected_primary = f'[{record["name"]}]({primary_url(record)})'
    if expected_primary not in line:
        raise ValueError(f'{ident}: row lacks canonical primary link {expected_primary}')

    ext = '.en.md' if lang == 'en' else '.md'
    note_rel = f'../benchmarks/{ident}{ext}'
    if not (root / 'benchmarks' / f'{ident}{ext}').is_file():
        raise ValueError(f'{ident}: missing bilingual note benchmarks/{ident}{ext}')
    note_label = 'Note' if lang == 'en' else '解读'
    note_link = f'[{note_label}]({note_rel})'
    existing_note_re = re.compile(
        r'\s*·\s*\[(?:解读|Note)\]\(\.\./benchmarks/' + re.escape(ident) + r'(?:\.en)?\.md\)'
    )
    cleaned = existing_note_re.sub('', line)
    updated = cleaned.replace(expected_primary, f'{expected_primary} · {note_link}', 1)
    cells = updated.strip().strip('|').split('|')
    if len(cells) != 5:
        raise ValueError(f'{ident}: expected 5 table cells after sync, got {len(cells)}: {updated}')
    return updated


def sync_library_text(text: str, lang: str, records: dict[str, dict], root: Path) -> str:
    lines = text.splitlines()
    nav_replaced = False
    for index, line in enumerate(lines[:10]):
        if OLD_NAV_LINE[lang].match(line):
            lines[index] = NAV_BAR[lang]
            nav_replaced = True
            break
    if not nav_replaced:
        raise ValueError(f'library ({lang}): could not locate top navigation bar')
    out = '\n'.join(lines) + ('\n' if text.endswith('\n') else '')

    for label in BLOCK_LABELS:
        start_marker = f'<!-- {label}:START -->'
        end_marker = f'<!-- {label}:END -->'
        if out.count(start_marker) != 1 or out.count(end_marker) != 1:
            raise ValueError(f'library ({lang}): expected exactly one {label} block')
        start = out.index(start_marker) + len(start_marker)
        end = out.index(end_marker, start)
        block_lines = out[start:end].splitlines()
        new_block_lines = [sync_row(line, lang, records, root) for line in block_lines]
        out = out[:start] + '\n'.join(new_block_lines) + ('\n' if out[start:end].endswith('\n') else '') + out[end:]
    return out


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Fail without modifying stale library files')
    parser.add_argument('--root', type=Path, default=ROOT)
    args = parser.parse_args()
    root = args.root.resolve()
    items = json.loads((root / 'data' / 'benchmarks.json').read_text(encoding='utf-8'))
    records = {item['id']: item for item in items}

    stale: list[str] = []
    pending: list[tuple[Path, str]] = []
    for lang, filename in (('zh', 'README.md'), ('en', 'README.en.md')):
        path = root / 'library' / filename
        old = path.read_text(encoding='utf-8')
        new = sync_library_text(old, lang, records, root)
        if old != new:
            stale.append(path.relative_to(root).as_posix())
            pending.append((path, new))
    if args.check and stale:
        print('Stale library files: ' + ', '.join(stale))
        return 1
    if not args.check:
        for path, new in pending:
            path.write_text(new, encoding='utf-8', newline='\n')
    print('Library links ' + ('verified' if args.check else 'synced') + f'; changed files: {len(stale)}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
