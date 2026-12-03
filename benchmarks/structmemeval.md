# StructMemEval：维护信息结构能解决哪些问题，哪些仍为零

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02` · [原始来源](https://arxiv.org/abs/2602.11243)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](structmemeval.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/structmemeval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-02†` |
| **核心考察** | 智能体能否维护账本、列表、树等符合任务需要的记忆结构。 |
| **评测维度** | `状态更新` · `结构化记忆` · `记忆驱动行动` · `执行成功` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.11243) · [📊 结构化结果 JSON](../data/results/structmemeval.json) · [📚 引用 14](https://www.semanticscholar.org/paper/2891780dd30f854b2ae3d9124d64ad729f71d068) |
| **相关评测** | [MemoryAgentBench](memoryagentbench.md) · [MemBench](membench.md) · [EAL-Bench](eal-bench.md) · [MemGUI-Bench](memgui-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/structmemeval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/structmemeval-light.svg" />
  <img alt="StructMemEval 主轨道成绩对比图（Equal-weighted Total Accuracy）" src="../assets/charts/structmemeval-light.svg" width="100%" />
</picture>

<sub>Equal-weighted Total Accuracy (%) · 10 条已记录结果 · 5 个骨干模型 · 已记录最佳：66%（Mem-agent / Gemini 3.1 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/structmemeval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述主论文版本的方法、设置、关键结果与局限；未独立复现实验。

v3 主文与附录 A—F；只采用印刷表中的数值，未把图形曲线坐标估计成精确结果。

[arXiv:2602.11243v3](https://arxiv.org/html/2602.11243v3) · [arXiv:2602.11243v2](https://arxiv.org/html/2602.11243v2)

下列表格重新组织了有来源的选定事实。页首历史参考与正文采用的版本、切分和模型可能不同，不能跨表混合成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象、方法与比较

StructMemEval 通过合成对话流检验智能体能否在持续摄入过程中维护任务所需的信息结构，而非仅找回孤立片段。

- **测量对象与构造**：测试状态更新、层级关系、聚合计数与推荐四类结构敏感任务，对比检索与记忆写入系统，并考察是否提供组织方式提示（[原文](https://arxiv.org/html/2602.11243v3)）。
- **示意任务**：用户搬家后，邻居关系随地点变化；只检索“邻居”一词可能带回旧住址的人，需要维护与时间／位置一致的关系结构。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与分母

以下评测协议、题集分母与模型设定界定了主集与扩展集的可比边界（[设置来源](https://arxiv.org/html/2602.11243v3)）：

- **题集规模与分母**：主集包含 51 个困难问题（树结构 10、计数 15、状态 14、推荐 12），每个至少 250 条消息；扩展集含 207 个场景、超过 2,000 个问题。
- **评测协议与检索设定**：主表行共享 Gemini-3.1-Pro 且无提示，由 GPT-4o-mini 评判事实正确性；主检索基线使用 text-embedding-3-large 取前 10 条，而下方扩展状态实验取前 20 条且骨干模型不同。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主集：同一骨干、无提示

v3主集51个场景／问题实例；Gemini-3.1-Pro、无提示。Total是四类等权均值，不是51题直接合并的准确率。

| 配置 | 状态正确率（0–1） | 树结构正确率（0–1） | 计数正确率（0–1） | 推荐正确率（0–1） | 四类等权总分（0–1） |
|---|---|---|---|---|---|
| Retrieval | 0.0 | 0.0 | 0.0 | 0.22 | 0.06 |
| Mem-agent | 0.84 | 0.98 | 0.0 | 0.37 | 0.55 |
| Mem0 | 0.29 | 0.72 | 0.0 | 0.18 | 0.3 |

可写记忆改善了部分结构任务，但这些行的计数结果都是零。“给出提示就能稳定解决整个基准”不受该表支持。

事实来源：v3 表 1 · [原文](https://arxiv.org/html/2602.11243v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 扩展状态集：提示能帮忙，但不是同一主实验

v3扩展状态跟踪42个场景，Gemini-2.5-Pro；检索取前20条，检索行没有提示干预，横线为未报告。

| 配置 | 无提示正确率（%） | 有提示正确率（%） |
|---|---|---|
| Retrieval (top 20) | 26 | — |
| Mem-agent | 64 | 79 |
| Mem0 | 62 | 81 |

这里的模型、题集、单位和检索预算不同于主表，不能把 79 或 81 当成主集已被解决。

事实来源：v3 附录, 表 6 · [原文](https://arxiv.org/html/2602.11243v3)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界、缺口与下一步

在主实验配置下，可写记忆改善了若干结构敏感类别，但计数仍为零且跨表条件并不统一，不足以支撑泛化的跨架构排名（[原始证据](https://arxiv.org/html/2602.11243v3)）。

- **证据支持与局限边界**：提示可改善扩展状态跟踪，却不是通用解法；合成任务、默认或少量调参的适配器、不同检索预算以及主集与扩展集的模型差异，均限制了架构级外推。
- **相比既有对照与版本边界**：相比只找回原始片段的对照，可写记忆允许在摄入时维护任务结构，但未必已通过匹配预算排除其他解释；已有结构化成绩文件保留的是 v2 快照（Mem-agent 总分 66.0%、Mem0 为 39.0%），本文表格采用 v3 且不覆盖旧版成绩（v2 仅定点核对表 1—2，未通读全文）。
- **未覆盖缺口与下一步**：与普通长对话回忆测试配对，区分找回信息与维护可用结构；固定骨干模型、词元预算与输入流，对比有无提示、原始笔记与结构化状态，逐类报告结果与平均规则，并考察流长度增长时的计数表现。
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

上述方法、对照与局限一起决定何时适合使用这个基准；表格不构成跨协议排行榜，结构校验也不证明事实正确或完成复现。

相关测量与对照：[LongMemEval](longmemeval.md) · [MemoryAgentBench](memoryagentbench.md) · [StateMemBench](statemembench.md)

<!-- RESEARCH-DECISION:END -->
