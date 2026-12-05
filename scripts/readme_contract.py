"""Reader-facing invariants, independent of the dormant website and template wording."""
from __future__ import annotations

import calendar
from datetime import date
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
AREAS = (
    'agent-memory',
    'rag',
    'data-agent',
    'coding-swe',
    'computer-use',
    'tool-workflow',
)
AREA_SUFFIX = {
    'agent-memory': 'memory',
    'rag': 'rag',
    'data-agent': 'data',
    'coding-swe': 'coding',
    'computer-use': 'gui',
    'tool-workflow': 'tool',
}
ID = re.compile(r'<!--\s*benchmark-id:([a-z0-9-]+)\s*-->')
LINK = re.compile(r'\[[^\]]*\]\(([^)]+)\)')
ANCHOR = re.compile(r'<a\s+id="([^"]+)"></a>')
SUBTABLE_HEADING = re.compile(r'^#{3,6}\s+')
HTML_COMMENT = re.compile(r'<!--.*?-->', re.S)
MONTH_ANCHOR = re.compile(r'<a\s+id="month-([0-9-]+)"></a>')
UNKNOWN_ZERO_CITE = re.compile(r'📚\s*(?:\[0\]|0\b)')


def release(record):
    for field in ('first_public_at', 'publication_at', 'data_release_at'):
        if record.get(field):
            return (
                record[field],
                field,
                record.get('release_date_evidence', {}).get(field, {}).get('source'),
            )
    d = record.get('release_date_evidence', {}).get('legacy_recorded_at', {})
    return d.get('date', record['released']), 'legacy_recorded_at', d.get('source')


def table_block(text, label):
    a, b = f'<!-- {label}:START -->', f'<!-- {label}:END -->'
    if text.count(a) != 1 or text.count(b) != 1:
        raise ValueError(f'expected exactly one {label} block')
    return text.split(a, 1)[1].split(b, 1)[0]


def _window_and_locales():
    locales = json.loads((ROOT / 'data/locales/zh/benchmarks.json').read_text(encoding='utf-8'))
    end = date.fromisoformat(
        json.loads((ROOT / 'data/freshness.json').read_text(encoding='utf-8'))['discovery_scan_at']
    )
    m = end.year * 12 + end.month - 1 - 6
    y, month = divmod(m, 12)
    month += 1
    start = date(y, month, min(end.day, calendar.monthrange(y, month)[1]))
    return locales, start, end


def _in_window(record, start, end):
    value = release(record)[0]
    lo = date.fromisoformat(value + '-01' if len(value) == 7 else value)
    hi = date(lo.year, lo.month, calendar.monthrange(lo.year, lo.month)[1]) if len(value) == 7 else lo
    return lo <= end and hi >= start


def _has_url(url, links):
    if not url:
        return True
    if url in links:
        return True
    encoded = url.replace('(', '%28').replace(')', '%29')
    return encoded in links


def _validate_scorecard_row(line, lang, by_id, locales, note_prefix, fail):
    ident = ID.search(line)[1]
    if ident not in by_id:
        return
    x = by_id[ident]
    cleaned = HTML_COMMENT.sub('', line).strip()
    cells = [v.strip() for v in cleaned.split('|')[1:-1]]
    if len(cells) != 6:
        return

    expected_description = locales[ident]['summary'] if lang == 'zh' else x['summary']
    expected_summary = re.sub(r'\n+', ' ', expected_description.replace('|', '&#124;'))
    if expected_summary not in cells[0]:
        fail(ident + ' canonical summary drift')
    note_rel = f'benchmarks/{ident}{".en" if lang == "en" else ""}.md'
    expected_note = f'{note_prefix}{note_rel}'
    cell0_links = LINK.findall(cells[0])
    if expected_note not in cell0_links:
        fail(ident + ' has no direct reading note')
    if not (ROOT / note_rel).is_file():
        fail(ident + ' reading note does not exist')

    value, kind, source = release(x)
    expected_date = f'[{value}' + ('†' if kind == 'legacy_recorded_at' else '')
    if expected_date not in cells[1]:
        fail(ident + ' release date/type drift')
    if kind != 'legacy_recorded_at' and f'[{value}†' in cells[1]:
        fail(ident + ' release date/type drift')
    row_links = LINK.findall(cleaned)
    if source and not _has_url(source, row_links):
        fail(ident + ' date source missing')

    cell2_links = LINK.findall(cells[2])
    for key in ('paper', 'code', 'data', 'project', 'leaderboard'):
        url = x.get('artifacts', {}).get(key)
        if url and not _has_url(url, cell2_links):
            fail(ident + ' missing ' + key + ' resource')
    c = x.get('citations', {})
    if c.get('status') == 'ok':
        expected_cite = f'[{c["count"]:,}]({c["url"]})'
        if expected_cite not in cells[2]:
            fail(ident + ' citation drift')
    else:
        if '📚 —' not in cells[2] or UNKNOWN_ZERO_CITE.search(cells[2]):
            fail(ident + ' unknown citations must not become zero')

    if not cells[5]:
        fail(ident + ' missing saturation indicator')


def validate_timeline(tl_zh, tl_en, records):
    errors = []
    locales, start, end = _window_and_locales()
    by_id = {x['id']: x for x in records}
    expected = [x['id'] for x in records if _in_window(x, start, end)]
    observations = {}
    month_anchors = {}

    for filename, text, lang in (
        ('library/timeline.md', tl_zh, 'zh'),
        ('library/timeline.en.md', tl_en, 'en'),
    ):
        def fail(message, _filename=filename):
            errors.append(f'{_filename}: {message}')

        ids = ANCHOR.findall(text)
        if len(ids) != len(set(ids)):
            fail('duplicate local anchors')
        for target in LINK.findall(HTML_COMMENT.sub('', text)):
            if target.startswith('#') and target[1:] not in ids:
                fail('missing anchor ' + target)

        months = MONTH_ANCHOR.findall(text)
        if not months:
            fail('missing month anchors')
        month_anchors[lang] = months

        label = 'TABLE-FIRST:RECENT'
        try:
            body = table_block(text, label)
        except ValueError as ex:
            fail(str(ex))
            continue
        if 'What changed' in body or '带来的变化' in body:
            fail('parallel change column returned')

        for line in body.splitlines():
            cleaned_line = HTML_COMMENT.sub('', line).strip()
            if cleaned_line.startswith('|'):
                if not cleaned_line.endswith('|') or len(cleaned_line.split('|')[1:-1]) != 6:
                    fail(label + ' must have exactly 6 visible columns')

        rows = [line for line in body.splitlines() if ID.search(line)]
        found = [ID.search(line)[1] for line in rows]
        if set(found) != set(expected) or len(found) != len(expected):
            fail(label + ' missing, duplicate or unexpected canonical ids')
        observations[(lang, label)] = found

        recorded_dates = [release(by_id[i])[0] for i in found if i in by_id]
        if recorded_dates != sorted(recorded_dates, reverse=True):
            fail(label + ' not chronological')

        for line in rows:
            _validate_scorecard_row(line, lang, by_id, locales, '../', fail)

    if observations.get(('zh', 'TABLE-FIRST:RECENT')) != observations.get(('en', 'TABLE-FIRST:RECENT')):
        errors.append('Chinese/English identity or order drift: TABLE-FIRST:RECENT')
    if month_anchors.get('zh') != month_anchors.get('en'):
        errors.append('Chinese/English timeline month anchor drift')
    return errors


def _validate_subtable_chronology(body, label, by_id, fail):
    groups = []
    current_group = []
    for line in body.splitlines():
        if SUBTABLE_HEADING.match(line.lstrip()):
            if current_group:
                groups.append(current_group)
                current_group = []
            continue
        match = ID.search(line)
        if match:
            current_group.append(match.group(1))
    if current_group:
        groups.append(current_group)
    for group in groups:
        recorded_dates = [release(by_id[i])[0] for i in group if i in by_id]
        if recorded_dates != sorted(recorded_dates, reverse=True):
            fail(label + ' not chronological')


def validate_domain_pages(records):
    """Validate 100% canonical completeness and parity across all 12 domains/*.md pages."""
    errors = []
    locales, _, _ = _window_and_locales()
    by_id = {x['id']: x for x in records}
    observations = {}

    for area in AREAS:
        sfx = AREA_SUFFIX[area]
        expected = [x['id'] for x in records if x['area'] == area]
        label = f'DOMAIN-FULL:AREA:{area}'
        for lang, ext in (('zh', '.zh-CN.md'), ('en', '.md')):
            rel = f'domains/{sfx}{ext}'
            path = ROOT / rel
            def fail(message, _rel=rel):
                errors.append(f'{_rel}: {message}')

            if not path.is_file():
                fail('missing dedicated domain page')
                continue
            text = path.read_text(encoding='utf-8')
            ids = ANCHOR.findall(text)
            if len(ids) != len(set(ids)):
                fail('duplicate local anchors')
            for target in LINK.findall(HTML_COMMENT.sub('', text)):
                if target.startswith('#') and target[1:] not in ids:
                    fail('missing anchor ' + target)

            try:
                body = table_block(text, label)
            except ValueError as ex:
                fail(str(ex))
                continue
            if 'What changed' in body or '带来的变化' in body:
                fail('parallel change column returned')
            for line in body.splitlines():
                cleaned_line = HTML_COMMENT.sub('', line).strip()
                if cleaned_line.startswith('|'):
                    if not cleaned_line.endswith('|') or len(cleaned_line.split('|')[1:-1]) != 6:
                        fail(label + ' must have exactly 6 visible columns')

            rows = [line for line in body.splitlines() if ID.search(line)]
            found = [ID.search(line)[1] for line in rows]
            if set(found) != set(expected) or len(found) != len(expected):
                fail(label + ' missing, duplicate or unexpected canonical ids')
            observations[(lang, area)] = found
            _validate_subtable_chronology(body, label, by_id, fail)
            for line in rows:
                _validate_scorecard_row(line, lang, by_id, locales, '../', fail)

        if observations.get(('zh', area)) != observations.get(('en', area)):
            errors.append('Chinese/English identity or order drift: ' + label)

    return errors


def validate(zh, en, records):
    errors = []
    locales, start, end = _window_and_locales()
    by_id = {x['id']: x for x in records}
    observations = {}

    for filename, text, lang in (('README.zh-CN.md', zh, 'zh'), ('README.md', en, 'en')):
        def fail(message, _filename=filename):
            errors.append(f'{_filename}: {message}')

        for word in ('## 最新条目深读', '## Three Areas', '## 三个方向的演化'):
            if word in text:
                fail('retired reader surface returned: ' + word)
        if '<!-- TABLE-FIRST:RECENT:START -->' in text:
            fail('TABLE-FIRST:RECENT must live in library/timeline*.md, not root README')

        ids = ANCHOR.findall(text)
        if len(ids) != len(set(ids)):
            fail('duplicate local anchors')
        needed = (
            'top',
            'release-timeline',
            'all-benchmarks',
            'registry-memory',
            'registry-rag',
            'registry-data',
            'registry-coding',
            'registry-gui',
            'registry-tool',
            'reading-paths',
            'evaluation-frontiers',
            'library',
        )
        positions = []
        for target in needed:
            marker = f'<a id="{target}"></a>'
            if text.count(marker) != 1:
                fail('missing or duplicate ' + target)
            else:
                positions.append(text.index(marker))
        if positions != sorted(positions):
            fail('timeline / complete registry / optional reading order drift')
        if f'{start.isoformat()} — {end.isoformat()}' not in text:
            fail('date window drift')
        for target in LINK.findall(HTML_COMMENT.sub('', text)):
            if target.startswith('#') and target[1:] not in ids:
                fail('missing anchor ' + target)

        # Validate root Latest spotlight block
        latest_label = 'TABLE-FIRST:LATEST'
        try:
            latest_body = table_block(text, latest_label)
        except ValueError as ex:
            fail(str(ex))
        else:
            if 'What changed' in latest_body or '带来的变化' in latest_body:
                fail('parallel change column returned')
            for line in latest_body.splitlines():
                cleaned_line = HTML_COMMENT.sub('', line).strip()
                if cleaned_line.startswith('|'):
                    if not cleaned_line.endswith('|') or len(cleaned_line.split('|')[1:-1]) != 6:
                        fail(latest_label + ' must have exactly 6 visible columns')
            latest_rows = [line for line in latest_body.splitlines() if ID.search(line)]
            latest_found = [ID.search(line)[1] for line in latest_rows]
            if len(latest_found) != len(set(latest_found)) or not latest_found:
                fail(latest_label + ' missing or duplicate ids')
            observations[(lang, latest_label)] = latest_found
            _validate_subtable_chronology(latest_body, latest_label, by_id, fail)
            for line in latest_rows:
                _validate_scorecard_row(line, lang, by_id, locales, '', fail)

        for area in AREAS:
            sfx = AREA_SUFFIX[area]
            expected_domain_link = f'domains/{sfx}{".zh-CN" if lang == "zh" else ""}.md'
            if expected_domain_link not in text:
                fail(f'missing link to dedicated domain page {expected_domain_link}')

            label = f'TABLE-FIRST:AREA:{area}'
            try:
                body = table_block(text, label)
            except ValueError as ex:
                fail(str(ex))
                continue
            if 'What changed' in body or '带来的变化' in body:
                fail('parallel change column returned')

            for line in body.splitlines():
                cleaned_line = HTML_COMMENT.sub('', line).strip()
                if cleaned_line.startswith('|'):
                    if not cleaned_line.endswith('|') or len(cleaned_line.split('|')[1:-1]) != 6:
                        fail(label + ' must have exactly 6 visible columns')

            rows = [line for line in body.splitlines() if ID.search(line)]
            found = [ID.search(line)[1] for line in rows]
            area_ids = {x['id'] for x in records if x['area'] == area}
            if len(found) != len(set(found)):
                fail(label + ' duplicate canonical ids')
            if not set(found).issubset(area_ids):
                fail(label + ' unexpected cross-area or unknown canonical ids')
            if area_ids and not found:
                fail(label + ' populated domain must render spotlight rows')
            observations[(lang, label)] = found
            _validate_subtable_chronology(body, label, by_id, fail)

            for line in rows:
                _validate_scorecard_row(line, lang, by_id, locales, '', fail)

    if observations.get(('zh', 'TABLE-FIRST:LATEST')) != observations.get(('en', 'TABLE-FIRST:LATEST')):
        errors.append('Chinese/English identity or order drift: TABLE-FIRST:LATEST')

    for area in AREAS:
        label = f'TABLE-FIRST:AREA:{area}'
        if observations.get(('zh', label)) != observations.get(('en', label)):
            errors.append('Chinese/English identity or order drift: ' + label)

    errors.extend(validate_domain_pages(records))

    tl_zh_path = ROOT / 'library/timeline.md'
    tl_en_path = ROOT / 'library/timeline.en.md'
    if tl_zh_path.is_file() and tl_en_path.is_file():
        errors.extend(
            validate_timeline(
                tl_zh_path.read_text(encoding='utf-8'),
                tl_en_path.read_text(encoding='utf-8'),
                records,
            )
        )
    elif tl_zh_path.is_file() or tl_en_path.is_file():
        errors.append('library/timeline.md and library/timeline.en.md must both exist')

    return errors
