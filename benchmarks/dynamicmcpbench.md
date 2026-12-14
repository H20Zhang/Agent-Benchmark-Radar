# DynamicMCPBench：基于真实轨迹蒸馏与路径无关效应检查点的动态 MCP 智能体评测框架

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-07-10` · [原始来源](https://arxiv.org/html/2607.20531v1)<br>
> **qwen3.7-max (API) — Tier-1 Effect pass^3: 51.2%** (API 组与全榜最高（p@1 58.9%）)；**qwen3.6-35b (local) — Tier-1 Effect pass^3: 48.5%** (本地开放权重组最高（p@1 55.5%）)<br>
> <sub>表2与表4（750 题 15 类均衡切片、121 台 MCP 服务器、确定性世界回放、Tier-1 路径无关效应评分）上的 24 模型 pass^3（%）与单次 p@1（%）。<em>31% 的任务无任何模型通过，5+ 工具长链平均 pass^3 骤降至 13%；Tier-1 确定性评分偏保守（判通过精确率 95%）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dynamicmcpbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dynamicmcpbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-07-10` |
| **核心考察** | 将实时 MCP 服务器上的成功探索轨迹正向蒸馏为路径无关的效应检查点、禁区地雷与偏序约束（121 台服务器、1,845 项语料与 15 类 750 题均衡切片），在确定性世界回放下以 pass^3 评测 24 个 API 与本地模型。 |
| **评测维度** | `函数与 API 调用` · `MCP 与多工具编排` · `多步 API 组合编程` · `工具安全与越权防护` · `网页与实时搜索` · `数据库与表格` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2607.20531v1) · [📦 数据](https://huggingface.co/datasets/TokenWasteGroup/DynamicMCPBench) · [📊 结构化结果 JSON](../data/results/dynamicmcpbench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/7416308123460043a107d884e89964b9211b2d31) |
| **相关评测** | [GraphToolBench](graphtoolbench.md) · [EnterpriseSim](enterprisesim.md) · [EnterpriseOps-Gym](enterpriseops-gym.md) · [MCP-Atlas](mcp-atlas.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dynamicmcpbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dynamicmcpbench-light.svg" />
  <img alt="DynamicMCPBench 主轨道成绩对比图（Tier-1 Effect pass^3 (%)）" src="../assets/charts/dynamicmcpbench-light.svg" width="100%" />
</picture>

<sub>Tier-1 Effect pass^3 (%) · 48 条已记录结果 · 23 个骨干模型 · 已记录最佳：51.2%（Direct Flat-Pool Loop (API) / Qwen3.7-Max） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dynamicmcpbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文正向轨迹蒸馏机制、Tier-1 确定性效应评分与 Tier-2 效应等价裁判、人工审计（750 条结果、AC1=0.76）、表 1–8（含 24 模型 pass^3 与 p@1 全榜、同家族偏置、干扰项消融与在线衰减实验）及局限性章节，并核验 Hugging Face 数据集页面可访问；未复现运行。

[arXiv:2607.20531v1](https://arxiv.org/html/2607.20531v1) · [Official Hugging Face dataset](https://huggingface.co/datasets/TokenWasteGroup/DynamicMCPBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

DynamicMCPBench 针对实时 MCP 评测的两大结构性脆弱点——依赖实时数据的最终文本答案极易过时、以及从提示词无法唯一反推的固定工具清单会误杀等价路径——提出以“执行轨迹”而非答案或工具列表作为基准原语。

- **正向探索与路径无关效应蒸馏**：框架先从 121 台实时 MCP 服务器（88% 实时只读、12% 沙箱化写操作，29% 跨服务器）的工具面生成人格多样化用户目标，驱动探索代理在线真实求解并录得 2,051 条成功轨迹；随后由不同模型家族的蒸馏器（`T=0`）正向提炼出 1,845 项任务规格（链深 1–77，均值 5.2）。每项规格包含隐去工具名的自然语言提示、两类**效应检查点**（工具效应等价集合——语料中 16% 允许 2–12 个可互换工具——与工具返回值检查点）、不得触发的破坏性**禁区地雷**（minefields）以及仅约束真实因果依赖的偏序关系。
- **确定性世界回放与实时漂移核验**：为兼顾实时性与公平可复现，每项任务在评测时确定性回放录制世界，并设刷新步骤重跑实时服务器检测漂移——表 7 抽检 126 次实时调用证实仅 36% 仍原样复现（33% 数据漂移、32% 接口失效），直接印证了为何传统答案匹配会失效。相比固定快照的 MCP-Atlas 与静态版本突变基准 MCPEvol-Bench，DynamicMCPBench 既是可直接在私有 MCP 集群重跑的流水线，也是无 LLM 裁判主榜的 15 类难度分层参照系。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主榜全部采用无 LLM 裁判的 **Tier-1 确定性效应评分**与 **pass^3** 可靠性标准（每题独立跑 3 次，仅当 3 次全部复现所有必需效应、满足偏序且零触雷才算通过；可选 Tier-2 裁判仅用于补充等价工具分析，不参与主榜且从不阅读最终文本回答）。

- **750 题 15 类均衡切片与 24 模型同台评测**：主实验抽取 15 类任务各 50 题共 750 题（涵盖中性基线、语义近义词、跨服务器替代/互补、顺序恢复、破坏性同名陷阱与欠规范请求），以原始未改写的 MCP 描述和扁平工具池（必需工具 + 8 个固定干扰项，其中一半为跨服务器同名工具）评测 8 个 API 模型与 16 个单卡 H100 本地模型（表 2、表 4），单次尝试消耗 3.4k–25.7k 输入 token（需 >=32K 上下文）。
- **人工效度与偏差检验**：人工复核最强本地模型全部 750 条结果，确认 99% 题目有效（Gwet AC1=0.99）、自动评分一致性 AC1=0.76、判通过精确率高达 95%，且证实参考文本答案仅 79% 完全正确（按答案判分会误杀约五分之一题目）；同时多家族生成总体无系统性自偏置（+0.5 pp，表 5），跨服务器同名归属错误率仅 0.2%（表 6）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2与表4：750 题 15 类均衡切片（121 台 MCP 服务器、确定性回放、Tier-1 效应评分）上排名领先的 12 个模型（含全部 8 个 API 模型与前 4 个本地模型）的 pass^3（%）、95% 置信区间、单次通过率 p@1（%）与平均工具调用数。

| 系统 / 模型 | pass^3（%） | 95% CI | 单次 p@1（%） | 均值调用数 |
|---|---|---|---|---|
| qwen3.7-max (API) | 51.2 | [47.6, 54.8] | 58.9 | 4.2 |
| glm-5.1 (API) | 50.3 | [46.7, 53.8] | 58.0 | 4.4 |
| qwen3.6-35b (local) | 48.5 | [45.0, 52.1] | 55.5 | 5.0 |
| deepseek-v4-pro (API) | 46.4 | [42.9, 50.0] | 57.8 | 4.8 |
| gemma4-31b (local) | 42.5 | [39.0, 46.1] | 45.3 | 3.7 |
| minimax-m3 (API) | 42.4 | [38.9, 46.0] | 53.6 | 3.9 |
| claude-haiku-4.5 (API) | 41.1 | [37.6, 44.6] | 46.5 | 3.7 |
| kimi-k2.6 (API) | 40.7 | [37.2, 44.2] | 51.4 | 4.2 |
| grok-4.3 (API) | 31.6 | [28.4, 35.0] | 38.2 | 3.5 |
| qwen3.5-4b (local) | 27.3 | [24.3, 30.6] | 32.3 | 4.0 |
| gpt-5.4-mini (API) | 25.7 | [22.7, 29.0] | 29.2 | 5.2 |
| granite-3b (local) | 22.5 | [19.7, 25.7] | 25.6 | 3.8 |

来源：[Table 2 (Full Leaderboard pass^3) & Table 4 (p@1 and Cost Profile)](https://arxiv.org/html/2607.20531v1)。

- **结果支持的核心结论**：24 个模型的 `pass^3` 分布在 7.2%（smollm3-3b）至 51.2%（qwen3.7-max）之间，即便最强系统也仅解决约半数任务；全部 750 题中 **31% 没有任何模型通过**，仅 2% 被全部模型通过。值得注意的是，本地开放权重模型与 API 模型差距极小——qwen3.6-35b（48.5%）与 gemma4-31b（42.5%）均超过多款商用 API，而 4B 的 qwen3.5-4b（27.3%）超过全部 7B–8B 本地模型及专用工具微调模型（xlam2-8b 19.5%、toolace2-8b 17.5%、hammer2.1-7b 9.7%）。
- **链长崩塌与单次高估**：跨全部 24 模型汇总，准确率随工具链深度单调塌陷——短链（1–2 工具）39%、中链（3–4 工具）23%、长链（5+ 工具）暴跌至 **13%**；跨服务器替代/互补类仅约 14%，而单工具混淆陷阱类约 40%。同时表 4 证实单次通过率 `p@1` 比 `pass^3` 普遍虚高 7–11 pp（如 deepseek-v4-pro 为 57.8% vs 46.4%，minimax-m3 为 53.6% vs 42.4%），暴露出多步 MCP 编排中的高随机方差。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

DynamicMCPBench 确立了轨迹驱动、路径无关的动态 MCP 评测范式，但主榜分数应理解为真实能力的保守下界，且当前公开发布队列未覆盖部分顶配闭源旗舰模型。

- **边界与混杂因素**：第一，Tier-1 确定性评分严格要求观测到录制轨迹提炼的等价效应，可能误拒未入等价集合的合法替代路径（人工一致率 74%、通过精确率 95%，属于保守下界）；第二，12% 涉及状态写操作的任务仍高度依赖沙箱初始态制备，若生成期未固化初始文件/表状态则难以复现；第三，智能体主动提出合理澄清问题会被当前单轮框架直接判错；第四，表 5 显示虽然全库均值自偏置仅 +0.5 pp，个别模型在同家族生成题上波动显著（如 glm-5.1 +25.5 pp、gpt-5.4-mini +28.2 pp，而 minimax-m3 -19.0 pp）；第五，人工审计仅覆盖单一最强本地模型且底层服务器偏向英文公开 API。
- **未覆盖缺口与下一步控制**：下一步应在任务生成期固化每题沙箱初始状态、在蒸馏前加入合法澄清步（`goal -> explore -> refine -> distill`），并补充 Claude Opus/Sonnet 与 GPT-5.4/6 全量旗舰对照。
<!-- EVIDENCE:limitations:END -->
