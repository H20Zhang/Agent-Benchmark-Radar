## Summary · 变更摘要

<!-- Describe what this PR adds or corrects, with primary HTTPS source URL(s). / 请简述本次新增或修正的内容，并附上可核验的一手 HTTPS 来源链接。 -->

- **Benchmark ID(s) / 基准 ID:**
- **Primary Source(s) / 一手来源:**

## Change Type · 变更类型

- [ ] New benchmark addition / 新增基准收录
- [ ] Record correction (date, citation, link, metadata) / 记录纠错（日期、引用、链接、元数据）
- [ ] Bilingual note or evidence improvement / 双语解读笔记与证据完善
- [ ] Structured result snapshot (`data/results/*.json`) / 结构化结果快照
- [ ] Tooling, exports, or documentation / 工具脚本、导出产物或文档

## Verification Checklist · 校验清单

### Schema & Scientific Rigor · 规范与严谨性
- [ ] Verified inclusion criteria in `CURATION.md` (reusable evaluation object, not method-only paper) / 已核对 `CURATION.md` 收录标准（可复用评测对象，而非纯方法论文）
- [ ] Complies with `SCHEMA.md` (typed dates preserved, no fabricated dates/scores/citations) / 符合 `SCHEMA.md`（保留日期证据类型，不编造日期、分数或引用数）
- [ ] Primary sources actually inspected; confounders and coverage gaps documented honestly / 已实际核查一手来源，如实记录混淆变量与覆盖缺口

### Bilingual Parity · 双语语义对等
- [ ] Updated both English and Chinese surfaces (`data/benchmarks.json` + `data/locales/zh/benchmarks.json`, paired `benchmarks/<id>.md` & `benchmarks/<id>.en.md`) / 已同步更新中英文内容并保持语义对等
- [ ] Updated `data/note-evidence.json` coverage record and note hashes when adding or editing benchmark notes / 新增或修改解读笔记时已同步更新 `data/note-evidence.json` 覆盖记录与哈希

### Deterministic Projections & Local Checks · 确定性渲染与本地校验
- [ ] `node scripts/render-readme.mjs --check` passes
- [ ] `python scripts/export_artifacts.py --check` passes
- [ ] `python -m unittest discover -s tests -v` passes
- [ ] `python scripts/validate_reading.py` passes
- [ ] `python scripts/validate_detail_pages.py` passes
- [ ] `git diff --check` passes (LF line endings, no trailing whitespace errors)
