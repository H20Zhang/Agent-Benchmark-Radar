# Long-Horizon-Terminal-Bench (LHTB) 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-07-09（含 2026-12-05 官方榜单核验）` · [原始来源](https://zli12321.github.io/LHTB/)<br>
> **Terminus-2 + Grok 4.5 — Pass@1 at R≥0.95 (46 tasks): 28.3%** (13/46 题，平均奖励 R=0.505，$11.19/题（篇内与全榜双第一）)；**Terminus-2 + Claude Fable 5 (Lehigh) — Pass@1 at R≥0.95 (46 tasks): 26.1%** (12/46 题，平均奖励 R=0.487，$73.11/题（Lehigh 大学核验追加）)<br>
> <sub>46 项 90 分钟 Harbor 长程终端任务（统一 Terminus-2 脚手架）严格通过率 Pass@1（R≥0.95，%）与平均子任务奖励 R（0–1）。<em>79% 的未解决运行触及 90 分钟墙钟超时（慢速推理模型受 API 速度混杂），且 4 款 Anthropic 模型由 Lehigh 大学而非原腾讯团队运行。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](long-horizon-terminal-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/long-horizon-terminal-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-07-09` |
| **核心考察** | 跨 9 领域 46 项 90 分钟长程容器终端任务基准（均 239 轮、9.8M tokens），以确定性密集子任务奖励 R∈[0,1] 评测长程自主耐力（Pass@1 最高 28.3%）。 |
| **评测维度** | `仓库级工程与特性` · `终端与系统运维` · `调试与缺陷修复` · `代码与研究仓库` · `执行成功` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2607.08964v3) · [🌐 项目](https://zli12321.github.io/LHTB/) · [📊 结构化结果 JSON](../data/results/long-horizon-terminal-bench.json) · [📚 引用 54](https://www.semanticscholar.org/paper/e00f9866d6bd7a031e0ee992462a1bd0d581b5e8) |
| **相关评测** | [Terminal-Bench](terminal-bench.md) · [AscendInfraBench](ascendinfrabench.md) · [SWE-Lancer](swe-lancer.md) · [MedSWE-Bench](medswe-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/long-horizon-terminal-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/long-horizon-terminal-bench-light.svg" />
  <img alt="Long-Horizon-Terminal-Bench 主轨道成绩对比图（Pass@1 at R≥0.95 (%)）" src="../assets/charts/long-horizon-terminal-bench-light.svg" width="100%" />
</picture>

<sub>Pass@1 at R≥0.95 (%) · 74 条已记录结果 · 28 个骨干模型 · 已记录最佳：28.3%（Terminus-2 / Grok 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/long-horizon-terminal-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2607.08964v3 摘要、9 大领域 46 项长程容器终端任务设计、确定性子任务密集奖励 R∈[0,1] 与 pass@1（R≥0.95）协议、表 1 17 款模型 Token/轮次/耗时/成本分布、超时归因与部分得分分析及局限），并直接解析官方实时榜单脚本 script.js（v53）获取全部 22 条验证提交（17 篇内腾讯评测模型 + 4 款 Lehigh 大学核验 Anthropic 模型 + 2026-07-22 追加的 Kimi K3）；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2607.08964v3`）：[arXiv HTML v3](https://arxiv.org/html/2607.08964v3) / [arXiv v3](https://arxiv.org/abs/2607.08964v3) / [arXiv v1](https://arxiv.org/abs/2607.08964v1)
  - 官方项目与实时榜单（`Official leaderboard`）：[zli12321.github.io/LHTB](https://zli12321.github.io/LHTB/)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
Long-Horizon-Terminal-Bench（LHTB）正面接棒正在快速饱和的 [Terminal-Bench 2.1](terminal-bench-2-1.md)，将终端工程智能体的评测重心推向**长达 90 分钟、数百轮交互、近千万 Token 级别的长程自主规划与持续执行耐力**。相比前身短时终端任务，LHTB 精选 46 项横跨 9 大领域（软件与逆向工程、科学计算与仿真、气候能源、多模态图像、ML 研究复现、系统安全、交互式游戏、专业工作流与逻辑约束）的高复杂度容器化 Harbor 任务，单任务平均需要 **239 个交互轮次、9.79M tokens、88.9 分钟运行时间与 $10.79 API 费用**。

在评分方法上，LHTB 针对长程任务“二元成败掩盖大量有效进展”的痛点，为每道题设计了**纯确定性、无 LLM 裁判的密集子任务奖励函数 `R ∈ [0, 1]`**，并定义严格通过阈值 `R ≥ 0.95`（报告 `Pass@1`）。实证统计显示，**79% 的未解决轨迹是 90 分钟超时耗尽，且 62.8% 的轨迹获得了二元评测完全看不见的部分子任务进展**，使密集奖励成为区分模型长程稳定性的高分辨率标尺。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **统一脚手架与预算控制**：全部 46 题在容器化 Harbor 环境下设置统一 **90 分钟硬超时**，共享同一 `Terminus-2` 终端智能体脚手架（仅 `GPT-5.3 Codex` 使用原生 `Codex` 脚手架），消除花哨脚手架带来的模型混淆。
- **双源官方榜单透明治理**：arXiv v3 正文记录了腾讯团队评测的 17 款模型；官方主页 `script.js` 额外收录了由 Lehigh 大学在相同 `Terminus-2` + 90 分钟预算下独立核验的 4 款 Anthropic 模型（`Claude Fable 5`、`Claude Opus 4.8`、`Claude Sonnet 5`、`Claude Sonnet 4.6`），以及 2026-07-22 追加的 `Kimi K3`。
- **结构化结果轨道划分**：`data/results/long-horizon-terminal-bench.json` 主轨道收录全部 22 条官方已验证提交的严格通过率 `Pass@1 (R ≥ 0.95, %)`，辅助轨道收录配对的 `Mean Normalized Reward R (0–1)`，保留二元交付与密集进度双视角。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2607.08964v3](https://arxiv.org/html/2607.08964v3)（第 3.1 节与表 1）及官方实时榜单 [zli12321.github.io/LHTB](https://zli12321.github.io/LHTB/)（`script.js?v=53`，2026-12-05 核验）。
- 实验条件：arXiv:2607.08964v3 第 3.1 节 / 表 1 及官方榜单 script.js（46 项 90 分钟长程 Harbor 终端任务，统一 Terminus-2 脚手架，GPT-5.3 Codex 使用 Codex 脚手架；含 Lehigh 大学核验的 4 款 Anthropic 模型及 2026-07-22 Kimi K3）：主要模型的严格通过率 Pass@1（R≥0.95，%）、已解决题数（/46）、平均归一化子任务奖励 R（0–1）及单题均价（USD）。

| 模型（提交来源） | Pass@1 (R≥0.95, %) | 解决题数 (/46) | 平均奖励 R (0–1) | 均价 ($/task) |
| --- | ---: | ---: | ---: | ---: |
| `Grok 4.5` | 28.3% | 13 | 0.505 | $11.19 |
| `Claude Fable 5 (Lehigh verified)` | 26.1% | 12 | 0.487 | $73.11 |
| `Claude Opus 4.8 (Lehigh verified)` | 19.6% | 9 | 0.492 | $39.11 |
| `Claude Sonnet 5 (Lehigh verified)` | 17.4% | 8 | 0.497 | $60.37 |
| `GPT-5.6-sol` | 15.2% | 7 | 0.451 | $21.14 |
| `GPT-5.5` | 15.2% | 7 | 0.445 | $21.46 |
| `Kimi K3 (post-paper)` | 13.0% | 6 | 0.378 | N/A |
| `Claude Sonnet 4.6 (Lehigh verified)` | 8.7% | 4 | 0.373 | $38.00 |
| `MiniMax M3` | 6.5% | 3 | 0.385 | $6.13 |
| `Kimi K2.7 Code` | 6.5% | 3 | 0.367 | $8.31 |
| `DeepSeek V4 Pro` | 6.5% | 3 | 0.307 | $6.32 |
| `Qwen3.7 Max` | 4.3% | 2 | 0.296 | $7.78 |
| `Gemini 3.1 Pro` | 4.3% | 2 | 0.279 | $7.61 |
| `GLM 5.1` | 4.3% | 2 | 0.267 | $5.13 |

核心实证发现：
1. **极深前沿空间，顶尖模型完整解决率不足 30%**：在 arXiv v3 的 17 款模型及完整 22 款官方验证榜单中，`Grok 4.5` 以 **28.3%**（13/46，平均奖励 **0.505**，$11.19/题）双项登顶；Lehigh 核验的 `Claude Fable 5` 达 **26.1%**（12/46，R=0.487，但成本高达 $73.11/题），`Claude Opus 4.8` 为 **19.6%**（R=0.492），`Claude Sonnet 5` 为 **17.4%**（R=0.497）；`GPT-5.6-sol` 与 `GPT-5.5` 并列 **15.2%**（7/46），追加入榜的 `Kimi K3` 达 **13.0%**（6/46）。
2. **平均进度与最终交付率出现排序倒挂**：`Claude Sonnet 5` 的平均密集奖励高达 **0.497**（全榜第 2），高于 `Fable 5`（0.487），但最终跨过 `R ≥ 0.95` 交付门槛的题数反而更少（8 题 vs 12 题），说明“能做完前半段”与“能闭环收尾”是两种不同能力。
3. **长程任务成本与轮次分化剧烈**：`Grok 4.5` 单题 $11.19 即拿下 13 题，而 `Claude Fable 5` 花费 $73.11/题（高出 6.5 倍）；`Hy3` 单题消耗 25.33M tokens 与 435 轮次却仅解出 1 题（2.2%）。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：LHTB 精准衡量在**单机容器 + 通用 Terminus-2 轻量终端脚手架 + 90 分钟硬墙钟**下的长程执行与耐力，**不能**反映模型在各自原生重型脚手架（Claude Code / Codex / Cursor）或更宽松时间预算下的绝对潜力。
- **主要混杂因素**：(1) **90 分钟硬超时截断**——79% 的失败属于超时，且推理速度较慢或高频调用长思考的模型（如 Anthropic 系列与 `Hy3`）在固定墙钟下处于天然劣势；(2) **跨机构核验与脚手架微差异**——4 款 Anthropic 模型由 Lehigh 大学而非腾讯团队运行（费用口径亦略异），且 `GPT-5.3 Codex` 单独使用了 Codex 脚手架；(3) 46 题总样本量下，1 题等于 2.17 pp 跳动；(4) 未包含 2026 年秋季发布的 `GPT-6 Astra`、`Claude Opus 5/5.5` 等最新旗舰。
- **还没有覆盖与下一步控制**：下一步应放宽至多小时/token 等预算对比（剥离 API 延迟混杂）、补测 GPT-6 与 Opus 5 系列，并扩展任务量至 100+ 题以收窄置信区间（可与 [Terminal-Bench 2.1](terminal-bench-2-1.md) 和 [SWE Refactor Bench](swe-refactor-bench.md) 联合对读）。
<!-- EVIDENCE:limitations:END -->
