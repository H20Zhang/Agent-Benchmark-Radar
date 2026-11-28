# Contributing to Agent Benchmark Radar · 贡献指南

[English](#english) · [中文](#中文)

---

<a id="english"></a>
## English

Thank you for helping keep **Agent Benchmark Radar** accurate, evidence-first, and genuinely useful for researchers building and evaluating **Agent Memory**, **RAG / Agentic Retrieval**, and **Data Agents**.

Every benchmark in this registry is documented as a **measurement instrument** — what it makes observable, under what protocol, with what confounders, and what it still fails to measure.

### 1. Inclusion Criteria

Before nominating or opening a PR, please check our [Curation Policy](CURATION.md) and [Schema](SCHEMA.md):

- **Include:** Works whose benchmark, evaluation suite, environment, dataset, diagnostic, challenge, or evaluator target is itself a **reusable research contribution** that other systems can run against.
- **Exclude:** Papers that merely propose a new agent/retrieval/memory method and report experiments on existing benchmarks, or marketing claims without a verifiable primary source.
- **Primary sources only:** Every record must link to verified first-party sources (paper, official repository, official dataset, or official leaderboard).
- **Evidence-first discipline:**
  - Never fabricate dates, day-level precision, scores, citations, or coverage claims.
  - Keep English (`README.md`, `benchmarks/<id>.en.md`, `data/benchmarks.json`) and Chinese (`README.zh-CN.md`, `benchmarks/<id>.md`, `data/locales/zh/benchmarks.json`) in **exact semantic parity**.
  - Do not compare headline scores across unmatched models, tool interfaces, context budgets, judges, or retries.

Every new benchmark must answer the five review questions from [CURATION.md](CURATION.md):
1. What new capability, environment, or protocol becomes measurable?
2. Compared to which nearest existing benchmark?
3. What does a headline score causally support (system-level vs component-level)?
4. What is the strongest confounder?
5. What open coverage gap remains unmeasured?

### 2. How to Nominate or Add a Benchmark

#### Option A — Open a GitHub Issue (fastest)
Use the **[Nominate a Benchmark](.github/ISSUE_TEMPLATE/nominate-benchmark.yml)** issue form and include the primary paper/repo URL, domain area (`agent-memory`, `rag`, or `data-agent`), what new evaluation object it introduces, and its strongest confounder / coverage gap.

#### Option B — Submit a Pull Request using `scripts/intake.py`
Use the zero-dependency intake CLI to generate a schema-compliant `native_v2` registry stub, Chinese locale stub, and paired bilingual reading-note templates:

```bash
# Preview an arXiv benchmark (dry-run by default)
python scripts/intake.py --arxiv 2611.14765 --area data-agent --id my-bench

# Write stubs and bilingual templates to the repository
python scripts/intake.py --arxiv 2611.14765 --area data-agent --id my-bench \
  --code https://github.com/org/repo --data https://huggingface.co/datasets/org/data --write

# Non-arXiv benchmark
python scripts/intake.py --url https://example.org/benchmark --title "MyBench" \
  --released 2026-11-10 --area rag --id my-bench --write
```

Then complete the submission:
1. Read the primary paper / official protocol and replace every `[TODO]` / `[待填写]` field in `data/benchmarks.json`, `data/locales/zh/benchmarks.json`, `benchmarks/<id>.md`, and `benchmarks/<id>.en.md`.
2. Follow [docs/NOTE_EVIDENCE_CONTRACT.md](docs/NOTE_EVIDENCE_CONTRACT.md) to keep `EVIDENCE:<id>:START/END` blocks self-contained and add the source-coverage record + SHA-256 note hashes in `data/note-evidence.json`.
3. Regenerate derived views and exports:
   ```bash
   node scripts/render-readme.mjs
   python scripts/export_artifacts.py
   ```

### 3. Contributing Structured Results or Corrections

We strongly welcome corrections and scope-bounded empirical updates:

- **Fix a date, citation, link, or score condition:** Open the **[Correct a Record](.github/ISSUE_TEMPLATE/correct-record.yml)** issue form or submit a PR citing the primary HTTPS source.
- **Backfill verified arXiv v1 dates:** Legacy records marked `†` retain `legacy_recorded_at` for provenance. You can audit and backfill verified arXiv v1 submission dates cleanly with:
  ```bash
  # Dry-run audit table (default)
  python scripts/verify_arxiv_dates.py --limit 20

  # Apply verified v1 dates while preserving legacy_recorded_at
  python scripts/verify_arxiv_dates.py --limit 20 --apply
  ```
- **Contribute structured results:** Add or update `data/results/<id>.json` with explicit model/method, split, metric/unit, experimental conditions, primary source URL, result date, and verification date (`SCHEMA.md` scope-bounded result contract). Never substitute a later leaderboard or single baseline for a release-time reference.

### 4. Local Validation Commands

Run the full validation gate before opening a pull request (all files must use LF `\n` line endings):

```bash
node scripts/render-readme.mjs --check
python scripts/export_artifacts.py --check
python -m unittest discover -s tests -v
python scripts/validate_reading.py
python scripts/validate_detail_pages.py
python scripts/audit_detail_pages.py
git diff --check
```

Passing structural validators ensures format and parity consistency; it does not replace reading the primary source.

---

<a id="中文"></a>
## 中文

感谢你参与维护 **Agent Benchmark Radar**，帮助社区在 **Agent Memory（智能体记忆）**、**RAG / Agentic Retrieval（检索增强与搜索智能体）** 与 **Data Agents（数据智能体）** 三个方向保持克制、可核验、证据优先的基准记录。

本仓库将每个基准视为一件**测量仪器**——明确记录它让什么能力变得可观测、评测协议是什么、存在哪些混淆变量，以及它仍未覆盖什么缺口。

### 1. 收录标准

提交提名或 Pull Request 前，请先阅读 [收录政策 (CURATION.md)](CURATION.md) 与 [数据结构规范 (SCHEMA.md)](SCHEMA.md)：

- **收录：** 本身构成**可复用研究对象**的基准、评测套件、交互环境、数据集、诊断协议、挑战赛或评分器目标，其他系统可以在其上运行并核验。
- **不收录：** 仅提出新方法并在已有基准上汇报实验结果的论文，或缺少可核验一手来源的宣传材料。
- **仅限一手来源：** 每条记录必须关联可核验的一手链接（原始论文、官方代码库、官方数据集或官方榜单）。
- **证据优先原则：**
  - 严禁编造日期、日级精度、分数、引用数或阅读覆盖状态。
  - 保持英文（`README.md`、`benchmarks/<id>.en.md`、`data/benchmarks.json`）与中文（`README.zh-CN.md`、`benchmarks/<id>.md`、`data/locales/zh/benchmarks.json`）**严格语义对等**。
  - 当模型版本、工具接口、上下文预算、评分器或重试次数未对齐时，不直接横向比较头部分数。

每条新收录的基准都应回答 [CURATION.md](CURATION.md) 中的五个核心审查问题：
1. 它让什么新能力、环境或协议变得可测量？
2. 相对于哪个最近的前作发生了实质变化？
3. 分数在因果上能支持什么判断（系统级结论还是组件级结论）？
4. 最强的混淆变量是什么？
5. 仍然存在什么未测量的覆盖缺口？

### 2. 如何提名或新增基准

#### 方式 A — 提交 GitHub Issue（最快捷）
使用 **[Nominate a Benchmark](.github/ISSUE_TEMPLATE/nominate-benchmark.yml)** 模板填写一手论文/代码链接、所属领域（`agent-memory`、`rag` 或 `data-agent`）、新增的测量维度，以及最强混淆变量与覆盖缺口。

#### 方式 B — 使用 `scripts/intake.py` 提交 Pull Request
仓库提供零外部依赖的脚手架脚本，可一键生成符合 `native_v2` 规范的注册表条目、中文摘要模板以及配对的双语笔记模板：

```bash
# 预览 arXiv 基准脚手架（默认 --dry-run，不改动文件）
python scripts/intake.py --arxiv 2611.14765 --area data-agent --id my-bench

# 写入注册表与双语笔记模板
python scripts/intake.py --arxiv 2611.14765 --area data-agent --id my-bench \
  --code https://github.com/org/repo --data https://huggingface.co/datasets/org/data --write

# 非 arXiv 基准
python scripts/intake.py --url https://example.org/benchmark --title "MyBench" \
  --released 2026-11-10 --area rag --id my-bench --write
```

随后按以下步骤完善内容：
1. 实际阅读一手论文或官方协议，将 `data/benchmarks.json`、`data/locales/zh/benchmarks.json`、`benchmarks/<id>.md` 与 `benchmarks/<id>.en.md` 中的所有 `[TODO]` / `[待填写]` 替换为经核验的事实内容。
2. 遵循 [docs/NOTE_EVIDENCE_CONTRACT.md](docs/NOTE_EVIDENCE_CONTRACT.md)，保持 `EVIDENCE:<id>:START/END` 证据块自洽完整，并在 `data/note-evidence.json` 中登记来源覆盖记录与双语笔记 SHA-256 哈希。
3. 重新生成所有派生视图与导出文件：
   ```bash
   node scripts/render-readme.mjs
   python scripts/export_artifacts.py
   ```

### 3. 贡献结构化结果或纠错

我们非常欢迎社区纠错与限定条件下的实验结果补充：

- **修正日期、引用、失效链接或分数条件：** 使用 **[Correct a Record](.github/ISSUE_TEMPLATE/correct-record.yml)** Issue 模板，或附带一手 HTTPS 来源提交 PR。
- **核验回填 arXiv v1 发布日期：** 带有 `†` 标记的历史记录保留 `legacy_recorded_at` 作为溯源依据。可使用审计工具安全核验并回填 arXiv v1 提交日期：
  ```bash
  # 默认演练模式，输出对比审计表
  python scripts/verify_arxiv_dates.py --limit 20

  # 应用已核验的 v1 日期（保留 legacy_recorded_at，不覆盖已核验记录）
  python scripts/verify_arxiv_dates.py --limit 20 --apply
  ```
- **补充结构化结果：** 在 `data/results/<id>.json` 中记录附带模型/方法、数据划分、指标单位、实验条件、一手来源链接、结果日期与核验日期的结果条目（详见 `SCHEMA.md`）。不得用后续榜单或单条基线替代原始发布参考结果。

### 4. 本地校验命令

提交 Pull Request 前，请运行完整校验流程（并确保所有文件使用 LF `\n` 换行符）：

```bash
node scripts/render-readme.mjs --check
python scripts/export_artifacts.py --check
python -m unittest discover -s tests -v
python scripts/validate_reading.py
python scripts/validate_detail_pages.py
python scripts/audit_detail_pages.py
git diff --check
```

通过自动化校验仅表示结构与双语一致性满足契约，不代表替代了对一手论文与官方协议的实质审阅。
