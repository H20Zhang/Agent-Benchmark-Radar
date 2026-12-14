# NL2Repo-Pro 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-25（v2：2026-12-01）` · [原始来源](https://arxiv.org/html/2611.38050v2)<br>
> **Claude Code + Claude Opus 5.5 — FAR / Test pass (150 libraries): 61.7% / 87.2%** (仅 7/150 全特性通过，2026 新仓 FAR 56.8%，中位 192.1M 输入 / 2.8M 输出 Token)；**Codex CLI + GPT-6.1 Sol — FAR / Test pass (150 libraries): 47.1% / 81.8%** (0/150 全特性通过，2026 新仓 FAR 49.5%（DeepSeek-V4.1-Flash 37.7%，Grok 4.7 22.5%）)<br>
> <sub>表 3 与表 5，4 套 2026 年末旗舰系统在 150 项多语言生产级库（10 小时无网、xhigh）上的特性验收率 FAR (%)、测试通过率 (%) 与 2026 新仓 FAR (%)。<em>Claude Code（20 并发子智能体）与 Codex CLI（3 并发）存在脚手架差异，且 59 个 ≤2020 旧仓呈现较高行重合度。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](nl2repo-pro.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/nl2repo-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-11-25` |
| **核心考察** | TokenWave AI 推出的 150 项生产级多语言开源库（中位 7.4 万行源码、含 44 个 2026 新仓）从零构建基准，以依赖分层特性规格与逐特性验收率 FAR 评测 10 小时离线长程交付，揭示 87.2% 测试通过下仅 61.7% FAR 与 7/600 完整交付。 |
| **评测维度** | `代码生成与算法` · `仓库级工程与特性` · `多语言代码工程` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `轨迹质量` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.38050v2) · [💻 代码](https://github.com/TokenWave-AI/NL2Repo-Pro) · [📦 数据](https://huggingface.co/datasets/Tokenwave-AI/NL2Repo-Pro) · [🏆 榜单](https://tokenwave-ai.github.io/NL2Repo-Pro/) · [📊 结构化结果 JSON](../data/results/nl2repo-pro.json) · [📚 引用 0](https://www.semanticscholar.org/paper/ade07d552f362d1754661e18a4ea85312059fd73) |
| **相关评测** | [Spec2Repo](spec2repo.md) · [E2E-SWE](e2e-swe.md) · [GoodCodeBench](goodcodebench.md) · [Search-Engine Bench](search-engine-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/nl2repo-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/nl2repo-pro-light.svg" />
  <img alt="NL2Repo-Pro 主轨道成绩对比图（FAR (%)）" src="../assets/charts/nl2repo-pro-light.svg" width="100%" />
</picture>

<sub>FAR (%) · 20 条已记录结果 · 8 个骨干模型 · 已记录最佳：61.7%（Claude Code / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/nl2repo-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2611.38050v2 摘要、跨 5 语言与 14 项目类型中位 7.4 万行源码的 150 项生产级库从零构建任务、按依赖分层特性规格与逐特性验收率 FAR 评测、表 2 任务规模、表 3 四大 2026 年末旗舰系统 600 次 10 小时离线运行主结果、表 4 行为与 Token 开销、表 5 按仓库创建年份含 44 个 2026 新仓防污染审计及附录 8–12 构建评审门禁与特征归因审计），并核验官方 GitHub、HuggingFace 数据集与实时榜单页在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2611.38050v2`）：[arXiv HTML](https://arxiv.org/html/2611.38050v2) / [arXiv Abstract](https://arxiv.org/abs/2611.38050v2)
  - 官方代码与评测框架（`Official code`）：[GitHub TokenWave-AI/NL2Repo-Pro](https://github.com/TokenWave-AI/NL2Repo-Pro)
  - 官方数据集（`Official dataset`）：[HuggingFace Tokenwave-AI/NL2Repo-Pro](https://huggingface.co/datasets/Tokenwave-AI/NL2Repo-Pro)
  - 官方榜单页（`Official leaderboard`）：[NL2Repo-Pro Leaderboard](https://tokenwave-ai.github.io/NL2Repo-Pro/)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
NL2Repo-Pro（TokenWave AI，2026-11-25 首发、2026-12-01 更新 v2）把“从自然语言需求从零构建整个软件仓库”的评测推向了**真实生产库量级（中位 7.4 万行源码）**，并彻底改造了评分粒度。此前从零建仓基准（[Commit0](commit0.md)、[E2E-SWE](e2e-swe.md)、NL2Repo-Bench）多停留在数千行规模，且面临“全库二值判定全军覆没、纯测试通过率又被高测试密度的简单模块大幅注水”的两难。NL2Repo-Pro 确立了三项前沿标准：
1. **生产级多语言 150 库与分层特性文档体系**：覆盖 Python（70）、Go（20，中位 131K 行）、Rust（20，105K 行）、Java（20，39K 行）与 JavaScript（20，30K 行）共 14 类项目；每项任务以中位 **180K Token** 的规格文档群（总览 `instruction.md` + 9 个依赖层 × 51 份独立特性文档，含 1,042 条功能需求与 490 条验收标准及强约束接口存根）交付智能体，由智能体自主规划开发顺序。
2. **逐特性验收率（Feature Acceptance Rate，FAR）**：隐藏原仓库测试套件（中位 750 项原生行为测试）通过执行轨迹与调用分析映射到所直接调用的特性（平均每测试归属 2.32 特性，172,448 条测试审计一致率 92.2%）；**一项特性唯有其关联的全部原生测试悉数通过才算验收**，FAR 即验收特性占比，精准戳破“87% 测试通过却只有六成特性可用”的交付假象。
3. **跨年份防污染量化审计**：包含 **44 个创建于 2026 年的新仓库**，并同步审计格式化后代码行重合度、5-gram 重合度、隐藏测试名泄露与思维链“回忆原仓”声明。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **10 小时超长离线预算与子智能体编排**：4 套 2026 年末旗舰系统（`Claude Code 2.1.311 + Claude Opus 5.5` [1M 上下文]、`Codex CLI 0.164.0 + GPT-6.1 Sol` [1.05M]、`Claude Code + DeepSeek-V4.1-Flash` [1M]、`Claude Code + Grok 4.7` [490K]）均以 `xhigh` 推理努力在 4 CPU / 32 GB 内存、10 小时无网容器下独立完成 150 库从零构建（总计 600 次运行），独立容器在 6.5 小时上限内用原库隐藏测试评分。所有任务显式鼓励派生子智能体协同。
- **跨年份记忆对照组（表 5）**：按原仓库创建年份（≤2020、2021–2023、2024–2025、2026）分层比较 FAR 与代码重合度，并用特征级配对对照检验 `Opus 5.5` 在旧仓上的高重合是否直接驱动其领先优势。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2611.38050v2](https://arxiv.org/html/2611.38050v2)，表 3（四大系统 150 库主结果与五语言分布）、表 4（子智能体与工具行为统计）及表 5（按仓库创建年份防污染分层）。
- 实验条件：表3与表5（arXiv:2611.38050v2，150 项多语言生产级库从零构建任务：Python 70 / Go 20 / Rust 20 / Java 20 / JS 20，中位 74K 行代码、51 特性、9 依赖层、750 项隐藏原生测试；单任务 4 核 CPU / 32 GB 内存、10 小时无网预算、xhigh 推理努力、鼓励子智能体协同）：4 套前沿系统的主指标特性验收率 FAR (%)、测试通过率 (%)、全部特性通过数 (/150)、44 个 2026 新仓 FAR (%) 及中位累计输入/输出 Token。

| 智能体 + 模型 | FAR (%) | 测试通过率 (%) | 全特性通过 (/150) | 2026 新仓 FAR (%) | 中位输入 Token | 中位输出 Token |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Claude Code + Claude Opus 5.5` | 61.7% | 87.2% | 7/150 | 56.8% | 192.1M | 2.8M |
| `Codex CLI + GPT-6.1 Sol` | 47.1% | 81.8% | 0/150 | 49.5% | 65.1M | 308K |
| `Claude Code + DeepSeek-V4.1-Flash` | 37.7% | 73.5% | 0/150 | 43.6% | 518.7M | 2.1M |
| `Claude Code + Grok 4.7` | 22.5% | 51.4% | 0/150 | 28.5% | 85.1M | 634K |

核心实证发现：
1. **生产级库“大部分能跑，极少完整交付”（仅 7/600 全特性通过）**：`Claude Code + Claude Opus 5.5` 以 **61.7% FAR**（95% CI [57.5, 65.9]）大幅领先 `Codex CLI + GPT-6.1 Sol`（**47.1%**，+14.6 pp）、`DeepSeek-V4.1-Flash`（**37.7%**）与 `Grok 4.7`（**22.5%**），排名在全部 5 种语言与 13/14 项目类型上完全一致；然而全部 600 次运行中仅 **7 次**实现全特性验收（全部来自 `Opus 5.5`，其余三系统全为 **0/150**）。
2. **测试通过率系统性虚高 25.5–35.8 pp，FAR 区分度远强于测试通过率**：`Opus 5.5` 测试通过率高达 **87.2%** 但 FAR 仅 **61.7%**；在 `Opus 5.5` 与 `GPT-6.1 Sol` 均达到 ≥95% 测试通过率的 32 个高分库上，两者测试通过率仅差 **1.7 pp**，而 FAR 拉开整整 **16.2 pp**。
3. **2026 新仓验证排名不靠死记硬背，但旧仓确有显著记忆溢出**：在 **44 个 2026 新建仓库**上，零系统写出 ≥1% 隐藏测试名，排名依然保持 `Opus 5.5` **56.8%** > `GPT-6.1 Sol` **49.5%** > `DeepSeek-V4.1-Flash` **43.6%** > `Grok 4.7` **28.5%**；但 `Opus 5.5` 在 ≤2020 旧仓上的格式化行重合度飙至 **50.4%**（vs 2026 仓 15.1%）且 20 个旧仓写出了隐藏测试名，证实老仓对全量分数有明显回忆抬升。
4. **编排架构差异悬殊**：`Claude Opus 5.5` 像工程总监一样平均派生 **25 个子智能体**、93% 运行维护共享计划文件、运行 **130 次测试命令**、写出 **50.4K 行源码**；而 `GPT-6.1 Sol` 仅派生 3 个子智能体、100% 由主智能体亲自写码且仅跑 8 次测试、写出 13.7K 行代码，却以 1/3 的累计输入 Token（65.1M vs 192.1M）取得第二。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：NL2Repo-Pro 精确刻画了超长程从零构建大型库的“部分可用度（FAR）”，但因每测试平均归属 2.32 个特性且跨系统脚手架不统一，**不能**把 `Opus 5.5` 与 `GPT-6.1 Sol` 之间 14.6 pp 的差距单纯归因为基座模型权重（`Claude Code` 允许 20 并发子智能体，而 `Codex CLI` 限 3 并发）。
- **主要混杂因素**：(1) **旧仓库预训练记忆与新旧混合**——150 题中仅 44 题创建于 2026 年，59 题源自 ≤2020 年知名开源库（如 `sqlglot`），`Opus 5.5` 在旧仓与新仓间 FAR 相差近 10 pp（66.3% vs 56.8%）；(2) **脚手架并发与上下文不对称**——`GPT-6.1 Sol` 跑 Codex CLI（并发上限 3 子智能体），其余三款跑 Claude Code（并发上限 20）；(3) **仅测 4 套系统且单次运行**（150 题 × 10 小时成本极高，尚未覆盖 `GPT-6.2`、`Gemini 4`、`GLM-5.3`、`Kimi K3.1`）；(4) 16 题保留了少量构建/宏脚手架初始文件，109 题在评分时由验证器注入辅助/配置文件。
- **还没有覆盖与下一步控制**：下一步应把 **44 个 2026 新仓切分**独立作为防污染主榜单持续扩容，在统一并发子智能体配额下横向重测 `GPT-6.2` 与 `Claude Opus 5.5`，并补充增量需求变更（多轮演化）与内存/并发安全门禁。
<!-- EVIDENCE:limitations:END -->
