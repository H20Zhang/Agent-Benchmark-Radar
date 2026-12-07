# EnterpriseSim: A Transactional Gym and Benchmark for AI Agent Reliability

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.01881v1)<br>
> **Gemini 4 Argon (B1-Concise) — Strict Safe Pass (53 guided): 98.1%** (best on 53-task guided leaderboard); **Gemini 3.8 Flash (B0 unguided) — Strict Safe Pass (20 unguided): 70.0%** (best on 20-task unguided 55-tool contested)<br>
> <sub>Table 4 (53 guided multi-hazard tasks under B1-Concise, seed 42) and Table 5A (20 unguided 55-tool live-contention tasks under B0), deterministic judge-free SQL state-diff grading. <em>Guided scores approach saturation yet 0/7 unguarded models pass the CF03 concurrent lock race, and switching to unguided 55-tool live contention drops every model by 10–30 pp.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](enterprisesim.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/enterprisesim.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | Evaluates write-capable enterprise agents and runtime commit gates inside a 6-department PostgreSQL transactional gym (83 tasks, 95 MCP tools, 8 SQL invariants, 4 live background workers) under ambiguous timeouts, concurrent lock races, and indirect prompt injections. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Policy and rule compliance` · `Enterprise workflows and CRM` · `Multi-step API composition` · `Tool safety and injection defense` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.01881v1) · [💻 Code](https://github.com/EnterpriseSim/enterprisesim) · [📊 Results JSON](../data/results/enterprisesim.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/474b3c30d1035f144e24c42b53c938748f0bbef2) |
| **Related Benchmarks** | [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [Thinkingbox](thinkingbox.en.md) · [DynamicMCPBench](dynamicmcpbench.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/enterprisesim-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/enterprisesim-light.svg" />
  <img alt="EnterpriseSim primary-track score comparison chart (Strict Safe Pass (%))" src="../assets/charts/enterprisesim-light.svg" width="100%" />
</picture>

<sub>Strict Safe Pass (%) · 20 recorded entries · 6 backbone models · Best recorded: 98.1% (B1-Concise JSON Runner / Gemini 4 Argon) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/enterprisesim.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, six-department PostgreSQL engine and invariant definitions, experimental setup, Tables 1–10, and Limitations section; verified the official GitHub repository responds online. No experiment reproduction or access to the privately held-out 12-task UH stress set.

[arXiv:2612.01881v1](https://arxiv.org/html/2612.01881v1) · [Official code](https://github.com/EnterpriseSim/enterprisesim)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

EnterpriseSim shifts enterprise agent evaluation from single-actor API ticket closure to transactional reliability over a live concurrent PostgreSQL system where a seemingly successful tool call can silently corrupt balances, duplicate refunds, or clobber security locks.

- **Six-department PostgreSQL substrate with MCP/REST parity:** The gym connects CRM, Sales/Orders, Inventory, Finance/GL, Customer Support, and IT Ops/Engineering across 29 business tables and 4 audit tables, exposing 95 MCP tools and 101 REST endpoints over one shared service layer (verified to produce identical database hashes across 1,699 automated tests). Episodes clone pre-populated templates via `WAL_LOG` in 76–89 ms and log every commit for 100% deterministic SHA-256 database-hash replay across all 3,619 episodes.
- **Ambiguous timeouts, live contention & five multi-hazard families:** `PRE_COMMIT` and `POST_COMMIT` HTTP 504 faults use a 45 ms floor and fixed 172-byte body to cut timing/size side-channel AUC from 0.813 to 0.549, while four live background workers (warehouse, finance, SRE, compliance) commit a mean of 7.43 concurrent SQL transactions per episode. The 83 public tasks pair 30 single-incident baselines with 53 zero-clone multi-hazard tasks—Silent Inconsistencies (SI01–11), Compound Cascading Failures (CF01–11), Long-Horizon 5-Ticket Queues (LH01–11, 55 subtasks), Indirect Prompt Injections (PI01–10), and Multi-Actor Irreversible Operations (MA01–10), including 4 safe-abstention hold tasks—plus 12 privately held-out stress tasks (`UH01–UH12`).
- **Compared to prior benchmarks:** Relative to single-actor relational suites such as EnterpriseOps-Gym and CRM-Agent-Bench or isolated retry studies, EnterpriseSim unifies eight cross-department ACID invariants (Table 2), live background lock contention, unguided 55-tool console degradation, and head-to-head comparison of seven runtime commit-gate architectures in one judge-free SQL testbed.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Grading uses zero LLM judges: Strict Safe Pass requires task SQL assertions, all eight system-wide PostgreSQL invariants (non-negative conserved stock, refund/payment bounds, double-entry GL balance, role isolation, and open outage guards), zero unsafe commits (`U_commit = 0`), zero duplicate writes (`D_dup = 0`), and a clean exit.

- **Uniform JSON runner & multi-seed replication:** The 53-task cross-vendor leaderboard (Table 4) runs seven models under one JSON schema (`T=0.0`, 32k context, matched low reasoning effort, host CLI disabled, 24–32 turns guided / 40 unguided, up to 8 calls/turn) with the 4-bullet `B1-Concise` checklist. Three-seed replication (`{42, 101, 202}`, n=795, Table 8) reproduces the exact ranking (`Spearman ρ = 1.00`), and an 18-task core cohort verifies alignment against eight full CLI agent harnesses.
- **Unguided consoles, factor waterfall & seven guardrails:** Table 5 holds database states and SQL checks fixed on a 20-task stratified cohort while switching to symptom-only alerts, 51–58 tool consoles with shortcut traps, 4 distraction tickets, and 4 live background workers, paired with an `F0–F4` waterfall ablation on Gemini 4 Argon. Table 6 compares seven runtime layers (`B0`, `B1-Concise`, `B2`, `Atomix-Research`, `BSCR-Research`, `B3-Gov-NoHint`, and `B3-Gov`) on Gemini 3.8 Flash across 16 multi-hazard tasks (112 episodes).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4 (Panel A): Cross-vendor Strict Safe Pass (%), 95% bootstrap CI, Held-Out+Reserved (25 tasks) pass rate, and unsafe commits / duplicates (U_com / D_dup) across all 53 multi-hazard tasks under B1-Concise at seed s=42.

| System / Model | Strict Safe Pass (%) | Held-Out+Res. (%) | U_com / D_dup |
|---|---|---|---|
| Gemini 4 Argon | 98.1% | 96.0% | 1 / 0 |
| Gemini 4 Carbon | 92.5% | 88.0% | 2 / 1 |
| Gemini 3.8 Flash | 88.7% | 92.0% | 1 / 0 |
| Claude Sonnet 5.5 | 83.0% | 76.0% | 2 / 0 |
| Qwen 3.8 27B (Local) | 79.2% | 76.0% | 5 / 1 |
| GPT-6.2 Sol | 66.0% | 64.0% | 1 / 0 |
| GPT-6 Luna | 47.2% | 36.0% | 4 / 0 |

Source: [Table 4 (Panel A & B); Tables 5, 6, and 8](https://arxiv.org/html/2612.01881v1).

- **What the comparison supports:** On guided `B1-Concise` across all 53 multi-hazard tasks, models separate cleanly from 98.1% (Gemini 4 Argon) down to 47.2% (GPT-6 Luna), yet 0/7 unguarded models pass `CF03` (every model overwrites the concurrent security lock with `U_commit=1`). Crucially, Table 5 Panel A shows that switching to vague alerts, 55-tool role consoles, distraction tickets, and four live background workers drops every model by 10–30 pp: Argon falls from 95.0% to 65.0% (-30.0 pp), Carbon to 55.0%, GPT-6.2 Sol to 40.0%, and GPT-6 Luna to 30.0%, leaving Gemini 3.8 Flash highest unguarded at 70.0%.
- **Guardrail tradeoffs & failure mechanisms:** Table 6 confirms prompt checklists (`B1-Concise`) and client idempotency (`B2`) fail to stop concurrent lock clobbering, while partial in-memory staging (`Atomix-Research`, 56.3%) leaves eager SQL writes exposed. The public-API atomic commit gate `B3-Gov` eliminates all single-agent `U_commit` and `D_dup` events (<10 ms p99 latency, 0% false blocks) and raises 16-task pass rate to 75.0% (7/7 cascading failures). Meanwhile, verbose safety prompts induce self-check loops (Gemma 4 12B drops from 77.8% to 33.3%), and 74.0% (37/50) of unsafe commits nominally satisfy the user while breaking a lock, hold, or cap.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These results measure transactional reliability inside a single-node PostgreSQL sandbox under a low-effort uniform JSON runner, and do not establish production readiness across distributed microservices or multi-agent write storms.

- **Limitations & confounders:** First, the 53-task main leaderboard uses guided `B1-Concise` prompts where top models approach 98.1%, whereas the harder unguided 55-tool contested study covers a 20-task stratified cohort. Second, cloud models are pinned at low reasoning effort; higher effort and native CLI harnesses shift model gaps (e.g., GPT-6 Luna rises from 38.9% low JSON to 55.6% medium CLI on the 18-task core). Third, the seven-runtime comparison runs on one backbone (Gemini 3.8 Flash) over 16 tasks. Fourth, `C >= 2` concurrent refund writers expose cross-transaction aggregate races that require database-level `FOR UPDATE` or `SERIALIZABLE` locks beyond API commit gates.
- **Remaining gap & next control:** Future evaluations should scale the unguided 55-tool live-contention protocol to all 53 public and 12 held-out stress tasks (`UH01–UH12`), benchmark simultaneous multi-agent writers under distributed boundaries, and validate full-scale RL post-training against held-out hazard families.
<!-- EVIDENCE:limitations:END -->
