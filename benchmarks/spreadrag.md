# SpreadRAG

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-09` · [原始来源](https://arxiv.org/html/2612.14861v1)<br>
> **Nemotron-3-Embed-1B — High-Spread Recall@20 (0–1): 0.456** (8 款原生稠密编码器最佳（低分散度 0.953，降幅 0.497）)；**QD (7 sub-q) · Qwen3-Embedding-4B — High-Spread Recall@20 (0–1): 0.628** (表1 多查询接口干预最佳（7 次全库检索，非等算力对照）)<br>
> <sub>表3：SpreadRAG 全部 31,089 题 × 369,281 段精确全库打分，8 款原生单向量稠密编码器在高证据分散度（顶部双十分位）的 Recall@20（0–1）。<em>查询生成、双侧标签审计与下游主张裁判均使用 Qwen3.5/3.6-27B 且尚未附人工复核子集，多查询 QD(n) 未与单向量等算力对齐。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](spreadrag.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/spreadrag.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-09` |
| **核心考察** | 以 31,089 道双侧审计多跳查询与 369,281 段维基语料，围绕真值证据球冠最小角半径“证据分散度”压力测试多证据 RAG 检索的单向量覆盖瓶颈。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `可靠性与鲁棒性` · `文档与语料库` · `回答质量` · `检索质量` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.14861v1) · [📦 数据](https://huggingface.co/datasets/Sahngmin/SpreadRAG) · [📊 结构化结果 JSON](../data/results/spreadrag.json) · [📚 引用 0](https://www.semanticscholar.org/paper/dc35dce3cf69b22f5677c57d23d5a0b2f34ed285) |
| **相关评测** | [EnterpriseRAG-Bench](enterpriserag-bench.md) · [MERRIN](merrin.md) · [T²-RAGBench](t2-ragbench.md) · [MC-Search](mc-search.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/spreadrag-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/spreadrag-light.svg" />
  <img alt="SpreadRAG 主轨道成绩对比图（High-Spread Recall@20）" src="../assets/charts/spreadrag-light.svg" width="100%" />
</picture>

<sub>High-Spread Recall@20 · 20 条已记录结果 · 3 个骨干模型 · 已记录最佳：0.456（Nemotron-3-Embed-1B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/spreadrag.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部正文章节与附录（含证据分散度球冠最小角半径形式化、三阶段构造与双侧标签审计、表 1 检索接口干预、表 2 下游必答主张覆盖率、附录表 3 八款原生稠密编码器高/低分散度 Recall@20 与 nDCG@20、稀疏与稠密交叉对比、20K→369K 干扰项扩容与微调实验），并核验官方 Hugging Face 公开数据集在线可访问；未独立复现实验。

[arXiv:2612.14861v1](https://arxiv.org/html/2612.14861v1) · [Official HF dataset](https://huggingface.co/datasets/Sahngmin/SpreadRAG)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

SpreadRAG 以**多证据检索中的几何分散度瓶颈（Evidence Spread）**为测量对象，形式化并隔离了一个单向量稠密检索器长期被聚合 Recall@K 掩盖的结构性难题：当一道多跳查询所需的全部真值段落散布在嵌入空间的不同语义方向上时，单个查询向量必须覆盖的最小球冠角半径越大，固定 Top-K 预算下就越容易被海量干扰段落挤占。

- **测量对象与三阶段受控构造**：作者将查询 $q$ 的**证据分散度 $\rho(\mathcal{E}_q)$** 定义为嵌入单位球面上包围全部 $m$ 段真值段落的最小球冠角半径（通过真值嵌入凸包最小范数点求解）。针对既有基准高分散度样本极度稀疏的缺陷，SpreadRAG 基于 `20231101.en` 英文维基百科快照构建了包含 **31,089 道审计查询**与 **369,281 段规范化去重语料**的受控压力测试集，每题要求来自不同维基条目的 $m \in \{2,\dots,7\}$ 段互补证据（均值 `4.24`）：（1）先按 `Qwen3-Embedding-4B` 结合随机抽样与高分散度挖掘在每个证据数 $m$ 内分层抽取 `69,459` 组候选证据集（覆盖约 `2°–64°`，全过程不参考查询文本与检索成败）；（2）用 `Qwen3.5-27B` 将固定证据集自然融合为单一连贯信息需求并过滤机械拼接问句；（3）由 `Qwen3.6-27B` 执行**双侧标签审计**——同时排查同条目未标注有效替代段落（假阴性）与无支持/实例冲突段落（假阳性），任何报错样本直接丢弃而非修补以保持构造期几何不变，最终留存 `31,089` 题并公开每题分散度标注。
- **相比既有基准**：相比 [HotpotQA](hotpotqa.md)、[MultiHop-RAG](multihop-rag.md)、MuSiQue 与 FanOutQA 等自然分布多跳数据集（在 `ρ ≥ 55°` 区间几乎为空且分散度与证据数量强混杂），以及面向单步代理查询的大规模首段召回基准 [Q2D-Web](q2d-web.md) 和推理密集检索基准 [BRIGHT](bright.md)，SpreadRAG 首次在**固定每个证据数 $m$** 的条件下实现从紧凑到高分散度尾部的稠密覆盖，使研究者能区分“模型表达弱”“证据条数多”与“单向量接口几何覆盖上限”三种截然不同的失败机制。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SpreadRAG 在全量精确打分前提下系统横向评估 8 款主流稠密编码器、2 款稀疏检索器以及查询分解、交叉编码器重排、对比微调与下游回答生成，并采用留一模型分箱等去循环控制防止自证偏差。

- **评测协议与控制**：全部实验在 **31,089 题 × 369,281 段**固定语料上执行精确全量内积排序（不使用 ANN 近似索引以消除近似误差）。主实验评估 `Nemotron-3-Embed-1B`、`EmbeddingGemma-300M`、`LFM2.5-350M`、`Arctic-Embed-L`、`E5-Mistral-7B` 及 `Qwen3-Embedding`（0.6B/4B/8B）共 8 款稠密编码器；为排除“按某模型自身空间构造导致偏置”，表 3 按各自嵌入空间的分位数分箱，图 6 的稠密 vs. 稀疏对比采用**跨模型留一平均分散度分箱**（任何稠密模型均不由自身几何分箱），且附录图 9 证实跨编码器控制 $m$ 后的分散度秩相关普遍极高。
- **干预与下游归因**：在 `Qwen3-Embedding-4B` 上对比单向量 `Dense`、`Dense+Rerank`（Top-100 接 8B 交叉编码器）、`QD(3)`/`QD(7)` 子查询最大分数融合（注明执行 $n$ 次全库检索、非等算力对照）及 `70/10/20` 分层划分上的 LoRA/全量多正例对比微调；另在 20K→369K 仅增采样干扰项（保留全部真值）的 18 倍扩容实验中测算干扰竞争放大效应；下游用 `Qwen3.6-27B` 与 `Gemma-4-31B-it`（Top-10 检索、Closed Book 与 Gold Context 确定性解码）配合固定 `Qwen3.6-27B` 必答主张软匹配裁判，测算检索缺失向生成遗漏的传导比例。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：SpreadRAG 全部 31,089 道双侧审计多跳查询与 369,281 段英文维基百科语料（每题 m∈{2,…,7} 段跨条目证据），8 款原生稠密编码器采用各自原生池化与查询/文档模板对全库精确内积打分（无 ANN 近似误差）；Low 与 High 分别为各模型自身嵌入空间下最低与最高两个证据分散度十分位，Drop = Low − High（均在 0–1 标度）。

| 编码器 | Recall@20 Low | Recall@20 High | Recall@20 Drop | nDCG@20 Low | nDCG@20 High | nDCG@20 Drop |
|---|---|---|---|---|---|---|
| Nemotron-3-Embed-1B | 0.953 | 0.456 | 0.497 | 0.844 | 0.436 | 0.407 |
| EmbeddingGemma-300M | 0.920 | 0.240 | 0.680 | 0.790 | 0.227 | 0.563 |
| LFM2.5-350M | 0.865 | 0.238 | 0.627 | 0.697 | 0.225 | 0.472 |
| Qwen3-Embedding-4B | 0.938 | 0.236 | 0.702 | 0.803 | 0.222 | 0.581 |
| Qwen3-Embedding-8B | 0.932 | 0.235 | 0.697 | 0.797 | 0.235 | 0.562 |
| Qwen3-Embedding-0.6B | 0.904 | 0.172 | 0.732 | 0.756 | 0.170 | 0.586 |
| Arctic-Embed-L | 0.888 | 0.155 | 0.733 | 0.748 | 0.146 | 0.602 |
| E5-Mistral-7B | 0.583 | 0.067 | 0.516 | 0.443 | 0.060 | 0.383 |

表 3 与正文对照实验给出五项关键量化结论：（1）8 款原生单向量稠密编码器从低分散度到高分散度均出现剧烈崩塌（Recall@20 下跌 `0.497–0.733`），表现最强的 `Nemotron-3-Embed-1B` 高分散度 Recall@20 仍仅 `0.456`，而 8B 规模 `Qwen3-Embedding-8B` 也仅 `0.235`；（2）留一分箱下，稀疏检索器（BM25 仅从 `0.755` 降至 `0.492`，降幅 `0.22–0.26`）在最高分散度区间反超全部稠密编码器（`Qwen3-Embedding-8B` 跌至 `0.228`），MRR@20 对比更悬殊（稀疏跌 `0.009–0.023` 对比稠密跌 `0.18–0.41`）；（3）干扰项从 20K 扩至 369K 时，`Qwen3-Embedding-4B` 低分散度 Recall@10 相对损失仅 `5%`，高分散度却飙升至 `52%`（`Nemotron-3-Embed-1B` `1.3% → 39.0%`）；（4）表 1 显示 Top-100 重排对单向量高分散度几乎无效（`0.236 → 0.246`），全量微调仅将测试集均值 Recall@10 从 `0.527` 提至 `0.560`，而 7 子查询分解 `QD(7)` 直接把高分散度 Recall@20 从 `0.236` 推升至 `0.628`（落差由 `0.702` 收窄至 `0.191`）；（5）表 2 下游生成证实高分散度下必答主张覆盖率从 `0.621–0.673` 跌至 `0.277–0.540`（金标准上下文反升至 `0.895–0.918`），缺失源段落解释了 **93%–97%** 的覆盖率缺口。

[arXiv:2612.14861v1](https://arxiv.org/html/2612.14861v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

SpreadRAG 清晰分离了单向量稠密检索的几何分散度瓶颈与干扰竞争放大效应，但合成查询来源、单一百科语料与多查询非等算力对照仍是外推边界。

- **边界与混杂**：查询由 `Qwen3.5-27B` 基于 `Qwen3-Embedding-4B` 选出的固定段落集合成，再经同家族 `Qwen3.6-27B` 完成双侧标签审计与下游主张覆盖裁判，虽已用外部编码器与留一分箱检验跨模型稳健性，仍缺乏独立人工抽检以量化双侧自动审计的残余标签误差；全部语料局限于 2023 年 11 月英文维基百科段落，不含表格、代码、时变网页或专有企业知识库；构造后分散度与证据数仍存在正相关（`corr(ρ, m) = 0.54`），因此跨方法比较必须坚持在固定 $m$ 分层内进行；表 1 中 `QD(n)` 执行 $n$ 次全库检索且未与单向量或稀疏+稠密混合检索在同等延迟/算力预算下对齐；此外尚未评测 ColBERT 类多向量晚交互检索器或迭代代理搜索循环在高分散度尾部的表现。
- **未覆盖缺口与下一步**：当前评测尚未覆盖多向量晚交互索引、稀疏-稠密混合融合与迭代代理搜索在同等查询延迟预算下的帕累托对比，亦缺少跨领域非维基语料与人工复核子集；下一步控制应在 SpreadRAG 上补测 ColBERT/混合检索与多轮搜索代理的等预算高分散度曲线，并发布经人工双盲核验的黄金验证子集。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.14861v1](https://arxiv.org/html/2612.14861v1) · [Hugging Face](https://huggingface.co/datasets/Sahngmin/SpreadRAG)
