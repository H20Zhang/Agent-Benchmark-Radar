# BIRD-FanOut & GrainTraps：面向 Text-to-SQL 扇出重复计数与粒度陷阱的评测套件

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-21` · [原始来源](https://arxiv.org/html/2611.29009v2)<br>
> **Grain-FD (tool) / Claude Sonnet 5.5 — BIRD-FanOut train correct: 171 / 229** (扇出错误 10 次；无证据 151 / 229、扇出错误 31 次；FD (tool) 达 172 / 229)；**Grain-FD / GPT-5.6 Luna — BIRD-FanOut train correct: 171 / 229** (扇出错误 8 次；GrainTraps 无证据最高 Claude Sonnet 5.5 165 / 168)<br>
> <sub>表 1 与附录 C 表 2–4，BIRD-FanOut 训练集 229 道已审查失真题与 GrainTraps 168 次非控制运行（8 款 LLM 智能体 × 7 种数据证据臂，共 38,232 次运行）。<em>全部金标审查与扇出标注均由 LLM 评判完成（无人工标注），且智能体仅可见参考查询涉及的已知表子集。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](bird-fanout-graintraps.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/bird-fanout-graintraps.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-21` |
| **核心考察** | 面向 Text-to-SQL 连接扇出重复计数与六类粒度陷阱的双评测套件（BIRD-FanOut 486 题 + GrainTraps 59 题）及数据落地粒度审计框架，系统对比 7 种数据证据臂。 |
| **评测维度** | `Text-to-SQL` · `数据理解与探索` · `业务语义与交付` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.29009v2) · [💻 代码](https://github.com/ahmed-mahran/misqal) · [📊 结构化结果 JSON](../data/results/bird-fanout-graintraps.json) · [📚 引用 1](https://www.semanticscholar.org/paper/a13501e40a098a8c76fd3bb925eb7ebaa85af3b7) |
| **相关评测** | [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [LOCuST](locust.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) · [CAT-BIRD & CAT-Spider](cat-bird-spider.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bird-fanout-graintraps-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bird-fanout-graintraps-light.svg" />
  <img alt="BIRD-FanOut &amp; GrainTraps 主轨道成绩对比图（Correct (/229)）" src="../assets/charts/bird-fanout-graintraps-light.svg" width="100%" />
</picture>

<sub>Correct (/229) (tasks) · 32 条已记录结果 · 8 个骨干模型 · 已记录最佳：171 tasks（Grain-FD (tool) / Claude Sonnet 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/bird-fanout-graintraps.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（摘要、引言、聚合粒度条件命题 2.1、8 个 SQLite 基准的数据落地扇出审计、BIRD-FanOut 与 GrainTraps 构造细节、8 款 LLM 智能体 × 7 种证据臂的 38,232 次实验与附录 A–E 全量表格及局限性），并核验官方 GitHub 仓库（misqal）可访问；未复现实验。

[arXiv:2611.29009v2](https://arxiv.org/html/2611.29009v2) · [Official code](https://github.com/ahmed-mahran/misqal)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

BIRD-FanOut & GrainTraps 针对 Text-to-SQL 中最隐蔽的静默错误——**连接扇出重复计数（fan-out over-counting）与粒度错位**，首次构建了基于数据实测粒度条件的金标审计器及双轨评测套件，揭示了传统集合执行准确率（EX）不仅掩盖模型重算错误，其参考答案本身亦存在系统性扇出失真。

- **查询级粒度审计与双评测集**：作者基于“待聚合指标的实体粒度”与“各连接键引入的行重复倍数”两项模式 DDL 不可见的数据事实提出查询级粒度条件（命题 2.1），据此审计 8 个公开 SQLite 基准（表 5）：BIRD dev 存在 4.2% 失真金标（中位膨胀 6.3 倍），BIRD 官方 2025 年 11 月独立修订版修改了审计标为明确扇出项的 44%（未标出项仅 16%），而 BEAVER 真实企业数仓查询日志失真率高达 **23.9%**（22/92；生成数仓 9.1%，网络库 10.3%），Spider 1.0 仅 ≤0.2%。据此开源两套基准：（1）**BIRD-FanOut** 包含 486 道经审查的 BIRD 题（295 道失真题：229 训练 [含 183 道相对 Grain-FD 规则严格留出 + 46 道设计集] 与 66 dev；外加 191 道本应计重复的对照题）；（2）**GrainTraps** 包含 3 个合成 SQLite 库（`bookings`、`supply`、`shop`）上的 59 道题（29 道显式 + 27 道含糊配对 + 3 道对照），精准隔离扇形（Fan）、鸿沟（Chasm）、多对多（Many-to-many）、先排后连（Rank-then-attach）、投影连接与 NULL 分裂六类陷阱。
- **直接度量扇出/粒度错误**：除总体执行准确率外，基准并行统计确定性精确扇出匹配（复现失真金标或预设陷阱查询结果）与 LLM 裁判辅助判定的广义扇出/粒度错误数，弥补总体 EX 因混合其他错误而低估证据增益的盲区。
- **相比既有基准的演化**：区别于默认参考 SQL 完美无瑕且忽略连接基数语义的 BIRD、Spider 与 Spider 2.0，BIRD-FanOut & GrainTraps 首次把“数据模型粒度推理与先查数据再聚合的验证纪律”以及“数据侧自动推导的粒度函数依赖（Grain-FD）是否真能防错”转化为可复现智能体实验。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在 SQLite 沙箱中运行 8 款 LLM 智能体 × 7 种数据证据臂，总计完成 `38,232` 次智能体运行（均采用已知表协议，向模型展示参考查询所涉及的表结构，允许通过 `execute_sql` 工具最多探索 50 步并调用 `submit_answer` 提交最终 SQL）。

- **8 款智能体与 7 种证据臂**：横跨三个错误层级评测 `Claude Sonnet 5.5`、`Claude Haiku 5.5`、`GPT-5.6 Luna`、`DeepSeek V4.1 Flash`、`GPT-5.6 Terra`、`GLM-5.3-Flash`、`Gemini 3.5 Flash-Lite` 与 `Nemotron 3.5 Super`（NVIDIA Nemotron 3.5 Super VL 120B-A12B）。七个臂仅在提供给智能体的数据库统计/依赖证据上存在差异：`no evidence`、`Stats`（列级基数统计）、`Stats+Rep`（附加连接键重复倍数）、`FD`（纯函数依赖标签）、`FD (tool)`（强制调用 `cardinality_matrix` 工具）、`Grain-FD`（附加指标粒度、键重复数与 NULL 断依赖说明）及 `Grain-FD (tool)`。GrainTraps 每题重复 3 次（56 道非控制题 × 3 = 168 次/模型-臂），BIRD-FanOut train 229 道失真题每题运行 1 次（1,832 次/臂）。
- **成本与全库补充验证**：所有数据证据按表预计算缓存（大表最长达 27 分钟），提示词中位输入 token 从 `no evidence` 的 4.4k 增至 `Grain-FD` 的 8.7k 与 `Grain-FD (tool)` 的 7.7k；另在 150 道常规 BIRD Mini-Dev 题上验证引入 `FD (tool)` 不伤精度（+1.0 点 [-2.0, +4.2]）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

附录C表2、表3与表4（BIRD-FanOut train 229道审查失真题 & GrainTraps 168次非控制运行，已知表 SQL 智能体协议）：8款模型在 no evidence 与 Grain-FD (tool) 两臂上的 BIRD-FanOut 正确题数（/229）与扇出错误数（表4），以及无证据条件下的 GrainTraps 正确运行数（/168）。

| 模型 | 无证据正确（/229） | 无证据扇出错误 | Grain-FD (tool) 正确（/229） | Grain-FD (tool) 扇出错误 | GrainTraps 无证据正确（/168） |
|---|---|---|---|---|---|
| Claude Sonnet 5.5 | 151 | 31 | 171 | 10 | 165 |
| Claude Haiku 5.5 | 152 | 32 | 150 | 35 | 162 |
| GPT-5.6 Luna | 148 | 37 | 164 | 11 | 150 |
| DeepSeek V4.1 Flash | 140 | 36 | 150 | 31 | 147 |
| GPT-5.6 Terra | 142 | 43 | 147 | 27 | 145 |
| GLM-5.3-Flash | 134 | 46 | 130 | 39 | 130 |
| Gemini 3.5 Flash-Lite | 122 | 64 | 133 | 45 | 88 |
| Nemotron 3.5 Super | 116 | 48 | 112 | 42 | 83 |

来源：[附录 C 表 2–4；表 1、表 5–11 及第 6 节](https://arxiv.org/html/2611.29009v2)。

- **结果支持的核心结论**：（1）**纯函数依赖不优于列统计，唯独显式粒度证据稳定压低扇出**：跨全部 8 款模型汇总（表 1），GrainTraps 上 `FD`（12.1%）与 `FD (tool)`（13.1%）并未优于 `Stats`（12.8%），而 `Grain-FD` 与 `Grain-FD (tool)` 将粒度错误率从无证据的 17.4% 压低至 8.3% 与 7.7%；在 BIRD-FanOut train 上，`Grain-FD` 与 `Grain-FD (tool)` 将扇出错误率由无证据的 18.4%（`Stats` 17.0%）降至 13.6% 与 13.1%，在严格留出的 183 题上同样由 16.1% 降至 12.4% 与 12.2%（表 11：236 → 181 / 179 次）；（2）**主动探查数据的习惯强决定模型基线表现**：无证据时 GrainTraps 错误率从 2%（`Claude Sonnet 5.5` 3/168，98% 运行主动查表）横跨至 42%（`Nemotron 3.5 Super` 70/168，仅 11% 主动查表，表 6），但仅在提示中要求检查无法显著降低错误；（3）**准确率增幅小于扇出降幅的原因可量化**：BIRD 汇总准确率仅从 60.3% 升至 63.2–63.3%（约 +3 点），因为 229 道失真题中有 127 道自带的 BIRD 官方 hint 直接写死了错误重算公式，迫使模型在冲突提示间取舍，且其余失败多源于非扇出错误与无法跨连接拼接单表证据。
- **最强替代解释**：GrainTraps 由 Claude 智能体合成并仅保留强模型可解题，且无证据条件下两款 Claude 模型（3 与 5 次错误）远优于其余 6 款模型（18–70 次），因此跨模型横向排名在 GrainTraps 上可能存在生成器同源倾向；作者强调跨模型对比需谨慎，核心因果推断应聚焦同模型跨证据臂对比。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

BIRD-FanOut & GrainTraps 首次将数仓粒度理论与数据落地审计引入 Text-to-SQL 评测，但全自动 LLM 标注、已知表 Oracle 设置与 SQLite 单方言覆盖划定了其适用边界。

- **边界与混杂因素**：第一，全项目零人工标注——BIRD-FanOut 的金标修正、列角色判定与表 4 的广义扇出标注均由 LLM 评判完成，且其中 `Claude Haiku 5.5` 与 `GPT-5.6 Terra` 同时也是被测模型（尽管无裁判的精确扇出与审计指标趋势一致，且批次重评一致率达 98.7%）；第二，主实验采用已知表子集（将 BIRD 模式规模缩减至 27%），显著降低了真实生产环境中的跨库表定位难度；第三，7 个证据臂于 2026 年 11 月不同日期分别运行（`Stats+Rep` 最后运行且未做同日复测），云端 API 静默更新可能混杂细粒度臂间差值；第四，GrainTraps 规模小（59 题）、无留出集且含 46 道 BIRD train 题参与了 Grain-FD 规则设计，此外仅覆盖 SQLite（依赖 `rowid`），未审计 Spider 2.0 的 BigQuery/Snowflake 库。
- **未覆盖缺口与下一步控制**：后续应引入独立人工专家双盲校验 BIRD-FanOut 金标与多表组合粒度，将审计器扩展至 PostgreSQL/Snowflake/BigQuery 等企业数仓方言并支持子查询动态连接检测，同时开发直接针对智能体草稿 SQL 进行实时数据落地验证的闭环反馈工具。
<!-- EVIDENCE:limitations:END -->
