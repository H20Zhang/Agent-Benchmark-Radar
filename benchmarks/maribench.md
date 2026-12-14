# MariBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-08` · [原始来源](https://arxiv.org/html/2612.12986v1)<br>
> **MariBench 9-Tool Agent / GLM-5.2 — L2 Strict Accuracy (%): 62%** (与 Qwen3.7-max 并列第一（L1 99%，良性过度升级 38/50）)；**MariBench 9-Tool Agent / Qwen3.7-max — L2 Strict Accuracy (%): 62%** (与 GLM-5.2 并列第一（L1 98%，良性过度升级 45/50）)<br>
> <sub>表 2：MariBench 380 案原始 AIS 任务上 16 款调用工具模型的 L2 严格运营判断准确率与 50 个良性对照案过度升级数。<em>限于单一海事 AIS 领域与 2025–2026 中期模型代际，9 个分析工具封装了原始流查询。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](maribench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/maribench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-08` |
| **核心考察** | 基于一年真实船舶原始 AIS 流数据的 380 案交互式运营数据判断基准（AAAI-27），分层测度工具落地、运营判断与告警决策，揭示 88%–100% 落地精度下仍存在 45%–62% 判断瓶颈与 87% 良性过度告警。 |
| **评测维度** | `端到端分析` · `数据理解与探索` · `统计与因果` · `数据库与表格` · `多源与异构数据` · `回答质量` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.12986v1) · [💻 代码](https://github.com/luhe-research/MariBench) · [📊 结构化结果 JSON](../data/results/maribench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/f3b424985079826c23adc43cb033a471f535b3ba) |
| **相关评测** | [AI4Sci-Bench](ai4sci-bench.md) · [DataTrace](datatrace.md) · [FDABench2](fdabench2.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/maribench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/maribench-light.svg" />
  <img alt="MariBench 主轨道成绩对比图（L2 Strict Judgment Accuracy）" src="../assets/charts/maribench-light.svg" width="100%" />
</picture>

<sub>L2 Strict Judgment Accuracy (%) · 33 条已记录结果 · 17 个骨干模型 · 已记录最佳：62%（MariBench 9-Tool AIS Agent / GLM-5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/maribench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节及附录表 1–8（含表 1 三家族三层级任务分布、表 2 十七款模型主结果、表 3 专家 vs 模型 52 案失败对照、表 4 九项原始 AIS 查询工具、表 6 十七子类细表、表 7 同/分会话升级对比与表 8 工具过程指标），并核验官方 GitHub 仓库在线可访问；未独立复现实验。

[arXiv:2612.12986v1](https://arxiv.org/html/2612.12986v1) · [Official code](https://github.com/luhe-research/MariBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

MariBench（南洋理工大学，已被 AAAI-27 录用）以**面向原始高频时序监测数据流（船舶 AIS 位置广播）的交互式运营数据判断与校准克制能力**为测量对象，专门检验智能体能否区分“真实运营异常”与“表象相似的良性数据伪影”（如船舶停泊怠速期间的正常信号空窗）。

- **测量对象与三层级任务构造**：380 个案例取材自一整年真实集装箱船舶 AIS 流数据（单案跨越数小时至数日），原始记录隐藏在 9 个可调用分析工具之后（`ais_gap_detector`、`position_jump_detector`、`speed_summary`、`stationary_state_checker`、`distance_calculator`、`eta_estimator`、`eta_status_checker`、`static_ais_field_checker`、`course_trend`），分为异常诊断（168 案）、ETA 可靠性推理（112 案）与轨迹理解（100 案）三大任务家族共 17 个子类，内嵌 50 个良性低速空窗对照案。评测在同一证据链上拆解三个递进层级：**Level 1 证据落地（Grounding，380 案）**测工具调用读取原始指标是否准确；**Level 2 运营判断（Judgment，380 案）**测在结构化标签空间中做出校准诊断；**Level 3 行动决策（Action，280 案）**测是否应触发告警升级。
- **相比既有基准**：相比基于清洗表格做离线问答的 [IRTS-ToolBench](irts-toolbench.md) 与 [DataTrace](datatrace.md)，MariBench 首次将“原始未清洗流数据工具探查”与“证据触发型过度升级（Evidence-Triggered Over-Escalation）”分离测量——当工具调用完全无误、数据读取近乎满分时，揭露模型把良性信号空窗误报为高危异常的系统性判断偏差。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

MariBench 在 9 家厂商共 17 款闭源与开源权重模型上运行全量三层级交互评测，同时引入两位领域专家在 52 案同题子集上的盲测对照与工具过程审计。

- **评测协议与控制**：17 款模型覆盖 OpenAI（5 款）、Anthropic（3 款）、Google（2 款）、Alibaba（2 款）、DeepSeek、xAI、Zhipu、Moonshot 与 Mistral，全部通过相同工具模式迭代调用 9 个 AIS 分析工具并输出严格结构化标签（无自由文本 LLM 裁判）。表 2 汇报 L1 落地准确率、L2 严格判断总准确率及三家族分项、部分得分、L3 行动准确率，以及 50 个良性对照案中的**过度升级计数（OE，越低越校准）**。`Claude-haiku-4-5` 在 L2–L3 未发出任何工具调用（L1 66%），故主排名覆盖全部 16 款实际调用工具的受测模型。
- **过程与专家对照**：表 8 同步度量工具选择率、轨迹合规率（0.99–1.00）与冗余工具调用率；表 3 在 52 案子集上直接对比两位海事专家与 16 款模型，并用表 7 分离“独立会话”与“同会话衔接”下 L2 误判向 L3 误告警的级联传导（223/642 vs 482/639）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：MariBench 380 案原始 AIS 运营监测任务上 16 款实际调用工具模型的 L1 证据落地准确率（%）、L2 严格运营判断总准确率及三家族分项（%），以及 50 个良性低速空窗对照案的过度升级数 OE（另 Claude-haiku-4-5 L1 为 66%、L2 未调用工具故未计入）。

| 模型 | L1 落地 (%) | L2 总判断 (%) | 异常诊断 (%) | ETA 推理 (%) | 轨迹理解 (%) | 良性过度升级 OE |
|---|---|---|---|---|---|---|
| GLM-5.2 | 99 | 62 | 46 | 77 | 72 | 38/50 |
| Qwen3.7-max | 98 | 62 | 45 | 80 | 71 | 45/50 |
| Qwen3.7-plus | 100 | 61 | 43 | 74 | 76 | 42/50 |
| Claude-opus-4-8 | 100 | 60 | 35 | 75 | 86 | 44/50 |
| Kimi-k2.6 | 100 | 59 | 36 | 75 | 81 | 42/50 |
| GPT-5.5 | 100 | 58 | 28 | 80 | 84 | 49/50 |
| GPT-5-mini | 99 | 57 | 31 | 72 | 85 | 48/50 |
| Claude-sonnet-4-6 | 97 | 57 | 43 | 66 | 72 | 43/50 |
| DeepSeek-v4-pro | 94 | 57 | 38 | 78 | 68 | 44/50 |
| GPT-5.4 | 90 | 56 | 27 | 69 | 88 | 38/45 |
| GPT-5.4-mini | 90 | 56 | 36 | 72 | 71 | 19/50 |
| Gemini-2.5-flash | 92 | 56 | 30 | 72 | 83 | 47/50 |
| GPT-5.4-nano | 88 | 55 | 36 | 70 | 71 | 37/50 |
| Gemini-2.5-pro | 96 | 54 | 32 | 58 | 88 | 46/49 |
| Grok-4.3 | 88 | 51 | 40 | 62 | 55 | 18/50 |
| Mistral-large-3 | 79 | 45 | 15 | 60 | 77 | 46/49 |

MariBench 暴露出“高精度数据读取”与“失校准运营判断”之间的剧烈断层：16 款调用工具的模型在 L1 原始数据落地上普遍达到 **88%–100%**（其中 `Qwen3.7-plus`、`Claude-opus-4-8`、`Kimi-k2.6` 与 `GPT-5.5` 达 100%），轨迹合规率均在 0.99–1.00，但在 L2 严格运营判断上全部徘徊在 **45%–62%**——由 `GLM-5.2`（**62%**）与 `Qwen3.7-max`（**62%**）并列领跑，`Qwen3.7-plus`（61%）与 `Claude-opus-4-8`（60%）紧随其后，异常诊断分项最高也仅 46%。主导失效是普遍存在的**证据触发型过度升级**：在 50 个良性低速空窗对照案中，16 款模型中位误报率高达 **87%**（如 `GPT-5.5` 49/50、`GPT-5-mini` 48/50、`Qwen3.7-max` 45/50），而在无证据时全部 17 款模型均能正确弃权；一旦工具返回了看似有空窗的良性数值，模型就把“存在空窗”等同于“存在异常”。相比之下，在 52 案同题盲测中（表 3），两位海事专家的良性过度升级率仅 **13%**（模型 87%）、暗船过早定罪率 **0%**（模型 97%），且更强的通用能力并未自动修复该偏置。

[arXiv:2612.12986v1](https://arxiv.org/html/2612.12986v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

MariBench 精准隔离了监测型数据智能体的过度告警缺陷，但单领域数据源、模型代际滞后与工具接口封装仍界定了外推范围。

- **边界与混杂**：全部 380 案仅采自单一年度的集装箱船舶 AIS 流，虽论证了跨九大厂商一致的证据触发型过度升级规律，但是否在金融风控、运维告警或医疗监护流中呈现同等幅度尚待跨领域复证；受测 17 款模型为 2025–2026 年中代际（如 `GPT-5.5`、`Claude-opus-4-8`、`Gemini-2.5-pro`、`Qwen3.7-max`、`GLM-5.2`），尚未纳入 2026 下半年最新推理前沿模型（如 `GPT-6.2`、`Claude 5.2`、`Gemini 4`）；人类对照规模仅含 2 名专家在 52 案子集上的标注；且原始 AIS 被封装在 9 个预定义领域工具之后，未测试智能体自主编写时序 SQL/Python 特征提取代码的能力。
- **未覆盖缺口与下一步**：基准尚未涵盖带真实误报惩罚成本的多步连续监控流、非海事多源异常监测域，以及自主写代码查原始流式数据库的设定；下一步控制应扩展至跨行业实时告警基准、补测最新前沿推理模型，并加入显式代价敏感（cost-sensitive）评分与校准训练对照。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.12986v1](https://arxiv.org/html/2612.12986v1) · [GitHub](https://github.com/luhe-research/MariBench)
