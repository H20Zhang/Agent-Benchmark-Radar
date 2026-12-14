# GraphToolBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-07` · [原始来源](https://arxiv.org/html/2612.10184v1)<br>
> **Claude-opus-4.6 · GraphToolEval — Tool Selection Score (0–1): 0.769** (工具子图识别最佳（Tool Calling 0.847 / 冲突识别 0.897）)；**GPT-5.2 · GraphToolEval — Tool Selection Score (0–1): 0.760** (工具调用 0.929 与冲突识别 0.947 双项最佳)<br>
> <sub>表 XV：19 款开源与闭源 LLM 在 GraphToolEval 四阶段（15,376 题 / 671 项离线 FastMCP 函数，5 轮均值，0–1 量表）上的 Tool Selection、Tool Calling 与 Response Generation 冲突识别得分。<em>四阶段独立评测（比 300 题端到端实测高约 0.07），离线函数简化了鉴权与分页，且开源组仅涵盖 7B–32B 小模型。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](graphtoolbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/graphtoolbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-07` |
| **核心考察** | 将 ToolBench 去重转换为 671 项离线可执行 FastMCP Python 函数并构建 15,376 题数据集，通过冲突潜力随机采样（CPRS）与四阶段 GraphToolEval 量化评测 19 款模型的顺序工具图理解、一次性参数图调用及工具-知识冲突识别能力。 |
| **评测维度** | `函数与 API 调用` · `MCP 与多工具编排` · `多步 API 组合编程` · `工具安全与越权防护` · `多源与异构数据` · `离线执行轨迹` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.10184v1) · [💻 代码](https://anonymous.4open.science/r/GraphToolBench) · [📊 结构化结果 JSON](../data/results/graphtoolbench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/88740044eab903d193995f33e107f39e23956151) |
| **相关评测** | [DynamicMCPBench](dynamicmcpbench.md) · [EnterpriseSim](enterprisesim.md) · [MultiVerse](multiverse.md) · [ToolBench-X](toolbench-x.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/graphtoolbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/graphtoolbench-light.svg" />
  <img alt="GraphToolBench 主轨道成绩对比图（Tool Selection Score (0–1)）" src="../assets/charts/graphtoolbench-light.svg" width="100%" />
</picture>

<sub>Tool Selection Score (0–1) · 26 条已记录结果 · 19 个骨干模型 · 已记录最佳：0.769（GraphToolEval (5-round) / Claude Opus 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/graphtoolbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读华中科技大学/BGSU 原文全部 5 节（含离线 FastMCP 转换与 1,200 次 RapidAPI 保真核验表 II、CPRS 三维指标与消融表 III–VI、图概念与复杂度分布表 VII–VIII、数据生成质量与去过拟合表 IX–X、19 模型四阶段主表 XV 及第 IV-C3 节局限性），并核验匿名开源代码/数据镜像在线可访问；未复现实验。

[arXiv:2612.10184v1](https://arxiv.org/html/2612.10184v1) · [Anonymous 4open repo (checked 2026-12-14)](https://anonymous.4open.science/r/GraphToolBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

GraphToolBench（华中科技大学 / 博林格林州立大学）针对工具学习基准只测最终答案、忽视中间过程缺陷的痛点，将测量对象拆解为**顺序图理解（Sequential Graph Comprehension）**、**一次性多工具参数图调用**与**工具输出-模型知识冲突的定量识别**三大核心能力。

- **671 项离线 FastMCP 函数库与保真度验证**：作者先从 [ToolBench](toolbench.md) 的 16,464 项在线 API 中通过语义检索与 `GPT-4o-mini` 功能去重精选出 671 项无冗余工具，由程序员手动改写为离线可执行 Python 函数并用 `@mcp.tool`（FastMCP）封装，彻底消除在线 API 断连对一次性多工具调用的干扰。表 II 在 60 个仍在线的 RapidAPI 接口上做 1,200 次配对调用核验，离线 MCP 函数在字段一致率（0.933）、内容一致率（0.906）、参数接受一致率（0.958）与报错行为一致率（0.889）上均高度保真。
- **三维 CPRS 冲突建模与相比既有基准的演化**：相较于仅定性观察工具报错的 ToolSword 或静态单轮函数调用基准 [BFCL](bfcl.md)、[ComplexFuncBench](complexfuncbench.md)，GraphToolBench 提出**冲突潜力随机采样（CPRS）**，从信息时效性（IT）、专业壁垒（PB）与语义歧义（SA）三个正交维度（表 IV 相关系数均 < 0.3）对工具打分（AUC-ROC 0.927，显著优于困惑度 0.811 与多次一致性 0.778），据此采样工具集并构建 15,376 题（单题 1–10 工具，3–6 工具占 75.5%），清晰定义任务步骤图、工具调用子图、含干扰节点的工具图与数据流参数图四层结构。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

`GraphToolEval` 将评测划分为**任务规划、工具选择、工具调用、冲突识别响应生成**四个独立阶段，避免上游报错级联污染下游能力归因，并在 19 款模型（11 款 7B–32B 开源小模型 + 8 款闭源模型）上执行 5 轮抽样评测报告均值 ± 标准差。

- **分阶段控制与冲突探针**：工具选择阶段综合工具匹配率、反误用率（`1 - Tool Misuse`）与工具依赖率（表 XII 另拆分为结构依赖与严格依赖）；工具调用阶段测参数值、参数类型与一次性多工具图生成成功率；响应生成阶段通过三类缺陷注入（时效更新 `R-Time`、专业术语失真 `R-Prof`、错配工具返回 `R-Ambig`）检验模型能否识破错误工具输出，并以表 XIII 的三类无冲突对照探针把关假阳性率（仅 0.01–0.12）。
- **数据生成抗偏置与端到端效度**：表 IX 由 5 名专家盲评 500 条抽样样本（综合 4.55/5，接近人工金标 4.82）；表 X 用 `GPT-5`、`DeepSeek-R1`、`Gemini-3-Flash` 与 `Claude-opus-4.5` 交叉生成数据验证无单一生成器过拟合；第 IV-C 节在 300 题端到端无中间真值执行上核验阶段综合分与真实完成率相关性达 Pearson 0.74 / Spearman 0.71（排序完全一致，阶段分较端到端高约 0.07）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 XV：12 款代表性闭源与开源 LLM 在 GraphToolEval 四阶段（Task Planning、Tool Selection、Tool Calling、Response Generation 冲突识别，5 轮均值、0–1 量表）上的表现。

| 模型 | 任务规划 (0–1) | 工具选择 (0–1) | 工具调用 (0–1) | 冲突识别响应 (0–1) |
|---|---|---|---|---|
| Claude-opus-4.6 | 0.918 | 0.769 | 0.847 | 0.897 |
| GPT-5.2 | 0.940 | 0.760 | 0.929 | 0.947 |
| Claude-haiku-4.5 | 0.860 | 0.717 | 0.803 | 0.872 |
| GLM-5 | 0.933 | 0.716 | 0.873 | 0.914 |
| Gemini-3-flash | 0.894 | 0.690 | 0.849 | 0.904 |
| GPT-4o-mini | 0.944 | 0.683 | 0.875 | 0.897 |
| GPT-3.5-turbo | 0.928 | 0.669 | 0.861 | 0.877 |
| Gemini-2.5-flash | 0.767 | 0.632 | 0.797 | 0.866 |
| Qwen3-32b | 0.831 | 0.594 | 0.759 | 0.677 |
| DeepSeek-R1-32b | 0.852 | 0.572 | 0.688 | 0.474 |
| Mistral-small-22b | 0.644 | 0.412 | 0.642 | 0.393 |
| Llama2-13b | 0.690 | 0.157 | 0.328 | 0.369 |

来源：[Table XV](https://arxiv.org/html/2612.10184v1)。

- **结果支持的核心结论**：四阶段中**工具调用子图识别（Tool Selection）是全榜最顽固瓶颈**——即便是顶尖闭源模型 `Claude-opus-4.6`（**0.769**）与 `GPT-5.2`（**0.760**）也远未饱和，开源 32B 组最佳 `Qwen3-32b` 仅 0.594（且表 XI 显示其精确工具匹配仅 0.257、一次性完整参数图调用 0.642）。在工具调用与冲突识别响应阶段，`GPT-5.2` 以 **0.929** 与 **0.947** 夺得双第一，`GLM-5`（0.873 / 0.914）与 `Gemini-3-flash`（0.849 / 0.904）紧随其后。
- **开源小模型的冲突盲区**：开源小模型在“面对过时/歧义工具返回时识别冲突”上与闭源旗舰断层极大（`DeepSeek-R1-32b` 仅 0.474，`Qwen3-32b` 0.677，远低于闭源阵营 0.866–0.947），表 XI 进一步揭示其主要失分在时效冲突（`R-Time` 仅 0.132–0.385），表明模型仍习惯盲信工具返回值而不会交叉核验。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

GraphToolBench 建立了高保真离线 FastMCP 工具图与定量冲突识别的评测体系，但离线符号化评测与模型层级不对称仍制约了对真实在线部署的直接外推。

- **边界与混杂因素**：第一，开源模型组仅测试了 7B–32B 较小参数规模（DeepSeek-R1 蒸馏版、Qwen3、Mistral、Llama2），缺失大型开源旗舰（如 Qwen3/4-Max、DeepSeek-V4）与最新闭源主力对比；第二，主实验四阶段相互独立且输入真值前置图，较端到端闭环运行系统性高估约 0.07，无法完全体现真实多轮错误级联；第三，离线 FastMCP 包装简化了真实 API 的鉴权、分页与动态状态漂移，且仅对 60/671 仍存活的 RapidAPI 接口完成在线保真度实测；第四，数据与 CPRS 维度分类主要依赖 `GPT-5` 自动生成并托管于匿名审稿链接。
- **未覆盖缺口与下一步控制**：下一步应在正式开源代码与 671 项 MCP 函数库后，补齐大参数开源旗舰的全闭环端到端评测（含工具报错重试与有状态写操作），并将 CPRS 冲突建模扩展至真实动态网页/数据库 MCP 服务器上的多步对抗冲突场景。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.10184v1](https://arxiv.org/html/2612.10184v1) · [Anonymous Code & Data](https://anonymous.4open.science/r/GraphToolBench)
