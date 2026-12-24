# MultiHop-RAG：检索并组合多篇新闻证据

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2024-01` · [原始来源](https://arxiv.org/abs/2401.15391)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](multihop-rag.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/multihop-rag.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · ↗ 过渡 (Transition) · `2024-01†` |
| **核心考察** | 在 RAG 流程中检索多份支撑证据并完成多跳推理。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `语料状态与反馈` · `文档与语料库` · `代码与研究仓库` · `回答质量` · `检索质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2401.15391) · [💻 代码](https://github.com/yixuantt/MultiHop-RAG) · [📊 结构化结果 JSON](../data/results/multihop-rag.json) · [📚 引用 396](https://www.semanticscholar.org/paper/4e71624e90960cb003e311a0fe3b8be4c2863239) |
| **相关评测** | [MC-Search](mc-search.md) · [HotpotQA](hotpotqa.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [MuDABench](mudabench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/multihop-rag-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/multihop-rag-light.svg" />
  <img alt="MultiHop-RAG 主轨道成绩对比图（Paper-reported Hits@10）" src="../assets/charts/multihop-rag-light.svg" width="100%" />
</picture>

<sub>Paper-reported Hits@10 · 10 条已记录结果 · 4 个骨干模型 · 已记录最佳：0.7467（voyage-02 + bge-reranker-large） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/multihop-rag.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：全文第 1–6 节、局限及附录 A–B 的生成提示与例子；表 5–6 和图 3 经图像核对。
- **主来源版本**：[v1,2024-01-27](https://arxiv.org/pdf/2401.15391v1)
- **官方评估代码核验**：[2d0ecc32da99dc32bc60d76ba991a72af5a09d4b](https://github.com/yixuantt/MultiHop-RAG/blob/2d0ecc32da99dc32bc60d76ba991a72af5a09d4b/evaluate.py#L7-L56)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：与 HotpotQA 的维基百科多跳问答相比，MultiHop-RAG 换成较新的新闻语料，并显式分开检索质量与给定证据后的生成表现。
- **测量坐标变化**：在延续跨文档证据组合的同时增加了时间题与无答案条件；由于语料与分母不同，不能把分数提升视为对前代基准的直接胜出。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

MultiHop-RAG 以跨新闻文档的多跳检索与证据组合为核心测量对象。

- **测量对象与构造**：从 609 篇 2023 年新闻中提取事实，由 GPT-4 改写为无歧义主张，通过实体或主题桥接 2–4 条证据生成问题，再用 UniEval 与 GPT-4 核查。
- **题型构成**：全部 2,556 题覆盖推断、比较、时间推理以及 301 道无答案题。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 5 与表 6 时，必须固定语料时间窗、切块与重排管线，以及论文与代码之间的指标口径差异。

- **语料与分母**：609 篇新闻发表于 2023-09-26 至 2023-12-26；2,556 题含 301 道无答案题，检索评测仅使用 2,255 道非空题。
- **评测协议与控制**：LlamaIndex 将文本切分为 256 词元块；普通检索取前 K 块，重排流程先取前 20 块再用 `bge-reranker-large` 重排；生成器接收 `voyage-02` 检索并重排后的前 6 块，上下文上限 2,048 词元。GPT-4 引用版本为 `gpt-4-1106-preview`，Mixtral 为 `8x7B-Instruct`。
- **指标口径差异**：论文将 `Hits@k` 定义为标准证据找回比例，而官方最早公开评估代码按查询统计“至少命中一条”；表 5 实际采用哪种实现尚未核实。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一检索器重排前后

2255 道非空题；表5原报 Hits@k，单位 0–1。论文与代码的指标定义存在未解决差异；重排使用前20候选。

| 检索流程 | Hits@10 | Hits@4 |
|---|---|---|
| voyage-02 | 0.6506 | 0.4619 |
| voyage-02+bge-reranker-large | 0.7467 | 0.6625 |

事实来源：表 5 · [论文](https://arxiv.org/pdf/2401.15391v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 回答结果：分母不同

答案准确率（0–1）；检索条件分母为全部 2556 题，标准证据条件为 2255 道非空题，因此两列不是严格配对的检索损失。

| 模型 | 检索证据（全部 2556 题） | 标准证据（2255 道非空题） |
|---|---|---|
| GPT-4 | 0.56 | 0.89 |
| Mixtral-8x7B-Instruct | 0.32 | 0.36 |

事实来源：表 6，节 4.2 · [论文](https://arxiv.org/pdf/2401.15391v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **分母不对称限制归因**：检索与给定证据推理均存在缺口，但 GPT-4 从 0.56 到 0.89 同时包含了样本分布变化（全部 2,556 题对 2,255 道非空题），不能全部归因于检索损失。
- **指标边界**：表 5 数字仅保留为论文报告指标，在实现差异未消解前不能直接解释为证据覆盖率或完整证据链成功率。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：单题最多 4 条证据、以短答案为主、生成器参与验题，且新闻新鲜度仅相对当时模型成立；生成答案判分规则、解码参数及完整回答提示均未充分披露。
- **协议不对称与来源差异**：检索回答（2,556 题）与标准证据回答（2,255 题）存在明确的协议不对称，表 6 称 ChatGPT 但未给明确日期版本；最早公开的[评估代码](https://github.com/yixuantt/MultiHop-RAG/blob/2d0ecc32da99dc32bc60d76ba991a72af5a09d4b/evaluate.py#L7-L56)（2024-03-15，2d0ecc3）将任一金标事实在检索块中的子串匹配记为查询命中，因首发仓库未含该评估器，无法反推表 5 的实际实现。
- **未覆盖缺口与下一步**：当前结果缺少配对分母与统一指标实现；下一步应在同一非空题集与同一预算上重做检索与金标对照，并公开完整判分代码。
<!-- EVIDENCE:limitations:END -->

相关基准：[hotpotqa](hotpotqa.md) · [agenticragtracer](agenticragtracer.md)
