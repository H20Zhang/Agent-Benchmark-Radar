# MemoryAgentBench：不同记忆任务与预算要分开读

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2025-07 · 论文 v1` · [原始来源](https://arxiv.org/html/2507.05257v1)<br>
> **NV-Embed-v2 RAG / GPT-4o-mini — RULER-QA: 83.0**；**Contriever RAG / GPT-4o-mini — FactCon-MH accuracy: 7.0%**<br>
> <sub>主表 2 中两个子任务的最佳配置；不把整套基准的不同能力合成一个总分。<em>仅指表 2 的比较范围，不含后续消融；多跳冲突按表中 7.0 记录，正文“至多 6”与表格不一致。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memoryagentbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memoryagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · ↗ 过渡 (Transition) · `2025-07†` |
| **核心考察** | 增量多轮交互中的检索、测试时学习、长程理解和选择性遗忘。 |
| **评测维度** | `长期召回` · `状态更新` · `记忆驱动行动` · `权限与治理` · `检索质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2507.05257) · [💻 代码](https://github.com/HUST-AI-HYZ/MemoryAgentBench) · [📊 结构化结果 JSON](../data/results/memoryagentbench.json) · [📚 引用 207](https://www.semanticscholar.org/paper/dc7c687809737422a7e2ce870ad55746675d60f2) |
| **相关评测** | [StructMemEval](structmemeval.md) · [LongMemEval](longmemeval.md) · [MemBench](membench.md) · [EAL-Bench](eal-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memoryagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memoryagentbench-light.svg" />
  <img alt="MemoryAgentBench 主轨道成绩对比图（Substring Exact Match）" src="../assets/charts/memoryagentbench-light.svg" width="100%" />
</picture>

<sub>Substring Exact Match · 6 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.92（MindMemOS-MindVanilla + Dreaming / GPT-5-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memoryagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v4 正文第 1—5 节与附录 A—L，包括 PDF 图 4—5 的提示。只使用表格及明确报告的数值，未复现实验。

[arXiv 2507.05257v4 (2026-06-28)](https://arxiv.org/html/2507.05257v4)

[补充来源 2507.05257v4，2026-09-30 核对](https://arxiv.org/pdf/2507.05257v4)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

MemoryAgentBench 将多类来源任务转化为按序逐块输入的记忆流，统一检验长期检索、测试时学习、长程理解与冲突更新。

- **测量对象与构造**：将来源任务转为附带记忆指令的有序片段，依次评测准确检索、示例学习、全局理解与选择性遗忘；其中 FactConsolidation 为较新的反事实分配更大序号。
- **相比既有基准**：相比 LongMemEval 式会话问答，MemoryAgentBench 将信息逐块交给记忆系统并扩展至四类能力；由于任务来源与指标异质，必须按子任务分别解释，不能将总体均值当成单一记忆容量（此为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

以下评测协议与分块规则界定了主实验的可比范围：

- **评测协议与规模**：跨异质任务共 2,071 题，默认 RAG 骨干为 GPT-4o-mini；其中 LME(S*) 是 5 条重构历史上的 300 题，并非原始 LongMemEval-S。
- **分块与检索设定**：多数合成 QA 与遗忘任务采用 512 token 片段，其余任务采用 4096；Mem0、Cognee、Zep、MIRIX 统一使用 4096，检索通常取 top 10。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一回答器在不同任务上没有统一赢家

QA/遗忘采用子串匹配准确率；MCC是分类准确率均值。默认回答器相同，记忆与证据预算不同，不作跨任务总排名。

单跳QA为100题；MCC为5个数据集各100题；两种FactCon各100题、各自使用约262K词元流。

| 系统 | 单跳文档QA（%） | MCC（%） | FactCon-SH（%） | FactCon-MH（%） |
|---|---|---|---|---|
| GPT-4o-mini (128K) | 64.0 | 82.0 | 45.0 | 5.0 |
| BM25 / GPT-4o-mini | 66.0 | 75.4 | 48.0 | 3.0 |
| HippoRAG-v2 / GPT-4o-mini | 76.0 | 61.4 | 54.0 | 5.0 |

定位：v4表3：部分子任务 · [原文](https://arxiv.org/html/2507.05257v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 匹配处理词元，不等于匹配全部成本

Banking77为准确率，摘要为论文尺度的流畅度加权F1。匹配处理词元量，但未匹配前向调用次数与索引生命周期成本。

Banking77为100题，摘要使用随机30本书子集；不是主表100本书。

| 系统 | Banking77 4K（%） | Banking77 104K（%） | 摘要113K分数 |
|---|---|---|---|
| Long-Context / GPT-4.1-mini | 74.0 | 93.0 | 39.7 |
| BM25 / GPT-4.1-mini | 83.0 | 88.0 | 38.0 |
| MIRIX / GPT-4.1-mini | 52.0 | 67.0 | 38.8 |

定位：v4表18、附录J · [原文](https://arxiv.org/html/2507.05257v4)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 改变更新提示，并不自动解决遗忘

准确率为0–100。GPT-4.1-mini提示策略干预；仅承认显式否定的规则可能与“最新事实”金标准不一致。

两种FactCon各100题，长输入流。

| 提示配置 | FactCon-SH（%） | FactCon-MH（%） |
|---|---|---|
| GPT-4.1-mini / baseline | 36.0 | 5.0 |
| GPT-4.1-mini / always prefer later | 40.0 | 4.0 |
| GPT-4.1-mini / explicit-negation only | 28.0 | 4.0 |

定位：v4表19 · [原文](https://arxiv.org/html/2507.05257v4)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

各系统表现随任务类型与证据预算显著波动，共用提示或短上下文可解均不足以确立架构因果效应。

- **证据支持与协议边界**：实际流程先逐块摄入再回答留出问题，但第 3.2 节允许结构化 RAG 在全部片段到齐后才建结构；选择性遗忘只检查最新事实答案，不验证旧事实是否从存储删除，且成本估算排除了索引并假设历史缓存价格。
- **表格与指标混杂**：表 16 将五个分类任务均值 82.0 误标为 Banking77（表 7 中 Banking77 单项为 93.0），本页排除该歧义零样本比较；推荐指标实为 Recall@5 而非通称准确率；摘要提示要求 1000—1200 词，但表 14 输出上限为 1200 词元；表 3 重复总分 42.2 / 42.3 及 EventQA 跨表 67.6 / 67.4 不能静默合并。
- **未覆盖缺口与下一步**：匹配骨干、分块、检索与全生命周期计算，对比增量索引与延后索引；除最新答案准确率外，单独核验旧事实是否仍留存在存储中，可搭配 MemProbe 区分保留与更新。
<!-- EVIDENCE:limitations:END -->
