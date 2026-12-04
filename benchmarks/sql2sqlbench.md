# SQL2SQLBench：面向六大数据库方言的细粒度 SQL 翻译基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.00785v1)<br>
> **DeepSeek-R1 — Oracle→* Translation Accuracy: 55.5%** (六方言中翻译点数最多的源方言 218 点)；**CrackSQL / DeepSeek-R1 — PostgreSQL / SQLServer / Snowflake / SQLite→*: 57.0% / 86.6% / 68.7% / 49.6%** (六方言中领先四席；MySQL→* 最高 Claude Sonnet 4.6 63.8%)<br>
> <sub>表 5，SQL2SQLBench 1,820 对跨方言查询（920 单点 + 900 多点组合，覆盖 18 库与 6 方言）的等价翻译准确率（%）。<em>渐进式验证仍有 16% 需人工审核（约 15 人时），且不同方言覆盖点分布与模型预训练语料均衡度不对称。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](sql2sqlbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/sql2sqlbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 基于翻译点定义语言（TPDL）覆盖六大数据库方言 920 个原子翻译点与 1,820 对多表查询的细粒度 SQL 方言翻译基准，配备三级渐进式语义等价验证流水线。 |
| **评测维度** | `Text-to-SQL` · `数据工程与 Warehouse` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.00785v1) · [💻 代码](https://github.com/TsinghuaDatabaseGroup/SQL2SQLBench) · [📊 结构化结果 JSON](../data/results/sql2sqlbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/fa90fb5879d28e7f8e6b93f6f1bc98c88d667941) |
| **相关评测** | [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [WikiSQL](wikisql.md) · [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/sql2sqlbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/sql2sqlbench-light.svg" />
  <img alt="SQL2SQLBench 主轨道成绩对比图（Oracle→* Translation Accuracy (%)）" src="../assets/charts/sql2sqlbench-light.svg" width="100%" />
</picture>

<sub>Oracle→* Translation Accuracy (%) · 30 条已记录结果 · 6 个骨干模型 · 已记录最佳：55.5%（Direct / DeepSeek-R1） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/sql2sqlbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部主文与附录（含数据库增强、TPDL 翻译点形式化、查询对合成算法、三级渐进式等价验证流水线、表 1–10 全部实验与敏感性分析），并核验官方 GitHub 仓库可访问；未复现实验，也未独立核验图表像素。

[arXiv:2612.00785v1](https://arxiv.org/html/2612.00785v1) · [Official code](https://github.com/TsinghuaDatabaseGroup/SQL2SQLBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

SQL2SQLBench（录用 KDD 2027）将数据库迁移与多方言 SQL 智能体的评测对象从“仅靠单库执行结果判断的简单跨方言改写”重构为**受控原子翻译点覆盖 + 语义等价性渐进验证**的诊断基准。

- **六方言增强数据库与 TPDL 原子翻译点**：测试床收集并跨方言转换 18 个真实数据库（源自 Oracle 官方文档、TPC-H/TPC-DS/BIRD 等 14 个开源基准及 Kaggle/SNAP 3 个领域库，含 154 张表、3,003 列，经 JSON/POINT 等稀有类型、跨方言保留字命名、外键约束及 `0 / ±INT_MAX / NULL` 边界值增强），配套 1,114 条真实参考查询，覆盖 MySQL 8.0、PostgreSQL 14（含 PostGIS）、Oracle 19c、SQL Server 2022、SQLite 3.45.1（含 SpatiaLite）与 Snowflake 六种方言。系统提出**翻译点定义语言（TPDL）**，以六元组 `[SrcDialect, TgtDialect, Category, SrcPattern, Condition, TgtPattern]` 刻画 Clause / Table / Column / Value 四类共 **920 个原子翻译点**（含配置敏感参数与跨方言类型映射策略），并通过贪心参考查询共享与子查询连接拼接生成 **1,820 对翻译查询**（920 对单点查询平均 3.2 表、3.2 JOIN；900 对 2–11 点组合查询平均 9.5 表、12.1 JOIN、4.7 子查询）。
- **渐进式三级等价验证流水线**：为克服单库执行漏判（作者抽检 PARROT 50 对查询发现 4 对实为不等价）与纯形式化验证开销过大问题，SQL2SQLBench 按三阶段判定等价性：（1）基于子查询/CTE 树由 LLM 层次化合成非空判别性轻量数据库并执行比对，以均值 26.5s 快速过滤 72% 不等价翻译；（2）经方言标准化改写规则送入形式化验证器裁决 12%（均值 64.3s）；（3）对超出形式化验证器语法支持的剩余 16% 进行人工审查（单条 5–7 分钟，共约 15 人时）。
- **相比既有基准的演化**：相比 BIRD-Dialect（72 点、0.67 点/SQL）、CrackSQL 评测集（135 点、1.5 点/SQL）与 PARROT（854 点、仅 1.6 表/SQL 且无等价形式化检验与点级标注），SQL2SQLBench 同时实现更高翻译点密度（3.6 点/SQL）、更复杂多表查询（均值 4.7 表）以及可定位根因的点级标签（语法幻觉、隐式类型转换、保留字、高级语法与配置敏感性）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主评测（表 5）在统一 1,820 对查询上比较 3 款规则式翻译器（`SQLGlot`、`Ora2Pg`、`SQLines`）与 8 款 LLM/智能体翻译器，使用相同渐进式等价验证流水线报告按源方言分组的翻译准确率（%）。

- **系统与模型口径**：6 款通用 LLM（`GPT-4o`、`Claude Sonnet 4.6`、`DeepSeek-V3`、`DeepSeek-R1`、`Qwen3-30B-A3B`、`Qwen3-Coder-30B-A3B-Instruct`）均使用作者手工设计的统一提示（附录 B.3 在 DeepSeek-R1 上验证该提示较 DSPy 优化高出 6 个百分点，55.0% vs 49.0%）；两款带数据库反馈/规则的框架 `CrackSQL` 与 `Mallet` 均以 `DeepSeek-R1` 为骨干。`Ora2Pg`、`SQLines` 与 `Mallet` 仅支持其覆盖的方言子集（其余列标 `–`）。
- **敏感性与无偏校验**：附录 B 验证了表模式变动（+10% 列与 5% 重命名对 LLM 造成约 1.2% 降幅而对 CrackSQL 无影响）、翻译点重采样（差异 <=2%）及文档检索嵌入器替换（CrackSQL 嵌入 vs `Qwen3-Embedding-0.6B` 差异 <=2%，82.0% vs 81.0%）的稳定性。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 5（SQL2SQLBench 1,820 对跨方言查询，覆盖 6 种数据库方言与 920 个 TPDL 翻译点）：11 款规则式与 LLM/框架式方言翻译器按源方言统计的等价翻译准确率（%，X→* 表示以 X 为源方言译至其余方言；– 表示该工具不支持该源方言）。

| 翻译器 | MySQL→*（%） | PostgreSQL→*（%） | Oracle→*（%） | SQLite→*（%） | SQLServer→*（%） | Snowflake→*（%） |
|---|---|---|---|---|---|---|
| CrackSQL (DeepSeek-R1) | 63.5 | 57.0 | 54.3 | 49.6 | 86.6 | 68.7 |
| Claude Sonnet 4.6 | 63.8 | 50.1 | 51.2 | 44.6 | 79.3 | 66.7 |
| DeepSeek-R1 | 62.5 | 50.8 | 55.5 | 43.4 | 76.6 | 65.0 |
| DeepSeek-V3 | 53.0 | 38.2 | 42.6 | 44.2 | 59.0 | 56.0 |
| GPT-4o | 53.0 | 40.8 | 40.4 | 43.0 | 53.3 | 53.1 |
| Qwen3-30B-A3B | 45.7 | 34.6 | 30.9 | 40.7 | 50.6 | 44.0 |
| Qwen3-Coder-30B-A3B | 42.5 | 28.8 | 30.6 | 31.4 | 47.5 | 38.3 |
| Mallet (DeepSeek-R1) | 27.6 | 20.0 | 16.0 | – | – | – |
| SQLines | 17.5 | 11.3 | 11.7 | – | 18.4 | – |
| SQLGlot | 16.2 | 15.5 | 12.7 | 15.5 | 19.9 | 17.2 |
| Ora2Pg | 8.0 | – | 4.3 | – | 3.1 | – |

来源：[表 5；表 4、表 6–10 与第 5.2–5.5 节](https://arxiv.org/html/2612.00785v1)。

- **结果支持的核心结论**：（1）**LLM 全面超越规则式工具但远未饱和**：规则式工具（SQLGlot 12.7%–19.9%，SQLines 11.3%–18.4%，Ora2Pg 3.1%–8.0%）在隐式类型转换、高级语法（递归 CTE/过程 SQL/优化提示）与配置敏感规则上几乎失效；推理模型 `DeepSeek-R1` 跨方言平均较 `DeepSeek-V3` 高近 10 个百分点，而配备目标库报错反馈与文档检索的 `CrackSQL` 在 4/6 源方言上领先（PostgreSQL 57.0%、SQLite 49.6%、SQL Server 86.6%、Snowflake 68.7%），但即使最强系统在 Oracle→*（55.5%）、PostgreSQL→*（57.0%）与 SQLite→*（49.6%）上仍处于 50%–57% 的爬坡区间；（2）**反馈驱动框架的致命盲区——语法幻觉**：在 65 对“源 SQL 在目标方言语法合法但语义不等价”的语法幻觉样例上（第 5.3 节），`CrackSQL` 反而弱于直接 LLM，因为目标库不报语法错导致反馈循环未触发改写；（3）**长度膨胀与多点衰减**：加入 100–400 个无关 SQL token 后，普通 LLM 因上下文干扰急剧掉分，而规则工具与 `CrackSQL` 较稳健；但翻译点数增至 10–11 点时，所有翻译器准确率均呈陡降趋势。
- **最强替代解释**：表 5 中 `CrackSQL` 与 `Mallet` 仅基于 `DeepSeek-R1` 运行，未与最新一代闭源推理模型（如 GPT-5/6、Claude Opus 5）配对，且 6 种源方言的翻译点基数不等（Oracle 218 点 vs Snowflake 120 点），直接跨列对比需结合点分布与配置条件解读。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

SQL2SQLBench 建立了多方言 SQL 迁移评测的新坐标，但其验证自动化程度、最新前沿模型覆盖与存储过程/事务级迁移仍存在明显缺口。

- **边界与混杂因素**：第一，渐进式等价验证仍有 16% 的查询因超出形式化验证器语法覆盖而依赖人工复核（约 15 人时），使得社区一键全自动复现外部新模型存在人工成本与评判一致性混杂；第二，部分翻译点由 LLM 从官方文档自动抽取并合成判别数据库，尽管经过等价校验与嵌入模型敏感性测试，组合查询的真实企业分布代表性仍弱于生产审计日志；第三，被测 LLM 主要为 2024–2026 早中期模型（GPT-4o、DeepSeek-R1/V3、Claude Sonnet 4.6、Qwen3-30B），且未报告单次运行的随机种子方差或端到端延迟/Token 成本对比。
- **未覆盖缺口与下一步控制**：下一步应扩展形式化验证器的方言重写覆盖以将 16% 人工审核压降至近零、纳入新一代前沿推理模型及跨方言 DDL/存储过程/触发器/事务隔离语义迁移任务，并补充真实企业数据库迁移日志作为防合成偏差的独立留出测试集。
<!-- EVIDENCE:limitations:END -->
