"""Frozen release-reference contract; tests are not factual certification."""
from __future__ import annotations
import hashlib
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('release_reference_renderer',ROOT/'scripts/render-release-references.py')
renderer=importlib.util.module_from_spec(spec)
spec.loader.exec_module(renderer)


def example():
    return {
        'status':'release-best','period':{'zh':'2024-02 · 论文 v1','en':'2024-02 · paper v1'},
        'results':[{'system':'Example agent','metric':'Accuracy','score':'0%'}],
        'scope':{'zh':'原始测试集中的已比较配置。','en':'Compared configurations on the original test set.'},
        'source':'https://example.org/paper-v1','locator':'Table 2',
        'comparison_scope':'Original test, Table 2','initial_release':True,
        'caveat':{'zh':'历史参考，不是当前最佳。','en':'Historical reference, not current SOTA.'},
    }


class ReleaseReferenceRenderingTests(unittest.TestCase):
    def test_block_is_directly_below_existing_h1(self):
        old='# Example\n\n**中文** | English\n\n## 正文\n\nExisting evidence.\n'
        text=renderer.render_note(old,example(),'zh')
        self.assertTrue(text.startswith('# Example\n\n'+renderer.START+'\n'))
        self.assertLess(text.index(renderer.END),text.index('**中文**'))
        self.assertEqual(renderer.strip_reference(text),old)

    def test_rendering_is_idempotent_and_preserves_body(self):
        old='# Example\n\n[Source](https://example.org)\n\n## Body\nText.\n'
        once=renderer.render_note(old,example(),'en')
        twice=renderer.render_note(once,example(),'en')
        self.assertEqual(once,twice)
        self.assertEqual(renderer.strip_reference(twice),old)
        self.assertEqual(twice.count(renderer.START),1)

    def test_zero_is_a_real_score_not_unknown(self):
        renderer.validate_record('example',example())
        self.assertIn('0%',renderer.render_block(example(),'en'))
        missing=renderer.fallback({'id':'example','released':'2024-02','artifacts':{'paper':'https://example.org/paper'}})
        self.assertEqual(missing['results'],[])
        self.assertNotIn('0%',renderer.render_block(missing,'en'))

    def test_unknown_does_not_consume_current_best(self):
        item={'id':'example','released':'2024-02','artifacts':{'paper':'https://example.org/paper'},'current_best':{'score':99.9,'model':'Future model'},'citations':{'count':999}}
        ref=renderer.fallback(item)
        self.assertEqual(ref['status'],'unverified')
        self.assertEqual(ref['results'],[])
        self.assertNotIn('99.9',renderer.render_block(ref,'en'))
        self.assertNotIn('Future model',renderer.render_block(ref,'en'))

    def test_unverified_result_cannot_smuggle_in_numbers(self):
        ref=example();ref['status']='unverified'
        with self.assertRaises(ValueError):renderer.validate_record('example',ref)

    def test_best_claim_requires_explicit_comparison_and_initial_version(self):
        ref=example();ref.pop('comparison_scope')
        with self.assertRaises(ValueError):renderer.validate_record('example',ref)
        ref=example();ref['initial_release']=False
        with self.assertRaises(ValueError):renderer.validate_record('example',ref)

    def test_baseline_and_revised_paper_get_different_labels(self):
        ref=example();ref['status']='release-reference'
        self.assertIn('not a best claim',renderer.render_block(ref,'en'))
        ref['status']='later-version';ref['initial_release']=False
        renderer.validate_record('example',ref)
        self.assertIn('not the initial version',renderer.render_block(ref,'en'))
        ref['initial_release']=True
        with self.assertRaises(ValueError):renderer.validate_record('example',ref)

    def test_unknown_version_does_not_get_release_label(self):
        ref=example();ref['status']='paper-reference';ref['initial_release']=None
        renderer.validate_record('example',ref)
        self.assertIn('initial version unverified',renderer.render_block(ref,'en'))
        ref['status']='release-reference'
        with self.assertRaises(ValueError):renderer.validate_record('example',ref)

    def test_sources_and_bilingual_fields_are_required(self):
        ref=example();ref['source']='javascript:alert(1)'
        with self.assertRaises(ValueError):renderer.validate_record('example',ref)
        ref=example();del ref['scope']['zh']
        with self.assertRaises(ValueError):renderer.validate_record('example',ref)

    def test_duplicate_or_unbalanced_markers_are_rejected(self):
        with self.assertRaises(ValueError):renderer.strip_reference('# X\n'+renderer.START)
        block=renderer.render_block(example(),'en')
        with self.assertRaises(ValueError):renderer.strip_reference('# X\n'+block+'\n'+block)
        with self.assertRaises(ValueError):renderer.strip_nav('# X\n'+renderer.NAV_START)
        nav=renderer.render_nav({'id':'example','area':'rag'},'en')
        with self.assertRaises(ValueError):renderer.strip_nav('# X\n'+nav+'\n'+nav)

    def test_verified_uses_github_callout_and_unverified_stays_compact(self):
        verified=renderer.render_block(example(),'en')
        self.assertIn('> [!NOTE]',verified)
        self.assertIn('[Original source](https://example.org/paper-v1)',verified)
        missing=renderer.fallback({'id':'example','released':'2024-02','artifacts':{'paper':'https://example.org/paper'}})
        compact=renderer.render_block(missing,'en')
        self.assertNotIn('> [!NOTE]',compact)
        self.assertEqual(len(compact.splitlines()),4)
        self.assertIn('Best at release (not yet verified)',compact)
        self.assertIn('[Original source](https://example.org/paper)',compact)

    def test_nav_rendering_replaces_legacy_bar_without_eating_headings_or_prose(self):
        item={'id':'demo','area':'agent-memory'}
        nav_zh=renderer.render_nav(item,'zh',has_results=True)
        self.assertIn('../README.zh-CN.md#registry-memory',nav_zh)
        self.assertIn('../library/by-facet.md',nav_zh)
        self.assertIn('../data/results/demo.json',nav_zh)
        nav_en=renderer.render_nav({'id':'demo','area':'data-agent'},'en',has_results=False)
        self.assertIn('../README.md#registry-data',nav_en)
        self.assertIn('../library/by-facet.en.md',nav_en)
        self.assertNotIn('data/results/demo.json',nav_en)

        legacy='# Demo\n\n**中文** | [English](demo.en.md) · [基准库](../library/README.md)\n\n<!-- EVIDENCE:reading:START -->\n## 阅读范围\nBody.\n<!-- EVIDENCE:reading:END -->\n'
        once=renderer.render_note(legacy,example(),'zh',nav=nav_zh)
        twice=renderer.render_note(once,example(),'zh',nav=nav_zh)
        self.assertEqual(once,twice)
        self.assertEqual(once.count(renderer.NAV_START),1)
        self.assertNotIn('**中文** | [English]',once)
        self.assertIn('<!-- EVIDENCE:reading:START -->\n## 阅读范围\nBody.\n<!-- EVIDENCE:reading:END -->',once)

        no_nav='# Demo\n\n## Existing Heading\n\nExisting prose.\n'
        rendered=renderer.render_note(no_nav,example(),'en',nav=nav_en)
        self.assertIn('## Existing Heading\n\nExisting prose.\n',rendered)
        self.assertEqual(rendered,renderer.render_note(rendered,example(),'en',nav=nav_en))

    def _card_fixture(self):
        taxonomy = {
            'version': 2,
            'facets': [
                {
                    'id': 'data-capability',
                    'area': 'data-agent',
                    'label': {'zh': 'Data Agent 能力', 'en': 'Data Agent capability'},
                    'options': [
                        {'id': 'text-to-sql', 'label': {'zh': 'Text-to-SQL', 'en': 'Text-to-SQL'}},
                        {'id': 'analytics-workflow', 'label': {'zh': '端到端分析', 'en': 'End-to-end analytics'}},
                    ],
                },
                {
                    'id': 'environment',
                    'label': {'zh': '评测环境', 'en': 'Evaluation environment'},
                    'options': [
                        {'id': 'database', 'label': {'zh': '数据库与表格', 'en': 'Databases and tables'}},
                    ],
                },
                {
                    'id': 'evaluator',
                    'label': {'zh': '验证方式', 'en': 'Evaluator'},
                    'options': [
                        {'id': 'executable', 'label': {'zh': '可执行验证', 'en': 'Executable verification'}},
                    ],
                },
            ],
        }
        items = [
            {
                'id': 'alpha-sql',
                'name': 'AlphaSQL',
                'area': 'data-agent',
                'evolution_role': 'foundation',
                'released': '2024-06-15',
                'first_public_at': '2024-06-15',
                'importance': 5,
                'summary': 'Executable Text-to-SQL benchmark across enterprise warehouses.',
                'artifacts': {
                    'paper': 'https://arxiv.org/abs/2406.00001',
                    'code': 'https://github.com/example/alpha-sql',
                    'data': 'https://huggingface.co/datasets/example/alpha-sql',
                    'project': 'https://example.org/alpha-sql',
                    'leaderboard': 'https://example.org/alpha-sql/board',
                },
                'citations': {
                    'status': 'ok',
                    'count': 1234,
                    'url': 'https://www.semanticscholar.org/paper/alpha',
                },
                'facet_assignments': {
                    'data-capability': ['analytics-workflow', 'text-to-sql'],
                    'environment': ['database'],
                    'evaluator': ['executable'],
                },
            },
            {
                'id': 'beta-recipe',
                'name': 'BetaRecipe',
                'area': 'data-agent',
                'evolution_role': 'transition',
                'released': '2025-01',
                'importance': 4,
                'summary': 'Recipe partner benchmark.',
                'artifacts': {'paper': 'https://arxiv.org/abs/2501.00001'},
                'citations': {'status': 'unmatched', 'count': None, 'url': None},
                'facet_assignments': {'data-capability': ['text-to-sql']},
            },
            {
                'id': 'gamma-stage',
                'name': 'GammaStage',
                'area': 'data-agent',
                'evolution_role': 'foundation',
                'released': '2024-03',
                'importance': 4,
                'summary': 'Same genealogy stage benchmark.',
                'artifacts': {'paper': 'https://arxiv.org/abs/2403.00001'},
                'citations': {'status': 'no-paper', 'count': None, 'url': None},
                'facet_assignments': {'environment': ['database']},
            },
            {
                'id': 'delta-facets',
                'name': 'DeltaFacets',
                'area': 'data-agent',
                'evolution_role': 'frontier',
                'released': '2026-02-01',
                'first_public_at': '2026-02-01',
                'importance': 3,
                'summary': 'Overlapping facets benchmark.',
                'artifacts': {'paper': 'https://github.com/example/delta-facets', 'code': 'https://github.com/example/delta-facets'},
                'citations': {'status': 'ok', 'count': 0, 'url': 'https://www.semanticscholar.org/paper/delta'},
                'facet_assignments': {
                    'data-capability': ['analytics-workflow'],
                    'environment': ['database'],
                    'evaluator': ['executable'],
                },
            },
            {
                'id': 'epsilon-extra',
                'name': 'EpsilonExtra',
                'area': 'data-agent',
                'evolution_role': 'precursor',
                'released': '2020-05',
                'importance': 2,
                'summary': 'Precursor SQL benchmark.',
                'artifacts': {'paper': 'https://arxiv.org/abs/2005.00001'},
                'citations': {'status': 'unmatched', 'count': None, 'url': None},
                'facet_assignments': {'evaluator': ['executable']},
            },
            {
                'id': 'zeta-fifth',
                'name': 'ZetaFifth',
                'area': 'data-agent',
                'evolution_role': 'frontier',
                'released': '2026-03',
                'importance': 1,
                'summary': 'Fifth peer that should not exceed top-4 cap.',
                'artifacts': {'paper': 'https://arxiv.org/abs/2603.00001'},
                'citations': {'status': 'unmatched', 'count': None, 'url': None},
                'facet_assignments': {},
            },
            {
                'id': 'other-area-mem',
                'name': 'OtherAreaMem',
                'area': 'agent-memory',
                'evolution_role': 'frontier',
                'released': '2026-04',
                'importance': 5,
                'summary': 'Memory benchmark in a different area.',
                'artifacts': {'paper': 'https://arxiv.org/abs/2604.00001'},
                'citations': {'status': 'unmatched', 'count': None, 'url': None},
                'facet_assignments': {},
            },
        ]
        zh_locales = {
            'alpha-sql': {'summary': '面向企业级数据仓库的可执行 SQL 与端到端分析评测。'},
            'beta-recipe': {'summary': '评测组合中的互补基准。'},
            'gamma-stage': {'summary': '同谱系演进阶段基准。'},
            'delta-facets': {'summary': '多维度重合的前沿基准。'},
            'epsilon-extra': {'summary': '早期先驱 SQL 评测。'},
            'zeta-fifth': {'summary': '第五个同域候选基准。'},
            'other-area-mem': {'summary': '不同领域的记忆基准。'},
        }
        recipes = [
            {'id': 'r1', 'area': 'data-agent', 'core': ['alpha-sql'], 'complement': ['beta-recipe']},
        ]
        genealogy = {
            'areas': [
                {
                    'id': 'data-agent',
                    'stages': [
                        {'id': 's1', 'role': 'foundation', 'benchmarks': ['alpha-sql', 'gamma-stage']},
                    ],
                }
            ]
        }
        ctx = renderer.create_card_context(items, zh_locales, taxonomy, recipes, genealogy, {'alpha-sql'})
        return items, ctx

    def test_render_card_bilingual_full_spec_and_related_ranking(self):
        items, ctx = self._card_fixture()
        alpha = items[0]

        card_zh = renderer.render_card(alpha, 'zh', ctx)
        self.assertTrue(card_zh.startswith(renderer.CARD_START + '\n| 基准速览 | 信息 |\n| --- | --- |\n'))
        self.assertTrue(card_zh.endswith('\n' + renderer.CARD_END))
        self.assertIn('| **领域与演进阶段** | Data Agents · 🏛️ 基石 (Foundation) · `2024-06-15` |', card_zh)
        self.assertIn('| **核心考察** | 面向企业级数据仓库的可执行 SQL 与端到端分析评测。 |', card_zh)
        self.assertNotIn(alpha['summary'], card_zh)
        self.assertIn('| **评测维度** | `Text-to-SQL` · `端到端分析` · `数据库与表格` · `可执行验证` |', card_zh)
        self.assertIn('[📄 论文](https://arxiv.org/abs/2406.00001)', card_zh)
        self.assertIn('[💻 代码](https://github.com/example/alpha-sql)', card_zh)
        self.assertIn('[📦 数据](https://huggingface.co/datasets/example/alpha-sql)', card_zh)
        self.assertIn('[🌐 项目](https://example.org/alpha-sql)', card_zh)
        self.assertIn('[🏆 榜单](https://example.org/alpha-sql/board)', card_zh)
        self.assertIn('[📊 结构化结果 JSON](../data/results/alpha-sql.json)', card_zh)
        self.assertIn('[📚 引用 1,234](https://www.semanticscholar.org/paper/alpha)', card_zh)
        # Deterministic top-4 same-area related benchmarks: recipe > genealogy > facets > precursor; never other-area or self
        self.assertIn(
            '| **相关评测** | [BetaRecipe](beta-recipe.md) · [GammaStage](gamma-stage.md) · [DeltaFacets](delta-facets.md) · [EpsilonExtra](epsilon-extra.md) |',
            card_zh,
        )
        self.assertNotIn('other-area-mem', card_zh)
        self.assertNotIn('zeta-fifth', card_zh)

        card_en = renderer.render_card(alpha, 'en', ctx)
        self.assertTrue(card_en.startswith(renderer.CARD_START + '\n| At a Glance | Specification |\n| --- | --- |\n'))
        self.assertIn('| **Area & Stage** | Data Agents · 🏛️ Foundation · `2024-06-15` |', card_en)
        self.assertIn(f'| **Core Focus** | {alpha["summary"]} |', card_en)
        self.assertIn('| **Evaluation Facets** | `Text-to-SQL` · `End-to-end analytics` · `Databases and tables` · `Executable verification` |', card_en)
        self.assertIn('[📄 Paper](https://arxiv.org/abs/2406.00001)', card_en)
        self.assertIn('[📊 Results JSON](../data/results/alpha-sql.json)', card_en)
        self.assertIn('[📚 Citations: 1,234](https://www.semanticscholar.org/paper/alpha)', card_en)
        self.assertIn(
            '| **Related Benchmarks** | [BetaRecipe](beta-recipe.en.md) · [GammaStage](gamma-stage.en.md) · [DeltaFacets](delta-facets.en.md) · [EpsilonExtra](epsilon-extra.en.md) |',
            card_en,
        )

    def test_render_card_edge_cases_github_repo_zero_citations_dagger_and_empty_facets(self):
        items, ctx = self._card_fixture()
        delta = items[3]
        card_zh = renderer.render_card(delta, 'zh', ctx)
        self.assertIn('🔭 前沿 (Frontier) · `2026-02-01`', card_zh)
        self.assertIn('[📦 仓库](https://github.com/example/delta-facets)', card_zh)
        self.assertNotIn('[💻 代码]', card_zh)  # Deduplicated identical GitHub URL
        self.assertIn('[📚 引用 0](https://www.semanticscholar.org/paper/delta)', card_zh)
        self.assertNotIn('data/results/delta-facets.json', card_zh)

        card_en = renderer.render_card(delta, 'en', ctx)
        self.assertIn('[📦 Repo](https://github.com/example/delta-facets)', card_en)
        self.assertIn('[📚 Citations: 0](https://www.semanticscholar.org/paper/delta)', card_en)

        # Untyped date gets dagger, empty facets and solo-area related row are omitted, unmatched citations omitted
        other = items[6]
        other_zh = renderer.render_card(other, 'zh', ctx)
        self.assertIn('Agent Memory · 🔭 前沿 (Frontier) · `2026-04†`', other_zh)
        self.assertNotIn('**评测维度**', other_zh)
        self.assertNotIn('**相关评测**', other_zh)
        self.assertNotIn('📚 引用', other_zh)

        # Precursor role badge renders cleanly in both languages
        eps = items[4]
        self.assertIn('🧩 先驱 (Precursor) · `2020-05†`', renderer.render_card(eps, 'zh', ctx))
        self.assertIn('🧩 Precursor · `2020-05†`', renderer.render_card(eps, 'en', ctx))

        # Missing Chinese summary must raise instead of leaking English prose
        broken_ctx = dict(ctx, zh_locales={})
        with self.assertRaises(ValueError):
            renderer.render_card(other, 'zh', broken_ctx)

    def test_render_note_with_card_ctx_ordering_idempotency_and_marker_rejection(self):
        items, ctx = self._card_fixture()
        alpha = items[0]
        note = (
            '# AlphaSQL\n\n'
            '**中文** | [English](alpha-sql.en.md)\n\n'
            '<!-- EVIDENCE:reading:START -->\n## 阅读范围\nReviewed v1.\n<!-- EVIDENCE:reading:END -->\n\n'
            '<!-- EVIDENCE:results:START -->\n## 结果\n| A | 10 |\n<!-- EVIDENCE:results:END -->\n'
        )
        once = renderer.render_note(note, example(), 'zh', item=alpha, has_results=True, card_ctx=ctx)
        twice = renderer.render_note(once, example(), 'zh', item=alpha, has_results=True, card_ctx=ctx)
        self.assertEqual(once, twice)
        self.assertEqual(once.count(renderer.START), 1)
        self.assertEqual(once.count(renderer.NAV_START), 1)
        self.assertEqual(once.count(renderer.CARD_START), 1)
        self.assertLess(once.index(renderer.END), once.index(renderer.NAV_START))
        self.assertLess(once.index(renderer.NAV_END), once.index(renderer.CARD_START))
        self.assertLess(once.index(renderer.CARD_END), once.index('<!-- EVIDENCE:reading:START -->'))
        self.assertEqual(renderer.extract_evidence_blocks(note), renderer.extract_evidence_blocks(once))

        # Unbalanced, duplicate, and inverted card markers must be rejected
        card = renderer.render_card(alpha, 'zh', ctx)
        with self.assertRaises(ValueError):
            renderer.strip_card('# X\n' + renderer.CARD_START)
        with self.assertRaises(ValueError):
            renderer.strip_card('# X\n' + card + '\n' + card)
        with self.assertRaises(ValueError):
            renderer.strip_card('# X\n' + renderer.CARD_END + '\n' + renderer.CARD_START)

    def test_cli_end_to_end_in_tempdir_with_evidence_hash_sync(self):
        items, ctx = self._card_fixture()
        subset = items[:2]
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for rel in ('data/locales/zh', 'data/results', 'benchmarks'):
                (root / rel).mkdir(parents=True, exist_ok=True)
            (root / 'data/benchmarks.json').write_text(json.dumps(subset), encoding='utf-8', newline='\n')
            (root / 'data/locales/zh/benchmarks.json').write_text(
                json.dumps({k: ctx['zh_locales'][k] for k in ('alpha-sql', 'beta-recipe')}, ensure_ascii=False),
                encoding='utf-8',
                newline='\n',
            )
            (root / 'data/taxonomy.json').write_text(json.dumps(ctx['taxonomy'], ensure_ascii=False), encoding='utf-8', newline='\n')
            (root / 'data/recipes.json').write_text(json.dumps(ctx['recipes'], ensure_ascii=False), encoding='utf-8', newline='\n')
            (root / 'data/genealogy.json').write_text(json.dumps(ctx['genealogy'], ensure_ascii=False), encoding='utf-8', newline='\n')
            (root / 'data/release-references.json').write_text(
                json.dumps({'schema_version': 1, 'benchmarks': {'alpha-sql': example()}}, ensure_ascii=False),
                encoding='utf-8',
                newline='\n',
            )
            (root / 'data/results/alpha-sql.json').write_text('{"tracks": []}\n', encoding='utf-8', newline='\n')

            note_bodies = {}
            for item in subset:
                ident = item['id']
                for lang, ext in (('zh', ''), ('en', '.en')):
                    content = (
                        f'# {item["name"]}\n\n'
                        f'<!-- EVIDENCE:reading:START -->\nEvidence {ident} {lang}.\n<!-- EVIDENCE:reading:END -->\n'
                    )
                    (root / f'benchmarks/{ident}{ext}.md').write_text(content, encoding='utf-8', newline='\n')
                    note_bodies[(ident, lang)] = hashlib.sha256(content.encode('utf-8')).hexdigest()

            baseline = {'beta-recipe': {'zh': note_bodies[('beta-recipe', 'zh')], 'en': note_bodies[('beta-recipe', 'en')]}}
            evidence_state = {
                'schema_version': 1,
                'legacy_baseline': baseline,
                'reviews': {
                    'alpha-sql': {
                        'status': 'full-text-reviewed',
                        'note_sha256': {
                            'zh': note_bodies[('alpha-sql', 'zh')],
                            'en': note_bodies[('alpha-sql', 'en')],
                        },
                    }
                },
            }
            (root / 'data/note-evidence.json').write_text(json.dumps(evidence_state, indent=2), encoding='utf-8', newline='\n')

            check_before = subprocess.run(
                [sys.executable, str(ROOT / 'scripts/render-release-references.py'), '--root', str(root), '--check'],
                text=True,
                capture_output=True,
                timeout=30,
            )
            self.assertEqual(check_before.returncode, 1, check_before.stdout + check_before.stderr)

            render_run = subprocess.run(
                [sys.executable, str(ROOT / 'scripts/render-release-references.py'), '--root', str(root), '--sync-evidence-hashes'],
                text=True,
                capture_output=True,
                timeout=30,
            )
            self.assertEqual(render_run.returncode, 0, render_run.stdout + render_run.stderr)

            check_after = subprocess.run(
                [sys.executable, str(ROOT / 'scripts/render-release-references.py'), '--root', str(root), '--check'],
                text=True,
                capture_output=True,
                timeout=30,
            )
            self.assertEqual(check_after.returncode, 0, check_after.stdout + check_after.stderr)

            alpha_zh = (root / 'benchmarks/alpha-sql.md').read_text(encoding='utf-8')
            self.assertIn(renderer.CARD_START, alpha_zh)
            self.assertIn('| 基准速览 | 信息 |', alpha_zh)
            self.assertIn('[BetaRecipe](beta-recipe.md)', alpha_zh)
            self.assertLess(alpha_zh.index(renderer.NAV_END), alpha_zh.index(renderer.CARD_START))
            self.assertLess(alpha_zh.index(renderer.CARD_END), alpha_zh.index('<!-- EVIDENCE:reading:START -->'))

            synced = json.loads((root / 'data/note-evidence.json').read_text(encoding='utf-8'))
            self.assertEqual(synced['legacy_baseline'], baseline)
            self.assertEqual(
                synced['reviews']['alpha-sql']['note_sha256']['zh'],
                hashlib.sha256(alpha_zh.encode('utf-8')).hexdigest(),
            )

    def test_real_registry_cards_in_memory_pure_chinese_and_valid_markdown(self):
        items = json.loads((ROOT / 'data/benchmarks.json').read_text(encoding='utf-8'))
        ctx = renderer.build_card_context(ROOT, items=items)
        by_id = ctx['by_id']
        forbidden_scale_qa_phrases = (
            'memory system',
            'evidence containment',
            'system-level evidence',
            'runtime noise construction',
            'protocol cell',
        )
        for item in items:
            ident = item['id']
            card_zh = renderer.render_card(item, 'zh', ctx)
            card_en = renderer.render_card(item, 'en', ctx)
            self.assertEqual(card_zh, renderer.render_card(item, 'zh', ctx))
            self.assertNotIn(item['summary'], card_zh, ident)
            for card in (card_zh, card_en):
                lines = card.splitlines()
                self.assertEqual(lines[0], renderer.CARD_START, ident)
                self.assertEqual(lines[-1], renderer.CARD_END, ident)
                for row in lines[1:-1]:
                    self.assertTrue(row.startswith('| ') and row.endswith(' |'), f'{ident}: {row}')
                    self.assertEqual(row.count('|'), 3, f'{ident}: broken table columns in {row}')
            rel_ids = ctx['related_map'][ident]
            self.assertLessEqual(len(rel_ids), 4, ident)
            self.assertEqual(len(rel_ids), len(set(rel_ids)), ident)
            self.assertNotIn(ident, rel_ids, ident)
            for rid in rel_ids:
                self.assertEqual(by_id[rid]['area'], item['area'], f'{ident} -> {rid}')
            if ident == 'scale-qa':
                for phrase in forbidden_scale_qa_phrases:
                    self.assertNotIn(phrase, card_zh.lower())

    def _sample_eval_bm(self, *, has_chart: bool = True):
        return {
            'id': 'alpha-sql',
            'name': 'AlphaSQL',
            'has_results': True,
            'has_chart': has_chart,
            'entry_count': 6,
            'unique_models': 3,
            'primary_track': {
                'track_id': 'main-exec',
                'metric_label': 'Execution accuracy',
                'unit': '%',
                'direction': 'higher',
                'entries': [
                    {'id': 'e1', 'score': 82.5, 'model_id': 'gpt-5', 'method_name': 'AlphaAgent'},
                    {'id': 'e2', 'score': 70.0, 'model_id': 'claude-opus-4', 'method_name': 'Direct / Base'},
                ],
            },
            'best_recorded': {
                'score': 82.5,
                'method_name': 'AlphaAgent',
                'model_display': 'GPT-5',
                'model_id': 'gpt-5',
            },
        }

    def test_render_scores_block_bilingual_eligibility_and_edge_cases(self):
        items, _ctx = self._card_fixture()
        alpha = items[0]

        self.assertIsNone(renderer.render_scores_block(alpha, 'en', None))
        self.assertIsNone(renderer.render_scores_block(alpha, 'zh', {}))
        self.assertIsNone(renderer.render_scores_block(alpha, 'en', self._sample_eval_bm(has_chart=False)))
        with self.assertRaises(ValueError):
            renderer.render_scores_block(alpha, 'fr', self._sample_eval_bm())

        eval_bm = self._sample_eval_bm(has_chart=True)
        block_en = renderer.render_scores_block(alpha, 'en', eval_bm)
        self.assertIsNotNone(block_en)
        self.assertTrue(block_en.startswith(renderer.SCORES_START + '\n<picture>\n'))
        self.assertTrue(block_en.endswith('\n' + renderer.SCORES_END))
        self.assertIn('srcset="../assets/charts/alpha-sql-dark.svg"', block_en)
        self.assertIn('srcset="../assets/charts/alpha-sql-light.svg"', block_en)
        self.assertIn('src="../assets/charts/alpha-sql-light.svg" width="100%"', block_en)
        self.assertIn('Execution accuracy (%)', block_en)
        self.assertIn('6 recorded entries', block_en)
        self.assertIn('3 backbone models', block_en)
        self.assertIn('Best recorded: 82.5% (AlphaAgent / GPT-5)', block_en)
        self.assertIn('[Model × Benchmark](../matrix/model-x-benchmark.md)', block_en)
        self.assertIn('[Method Adoption](../matrix/method-adoption.md)', block_en)
        self.assertIn('[Raw JSON](../data/results/alpha-sql.json)', block_en)

        block_zh = renderer.render_scores_block(alpha, 'zh', eval_bm)
        self.assertIsNotNone(block_zh)
        self.assertIn('srcset="../assets/charts/alpha-sql-dark.svg"', block_zh)
        self.assertIn('srcset="../assets/charts/alpha-sql-light.svg"', block_zh)
        self.assertIn('6 条已记录结果', block_zh)
        self.assertIn('3 个骨干模型', block_zh)
        self.assertIn('已记录最佳：82.5%（AlphaAgent / GPT-5）', block_zh)
        self.assertIn('[模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md)', block_zh)
        self.assertIn('[方法覆盖度](../matrix/method-adoption.zh-CN.md)', block_zh)
        self.assertIn('[原始 JSON](../data/results/alpha-sql.json)', block_zh)

        # Model-less best_recorded + zero models + zero score + lower-is-better
        edge_bm = {
            'id': 'alpha-sql',
            'name': 'AlphaSQL',
            'has_chart': True,
            'entry_count': 2,
            'unique_models': 0,
            'primary_track': {
                'metric_label': 'Error rate',
                'unit': '%',
                'direction': 'lower',
                'entries': [],
            },
            'best_recorded': {
                'score': 0,
                'method_name': 'Backboard',
                'model_display': '—',
                'model_id': None,
            },
        }
        edge_en = renderer.render_scores_block(alpha, 'en', edge_bm)
        self.assertIn('Error rate (%) ↓', edge_en)
        self.assertIn('Best recorded: 0% (Backboard)', edge_en)
        self.assertNotIn('backbone model', edge_en)
        self.assertNotIn('/ —', edge_en)

        # Direct / Base with model_display should avoid awkward double slash
        direct_bm = self._sample_eval_bm(has_chart=True)
        direct_bm['best_recorded'] = {
            'score': 90.0,
            'method_name': 'Direct / Base',
            'model_display': 'GPT-5',
            'model_id': 'gpt-5',
        }
        direct_en = renderer.render_scores_block(alpha, 'en', direct_bm)
        direct_zh = renderer.render_scores_block(alpha, 'zh', direct_bm)
        self.assertIn('Best recorded: 90% (Direct · GPT-5)', direct_en)
        self.assertIn('已记录最佳：90%（直连 · GPT-5）', direct_zh)

        # Synthetic scale-qa Chinese block must never emit forbidden English phrases
        scale_item = {'id': 'scale-qa', 'name': 'SCALE-QA'}
        scale_zh = renderer.render_scores_block(scale_item, 'zh', self._sample_eval_bm(has_chart=True))
        for phrase in (
            'memory system',
            'evidence containment',
            'system-level evidence',
            'runtime noise construction',
            'protocol cell',
        ):
            self.assertNotIn(phrase, scale_zh.lower())

    def test_strip_scores_and_unbalanced_marker_rejection(self):
        items, _ctx = self._card_fixture()
        alpha = items[0]
        block = renderer.render_scores_block(alpha, 'en', self._sample_eval_bm(has_chart=True))

        plain = '# AlphaSQL\n\nBody.\n'
        self.assertEqual(renderer.strip_scores(plain), plain)
        with_block = f'# AlphaSQL\n\n{block}\n\nBody.\n'
        self.assertEqual(renderer.strip_scores(with_block), '# AlphaSQL\n\nBody.\n')

        with self.assertRaises(ValueError):
            renderer.strip_scores('# X\n' + renderer.SCORES_START)
        with self.assertRaises(ValueError):
            renderer.strip_scores('# X\n' + renderer.SCORES_END)
        with self.assertRaises(ValueError):
            renderer.strip_scores('# X\n' + block + '\n' + block)
        with self.assertRaises(ValueError):
            renderer.strip_scores('# X\n' + renderer.SCORES_END + '\n' + renderer.SCORES_START)

    def test_render_note_with_scores_ordering_idempotency_and_cli_sync(self):
        items, base_ctx = self._card_fixture()
        alpha, beta = items[0], items[1]
        eval_benchmarks = {
            'alpha-sql': self._sample_eval_bm(has_chart=True),
            'beta-recipe': {'id': 'beta-recipe', 'has_chart': False},
        }
        ctx = dict(base_ctx, eval_benchmarks=eval_benchmarks)

        note = (
            '# AlphaSQL\n\n'
            '**中文** | [English](alpha-sql.en.md)\n\n'
            '<!-- EVIDENCE:reading:START -->\n## 阅读范围\nReviewed v1.\n<!-- EVIDENCE:reading:END -->\n'
        )
        once = renderer.render_note(note, example(), 'zh', item=alpha, has_results=True, card_ctx=ctx)
        twice = renderer.render_note(once, example(), 'zh', item=alpha, has_results=True, card_ctx=ctx)
        self.assertEqual(once, twice)
        self.assertEqual(once.count(renderer.SCORES_START), 1)
        self.assertEqual(once.count(renderer.SCORES_END), 1)
        self.assertLess(once.index(renderer.END), once.index(renderer.NAV_START))
        self.assertLess(once.index(renderer.NAV_END), once.index(renderer.CARD_START))
        self.assertLess(once.index(renderer.CARD_END), once.index(renderer.SCORES_START))
        self.assertLess(once.index(renderer.SCORES_END), once.index('<!-- EVIDENCE:reading:START -->'))
        self.assertEqual(renderer.extract_evidence_blocks(note), renderer.extract_evidence_blocks(once))

        # Non-chartable benchmark omits BENCHMARK-SCORES and strips any stale block
        stale_scores = renderer.render_scores_block(beta, 'en', self._sample_eval_bm(has_chart=True))
        beta_note = (
            f'# BetaRecipe\n\n{stale_scores}\n\n'
            '<!-- EVIDENCE:reading:START -->\n## Reading\nBody.\n<!-- EVIDENCE:reading:END -->\n'
        )
        beta_rendered = renderer.render_note(beta_note, example(), 'en', item=beta, has_results=False, card_ctx=ctx)
        self.assertNotIn(renderer.SCORES_START, beta_rendered)
        self.assertEqual(beta_rendered, renderer.render_note(beta_rendered, example(), 'en', item=beta, has_results=False, card_ctx=ctx))

        # CLI end-to-end with data/eval-summary.json present
        subset = items[:2]
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for rel in ('data/locales/zh', 'data/results', 'benchmarks'):
                (root / rel).mkdir(parents=True, exist_ok=True)
            (root / 'data/benchmarks.json').write_text(json.dumps(subset), encoding='utf-8', newline='\n')
            (root / 'data/locales/zh/benchmarks.json').write_text(
                json.dumps({k: base_ctx['zh_locales'][k] for k in ('alpha-sql', 'beta-recipe')}, ensure_ascii=False),
                encoding='utf-8',
                newline='\n',
            )
            (root / 'data/taxonomy.json').write_text(json.dumps(base_ctx['taxonomy'], ensure_ascii=False), encoding='utf-8', newline='\n')
            (root / 'data/recipes.json').write_text(json.dumps(base_ctx['recipes'], ensure_ascii=False), encoding='utf-8', newline='\n')
            (root / 'data/genealogy.json').write_text(json.dumps(base_ctx['genealogy'], ensure_ascii=False), encoding='utf-8', newline='\n')
            (root / 'data/release-references.json').write_text(
                json.dumps({'schema_version': 1, 'benchmarks': {'alpha-sql': example()}}, ensure_ascii=False),
                encoding='utf-8',
                newline='\n',
            )
            (root / 'data/eval-summary.json').write_text(
                json.dumps({'schema_version': 4, 'benchmarks': eval_benchmarks}, ensure_ascii=False),
                encoding='utf-8',
                newline='\n',
            )
            (root / 'data/results/alpha-sql.json').write_text('{"tracks": []}\n', encoding='utf-8', newline='\n')
            note_hashes = {}
            for item in subset:
                ident = item['id']
                for lang, ext in (('zh', ''), ('en', '.en')):
                    content = (
                        f'# {item["name"]}\n\n'
                        f'<!-- EVIDENCE:reading:START -->\nEvidence {ident} {lang}.\n<!-- EVIDENCE:reading:END -->\n'
                    )
                    (root / f'benchmarks/{ident}{ext}.md').write_text(content, encoding='utf-8', newline='\n')
                    note_hashes[(ident, lang)] = hashlib.sha256(content.encode('utf-8')).hexdigest()
            baseline = {'beta-recipe': {'zh': note_hashes[('beta-recipe', 'zh')], 'en': note_hashes[('beta-recipe', 'en')]}}
            evidence_state = {
                'schema_version': 1,
                'legacy_baseline': baseline,
                'reviews': {
                    'alpha-sql': {
                        'status': 'full-text-reviewed',
                        'note_sha256': {
                            'zh': note_hashes[('alpha-sql', 'zh')],
                            'en': note_hashes[('alpha-sql', 'en')],
                        },
                    }
                },
            }
            (root / 'data/note-evidence.json').write_text(json.dumps(evidence_state, indent=2), encoding='utf-8', newline='\n')

            render_run = subprocess.run(
                [sys.executable, str(ROOT / 'scripts/render-release-references.py'), '--root', str(root), '--sync-evidence-hashes'],
                text=True,
                capture_output=True,
                timeout=30,
            )
            self.assertEqual(render_run.returncode, 0, render_run.stdout + render_run.stderr)

            check_after = subprocess.run(
                [sys.executable, str(ROOT / 'scripts/render-release-references.py'), '--root', str(root), '--check'],
                text=True,
                capture_output=True,
                timeout=30,
            )
            self.assertEqual(check_after.returncode, 0, check_after.stdout + check_after.stderr)

            alpha_en = (root / 'benchmarks/alpha-sql.en.md').read_text(encoding='utf-8')
            beta_en = (root / 'benchmarks/beta-recipe.en.md').read_text(encoding='utf-8')
            self.assertIn(renderer.SCORES_START, alpha_en)
            self.assertIn('../assets/charts/alpha-sql-dark.svg', alpha_en)
            self.assertNotIn(renderer.SCORES_START, beta_en)
            synced = json.loads((root / 'data/note-evidence.json').read_text(encoding='utf-8'))
            self.assertEqual(synced['legacy_baseline'], baseline)
            self.assertEqual(
                synced['reviews']['alpha-sql']['note_sha256']['en'],
                hashlib.sha256(alpha_en.encode('utf-8')).hexdigest(),
            )

    def test_real_registry_scores_blocks_in_memory_pure_chinese(self):
        items = json.loads((ROOT / 'data/benchmarks.json').read_text(encoding='utf-8'))
        ctx = renderer.build_card_context(ROOT, items=items)
        eval_benchmarks = ctx.get('eval_benchmarks') or {}
        self.assertTrue(eval_benchmarks, 'Expected data/eval-summary.json benchmarks in card_ctx')
        forbidden_scale_qa_phrases = (
            'memory system',
            'evidence containment',
            'system-level evidence',
            'runtime noise construction',
            'protocol cell',
        )
        chartable = 0
        for item in items:
            ident = item['id']
            eval_bm = eval_benchmarks.get(ident)
            zh_block = renderer.render_scores_block(item, 'zh', eval_bm)
            en_block = renderer.render_scores_block(item, 'en', eval_bm)
            if eval_bm and eval_bm.get('has_chart'):
                chartable += 1
                self.assertIsNotNone(zh_block, ident)
                self.assertIsNotNone(en_block, ident)
                self.assertIn(f'../assets/charts/{ident}-dark.svg', zh_block)
                self.assertIn(f'../assets/charts/{ident}-light.svg', en_block)
                for phrase in forbidden_scale_qa_phrases:
                    self.assertNotIn(phrase, zh_block.lower(), ident)
            else:
                self.assertIsNone(zh_block, ident)
                self.assertIsNone(en_block, ident)
        self.assertGreaterEqual(chartable, 100)


class RepositoryReleaseReferenceContract(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.items=json.loads((ROOT/'data/benchmarks.json').read_text(encoding='utf-8'))
        cls.data=json.loads((ROOT/'data/release-references.json').read_text(encoding='utf-8'))
        cls.eval_benchmarks=renderer.load_eval_benchmarks(ROOT)

    def test_no_orphan_records_and_every_record_validates(self):
        self.assertEqual(self.data['schema_version'],1)
        ids={r['id'] for r in self.items}
        self.assertFalse(set(self.data['benchmarks'])-ids)
        for r in self.items:
            renderer.validate_record(r['id'],self.data['benchmarks'].get(r['id'],renderer.fallback(r)))

    def test_all_bilingual_notes_have_the_exact_shared_reference(self):
        for r in self.items:
            record=self.data['benchmarks'].get(r['id'],renderer.fallback(r))
            has_results=(ROOT/f'data/results/{r["id"]}.json').is_file()
            for lang,ext in [('zh',''),('en','.en')]:
                text=(ROOT/f'benchmarks/{r["id"]}{ext}.md').read_text(encoding='utf-8')
                self.assertEqual(text.count(renderer.START),1,r['id'])
                self.assertEqual(text.count(renderer.END),1,r['id'])
                self.assertEqual(text.count(renderer.NAV_START),1,r['id'])
                self.assertEqual(text.count(renderer.NAV_END),1,r['id'])
                self.assertIn(renderer.render_block(record,lang),text,r['id'])
                self.assertIn(renderer.render_nav(r,lang,has_results=has_results),text,r['id'])
                self.assertTrue(text.startswith(text.split('\n',1)[0]+'\n\n'+renderer.START),r['id'])
                self.assertLess(text.index(renderer.END),text.index(renderer.NAV_START),r['id'])
                for row in record['results']:
                    self.assertIn(row['score'],renderer.render_block(record,lang),r['id'])
                    self.assertIn(row['system'],renderer.render_block(record,lang),r['id'])

    def test_all_chartable_notes_embed_benchmark_scores_block(self):
        self.assertTrue(self.eval_benchmarks, 'Expected data/eval-summary.json to be populated')
        chartable = 0
        for r in self.items:
            ident = r['id']
            eval_bm = self.eval_benchmarks.get(ident)
            has_chart = bool(eval_bm and eval_bm.get('has_chart'))
            if has_chart:
                chartable += 1
            for lang, ext in (('zh', ''), ('en', '.en')):
                text = (ROOT / f'benchmarks/{ident}{ext}.md').read_text(encoding='utf-8')
                if has_chart:
                    self.assertEqual(text.count(renderer.SCORES_START), 1, ident)
                    self.assertEqual(text.count(renderer.SCORES_END), 1, ident)
                    expected = renderer.render_scores_block(r, lang, eval_bm)
                    self.assertIn(expected, text, ident)
                    self.assertLess(text.index(renderer.CARD_END), text.index(renderer.SCORES_START), ident)
                    if '<!-- EVIDENCE:reading:START -->' in text:
                        self.assertLess(text.index(renderer.SCORES_END), text.index('<!-- EVIDENCE:reading:START -->'), ident)
                else:
                    self.assertEqual(text.count(renderer.SCORES_START), 0, ident)
                    self.assertEqual(text.count(renderer.SCORES_END), 0, ident)
        self.assertGreaterEqual(chartable, 100)

    def test_full_projection_is_current(self):
        process=subprocess.run([sys.executable,str(ROOT/'scripts/render-release-references.py'),'--check'],cwd=ROOT,text=True,capture_output=True,timeout=30)
        self.assertEqual(process.returncode,0,process.stdout+process.stderr)

    def test_known_later_live_scores_cannot_replace_launch_anchors(self):
        refs=self.data['benchmarks']
        self.assertEqual(refs['locomo']['results'][0]['score'],'41.4')
        self.assertEqual(refs['ds-1000']['results'][0]['score'],'43.3%')
        self.assertEqual(refs['mle-bench']['results'][0]['score'],'16.9%')
        self.assertEqual(refs['spider']['source'],'https://arxiv.org/abs/1809.08887v1')
        self.assertEqual(refs['pm-bench']['results'][0]['score'],'79.1%')

    def test_sql_references_preserve_verified_version_and_condition_identity(self):
        refs=self.data['benchmarks']
        spider=refs['spider']['results']
        self.assertEqual([(r['system'],r['metric'],r['score']) for r in spider], [
            ('SQLNet','Database-split dev exact match','14.3%'),
            ('SQLNet','Database-split test exact match','14.7%'),
        ])
        self.assertEqual(refs['wikisql']['source'],'https://arxiv.org/abs/1709.00103v1')
        self.assertEqual([r['score'] for r in refs['wikisql']['results']],['60.3%','49.2%'])
        self.assertEqual(refs['bird']['status'],'later-version')
        self.assertEqual(refs['bird']['results'][0]['system'],'ChatGPT + CoT')
        self.assertEqual(refs['bird']['source'],'https://arxiv.org/html/2305.03111v3')
        self.assertEqual(refs['ds-1000']['results'][0]['metric'],'Insertion pass@1')

    def test_memory_references_keep_operator_identity_and_aggregation(self):
        refs=self.data['benchmarks']
        self.assertEqual(refs['compaction-cliff']['results'][0]['system'],'TypeCompact')
        self.assertEqual(refs['compaction-cliff']['status'],'diagnostic')
        self.assertEqual(refs['groupmembench']['results'][0]['system'],'Hindsight / GPT-5')
        self.assertEqual(refs['groupmembench']['results'][0]['score'],'46.01%')
        self.assertIn('micro-average',refs['groupmembench']['scope']['en'])
        result=json.loads((ROOT/'data/results/compaction-cliff.json').read_text())
        self.assertEqual(len(result['tracks']),2)
        self.assertTrue(all(len(track['entries'])==1 for track in result['tracks']))
        typed=next(e for track in result['tracks'] for e in track['entries'] if e['id']=='typecompact-round5')
        self.assertNotIn('model',typed)
        self.assertEqual(typed['score'],96)


if __name__=='__main__':
    unittest.main()
