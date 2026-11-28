# Data Engineering Benchmark: executable data-engineering tasks in containers

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-07-29` · [Original source](https://github.com/Snowflake-Labs/data-eng-bench)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](data-eng-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.en.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-07-29` |
| **Core Focus** | Executable data-engineering benchmark for repository-scale dbt transformations with hidden row-level verification on DuckDB and Snowflake. |
| **Evaluation Facets** | `Data engineering and warehouses` · `Databases and tables` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📦 Repo](https://github.com/Snowflake-Labs/data-eng-bench) |
| **Related Benchmarks** | [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [DAComp](dacomp.en.md) · [DSAgentBench](dsagentbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated official protocol, implementation settings and available results; no independent reproduction or full-paper-reading claim.

- **Scope reviewed:** Read the official README, submission protocol, metric-computation source, and stated configurations, and checked the repair-commit description; not all 103 tasks were individually audited and no official paper was identified.

[Official repository documentation · a3278ad102829a6084dde086244a0ef665a8011c · 2026-09-30](https://github.com/Snowflake-Labs/data-eng-bench/blob/a3278ad102829a6084dde086244a0ef665a8011c/README.md)

Model-result gap: the official Harbor scores could not be retrieved, and the pinned repository contains no model-result rows; task counts and example configurations are not experimental scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

data-eng-bench places agents inside containerized dbt repositories with ticket-style requirements to edit or create models, run transformations, and fix bugs, graded by hidden pytest verifiers that compare materialized rows against reference outputs.

- **Measurement object:** All 103 tasks share a synthetic retail warehouse and run locally on DuckDB or in isolated Snowflake clones, spanning analytics modeling, bug fixes, dimensions/snapshots, and incremental data engineering.

[Source](https://github.com/Snowflake-Labs/data-eng-bench/blob/a3278ad102829a6084dde086244a0ef665a8011c/README.md)

<!-- EDITORIAL-METHOD:START -->
- **Compared to prior benchmarks:** Compared with SQL-only benchmarks like Spider, Data Engineering Benchmark grades engineered artifacts, environment constraints, and executable tests, sitting closer to DAComp's engineering track; however, accessible evidence currently supports protocol placement rather than a model ranking.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and evaluation protocol

- **Submission and metric contract:** The official protocol pins the dataset version, requires full task coverage with at least three trials per task, and scores errors and disqualified trials as zero. Metric code defines Accuracy as successful trials over all trials, kept separate from task-averaged pass@2 and pass@3.
- **Example configurations vs. budgets:** The example Claude Code / Claude Opus 4.8 / high configuration (three attempts, four-way concurrency) is a runnable template rather than a measured score. One inspected task allocates 4,000 agent seconds, 3,000 verifier seconds, 2 CPUs, and 8,000 MB RAM, which cannot be assumed uniform across uninspected tasks.

[Source](https://github.com/Snowflake-Labs/data-eng-bench/blob/a3278ad102829a6084dde086244a0ef665a8011c/README.md)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

- **Limitations and evidence gaps:** This review covered the official overview, submission protocol, metric code, and stated configurations without auditing every individual task, and found no official paper. Because the linked Harbor leaderboard could not be retrieved and the pinned repo contains no submitted result rows, model scores and post-fix reruns remain unverified; confirmed fixes touch Snowflake connections and cleanup, and compile/parse checks cannot substitute for end-to-end reproduction.
- **Environment and isolation confounders:** One timezone-sensitive DuckDB task is explicitly marked advisory, and older Harbor versions can silently ignore web-tool disabling; because reference solutions are public, effective isolation must be verified.
- **Remaining gap and next control:** Next, pin verifier and backend commits, run the same model three times across every task, report trial accuracy, task-level pass@k, environment failures, and disqualifications separately, and rerun identical agents across protocol fixes while isolating public references.

[Source](https://github.com/Snowflake-Labs/data-eng-bench/blob/a3278ad102829a6084dde086244a0ef665a8011c/README.md)
<!-- EVIDENCE:limitations:END -->
