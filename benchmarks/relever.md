# RELEVER

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-12` · [原始来源](https://arxiv.org/html/2612.19826v1)<br>
> **ColBERTv2 (110M, late-interaction) — Precision@R: 0.245** (一阶段最高（nDCG@10 0.375；最优稠密模型 Qwen3-Emb-8B 仅 0.203）)；**Qwen3-Reranker-8B + instr. — Mean Precision@R (top-500): 0.292** (18 款检索器二阶段重排均值最高（单条最强流水线 0.355）)<br>
> <sub>表2：RELEVER 1,029 道有正例查询与 108 万维基段落（P@R 在 1,007 道精确收敛查询上计算），覆盖 18 款开源检索器与 10 款二阶段重排器。<em>查询由 GPT-5.4 合成、池化标签来自单一 GPT-5.2 裁判（留出人类一致率 95% / κ=0.889），且限于英语维基单段落现存/已完成关系。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](relever.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/relever.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-12` |
| **核心考察** | 以 1,100 道开放关系查询、108 万英语维基百科段落与 224 万条经人类验证的池化相关性标签评测精确关系证据检索，揭示最强检索器 ColBERTv2 的 P@R 仅 0.245 且 MTEB/RTEB 通用榜排名完全失效。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `可靠性与鲁棒性` · `文档与语料库` · `检索质量` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.19826v1) · [💻 代码](https://github.com/airbagdeer/Relever) · [📦 数据](https://huggingface.co/datasets/deer2222/RELEVER) · [📊 结构化结果 JSON](../data/results/relever.json) · [📚 引用 1](https://www.semanticscholar.org/paper/1bcd5a12d6062d586597cd463408fca781d2855c) |
| **相关评测** | [EnterpriseRAG-Bench](enterpriserag-bench.md) · [SpreadRAG](spreadrag.md) · [MERRIN](merrin.md) · [T²-RAGBench](t2-ragbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/relever-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/relever-light.svg" />
  <img alt="RELEVER 主轨道成绩对比图（Precision@R）" src="../assets/charts/relever-light.svg" width="100%" />
</picture>

<sub>Precision@R · 44 条已记录结果 · 已记录最佳：0.245（ColBERTv2 (late, 0.11B) / ColBERTv2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/relever.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 7 节、局限性声明与附录 A–O（含表 1 数据统计、表 2 十八款检索器主结果、表 3 假阳性归因、表 4 与表 17 十款重排器结果、表 5 查询自然度、表 8 RTEB 相关性、表 9–10 人类裁判一致性与表 14 召回扫频），并核验官方 GitHub 代码与 Hugging Face 数据集在线可访问；未独立复现实验。

[arXiv:2612.19826v1](https://arxiv.org/html/2612.19826v1) · [Official code](https://github.com/airbagdeer/Relever) · [Hugging Face dataset](https://huggingface.co/datasets/deer2222/RELEVER)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

RELEVER（RELation EVidence Retrieval）以**大规模非结构化文本中的精确关系证据检索（Relation Evidence Retrieval）**为测量对象，要求系统不再停留在主题相似度匹配，而是从百万级段落语料中详尽召回所有明确断言三元组关系 `r(x, e)`（动态实体类型 `t` 的具体实例 `x` 与锚定实体 `e` 之间成立且方向正确的事实关系 `r`）的段落，并排除高词法重叠但未断言该关系的强干扰段落。

- **查询形式与五条严格 NLI 相关性准则**：系统仅接收自然语言单句查询（如“Technology companies partnered with NVIDIA.”），底层对应开放词表三元组 `(t, r, e)`；由 `GPT-5.4` 覆盖 30 个领域合成并经两阶段去重得到 1,100 条查询（含 619 种独特关系、777 种动态实体类型、893 个锚定实体；200 题人工自然度评估中 60.4% 被评为真实信息需求、机器归因率仅 22%，与人类编写的 MoNaCo 20% 相当）。段落判定采用五重严格合取标准（表 18）：具体实例归属（Type Instantiation）、锚定实体落地（Anchor Grounding）、显式关系蕴含（Relational Entailment）、关系方向正确（Directionality）以及已完成或当前成立的事实性（Epistemic Factuality，排除计划、假设、否定或已终止关系）。
- **相比既有基准**：相比侧重主题相关性的 [BEIR](beir.md) 与 MTEB/RTEB、侧重单答案溯源的 [KILT](kilt.md)、以及侧重推理链路但非全集关系检索的 [BRIGHT](bright.md) 与 [SpreadRAG](spreadrag.md)，RELEVER 首次把“动态类型实例化 + 开放关系断言 + 全集高精度召回（Precision@R）”合并到 108 万段落规模，并证明通用检索榜排名（MTEB `ρ=+0.07`、RTEB `ρ=+0.14`）完全无法预测精确关系证据检索能力。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

RELEVER 采用两阶段挖掘建库 + 18 模型全覆盖池化 + 经人类金标校准的批量 LLM 裁判，消除未评审假阴性偏差，并在第二阶段系统评估 10 款跨架构重排器。

- **语料构造与全覆盖池化**：从英语维基百科段落快照出发，用 BM25 与 SPLADE 同时以自然语言查询及实例化示例句挖掘候选并取并集，形成统一的 1,080,071 段落共享语料库（BM25 与 SPLADE 因参与建库被排除在主排名外，附录 L 另列参考值 0.218 与 0.335 nDCG@10）。评测集纳入 2026-06-03 快照中 MTEB/RTEB 英语榜前十开源稠密模型（去重后 16 款，0.6B–14B）及 2 款延迟交互模型（`ColBERTv2` 110M 与 `jina-v4` 延迟交互模式 3.9B），所有模型在全语料上执行精确相似度/MaxSim 搜索，仅输入查询句。池化汇总全部 18 系统 top-500 得到 2,180,641 对，并对高正例查询执行迭代扩展池化新增 58,878 对（总计 2,239,519 对、144,514 正例，正例率 6.5%），使 1,029 道有正例查询中 1,007 道达到精确 `P@R`，且全部 18 系统的 top-500 均 100% 经裁判标注。
- **裁判验证与错误剖析**：在 11 种裁判配置对比中选定修订提示后的 `GPT-5.2 (medium)`，在 100 对留出人类金标上达到 95.0% 一致率（`Cohen's κ=0.889`，与第二位人类标注者一致率 86.0%/`κ=0.71`，持平人-人一致率 87.0%/`κ=0.73`）。表 3 进一步对 `ColBERTv2` 与 `ICT-Querit-v1` 的 17,310 条独有 top-10 假阳性进行三元存在性（`t, r, e`）拆解，证实 70–80% 假阳性缺失至少一个必需成分，而在 `ColBERTv2` 假阳性中高达 29.8% 三成分齐备却发生**语义论元错绑**（例如段落分别提及“Wiwynn partnered with IBM”和“NVIDIA GPU”，却错误将合作关系绑到 NVIDIA）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：RELEVER 全部 1,029 道有正例查询（共 1,080,071 篇英语维基百科段落、2,239,519 对由人类验证 GPT-5.2 裁判标注的池化相关性标签；其中 P@R 在 1,007 道扩展池收敛查询上精确计算），在全语料精确检索设置下报告 18 款开源检索器（16 款 MTEB/RTEB 头部稠密模型与 2 款延迟交互模型）的宏平均 nDCG@10、P@10、P@R、MRR 与 R@500（范围 0–1，越高越好）。

| 模型 | nDCG@10 | P@10 | P@R | MRR | R@500 |
|---|---|---|---|---|---|
| ColBERTv2 | 0.375 | 0.345 | 0.245 | 0.547 | 0.687 |
| jina-v4 (late) | 0.346 | 0.322 | 0.242 | 0.519 | 0.716 |
| ICT-Querit-v1 | 0.316 | 0.294 | 0.197 | 0.479 | 0.577 |
| Qwen3-Emb-8B | 0.304 | 0.286 | 0.203 | 0.458 | 0.582 |
| Qwen3-Emb-4B | 0.298 | 0.280 | 0.192 | 0.448 | 0.534 |
| jina-v5-omni-small | 0.288 | 0.267 | 0.183 | 0.447 | 0.539 |
| MoD-Embedding | 0.280 | 0.260 | 0.184 | 0.439 | 0.539 |
| Octen-4B | 0.271 | 0.252 | 0.181 | 0.432 | 0.550 |
| jasper-en-vl-v1 | 0.271 | 0.248 | 0.186 | 0.442 | 0.577 |
| Jasper-TC-600M | 0.253 | 0.233 | 0.162 | 0.416 | 0.500 |
| Octen-8B | 0.251 | 0.234 | 0.173 | 0.412 | 0.549 |
| Octen-0.6B | 0.247 | 0.225 | 0.159 | 0.410 | 0.481 |
| F2LLM-v2-8B | 0.227 | 0.204 | 0.141 | 0.397 | 0.444 |
| F2LLM-v2-4B | 0.218 | 0.196 | 0.136 | 0.383 | 0.429 |
| F2LLM-v2-14B | 0.217 | 0.196 | 0.143 | 0.384 | 0.454 |
| QZhou-Embedding | 0.205 | 0.192 | 0.122 | 0.354 | 0.369 |
| LGAI-Emb-Preview | 0.187 | 0.177 | 0.146 | 0.324 | 0.492 |
| jina-v5-text-small | 0.109 | 0.103 | 0.073 | 0.207 | 0.265 |

全部 18 款前沿检索器均遭遇严峻前沿上限：表现最佳的竟是仅 110M 参数的延迟交互模型 `ColBERTv2`（`P@R=0.245`、`nDCG@10=0.375`、`R@500=0.687`），与 `jina-v4 (late)`（`P@R=0.242`、`nDCG@10=0.346`、`R@500=0.716`）包揽全部指标前两名，显著超越所有 16 款高达 14B 参数的稠密模型（`p<=0.002`）。同骨干对照中，`jina-v4` 延迟交互模式比其单向量稠密模式（0.229）高出 `+0.117 nDCG@10`（`p<10^-41`），而稠密家族参数扩容不具单调收益（`F2LLM-v2` 从 8B 扩至 14B 显著退化、`Octen-8B` 落后于 `Octen-4B` 且 RTEB 第一名 `Octen-8B` 在 RELEVER 跌至第 11 名）。即便在第二阶段对每个检索器的 top-500 施加 10 款主流重排器（表 4），最强的任务指令增强 `Qwen3-Reranker-8B + instr.` 也仅把 18 检索器均值 `P@R` 从 0.170 提至 **0.292**（单条最强流水线 0.355，均值 `nDCG@10` 从 0.259 升至 0.514），远低于首阶段 `R@500` 召回上界（0.687–0.716），且 33M `ms-marco-MiniLM`（0.232）已追平 2.5B `bge-v2-gemma`（0.232）。

[arXiv:2612.19826v1](https://arxiv.org/html/2612.19826v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

RELEVER 首次把精确关系证据检索做成百万级段落、人类校准裁判的可复现基准，但合成查询、池化相对性、单语百科语料与严格单段事实定义仍构成主要边界。

- **边界与混杂**：1,100 道查询由 `GPT-5.4` 合成并排除了唯一性一对一关系（如 `authored by`、`born in`），未能覆盖真实分析师日志中的复合多关系与时空限定查询；真值标签来自单一闭源裁判 `GPT-5.2 (medium)`，在 6.5% 低正例率下 124 条人类负例对假阳性率的置信区间较宽（0.4%–5.7%，对应正例精度估计约 0.80）；池化评估对未入池的新系统存在未评审低估偏差，且 22 道超高正例查询（如 `R_q>=3,176`）因扩展池未收敛未计入 `P@R`；语料限于英语维基百科单段落，跨段共指证据与已终止/否定关系（对反事实核查或情报演变分析很关键）均被标记为负例。
- **未覆盖缺口与下一步**：当前评测尚未覆盖多轮交互式/代理式关系检索、跨段落关系证据串联、带时效状态修饰的关系检索（如“已终止合作”）以及新闻/财报/专利等非维基领域语料；下一步控制应引入具备显式论元绑定监督的延迟交互与关系感知检索器，并在固定延迟预算下比较代理式多步查询改写与二阶段指令重排。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.19826v1](https://arxiv.org/html/2612.19826v1) · [GitHub](https://github.com/airbagdeer/Relever) · [Hugging Face](https://huggingface.co/datasets/deer2222/RELEVER)
