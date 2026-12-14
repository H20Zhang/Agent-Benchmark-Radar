# Data Agent Benchmark (DAB): enterprise questions across heterogeneous databases

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2026-03-21 · paper v1` · [Original source](https://arxiv.org/html/2603.20576v1)<br>
> **Gemini-3-Pro / paper ReAct agent — Pass@1: 38%**<br>
> <sub>Best of five generic-model baselines in Table 3: 50 trials per query and a 12-dataset average. Excludes the PromptQL case study and later rescored boards. <em>Original-paper history only; later validators, hints, and task-specific prompts change comparability.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](data-agent-benchmark.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/data-agent-benchmark.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-03†` |
| **Core Focus** | Evaluates enterprise data agents on questions requiring integration, transformation, and analysis across multiple heterogeneous database systems. |
| **Evaluation Facets** | `Text-to-SQL` · `Data code generation` · `End-to-end analytics` · `Data understanding and exploration` · `Data engineering and warehouses` · `Databases and tables` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2603.20576) · [💻 Code](https://github.com/ucbepic/DataAgentBench) · [📊 Results JSON](../data/results/data-agent-benchmark.json) · [📚 Citations: 25](https://www.semanticscholar.org/paper/69ddb757f0bd296a99c4cb121780873a174a5377) |
| **Related Benchmarks** | [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [KramaBench](kramabench.en.md) · [FDABench2](fdabench2.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/data-agent-benchmark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/data-agent-benchmark-light.svg" />
  <img alt="Data Agent Benchmark (DAB) primary-track score comparison chart (Pass@1)" src="../assets/charts/data-agent-benchmark-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 67 recorded entries · 28 backbone models · Best recorded: 99.17% (DataGallery + semantic layer · tuned · hints · n=5 / Qwen3.8-Max) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/data-agent-benchmark.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

Read the complete 22-page main text and Appendices A–C, including all 54 questions, system/judge prompts and failure cases; also read the current official README and its rescoring events. The externally linked full raw trajectories were not downloaded.

[arXiv 2603.20576v1 · 2026-03-21](https://arxiv.org/pdf/2603.20576v1)
[Official repository documentation · 2026-09-30](https://github.com/ucbepic/DataAgentBench/blob/main/README.md)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

DAB distills four recurring challenges from enterprise interviews across six industries—multi-database integration, mismatched join keys, text extraction, and domain rules—into deterministically verifiable queries built from public data and controlled perturbations.

- **Measurement object:** The suite contains 54 queries across 12 datasets, 9 domains, and 4 DBMSs, with every query spanning at least two databases; proprietary enterprise data remain unreleased, and open-ended analysis plus changing external APIs are explicitly excluded to preserve deterministic references.
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared to Spider and BIRD’s focus on supplied relational databases, DAB integrates cross-database access, mismatched join keys, text extraction, and domain rules within single queries; excluding open-ended analysis means it does not replace InsightBench’s discovery tasks or DSAgentBench’s desktop workflows.<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/pdf/2603.20576v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

The main evaluation runs five models under a shared ReAct harness across 13,500 trials and aggregates scores by dataset macro-averaging.

- **Evaluation protocol & controls:** Each model runs 50 trials per query with database listing, read-only queries, Python execution, and answer submission tools; caps are 100 iterations, 1 hour per trial, and 600 seconds per tool, with dataset descriptions, hints, provider-default temperature/reasoning settings, and file spillover plus context previews for tool outputs over 10,000 characters.
- **Aggregation & validator boundary:** pass@1 is averaged per query, then per dataset, and equally macro-averaged across all 12 datasets (neither a 54-query micro-average nor best-of-50); original answer validators lean recall-oriented and can accept extra incorrect values.

[Source](https://arxiv.org/pdf/2603.20576v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected original-paper ReAct results

Original v1 validators; 54 queries ×50 trials per model, equally macro-averaged over twelve datasets; hints supplied; ReAct; 100 iterations/one hour/600 seconds per tool; costs cover all 2,700 trials, not one query.

| Model | pass@1 (0–1) | Cost across 2,700 trials (USD) |
| --- | --- | --- |
| Gemini-3-Pro | 0.38 | 1355 |
| GPT-5-mini | 0.30 | 67 |
| GPT-5.2 | 0.25 | 283 |

Source location: Tables 3–4, PDF p. 9; section 3.1, pp. 6–7 · [Source](https://arxiv.org/pdf/2603.20576v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Separate same-model system comparison with Claude-Opus-4.6

Table 7; 54 queries, five trials each, dataset-macro average; same Claude-Opus-4.6; separate from the five-model main experiment; private orchestration and semantic layer vary together.

| System | pass@1 (0–1) |
| --- | --- |
| PromptQL | 0.51 |
| ReAct | 0.44 |

Source location: Section 3.4 and Table 7, PDF p. 11 · [Source](https://arxiv.org/pdf/2603.20576v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

Separate system comparisons and subsequent official rescorings alter comparability, so v1 figures and live-board scores must stay strictly separated.

- **Limitations & confounders:** In the separate Claude-Opus-4.6 comparison (5 trials/query), PromptQL changes its semantic layer, private prompts, and orchestration simultaneously, so 0.44→0.51 cannot be attributed solely to shared representations; the 85% error figure comes from GPT-5 classification of 1,147 sampled completed-but-wrong trajectories (excluding non-submissions and runtime errors), not all failures.
- **Rescoring & historical boundary:** On June 12, 2026, stored submissions were rescored with revised validators and regenerated PATENTS references, and on August 18 DEPS_DEV_V1 accepted any valid package tied for fifth; the v1 numbers above therefore reflect the historical protocol (and do not mean patents remain unsolvable), while live-board distinctions for tuned prompts, hints, missing, and contaminated trials prevent causal single-component attribution from newer highs.
- **Remaining gap & next control:** Pin current validators, prompts, model, and budget, contrast no hints against fixed hints, and separately add typed text extraction or reusable data profiles—reporting exact complete-answer correctness, legacy recall-oriented checks, costs, and dataset-macro scores together.

[Source](https://arxiv.org/pdf/2603.20576v1)
<!-- EVIDENCE:limitations:END -->
