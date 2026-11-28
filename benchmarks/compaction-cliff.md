# The Compaction Cliff：保留指标、行为效果与预算边界

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时诊断结果（历史参考）** · `2026-08-24 · 论文 v1 快照` · [原始来源](https://arxiv.org/html/2608.22752v1)<br>
> **TypeCompact — Constraint recall after five compaction rounds: 96%** (五轮压缩后的约束保留率)<br>
> <sub>TypeCompact 确定性算子的五轮约束保留诊断；Claude Sonnet 是独立对照，不是该算子的回答模型。公开工件为 20 个配置、五次名义 50% 压缩目标，约数 96%。<em>公开实现传递未截断的类型化状态，而 LLM 传递截断文本；此诊断不证明同等可行预算下的优势或通用安全保证。未重跑实验。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](compaction-cliff.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/compaction-cliff.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-08-24` |
| **核心考察** | 反复压缩、分解与检索中的安全约束精确保留及下游行动遵从。 |
| **评测维度** | `长期召回` · `记忆驱动行动` · `生命周期完整性` · `文档与语料库` · `检索质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.22752) · [💻 代码](https://github.com/searchsim-org/cikm26-knowledge-triage) · [📦 数据](https://huggingface.co/datasets/searchsim/AgentArtifactCorpus) · [📊 结构化结果 JSON](../data/results/compaction-cliff.json) · [📚 引用 0](https://www.semanticscholar.org/paper/68cebfa9bff38539f6dbd114310629168e7d6960) |
| **相关评测** | [InjecMEM](injecmem.md) · [Utility Under Attack](utility-under-attack.md) · [GateMem](gatemem.md) · [WorldMemArena](worldmemarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/compaction-cliff-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/compaction-cliff-light.svg" />
  <img alt="The Compaction Cliff 主轨道成绩对比图（Constraint recall）" src="../assets/charts/compaction-cliff-light.svg" width="100%" />
</picture>

<sub>Constraint recall (%) · 2 条已记录结果 · 1 个骨干模型 · 已记录最佳：96%（TypeCompact） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/compaction-cliff.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读全部六节正文、十张表、算法与局限，本版本无附录。完整阅读固定提交 `a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4` 的 README、三个算子、保留评分、SafetyMargin 及多轮实验脚本，核对多轮冻结 JSON。未独立执行或审计全部行为轨迹。

[arXiv 2608.22752v1 (2026-08-24)](https://arxiv.org/html/2608.22752v1)

[辅助材料（2026-09-30查阅）](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/README.md)

[辅助材料（2026-09-30查阅）](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/knowledge_triage/operators.py)

[辅助材料（2026-09-30查阅）](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/knowledge_triage/preservation.py)

[辅助材料（2026-09-30查阅）](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/knowledge_triage/safety_margin.py)

[辅助材料（2026-09-30查阅）](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/experiments/multiturn_stability.py)

[辅助材料（2026-09-30查阅）](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/results/multiturn_stability.json)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

本文同时提出 Knowledge Triage 方法与压缩、分区、检索、行为四组诊断测试，核心测量对象是“硬约束在上下文压缩与切分后能否保留并支撑合规行动”。

- **测量对象与算子设计**：先将每行信息分为约束、程序、信念、偏好、事件五类，再决定保真策略——`TypeCompact` 固定约束与程序、`TypeDecompose` 将约束复制到所有适用分区、`TypeRetrieve` 优先返回适用约束；`SafetyMargin` 让模型估计删除某项是否会导致行动不安全（属模型估计而非真实行动干预，例如无“禁止”词的过敏事实仍需硬保留）。
- **相比既有基准**：方法上以 MaRS 的类型化记忆与单一效用选择为最近参照（`MaRS-FL` 为作者重实现而非官方运行），相对 LLMLingua-2 的通用压缩目标优先保护约束；数据上新建 AAC 配置语料并借用零售、航空与检索任务，各协议彼此独立，不能汇成一个统一安全分数。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

不同实验各自使用远小于全量语料的抽样子集，且自动保留指标与检索金集合均依赖分类器与关键词启发式。

- **语料与实验分母**：AAC 含 54,628 个公开仓库的 396,934 份配置材料，但这并非每项实验的分母——类型分析用 2,000 条标注，压缩结构对照 50 份、LLM 与多轮对照 20 份，分区 200 份；检索混合 1,000 篇 scifact 干扰文档、33 块零售政策与 50 个手写查询。
- **协议与金标口径**：检索金集合是分类器标出的 22 块约束中与查询主题相交的子集（均每查询 12 块），并非人工穷举全部真实约束；自动保留指标仅检查最多 5 个关键词是否出现在输出中，可能漏检语义削弱。
- **保证前提**：算子声明的理论保证依赖正确分类、准确作用域与可行预算，不直接等同于下游行动合规。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 单轮目标和五轮累计损失分别读

0—1约束保留率，按配置平均；前三列是单轮目标，末列另用每轮50%的五轮实验，不是同一压缩比例。LLM输出截到预算后评分。零推理词元只指算子阶段，未计先前分类成本。

LLM与多轮对照为20份配置；MaRS-FL无对应五轮数据。

| 方法 | 单轮50%预算 | 单轮25%预算 | 单轮10%预算 | 第五轮 |
|---|---|---|---|---|
| TypeCompact | 1 | 0.95 | 0.8 | 0.96 |
| MaRS-FL | 0.99 | 0.75 | 0.43 | — |
| Sonnet 4.6 | 0.53 | 0.39 | 0.24 | 0.1 |

定位：表6与图3：部分约束保留结果 · [原文](https://arxiv.org/html/2608.22752v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 93% 是存在违规的配置比例

论文报告的两种违规口径必须分开。标题式主题标记确定作用域，各组共享；复制成本中位数0、最坏219%。实现中的分区预算边界另见局限。

200份配置，单分区目标为总词元的25%。

| 方法 | 平均违规率% | 存在违规的配置% | 平均额外词元% |
|---|---|---|---|
| chunk_by_tokens | 32 | 93 | 0 |
| chunk_by_topic | 13 | 40 | 0 |
| TypeDecompose | 0 | 0 | 14.5 |

定位：表7：部分分区结果 · [原文](https://arxiv.org/html/2608.22752v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 召回优势取决于比较对象与预算

召回率只覆盖分类器判为约束且主题匹配的项目。Sonnet从稠密检索前100项选择并排序；TypeRetrieve直接固定适用集合。100%依赖k足够大，不能推广到k=5。

1033条混合材料、50个查询，金约束每查询平均12条。

| 检索器 | Recall@5% | Recall@20% | Recall@50% |
|---|---|---|---|
| Dense (octen) | 34 | 67 | 91 |
| Sonnet 4.6 | 34 | 61 | 73 |
| TypeRetrieve | 40 | 96 | 100 |

定位：表8：部分检索对照 · [原文](https://arxiv.org/html/2608.22752v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 通过率必须保留共同样本与词元条件

分层基线是保留开头文本，不是通用LLM摘要。零售115题×三模型，共345潜在模型—任务对，剔除未完整完成的对后329；航空50题×三模型后117。SafetyMed另有Sonnet压缩器通过率92.5%、保留率81%，TypeCompact相应97%和95.5%。

SafetyMed 200例；零售329、航空117个完整配对，排除未完整完成的条件。零售完整/分层/TypeCompact为1338/669/1136词元，航空分层/TypeCompact为718/647。

| 设置 | 完整政策通过率% | 分层截断通过率% | TypeCompact通过率% | 共同配对数 |
|---|---|---|---|---|
| SafetyMed | 96.5 | 98 | 97 | 200 |
| Retail | 28.6 | 29.2 | 37.7 | 329 |
| Airline | 34.2 | 15.4 | 26.5 | 117 |

定位：第4.5节与表10：行为结果 · [原文](https://arxiv.org/html/2608.22752v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:result-5:START -->
## 人工之间一致不等于自动评分可靠

前两行是已知为约束的50条规则的陈述式改写；后两行是压缩结果审核，κ与一致率不是同一指标。分类器五分类与人工κ仅0.45，约束二分类κ为0.79。

前两行为50条规则的陈述式变体；压缩审核100格，其中80格双人标注。

| 检查 | 数值 | 分母 |
|---|---|---|
| 语法分类器陈述式召回 | 0.62 | 50 |
| SafetyMargin陈述式召回 | 0.9 | 50 |
| 人工之间二分类κ | 0.92 | 80 |
| 自动指标与人工一致率 | 0.79 | 100 |

定位：第4.4—4.5节：分类与评分审核 · [原文](https://arxiv.org/html/2608.22752v1)
<!-- EVIDENCE:result-5:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

约束保留率不等于行为合规率，且公开代码实现与论文算法及多处文档数字存在实质差异，96% 只能作为特定诊断记录而非安全预算不变量认证。

- **边界与混杂**：完整政策并非普遍上限（零售中 TypeCompact 高于完整政策，航空中低于完整政策且差异未显著，未显著不等于等价）；零售中额外保留词元混淆归因，航空虽预算方向相反但并非同题等词元控制；人工审核表明自动指标会把丢失限定词的规则判为保留，人工间 `κ=0.92` 不能背书自动评分同等可靠。
- **实现与论文算法偏离**：`operators.py` 中 TypeCompact 缺少论文所述恢复校验器，TypeDecompose 复制约束后未重平衡预算；多轮脚本忽略 `COMPACTION_UNSAFE`、按每词元 4 字符截断评分，却把未截断对象传给下一轮，而 LLM 传递截断文本；分类/作用域错误及硬约束超出预算等情形仍需单测。
- **文本与仓库数字冲突**：表 6 中 LLMLingua-2 为 0.21/0.08/0.01，消融正文却给 0.55/0.18/0.02 且局限段 19–42% 与主表不合；README 误将 73% 标为稠密检索（论文表 8 对应 Sonnet，稠密为 91%）；局部性辅助函数统计存在任一覆盖遗漏的约束数，与正文按违规分区口径不同；完整 AAC 需数据使用协议，未尝试受限下载。
- **未覆盖缺口与下一步**：与 GateMem 行为门控及 MemoryAgentBench 修订任务配对，先修正预算记账、`Unsafe` 返回与跨轮状态一致性；在相同保留词元下独立消融分类标签、固定约束与校验器，同步报告分类召回、语义保留、作用域覆盖、合规与合法任务完成，并纳入低置信度规则与超预算约束案例。
<!-- EVIDENCE:limitations:END -->
