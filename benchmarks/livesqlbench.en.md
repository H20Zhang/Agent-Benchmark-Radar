# LiveSQLBench: evolving cross-database SQL evaluation

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-05-28` · [Original source](https://livesqlbench.ai/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](livesqlbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/livesqlbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2025-05-28†` |
| **Core Focus** | Continuously evaluates SQL agents on evolving industrial databases, hierarchical knowledge, business-rule drift, and both query and management operations. |
| **Evaluation Facets** | `Text-to-SQL` · `Data understanding and exploration` · `Business semantics and delivery` · `Web and live search` · `Databases and tables` · `Executable verification` |
| **Primary Artifacts** | [💻 Code](https://github.com/bird-bench/livesqlbench) · [🌐 Project](https://livesqlbench.ai/) · [📊 Results JSON](../data/results/livesqlbench.json) |
| **Related Benchmarks** | [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [Spider 2.0](spider-2.en.md) · [DDR-Bench](ddr-bench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/livesqlbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/livesqlbench-light.svg" />
  <img alt="LiveSQLBench primary-track score comparison chart (Success Rate)" src="../assets/charts/livesqlbench-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 8 recorded entries · 5 backbone models · Best recorded: 48% (DIA (Data Intelligence Agents)) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/livesqlbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated official protocol, implementation settings and available results; no independent reproduction or full-paper-reading claim.

- **Scope reviewed:** Read the official project page, root README, Agent and CLI documentation, and baseline call/configuration source; the official paper link remains marked Coming Soon.

[Official repository documentation · e15cd221267e06fabfaf6a3d4a69308280ce9a7c · 2026-09-30](https://github.com/bird-bench/livesqlbench/blob/e15cd221267e06fabfaf6a3d4a69308280ce9a7c/README.md)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

LiveSQLBench is a family of recurring SQL benchmark releases covering both querying and database management. Each release can be frozen for evaluation; continuing releases do not mean a single persistent agent must retain state and adapt online across releases.

- **Release scale:** Base-Lite contains 18 PostgreSQL databases and 270 tasks (180 queries and 90 management operations); Base-Full v1 has 22 databases and 600 tasks; Large-v1 has 18 databases and 480 tasks.
- **Measurement object:** Tasks depend on database schemas, column meanings, and hierarchical business knowledge to test executable SQL generation under realistic schema semantics.

[Source](https://github.com/bird-bench/livesqlbench/blob/e15cd221267e06fabfaf6a3d4a69308280ce9a7c/README.md)

<!-- EDITORIAL-METHOD:START -->
- **Compared to prior benchmarks:** Relative to fixed public suites such as Spider and BIRD, LiveSQLBench emphasizes adding databases and queries to track versioned SQL performance over time. That coordinate captures refreshed evaluation, but it is not automatically a controlled schema or business-rule drift experiment and does not guarantee equal difficulty across releases.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and evaluation protocol

- **Grading criteria:** Query tasks compare execution results, while management tasks check custom postconditions.
- **Tracks and step budget:** Model Base corresponds to direct SQL generation, whereas agent and CLI tracks permit tool-based exploration. The current ADK agent spends one step per tool call, defaults to 30 steps, and permits one final SQL submission.
- **Historical track separation:** Historical Agent I on the website uses 20 steps and must be tracked separately. The table below reports only the root README's historical Base-Lite Model Base results rather than live-board or cross-release comparisons.

[Source](https://github.com/bird-bench/livesqlbench/blob/e15cd221267e06fabfaf6a3d4a69308280ce9a7c/README.md)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected historical Base-Lite results from the official README

README historical Base-Lite Model Base results labeled 2025-05-28; 270 PostgreSQL tasks; fraction passing corresponding tests; costs are historical author-reported values. Exact model snapshots, call budgets and repetitions are missing, preventing a matched causal comparison.

| Model | Success rate (%) | Mean cost (USD/task) |
| --- | --- | --- |
| o3-mini | 47.78 | 0.0233 |
| GPT-4.1 | 44.10 | 0.0336 |

Source location: Root README, Model Performance on LiveSQLBench; official website Discussion: Current Model Performance · [Source](https://github.com/bird-bench/livesqlbench/blob/e15cd221267e06fabfaf6a3d4a69308280ce9a7c/README.md)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

- **Limitations and confounders:** Because the official page still lists the paper as Coming Soon, this note relies strictly on the fully read official protocol documentation rather than claiming a full-paper review. Historical rows omit complete model snapshots, budgets, and uncertainty, and current code cannot independently reconstruct every row. Refreshing releases and withholding answers mitigate some leakage risks but do not prove absence of contamination.
- **Documentation conflicts:** Database counts and older setup notes differ between root and Agent documents, so explicit release metadata takes precedence. Because current baseline code does not directly run every historical model, a uniform budget is not inferred.
- **Remaining gap and next control:** Next, pin task data, databases, business rules, and scorer commits, then construct paired before/after rule changes on the same tasks to measure query correctness, management postconditions, and stale-rule cache invalidation separately.

[Source](https://github.com/bird-bench/livesqlbench/blob/e15cd221267e06fabfaf6a3d4a69308280ce9a7c/README.md)
<!-- EVIDENCE:limitations:END -->
