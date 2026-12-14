# InsightBench：多步业务分析中的洞察发现与覆盖

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2024-07` · [原始来源](https://arxiv.org/abs/2407.06423)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](insightbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/insightbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · ↗ 过渡 (Transition) · `2024-07†` |
| **核心考察** | 从提出问题、探索性分析到形成洞见和行动建议的业务分析。 |
| **评测维度** | `端到端分析` · `业务语义与交付` · `回答质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2407.06423) · [💻 代码](https://github.com/ServiceNow/insight-bench) · [📊 结构化结果 JSON](../data/results/insightbench.json) · [📚 引用 44](https://www.semanticscholar.org/paper/739526c3ba9536953b65373d66d3469138e227ef) |
| **相关评测** | [FDABench2](fdabench2.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) · [DSArena](dsarena.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/insightbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/insightbench-light.svg" />
  <img alt="InsightBench 主轨道成绩对比图（insight LLaMA-3-Eval）" src="../assets/charts/insightbench-light.svg" width="100%" />
</picture>

<sub>insight LLaMA-3-Eval (normalized score) · 8 条已记录结果 · 4 个骨干模型 · 已记录最佳：0.6 normalized score（AgentPoirot / GPT-4o） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/insightbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

本次复核阅读 v4 全部正文与附录 A–D、十个提示模板；以 HTML 与 PDF 文本交叉核对所用表格，未独立检查图表像素。

[arXiv 2407.06423v4 · 2025-02-27](https://arxiv.org/pdf/2407.06423v4)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

InsightBench 基于借鉴 ServiceNow 模式的 100 组合成业务数据与 475 个植入参考洞察，评测代理围绕业务目标自主提出问题并发现洞察的能力。

- **测量对象与构造**：AgentPoirot 先读取模式，依据高层目标提出三个主问题并各做四次跟进，最多形成 15 项洞察后汇总，借助 Python 与定制 cba 工具分析和绘图；对照包含修改过的迭代式 Pandas Agent，以及改用泛化目标的同框架版本。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->相比固定问题的数据问答预先指定目标答案，InsightBench 要求代理自行提出分析问题并覆盖潜在洞察，新增探索与见解覆盖坐标；但对参考洞察的软匹配不证明因果发现、商业价值或不存在未标注的正确新发现（DDR-Bench 可作为另一种隐藏事实覆盖参照）。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/pdf/2407.06423v4)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

实验固定温度为 0 并报告五个种子的均值与标准差，采用参考导向的 LLM 单向软匹配评分。

- **协议与控制**：以含处理时长变化的事件表为例，代理需自行选题、执行计算、解释趋势并生成摘要；LLaMA-3-70B 裁判为每条参考洞察匹配最高分预测并另行评估摘要（裁判提示为 1–10 分，结果表报告归一化软分），随后先在数据组内、再在数据组间取均值（475 项参考并非微平均分母）。
- **判分与预算边界**：该指标是有参考的软相似度，不是双向精确率／召回率或商业收益；单向匹配不会逐项扣减多报的错误洞察，且原文未给出各框架匹配的 token 或时间上限，因此输出数量与预算均须受控。

[来源](https://arxiv.org/pdf/2407.06423v4)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## GPT-4o 控制组的选定软评分（表 1）

100 组数据、475 项参考洞察；GPT-4o；五个种子的均值±标准差，不是置信区间；AgentPoirot 最多 15 项洞察，裁判 LLaMA-3-70B；无匹配的 token／时间上限。

| 代理／条件 | 洞察 LLaMA-3-Eval（均值±SD，0–1） | 摘要 LLaMA-3-Eval（均值±SD，0–1） |
| --- | --- | --- |
| Pandas Agent / GPT-4o | 0.54±0.01 | 0.40±0.04 |
| AgentPoirot / GPT-4o | 0.60±0.03 | 0.44±0.03 |
| AgentPoirot / GPT-4o／泛化目标 | 0.40±0.03 | 0.33±0.12 |

事实位置：第 2.2、3.1–3.2 节；表 1，PDF 第 8 页；附录 D 提示模板 1–10 · [来源](https://arxiv.org/pdf/2407.06423v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:backbone-results:START -->
## 模型骨干对照与结果赛道

v4完整100组数据；AgentPoirot；定制SMART目标与多样化后续问题；生成与裁判温度0；五个种子的均值±标准差，非置信区间。

| 模型骨干 | 洞察软评分（0–1，均值±SD） | 摘要软评分（0–1，均值±SD） |
|---|---|---|
| gpt-4o | 0.60±0.03 | 0.44±0.03 |
| gpt-4-turbo-2024-04-09 | 0.56±0.02 | 0.35±0.04 |
| gpt-3.5-turbo-0125 | 0.50±0.02 | 0.31±0.06 |
| llama-3-70b | 0.52±0.04 | 0.33±0.01 |

两个指标分别记录；泛化目标、仅描述性后续问题、Pandas Agent 和前十组数据的裁判消融不并入。未确定等额时间、词元或重试预算；这不是准确率、可相加总分或当前排行榜。

[Table 1](https://arxiv.org/pdf/2407.06423v4) · [JSON](../data/results/insightbench.json)
<!-- EVIDENCE:backbone-results:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

特定业务目标明显优于泛化目标，但跨指标方向不一致、合成趋势设定与硬件报告冲突均制约外推。

- **边界与混杂**：单一指标优势不能推广至全部指标——在 GPT-4o 洞察 ROUGE-1 上，Pandas Agent 为 0.35 而 AgentPoirot 为 0.32；合成趋势与参考洞察覆盖也限制了对开放业务发现的泛化。
- **硬件口径冲突**：正文称使用四块 A100，复现部分则写两块 80 GB A100，不能拼成统一的确定硬件配置。
- **未覆盖缺口与下一步**：固定洞察数量与计算预算，加入无预埋趋势的数据与专家未知的新趋势，盲审新洞察的证据、正确性与价值，并将参考覆盖率与错误发现率分开报告。

[来源](https://arxiv.org/pdf/2407.06423v4)
<!-- EVIDENCE:limitations:END -->
