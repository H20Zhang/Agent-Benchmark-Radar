# FineCR 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.01019v1)<br>
> **mini-swe-agent v2.4.6 + GPT-5.6 Luna — Task A Raising / Task B Resolution: 45.8% / 86.0%** (Task A 160/349（Recall 52.2%，Test validity 仅 23.3%）；Task B 300/349（MeanRSR 88.6%）)；**mini-swe-agent v2.4.6 + Qwen3-Coder-30B-A3B — Task A Raising / Task B Resolution: 25.8% / 57.3%** (Qwen3.5-9B 为 26.4% / 46.4%，三模型均暴露提评远难于改码)<br>
> <sub>表 10 与表 11，3 款模型在 349 轮审查实例（500 条人工核验评论）上的 Task A 提评通过率与 Task B 解决通过率 CorrectRate (%)。<em>仅测 3 款非顶配模型且限于 SWE-bench Python 历史仓库，双任务均依赖单一 LLM 裁判且 Task B 未运行测试套件。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](finecr.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/finecr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 基于 10 个 SWE-bench Python 仓库 240 个 PR 的 500 条人工核验可执行评论（349 轮实例、14 项工业审查准则并追溯至解决提交），首次配对评测“提出代码审查意见 vs 按意见修改代码”的双任务落差。 |
| **评测维度** | `Issue 修复与补丁` · `测试生成与验证` · `架构重构与审查` · `代码与研究仓库` · `回答质量` · `执行成功` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.01019v1) · [📊 结构化结果 JSON](../data/results/finecr.json) · [📚 引用 0](https://www.semanticscholar.org/paper/53bda151e792d1f0f944b19df716b3d2e5e779e3) |
| **相关评测** | [MergeReady-Bench](mergeready-bench.md) · [Codit-Bench](codit-bench.md) · [VeilPRBench](veilprbench.md) · [SWE Refactor Bench](swe-refactor-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/finecr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/finecr-light.svg" />
  <img alt="FineCR 主轨道成绩对比图（Task A CorrectRate (%)）" src="../assets/charts/finecr-light.svg" width="100%" />
</picture>

<sub>Task A CorrectRate (%) · 6 条已记录结果 · 3 个骨干模型 · 已记录最佳：45.8%（mini-swe-agent v2.4.6 / GPT-5.6 Luna） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/finecr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2612.01019v1 摘要、10 个 SWE-bench Python 仓库 240 个 PR 500 条经人工核验并追溯至解决提交的审查评论与 349 轮实例构建、14 项工业代码审查细粒度准则、Task A 问题级 3 次反序去偏裁判与 Task B 需求满足裁判 RRSJ、表 10–12 三款模型双任务对比及失败分类、第 7.1 节效度威胁）；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2612.01019v1`）：[arXiv HTML](https://arxiv.org/html/2612.01019v1) / [arXiv Abstract](https://arxiv.org/abs/2612.01019v1)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
FineCR（2026-12-01 发布）首次在**完全相同的 500 条真实可执行代码审查评论**上把“**作为审查者提出问题（Task A：Review Comment Generation）**”与“**作为开发者按评论改代码（Task B：Review Comment Resolution）**”打通为配对双任务基准。相比只测单侧任务或仅靠启发式匹配历史评论的前身基准（SWR-Bench、CodeFuse-CR-Bench、AACR-Bench、CodeReviewQA），以及专注安全阻断的 [VeilPRBench](veilprbench.md)，FineCR 带来三项关键测量增量：
1. **逐条人工验证 + 真实解决提交溯源**：从 SWE-bench 测试集 10 个主流 Python 仓库的 240 个真实 PR 中抽取审查轮次，剔除超过 1,000 行 Diff 的超长轮次，经 LLM 辅助初筛后再由两位作者逐条人工核验，确保 **500 条评论全部可执行（actionable）且精确锚定到开发者后续真正采纳修改的解决提交**，汇编为 349 轮审查实例。
2. **14 项工业级细粒度审查准则体系**：直接提炼自 Google Engineering Practices、Microsoft ISE Playbook 与 Swimm 清单，按 5 大维度（设计架构、正确性行为、可读性维护与规范、测试验证、风险与非功能）细分为 14 项指标，首次区分“要求补测试（Ask for appropriate tests）”与“识破现有测试并未真正验证行为（Test validity）”等高阶审查能力。
3. **语义级双向评测（避免精确字符串惩罚）**：Task A 将人工评论归并为结构化 Reviewer Issues，经 3 次顺序置换多数投票消除位置偏置；Task B 提出 RRSJ（Review-Requirement Satisfaction Judge），按评论拆出核验清单并以 3 种子投票判断候选补丁是否满足全部审查要求。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **统一智能体脚手架与非参评独立裁判**：全部 3 款评测模型（`GPT-5.6 Luna`、`Qwen3-Coder-30B-A3B`、`Qwen3.5-9B`）运行于同一版 `mini-swe-agent v2.4.6` 中，可阅读检索审查轮次头提交的完整仓库代码（Task A 最多发 10 条评论，单轮上限 1 小时 / 250 次模型调用）。裁判统一选用更强且**未参评**的 `GPT-6 Luna`（medium effort，共享冻结的 Issue 列表与需求清单），主动规避自评偏置（self-preference bias）。
- **细粒度误差归因协议**：从每个模型双任务失败样本中各随机抽检 30 例，划分 Task A 的错误关切 / 部分命中 / 空审查，以及 Task B 的不完整补丁 / 错误改动 / 空补丁 / 编造信息等根因类型。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2612.01019v1](https://arxiv.org/html/2612.01019v1)，表 10（Task A 提出审查问题 349 轮结果）、表 11（Task B 解决审查评论 349 轮结果）与表 12（失败类型抽检分布）。
- 实验条件：表10与表11（arXiv:2612.01019v1，10 个 SWE-bench Python 仓库 240 个真实 PR 的 349 轮审查实例 / 500 条人工核验可执行评论，统一 mini-swe-agent v2.4.6，单轮限 1 小时与 250 次调用，独立未参评模型 GPT-6 Luna 担任 Task A 问题级裁判与 Task B RRSJ 裁判）：3 款模型在提出审查问题（Task A CorrectRate / Recall / Precision）与解决同一批评论（Task B CorrectRate / MeanRSR）上的配对表现。

| 模型（mini-swe-agent v2.4.6） | Task A 提评通过率 (%) | Task A 召回 (%) | Task A 精确 (%) | Task B 解决通过率 (%) | Task B MeanRSR (%) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `GPT-5.6 Luna` | 45.8% | 52.2% | 30.0% | 86.0% | 88.6% |
| `Qwen3.5-9B` | 26.4% | 30.3% | 13.4% | 46.4% | 53.3% |
| `Qwen3-Coder-30B-A3B` | 25.8% | 28.6% | 17.2% | 57.3% | 64.8% |

核心实证发现：
1. **“提问题”系统性远难于“改问题”（差值高达 20–40 pp）**：三款模型在同一批评论上的双任务表现呈现剧烈不对称——`GPT-5.6 Luna` 解决率高达 **86.0%**（300/349，MeanRSR 88.6%），但独立提出全部人类审出问题的完整通过率仅 **45.8%**（160/349，召回 52.2%，精确 30.0%）；`Qwen3-Coder-30B-A3B` 为 **57.3% vs 25.8%**；`Qwen3.5-9B` 为 **46.4% vs 26.4%**（且 Task B 出现 85 例空补丁）。
2. **会催写测试，却看不出测试是假的**：在 14 项细粒度准则中，三款模型最容易提出的都是 `Ask for appropriate tests`（67.3% / 63.3% / 59.2%），但在 `Test validity（现有测试是否真正测了行为）` 上断崖式跌至 **23.3% / 20.0% / 13.3%**，成为 `GPT-5.6 Luna` 最薄弱环节——与 [TestSuiteBench](testsuitebench.md) 暴露的验证断层高度呼应。
3. **代码专精与通用可读性分化**：通用强模型 `GPT-5.6 Luna` 在表面可读/文档/命名准则上（58.3%）大幅领先语义逻辑问题（36.1%），而代码微调模型 `Qwen3-Coder-30B-A3B` 反而语义逻辑（26.1%，尤其边界条件 40.0%）强于文档规范（13.3%）。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：FineCR 精准揭示了同一套审查标准下“发现缺陷 vs 遵嘱修复”的巨大鸿沟，但 Task A 与 Task B 的自动打分均完全依赖单模型 LLM 裁判（`GPT-6 Luna`），且 Task B 检验的是需求清单语义满足度而非执行真实回归单元测试，**不能**单独证明候选修复补丁无运行时回归。
- **主要混杂因素**：(1) **参评模型覆盖过窄**——首版仅测了 3 款轻量/中杯模型（`GPT-5.6 Luna`、`Qwen3-Coder-30B-A3B`、`Qwen3.5-9B`），缺少 `Claude Opus 5.5`、`GPT-6.2`、`DeepSeek-V4.1` 等 2026 年底顶配旗舰对照；(2) **SWE-bench 历史 Python 单语言重叠**——全部 240 个 PR 均抽自 SWE-bench test split 的 10 个 Python 仓库（仅限 Diff ≤ 1,000 行），既存在历史语料暴露风险又无法外推至多语言仓库；(3) `GPT-5.6 Luna` 在 Task A 使用 `high` effort 而在 Task B 使用 `medium` effort；(4) 首版预印本尚未公开数据集与评测代码直链。
- **还没有覆盖与下一步控制**：下一步需要公开托管 349 轮标注数据与 RRSJ 评测脚本，在截断后多语言 PR 上补跑 2026 年底旗舰模型，并将 Task B 的 RRSJ 语义判定与真实仓库测试套件执行结合。
<!-- EVIDENCE:limitations:END -->
