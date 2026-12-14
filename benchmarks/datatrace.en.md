# DataTrace: evidence-grounded root-cause localization for data agents

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-13` · [Original source](https://arxiv.org/html/2611.18926v1)<br>
> **ReAct-DS / GPT-5.6 Sol — Grounded RC@1^g: 0.586** (best proprietary (RC@1 0.688, CUR 0.148)); **ReAct-DS / Qwen3.6-27B — Grounded RC@1^g: 0.508** (best open-weight base (RC@1 0.586, CUR 0.133))<br>
> <sub>Table 6, frozen DataTrace-Eval-v1 board (64 tasks × 2 repeats = 128 episodes across 13 environments and 9 operators, ReAct-DS scaffold), grounded root-cause accuracy RC@1^g and outcome RC@1. <em>Environment-clustered 95% CIs across the 13 frozen environments overlap for adjacent mid-tier models, and ER>=0.5 checks single witness-path visitation rather than causal reliance.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](datatrace.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/datatrace.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-13` |
| **Core Focus** | Benchmarks database agents on evidence-grounded root-cause localization over typed provenance graphs of data pipelines, scoring root-cause accuracy and supporting evidence-path coverage separately to expose lucky guesses. |
| **Evaluation Facets** | `End-to-end analytics` · `Data understanding and exploration` · `Data engineering and warehouses` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.18926v1) · [🌐 Project](https://hkustdial.github.io/datatrace/) · [📊 Results JSON](../data/results/datatrace.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/c1ebe56947e1f7e5d4971aff3eefb806679c2127) |
| **Related Benchmarks** | [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [FDABench2](fdabench2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/datatrace-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/datatrace-light.svg" />
  <img alt="DataTrace primary-track score comparison chart (Grounded RC@1^g)" src="../assets/charts/datatrace-light.svg" width="100%" />
</picture>

<sub>Grounded RC@1^g · 34 recorded entries · 17 backbone models · Best recorded: 0.586 (ReAct-DS / GPT-5.6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/datatrace.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary problem formulation, provenance-graph construction, CoSE and GRPO training, frozen leaderboard, and Appendices A–O (including statistical and ablation checks); verified the official project page responds online. No experiment reproduction or independent figure-pixel inspection.

[arXiv:2611.18926v1](https://arxiv.org/html/2611.18926v1) · [Official project](https://hkustdial.github.io/datatrace/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

DataTrace (accepted to the KDD 2027 Datasets and Benchmarks Track) shifts database-agent evaluation from outcome-only SQL or repository fixes to evidence-grounded root-cause localization over typed data-pipeline provenance graphs, separating verified investigations from unsupported lucky guesses.

- **Typed provenance graph & annotation-free truth:** Each runnable workspace is compiled into a typed provenance graph spanning 13 node types (tables, columns, views, CTEs, constraints, query plans, tests, logs, incidents, etc.) and 6 edge types (`depends`, `references`, `derives`, `produces`, `validates`, `mentions`). The library aggregates 83 buildable environments across five source families (BIRD-CRITIC, Spider2, open-source/enterprise dbt repos, mined incidents, synthetic pipelines) and 21 typed fault operators (6 source-data, 6 code/view, 5 schema, 3 constraint, 1 plan/config). Controlled fault injection and re-execution mechanically yield the ground-truth root cause `v*`, accepted evidence path `π*`, and reasoning chain `C*` with no per-instance human labels. In the Table 1 stale-exchange-rate example (`$124M vs. $127M` silent revenue drift), two solvers both name `stg_fx_rates`, yet only the agent tracing `stg_fx_rates → stg_payments → fct_revenue` (`ER = 1.0 >= 0.5`) earns grounded credit (`RC@1^g`), while reading only the KPI and build log (`ER = 1/3 < 0.5`) is flagged as a lucky guess (`LG`).
- **CoSE protocol & trainable grounding signal:** The paper pairs static frozen-board evaluation with CoSE, a generator-solver protocol rated via Glicko-2 `EG-Elo` (where a solver wins only when both `RC@1 = 1` and `ER >= 0.5`), and uses the conditional unsupported rate `CUR = P(ER < 0.5 | RC@1 = 1)` to select shortcut-prone training tasks for in-loop GRPO.
- **Compared to prior benchmarks:** Relative to outcome-only SQL and pipeline benchmarks (BIRD, Spider 2.0, NL2SQL-Bugs, ELT-Bench, DSBench), DataTrace lifts diagnosis to multi-artifact pipeline graphs and grades the inspected evidence path; relative to microservice telemetry benchmarks like OpenRCA 2.0, it derives witness paths mechanically from database provenance and tests in-loop grounding optimization.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The frozen `DataTrace-Eval-v1` leaderboard evaluates a balanced subset of the 83-environment library, keeping available library scale separate from the unified ranking denominator.

- **Frozen board & unified scaffold:** Table 6 covers 13 environments (3 local DuckDB projects and 10 BIRD-derived warehouses) and 9 fault operators over 64 unique tasks × 2 repeats = 128 episodes per model (896 episodes across the 7 proprietary models, all with `n_decoys = 0` per Appendix B.6). All models share the identical `ReAct-DS` scaffold (14 typed actions covering schema/constraints, sampling, docs/incidents, SQL, `explain_plan`, logs, and `trace_lineage`), a 22-tool-step budget, temperature 0.3 (or provider default for reasoning endpoints), and 1,024 tokens/turn; open-weight models run via vLLM bfloat16 on a single H200 NVL.
- **Metrics & separate training populations:** Deterministic trajectory-recomputable metrics report outcome `RC@1`, grounded accuracy `RC@1^g` (`RC@1 = 1` and `ER >= 0.5`), evidence recall `ER`, lucky-guess rate `LG = RC@1 - RC@1^g`, conditional unsupported rate `CUR = LG / RC@1`, and `EG-Elo`. Importantly, the Table 6 RL rows (`n ≈ 500` matched held-out batch) and Table 2 adaptive self-play runs use distinct task populations and are not directly comparable to the frozen 128-episode board; rank stability on the frozen board is audited via 4,000 environment-clustered bootstraps across the 13 environments (Appendix O.1).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 6 (frozen DataTrace-Eval-v1 board): 64 tasks × 2 repeats = 128 episodes (13 environments, 9 fault operators, n_decoys=0) under unified ReAct-DS scaffold (22-step budget, temperature 0.3 or provider default); reporting outcome RC@1, grounded RC@1^g (ER>=0.5), evidence recall ER, conditional unsupported rate CUR, and EG-Elo.

| Model | Outcome RC@1 | Grounded RC@1^g | Evidence recall ER | Conditional unsupported CUR | EG-Elo |
|---|---|---|---|---|---|
| gpt-5.6-sol | 0.688 | 0.586 | 0.816 | 0.148 | 1588 |
| kimi-k3 | 0.641 | 0.531 | 0.741 | 0.171 | 1532 |
| claude-sonnet-5 | 0.633 | 0.523 | 0.686 | 0.173 | 1524 |
| Qwen3.6-27B | 0.586 | 0.508 | 0.832 | 0.133 | 1508 |
| glm-5.2 | 0.492 | 0.398 | 0.804 | 0.190 | 1396 |
| deepseek-v4-flash | 0.414 | 0.344 | 0.841 | 0.170 | 1340 |
| Qwen3.6-35B-A3B | 0.328 | 0.281 | 0.801 | 0.143 | 1277 |
| qwen3.5-9b | 0.276 | 0.260 | 0.764 | 0.057 | 1255 |
| grok-4.5 | 0.305 | 0.234 | 0.821 | 0.231 | 1229 |
| qwen3.5-35b | 0.242 | 0.219 | 0.774 | 0.097 | 1213 |
| qwen2.5-14b | 0.273 | 0.203 | 0.535 | 0.257 | 1197 |
| gemini-3.5-flash | 0.195 | 0.164 | 0.840 | 0.160 | 1157 |
| qwen3-32b | 0.195 | 0.148 | 0.628 | 0.240 | 1141 |
| qwen3-4b | 0.141 | 0.109 | 0.685 | 0.222 | 1101 |
| qwen2.5-7b | 0.047 | 0.039 | 0.502 | 0.167 | 1029 |
| qwen3-8b | 0.062 | 0.023 | 0.665 | 0.625 | 1013 |
| qwen3-30b | 0.039 | 0.016 | 0.682 | 0.600 | 1005 |

Source: [Table 6; Table 4 and Appendices M/O](https://arxiv.org/html/2611.18926v1).

- **What the comparison supports:** Outcome `RC@1` exceeds grounded `RC@1^g` across every one of the 17 frozen-board models; the seven proprietary models average 0.48 `RC@1` yet retain a mean per-model `CUR` of 0.18 (range 0.148–0.231), demonstrating that raw capability does not eliminate unsupported answers. Among open-weight models, `Qwen3.6-27B` reaches `0.508` grounded accuracy (rising to `0.528` over 127 co-evolved episodes), closely trailing top proprietary tiers. On the separate matched held-out batch (Table 4, `n ≈ 500`), offline SFT and RWR inflate `Qwen3-30B-A3B`'s `CUR` from 0.163 to 0.521/0.465, whereas in-loop GRPO lowers `CUR` to 0.054 (raising grounded-correct share from 83.7% to 94.6%) while lifting `RC@1` from 0.292 to 0.367.
- **Structured failures & alternative explanations:** All 75 unsupported correct answers on the unified proprietary board occur on explicit-failure tasks (`CUR = 75/326 = 0.230`) versus 0/105 on silent drift (`CUR = 0`), directly implicating error-text shortcuts rather than general hallucination. Agents also neglect query plans (`<=12%` `explain_plan` usage) and incident trackers (near 0% under neutral prompts, jumping to 100% for `gpt-5-mini` when explicitly advertised, showing scaffold-prompt salience rather than pure pretraining absence).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

The frozen 128-episode board reliably separates broad capability bands and exposes explicit-error shortcuts, but witness-path visitation does not certify causal evidence dependence.

- **Limitations & confounders:** First, `ER >= 0.5` measures node visitation rather than causal reliance—in the Appendix O.6 counterfactual masking pilot on 55 tasks (`deepseek-v4-flash`), masking gold observations changed the submitted root cause in only 2/17 (12%) grounded-correct episodes. Second, grading accepts only a single mechanical witness path `π*`, yet graph reconstruction (Appendix O.8) finds 7/64 board tasks where a valid shortest route falls below `0.5` coverage. Third, the expert-audit pipeline (Appendix O.7) was verified only with simulated raters, not human database engineers. Fourth, across 13 environments, clustered 95% CIs overlap for adjacent mid-tier pairs (`kimi-k3`/`claude-sonnet-5`, `glm-5.2`/`deepseek-v4-flash`), and the unified 7-model board ran with `n_decoys = 0`.
- **Remaining gap & next control:** Next iterations should admit sets of valid multi-path investigations, integrate counterfactual evidence-masking controls into grading, complete human data-engineer validation of ER sufficiency, and include planted decoys and larger organic production incident suites on the frozen leaderboard.
<!-- EVIDENCE:limitations:END -->
