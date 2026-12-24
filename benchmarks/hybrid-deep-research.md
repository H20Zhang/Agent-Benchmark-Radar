# HybridDeepResearch：SQL 与搜索之间的约束传递

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-06` · [原始来源](https://arxiv.org/abs/2609.09410)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](hybrid-deep-research.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/hybrid-deep-research.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-06` |
| **核心考察** | 测智能体在 SQL 与网页证据之间传递实体、筛选条件和候选集合时，能否保持约束并完成端到端回答。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.09410) · [💻 代码](https://github.com/Snowflake-AI-Research/HybridDeepResearch) · [📦 数据](https://huggingface.co/datasets/Snowflake/HybridDeepResearch) · [📊 结构化结果 JSON](../data/results/hybrid-deep-research.json) · [📚 引用 4](https://www.semanticscholar.org/paper/a4e6a6812edb04784b020292a6fbdf4a4a1e5c8c) |
| **相关评测** | [DataClawBench](dataclawbench.md) · [MLE-bench](mle-bench.md) · [Spider](spider.md) · [BIRD](bird.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/hybrid-deep-research-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/hybrid-deep-research-light.svg" />
  <img alt="HybridDeepResearch 主轨道成绩对比图（Avg@8 (%)）" src="../assets/charts/hybrid-deep-research-light.svg" width="100%" />
</picture>

<sub>Avg@8 (%) · 9 条已记录结果 · 4 个骨干模型 · 已记录最佳：32.76%（MiroFlow + Corpus Search / Qwen3.5-397B-A17B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/hybrid-deep-research.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

- **核对范围**：完整阅读 20 页正文与附录 A–H，涵盖任务构造、审核流程、工具接口、模型配置、补充结果与轨迹案例，并核对表 1–5。

[arXiv 2609.09410v1 · 2026-09-08](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

HybridDeepResearch 评测数据库查询与文本检索之间的跨工具约束传递，基于 9 个 LiveSQLBench-Base-Lite 数据库构建 380 道任务（含每类 40 题、共 120 题的困难子集）。

- **测量对象与任务结构**：将衔接模式分为先 SQL 后检索（SQL2S，203 题）、先检索后 SQL（S2SQL，58 题）以及两路候选求交集（Parallel，119 题）；问题由实体锚点与 SQL 模板生成，经执行校验、单工具排除测试与人工审核筛选。
- **框架差异**：smolagents 采用共享上下文的单代理，MiroFlow 采用主代理与工作代理分工；两者获得同类数据库与搜索工具，但保留各自原生提示与上下文组织。

[来源](https://arxiv.org/pdf/2609.09410v1)

<!-- EDITORIAL-METHOD:START -->
- **相比既有基准**：BrowseComp 类搜索任务与 BIRD 类数据库任务通常分开评测，HybridDeepResearch 将两者衔接为 SQL → 搜索、搜索 → SQL 或候选交集，新增跨工具传递实体与约束的测量坐标；但最终分数同时受检索、SQL 执行与多代理调度影响，不能将改进独占归因于某种共享上下文设计。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与评测协议

- **工具与检索环境**：只读 SQLite 查询单次最多返回 500 行，数据库模式由代理自行探索；Real Web 使用实时搜索与网页读取，Corpus Search 限定在 Wikipedia 与 FineWeb10BT 的固定索引。
- **预算与重复口径**：每题上限 300 轮工具调用与 3,600 秒，主实验独立运行 8 次。Pass@8 为至少答对 1 次的任务占比（分母 N 题），Avg@8 为跨 8 次尝试的平均成功率（分母 8N 次尝试）。
- **判分与推理配置**：S2SQL 比对列对齐后的 SQL 执行结果，另两类由 Qwen3-30B-A3B-Instruct-2507 担任答案裁判；Qwen 开启 thinking，闭源模型采用 medium reasoning effort，其余采样与量化设置亦未完全统一。

[来源](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 固定主干与索引：至少一次成功与平均成功分开看

全量 380 题，每题八次；Qwen3.5-397B-A17B-FP8，Corpus Search；每题 300 轮／3,600 秒上限，实际消耗未配平。

| 框架 | Pass@8（%） | Avg@8（%） |
| --- | --- | --- |
| smolagents | 56.58 | 32.43 |
| MiroFlow | 63.42 | 32.76 |

事实位置：表 1，第 7 页；第 6.1–6.2 节 · [来源](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 困难子集的选取模型结果

困难子集 120 题，三类各 40 题，每题八次；全部用 smolagents + Corpus Search；GLM 最大推理设置，闭源模型 medium，非同等推理预算。

| 模型 | Pass@8（%） | Avg@8（%） |
| --- | --- | --- |
| GLM-5.2-FP4 | 50.83 | 25.00 |
| Claude-Sonnet-4.6 | 52.50 | 28.12 |
| GPT-5 | 54.17 | 27.40 |

事实位置：表 3，第 8 页；附录 E · [来源](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 多代理的运行代价：完成轨迹均值与全部尝试的超时

仅困难 120 题 × 八次，共每框架 960 次；Qwen3.5-397B-A17B、Corpus Search。调用和 token 均值只统计在一小时内完成的轨迹，超时率则以全部 960 次为分母；不是上表全量 380 题的费用统计。

| 框架 | 完成／总尝试 | 超时（%） | 模型调用均值 | 工具调用均值 | 输入 token 均值（百万） | 输出 token 均值（千） |
| --- | --- | --- | --- | --- | --- | --- |
| smolagents | 800/960 | 16.7 | 52.5 | 78.1 | 2.78 | 34.9 |
| MiroFlow | 564/960 | 41.3 | 120.1 | 210.0 | 2.06 | 46.1 |

事实位置：附录 G.1、表 5 及其相邻完成次数说明，第 18 页 · [来源](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

- **边界与混杂**：固定 Qwen 主干与检索后端时，MiroFlow 显著拉高了 Pass@8，但 Avg@8 仅小幅变化，说明增益主要落在“多次尝试至少成功一次”而非单次可靠性提升；困难子集上的最高 Pass@8 与最高 Avg@8 亦分属不同模型。轨迹统计显示多代理显著推高调用量与超时率，较少的输入 token 源于较短的工作代理上下文，不代表整体更便宜；工具、模型、原生框架差异及缺失的不确定性区间均限制了因果归因。
- **筛选与评审限定**：困难子集结合了题目复杂度与预试代理失败进行筛选，并非无偏随机样本；单工具排除测试仅证明所测配置下的工具必要性，4 位审核者均为作者中的博士研究者；完整集上的闭源模型补充结果仅运行 2 次，不能与主实验 Pass@8 直接拼榜。
- **未覆盖缺口与下一步**：下一步应在独立于待测模型失败情况的冻结题集上匹配总 token、时间与工具预算，同步报告平均成功、至少一次成功、超时与费用，并分环节审计实体锚点保留、SQL 约束翻译与候选交集，检验共享中间证据究竟提升单次成功率还是仅增加重试覆盖。

[来源](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:limitations:END -->
