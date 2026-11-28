# Data Engineering Benchmark：容器内可执行的数据工程任务

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-07-29` · [原始来源](https://github.com/Snowflake-Labs/data-eng-bench)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](data-eng-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-07-29` |
| **核心考察** | 面向仓库规模 dbt 转换的可执行数据工程基准，在 DuckDB 与 Snowflake 上做隐藏行级核验。 |
| **评测维度** | `数据工程与 Warehouse` · `数据库与表格` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📦 仓库](https://github.com/Snowflake-Labs/data-eng-bench) |
| **相关评测** | [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [DAComp](dacomp.md) · [DSAgentBench](dsagentbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对下述官方协议、实现配置和可获得结果；未独立复现实验，未声称完整论文阅读。

- **核对范围**：完整读取官方 README、提交协议、指标计算源码与所述配置，并核对修复提交说明；未逐个审计全部 103 项任务，也未找到官方论文。

[官方仓库文档 · a3278ad102829a6084dde086244a0ef665a8011c · 2026-09-30](https://github.com/Snowflake-Labs/data-eng-bench/blob/a3278ad102829a6084dde086244a0ef665a8011c/README.md)

模型结果缺口：本次未能读取官方 Harbor 成绩，固定提交内也没有模型结果行；不以任务数量或配置示例冒充实验成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

data-eng-bench 将代理置于容器化 dbt 工程中，依据工单式需求修改或新建数据模型、执行转换并修复故障，再由隐藏 pytest 验证器逐行比对物化数据与参考结果。

- **测量对象与构造**：103 项任务共享一个合成零售数据仓库，支持本地 DuckDB 或 Snowflake 隔离克隆库运行，覆盖分析建模、缺陷修复、维度／快照管理与增量数据工程。

[来源](https://github.com/Snowflake-Labs/data-eng-bench/blob/a3278ad102829a6084dde086244a0ef665a8011c/README.md)

<!-- EDITORIAL-METHOD:START -->
- **相比既有基准**：相比 Spider 一类仅提交单条 SQL 的基准，Data Engineering Benchmark 以容器内工程产物、环境约束与可执行测试为终点，定位更贴近 DAComp 的工程侧；不过当前可核验材料仅支持协议定位，不足以填入模型结果或推断系统排名。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与评测协议

- **提交与指标口径**：官方提交协议要求固定数据集版本、覆盖全部任务且每题至少运行 3 次，报错与违规运行均计零。指标源码中，Accuracy 定义为成功运行数除以全部运行数，而按任务平均的 pass@2 / pass@3 分开计算，不能混用。
- **配置与资源示例**：示例配置给出 Claude Code / Claude Opus 4.8 / high、3 次尝试与 4 路并发，属于可运行模板而非已测成绩。已检查的一份任务配置为代理 4,000 秒、验证器 3,000 秒、2 CPU 与 8,000 MB 内存；未核对全部任务前不能宣称为统一预算。

[来源](https://github.com/Snowflake-Labs/data-eng-bench/blob/a3278ad102829a6084dde086244a0ef665a8011c/README.md)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

- **边界与证据缺口**：本次仅完整核对官方总说明、提交协议、指标源码与示例配置，未逐题审计全部任务，亦未发现官方论文。链接的 Harbor 榜单无法读取且仓库内无已提交结果行，因此不能填入模型分数或推断修复后重跑情况；已确认修复涉及 Snowflake 连接与清理，仅编译或解析通过不能替代端到端复验。
- **隔离与环境混杂**：官方说明将一项时区敏感的 DuckDB 任务标为建议性结果；旧版 Harbor 可能静默忽略禁用网页工具的设置，而参考解法已经公开，必须验证隔离确实生效。
- **未覆盖缺口与下一步**：下一步应固定验证器与后端版本，对同一模型完成 3 次全量运行，分别报告运行级准确率、任务级 pass@k、环境故障与违规取消比例，并在协议修复前后用相同代理重跑且严格隔离公开参考答案。

[来源](https://github.com/Snowflake-Labs/data-eng-bench/blob/a3278ad102829a6084dde086244a0ef665a8011c/README.md)
<!-- EVIDENCE:limitations:END -->
