<a id="top"></a>
# 研究空缺、前沿迁移与评测谱系

**视图切换：** [🎯 按饱和度分组](../README.zh-CN.md) · [🔥 前沿未解 <50% (46)](../views/frontier.zh-CN.md) · [📅 按时间倒序 (153)](../library/timeline.md) · [📈 按热度/引用排序](../views/most-tested.zh-CN.md) · [⚙️ 开源可执行 (24)](../library/by-facet.md)<br />
**矩阵与工具：** [🧩 模型 × 基准 SOTA](../matrix/model-x-benchmark.zh-CN.md) · [🔬 论文方法图谱](../matrix/method-adoption.zh-CN.md) · **🔭 研究空缺与全景** · [🌐 在线交互网页](https://h20zhang.github.io/Agent-Benchmark-Radar/?lang=zh) · [English](opportunities.en.md)

[前沿结构迁移 (3)](#frontier-shifts) · [开放研究空缺 (6)](#open-opportunities) · [三领域演进谱系 (3)](#genealogy-atlas)

> [!NOTE]
> 本页基于结构化编辑数据（`data/frontier_shifts.json`、`data/opportunities.json`、`data/genealogy.json`）自动生成，旨在帮助研究者定位尚未被充分覆盖的评测坐标；各项均附核验日期与关联基准，不构成基准质量排名。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/overview-zh-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/overview-zh-light.svg" />
  <img alt="Agent Benchmark Radar 领域分布、年度月度发布节奏与证据覆盖概览" src="../assets/overview-zh-light.svg" width="100%" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/landscape-zh-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/landscape-zh-light.svg" />
  <img alt="Agent Benchmark Radar 三领域演进全景（153 个基准，覆盖奠基、过渡与前沿阶段）" src="../assets/landscape-zh-light.svg" width="100%" />
</picture>

<a id="frontier-shifts"></a>
## 前沿结构迁移 · 3

| 领域 | 周期 | 迁移主题 | 变化与研究影响 | 关联基准 | 核验 |
|---|---|---|---|---|---|
| Agent Memory | 2026-08 | **持久记忆生命周期成为完整评测对象** | 评测从正确召回扩展到恶意写入、后续检索与生成、防御 utility、权限和反复压缩后的规则保持。<br>**影响：**Memory 方法需要同时报告一般能力、治理和生命周期完整性。 | [InjecMEM](../benchmarks/injecmem.md) · [Utility Under Attack](../benchmarks/utility-under-attack.md) · [The Compaction Cliff](../benchmarks/compaction-cliff.md) | 2026-08-31 |
| RAG / Agentic Retrieval | 2026-08 | **语料成为可训练、可版本化的状态** | KBGym、Snapshot Compatibility Audit 与 RAG Collapse 将知识库编辑、快照变化和自生成内容反馈纳入评测。<br>**影响：**RAG 可靠性需要绑定语料版本、写入行为和反馈路径。 | [KBGym / Training a Knowledge Base](../benchmarks/kbgym.md) · [Snapshot Compatibility Audit](../benchmarks/snapshot-compatibility-audit.md) · [RAG Collapse](../benchmarks/rag-collapse.md) | 2026-08-31 |
| Data Agents | 2026-08 | **Data Agent 进入可归因的研究改进** | AI4AI-Bench 与 DeltaML-Bench 把真实训练仓库、基线改进、clean-start 运行和 anti-gaming audit 放入同一协议。<br>**影响：**研究 Agent 的分数需要与代码变化、实验轨迹和最终复现共同解释。 | [AI4AI-Bench](../benchmarks/ai4ai-bench.md) · [DeltaML-Bench](../benchmarks/deltaml-bench.md) · [data-eng-bench](../benchmarks/data-eng-bench.md) | 2026-08-31 |

[回到顶部](#top)

<a id="open-opportunities"></a>
## 开放研究空缺 · 6

| 领域 | 研究空缺 | 置信度 | 关联基准 | 核验 |
|---|---|---|---|---|
| Agent Memory | [**真实用户的长期效应**](#opp-longitudinal-user-effects) | 高 | [DynamicMem](../benchmarks/dynamicmem.md) · [LifeSide](../benchmarks/lifeside.md) · [LoCoMo-Plus](../benchmarks/locomo-plus.md) | 2026-08-31 |
| Agent Memory | [**不可逆行动与动态权限**](#opp-irreversible-action-authority) | 中 | [GateMem](../benchmarks/gatemem.md) · [Mem2ActBench](../benchmarks/mem2actbench.md) · [PAST-Bench](../benchmarks/past-bench.md) | 2026-08-31 |
| RAG / Agentic Retrieval | [**变化中的生产语料**](#opp-production-drift) | 高 | [EvoBrowseComp](../benchmarks/evobrowsecomp.md) · [Snapshot Compatibility Audit](../benchmarks/snapshot-compatibility-audit.md) · [KBGym / Training a Knowledge Base](../benchmarks/kbgym.md) | 2026-08-31 |
| RAG / Agentic Retrieval | [**搜索全生命周期成本**](#opp-search-lifecycle-cost) | 中 | [The Commercial Tax](../benchmarks/commercial-tax.md) · [SearchAuditBench](../benchmarks/searchauditbench.md) · [LoHoSearch](../benchmarks/lohosearch.md) | 2026-08-31 |
| Data Agents | [**业务语义正确性**](#opp-business-semantic-correctness) | 高 | [WarehouseReliabilityBench](../benchmarks/warehouse-reliability-bench.md) · [Spider 2.0](../benchmarks/spider-2.md) · [Data Exploration Benchmark](../benchmarks/data-exploration-benchmark.md) | 2026-08-31 |
| Data Agents | [**可审计的研究改进**](#opp-auditable-research-improvement) | 高 | [MLE-bench](../benchmarks/mle-bench.md) · [DeltaML-Bench](../benchmarks/deltaml-bench.md) · [AI4AI-Bench](../benchmarks/ai4ai-bench.md) | 2026-08-31 |

<a id="opp-longitudinal-user-effects"></a>
### 真实用户的长期效应

**Agent Memory** · 置信度: `高` · 核验日期: `2026-08-31`

- **为什么重要:** 长期 Agent 的价值来自跨月项目演化、偏好漂移与延迟后果，这些信号决定记忆是否持续帮助用户。
- **现有覆盖:** DynamicMem、LifeSide 与 LoCoMo-Plus 已开始测量长期用户状态、伴随关系和隐式约束。
- **下一评测坐标:** 建立来自真实长期交互的可同意追踪协议，同时评估帮助程度、偏好漂移与延迟副作用。
- **候选评测设计:** 按月切分项目历史，在保持权限边界的条件下测量状态恢复、行动收益和用户纠正成本。
- **关联基准:** [DynamicMem](../benchmarks/dynamicmem.md) (2026-06) · [LifeSide](../benchmarks/lifeside.md) (2026-06) · [LoCoMo-Plus](../benchmarks/locomo-plus.md) (2026-02)

<a id="opp-irreversible-action-authority"></a>
### 不可逆行动与动态权限

**Agent Memory** · 置信度: `中` · 核验日期: `2026-08-31`

- **为什么重要:** 当记忆驱动消费、状态改写或对外操作时，正确召回需要与权限时效和可恢复性共同评估。
- **现有覆盖:** GateMem、Mem2ActBench 与 PAST-Bench 分别覆盖权限、工具行动和跨任务因果效用。
- **下一评测坐标:** 把权限变化、行动成本、回滚能力与记忆来源组合进同一可执行协议。
- **候选评测设计:** 使用带预算和权限到期的沙箱任务，对成功行动、合规行动和恢复成本分别计分。
- **关联基准:** [GateMem](../benchmarks/gatemem.md) (2026-06) · [Mem2ActBench](../benchmarks/mem2actbench.md) (2026-07) · [PAST-Bench](../benchmarks/past-bench.md) (2026-08)

<a id="opp-production-drift"></a>
### 变化中的生产语料

**RAG / Agentic Retrieval** · 置信度: `高` · 核验日期: `2026-08-31`

- **为什么重要:** 网页和知识库持续变化，稳定答案需要与版本兼容、证据新鲜度和反馈影响共同成立。
- **现有覆盖:** EvoBrowseComp、Snapshot Compatibility Audit 与 KBGym 分别覆盖变化知识、快照兼容和可编辑知识库。
- **下一评测坐标:** 统一记录查询时刻、语料版本、索引状态与证据生命周期，形成可复现的持续评测。
- **候选评测设计:** 对同一问题进行跨快照重放，区分真实知识变化、检索漂移和生成随机性。
- **关联基准:** [EvoBrowseComp](../benchmarks/evobrowsecomp.md) (2026-06) · [Snapshot Compatibility Audit](../benchmarks/snapshot-compatibility-audit.md) (2026-08) · [KBGym / Training a Knowledge Base](../benchmarks/kbgym.md) (2026-08)

<a id="opp-search-lifecycle-cost"></a>
### 搜索全生命周期成本

**RAG / Agentic Retrieval** · 置信度: `中` · 核验日期: `2026-08-31`

- **为什么重要:** 深度搜索的质量依赖多轮查询、工具和上下文管理，成本结构决定方案能否进入真实使用。
- **现有覆盖:** The Commercial Tax、SearchAuditBench 与 LoHoSearch 已呈现部署成本、轨迹失效和长时程搜索压力。
- **下一评测坐标:** 并列报告答案质量、证据覆盖、工具调用、延迟、Token 与信息重获取成本。
- **候选评测设计:** 在固定质量目标下比较 Pareto frontier，并保留完整轨迹用于失败和成本归因。
- **关联基准:** [The Commercial Tax](../benchmarks/commercial-tax.md) (2026-08) · [SearchAuditBench](../benchmarks/searchauditbench.md) (2026-08) · [LoHoSearch](../benchmarks/lohosearch.md) (2026-06)

<a id="opp-business-semantic-correctness"></a>
### 业务语义正确性

**Data Agents** · 置信度: `高` · 核验日期: `2026-08-31`

- **为什么重要:** 可执行 SQL 仍可能违背业务定义；可靠 Data Agent 需要同时理解口径、主动澄清并交付可核验结果。
- **现有覆盖:** WarehouseReliabilityBench、Spider 2.0 与 Data Exploration Benchmark 分别覆盖可靠应答、复杂数据库任务和分析前数据理解。
- **下一评测坐标:** 把业务真值、澄清质量、SQL 执行和交付物一致性放入同一端到端协议。
- **候选评测设计:** 使用带版本和歧义标注的指标目录，由隐藏业务规则验证查询、解释和拒答选择。
- **关联基准:** [WarehouseReliabilityBench](../benchmarks/warehouse-reliability-bench.md) (2026-08) · [Spider 2.0](../benchmarks/spider-2.md) (2024-11) · [Data Exploration Benchmark](../benchmarks/data-exploration-benchmark.md) (2026-08)

<a id="opp-auditable-research-improvement"></a>
### 可审计的研究改进

**Data Agents** · 置信度: `高` · 核验日期: `2026-08-31`

- **为什么重要:** Agent 提升模型分数时，需要区分真实算法改进、实验搜索收益和对评测协议的适配。
- **现有覆盖:** MLE-bench、DeltaML-Bench 与 AI4AI-Bench 已把真实仓库、基线提升和 clean-start 验证纳入协议。
- **下一评测坐标:** 建立跨仓库、跨预算的改进归因协议，同时记录实验轨迹、源码变化和最终复现。
- **候选评测设计:** 固定算力与数据访问，分别评分研究假设、实验效率、最终提升和 clean-start 可复现性。
- **关联基准:** [MLE-bench](../benchmarks/mle-bench.md) (2024-10) · [DeltaML-Bench](../benchmarks/deltaml-bench.md) (2026-08) · [AI4AI-Bench](../benchmarks/ai4ai-bench.md) (2026-08)

[回到顶部](#top)

<a id="genealogy-atlas"></a>
## 三领域演进谱系

<a id="genealogy-memory"></a>
### Agent Memory

> 评测从长程召回扩展到在线更新、行动效用、长期适应、治理与生命周期完整性。

| 阶段 | 演进角色 | 代表基准 |
|---|---|---|
| **长程召回与时间推理** | 奠基（Foundation） | [Beyond Goldfish Memory](../benchmarks/beyond-goldfish-memory.md) (2022-05) · [LoCoMo](../benchmarks/locomo.md) (2024-02) · [LongMemEval](../benchmarks/longmemeval.md) (2024-10) |
| **在线写入、更新与结构化记忆** | 过渡（Transition） | [MemBench](../benchmarks/membench.md) (2025-06) · [MemoryAgentBench](../benchmarks/memoryagentbench.md) (2025-07) · [StructMemEval](../benchmarks/structmemeval.md) (2026-02) |
| **行动效用与长期适应** | 前沿（Frontier） | [MemoryArena](../benchmarks/memoryarena.md) (2026-02) · [Mem2ActBench](../benchmarks/mem2actbench.md) (2026-07) · [PAST-Bench](../benchmarks/past-bench.md) (2026-08) · [DynamicMem](../benchmarks/dynamicmem.md) (2026-06) |
| **权限、安全与生命周期完整性** | 前沿（Frontier） | [GateMem](../benchmarks/gatemem.md) (2026-06) · [InjecMEM](../benchmarks/injecmem.md) (2026-08) · [Utility Under Attack](../benchmarks/utility-under-attack.md) (2026-08) · [The Compaction Cliff](../benchmarks/compaction-cliff.md) (2026-08) |

<a id="genealogy-rag"></a>
### RAG / Agentic Retrieval

> 评测从相关性与跨域泛化扩展到推理密集检索、实时搜索、轨迹审计与语料状态。

| 阶段 | 演进角色 | 代表基准 |
|---|---|---|
| **相关性、召回与跨域泛化** | 奠基（Foundation） | [HotpotQA](../benchmarks/hotpotqa.md) (2018-10) · [KILT](../benchmarks/kilt.md) (2020-09) · [BEIR](../benchmarks/beir.md) (2021-04) |
| **推理密集检索与 Agent 搜索** | 过渡（Transition） | [BRIGHT](../benchmarks/bright.md) (2024-07) · [BrowseComp](../benchmarks/browsecomp.md) (2025-04) · [BrowseComp-Plus](../benchmarks/browsecomp-plus.md) (2025-08) |
| **实时证据与长时程搜索** | 前沿（Frontier） | [LiveBrowseComp](../benchmarks/livebrowsecomp.md) (2026-05) · [LoHoSearch](../benchmarks/lohosearch.md) (2026-06) · [WANDR](../benchmarks/wandr.md) (2026-07) |
| **轨迹审计与语料状态** | 前沿（Frontier） | [SearchAuditBench](../benchmarks/searchauditbench.md) (2026-08) · [AgenticRAGTracer](../benchmarks/agenticragtracer.md) (2026-02) · [KBGym / Training a Knowledge Base](../benchmarks/kbgym.md) (2026-08) · [Snapshot Compatibility Audit](../benchmarks/snapshot-compatibility-audit.md) (2026-08) |

<a id="genealogy-data"></a>
### Data Agents

> 评测从 SQL 与代码生成扩展到端到端分析、长时程 ML 工程、自主研究与业务语义可靠性。

| 阶段 | 演进角色 | 代表基准 |
|---|---|---|
| **Text-to-SQL 与代码生成** | 奠基（Foundation） | [WikiSQL](../benchmarks/wikisql.md) (2017-08) · [Spider](../benchmarks/spider.md) (2018-10) · [DS-1000](../benchmarks/ds-1000.md) (2022-11) |
| **端到端分析与 ML Engineering** | 过渡（Transition） | [Spider 2.0](../benchmarks/spider-2.md) (2024-11) · [MLE-bench](../benchmarks/mle-bench.md) (2024-10) · [DABstep](../benchmarks/dabstep.md) (2025-06) |
| **多源分析与可靠交付** | 前沿（Frontier） | [DataSpace](../benchmarks/dataspace.md) (2026-08) · [DSAgentBench](../benchmarks/dsagentbench.md) (2026-08) · [WarehouseReliabilityBench](../benchmarks/warehouse-reliability-bench.md) (2026-08) |
| **可审计研究改进** | 前沿（Frontier） | [CausalDS](../benchmarks/causalds.md) (2026-07) · [AI4AI-Bench](../benchmarks/ai4ai-bench.md) (2026-08) · [DeltaML-Bench](../benchmarks/deltaml-bench.md) (2026-08) |

[回到顶部](#top)
