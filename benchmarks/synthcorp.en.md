# SynthCorp: controllable synthetic enterprise data-context benchmark platform

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-11-10` · [Original source](https://arxiv.org/abs/2611.14765v1)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](synthcorp.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/synthcorp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-10` |
| **Core Focus** | Generates data-agent benchmarks by simulating business events, materializing databases and documents, and checking executable gold programs against provenance logs. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.14765v1) · [📊 Results JSON](../data/results/synthcorp.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/b62e9c47bb960b28c1c728de6334826f9402cf06) |
| **Related Benchmarks** | [Spider](spider.en.md) · [KramaBench](kramabench.en.md) · [MLE-bench](mle-bench.en.md) · [BIRD](bird.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/synthcorp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/synthcorp-light.svg" />
  <img alt="SynthCorp primary-track score comparison chart (Execution accuracy (%))" src="../assets/charts/synthcorp-light.svg" width="100%" />
</picture>

<sub>Execution accuracy (%) · 3 recorded entries · 1 backbone model · Best recorded: 88.8% (S4 (files + CLI) / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/synthcorp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Read the primary generation pipeline, data-context evaluation, result table and simulation-boundary discussion. Checked the arXiv release statement; no public official artifact was verified. No experiment reproduction or independent figure-pixel inspection.

[arXiv:2611.14765v1](https://arxiv.org/html/2611.14765v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

SynthCorp is a controllable benchmark-generation platform rather than a single fixed question set, compiling reusable business-event definitions into simulated enterprise environments with layered data context.

- **Measurement object:** The pipeline compiles business-event definitions into simulation programs, schedules routine and disruptive events, materializes relational tables, documents, and a data catalog, and records an operation provenance log to audit candidate reference programs. Seven generated estates span five domains and 256 analytical tasks, scaling up to 1,000 operational tables.
- **Rules and provenance boundary:** A defining challenge is that tasks may rely on historical business rules absent from the database schema; logged event histories help arbitrate conflicting candidate programs, but do not formally prove that every generated question has a single unambiguous interpretation.
- **Compared to prior benchmarks:** Relative to static SQL benchmarks anchored on fixed schemas alone, SynthCorp co-generates tables, documents, catalogs, and disruptive events within one controllable simulation pipeline to test rule discovery and computation across enterprise data context.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and fair comparison

- **Models and repeats:** Three reasoning-enabled models are evaluated with three runs per task.
- **Context and interface settings:** Four settings provide schema alone (S1), schema plus one BM25-retrieved document, an agent equipped with seven catalog/search/SQL tools (S3), or files plus a command line (S4), so cross-setting contrasts shift both available context and interface together.
- **Grading and release status:** The evaluator executes submitted queries and matches reference values to distinct output rows, tolerating extra columns, row reordering, and floating-point rounding. arXiv v1 states that benchmark release is forthcoming; no unrelated repository sharing the name should be treated as an official implementation.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 7: Claude Opus 5.5, reasoning enabled, 256 tasks, three runs per task; reported execution accuracy (%) as mean ± standard error.

| Setting | Execution accuracy (%) |
|---|---|
| S1 | 54.6 ± 2.9 |
| S3 | 86.6 ± 1.9 |
| S4 | 88.8 ± 1.7 |

- **Takeaway:** These results highlight the value of richer data and document access in the generated environment, but cannot isolate a search policy because S1 omits documents carrying the relevant business rules. S3 versus S4 offers a closer interface comparison, though token costs still differ; reported accuracy must stay bound to the original grader rather than being replaced by a more permissive post-hoc human audit.

[arXiv:2611.14765v1](https://arxiv.org/html/2611.14765v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations, remaining gaps and next control

- **Limitations and confounders:** Output conventions materially affect scores—the paper's failure audit finds correct computations rejected for representation differences, showing that semantic equivalence requires explicit control rather than counting every failure as correct. Simulated values also diverge from empirical business distributions, and while provenance logs aid inspection, independent validation remains essential when one system generates both questions and reference programs.
- **Remaining gap and next control:** Next, a public release should pin simulation seeds, event definitions, task versions, model configurations, and raw outputs; before comparing agents, evaluation should separate unavailable rules, missed rule discovery, calculation errors, and output-normalization mismatches. These findings offer an early signal for controllable enterprise evaluation rather than proof of broad deployment readiness.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.14765v1](https://arxiv.org/html/2611.14765v1)
