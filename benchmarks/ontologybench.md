# OntologyBench：检验多个生物医学条件能否同时满足

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-08` · [原始来源](https://arxiv.org/abs/2609.08174)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ontologybench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ontologybench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-09-08` |
| **核心考察** | 测稠密检索能否满足本体定义的概念、关系及表型合取约束，而不只是找到语义相似文本。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.08174) · [💻 代码](https://github.com/cindyzhangxy/OntologyBench) · [📦 数据](https://huggingface.co/datasets/cxyzhang/OntologyBench) · [📊 结构化结果 JSON](../data/results/ontologybench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/1a2f185b8dc6fc634d02effac33863fe191753b8) |
| **相关评测** | [Q2D-Web](q2d-web.md) · [BRIGHT](bright.md) · [BEIR](beir.md) · [KILT](kilt.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ontologybench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ontologybench-light.svg" />
  <img alt="OntologyBench 主轨道成绩对比图（Phenotype-definition nDCG@10）" src="../assets/charts/ontologybench-light.svg" width="100%" />
</picture>

<sub>Phenotype-definition nDCG@10 · 7 条已记录结果 · 3 个骨干模型 · 已记录最佳：0.864 nDCG@10（Grounding-only fine-tuning） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ontologybench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

正文第 1–8 节、局限／伦理及附录 A–H 全部阅读，覆盖划分审计、完整指标表、评分提示和错误规则；未复现，精确本体版本及错误子集分母仍不足。

[arXiv v1, 2026-09-08](https://arxiv.org/pdf/2609.08174v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比 BEIR／NFCorpus 的文档语义相关性，OntologyBench 通过生物医学本体定义有向关系与多表型交集的相关集合，从主题接近转向结构兼容；但统一词表与跨任务共享关系使其属传导式检索测试，且本体参照享有不同信息约束。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

OntologyBench 基于疾病、表型与基因三大本体构建八项生物医学结构检索任务，核心检验多表型联合约束满足。

- **测量对象与规模**：基于 MONDO 的 6,611 疾病、HPO 的 8,253 表型与 HGNC／NCBI 的 2,345 基因构造 8 项任务（3 项别名→定义、4 项疾病／表型／基因有向关系、1 项三表型→疾病）；471,854 训练与 125,744 评测相关对并非等量独立查询。
- **组合目标与传导划分**：三表型采自同一疾病，目标为兼容全部约束的疾病集合（训练 5,642 题均值 4.39 正例，评测 2,537 题均值 2.26）。任务内精确有向对不重叠，但反向关系可出现在他任务训练集，且 146 个评测三元组曾在训练配不同疾病，属共享词表的传导式关系／组合迁移。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

实验全库无裁剪排序并单种子微调两轮，重排阶段则在固定前 50 候选中保留未召回零分题。

- **评测协议与训练设置**：各任务对完整候选集排序（无启发式本体裁剪），二元 nDCG／MRR／Hit 逐题宏平均。对比仅概念监督与全任务监督：BioLORD 用缓存多负例损失、Qwen0.6B 用 InfoNCE、ModernColBERT 用 MaxSim 对比损失，均在单 H100 MIG 跑 2 轮、种子 42（非多种子均值）；双编码上限 256 token，ColBERT 查询 48／文档 300。
- **重排与参照边界**：Tier 3 重排固定统一监督 Qwen 前 50 候选（2,083/2,537 含正例，454 题仍记零，不可仅评可救题）；LLM 逐候选看三表型与疾病描述打 0–100 分且禁外部医学知识，而 Phenomizer 式本体参照直接读取本体结构，信息量不同。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同架构监督改变任务取舍

定义任务4581评测查询，三表型任务2537查询；指标0–1，逐题宏平均。均用各自完整候选集，微调2轮单种子。0.234按附表，正文另写0.170未解。

| Qwen3-Embed-0.6B 设置 | 表型定义nDCG@10 | 三表型疾病nDCG@10 | 三表型Hit@10 |
|---|---|---|---|
| 预训练 | 0.605 | 0.109 | 0.234 |
| 仅概念监督微调 | 0.864 | 0.158 | 0.321 |
| 全层监督微调 | 0.572 | 0.313 | 0.572 |

事实来源：表 2; 附录表 12 · [论文](https://arxiv.org/pdf/2609.08174v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 固定前 50 候选的端到端重排

完整2537题，含454个前50无正例而记零的题；指标0–1。评分器只重排已有候选，不新增疾病；没有配对置信区间。

| 方法 | MRR@10 | Hit@10 | nDCG@10 |
|---|---|---|---|
| Qwen0.6B全层监督检索器 | 0.297 | 0.572 | 0.313 |
| ModernColBERT | 0.168 | 0.384 | 0.18 |
| Qwen3.6-27B评分器 | 0.306 | 0.571 | 0.315 |
| GPT-5.4-mini评分器 | 0.301 | 0.574 | 0.312 |

事实来源：表 4 · [论文](https://arxiv.org/pdf/2609.08174v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

全任务监督存在清晰的任务取舍，固定候选重排增益微弱且无配对区间，本体参照的领先亦不能简单归因为嵌入架构上限。

- **监督取舍与重排边界**：全任务监督将 Qwen0.6B 三表型 nDCG 从 0.109 提至 0.313，却使表型定义从 0.605 降至 0.572；固定前 50 候选重排最高仅达 nDCG 0.315／Hit 0.574（逼近原检索器 0.313／0.572），缺乏配对不确定性不宜宣布胜者。
- **结构参照限定**：本体参照达 0.739 说明显式结构信息有价值，但不能把全部差距归咎于嵌入架构无法表达组合关系。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

文本描述信息残缺、训练量未配平与正文数字出入约束了组合能力与临床诊断外推。

- **边界与混杂**：疾病描述可能未完整包含决定相关性的结构信息；各层候选空间、歧义度与正例数不同，不能孤立归因约束复杂度；等轮数不等同数据量与更新步数一致。错误分类按低信息量优先、再按重合数与参照排名切分，属操作规则而非认知因果；且不含病程、患病率与完整病人资料，不代表临床诊断有效性。
- **来源细节差异**：第 5.5 节称预训练 Qwen 三表型 Hit@10 为 0.170，附录表 12 为 0.234（本页按表保留）。引言“约 5 种兼容疾病”为本体全集统计，异于评测 2.26 与训练 4.39；错误占比 58.5／25.0／11.8／4.7% 缺失败样本绝对数与明确模型归属，任务内对无重叠亦不意味实体与基础关系未见。
- **未覆盖缺口与下一步**：配平监督数据量，跨任务留出反向关系与全部表型组合，采用多种子与统一候选信息，并开展人工复核的联合约束满足率审计。
<!-- EVIDENCE:limitations:END -->
