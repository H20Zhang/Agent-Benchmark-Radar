# LeanExplore Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2612.00494v1)<br>
> **Lean Finder — Test MRR@10: 83.4%** (4 款公开发布托管引擎最高（±1.2，Success@10 达 92.6%）)；**LeanSearch — Test MRR@10: 73.6%** (公开发布托管引擎第二（±1.4）；未发布开发版 Lumen 在独立对照轨道为 92.5%)<br>
> <sub>表6：LeanExplore Bench 全部 2,560 道测试查询（四类各 640 题等权平均），所有目标声明均限定于 2026 年 1 月已存在的 Mathlib 声明，经 Claude Opus 5.5 盲评入池扩充多答案标准并报告 MRR@10（%）与 95% bootstrap 区间；覆盖 4 款公开托管引擎及 2 项独立对照。<em>全部多答案扩充标注由单一 LLM（Claude Opus 5.5）完成且尚未人工复核，各托管引擎索引的 Mathlib 版本并不一致，且 Lumen 为作者开发集调优未发布版本不可与托管引擎混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](leanexplore-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/leanexplore-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 在 3,200 道 Lean 4 Mathlib 声明检索查询（开发集 640 / 测试集 2,560，覆盖名称关键词、自然语言、形式化语句与证明状态、真实 Zulip 提问四类九种形态）上，通过引擎无关 CLI 与多答案入池评审评估形式化数学检索器。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `文档与语料库` · `代码与研究仓库` · `检索质量` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.00494v1) · [💻 代码](https://github.com/lean-explore/lean-explore-bench) · [📦 数据](https://huggingface.co/datasets/project-numina/lean-explore-bench) · [🏆 榜单](https://www.leanexplore.com/research/benchmark) · [📊 结构化结果 JSON](../data/results/leanexplore-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/bed09d9171f2ce6761b366a090360ab533650cf8) |
| **相关评测** | [Bright-Pro](bright-pro.md) · [MC-Search](mc-search.md) · [EnterpriseRAG-Bench](enterpriserag-bench.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/leanexplore-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/leanexplore-bench-light.svg" />
  <img alt="LeanExplore Bench 主轨道成绩对比图（Test MRR@10 (%)）" src="../assets/charts/leanexplore-bench-light.svg" width="100%" />
</picture>

<sub>Test MRR@10 (%) · 11 条已记录结果 · 已记录最佳：83.4%（Lean Finder） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/leanexplore-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部章节、四类九种查询构造与 2026 年 1 月 Mathlib 存在性约束、Claude Opus 5.5 盲评入池多答案协议、表 6 测试集主结果、图 1 Success@k 与第 5 节偏差分析，并核对公开 Apache-2.0 CLI 仓库、CC BY 4.0 Hugging Face 数据集及官方排行榜网页；未复现实验。

[arXiv:2612.00494v1](https://arxiv.org/html/2612.00494v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

LeanExplore Bench 以**形式化数学库（Lean 4 Mathlib）的异构查询声明检索（Formal-Math Declaration Retrieval）**为核心测量对象，面向定理证明智能体与数学家在大型形式化库中定位可用引理的真实痛点。

- **测量对象与构造**：基准包含 3,200 道查询（640 道开发集用于系统调优，2,560 道保留测试集用于最终报告），均衡划分到 4 个各 800 题（测试集各 640 题）的子集、覆盖 9 种真实查询形态：（1）**Names and keywords**（记忆模糊的声明名、碎片关键词）；（2）**Natural language**（非形式化数学描述）；（3）**Formal**（完整 Lean 类型签名与中间证明状态 goal state）；（4）**Real questions**（提取自真实 Lean Zulip 社区求助帖并经清洗，平均每题含 2.4 个等价或适用声明）。所有基准目标声明均强制限定在 2026 年 1 月已存在于 Mathlib 的集合中，避免因引擎索引时间不同导致新定理不可检。
- **相比既有基准**：与聚焦通用科学/编码检索的 [BRIGHT](bright.md) 或化学专利检索 [ChemCLIR-Bench](chemclir-bench.md) 不同，LeanExplore Bench 是首个覆盖九种查询模态并采用信息检索经典入池（pooling）方法构建多答案标准的公开 Lean 4 检索基准；作者通过五套引擎盲评入池在 1,253 道测试题上新增 2,026 个合法答案，实证单标准答案键会系统性低估公开托管引擎 8–12 个 MRR@10 百分点。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

官方 Apache-2.0 工具包提供引擎无关的 JSONL 评测接口（`leb score`、`leb-build pool`），允许任何离线检索器或在线搜索服务直接提交前 10 条候选声明列表进行复现，但**必须把 4 款公开托管引擎与两项对照臂严格分轨**。

- **评测协议与控制**：主指标为 2,560 道测试查询四类等权平均的 **MRR@10（%）**（将前 10 结果中首个达到 2 级或 3 级相关的声明计为 `1/n`），辅以 Success@1、Success@10 与 10,000 次非参数 bootstrap 95% 置信区间。除初始标准答案外，作者把 4 款公开托管引擎（2026-11-11 至 11-28 实测）与开发版 Lumen 的前 10 返回匿名合并，交由 Claude Opus 5.5 统一补标等价声明。
- **比较边界**：表 6 中 **Lumen** 为作者在 640 题开发集上调优的未发布多阶段管线（`Qwen3-Embedding-8B` + BM25 + LightGBM + `Qwen3-Reranker-4B` + 闭源 `Jev 1.14.0`），且其索引直接包含前三类合成查询生成时所见的 LeanExplore 声明描述，存在显著描述词面重叠优势（在无该重叠的 Real Questions 子集上仍领先但差距收窄）；**BM25** 未参与额外答案入池评审，分数仅为严格下界。因此我们的结构化结果主轨道仅纳入 4 款条件齐平的公开托管引擎，将 Lumen 与 BM25 单独放入参考辅轨。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表6：LeanExplore Bench 测试集（2,560 题，四类各 640 题等权平均）的 MRR@10（%）及 95% bootstrap 半宽（10,000 次重采样）；4 款公开发布托管引擎与开发版 Lumen 均参与 Claude Opus 5.5 盲评入池，BM25 未入池仅作下界参考。

| 系统 | 类型 | Names & Keywords (%) | Natural Language (%) | Formal (%) | Real Questions (%) | Benchmark Score (%) |
|---|---|---|---|---|---|---|
| Lean Finder | 托管引擎 | 83.0 ± 2.5 | 92.7 ± 1.6 | 92.1 ± 1.8 | 66.0 ± 3.3 | 83.4 ± 1.2 |
| LeanSearch | 托管引擎 | 74.6 ± 2.8 | 82.5 ± 2.3 | 79.5 ± 2.5 | 57.7 ± 3.3 | 73.6 ± 1.4 |
| Octo Search | 托管引擎 | 70.3 ± 2.9 | 75.2 ± 2.7 | 70.9 ± 2.8 | 51.7 ± 3.4 | 67.0 ± 1.5 |
| LeanExplore | 托管引擎 | 66.6 ± 2.9 | 63.2 ± 3.0 | 27.6 ± 2.7 | 36.2 ± 3.3 | 48.4 ± 1.5 |
| Lumen | 开发对照 | 94.0 ± 1.5 | 97.5 ± 1.0 | 97.3 ± 1.1 | 81.2 ± 2.7 | 92.5 ± 0.9 |
| BM25 | 下界对照 | 42.6 ± 3.3 | 21.8 ± 2.6 | 46.4 ± 3.0 | 14.8 ± 2.4 | 31.4 ± 1.4 |

在 4 款公开托管引擎中，排名在全部四个子集上完全一致（相邻差距均超 95% 置信区间）：Lean Finder 以 83.4 ± 1.2% 居首（Success@1 77.8%，Success@10 92.6%），LeanSearch（73.6 ± 1.4%，Success@1 62.8%，Success@10 91.3%）与 Octo Search（67.0 ± 1.5%）分列二三位，而仅靠自然语言描述嵌入的 LeanExplore 在形式化语句子集上跌至 27.6%，甚至低于词法基线 BM25（46.4%）。所有系统在真实 Zulip 提问子集上均大幅下滑（64/640 题全部四款托管引擎前 10 均未命中），即便未发布开发版 Lumen 也降至 81.2%。

[arXiv:2612.00494v1](https://arxiv.org/html/2612.00494v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

LeanExplore Bench 填补了形式化数学声明检索缺乏标准化多答案评测的空白，但单 LLM 入池标注、托管索引版本差异与查询生成同源偏置限定了当前分数的解释边界。

- **边界与混杂**：全部新增 2,026 个多答案标签均由单一模型（Claude Opus 5.5）生成且尚未经过数学专家人工抽检复核，存在裁判偏误与对新提交引擎（未参与原池构建）的入池不公平风险；前三类合成查询生成时参考了 LeanExplore 声明描述，天然偏向共享同源描述的 Lumen；在 Real Questions 子集上，部分早期 Lean Zulip 讨论则可能落入 Lean Finder 未公开训练语料；各托管服务索引的 Mathlib 快照并不一致（Octo Search 7.4%、LeanSearch 7.0%、Lean Finder 3.9% 的返回结果落于 2026 年 7 月语料之外）；此外，Lumen 最终重排阶段依赖闭源 `Jev 1.14.0` 且数据集中不含“库中无对应定理”的拒答查询。
- **未覆盖缺口与下一步**：当前评测止步于声明排序 MRR@10，尚未检验检索结果接入端到端自动定理证明器（ATP）闭环后对证明成功率的真实贡献；下一步控制应引入数学家对多答案池的盲审抽检、为新提交系统提供标准化增量入池补标流程、增设无解拒答测试集，并在固定单一 Mathlib 版本快照上对比完全开源的神经/混合检索管线。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.00494v1](https://arxiv.org/html/2612.00494v1) · [GitHub](https://github.com/lean-explore/lean-explore-bench) · [Hugging Face Dataset](https://huggingface.co/datasets/project-numina/lean-explore-bench) · [Leaderboard](https://www.leanexplore.com/research/benchmark)
