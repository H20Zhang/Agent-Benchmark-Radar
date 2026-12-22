from pathlib import Path
import json, unittest
from datetime import date
ROOT=Path(__file__).resolve().parents[1]
class FreshnessLanguageContract(unittest.TestCase):
    def test_readme_counts_follow_registry(self):
        n=len(json.loads((ROOT/'data/benchmarks.json').read_text(encoding='utf-8')))
        self.assertIn(f'## 基准目录 ({n})',(ROOT/'README.zh-CN.md').read_text(encoding='utf-8'))
        self.assertIn(f'## Benchmarks ({n})',(ROOT/'README.md').read_text(encoding='utf-8'))
    def test_frontier_separates_factual_watchlist_from_interpretation(self):
        pub=(ROOT/'scripts/lib/publication.mjs').read_text(encoding='utf-8')
        rel=(ROOT/'scripts/lib/release-time.mjs').read_text(encoding='utf-8')
        guide_en=(ROOT/'docs/reading-guide.en.md').read_text(encoding='utf-8')
        guide_zh=(ROOT/'docs/reading-guide.md').read_text(encoding='utf-8')
        self.assertIn('publicationWindow',pub)
        self.assertIn('inReleaseWindow',rel)
        self.assertIn('Editorial observations',guide_en)
        self.assertIn('#release-timeline',guide_en)
        self.assertIn('编辑观察',guide_zh)
        self.assertIn('#release-timeline',guide_zh)
    def test_scale_qa_chinese_avoids_unnecessary_english_prose(self):
        t=(ROOT/'benchmarks/scale-qa.md').read_text(encoding='utf-8')
        for phrase in ['memory system','evidence containment','system-level evidence','runtime noise construction','protocol cell']:
            self.assertNotIn(phrase,t)
    def test_freshness_scan_is_current_and_separate(self):
        f=json.loads((ROOT/'data/freshness.json').read_text(encoding='utf-8'))
        scan=f['discovery_scan_at']
        self.assertEqual(scan,date.fromisoformat(scan).isoformat())
        for filename in ('README.md','README.zh-CN.md'):
            self.assertIn('Discovery%20Scan-' + scan.replace('-', '--'),(ROOT/filename).read_text(encoding='utf-8'))
        self.assertIn('separate',f['note'])
if __name__=='__main__': unittest.main()
