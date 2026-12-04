# LOCuST：面向官方统计目录级语义接地与宽表 Text-to-SQL 的双语基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-24` · [原始来源](https://arxiv.org/html/2611.32646v1)<br>
> **ColBERTv2 + 2-shot / GPT-6 Sol — EN End-to-End obs F1: 0.62** (NF1 0.52，严格 EX 0.10，荷兰语端到端 obs F1 0.62 / NF1 0.42)；**Oracle-Table Query Generation / GPT-6 Sol — EN Query Generation obs F1: 0.87** (荷兰语 obs F1 0.84)<br>
> <sub>表 V，LOCuST 保留测试域（英文 308 题、荷兰语 299 题，覆盖荷兰统计局 2,241 张宽表）的端到端与查询生成成绩。<em>严格 EX 在 94% 的常规生成查询上为 0，且测试集尚未纳入单位不兼容或不可回答问题。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](locust.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/locust.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-24` |
| **核心考察** | 面向官方统计局 2,241 张英荷双语宽编码 Parquet 表与 820 万三元组语义知识图谱的目录级检索与 DuckDB Text-to-SQL 基准。 |
| **评测维度** | `Text-to-SQL` · `数据理解与探索` · `业务语义与交付` · `数据库与表格` · `多源与异构数据` · `检索质量` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.32646v1) · [💻 代码](https://github.com/lagewel001/LOCuST) · [📊 结构化结果 JSON](../data/results/locust.json) · [📚 引用 0](https://www.semanticscholar.org/paper/baccfcf270c68da22c1cd35683af06e0e6667b6a) |
| **相关评测** | [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [Spider 2.0](spider-2.md) · [DDR-Bench](ddr-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/locust-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/locust-light.svg" />
  <img alt="LOCuST 主轨道成绩对比图（Observation F1）" src="../assets/charts/locust-light.svg" width="100%" />
</picture>

<sub>Observation F1 · 16 条已记录结果 · 4 个骨干模型 · 已记录最佳：0.62（ColBERTv2 + 2-shot / GPT-6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/locust.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（摘要、引言、官方统计宽表与 OData3 语义知识图谱构造、表检索/查询生成/端到端三阶段任务定义、Observation F1 指标设计、表 I–X 全部实验结果、透视消融实验与讨论限制），并核验官方 GitHub 仓库可访问；未复现实验。

[arXiv:2611.32646v1](https://arxiv.org/html/2611.32646v1) · [Official code](https://github.com/lagewel001/LOCuST)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

LOCuST 将 Text-to-SQL 评测从“单库窄表与问题级非结构化提示”推进至**开放目录级千表检索 + 独立语义知识图谱元数据接地 + 宽编码多维数据立方体查询**的真实官方统计场景。

- **大规模官方统计语料与元数据知识图谱**：基准收录荷兰统计局（Statistics Netherlands / CBS）22 个主题领域的 2,241 张真实 OData3 Parquet 宽表（DuckDB 执行），拆分为英文 `LOCuST-en`（1,030 张表、均值 32.40 列、中位数 12 列、最宽超 1,200 列；1,299 道题，其中 308 道保留域测试题）与荷兰语 `LOCuST-nl`（1,211 张表、均值 34.55 列、中位数 10 列；1,260 道题，其中 299 道保留域测试题）。每张表的指标与维度值均以不透明编码存储，真正语义独立存放于配套 RDF/语义知识图谱中（表 III：英文 1,701,066 条三元组，含 21,157 个独立指标、80.6% 具 QUDT 单位、435 个维度与 32,737 个维度码；荷兰语 6,531,863 条三元组，含 15,400 个指标、93.5% 具 QUDT 单位、604 个维度与 88,169 个维度码）。问题覆盖 `VALUE`、`SUM`、`AVG`、`MIN`、`MAX`、`JOIN`、`PROP`、`AGGJOIN` 八类查询。
- **三阶段评测与 Observation F1 细粒度诊断指标**：任务按难度解耦为（1）目录级表检索（Recall@k / Precision-Recall@k）、（2）给定真实表的查询生成、（3）检索+生成端到端问答。鉴于常规执行准确率（`EX_S` / `EX_L`）对列格式约定极度敏感，作者提出基于所选（指标, 维度）观测对集合计算的 `obs F1`（由 `msr F1` 与 `dim F1` 构成），并与数值集合 `NF1` 及严格/宽松 EX 互补判分。
- **相比既有基准的演化**：相较 Spider/BIRD 的常规窄表（均值 5.10 / 7.26 列）以及 Spider 2.0/BEAVER 局限于单库闭域且缺乏发布方原生语义图谱，LOCuST 首次将千表级跨年度消歧、非英语低资源语言（荷兰语）及基于正式元数据图谱的编码接地纳入同一可执行评测流水线。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

测试集采用领域留出划分（6 个保留领域：Education、Energy、International trade、Manufacturing、Nature and environment、Security and justice），全部表以 Parquet 挂载在 DuckDB 上执行，禁止向模型暴露测试域参考 SQL。

- **基线模型与统一检索/提示协议**：表检索对比稀疏 `BM25+` 与使用训练集困难负采样微调的稠密 `ColBERTv2`（每题采样 10 张负表）。查询生成与端到端问答评测 4 款开箱即用 LLM（`GPT-6 Sol`、`Claude 5 Sonnet`、`Qwen3.8-27B`、`Llama 4 Maverick`），均采用完全一致的 2-shot 提示模板，将真实表（查询生成）或 ColBERTv2 召回的 top-5 表（端到端）对应的知识图谱子图序列化为带 QUDT 单位、`xkos:isPartOf` 层级及节点相关分数的层次列表，并摘要化时间/地理大维度以适配上下文长度。
- **透视消融对照**：另设官方统计常见展示格式的 `PIVOT` 消融实验（表 X），要求模型按指标或指定维度对 DuckDB 输出做行列透视，在固定底层语义目标的前提下单独检验复杂 SQL 输出变换对语法有效性与宽松 EX 的影响。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表V(b)（LOCuST-en 保留测试域 n=308 题，端到端 QA：ColBERTv2 召回 top-5 表 + 2-shot 提示）：4款基线模型在 DuckDB 上的严格/宽松执行准确率（EX_S / EX_L）、数值 F1（NF1）及指标/维度/观测 F1（msr F1 / dim F1 / obs F1）。

| 模型 | EX_S | EX_L | NF1 | msr F1 | dim F1 | obs F1 |
|---|---|---|---|---|---|---|
| GPT-6 Sol | 0.10 | 0.11 | 0.52 | 0.66 | 0.77 | 0.62 |
| Claude 5 Sonnet | 0.07 | 0.11 | 0.42 | 0.62 | 0.71 | 0.57 |
| Qwen3.8-27B | 0.07 | 0.09 | 0.38 | 0.57 | 0.63 | 0.50 |
| Llama 4 Maverick | 0.05 | 0.07 | 0.30 | 0.53 | 0.57 | 0.47 |

来源：[表 V(b)；表 IV、表 V(a) 及表 VI–X](https://arxiv.org/html/2611.32646v1)。

- **结果支持的核心结论**：（1）**目录检索与编码接地构成双重瓶颈**：即使使用微调后的 `ColBERTv2`，英文与荷兰语 R@5 也仅达 0.71 与 0.61（远高于 `BM25+` 的 0.36 与 0.14，表 IV）；引入检索误差后，最优模型 `GPT-6 Sol` 的英文 `obs F1` 从给定真实表时的 0.87（`NF1` 0.74，表 V(a)）大幅跌至端到端的 0.62（`NF1` 0.52），荷兰语端到端亦停留在 `obs F1` 0.62、`NF1` 0.42（`Claude 5 Sonnet` 0.54、`Qwen3.8-27B` 0.49、`Llama 4 Maverick` 0.38），而 `JOIN` 与 `AGGJOIN` 端到端有效查询中仅 27% 与 18% 选对了表；（2）**严格 EX 掩盖真实区分度与维度编码失误**：在全部 4,842 条常规生成查询中，严格 EX 为 0 的比例高达 94%，且在查询生成阶段有 17–53% 的运行 `obs F1 = 1` 且 `NF1 = 1` 却因省略过滤维度列导致 `EX_L = 0`；错误分析（表 VIII）表明，遗漏或错选维度编码是最普遍失败（英文缺维度 18–23%、多/错维度 14–36%，荷兰语达 27–35% 与 26–52%），且 45 道英文题与 79 道荷兰语题上四款模型全体选错维度；（3）**透视 SQL 显著抬高语法失败但不改变数据接地**：表 X 消融显示，要求 `PIVOT` 后语法错误率由英文 1–8% 激增至 11–34%（荷兰语由 3–16% 升至 18–43%），拉低严格 `obs F1` 0.08–0.22，但将维度移至列头反而使 `EX_L` 表面上升 0.05–0.28（宽松 `obs F1` 变化不超过 0.04）。
- **最强替代解释**：当前基线仅使用静态单轮 2-shot 提示配合固定 top-5 检索结果，未测试允许反复查询知识图谱与试运行 DuckDB 纠错的多步工具调用智能体，因此表 V(b) 反映的是单轮检索增强生成下界而非成熟多步数据智能体的上限。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

LOCuST 将真实统计局目录检索、多语言语义知识图谱与编码宽表引入 Text-to-SQL，但标注生成偏差、不可回答题缺位以及纯单轮基线设置划定了当前可推断边界。

- **边界与混杂因素**：第一，英文与荷兰语问题标注流程存在不对称——英文部分由 GPT-4.1 起草再经人工审核，表述偏冗长且显式点出目标表细节，而荷兰语依赖更多人工改写因而更口语化与含糊（表 IV 中荷兰语 `BM25+` R@5 仅 0.14 对比英文 0.36 部分源于此）；第二，尽管知识图谱包含 QUDT 单位与计算口径元数据，当前测试集尚未纳入“不兼容单位聚合”“虚假前提”或“数据未公开/口径变更”等不可回答问题；第三，`obs F1` 只衡量所选观测对而不验证聚合算子与范围过滤正确性（`obs F1 = 1` 的可执行查询中仅 76% 同时满足 `NF1 = 1`），必须与 `NF1` 和执行指标联合解读；第四，仅评测 4 款单轮提示模型，缺失多轮 agentic 探索与纠错基线。
- **未覆盖缺口与下一步控制**：后续版本应向训练与测试集补充跨单位冲突及不可回答拒答子集，对英荷双语采用对称的人类自然提问采集协议，并在统一工具预算下评测可自主遍历语义知识图谱与 DuckDB 沙箱的多步数据智能体。
<!-- EVIDENCE:limitations:END -->
