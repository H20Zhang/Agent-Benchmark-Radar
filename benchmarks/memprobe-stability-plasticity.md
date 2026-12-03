# MemProbe：有效更新、抗干扰保留和来源追溯要分开测

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时结果（历史参考，非最佳声明）** · `2026-09-24 · 论文首版` · [原始来源](https://arxiv.org/abs/2609.30558v1)<br>
> **A-MEM (Gemini-3-Flash-preview reader) — Overall probe accuracy: 88.4%**<br>
> <sub>主套件 56 情节、224 探针；A-MEM 适配配置，Gemini-3-Flash-preview 最终阅读器。选录历史结果，不声明跨系统最佳。<em>不同适配器的检索预算、摄入失败和元数据访问并未统一；此结果不证明架构的因果优势，也不代表当前排行榜。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memprobe-stability-plasticity.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memprobe-stability-plasticity.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-09-24` |
| **核心考察** | 诊断记忆能否接受有效更新、抵抗不可靠证据的覆盖，并分别保留历史、来源与时间信息。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.30558v1) · [💻 代码](https://github.com/jq-ding/MemProbe) · [📦 数据](https://github.com/jq-ding/MemProbe/tree/9068d8d9a2a47268fe6f7601b99a56a283c37be5/data/suite56) · [📊 结构化结果 JSON](../data/results/memprobe-stability-plasticity.json) · [📚 引用 1](https://www.semanticscholar.org/paper/7cb608c57fcf2c907e94cb2730f8a69b407f3a8a) |
| **相关评测** | [EAL-Bench](eal-bench.md) · [LoCoMo](locomo.md) · [LongMemEval](longmemeval.md) · [MemoryAgentBench](memoryagentbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memprobe-stability-plasticity-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memprobe-stability-plasticity-light.svg" />
  <img alt="MemProbe (stability–plasticity) 主轨道成绩对比图（Overall probe accuracy）" src="../assets/charts/memprobe-stability-plasticity-light.svg" width="100%" />
</picture>

<sub>Overall probe accuracy (%) · 13 条已记录结果 · 2 个骨干模型 · 已记录最佳：88.4%（A-MEM / Gemini 3 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memprobe-stability-plasticity.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与来源

已阅读全文：论文 v1 的方法、实验设置、主要结果、局限与附录 A–H，并对照固定版本实现说明。未独立复现实验。

[arXiv:2609.30558v1](https://arxiv.org/html/2609.30558v1) · [固定版本适配说明](https://github.com/jq-ding/MemProbe/blob/9068d8d9a2a47268fe6f7601b99a56a283c37be5/IMPLEMENTATION_DETAILS.md)

本文的表格是为解释结论重新组织的事实摘要，不是当前排行榜。作者报告、来源缺口和本笔记的推断分别标明。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 它改变了什么测量对象

Jiaqi Ding、Guorong Wu 的这篇 9 月论文与 6 月 Ma 等人的 [MEMPROBE / MemAudit](memprobe.md) 是不同工作：后者检验最终记忆能恢复多少隐藏用户状态，本篇则通过可复用范式与类型化探针分别诊断有效更新、抗干扰保留与来源追溯（依据：[第 3—4 节及附录 B—C](https://arxiv.org/html/2609.30558v1)）。

- **测量对象与运行流程**：按“清空单情节记忆 → 顺序摄入会话 → 取回记忆/检索上下文 → 交统一阅读器作答 → 按类型化字段评分”运行；四种范式分别操纵相似事实干扰、错误信息的来源可信度、旧事实重复确认强度及回忆后再遇新证据的时机（属实验条件而非已证明正交的能力轴）。
- **示意例子（非原始数据行）**：旧部署端口 8080 经可信部署日志更新为 9090，随后同事不确定提及 7070；不仅要答“当前 9090”，还需找回历史值 8080、识别变更来源并说明 7070 未被正式接受，从而区分未更新、误覆盖与来源丢失。
- **相比既有基准**：相比 LongMemEval 与 MemoryAgentBench，新增坐标在于将有效更新、抗干扰保留与历史/来源/时间信息分别拆出观察；它不能替代 MemoryArena 的闭环行动效用。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 怎样评、哪些条件没有对齐

| 要素 | 本实验设置 |
|---|---|
| 数据 | 56 个情节、1,246 个会话、224 个名义探针；每种范式 14 个情节；12 个证据分散情节，其余 44 个 |
| 任务来源 | 英文、纯文本；个人、工作、工具状态；潜在实验条件与标签由人设计／审计，对话表面大量由 GPT-5.4 辅助生成 |
| 模型 | 最终阅读器 gemini-3-flash-preview；可配置的记忆内部调用为 gemini-2.5-flash；嵌入模型依系统不同 |
| 评分与分母 | 类型化字段；冲突和时间探针可部分给分；执行／解析错误排除出相应准确率分母，因此 224 不是已独立核对的每个单元格有效样本数 |
| 不确定性 | 95% 区间来自按情节的 2,000 次自助重采样；不是多次独立训练运行的波动 |
| 资源控制 | 最终阅读器固定，但证据量、词元预算、写入实现和摄入成功率没有全面匹配 |

| 配置 | 阅读器看到什么 | 公平比较边界 |
|---|---|---|
| Mem0 / LangMem | 全部最终事实 | 没有与其他方法匹配统一的前 k 条或词元预算 |
| Graphiti | 前 15 条关系事实 | 约 1,100 次会话添加中约 178 次 JSON 错误被跳过；图由其余会话构成 |
| Cognee | 前 15 项图上下文 | 使用 only_context，不调用其自带最终回答生成 |
| A-MEM | 前 15 条笔记 | 本地 all-MiniLM-L6-v2 嵌入；会话类型进入标签／类别，需审计潜在元数据优势 |
| MemoryOS | 检索页＋用户／助手知识 | 短期容量 7；分层记忆与模型调用有适配补丁，未声明统一证据预算 |
| Naive RAG / Time-aware RAG | 前 5 项关键词检索会话 | 后者增加真实时间位置标签；Oracle 跳过检索并仅提供非填充证据 |

来源：论文第 4 节、附录 A—C 与 [固定版本实现说明](https://github.com/jq-ding/MemProbe/blob/9068d8d9a2a47268fe6f7601b99a56a283c37be5/IMPLEMENTATION_DETAILS.md)。 [论文](https://arxiv.org/html/2609.30558v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:main-results:START -->
## 核心数据：总分掩盖了什么

主套件，56 个情节／224 个名义探针；共同最终阅读器为 Gemini-3-Flash-preview。

| 配置 | 总体准确率（%）及 95% 区间 | 更新准确率（%） | 保留准确率（%） |
|---|---|---|---|
| Mem0 | 41.5 [35.7, 46.9] | 28.6 | 54.5 |
| Graphiti | 62.5 [55.8, 68.8] | 58.9 | 66.1 |
| LangMem | 65.2 [57.6, 72.3] | 63.4 | 67.0 |
| Cognee | 81.7 [76.3, 86.6] | 75.0 | 88.4 |
| A-MEM | 88.4 [83.9, 92.4] | 91.1 | 85.7 |
| MemoryOS | 60.3 [53.6, 66.5] | 54.5 | 66.1 |

更新列只看应该接受有效更新的条件；保留列只看应该抵抗弱／不可靠证据的条件。两列的调和均值才是论文的 SP-Balance，不能直接当作总体准确率。A-MEM 对更新更强，Cognee 的保留分数更高，已经说明“总分高”不等于每种行为都更强。排列沿用配置名称，不表示经过公平预算匹配的架构排名。

事实来源：原论文表 1—2，第 4.2／5.2 节；重新组合选定指标。 [原文](https://arxiv.org/html/2609.30558v1)
<!-- EVIDENCE:main-results:END -->

<!-- EVIDENCE:diagnostics:START -->
## 证据分散时，参考设置到底差多少

同一主套件与 Gemini-3-Flash-preview 阅读器；诊断参考使用不同证据输入，不能与记忆系统混排。

| 参考设置 | 总体准确率（%） | 证据分散情节准确率（%） |
|---|---|---|
| Naive RAG | 68.3 | 29.2 |
| Time-aware RAG | 68.8 | 33.3 |
| Full-context | 88.8 | 81.2 |
| Oracle RAG | 93.3 | 89.6 |

“证据分散”指变更触发／来源和最终新值放在不同会话，共 12 个情节；各列分母不能混用。加时间位置标签只把这一子集从 29.2 提到 33.3，而给干净证据达到 89.6。差距提示证据获取与组合值得优先检查，但 Oracle 同时移除了干扰，并未单独隔离检索的因果贡献。完整上下文也不是理论上限。

事实来源：原论文表 1、7；这里只重组总体与证据分散两个指标。 [原文](https://arxiv.org/html/2609.30558v1)
<!-- EVIDENCE:diagnostics:END -->

<!-- EVIDENCE:probe-reversal:START -->
## 为什么要分探针，而不只看总分

主套件、Gemini-3-Flash-preview 阅读器；按探针类型拆分，同一配置的不同测量对象分别报告。

| 配置 | 当前值准确率（%） | 历史值准确率（%） |
|---|---|---|
| Graphiti | 66.1 | 96.4 |
| LangMem | 80.4 | 67.9 |

Graphiti 和 LangMem 在两种探针上的方向相反。作者报告，历史值差异为 28.5 个百分点，成对自助区间为 +9.1 至 +48.3，p=0.002；但这仍是这两个完整适配配置的差异，不自动证明某个存储结构的因果优势。

事实来源：原论文第 5.2 节，表 3 后的比较段落；保留该段小数精度，不与表 5 的整数化显示混用。 [原文](https://arxiv.org/html/2609.30558v1)
<!-- EVIDENCE:probe-reversal:END -->

<!-- EVIDENCE:reader-sensitivity:START -->
## 换阅读器后，结论还剩多少

固定已经生成的主套件记忆，只更换最终阅读器；分数为总体准确率（%）。

| 配置 | Gemini-3-Flash-preview（%） | Qwen3-32B（%） |
|---|---|---|
| A-MEM | 88.4 | 72.8 |
| Graphiti | 62.5 | 61.6 |
| LangMem | 65.2 | 60.3 |

A-MEM 的绝对分数明显下降；Graphiti 与 LangMem 的顺序交换，但作者报告中间三组的总体差异均不显著（成对 p>0.37）；这是接近同分时的敏感性，不是有意义的排名翻转。因此，不能把分数解释成与阅读器无关的记忆质量常数。该实验固定同一份已生成记忆，比较的是读出条件；它并未匹配不同系统的写入可靠性与检索预算。

事实来源：原论文表 4，选录三项配置。 [原文](https://arxiv.org/html/2609.30558v1)
<!-- EVIDENCE:reader-sensitivity:END -->

<!-- EVIDENCE:limitations:START -->
## 结论上限、缺口与最有区分力的下一步

- **来源失败不等于已证明存储丢失。** 论文把检索上下文中缺少来源的错误称为“存储侧”；没有检查完整存储及另一检索策略，仍不能排除检索失败。共同阅读器也不会消除上游证据不对齐。
- **四种范式并不独立。** 附录 D 报告六个系统间的范式轴平均 Pearson 相关为 0.93，最小值为 0.85；探针类型轴最小值为 0.43。更独立的诊断信息主要来自探针拆分，不能把四个范式分数当成四个正交能力分。
- **不要混入别的实验。** 附录 E 表 11—13 另报验证结果（完整上下文 95.5%），主表 1 与跨模型表 14 为 88.8%；原文未充分说明两组数值差异的来源，因此分列且不合并。另一个 40 情节套件同时改变生成器、最终阅读器、事实类型和长度，不能当作单因素复现，也不与主套件拼榜单。
- **适用范围有限。** 英文、文本、受控合成／改编情节尚不证明真实长期行动效用、多语言与多模态泛化，完整生命周期成本也没有在这些表中被匹配。
- **下一步实验。** 固定摄入成功率、嵌入、元数据访问和证据／词元预算，分别评直接提供正确证据、系统检索证据、直接检查存储。报告每类探针的有效分母、排除项与不确定性，再讨论保留／更新机制。

以上边界根据 [原文第 5—6 节、附录 C—G](https://arxiv.org/html/2609.30558v1) 及 [实现细节](https://github.com/jq-ding/MemProbe/blob/9068d8d9a2a47268fe6f7601b99a56a283c37be5/IMPLEMENTATION_DETAILS.md) 分析。尚无本笔记的独立复现结果。
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

## 研究决策

适合用来诊断“该更新却没更新”和“不该覆盖却覆盖”，并检查来源与历史是否一起留下。已有成绩文件只保留主套件各配置的独立记录，不把完整上下文或 Oracle 当产品。

[LongMemEval](longmemeval.md) · [MemoryAgentBench](memoryagentbench.md) · [MEMPROBE / MemAudit](memprobe.md) · [MemoryArena](memoryarena.md)

<!-- RESEARCH-DECISION:END -->
