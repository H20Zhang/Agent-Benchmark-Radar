# DRBench Pro

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-11-25` · [原始来源](https://arxiv.org/abs/2611.34852v1)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](drbench-pro.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/drbench-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-11-25` |
| **核心考察** | 用从维基百科衍生的局部知识树与 44,102 条关系对齐评分标准，分开测量深度研究代理在研究方向上的广度与知识链上的深度覆盖。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `文档与语料库` · `网页与实时搜索` · `回答质量` · `检索质量` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.34852v1) · [💻 代码](https://github.com/ZJU-REAL/DRBenchPro) · [📊 结构化结果 JSON](../data/results/drbench-pro.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d0ef6790f40d9338e8f64591af44626330c752b9) |
| **相关评测** | [CompareDR](comparedr.md) · [DeepResearch Bench II](deepresearch-bench-ii.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [MC-Search](mc-search.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/drbench-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/drbench-pro-light.svg" />
  <img alt="DRBench Pro 主轨道成绩对比图（Overall Coverage (%)）" src="../assets/charts/drbench-pro-light.svg" width="100%" />
</picture>

<sub>Overall Coverage (%) · 16 条已记录结果 · 11 个骨干模型 · 已记录最佳：57.04%（Native Search / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/drbench-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文构造方法、拓扑知识覆盖评测协议、主实验表 2 及附录 H–J（含评审与人工一致率协议），并核对官方仓库链接；未复现实验。

[arXiv:2611.34852v1](https://arxiv.org/html/2611.34852v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

DRBench Pro 将“结构化知识覆盖”设为深度研究代理的核心测量对象，构建了覆盖 24 个领域、144 个专业研究案例与 44,102 条评分标准（rubrics）的自动化基准。

- **测量对象与构造**：自动化流水线从维基百科构造局部知识树，采样有向子图来生成开放式研究问题与证据对齐的评分标准；每条标准对应知识树中的一条具体关系，受测代理仅接收研究问题本身，不接触知识树或标准文本。
- **相比既有基准**：相比仅给出报告整体质量打分或无结构 checklist 的既有深度研究基准（如 DeepResearch Bench、LiveResearchBench），DRBench Pro 利用知识树拓扑把总覆盖拆分为跨主要研究方向的**广度（Breadth）**与沿相关知识链深入挖掘的**深度（Depth）**，并以二者的几何均值定义整体知识覆盖率（Overall Coverage）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测覆盖三类共 16 个深度研究代理，采用统一评审模型与明确的三档事实覆盖规则，但三类系统的工具接口与检索预算并不完全对齐。

- **评测协议与控制**：全部 `144 × 16 = 2,304` 份报告统一使用 Gemini 2.5 Pro 作为评审模型，按 `1`（满足）、`0.5`（部分满足）、`0`（未满足）严格依据报告正文逐条判定，禁止使用外部常识补全；附录 I 组织 10 位博士级标注员在 12 份跨领域报告上双盲标注 3,695 条报告–标准对以验证人机一致性。
- **分组比较边界**：表 2 同时呈现三类架构——（1）商业 Deep Research 系统、（2）原生联网搜索大模型（Native Search LLMs）、（3）在相同本地研究框架下运行的主干模型；三组共享目标问题和评审口径，但网络工具权限、搜索轮次与单题耗时并非等预算控制。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：DRBench Pro 全部 144 个案例（24 个领域、44,102 条评分标准），统一使用 Gemini 2.5 Pro 作为三档评审模型（0/0.5/1）；指标为整体知识覆盖率（Overall Coverage，广度 Breadth 与深度 Depth 的几何均值，%）。

| 代理 / 模型 | 类别 | Overall Coverage (%) | Breadth (%) | Depth (%) |
|---|---|---|---|---|
| Native Search · Claude Opus 5 | 原生联网搜索 | 57.04 | 53.09 | 61.91 |
| Native Search · Grok 4.5 | 原生联网搜索 | 50.98 | 49.06 | 53.69 |
| o3 Deep Research | Deep Research 系统 | 49.45 | 45.77 | 54.32 |
| Local Research Framework · Qwen3.8 Max | 本地研究框架 | 47.94 | 46.62 | 50.37 |
| Native Search · GPT-5.6 Sol | 原生联网搜索 | 47.80 | 43.13 | 53.96 |
| Perplexity Sonar Deep Research | Deep Research 系统 | 46.06 | 40.00 | 54.08 |
| Native Search · Gemini 3.1 Pro Preview | 原生联网搜索 | 45.50 | 42.65 | 49.44 |
| Local Research Framework · MiniMax M3 | 本地研究框架 | 45.34 | 44.34 | 47.55 |
| Local Research Framework · GLM 5.2 | 本地研究框架 | 45.34 | 44.61 | 47.09 |
| Native Search · Sonar Reasoning Pro | 原生联网搜索 | 44.76 | 40.86 | 50.24 |
| Local Research Framework · DeepSeek V4 Flash | 本地研究框架 | 42.63 | 41.42 | 45.04 |
| Local Research Framework · DeepSeek V4 Pro | 本地研究框架 | 39.22 | 36.96 | 43.03 |
| Native Search · Qwen3.8 Max | 原生联网搜索 | 36.53 | 31.08 | 44.09 |
| Local Research Framework · Qwen3.7 Plus | 本地研究框架 | 36.10 | 35.37 | 37.94 |
| Qwen Deep Research | Deep Research 系统 | 35.16 | 29.33 | 43.37 |
| Local Research Framework · Gemma 4 31B | 本地研究框架 | 32.00 | 30.43 | 34.82 |

最强系统 Claude Opus 5（Native Search）整体知识覆盖率仅为 57.04%，说明专业开放研究在兼顾多方向广度（53.09%）与纵深知识链（61.91%）上仍存在明显缺口；同一模型 Qwen3.8 Max 在本地研究框架下（47.94%）比其原生搜索模式（36.53%）高出 11.41 个百分点，也表明脚手架和搜索规划对覆盖率影响巨大。

[arXiv:2611.34852v1](https://arxiv.org/html/2611.34852v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

基于维基百科衍生的参考知识树虽大幅提升了评分标准的自动化与拓扑可控性，但也决定了该分数不能直接等同于非维基专业文献中的研究能力。

- **边界与混杂**：参考知识空间来自维基百科条目图，面对非公开数据库、最新预印本或需要一手数据分析的研究主题覆盖有限；商业系统与本地框架的搜索索引、调用成本与工具预算并未严格对齐，且全部正式评估依赖单一评审模型（Gemini 2.5 Pro）。
- **未覆盖缺口与下一步**：该基准主要刻画知识覆盖而非报告引用可核查性、事实幻觉率或端到端检索成本；下一步应在同一搜索后端与固定成本预算下复测代表系统，并结合 ClaimProbe 等引用忠实度指标联合诊断覆盖与幻觉的权衡。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.34852v1](https://arxiv.org/html/2611.34852v1) · [Official repository](https://github.com/ZJU-REAL/DRBenchPro)
