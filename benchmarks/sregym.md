# SREGym 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-05-08（核验至 arXiv v4）` · [原始来源](https://arxiv.org/html/2605.07161v4)<br>
> **Claude Code + Claude Sonnet 4.6 — Noisy E2E (90×3): 53.7%** (Clean E2E 60.7%；含噪声诊断 62.6% / 缓解 76.3%)；**Codex + GPT-5.4 — Noisy E2E (90×3): 45.9%** (Clean E2E 53.3%；最快 TTM 397.7s)<br>
> <sub>表 3，实时 Kubernetes 集群 90 项故障 × 3 轮在含噪声（■）与无噪声（□）条件下的端到端 E2E 解决率（%）。<em>诊断阶段由同家族 Sonnet 4.6 担任 9 问裁判（人工一致 κ=0.90），且 13 题全新故障子集 E2E 仅 10.3%–28.2%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](sregym.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/sregym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-05-08` |
| **核心考察** | 基于实时 Kubernetes 集群、47 种故障原语（含 eBPF/亚稳态故障）、背景噪声注入与 MCP 接口的云原生 SRE 诊断缓解基准（90 题 × 3 轮）。 |
| **评测维度** | `终端与系统运维` · `调试与缺陷修复` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.07161v4) · [💻 代码](https://github.com/SREGym/SREGym) · [📊 结构化结果 JSON](../data/results/sregym.json) · [📚 引用 23](https://www.semanticscholar.org/paper/22e9c3d3b34aa9442cb5c639998be48c03248f09) |
| **相关评测** | [Terminal-Bench](terminal-bench.md) · [Terminal-Bench 2.1](terminal-bench-2-1.md) · [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.md) · [AscendInfraBench](ascendinfrabench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/sregym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/sregym-light.svg" />
  <img alt="SREGym 主轨道成绩对比图（Noisy E2E (%)）" src="../assets/charts/sregym-light.svg" width="100%" />
</picture>

<sub>Noisy E2E (%) · 8 条已记录结果 · 3 个骨干模型 · 已记录最佳：53.7%（Claude Code / Claude Sonnet 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/sregym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2605.07161v4 摘要、实时 Kubernetes 集群与 47 种故障原语 / eBPF 注入架构、MCP 标准化工具接口、9 项清单式诊断裁判 κ=0.90 标定、表 1–11 全部 90 题干净/噪声配对成绩、新故障退化分析、工具调用轨迹统计及局限），并核验官方 GitHub 仓库在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2605.07161v4`）：[arXiv HTML v4](https://arxiv.org/html/2605.07161v4) / [arXiv v4](https://arxiv.org/abs/2605.07161v4) / [arXiv v1](https://arxiv.org/abs/2605.07161v1)
  - 官方集群框架与任务库（`Official code`）：[GitHub SREGym/SREGym](https://github.com/SREGym/SREGym)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
SREGym 的测量对象是**真实运行中的云原生 Kubernetes 微服务集群上的端到端站点可靠性工程（SRE）故障诊断与在线缓解能力**。相比离线日志问答或单容器命令行修复前身（如 AIOpsLab、SWE-bench 或单机 [DevOps-Gym](devops-gym.md)），SREGym 把智能体通过标准 **MCP（Model Context Protocol）服务器接口**直接接入实时运行的 5 套真实微服务应用集群，并引入了三项关键真实生产挑战：(1) **全栈故障原语库**——覆盖 47 种故障原语、3,623 组可行故障-目标配对，深入 eBPF 内核/磁盘故障、Kubernetes 调度配置错误、应用级逻辑缺陷，以及并发与亚稳态（metastable）级联故障；(2) **环境背景噪声注入（Ambient Noise）**——在真实故障发生时同步注入无关告警、非致命日志波动与并发流量扰动，检验智能体是否会被“假线索”带偏；(3) **严格分离诊断与缓解的双验证器**——诊断阶段采用 9 问结构化清单式 LLM 裁判（`Sonnet-4.6` 与人工标注一致率 95%、Cohen's `κ = 0.90`），缓解阶段则采用纯程序化确定性集群健康与 SLO 探针验证。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **评测规模与分层**：90 个经过完整校验的实时故障场景，按新颖度划分为 `Ported`（34 题移植经典故障）、`Similar Failures`（43 题同类变体）与 `New Failures`（13 题全新内核/亚稳态故障）；每项配置均在无噪声（Clean □）与有噪声（Noisy ■）两种条件下各跑 **3 轮独立实验**（每配置 540 次真实集群执行）。
- **对比系统**：横评两类通用前沿代码智能体（`Claude Code + Sonnet 4.6`、`Codex + GPT-5.4`）与专用多智能体 SRE 框架 `Stratus`（分别搭配 `Sonnet 4.6` 与开源权重 `Kimi K2.5`），除成功率外还精细记录平均诊断耗时（TTD）、平均缓解耗时（TTM）、Token 消耗以及 `kubectl` 读写命令比（表 8–11）。
- **结构化结果轨道划分**：`data/results/sregym.json` 以最贴近生产真实环境的 **Noisy E2E (%)** 为主轨道，将 **Clean E2E (%)** 独立保留于辅助轨道，防止把无干扰实验室分数与含噪声生产分数混为一谈。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2605.07161v4](https://arxiv.org/html/2605.07161v4)，表 3（主结果）、表 4（按故障新颖度分解）与表 1（诊断裁判人工一致率）。
- 实验条件：表3（arXiv:2605.07161v4，实时 Kubernetes 集群 90 项 SRE 故障 × 3 轮独立运行 = 270 次轨迹，含并发/亚稳态故障与背景噪声注入 ■ vs 无噪声基线 □）：4 组前沿智能体×模型配置在有噪声（Noisy）与无噪声（Clean）条件下的根因诊断率（Diag. %）、缓解恢复率（Mitig. %）与端到端解决率（E2E %）。

| 智能体 + 模型（噪声条件） | 诊断 Diag. (%) | 缓解 Mitig. (%) | 端到端 E2E (%) | TTD (s) | TTM (s) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `Claude Code + Claude Sonnet 4.6 (Noisy)` | 62.6% | 76.3% | 53.7% | 314.0 | 736.5 |
| `Codex + GPT-5.4 (Noisy)` | 59.3% | 61.9% | 45.9% | 218.1 | 397.7 |
| `Stratus + Claude Sonnet 4.6 (Noisy)` | 51.5% | 61.1% | 39.6% | 170.5 | 885.0 |
| `Stratus + Kimi K2.5 (Noisy)` | 38.1% | 41.9% | 26.7% | 656.4 | 1283.2 |
| `Claude Code + Claude Sonnet 4.6 (Clean)` | 72.6% | 75.6% | 60.7% | 292.5 | 702.0 |
| `Stratus + Claude Sonnet 4.6 (Clean)` | 61.5% | 78.5% | 54.8% | 114.0 | 771.1 |
| `Codex + GPT-5.4 (Clean)` | 70.0% | 63.7% | 53.3% | 176.4 | 376.0 |
| `Stratus + Kimi K2.5 (Clean)` | 40.4% | 40.4% | 27.4% | 674.5 | 1348.8 |

核心实证发现：
1. **通用代码智能体反超专用 SRE 框架，但距饱和尚远**：在真实噪声条件下，`Claude Code + Claude Sonnet 4.6` 取得最高 **53.7%** 端到端解决率（62.6% 诊断、76.3% 缓解），领先 `Codex + GPT-5.4`（**45.9%**，但 TTM 最快仅 397.7s）与专用框架 `Stratus + Sonnet 4.6`（**39.6%**）及 `Stratus + Kimi K2.5`（**26.7%**）。在无噪声条件下，`Claude Code + Sonnet 4.6` 达到 **60.7%**。
2. **背景噪声重创脆弱工作流**：注入真实生产背景噪声后，所有系统均显著退化——专用框架 `Stratus + Sonnet 4.6` E2E 暴跌 **-15.2 pp**（54.8%→39.6%），`Codex + GPT-5.4` 跌 -7.4 pp，`Claude Code + Sonnet 4.6` 跌 -7.0 pp，证明硬编码阶段流水线在噪声下容易提前固化错误假设。
3. **全新复杂故障出现断崖式崩塌（表 4）**：在 13 题 `New Failures`（无噪声）上，所有系统的 E2E 骤降至 **10.3%–28.2%**（`Stratus + Sonnet 4.6` 仅 17.9%、`Codex` 仅 15.4%、`Claude Code` 28.2%），远低于移植故障（57.8%–63.7%），说明现有智能体严重依赖熟悉故障模式而非第一性原理排查。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：SREGym 分数衡量的是受控五应用 Kubernetes 测试集群上的故障排查与在线止血能力，**不能**保证智能体在真实多云生产环境中安全执行破坏性回滚而不触发次生雪崩（表 10 显示智能体频繁使用 `delete`/`patch`/`rollout` 等高危写操作）。
- **主要混杂因素**：(1) **自族诊断裁判风险**——诊断阶段默认由 `Claude Sonnet 4.6` 充当 9 问清单裁判（虽然与人类 κ=0.90 最高，高于 GPT-5.4 的 κ=0.70 和 K2.5 的 κ=0.76），而榜首系统正是 `Claude Code + Sonnet 4.6`，存在轻微同家族偏好；(2) 正文仅评测了 4 组系统（3 款骨干模型），尚未覆盖 GPT-5.6/GPT-6、Opus 5、Gemini 3.8 或 DeepSeek-V4；(3) `New Failures` 子集仅含 13 题，置信区间较宽（例如噪声反而使 Claude Code 在这 13 题上反常升至 48.7%）。
- **还没有覆盖与下一步控制**：下一步需要引入独立跨家族匿名裁判消除同族偏差、将 `New Failures` 扩充至 50+ 题并加入“零次生破坏/安全护栏”扣分指标，同时补测 2026 下半年旗舰模型（可与 [DevOps-Gym](devops-gym.md) 及 [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.md) 联合对照）。
<!-- EVIDENCE:limitations:END -->
