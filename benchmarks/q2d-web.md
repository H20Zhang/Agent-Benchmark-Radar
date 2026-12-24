# Q2D-Web：大规模代理改写查询的一阶段检索

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-08` · [原始来源](https://arxiv.org/abs/2609.08887)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](q2d-web.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/q2d-web.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-09-08` |
| **核心考察** | 在生产来源的大规模语料上，测智能体改写查询的文档检索，并区分引用、生产排序与联合标注。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.08887) · [🏆 榜单](https://huggingface.co/spaces/perplexity-ai/q2d-web-leaderboard) · [📊 结构化结果 JSON](../data/results/q2d-web.json) · [📚 引用 4](https://www.semanticscholar.org/paper/6ec7cd479421e66a8393ec0c20f64a748dbc7bfe) |
| **相关评测** | [OntologyBench](ontologybench.md) · [BRIGHT](bright.md) · [BEIR](beir.md) · [KILT](kilt.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/q2d-web-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/q2d-web-light.svg" />
  <img alt="Q2D-Web 主轨道成绩对比图（Full Recall@1000）" src="../assets/charts/q2d-web-light.svg" width="100%" />
</picture>

<sub>Full Recall@1000 (%) · 31 条已记录结果 · 已记录最佳：74.83%（pplx-embed-v2-late-9B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/q2d-web.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

25 页正文第 1–6 节和附录 A 全部阅读，覆盖查询／语料／标签构造、缩库和错误诊断；语料、查询及标签未公开，本次未获得私有数据或执行榜单评测。

[arXiv v1, 2026-09-08](https://arxiv.org/pdf/2609.08887v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比 BrowseComp-Plus 的小规模研究题集与 BEIR 的多领域集合，Q2D-Web 同时放大语料与生产代理改写查询并深化正例池，测量一阶段候选召回而非最终代理回答；其查询驱动语料构造也不同于 ClimbMix“先有独立语料”的路线。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

Q2D-Web 从商业搜索助手九个月流量抽取 69,721 条代理改写查询，构建约 1.9 亿文档规模的一阶段检索评测。

- **测量对象与查询抽样**：样本源自约 2.3 万次用户请求，含 12,365 条主查询与 57,356 条辅助查询；按月分层保留领域／语言分布，去除 PII、重复、短于 3 字符查询及 `site` 等操作符，保留 10 种主要语言。
- **语料并集与三类标签**：取每查询生产检索前 5,000 篇并集，按 5-gram Jaccard ≥ 0.975 去重、保留最长代表并重映射标签，得到约 1.9 亿文档。三套标签分别为代理引用、生产混合重排前 50（均 43.1），以及前两者叠加独立候选池 LLM 相关判定的组合集（每题均值 99.6 正例）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

评测采用短前缀文档编码与私有数据榜单接口，并额外构建 31.7% 缩库供高效排行。

- **评测协议与截断上限**：9 个 2025 年前检索器以 RRF 合并候选，前 500 个未标注文档由 DeepSeek-V4-Flash 严格判是否满足全部查询约束（未报独立人工校准）。13 个评测器含 BM25、10 稠密与 2 后交互模型（神经模型与旧池时间隔离，但 BM25 在两边）；稠密模型用默认指令、仅编码文档前 512 token（后交互查询 32 token），并非完整长文档评测。
- **指标与私有缩库**：主指标为 Recall@1000，辅以 Recall@100 与 nDCG@10。缩库保留全部已标正例并从旧模型 RRF 每题取 1,000 干扰（约 6,030 万文档／31.7%）；语料、查询与标签均私有，仅开放接受开源权重模型的评测榜单。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 深召回与浅排序的不同领先者

69721查询、约1.9亿文档，组合二元相关标签；所有指标×100，逐查询聚合。神经文档输入512token，模型指令按检查点；非最终生成答案成绩。

| 检索器 | Recall@1000 | Recall@100 | nDCG@10 |
|---|---|---|---|
| pplx-embed-v1-4b | 69.11 | 29.82 | 45.84 |
| Nemotron-3-Embed-8B | 68.58 | 30.03 | 47.44 |
| BM25-tantivy | 44.77 | 18.16 | 30.3 |

事实来源：表 3, 全库组合标签列 · [论文](https://arxiv.org/pdf/2609.08887v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 缩库保留排名但抬高绝对召回

同69721查询与组合qrels，指标×100；RRF每题1000干扰、保留全部已知正例，旧模型构造池。此批13模型排名Kendall τb=1，不能保证新模型仍相同。

| 检索器 | 全库Recall@1000 | 31.7%子库Recall@1000 |
|---|---|---|
| pplx-embed-v1-4b | 69.11 | 74.07 |
| Nemotron-3-Embed-8B | 68.58 | 72.79 |
| Qwen3-Embedding-8B | 64.53 | 69.61 |

事实来源：表 3，组合标签 Recall@1000 全库／子库列；节 4.2 · [论文](https://arxiv.org/pdf/2609.08887v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

深召回与浅排序领先者分化，缩库会抬高绝对分值，而 BM25 独有覆盖提示受控融合测试价值。

- **指标与子库分化**：组合标签下 pplx-4B 深召回（69.11）略胜 Nemotron8B（68.58），但浅层 Recall@100 与 nDCG@10 反由 Nemotron 领先，引用标签深召回冠军亦异；31.7% 缩库保持本批模型排序却将 Recall@1000 均值抬高约 5.1 点，不保证绝对无偏或新模型同序。
- **稀疏补充信号**：BM25 总召回最低却贡献最多独有正例，支持开展受控融合实验，但独有覆盖本身尚非已验证融合收益。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

单供应商流量构造、私有数据不可审计及多处表述／算力口径出入限制了外推范围。

- **边界与混杂**：查询由单一供应商代理生成、语料围绕其生产结果构建（非独立网页抽样），私有化虽减污染却阻碍独立审计。排序与严格 LLM 标签各具偏差（同裁判复查 4,000 共享难负例仍有 15.8% 判相关），512 token 前缀截断混入深处证据遗漏；缺置信区间且关联辅助查询非独立用户需求。
- **算力与口径差异**：第 4.2 节称 8 块 H200 约 8 小时，但同段 4B 模型需约 1,500 GPU 小时（理想并行约 187.5 小时），8 小时仅近似适用约 70 GPU 小时小模型。引用集“构造高精度”依赖未验证的“引用即相关使用”假设；时间隔离仅适用神经模型而不含 BM25；确切九个月窗口、生产代理／重排器身份与完整 ANN 参数未披露。
- **未覆盖缺口与下一步**：以用户请求为聚类单位做统计推断、人工抽审多源标签，保留独立检索池并评测全文编码与等成本融合。
<!-- EVIDENCE:limitations:END -->
