#!/usr/bin/env python3
"""Render frozen source-bounded historical references directly below note titles.

Standard library only. Never reads current result ledgers or selects a maximum.
"""
from __future__ import annotations
import argparse
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
START = '<!-- RELEASE-REFERENCE:START -->'
END = '<!-- RELEASE-REFERENCE:END -->'
BLOCK = re.compile(re.escape(START) + r'.*?' + re.escape(END) + r'\n*', re.S)
NAV_START = '<!-- NOTE-NAV:START -->'
NAV_END = '<!-- NOTE-NAV:END -->'
NAV_BLOCK = re.compile(re.escape(NAV_START) + r'.*?' + re.escape(NAV_END) + r'\n*', re.S)
CARD_START = '<!-- BENCHMARK-CARD:START -->'
CARD_END = '<!-- BENCHMARK-CARD:END -->'
CARD_BLOCK = re.compile(re.escape(CARD_START) + r'.*?' + re.escape(CARD_END) + r'\n*', re.S)
SCORES_START = '<!-- BENCHMARK-SCORES:START -->'
SCORES_END = '<!-- BENCHMARK-SCORES:END -->'
SCORES_BLOCK = re.compile(re.escape(SCORES_START) + r'.*?' + re.escape(SCORES_END) + r'\n*', re.S)
AREA_ANCHOR_SUFFIX = {
    'agent-memory': 'memory',
    'rag': 'rag',
    'data-agent': 'data',
    'coding-swe': 'coding',
    'computer-use': 'gui',
    'tool-workflow': 'tool',
}
AREA_NAMES = {
    'agent-memory': 'Agent Memory',
    'rag': 'RAG / Agentic Retrieval',
    'data-agent': 'Data Agents',
    'coding-swe': 'Coding & SWE Agents',
    'computer-use': 'Computer-Use & GUI Agents',
    'tool-workflow': 'Tool-Use & Enterprise Workflows',
}
ROLE_BADGES = {
    'zh': {
        'foundation': '🏛️ 基石 (Foundation)',
        'transition': '↗ 过渡 (Transition)',
        'frontier': '🔭 前沿 (Frontier)',
        'precursor': '🧩 先驱 (Precursor)',
    },
    'en': {
        'foundation': '🏛️ Foundation',
        'transition': '↗ Transition',
        'frontier': '🔭 Frontier',
        'precursor': '🧩 Precursor',
    },
}
CAPABILITY_FACETS = {
    'memory-capability',
    'rag-capability',
    'data-capability',
    'coding-capability',
    'gui-capability',
    'tool-capability',
}
ROLE_PRIORITY = {'foundation': 3, 'transition': 2, 'frontier': 1, 'precursor': 0}
TYPED_DATE_FIELDS = ('first_public_at', 'publication_at', 'data_release_at')
ARTIFACT_LABELS = {
    'zh': (
        ('paper', '📄 论文'),
        ('code', '💻 代码'),
        ('data', '📦 数据'),
        ('project', '🌐 项目'),
        ('leaderboard', '🏆 榜单'),
    ),
    'en': (
        ('paper', '📄 Paper'),
        ('code', '💻 Code'),
        ('data', '📦 Data'),
        ('project', '🌐 Project'),
        ('leaderboard', '🏆 Leaderboard'),
    ),
}
LEGACY_NAV_LINE = re.compile(
    r'^(?:'
    r'\*\*中文\*\*\s*(?:\||·)\s*(?:\[English\]\([^)\n]+\)|English)'
    r'|'
    r'\[中文\]\([^)\n]+\)\s*(?:\||·)\s*\*\*English\*\*'
    r')(?:\s*(?:\||·)\s*\[[^\]\n]+\]\([^)\n]+\))*\n+',
)
EVIDENCE_BLOCK = re.compile(
    r'<!-- EVIDENCE:([a-z0-9-]+):START -->.*?<!-- EVIDENCE:\1:END -->',
    re.S,
)
STATUSES = {'release-best', 'release-reference', 'diagnostic', 'later-version', 'paper-reference', 'unverified'}
LABELS = {
    'zh': {
        'release-best': '发布时最佳结果（历史参考）',
        'release-reference': '发布时结果（历史参考，非最佳声明）',
        'diagnostic': '发布时诊断结果（历史参考）',
        'later-version': '历史论文结果（非首版参考）',
        'paper-reference': '历史论文结果（首版归属待核验）',
        'unverified': '发布时最佳结果（待核验）',
    },
    'en': {
        'release-best': 'Best at release (historical reference)',
        'release-reference': 'Release result (historical reference; not a best claim)',
        'diagnostic': 'Release diagnostic (historical reference)',
        'later-version': 'Historical paper result (not the initial version)',
        'paper-reference': 'Historical paper reference (initial version unverified)',
        'unverified': 'Best at release (not yet verified)',
    },
}


def bilingual(value: object, label: str) -> None:
    if not isinstance(value, dict) or set(value) != {'zh', 'en'}:
        raise ValueError(f'{label}: expected matching zh/en text')
    for lang in ('zh', 'en'):
        if not isinstance(value[lang], str) or not value[lang].strip() or '\n' in value[lang]:
            raise ValueError(f'{label}.{lang}: expected a nonempty single line')


def validate_record(ident: str, record: dict) -> None:
    if record.get('status') not in STATUSES:
        raise ValueError(f'{ident}: unknown reference status')
    for field in ('period', 'scope', 'caveat'):
        bilingual(record.get(field), f'{ident}.{field}')
    source = record.get('source')
    if not isinstance(source, str) or urlsplit(source).scheme != 'https' or not urlsplit(source).netloc:
        raise ValueError(f'{ident}: expected primary HTTPS source')
    if not isinstance(record.get('locator'), str) or not record['locator'].strip():
        raise ValueError(f'{ident}: missing source location or explicit verification gap')
    results = record.get('results')
    if not isinstance(results, list):
        raise ValueError(f'{ident}: results must be an explicit list')
    if record['status'] == 'unverified' and results:
        raise ValueError(f'{ident}: unverified record must not publish numbers')
    if record['status'] in {'release-best', 'release-reference', 'later-version', 'paper-reference'} and not results:
        raise ValueError(f'{ident}: numerical result status needs an explicit result')
    if record['status'] == 'release-best' and (not record.get('comparison_scope') or record.get('initial_release') is not True):
        raise ValueError(f'{ident}: a best claim requires its comparison scope and initial version')
    if record['status'] in {'release-reference', 'diagnostic'} and record.get('initial_release') is not True:
        raise ValueError(f'{ident}: a release label requires an initial-version source')
    if record['status'] == 'paper-reference' and record.get('initial_release') is not None:
        raise ValueError(f'{ident}: unverified version identity must remain unknown')
    if record['status'] == 'later-version' and record.get('initial_release') is not False:
        raise ValueError(f'{ident}: later paper must be distinguished from launch')
    for row in results:
        for field in ('system', 'metric', 'score'):
            if not isinstance(row.get(field), str) or not row[field].strip() or '\n' in row[field]:
                raise ValueError(f'{ident}: result {field} must be a nonempty string')
        if 'scope' in row:
            bilingual(row['scope'], f'{ident}.result.scope')
        if 'source' in row:
            url = urlsplit(row['source'])
            if url.scheme != 'https' or not url.netloc:
                raise ValueError(f'{ident}: invalid result source')


def fallback(item: dict) -> dict:
    """Unknown remains unknown even if a newer live score exists elsewhere."""
    artifacts = item.get('artifacts', {})
    source = next((artifacts.get(k) for k in ('paper', 'preprint', 'project', 'code', 'data') if artifacts.get(k)), None)
    released = str(item.get('released', 'unknown'))
    return {
        'status': 'unverified',
        'period': {'zh': f'基准记录日期：{released}', 'en': f'Benchmark recorded date: {released}'},
        'scope': {'zh': '尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。', 'en': 'A best result tied to a model, metric, and protocol in the initial release has not yet been verified.'},
        'results': [], 'source': source,
        'locator': 'Initial-release score and comparison scope not yet verified.',
        'caveat': {'zh': '不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。', 'en': 'No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.'},
        'initial_release': None,
    }


def render_block(record: dict, lang: str) -> str:
    if lang not in ('zh', 'en'):
        raise ValueError('lang must be zh or en')
    label = LABELS[lang][record['status']]
    source_label = '原始来源' if lang == 'zh' else 'Original source'
    joiner = '' if lang == 'zh' else ' '
    if record['status'] == 'unverified':
        lines = [
            START,
            f'> **{label}** · `{record["period"][lang]}` · [{source_label}]({record["source"]})<br>',
            f'> <sub>{record["scope"][lang]}{joiner}{record["caveat"][lang]}</sub>',
            END,
        ]
        return '\n'.join(lines)
    lines = [
        START,
        '> [!NOTE]',
        f'> **{label}** · `{record["period"][lang]}` · [{source_label}]({record["source"]})<br>',
    ]
    if record['results']:
        parts = []
        for row in record['results']:
            value = f'**{row["system"]} — {row["metric"]}: {row["score"]}**'
            if row.get('scope'):
                value += f' ({row["scope"][lang]})'
            if row.get('source') and row['source'] != record['source']:
                value += f' [{"来源" if lang == "zh" else "source"}]({row["source"]})'
            parts.append(value)
        separator = '；' if lang == 'zh' else '; '
        lines.append('> ' + separator.join(parts) + '<br>')
    lines.append(f'> <sub>{record["scope"][lang]}{joiner}<em>{record["caveat"][lang]}</em></sub>')
    lines.append(END)
    return '\n'.join(lines)


def render_nav(item: dict, lang: str, *, has_results: bool = False) -> str:
    if lang not in ('zh', 'en'):
        raise ValueError('lang must be zh or en')
    ident = item['id']
    area = item.get('area')
    if area not in AREA_ANCHOR_SUFFIX:
        raise ValueError(f'{ident}: unknown benchmark area {area!r}')
    suffix = AREA_ANCHOR_SUFFIX[area]
    if lang == 'zh':
        line = (
            f'**中文** · [English]({ident}.en.md) &nbsp;|&nbsp; '
            f'[🏠 主页](../README.zh-CN.md#registry-{suffix}) · '
            f'[📚 完整库](../library/README.md) · '
            f'[🧭 维度速查](../library/by-facet.md)'
        )
        if has_results:
            line += f' · [📊 结构化结果 JSON](../data/results/{ident}.json)'
    else:
        line = (
            f'[中文]({ident}.md) · **English** &nbsp;|&nbsp; '
            f'[🏠 Home](../README.md#registry-{suffix}) · '
            f'[📚 Library](../library/README.en.md) · '
            f'[🧭 By Facet](../library/by-facet.en.md)'
        )
        if has_results:
            line += f' · [📊 Structured Results JSON](../data/results/{ident}.json)'
    return '\n'.join([NAV_START, line, NAV_END])


def _clean_cell(value: object) -> str:
    return re.sub(r'\s+', ' ', str(value or '')).strip().replace('|', '&#124;')


def _is_https_url(value: object) -> bool:
    if not isinstance(value, str) or not value.strip():
        return False
    parsed = urlsplit(value.strip())
    return parsed.scheme == 'https' and bool(parsed.netloc)


def _facet_pairs(item: dict) -> set[tuple[str, str]]:
    assignments = item.get('facet_assignments') or {}
    return {
        (facet_id, option_id)
        for facet_id, options in assignments.items()
        for option_id in (options or [])
    }


def _raw_tags(item: dict) -> set[str]:
    tags: set[str] = set()
    for field in ('capabilities', 'environment', 'protocol'):
        for val in item.get(field) or []:
            if isinstance(val, str) and val.strip():
                tags.add(val.strip())
    return tags


def compute_related_benchmarks(
    items: list[dict],
    recipes: list[dict],
    genealogy: dict,
    *,
    limit: int = 4,
) -> dict[str, list[str]]:
    """Compute deterministic top-N related benchmark IDs within the same area."""
    recipe_sets = [
        set(r.get('core') or []) | set(r.get('complement') or [])
        for r in recipes
    ]
    stage_sets = [
        set(stage.get('benchmarks') or [])
        for area_entry in genealogy.get('areas') or []
        for stage in area_entry.get('stages') or []
    ]
    facets_by_id = {x['id']: _facet_pairs(x) for x in items}
    cap_facets_by_id = {
        ident: {pair for pair in pairs if pair[0] in CAPABILITY_FACETS}
        for ident, pairs in facets_by_id.items()
    }
    raw_tags_by_id = {x['id']: _raw_tags(x) for x in items}

    by_area: dict[str, list[dict]] = {}
    for item in items:
        by_area.setdefault(item.get('area', ''), []).append(item)

    related: dict[str, list[str]] = {}
    for item in items:
        ident = item['id']
        area = item.get('area', '')
        xf = facets_by_id[ident]
        xcap = cap_facets_by_id[ident]
        xother = xf - xcap
        xtags = raw_tags_by_id[ident]
        scored: list[tuple[int, int, int, int, int, int, int, int, str]] = []
        for candidate in by_area.get(area, []):
            cid = candidate['id']
            if cid == ident:
                continue
            shared_recipes = sum(1 for group in recipe_sets if ident in group and cid in group)
            shared_stages = sum(1 for group in stage_sets if ident in group and cid in group)
            yf = facets_by_id[cid]
            ycap = cap_facets_by_id[cid]
            yother = yf - ycap
            shared_cap = len(xcap & ycap)
            shared_other = len(xother & yother)
            primary = shared_recipes * 6 + shared_stages * 4 + shared_cap * 2 + shared_other
            raw_overlap = len(xtags & raw_tags_by_id[cid])
            importance = int(candidate.get('importance') or 0)
            role_rank = ROLE_PRIORITY.get(candidate.get('evolution_role') or '', 0)
            scored.append((
                primary,
                raw_overlap,
                shared_recipes,
                shared_stages,
                shared_cap,
                shared_other,
                importance,
                role_rank,
                cid,
            ))
        scored.sort(key=lambda t: (-t[0], -t[1], -t[2], -t[3], -t[4], -t[5], -t[6], -t[7], t[8]))
        related[ident] = [t[8] for t in scored[:limit]]
    return related


def create_card_context(
    items: list[dict],
    zh_locales: dict[str, dict],
    taxonomy: dict,
    recipes: list[dict],
    genealogy: dict,
    result_ids: set[str],
    eval_benchmarks: dict[str, dict] | None = None,
) -> dict:
    """Build an in-memory benchmark card context from canonical JSON structures."""
    by_id = {x['id']: x for x in items}
    related_map = compute_related_benchmarks(items, recipes, genealogy)
    return {
        'by_id': by_id,
        'zh_locales': zh_locales,
        'taxonomy': taxonomy,
        'recipes': recipes,
        'genealogy': genealogy,
        'result_ids': set(result_ids),
        'related_map': related_map,
        'eval_benchmarks': dict(eval_benchmarks or {}),
    }


def load_eval_benchmarks(root: Path) -> dict[str, dict]:
    """Load data/eval-summary.json benchmarks map once when present."""
    summary_path = root / 'data' / 'eval-summary.json'
    if not summary_path.is_file():
        return {}
    payload = json.loads(summary_path.read_text(encoding='utf-8'))
    if not isinstance(payload, dict):
        return {}
    benchmarks = payload.get('benchmarks')
    return benchmarks if isinstance(benchmarks, dict) else {}


def build_card_context(root: Path, *, items: list[dict] | None = None) -> dict:
    """Load canonical repository JSON files once for profile-card and score-chart rendering."""
    if items is None:
        items = json.loads((root / 'data/benchmarks.json').read_text(encoding='utf-8'))
    zh_locales = json.loads((root / 'data/locales/zh/benchmarks.json').read_text(encoding='utf-8'))
    taxonomy = json.loads((root / 'data/taxonomy.json').read_text(encoding='utf-8'))
    recipes = json.loads((root / 'data/recipes.json').read_text(encoding='utf-8'))
    genealogy = json.loads((root / 'data/genealogy.json').read_text(encoding='utf-8'))
    results_dir = root / 'data' / 'results'
    result_ids = {
        x['id']
        for x in items
        if (results_dir / f'{x["id"]}.json').is_file()
    }
    eval_benchmarks = load_eval_benchmarks(root)
    return create_card_context(
        items,
        zh_locales,
        taxonomy,
        recipes,
        genealogy,
        result_ids,
        eval_benchmarks=eval_benchmarks,
    )


def render_card(item: dict, lang: str, ctx: dict) -> str:
    """Render a deterministic, localized At-a-Glance Profile Card from canonical JSON."""
    if lang not in ('zh', 'en'):
        raise ValueError('lang must be zh or en')
    ident = item['id']
    area = item.get('area')
    if area not in AREA_NAMES:
        raise ValueError(f'{ident}: unknown benchmark area {area!r}')
    role = item.get('evolution_role')
    if role not in ROLE_BADGES[lang]:
        raise ValueError(f'{ident}: unknown evolution_role {role!r}')

    has_typed_date = any(bool(item.get(field)) for field in TYPED_DATE_FIELDS)
    date_value = str(
        next((item[field] for field in TYPED_DATE_FIELDS if item.get(field)), None)
        or item.get('released')
        or 'unknown'
    )
    date_display = date_value if has_typed_date else f'{date_value}†'
    stage_cell = f'{AREA_NAMES[area]} · {ROLE_BADGES[lang][role]} · `{_clean_cell(date_display)}`'

    if lang == 'zh':
        locale_entry = (ctx.get('zh_locales') or {}).get(ident) or {}
        focus_raw = locale_entry.get('summary')
        if not isinstance(focus_raw, str) or not focus_raw.strip():
            raise ValueError(f'{ident}: missing localized Chinese summary')
    else:
        focus_raw = item.get('summary')
        if not isinstance(focus_raw, str) or not focus_raw.strip():
            raise ValueError(f'{ident}: missing English summary')
    focus_cell = _clean_cell(focus_raw)

    rows: list[tuple[str, str]] = [
        ('**领域与演进阶段**' if lang == 'zh' else '**Area & Stage**', stage_cell),
        ('**核心考察**' if lang == 'zh' else '**Core Focus**', focus_cell),
    ]

    # Row 3: Evaluation Facets (only if facet_assignments resolves to non-empty localized chips)
    assignments = item.get('facet_assignments') or {}
    facet_chips: list[str] = []
    seen_chips: set[str] = set()
    for facet in (ctx.get('taxonomy') or {}).get('facets') or []:
        assigned_options = set(assignments.get(facet.get('id')) or [])
        if not assigned_options:
            continue
        for option in facet.get('options') or []:
            if option.get('id') in assigned_options:
                chip_label = _clean_cell((option.get('label') or {}).get(lang, ''))
                if chip_label and chip_label not in seen_chips:
                    seen_chips.add(chip_label)
                    facet_chips.append(f'`{chip_label}`')
    if facet_chips:
        rows.append((
            '**评测维度**' if lang == 'zh' else '**Evaluation Facets**',
            ' · '.join(facet_chips),
        ))

    # Row 4: Primary Artifacts (+ Results JSON if present + verified citation count link)
    artifacts = item.get('artifacts') or {}
    artifact_links: list[str] = []
    seen_urls: set[str] = set()
    for key, label in ARTIFACT_LABELS[lang]:
        raw_url = artifacts.get(key)
        if key == 'paper' and not raw_url:
            raw_url = artifacts.get('preprint')
        if not _is_https_url(raw_url):
            continue
        url = raw_url.strip()
        if url in seen_urls:
            continue
        seen_urls.add(url)
        display_label = label
        if key == 'paper':
            parsed = urlsplit(url)
            if (parsed.hostname or '').lower() == 'github.com' and not parsed.path.lower().endswith('.pdf'):
                display_label = '📦 仓库' if lang == 'zh' else '📦 Repo'
        artifact_links.append(f'[{display_label}]({url})')

    if ident in (ctx.get('result_ids') or set()):
        res_label = '📊 结构化结果 JSON' if lang == 'zh' else '📊 Results JSON'
        artifact_links.append(f'[{res_label}](../data/results/{ident}.json)')

    citations = item.get('citations') or {}
    cit_count = citations.get('count')
    cit_url = citations.get('url')
    if (
        citations.get('status') == 'ok'
        and isinstance(cit_count, int)
        and not isinstance(cit_count, bool)
        and cit_count >= 0
        and _is_https_url(cit_url)
    ):
        cit_label = f'📚 引用 {cit_count:,}' if lang == 'zh' else f'📚 Citations: {cit_count:,}'
        artifact_links.append(f'[{cit_label}]({cit_url.strip()})')

    if artifact_links:
        rows.append((
            '**原始资源**' if lang == 'zh' else '**Primary Artifacts**',
            ' · '.join(artifact_links),
        ))

    # Row 5: Related Benchmarks (top 4 distinct same-area IDs)
    by_id = ctx.get('by_id') or {}
    related_ids = (ctx.get('related_map') or {}).get(ident) or []
    ext = '' if lang == 'zh' else '.en'
    related_links: list[str] = []
    seen_rel: set[str] = set()
    for other_id in related_ids:
        if other_id == ident or other_id in seen_rel or other_id not in by_id:
            continue
        seen_rel.add(other_id)
        other = by_id[other_id]
        other_name = _clean_cell(other.get('name') or other_id)
        related_links.append(f'[{other_name}]({other_id}{ext}.md)')
        if len(related_links) == 4:
            break
    if related_links:
        rows.append((
            '**相关评测**' if lang == 'zh' else '**Related Benchmarks**',
            ' · '.join(related_links),
        ))

    header = '| 基准速览 | 信息 |' if lang == 'zh' else '| At a Glance | Specification |'
    lines = [CARD_START, header, '| --- | --- |']
    for key_label, val_cell in rows:
        lines.append(f'| {key_label} | {val_cell} |')
    lines.append(CARD_END)
    return '\n'.join(lines)


_NON_DISPLAY_UNITS = frozenset({'', 'score', 'points', 'none', '—', '-', '0-1', '0-100', 'ratio'})


def _clean_html_text(value: object) -> str:
    text = re.sub(r'\s+', ' ', str(value or '')).strip()
    return text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def _clean_html_attr(value: object) -> str:
    return _clean_html_text(value).replace('"', '&quot;')


def _format_eval_score(score: object, unit: str) -> str:
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        return ''
    if isinstance(score, float) and (score != score or abs(score) == float('inf')):
        return ''
    if isinstance(score, int):
        num = str(score)
    elif score.is_integer():
        num = str(int(score))
    else:
        num = f'{score:.4f}'.rstrip('0').rstrip('.')
    cleaned_unit = re.sub(r'\s+', ' ', str(unit or '')).strip()
    if cleaned_unit == '%':
        return f'{num}%'
    if cleaned_unit.lower() in _NON_DISPLAY_UNITS:
        return num
    if cleaned_unit.startswith('%'):
        return f'{num}{cleaned_unit}'
    return f'{num} {cleaned_unit}'


def render_scores_block(item: dict, lang: str, eval_bm: dict | None) -> str | None:
    """Render a compact dual-theme score comparison card for chartable benchmarks."""
    if lang not in ('zh', 'en'):
        raise ValueError('lang must be zh or en')
    if not eval_bm or not eval_bm.get('has_chart'):
        return None

    ident = item['id']
    name_raw = re.sub(r'\s+', ' ', str(item.get('name') or eval_bm.get('name') or ident)).strip()
    primary_track = eval_bm.get('primary_track') or {}
    entries = primary_track.get('entries') or []
    metric_raw = re.sub(r'\s+', ' ', str(primary_track.get('metric_label') or '')).strip()
    unit_raw = re.sub(r'\s+', ' ', str(primary_track.get('unit') or '')).strip()
    direction = str(primary_track.get('direction') or 'higher').strip().lower()

    if lang == 'zh':
        alt = f'{name_raw} 主轨道成绩对比图（{metric_raw}）' if metric_raw else f'{name_raw} 主轨道成绩对比图'
    else:
        alt = (
            f'{name_raw} primary-track score comparison chart ({metric_raw})'
            if metric_raw
            else f'{name_raw} primary-track score comparison chart'
        )

    metric_display = ''
    if metric_raw:
        if unit_raw and unit_raw.lower() not in _NON_DISPLAY_UNITS and unit_raw.lower() not in metric_raw.lower():
            metric_display = f'{metric_raw} ({unit_raw})'
        else:
            metric_display = metric_raw
        if direction == 'lower':
            metric_display += ' ↓'

    raw_entry_count = eval_bm.get('entry_count')
    if isinstance(raw_entry_count, int) and not isinstance(raw_entry_count, bool) and raw_entry_count > 0:
        entry_count = raw_entry_count
    else:
        entry_count = len(entries)

    raw_model_count = eval_bm.get('unique_models')
    if isinstance(raw_model_count, int) and not isinstance(raw_model_count, bool) and raw_model_count >= 0:
        model_count = raw_model_count
    else:
        model_count = len({e.get('model_id') for e in entries if isinstance(e, dict) and e.get('model_id')})

    best_part = ''
    best = eval_bm.get('best_recorded')
    if isinstance(best, dict):
        score_text = _format_eval_score(best.get('score'), unit_raw)
        if score_text:
            method_raw = re.sub(r'\s+', ' ', str(best.get('method_name') or best.get('method') or '')).strip()
            model_raw = re.sub(r'\s+', ' ', str(best.get('model_display') or '')).strip()
            if model_raw in {'—', '-', 'unknown', 'Unknown'}:
                model_raw = ''
            if method_raw and model_raw:
                if method_raw.casefold() == model_raw.casefold():
                    actor = model_raw
                elif method_raw.casefold() == 'direct / base':
                    actor = f'直连 · {model_raw}' if lang == 'zh' else f'Direct · {model_raw}'
                else:
                    actor = f'{method_raw} / {model_raw}'
            elif method_raw:
                if method_raw.casefold() == 'direct / base' and lang == 'zh':
                    actor = '基础模型'
                else:
                    actor = method_raw
            else:
                actor = model_raw
            if lang == 'zh':
                best_part = (
                    f'已记录最佳：{_clean_html_text(score_text)}（{_clean_html_text(actor)}）'
                    if actor
                    else f'已记录最佳：{_clean_html_text(score_text)}'
                )
            else:
                best_part = (
                    f'Best recorded: {_clean_html_text(score_text)} ({_clean_html_text(actor)})'
                    if actor
                    else f'Best recorded: {_clean_html_text(score_text)}'
                )

    summary_parts: list[str] = []
    if metric_display:
        summary_parts.append(_clean_html_text(metric_display))
    if entry_count > 0:
        if lang == 'zh':
            summary_parts.append(f'{entry_count} 条已记录结果')
        else:
            summary_parts.append(f'{entry_count} recorded ' + ('entry' if entry_count == 1 else 'entries'))
    if model_count > 0:
        if lang == 'zh':
            summary_parts.append(f'{model_count} 个骨干模型')
        else:
            summary_parts.append(f'{model_count} backbone ' + ('model' if model_count == 1 else 'models'))
    if best_part:
        summary_parts.append(best_part)

    matrix_suffix = '.zh-CN' if lang == 'zh' else ''
    if lang == 'zh':
        summary_parts.extend([
            f'[模型 × 基准矩阵](../matrix/model-x-benchmark{matrix_suffix}.md)',
            f'[方法覆盖度](../matrix/method-adoption{matrix_suffix}.md)',
            f'[原始 JSON](../data/results/{ident}.json)',
        ])
    else:
        summary_parts.extend([
            f'[Model × Benchmark](../matrix/model-x-benchmark{matrix_suffix}.md)',
            f'[Method Adoption](../matrix/method-adoption{matrix_suffix}.md)',
            f'[Raw JSON](../data/results/{ident}.json)',
        ])

    lines = [
        SCORES_START,
        '<picture>',
        f'  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/{ident}-dark.svg" />',
        f'  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/{ident}-light.svg" />',
        f'  <img alt="{_clean_html_attr(alt)}" src="../assets/charts/{ident}-light.svg" width="100%" />',
        '</picture>',
        '',
        f'<sub>{" · ".join(summary_parts)}</sub>',
        SCORES_END,
    ]
    return '\n'.join(lines)


def strip_reference(text: str) -> str:
    if text.count(START) != text.count(END) or text.count(START) > 1:
        raise ValueError('Duplicate or unbalanced release-reference markers')
    return BLOCK.sub('', text)


def strip_nav(text: str) -> str:
    if text.count(NAV_START) != text.count(NAV_END) or text.count(NAV_START) > 1:
        raise ValueError('Duplicate or unbalanced note-nav markers')
    return NAV_BLOCK.sub('', text)


def strip_card(text: str) -> str:
    starts, ends = text.count(CARD_START), text.count(CARD_END)
    if starts != ends or starts > 1 or (starts == 1 and text.index(CARD_START) > text.index(CARD_END)):
        raise ValueError('Duplicate or unbalanced benchmark-card markers')
    return CARD_BLOCK.sub('', text)


def strip_scores(text: str) -> str:
    starts, ends = text.count(SCORES_START), text.count(SCORES_END)
    if starts != ends or starts > 1 or (starts == 1 and text.index(SCORES_START) > text.index(SCORES_END)):
        raise ValueError('Duplicate or unbalanced benchmark-scores markers')
    return SCORES_BLOCK.sub('', text)


def extract_evidence_blocks(text: str) -> list[tuple[str, str]]:
    return [(m.group(1), m.group(0)) for m in EVIDENCE_BLOCK.finditer(text)]


def render_note(
    text: str,
    record: dict,
    lang: str,
    item: dict | None = None,
    has_results: bool = False,
    card_ctx: dict | None = None,
    *,
    nav: str | None = None,
) -> str:
    clean = strip_reference(text)
    match = re.match(r'(#[^\n]*\n)(\n*)(.*)', clean, re.S)
    if not match:
        raise ValueError('Benchmark note must start with its existing H1')
    title, _gap, body = match.groups()
    if nav is None and card_ctx is None:
        return title + '\n' + render_block(record, lang) + '\n\n' + body
    if nav is None:
        if item is None:
            raise ValueError('render_note requires item when card_ctx is provided')
        nav = render_nav(item, lang, has_results=has_results)
    had_nav = NAV_START in body or NAV_END in body
    body = strip_nav(body)
    if not had_nav:
        body = LEGACY_NAV_LINE.sub('', body, count=1)
    if card_ctx is not None:
        if item is None:
            raise ValueError('render_note requires item when card_ctx is provided')
        body = strip_card(body)
        body = strip_scores(body)
        body = body.lstrip('\n')
        card = render_card(item, lang, card_ctx)
        eval_bm = (card_ctx.get('eval_benchmarks') or {}).get(item['id'])
        scores = render_scores_block(item, lang, eval_bm)
        parts = [render_block(record, lang), nav, card]
        if scores:
            parts.append(scores)
        return title + '\n' + '\n\n'.join(parts) + '\n\n' + body
    body = body.lstrip('\n')
    return title + '\n' + render_block(record, lang) + '\n\n' + nav + '\n\n' + body


def sync_evidence_hashes(root: Path, updates: dict[tuple[str, str], tuple[str, str]]) -> int:
    """Update only reviews[*].note_sha256 in data/note-evidence.json, keeping legacy_baseline untouched."""
    if not updates:
        return 0
    evidence_path = root / 'data' / 'note-evidence.json'
    raw = evidence_path.read_text(encoding='utf-8')
    original = json.loads(raw)
    baseline_before = json.dumps(original.get('legacy_baseline', {}), sort_keys=True, separators=(',', ':'))
    reviews_key = '"reviews":'
    split_at = raw.find(reviews_key)
    if split_at < 0:
        raise ValueError('data/note-evidence.json is missing "reviews" section')
    prefix, reviews_section = raw[:split_at], raw[split_at:]
    changed = 0
    for (ident, lang), (old_hash, new_hash) in sorted(updates.items()):
        review = original.get('reviews', {}).get(ident)
        if not isinstance(review, dict):
            continue
        recorded = review.get('note_sha256', {}).get(lang)
        if recorded == new_hash:
            continue
        if recorded != old_hash:
            raise ValueError(
                f'{ident}/{lang}: recorded note_sha256 ({recorded}) does not match pre-render note hash ({old_hash})'
            )
        token_old = f'"{old_hash}"'
        token_new = f'"{new_hash}"'
        if reviews_section.count(token_old) != 1:
            raise ValueError(f'{ident}/{lang}: expected unique hash token {old_hash} in reviews section')
        reviews_section = reviews_section.replace(token_old, token_new, 1)
        changed += 1
    updated_raw = prefix + reviews_section
    updated = json.loads(updated_raw)
    baseline_after = json.dumps(updated.get('legacy_baseline', {}), sort_keys=True, separators=(',', ':'))
    if baseline_before != baseline_after:
        raise ValueError('legacy_baseline mutated unexpectedly during evidence hash sync')
    for (ident, lang), (_old_hash, new_hash) in updates.items():
        if ident in updated.get('reviews', {}):
            if updated['reviews'][ident]['note_sha256'][lang] != new_hash:
                raise ValueError(f'{ident}/{lang}: synced hash verification failed')
    evidence_path.write_text(updated_raw, encoding='utf-8', newline='\n')
    return changed


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Fail without modifying stale notes')
    parser.add_argument(
        '--sync-evidence-hashes',
        action='store_true',
        help='Update reviews[*].note_sha256 in data/note-evidence.json after proving all EVIDENCE blocks are byte-identical',
    )
    parser.add_argument('--root', type=Path, default=ROOT)
    args = parser.parse_args()
    root = args.root.resolve()
    items = json.loads((root / 'data/benchmarks.json').read_text(encoding='utf-8'))
    payload = json.loads((root / 'data/release-references.json').read_text(encoding='utf-8'))
    if payload.get('schema_version') != 1:
        raise ValueError('Unsupported release-reference schema version')
    references = payload['benchmarks']
    ids = {x['id'] for x in items}
    if len(ids) != len(items) or set(references) - ids:
        raise ValueError('Duplicate registry ID or orphan release-reference record')
    card_ctx = build_card_context(root, items=items)
    stale, pending = [], []
    hash_updates: dict[tuple[str, str], tuple[str, str]] = {}
    counts = {status: 0 for status in sorted(STATUSES)}
    for item in items:
        ident = item['id']
        record = references.get(ident, fallback(item))
        validate_record(ident, record)
        counts[record['status']] += 1
        has_results = ident in card_ctx['result_ids']
        for lang, ext in (('zh', ''), ('en', '.en')):
            path = root / f'benchmarks/{ident}{ext}.md'
            old = path.read_text(encoding='utf-8')
            nav = render_nav(item, lang, has_results=has_results)
            new = render_note(
                old,
                record,
                lang,
                item=item,
                has_results=has_results,
                card_ctx=card_ctx,
                nav=nav,
            )
            if old != new:
                if extract_evidence_blocks(old) != extract_evidence_blocks(new):
                    raise ValueError(f'{path.relative_to(root)}: evidence blocks changed during projection')
                stale.append(path.relative_to(root).as_posix())
                pending.append((path, new))
                hash_updates[(ident, lang)] = (
                    hashlib.sha256(old.encode('utf-8')).hexdigest(),
                    hashlib.sha256(new.encode('utf-8')).hexdigest(),
                )
    print(f'Release references: {len(items)} benchmarks / {len(items)*2} bilingual notes; {counts}')
    if args.check and stale:
        print('Stale release references: ' + ', '.join(stale))
        return 1
    if not args.check:
        for path, new in pending:
            path.write_text(new, encoding='utf-8', newline='\n')
        if args.sync_evidence_hashes:
            synced = sync_evidence_hashes(root, hash_updates)
            print(f'Evidence review hashes synced (legacy_baseline untouched): {synced}')
    print('Release references ' + ('verified' if args.check else 'rendered') + f'; changed projections: {len(stale)}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
