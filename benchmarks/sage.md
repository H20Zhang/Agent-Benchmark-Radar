# SAGE：分别检验目标论文定位与论文集合发现

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02-05` · [原始来源](https://arxiv.org/abs/2602.05975)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](sage.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/sage.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-02-05†` |
| **核心考察** | 考察深度研究智能体在受控科学论文库中的定向找文与开放式文献搜集。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `文档与语料库` · `代码与研究仓库` · `检索质量` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.05975) · [💻 代码](https://github.com/HughieHu/Sage) · [📊 结构化结果 JSON](../data/results/sage.json) · [📚 引用 9](https://www.semanticscholar.org/paper/9ca391c5c9e7a7f482408a405f1eeea7dd2c02b7) |
| **相关评测** | [Bright-Pro](bright-pro.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [MC-Search](mc-search.md) · [MERRIN](merrin.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/sage-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/sage-light.svg" />
  <img alt="SAGE 主轨道成绩对比图（Short EM）" src="../assets/charts/sage-light.svg" width="100%" />
</picture>

<sub>Short EM (%) · 8 条已记录结果 · 1 个骨干模型 · 已记录最佳：81.2%（BM25 / DR Tulu） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/sage.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：正文第 1–6 节、局限及附录 A.1–A.6，包括样例、长度分布、跨论文讨论、SearchR1 补充实验及提示。
- **主来源版本**：[arXiv v1, 2026-02-05](https://arxiv.org/pdf/2602.05975v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较 BRIGHT 的固定单轮相关文档检索，SAGE 将学术检索拆分为“指定目标论文定位”与“开放论文集合发现”两类任务，并引入多轮代理搜索接口。
- **测量坐标变化**：集合加权召回凸显了漏检问题，但仍需额外精度与穷尽性审查才能支撑完整文献综述结论。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

SAGE 将学术文献的单点论文定位与多论文集合召回设为并行的两类测量对象。

- **测量对象与构造**：4 个领域各构造 150 道短题与 150 道开放题（合计 1,200 题），由 `GPT-5-mini` 依据论文元数据、图表细节及共享至少 4 条参考文献的引文关系生成；短题指向唯一种子论文，开放题由两篇种子论文及其共同引用构成分级相关集合。
- **评分规则**：短题 EM 仅检查目标论文是否出现在回答正文或引用中；开放题对种子论文赋权重 2、共同引用赋权重 1，以返回相关论文权重和除以全部标准论文权重和计算加权召回。
- **语料与双轨实验**：语料由种子论文及引用向外扩展并补充 2020 年后的开放获取论文；实验区分商业原生网页搜索与 DR Tulu 在固定语料上的 MCP 检索工具。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

复现或解释表 2 与表 4 时，需保留题型分母、固定语料代理接口以及语料规模口径。

- **评测协议与固定语料控制**：短题与开放题各 600 题（每领域 150 题）；固定语料实验采用 DR Tulu／vLLM，最多 10 次搜索，每次返回前 5 或前 10 篇论文的标题与摘要；稠密索引编码论文 Markdown 前 32,000 token。
- **网页与增广设置**：网页实验中 GPT-5 系列使用 medium、Gemini 使用动态思考；语料增广为文档补充书目元数据及 `Qwen3-Next-80B-A3B-Instruct` 生成的 8 个关键词。
- **语料计数边界**：表 1 各领域短题语料计数之和为 186,669、开放题为 180,886，两集合重叠未说明，不能把“20 万篇”当作精确去重并集。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一智能体下的题型反转

每题型 600 题，DR Tulu、top-10、最多 10 次搜索；分数为四领域平均百分数，搜索为每题平均次数。

| 检索器 | 短题 EM | 开放题加权召回 | 短题搜索次数 | 开放题搜索次数 |
|---|---|---|---|---|
| BM25 | 81.2 | 30.7 | 6.42 | 4.17 |
| gte-Qwen2-7B-instruct | 63.0 | 33.0 | 5.88 | 4.54 |
| ReasonIR | 49.3 | 26.2 | 7.51 | 4.44 |

事实来源：表 2（固定语料检索块） · [论文](https://arxiv.org/pdf/2602.05975v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 语料增广的条件限定增益

每题型 600 题，固定 DR Tulu、top-5、最多 10 次搜索；两列均为百分数，增益应以百分点表达；未报告增广预处理成本。

| BM25 语料条件 | 短题 EM | 开放题加权召回 |
|---|---|---|
| 增广前 | 75.8 | 25.52 |
| 增广后 | 83.98 | 27.25 |

事实来源：表 4；节 5 · [论文](https://arxiv.org/pdf/2602.05975v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **检索器优劣随题型反转**：固定 DR Tulu 与 top-10 时，短题 EM 上 BM25（81.2）大幅领先 `gte-Qwen2-7B-instruct`（63.0）与 ReasonIR（49.3）；但在开放题加权召回上，`gte-Qwen2-7B-instruct`（33.0）反超 BM25（30.7）。
- **语料增广收益存在条件边界**：在 top-5 BM25 下，语料增广使短题 EM 提升 8.18 个百分点（75.80 → 83.98），而开放题加权召回仅提升 1.73 个百分点（25.52 → 27.25）；不能将此类条件限定结果外推为“稀疏检索在所有深度研究代理中普遍优于稠密检索”。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：开放题标准集来自两篇种子及其共同引用而非专家穷尽检索，未列入集合的有效论文记零且指标不惩罚额外无关论文；短题 EM 允许目标混在长引用列表中，不等同于答案质量；索引编码近全文而代理仅见标题摘要，解析与可见度均构成变量；SearchR1 自然语言查询补充实验仍显示短题 BM25 更优，关键词查询假说尚非因果定论。
- **来源内部差异**：问题由 `GPT-5-mini` 生成，原文未见专家亲自编写或全面人工验证协议，不能称作“1,200 条专家问题”；摘要与结论泛称 BM25 领先约 30%，与表 2 开放题反转矛盾；“20 万论文”仅为概括数字；关键词提示中的 `content[:20000]` 未指明字符或 token；关于 BrowseComp-Plus 前缀编码的解释仅属跨论文假说。
- **未覆盖缺口与下一步**：精确率评估、人工完备化标准集与配对查询改写干预尚未覆盖；下一步应固定可见文本与预算，对查询表述做配对干预，人工扩充开放题金标并同步报告精确率与论文实体规范化规则。
<!-- EVIDENCE:limitations:END -->

相关基准：[autoresearchbench](autoresearchbench.md) · [scholarquest](scholarquest.md)
