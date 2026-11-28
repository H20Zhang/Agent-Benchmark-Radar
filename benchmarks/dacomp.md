# DAComp：数据工程、分析与流程演化的分阶段评估

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-12` · [原始来源](https://arxiv.org/abs/2512.04324)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dacomp.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dacomp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2025-12†` |
| **核心考察** | 代码仓库级数据工程和开放式数据分析。 |
| **评测维度** | `端到端分析` · `数据理解与探索` · `数据工程与 Warehouse` · `业务语义与交付` · `代码与研究仓库` · `执行成功` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2512.04324) · [💻 代码](https://github.com/ByteDance-Seed/DAComp) · [📊 结构化结果 JSON](../data/results/dacomp.json) · [📚 引用 14](https://www.semanticscholar.org/paper/3225bcfaed8f408d32912f1bf143bbb7fb238f3e) |
| **相关评测** | [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [Spider 2.0](spider-2.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [Data Exploration Benchmark](data-exploration-benchmark.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dacomp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dacomp-light.svg" />
  <img alt="DAComp 主轨道成绩对比图（DE Score）" src="../assets/charts/dacomp-light.svg" width="100%" />
</picture>

<sub>DE Score · 5 条已记录结果 · 3 个骨干模型 · 已记录最佳：43.45（直连 · GPT-5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dacomp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 v1 共 41 页正文与附录 A–F，包括评分定义、框架、提示、案例、错误和标注分析；核对表 3–6。

[arXiv 2512.04324v1 · 2025-12-03](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DAComp 将 210 题划分为架构设计（30）、工程实现（30）、工程演化（50）与数据分析（100）四个独立评估阶段，并未串成一次端到端项目生命周期。

- **测量对象与构造**：实现与演化阶段在 DuckDB 上检查指定列，用组件得分（Component Score，CS）在正确上游输入下评价单组件，用级联失效得分（Cascading Failure Score，CFS）令上游错误向后传播；架构与分析采用层次评分规则，分析总分由 60% 规范化层级准则分与 40% 相对五份基线报告的 GSB 合成。
- **GSB 相对评分口径**：GSB（Good–Same–Bad，更好／相当／更差）由裁判按可读性、分析深度及可视化准则与五份预先提供的基线报告比较；主文定义为 `max(0, G - B) / (G + S + B)`，属于截断为非负的相对胜负分而非事实正确率。附录比较提示对可读性与深度分别输出 −10 至 10 分，但转为 G / S / B 的确切阈值与汇总步骤未完整写出，复现时须固定评分实现（见第 2.2 节与附录 A.3.2）。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->相比 DA-Code 将多种数据科学任务置于同一框架中，DAComp 将数据工程、分析与后续流程演化拆分评测，新增分阶段的输入、产物与变更适应坐标；各阶段成功率与软分不应混为“统一数据智能”。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

工程与分析轨道采用各自独立的框架与上限设置，且主表与正文／附录在框架命名与成功阈值上存在未完全对齐之处。

- **协议与控制**：工程表以 0–100 展示加权组件／级联分，SR@8 为八次尝试指标（正文与附录对成功阈值存在冲突）；默认报告裁判为 Gemini-2.5-Flash。
- **框架映射与步数上限**：主表框架称 DE-Agent，而正文与附录涉及 OpenHands CodeAct 及多代理实现，须保留映射不明确限定；OpenHands 上限为 200 轮、每动作 120 秒、连续重复三次终止，复杂实现另给每个 SQL 代理 50 步、验证代理 100 步，自定义分析代理总上限未给出。

[来源](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 英文 DE 轨道选定结果（Table 3）

英文轨道：30 实现、50 演化；工程总分还包括 30 架构题。CS/CFS 为加权分数；SR@8 为八次尝试指标，正文全组件正确定义与附录 CFS≥80 阈值冲突，不能称为严格全对率。

| 模型 | 实现 CS（0–100） | 实现 CFS（0–100） | 演化 CFS（0–100） | 演化 SR@8（%） | 工程总分（0–100） |
| --- | --- | --- | --- | --- | --- |
| GPT-5 | 61.98 | 30.79 | 38.75 | 20.00 | 43.45 |
| Qwen3-Coder | 54.21 | 23.64 | 27.12 | 12.00 | 32.80 |

事实位置：表 3，PDF 第 6 页；第 2.2 节；附录 A.1 第 16–17 页、B.2 第 22–23 页 · [来源](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 英文 100 题分析轨道（Table 5）

英文分析轨道 100 题；0.6 归一化规则分+0.4 GSB；Gemini-2.5-Flash 裁判；保留作者报告的变动范围，不是二元任务正确率。

| 模型／框架 | 分析分数（0–100） |
| --- | --- |
| GPT-5 / OpenHands | 46.99 |
| GPT-5 / DA-Agent | 50.84±3.12 |
| Kimi-K2 / DA-Agent | 41.89±1.78 |

事实位置：第 2.2、3.1 节；表 5，PDF 第 7 页；附录 A.3、B.1 · [来源](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

CS 高于 CFS 揭示了上游依赖传播的重要诊断价值，但跨阶段量纲差异与正文／附录冲突约束了直接外推。

- **边界与混杂**：不同阶段分数采用不同量纲，不能用差值证明工程与分析能力独立；论文正文将另一裁判验证表的 56.14 误关联为主结果，本页采用表 5 的 50.84±3.12。
- **阈值冲突与校验范围**：正文将演化成功定义为全组件正确，附录则采用 CFS ≥ 80（本页保留 SR@8 原标签并披露冲突）；DuckDB 仅核对选定列、数值保留两位小数并排除时间列，不等同于全输出严格等价。
- **未覆盖缺口与下一步**：先统一成功阈值、框架映射与预算，再串联实现、变更与分析，并在固定上游真值与真实上游输出之间切换以测量错误传播和修复收益。

[来源](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:limitations:END -->
