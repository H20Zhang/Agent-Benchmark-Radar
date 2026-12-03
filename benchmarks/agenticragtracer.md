# AgenticRAGTracer：定位检索推理链的失败步骤

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02` · [原始来源](https://arxiv.org/abs/2602.19127)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agenticragtracer.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/agenticragtracer.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-02†` |
| **核心考察** | 对多步检索与推理逐跳核验，并检查步骤分配。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `迭代式搜索` · `轨迹诊断` · `回答质量` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.19127) · [💻 代码](https://github.com/YqjMartin/AgenticRAGTracer) · [📊 结构化结果 JSON](../data/results/agenticragtracer.json) · [📚 引用 11](https://www.semanticscholar.org/paper/7ed984c9a29d00ef01dc8311601c7df7b0055949) |
| **相关评测** | [SearchAuditBench](searchauditbench.md) · [VAKRA](vakra.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [MC-Search](mc-search.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agenticragtracer-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agenticragtracer-light.svg" />
  <img alt="AgenticRAGTracer 主轨道成绩对比图（EM percent）" src="../assets/charts/agenticragtracer-light.svg" width="100%" />
</picture>

<sub>EM percent (%) · 6 条已记录结果 · 2 个骨干模型 · 已记录最佳：76.2%（Comparison 2-hop） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/agenticragtracer.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：34 页主文第 1–5 节及附录 A–E，包含全部构造与评测提示、案例和人工审核；图 2 数量经 PDF 图像核对。
- **主来源版本**：[arXiv v1, 2026-02-22](https://arxiv.org/pdf/2602.19127v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较 MultiHop-RAG 仅报告检索与生成终点分数，AgenticRAGTracer 为多跳检索推理增加了路径拓扑与步骤级诊断。
- **测量坐标变化**：它试图定位失败发生的环节，但计划深度、实际执行步数与最终答案正确率仍是不同量，不能互相替代。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

AgenticRAGTracer 以多跳检索推理链中随拓扑与跳数展开的失败过程作为核心测量对象。

- **测量对象与构造**：从 FlashRAG 的 Wikipedia 语料采样并按标题排除与既有多跳基准重叠的文档；由 GPT-4o-mini 生成原子问答，剔除无需证据可答或给定证据仍答错的题，再组合成 2–4 跳的顺序推断与比较问题。
- **必要性与人工审核**：多阶段筛选检验无中间答案泄露、实体连接有效以及删除任一支持文档后不可解题；最后由 3 名标注者逐题决定保留或丢弃（Fleiss κ = 0.65）。
- **低跳对照保留**：数据同步保留对应的低跳子问题与证据，便于将最终失败与较短子问题表现及实际搜索步数对照。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

复现或解释表 1 与表 2 时，需保留各跳数子集分母、执行提示框架以及未完全披露的检索与预算细节。

- **题量与拓扑分布**：全集 1,305 题分为比较 2/3/4 跳（471 / 182 / 64 题）与推断 2/3/4 跳（393 / 111 / 84 题）。
- **评测协议与控制**：13 个模型均在 Qwen-Agent/ReAct 下先输出完整计划，再按提示每次只执行一个搜索步骤，并由模型自行决定 top-k。
- **评分与披露缺口**：答案采用 EM 与 F1，另附温度 0 的 GPT-4o-mini 裁判（其 0/1/2 原始分到主表百分数的换算未明确）；精确检索器与索引参数、模型日期快照以及统一绝对 token/步数上限均未充分给出，不能因框架相同而假定等证据或等计算量。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 答案成功率随类型和跳数变化

各行EM分母为本行题数，单位百分数；同一Qwen-Agent框架，但top-k由模型决定，不保证等检索量。

| GPT-5 子集 | 题数 | EM（%） |
|---|---|---|
| 比较2跳 | 471 | 76.2 |
| 比较4跳 | 64 | 26.6 |
| 推断2跳 | 393 | 48.4 |
| 推断4跳 | 84 | 22.6 |

事实来源：表 1；图 2 · [论文](https://arxiv.org/pdf/2602.19127v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 失败既可能过长，也可能过短

84道四跳推断题，按最终成功/失败分别求步骤数均值；两列条件分母不同，论文未同时给每个诊断分组的精确计数。

| 模型 | 成功平均步数 | 失败平均步数 |
|---|---|---|
| GPT-5 | 4.48 | 8.25 |
| DeepSeek-R1 | 4.17 | 2.76 |

事实来源：表 2，四跳推断 · [论文](https://arxiv.org/pdf/2602.19127v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **类型与跳数必须同时拆看**：GPT-5 在推断 2 跳 EM 为 48.4%、4 跳降至 22.6%，比较题则由 76.2% 降至 26.6%，说明拓扑结构与跳数深度均显著影响表现。
- **失败模式并非单向拉长**：在 4 跳推断上，GPT-5 失败轨迹更长（8.25 步对 4.48 步），而 DeepSeek-R1 失败轨迹反而更短（2.76 步对 4.17 步），分别呈现过度搜索与过早停止两种关联模式；但仅凭按结果分组的均值不能因果断定步数策略导致失败。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：标题去重不能排除语义重复或预训练记忆；删文档检验依赖筛选模型，不代表所有代理必须按相同跳数解题；先规划后逐步执行提示与模型自选 top-k 共同塑造轨迹并引入证据预算差异。
- **来源内部冲突**：第 4.5 节笼统称失败步数高于成功步数，与表 2 中 DeepSeek-R1 四跳推断（2.76 < 4.17）矛盾；表 2 三跳比较与推断的 Steps-I 在 13 个模型上逐行完全相同，需轨迹核验；MaxD 的低跳定义与部分均值范围不对齐；裁判一致性缺少混淆矩阵、区间与 0/1/2 归一化说明，且提示样例存在将 Luigi Nono 写作画家的错误。
- **未覆盖缺口与下一步**：真实轨迹证据链与允许重规划的对照尚未覆盖；下一步应固定检索器、可见文档与预算，对照允许重规划的提示，人工标注真实证据链并公开 MaxD 公式与逐题轨迹。
<!-- EVIDENCE:limitations:END -->

相关基准：[multihop-rag](multihop-rag.md) · [searchauditbench](searchauditbench.md)
