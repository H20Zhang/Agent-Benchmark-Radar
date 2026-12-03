<a id="top"></a>
# Research Opportunities, Frontier Shifts & Genealogy Atlas

**Views:** [🎯 By Saturation](../README.md) · [🔥 Frontier <50% (46)](../views/frontier.md) · [📅 By Time (153)](../library/timeline.en.md) · [📈 Most Tested & Cited](../views/most-tested.md) · [⚙️ Open & Executable (24)](../library/by-facet.en.md)<br />
**Matrices & Tools:** [🧩 Model × Benchmark](../matrix/model-x-benchmark.md) · [🔬 Method Adoption](../matrix/method-adoption.md) · **🔭 Opportunities** · [🌐 Live Web Explorer](https://h20zhang.github.io/Agent-Benchmark-Radar/) · [简体中文](opportunities.md)

[Frontier Shifts (3)](#frontier-shifts) · [Open Research Opportunities (6)](#open-opportunities) · [Three-Domain Genealogy Atlas (3)](#genealogy-atlas)

> [!NOTE]
> Generated from structured editorial data (`data/frontier_shifts.json`, `data/opportunities.json`, `data/genealogy.json`) to help researchers locate under-covered evaluation coordinates. Each entry carries a verification date and linked benchmarks and is not a quality ranking.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/overview-en-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/overview-en-light.svg" />
  <img alt="Agent Benchmark Radar domain balance, yearly release cadence, and evidence coverage overview" src="../assets/overview-en-light.svg" width="100%" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/landscape-en-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/landscape-en-light.svg" />
  <img alt="Agent Benchmark Radar three-domain evolution landscape (153 benchmarks across foundation, transition, and frontier stages)" src="../assets/landscape-en-light.svg" width="100%" />
</picture>

<a id="frontier-shifts"></a>
## Frontier Shifts · 3

| Area | Period | Shift | Delta & consequence | Linked benchmarks | Verified |
|---|---|---|---|---|---|
| Agent Memory | 2026-08 | **Persistent-memory lifecycle becomes a complete evaluation object** | Evaluation expands from correct recall to malicious writes, later retrieval and generation, defense utility, authority, and rule survival after repeated compaction.<br>**Consequence: **Memory methods now need to report general capability, governance, and lifecycle integrity together. | [InjecMEM](../benchmarks/injecmem.en.md) · [Utility Under Attack](../benchmarks/utility-under-attack.en.md) · [The Compaction Cliff](../benchmarks/compaction-cliff.en.md) | 2026-08-31 |
| RAG / Agentic Retrieval | 2026-08 | **The corpus becomes trainable, versioned state** | KBGym, Snapshot Compatibility Audit, and RAG Collapse bring knowledge-store editing, snapshot change, and self-authored feedback into evaluation.<br>**Consequence: **RAG reliability now needs to bind claims to corpus versions, write behavior, and feedback paths. | [KBGym / Training a Knowledge Base](../benchmarks/kbgym.en.md) · [Snapshot Compatibility Audit](../benchmarks/snapshot-compatibility-audit.en.md) · [RAG Collapse](../benchmarks/rag-collapse.en.md) | 2026-08-31 |
| Data Agents | 2026-08 | **Data agents move into attributable research improvement** | AI4AI-Bench and DeltaML-Bench combine real training repositories, baseline improvement, clean-start runs, and anti-gaming audits.<br>**Consequence: **Research-agent scores now need joint interpretation with code changes, experiment trajectories, and final reproduction. | [AI4AI-Bench](../benchmarks/ai4ai-bench.en.md) · [DeltaML-Bench](../benchmarks/deltaml-bench.en.md) · [data-eng-bench](../benchmarks/data-eng-bench.en.md) | 2026-08-31 |

[Back to top](#top)

<a id="open-opportunities"></a>
## Open Research Opportunities · 6

| Area | Opportunity | Confidence | Linked benchmarks | Verified |
|---|---|---|---|---|
| Agent Memory | [**Longitudinal real-user effects**](#opp-longitudinal-user-effects) | High | [DynamicMem](../benchmarks/dynamicmem.en.md) · [LifeSide](../benchmarks/lifeside.en.md) · [LoCoMo-Plus](../benchmarks/locomo-plus.en.md) | 2026-08-31 |
| Agent Memory | [**Irreversible actions and dynamic authority**](#opp-irreversible-action-authority) | Medium | [GateMem](../benchmarks/gatemem.en.md) · [Mem2ActBench](../benchmarks/mem2actbench.en.md) · [PAST-Bench](../benchmarks/past-bench.en.md) | 2026-08-31 |
| RAG / Agentic Retrieval | [**Production corpora under drift**](#opp-production-drift) | High | [EvoBrowseComp](../benchmarks/evobrowsecomp.en.md) · [Snapshot Compatibility Audit](../benchmarks/snapshot-compatibility-audit.en.md) · [KBGym / Training a Knowledge Base](../benchmarks/kbgym.en.md) | 2026-08-31 |
| RAG / Agentic Retrieval | [**Search lifecycle cost**](#opp-search-lifecycle-cost) | Medium | [The Commercial Tax](../benchmarks/commercial-tax.en.md) · [SearchAuditBench](../benchmarks/searchauditbench.en.md) · [LoHoSearch](../benchmarks/lohosearch.en.md) | 2026-08-31 |
| Data Agents | [**Business-semantic correctness**](#opp-business-semantic-correctness) | High | [WarehouseReliabilityBench](../benchmarks/warehouse-reliability-bench.en.md) · [Spider 2.0](../benchmarks/spider-2.en.md) · [Data Exploration Benchmark](../benchmarks/data-exploration-benchmark.en.md) | 2026-08-31 |
| Data Agents | [**Auditable research improvement**](#opp-auditable-research-improvement) | High | [MLE-bench](../benchmarks/mle-bench.en.md) · [DeltaML-Bench](../benchmarks/deltaml-bench.en.md) · [AI4AI-Bench](../benchmarks/ai4ai-bench.en.md) | 2026-08-31 |

<a id="opp-longitudinal-user-effects"></a>
### Longitudinal real-user effects

**Agent Memory** · Confidence: `High` · Verified: `2026-08-31`

- **Why it matters:** Long-term agent value depends on project evolution, preference drift, and delayed consequences across months.
- **Current coverage:** DynamicMem, LifeSide, and LoCoMo-Plus begin to measure sustained user state, companion dynamics, and implicit constraints.
- **Next coordinate:** Build consented longitudinal protocols that jointly evaluate helpfulness, preference drift, and delayed side effects.
- **Candidate evaluation:** Split project histories by month and measure state recovery, action benefit, and user correction cost under explicit authority boundaries.
- **Linked benchmarks:** [DynamicMem](../benchmarks/dynamicmem.en.md) (2026-06) · [LifeSide](../benchmarks/lifeside.en.md) (2026-06) · [LoCoMo-Plus](../benchmarks/locomo-plus.en.md) (2026-02)

<a id="opp-irreversible-action-authority"></a>
### Irreversible actions and dynamic authority

**Agent Memory** · Confidence: `Medium` · Verified: `2026-08-31`

- **Why it matters:** When memory drives spending, state changes, or external actions, correct recall must be evaluated with authority freshness and recoverability.
- **Current coverage:** GateMem, Mem2ActBench, and PAST-Bench cover authority, tool action, and cross-task causal utility.
- **Next coordinate:** Combine authority changes, action cost, reversibility, and memory provenance in one executable protocol.
- **Candidate evaluation:** Use sandbox tasks with budgets and expiring permissions, scoring task success, authorized behavior, and recovery cost separately.
- **Linked benchmarks:** [GateMem](../benchmarks/gatemem.en.md) (2026-06) · [Mem2ActBench](../benchmarks/mem2actbench.en.md) (2026-07) · [PAST-Bench](../benchmarks/past-bench.en.md) (2026-08)

<a id="opp-production-drift"></a>
### Production corpora under drift

**RAG / Agentic Retrieval** · Confidence: `High` · Verified: `2026-08-31`

- **Why it matters:** Web and knowledge stores evolve continuously, so stable answers depend on version compatibility, evidence freshness, and feedback effects.
- **Current coverage:** EvoBrowseComp, Snapshot Compatibility Audit, and KBGym cover evolving knowledge, snapshot compatibility, and editable knowledge stores.
- **Next coordinate:** Record query time, corpus version, index state, and evidence lifecycle in a reproducible continuous evaluation.
- **Candidate evaluation:** Replay the same questions across snapshots and separate real knowledge change, retrieval drift, and generation variance.
- **Linked benchmarks:** [EvoBrowseComp](../benchmarks/evobrowsecomp.en.md) (2026-06) · [Snapshot Compatibility Audit](../benchmarks/snapshot-compatibility-audit.en.md) (2026-08) · [KBGym / Training a Knowledge Base](../benchmarks/kbgym.en.md) (2026-08)

<a id="opp-search-lifecycle-cost"></a>
### Search lifecycle cost

**RAG / Agentic Retrieval** · Confidence: `Medium` · Verified: `2026-08-31`

- **Why it matters:** Deep-search quality depends on repeated queries, tools, and context management; its cost structure determines practical adoption.
- **Current coverage:** The Commercial Tax, SearchAuditBench, and LoHoSearch expose deployment cost, trajectory failures, and long-horizon search pressure.
- **Next coordinate:** Report answer quality, evidence coverage, tool calls, latency, tokens, and information reacquisition cost side by side.
- **Candidate evaluation:** Compare Pareto frontiers under a fixed quality target and retain complete trajectories for failure and cost attribution.
- **Linked benchmarks:** [The Commercial Tax](../benchmarks/commercial-tax.en.md) (2026-08) · [SearchAuditBench](../benchmarks/searchauditbench.en.md) (2026-08) · [LoHoSearch](../benchmarks/lohosearch.en.md) (2026-06)

<a id="opp-business-semantic-correctness"></a>
### Business-semantic correctness

**Data Agents** · Confidence: `High` · Verified: `2026-08-31`

- **Why it matters:** Executable SQL can still violate business definitions; reliable data agents must understand semantics, clarify intent, and deliver verifiable results.
- **Current coverage:** WarehouseReliabilityBench, Spider 2.0, and Data Exploration Benchmark cover reliable response behavior, complex database work, and pre-analysis data understanding.
- **Next coordinate:** Join business ground truth, clarification quality, SQL execution, and deliverable consistency in one end-to-end protocol.
- **Candidate evaluation:** Use a versioned metric catalog with ambiguity annotations and hidden business rules to verify queries, explanations, and abstention choices.
- **Linked benchmarks:** [WarehouseReliabilityBench](../benchmarks/warehouse-reliability-bench.en.md) (2026-08) · [Spider 2.0](../benchmarks/spider-2.en.md) (2024-11) · [Data Exploration Benchmark](../benchmarks/data-exploration-benchmark.en.md) (2026-08)

<a id="opp-auditable-research-improvement"></a>
### Auditable research improvement

**Data Agents** · Confidence: `High` · Verified: `2026-08-31`

- **Why it matters:** When agents improve model scores, evaluation must distinguish algorithmic improvement, search gains, and adaptation to the evaluation protocol.
- **Current coverage:** MLE-bench, DeltaML-Bench, and AI4AI-Bench incorporate real repositories, baseline improvement, and clean-start verification.
- **Next coordinate:** Build cross-repository, cross-budget attribution protocols that preserve experiment trajectories, source changes, and final reproduction.
- **Candidate evaluation:** Fix compute and data access, then score research hypotheses, experiment efficiency, final improvement, and clean-start reproducibility separately.
- **Linked benchmarks:** [MLE-bench](../benchmarks/mle-bench.en.md) (2024-10) · [DeltaML-Bench](../benchmarks/deltaml-bench.en.md) (2026-08) · [AI4AI-Bench](../benchmarks/ai4ai-bench.en.md) (2026-08)

[Back to top](#top)

<a id="genealogy-atlas"></a>
## Three-Domain Genealogy Atlas

<a id="genealogy-memory"></a>
### Agent Memory

> Evaluation expands from long-horizon recall to online updates, action utility, sustained adaptation, governance, and lifecycle integrity.

| Stage | Role | Representative benchmarks |
|---|---|---|
| **Long-horizon recall and temporal reasoning** | Foundation | [Beyond Goldfish Memory](../benchmarks/beyond-goldfish-memory.en.md) (2022-05) · [LoCoMo](../benchmarks/locomo.en.md) (2024-02) · [LongMemEval](../benchmarks/longmemeval.en.md) (2024-10) |
| **Online writing, updating, and structured memory** | Transition | [MemBench](../benchmarks/membench.en.md) (2025-06) · [MemoryAgentBench](../benchmarks/memoryagentbench.en.md) (2025-07) · [StructMemEval](../benchmarks/structmemeval.en.md) (2026-02) |
| **Action utility and sustained adaptation** | Frontier | [MemoryArena](../benchmarks/memoryarena.en.md) (2026-02) · [Mem2ActBench](../benchmarks/mem2actbench.en.md) (2026-07) · [PAST-Bench](../benchmarks/past-bench.en.md) (2026-08) · [DynamicMem](../benchmarks/dynamicmem.en.md) (2026-06) |
| **Authority, safety, and lifecycle integrity** | Frontier | [GateMem](../benchmarks/gatemem.en.md) (2026-06) · [InjecMEM](../benchmarks/injecmem.en.md) (2026-08) · [Utility Under Attack](../benchmarks/utility-under-attack.en.md) (2026-08) · [The Compaction Cliff](../benchmarks/compaction-cliff.en.md) (2026-08) |

<a id="genealogy-rag"></a>
### RAG / Agentic Retrieval

> Evaluation expands from relevance and cross-domain generalization to reasoning-intensive retrieval, live search, trajectory audit, and corpus state.

| Stage | Role | Representative benchmarks |
|---|---|---|
| **Relevance, recall, and cross-domain generalization** | Foundation | [HotpotQA](../benchmarks/hotpotqa.en.md) (2018-10) · [KILT](../benchmarks/kilt.en.md) (2020-09) · [BEIR](../benchmarks/beir.en.md) (2021-04) |
| **Reasoning-intensive retrieval and agent search** | Transition | [BRIGHT](../benchmarks/bright.en.md) (2024-07) · [BrowseComp](../benchmarks/browsecomp.en.md) (2025-04) · [BrowseComp-Plus](../benchmarks/browsecomp-plus.en.md) (2025-08) |
| **Live evidence and long-horizon search** | Frontier | [LiveBrowseComp](../benchmarks/livebrowsecomp.en.md) (2026-05) · [LoHoSearch](../benchmarks/lohosearch.en.md) (2026-06) · [WANDR](../benchmarks/wandr.en.md) (2026-07) |
| **Trajectory audit and corpus state** | Frontier | [SearchAuditBench](../benchmarks/searchauditbench.en.md) (2026-08) · [AgenticRAGTracer](../benchmarks/agenticragtracer.en.md) (2026-02) · [KBGym / Training a Knowledge Base](../benchmarks/kbgym.en.md) (2026-08) · [Snapshot Compatibility Audit](../benchmarks/snapshot-compatibility-audit.en.md) (2026-08) |

<a id="genealogy-data"></a>
### Data Agents

> Evaluation expands from SQL and code generation to end-to-end analytics, long-horizon ML engineering, autonomous research, and business-semantic reliability.

| Stage | Role | Representative benchmarks |
|---|---|---|
| **Text-to-SQL and code generation** | Foundation | [WikiSQL](../benchmarks/wikisql.en.md) (2017-08) · [Spider](../benchmarks/spider.en.md) (2018-10) · [DS-1000](../benchmarks/ds-1000.en.md) (2022-11) |
| **End-to-end analytics and ML engineering** | Transition | [Spider 2.0](../benchmarks/spider-2.en.md) (2024-11) · [MLE-bench](../benchmarks/mle-bench.en.md) (2024-10) · [DABstep](../benchmarks/dabstep.en.md) (2025-06) |
| **Multi-source analytics and reliable delivery** | Frontier | [DataSpace](../benchmarks/dataspace.en.md) (2026-08) · [DSAgentBench](../benchmarks/dsagentbench.en.md) (2026-08) · [WarehouseReliabilityBench](../benchmarks/warehouse-reliability-bench.en.md) (2026-08) |
| **Auditable research improvement** | Frontier | [CausalDS](../benchmarks/causalds.en.md) (2026-07) · [AI4AI-Bench](../benchmarks/ai4ai-bench.en.md) (2026-08) · [DeltaML-Bench](../benchmarks/deltaml-bench.en.md) (2026-08) |

[Back to top](#top)
