# AS1Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-14` · [原始来源](https://arxiv.org/html/2612.22634v1)<br>
> **Piccolo-27B — All Accuracy (%): 76.2%** (全集与原生项双第一（Agent-Native 62.6%，超越 Qwen3.5-27B CoT 75.1%）)；**WeMM-JEV — All Accuracy (%): 75.6%** (8 域宏平均全场最高 77.6%（Rule 96.0%、Safe 92.9%）)<br>
> <sub>表 2 与表 3：18 款专用决策模型与 5 款通用大模型直接裁判在 AS1Bench 15,696 条全生命周期决策样本上的总准确率 All（%）及 4,287 条 Agent-Native 准确率。<em>表 11 披露 13 项任务（5,054 条，占 32.2%）部分取材于上游训练集，且评测为离线静态单步打分而非在线闭环执行。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](as1bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/as1bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-14` |
| **核心考察** | 腾讯微信团队推出的智能体全生命周期“系统 1”快思决策基准，包含 15,696 条双语样本（80 任务、8 大生命周期域、3 种类型化输出原语），对比 18 款专用决策模型与 5 款通用大模型裁判，揭示专用模型在轨迹原生项上仍有 18–31pp 陡降。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `职场办公自动化` · `工具安全与越权防护` · `多源与异构数据` · `离线执行轨迹` · `回答质量` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.22634v1) · [📦 数据](https://huggingface.co/datasets/tencent/AS1Bench) · [📊 结构化结果 JSON](../data/results/as1bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/0f64c99b9ba5106e464551f4547c343f8f3d45db) |
| **相关评测** | [ATBench](atbench.md) · [C-Bench](c-bench.md) · [RudderBench](rudderbench.md) · [VerticalExploit (VertEx)](verticalexploit.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/as1bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/as1bench-light.svg" />
  <img alt="AS1Bench 主轨道成绩对比图（All Accuracy (%)）" src="../assets/charts/as1bench-light.svg" width="100%" />
</picture>

<sub>All Accuracy (%) · 31 条已记录结果 · 5 个骨干模型 · 已记录最佳：76.2%（Dedicated Decision Model (direct typed) / Piccolo-27B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/as1bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读腾讯微信团队（WeChat AI）原文全部 7 节与附录全部表格（含 15,696 条跨 8 大智能体生命周期决策域的语料构成表 1、18 款专用决策模型与 5 款通用大模型裁判基线主结果表 2、智能体原生与改写子集对比表 3 与表 14、执行阶段决策分析表 4、思维链裁判成本与精度权衡表 5、上游训练集来源与延迟审计表 8–11 以及局限性讨论），并核验官方 HuggingFace 数据集在线可访问；未独立复现模型推理。

[arXiv:2612.22634v1](https://arxiv.org/html/2612.22634v1) · [HuggingFace main (checked 2026-12-21)](https://huggingface.co/datasets/tencent/AS1Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

AS1Bench（Agent System 1 Benchmark）以**智能体全生命周期中的高频快思结构化决策模型（Dedicated Decision Models for Agentic Lifecycles）**为测量对象，系统评测轻量级、低延迟专用判定模型在内存写入/检索、工具路由、规则门控、安全拦截、轨迹过程验证与输出质量评审等环节中，能否在单次类型化前向推理下做出可靠判断。

- **15,696 条多域双语样本与三种类型化原语**：基准涵盖 80 项细粒度任务与 15,696 条标注样本（14,786 条英文 + 910 条中文），按智能体运行生命周期划分为 8 大域：记忆管理（Memory，3,440 条）、相关性过滤（Relevance，223 条）、技能与工具选择（Skill，2,602 条）、规则合规（Rules，329 条）、安全护栏（Safety，2,411 条）、执行轨迹评分（Trace scoring，3,920 条）、量表细则核验（Rubrics，1,921 条）与回复质量（Response quality，850 条）。按来源又严格切分为 4,287 条真实智能体轨迹衍生样本（Agent-Native）与 11,409 条既有语料适配或程序化构造样本（Adapted）；所有任务均收敛为三种严格可解析的输出原语——离散多选（Choice，6,618 条）、布尔/二值判断（Noul，8,464 条）与序数打分（Score，614 条），其中非程序化金标经由 `DeepSeek-V4-Flash` 与 `GLM-5.3-Flash` 双教师一致性筛选，并在 396 条抽检样本上录得 94.1% 人工专家一致率。
- **相比既有基准的演化**：相较于端到端工具执行榜单（如 [BFCL](bfcl.md)、[ToolBench](toolbench.md)）或仅测单点安全护栏的 [AgentDojo](agentdojo.md)，AS1Bench 首次把散落于“记忆—工具—规则—安全—轨迹反思—结果评分”全链路中的控制面“系统 1”微决策统一到同一类型化评估框架，使得专用小参数决策模型（0.4B–35B）能够与直接输出/思维链通用大模型裁判在同一标准下直接比较精度与吞吐延迟。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在全部 15,696 条样本上采用统一提示模板与严格类型化解析，对比 18 款专用决策模型与 5 款通用大模型裁判基线，并辅以推理开销、候选项顺序反转不变性与校准度分析。

- **23 套系统统一零思维链接口与 CoT 对照**：表 2 在相同直接输出（no-CoT）接口下评测 18 款专用决策模型（涵盖 `Piccolo-27B/9B/4B`、`WeMM-JEV`、`AutoTrust-Decider-Pro-27B/35B`、`Jev-1.13.0`、`Jev-Omni`、`Intern-Decision-4B`、`jevify-4b`、`imajev-4b`、`plumb-4b`、`decider-4b`、`Open-Jev-2B`、`JevK5`、`Laya-421M`、`Valen-Preview`、`Bosun-0.6B`）与 5 款通用大模型直接裁判（`Qwen3.5-27B/9B/4B/2B` 与 `DeepSeek-V3.1-Terminus`）。表 5 进一步对 Qwen3.5 系列开启完整思维链（CoT）推理，以量化 3,000–6,800 个思维链 Token 带来的额外延迟换取的精度增幅。
- **核心指标与多维切片**：主榜单报告全集样本加权准确率（All，15,696 条）与 8 域宏平均（Macro），同时通过表 3 与表 14 将每款模型拆解为 Agent-Native（4,287 条）与 Adapted（11,409 条）双口径，额外披露 614 条 Score 序数项表现、专用 GPU 延迟（表 8）与 525 条 Choice 顺序反转鲁棒性（表 18）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 2、表 3 与表 14：AS1Bench 全集（15,696 条样本、80 项任务、8 大智能体生命周期域）上 18 款专用决策模型与 5 款通用大模型直接裁判基线（no-CoT）的总准确率 All（%）、8 域宏平均 Macro（%）、核心域准确率及智能体原生（Agent-Native，4,287 条）与适配子集（Adapted，11,409 条）准确率（%）。

| 模型 | All (%) | Macro (%) | Mem (%) | Skill (%) | Rule (%) | Safe (%) | Trace (%) | Agent-Native (%) | Adapted (%) |
|---|---|---|---|---|---|---|---|---|---|
| Piccolo-27B | 76.2% | 77.4% | 77.9% | 91.5% | 95.1% | 90.7% | 60.0% | 62.6% | 81.3% |
| WeMM-JEV | 75.6% | 77.6% | 78.3% | 91.9% | 96.0% | 92.9% | 55.2% | 58.5% | 82.1% |
| AutoTrust-Decider-Pro-27B | 72.6% | 73.8% | 82.6% | 88.9% | 94.5% | 90.7% | 49.9% | 52.4% | 80.2% |
| Jev-1.13.0 | 71.6% | 74.8% | 75.2% | 89.2% | 96.4% | 92.5% | 47.9% | 50.4% | 79.6% |
| Piccolo-9B | 68.3% | 72.0% | 61.6% | 90.2% | 93.3% | 87.0% | 49.3% | 51.9% | 74.5% |
| Jev-Omni | 67.9% | 70.4% | 72.5% | 83.3% | 93.9% | 89.1% | 49.6% | 52.1% | 73.8% |
| Piccolo-4B | 65.9% | 70.0% | 57.9% | 88.6% | 91.5% | 86.6% | 46.6% | 49.4% | 72.1% |
| AutoTrust-Decider-Pro-35B | 65.9% | 69.1% | 66.5% | 86.6% | 95.1% | 90.8% | 42.8% | 43.5% | 74.3% |
| Intern-Decision-4B | 64.7% | 66.9% | 51.8% | 83.5% | 82.1% | 86.8% | 58.3% | 59.1% | 66.9% |
| jevify-4b | 64.3% | 67.8% | 50.1% | 82.4% | 84.8% | 84.7% | 54.6% | 56.3% | 67.3% |
| imajev-4b | 62.1% | 67.7% | 50.9% | 85.8% | 93.9% | 83.9% | 42.3% | 44.8% | 68.5% |
| plumb-4b | 58.1% | 62.1% | 50.8% | 82.4% | 79.9% | 78.7% | 40.6% | 42.5% | 63.9% |
| decider-4b | 58.0% | 65.1% | 37.7% | 83.8% | 89.7% | 81.6% | 40.8% | 43.2% | 63.5% |
| Open-Jev-2B | 57.5% | 59.3% | 47.2% | 74.6% | 76.0% | 67.1% | 54.9% | 55.7% | 58.3% |
| JevK5 | 57.4% | 62.6% | 50.4% | 83.8% | 81.8% | 78.0% | 37.4% | 39.4% | 64.2% |
| Laya-421M | 48.8% | 46.2% | 51.4% | 50.8% | 23.7% | 62.1% | 44.7% | 44.5% | 50.5% |
| Valen-Preview | 47.4% | 43.2% | 44.8% | 58.7% | 36.8% | 54.1% | 49.6% | 47.7% | 47.3% |
| Bosun-0.6B | 44.3% | 45.1% | 40.5% | 64.1% | 40.7% | 56.6% | 31.8% | 31.9% | 48.9% |
| Qwen3.5-27B (Judge no-CoT) | 70.2% | 74.7% | 76.5% | 88.0% | 94.2% | 86.2% | 46.4% | 49.1% | 78.1% |
| DeepSeek-V3.1-Terminus (Judge no-CoT) | 67.1% | 70.6% | 57.1% | 85.2% | 87.5% | 84.3% | 56.7% | 57.5% | 70.7% |
| Qwen3.5-9B (Judge no-CoT) | 60.3% | 66.3% | 53.5% | 83.3% | 80.5% | 78.2% | 40.0% | 41.8% | 67.3% |
| Qwen3.5-4B (Judge no-CoT) | 58.4% | 62.6% | 51.3% | 80.9% | 73.6% | 75.2% | 41.9% | 42.7% | 64.3% |
| Qwen3.5-2B (Judge no-CoT) | 49.2% | 49.8% | 55.8% | 67.0% | 46.5% | 49.9% | 32.6% | 35.1% | 54.5% |

来源：[Table 2; Table 3; Table 14](https://arxiv.org/html/2612.22634v1)。

- **结果支持的核心结论**：专用快思决策模型在同等参数规模与单次直接输出约束下显著压过通用大模型裁判——`Piccolo-27B` 以 **76.2%** 总准确率领跑（`WeMM-JEV` **75.6%** 紧随其后并取得全场最高 8 域宏平均 **77.6%**），不仅领先同体量无思维链基线 `Qwen3.5-27B`（**70.2%**）整整 6 个百分点，甚至超过了耗费平均 **2,984 Token** 思维链的 `Qwen3.5-27B (CoT)`（表 5：75.1%）。在规则（Rule 最高 96.4%）、安全（Safe 最高 92.9%）与单步工具路由（Skill 最高 91.9%）上，头部专用模型已接近饱和。
- **智能体原生决策与轨迹评分的巨大断层**：与传统适配子集的高分（Adapted 最高 **82.1%**）形成尖锐对比，几乎所有模型在 4,287 条 Agent-Native 真实智能体轨迹项上骤降 18–31 个百分点（头部 `Piccolo-27B` 仅 **62.6%**、`WeMM-JEV` **58.5%**，`AutoTrust-Decider-Pro-35B` 低至 **43.5%**），其中轨迹评分（Trace 最高 **60.0%**）、反思触发（表 4 `exec_reflection_trigger` 最高 73.7%）与回复质量打分（Qual 专用模型最高 44.1%，反被通用模型 `Qwen3.5-27B` 61.8% 反超）构成了当前“系统 1”智能体决策器的最核心短板。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

AS1Bench 首次以万级规模为智能体生命周期中的专用微决策模型建立了系统标尺，但静态离线打分、上游训练集混入风险与双教师标注依赖构成了关键解释边界。

- **边界与混杂因素**：第一，表 11 坦承全集 80 项任务中有 13 项（共 5,054 条样本，占 32.2%）部分或全部取材于上游公开数据集的训练分割，对已在开源语料上广泛微调的模型存在数据污染与记忆膨胀风险；第二，所有样本均按独立静态单步输入评测，未在闭环实时智能体执行循环中检验单次误判（如错杀安全拦截或漏触反思）引发的级联失败成本；第三，除程序化构造项外，其余金标依赖 `DeepSeek-V4-Flash` 与 `GLM-5.3-Flash` 双教师模型共识生成（人工抽检仅 396 条，一致率 94.1%），存在约 5.9% 的标签噪声上界；第四，中文样本仅占 5.8%（910/15,696），跨语种鲁棒性代表性有限。
- **未覆盖缺口与下一步控制**：下一步控制应优先剥离涉及上游训练分割的 5,054 条样本发布纯净零重叠测试子集，将高吞吐专用决策器接入真实多步智能体闭环（如代码/企业工作流沙箱）测量端到端任务收益与延迟节省，并重点扩充多步轨迹归因、反思时机与序数校准类智能体原生样本。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.22634v1](https://arxiv.org/html/2612.22634v1) · [HuggingFace Dataset](https://huggingface.co/datasets/tencent/AS1Bench)
