# CRAG：检验时效性、长尾知识与拒答能力

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2024-06 · 论文 v1` · [原始来源](https://arxiv.org/html/2406.04744v1)<br>
> **Copilot Pro — Human-eval Score_h (equal-weighted): 50.6**；**GPT-4 Turbo + Task-3 RAG — Auto-eval accuracy: 43.6%**<br>
> <sub>分别为表 6 商业系统人工评分最佳和表 5 Task-3 基线准确率最佳；两类评分及挑战赛分数不可互换。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](crag.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/crag.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · ↗ 过渡 (Transition) · `2024-06†` |
| **核心考察** | 动态事实、长尾实体，以及网页和知识图谱上的事实型 RAG。 |
| **评测维度** | `相关性与召回` · `实时与变化语料` · `网页与实时搜索` · `回答质量` · `检索质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2406.04744) · [💻 代码](https://github.com/facebookresearch/CRAG) · [📊 结构化结果 JSON](../data/results/crag.json) · [📚 引用 178](https://www.semanticscholar.org/paper/ec1bec009e68a4df478aaf11e3615e5587768990) |
| **相关评测** | [BrowseComp-Plus](browsecomp-plus.md) · [LiveBrowseComp](livebrowsecomp.md) · [MERRIN](merrin.md) · [EvoBrowseComp](evobrowsecomp.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crag-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crag-light.svg" />
  <img alt="CRAG 主轨道成绩对比图（CRAG Score）" src="../assets/charts/crag-light.svg" width="100%" />
</picture>

<sub>CRAG Score · 10 条已记录结果 · 2 个骨干模型 · 已记录最佳：0.309（db3 / Llama 3 8B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/crag.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：全文第 1–6 节及附录 A.1–A.4 的构造、提示、裁判验证和延迟设置；表 5 与图 2 经图像核对。
- **主来源版本**：[v1,2024-06-07](https://arxiv.org/pdf/2406.04744v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较 HotpotQA 与 KILT 常用的静态、库内可答任务，CRAG 增加了时间敏感性、长尾实体、错误前提以及拒答压力，并同时提供网页与知识图谱两类证据。
- **测量坐标变化**：其谱系意义在于把“答得更多”与“错误更多”的风险取舍显式化，而非单纯扩大题量。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

CRAG 将动态事实检索、异构知识源整合与错误惩罚下的拒答决策作为核心测量对象。

- **测量对象与构造**：全部 4,409 题由知识图谱模板与人工网页问答构成，覆盖 5 个领域、8 类问题以及不同的时效性与实体热度切分。
- **三级任务与计分**：基准提供冻结网页与 38 个模拟 API，依次设置 Task 1（5 个网页）、Task 2（加入知识图谱）和 Task 3（扩展至 50 个网页），并将答对、幻觉与弃答分别计分。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

复现或解释 CRAG 成绩时，需严格区分公开测试分母、上下文上限以及自动与人工两套评分协议。

- **分母与上下文控制**：主要自动基线结果使用 1,335 道公开测试题；GPT-4 Turbo 的网页上下文上限为 4,000 token、KG 上下文上限为 2,000 token，实体抽取采用 Llama3-8B-Instruct。
- **评测协议与评分**：自动判分先做精确匹配，再平均 GPT-3.5-turbo 与 Llama3-70B-Instruct 的判定；`Scorea` 为准确率减去幻觉率，而人工 `Scoreh` 对完全正确记 1、可接受记 0.5、缺失记 0、错误记 −1。
- **协议分轨**：商业系统采用人工评测，不应与冻结网页条件下的自动基线直接混排。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 准确率提高不等于风险分提高

1335 道公开测试题，GPT-4 Turbo；前三项为回答比例百分数，Scorea 为准确率减幻觉率的百分点分数；网页上下文 4000 token，KG 2000 token。

| GPT-4 Turbo 条件 | 准确率 | 幻觉率 | 未作答率 | 自动风险分数 |
|---|---|---|---|---|
| 仅语言模型 | 33.5 | 13.5 | 53.0 | 20.0 |
| Task1 | 35.9 | 28.2 | 35.9 | 7.7 |
| Task2 | 41.3 | 25.1 | 33.6 | 16.2 |
| Task3 | 43.6 | 30.1 | 26.3 | 13.4 |

事实来源：表 5，节 5.1 · [论文](https://arxiv.org/pdf/2406.04744v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **准确率与风险敏感分存在核心取舍**：检索让 GPT-4 Turbo 回答了更多问题（准确率由 33.5 升至 43.6），但同时也大幅推高了幻觉率（13.5 升至 30.1），导致 Task 3 的自动风险分 13.4 仍低于闭卷基线 20.0。
- **跨协议不可直接混比**：商业系统成绩与冻结网页自动基线遵循不同评测协议，不能直接排序对照。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：商业系统测试未采用原题目指定的查询时间或冻结检索内容，不能与基线直接排序；模拟 API 也未覆盖真实网页的实时导航过程。
- **来源内部差异**：表 5 的 Task 3 自动风险分记为 13.4，而展示值 `43.6 − 30.1` 等于 13.5，原文未证明由舍入导致，本文保留原文报告值；第 5.2 节中自动与人工评测的“前者／后者”措辞有颠倒，实际设置应以第 4 节、第 5.1 节及附录 A.4 为准。
- **未覆盖缺口与下一步**：实时浏览导航与对齐时间戳的商业对照仍属缺口；下一步应在相同查询时间与相同证据来源下开展对比，并联合报告正确、错误与弃答比例。
<!-- EVIDENCE:limitations:END -->

相关基准：[livebrowsecomp](livebrowsecomp.md) · [mtrag-un](mtrag-un.md)
