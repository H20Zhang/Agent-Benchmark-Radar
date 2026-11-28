# LiveSQLBench：持续更新的跨数据库 SQL 评测

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-05-28` · [原始来源](https://livesqlbench.ai/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](livesqlbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/livesqlbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2025-05-28†` |
| **核心考察** | 在持续演化的工业数据库与分层知识库上执行查询和管理类 SQL，并适应业务规则漂移。 |
| **评测维度** | `Text-to-SQL` · `数据理解与探索` · `业务语义与交付` · `网页与实时搜索` · `数据库与表格` · `可执行验证` |
| **原始资源** | [💻 代码](https://github.com/bird-bench/livesqlbench) · [🌐 项目](https://livesqlbench.ai/) · [📊 结构化结果 JSON](../data/results/livesqlbench.json) |
| **相关评测** | [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [Spider 2.0](spider-2.md) · [DDR-Bench](ddr-bench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/livesqlbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/livesqlbench-light.svg" />
  <img alt="LiveSQLBench 主轨道成绩对比图（Success Rate）" src="../assets/charts/livesqlbench-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 8 条已记录结果 · 5 个骨干模型 · 已记录最佳：48%（DIA (Data Intelligence Agents)） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/livesqlbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对下述官方协议、实现配置和可获得结果；未独立复现实验，未声称完整论文阅读。

- **核对范围**：完整读取官方项目页、根 README、Agent 与 CLI 文档，以及基线调用与配置源码；官方论文链接仍标为 Coming Soon。

[官方仓库文档 · e15cd221267e06fabfaf6a3d4a69308280ce9a7c · 2026-09-30](https://github.com/bird-bench/livesqlbench/blob/e15cd221267e06fabfaf6a3d4a69308280ce9a7c/README.md)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

LiveSQLBench 是持续发布的数据集家族，面向跨数据库 SQL 查询与管理任务。每次发布均可固定快照进行评测；“持续更新”并不意味着同一个代理必须跨多次发布保留状态并在线适应。

- **发布规模与构成**：Base-Lite 包含 18 个 PostgreSQL 数据库与 270 题（180 道查询题、90 道管理操作题）；Base-Full v1 包含 22 个数据库与 600 题；Large-v1 包含 18 个数据库与 480 题。
- **测量对象与构造**：题目依赖数据库模式、列解释与分层业务知识，考察在真实数据库语义约束下生成可执行 SQL 的能力。

[来源](https://github.com/bird-bench/livesqlbench/blob/e15cd221267e06fabfaf6a3d4a69308280ce9a7c/README.md)

<!-- EDITORIAL-METHOD:START -->
- **相比既有基准**：相比 Spider 和 BIRD 提供的固定公开题集，LiveSQLBench 强调持续加入新数据库与查询并分版本追踪 SQL 能力。其演化坐标在于测试集合的刷新与时间可追踪性，但这不自动构成对同一数据库模式或业务规则漂移的受控实验，也不保证各版本难度一致。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与评测协议

- **判定方式**：查询题比较执行结果，管理题检查定制后置条件。
- **轨道与交互预算**：官方 Model Base 表示直接生成 SQL，而 Agent 和 CLI 轨道允许工具探索；当前 ADK 版本每次工具调用消耗 1 步、默认上限 30 步、最终 SQL 仅提交一次。
- **历史协议分轨**：历史网站中的 Agent I 记录为 20 步，应与当前配置分开记录；下表仅引用根 README 明示的 Base-Lite 历史模型结果，不与当前动态榜或其他发布混合。

[来源](https://github.com/bird-bench/livesqlbench/blob/e15cd221267e06fabfaf6a3d4a69308280ce9a7c/README.md)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 官方 README 的 Base-Lite 历史结果（选取）

README 标为 2025-05-28 的 Base-Lite Model Base 结果；270 题，PostgreSQL；通过对应测试的任务占比；费用为历史作者报告值。确切模型快照、调用预算和重复次数缺失，不能据此做公平因果比较。

| 模型 | 成功率（%） | 平均费用（美元／题） |
| --- | --- | --- |
| o3-mini | 47.78 | 0.0233 |
| GPT-4.1 | 44.10 | 0.0336 |

事实位置：根目录 README 的模型表现部分；官方项目页的当前模型表现讨论 · [来源](https://github.com/bird-bench/livesqlbench/blob/e15cd221267e06fabfaf6a3d4a69308280ce9a7c/README.md)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

- **边界与混杂**：项目官网仍将论文标为 Coming Soon，本页仅依据已完整读取的官方协议文档，不声称读完尚未发布的论文。历史结果缺少完整模型快照、预算与方差，且当前代码不足以独立重建所有结果行；版本刷新与隐藏答案可降低部分泄露风险，但不能证明从未污染。
- **文档与复现冲突**：根文档与 Agent 文档中的数据库数量及旧注释存在冲突，优先采用明确发布元数据；当前基线代码无法直接运行全部历史模型行，故不擅自推定统一预算。
- **未覆盖缺口与下一步**：下一步应固定任务、数据库、业务规则与评分器提交，在同一批任务上构造规则变化前后的配对实验，分别测量查询正确性、管理后置条件以及旧规则缓存失效。

[来源](https://github.com/bird-bench/livesqlbench/blob/e15cd221267e06fabfaf6a3d4a69308280ce9a7c/README.md)
<!-- EVIDENCE:limitations:END -->
