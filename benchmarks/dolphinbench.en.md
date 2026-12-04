# DolphinBench: accuracy, cost and latency of history-dependent actions

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-21` · [Original source](https://arxiv.org/abs/2609.24971)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dolphinbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dolphinbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-09-21` |
| **Core Focus** | Tests history-dependent actions in simulated work apps with frozen memory checkpoints, paired history certification, and accuracy, total cost, and latency reporting. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.24971) · [💻 Code](https://github.com/mem0ai/dolphinbench) · [🌐 Project](https://dolphinbench.ai) · [📊 Results JSON](../data/results/dolphinbench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/4d74c690402ae6760a64a879f980124ca014412f) |
| **Related Benchmarks** | [LoCoMo](locomo.en.md) · [LongMemEval](longmemeval.en.md) · [MemoryAgentBench](memoryagentbench.en.md) · [MPBench](mpbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dolphinbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dolphinbench-light.svg" />
  <img alt="DolphinBench primary-track score comparison chart (Task success (%))" src="../assets/charts/dolphinbench-light.svg" width="100%" />
</picture>

<sub>Task success (%) · 7 recorded entries · 3 backbone models · Best recorded: 70.67% (Mem0 / GPT-5.6 Luna) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dolphinbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read the complete six-section v2 paper, including both tables and construction/verification diagrams. Read complete README and CANONICAL_EVALUATION.md at pinned repository revision 81cb6f8405b40a9e76089cef650806a80af06ea2. No full raw-trace audit, code execution or independent reproduction.

[arXiv 2609.24971v2 (2026-09-22)](https://arxiv.org/html/2609.24971v2)

[Auxiliary material (checked 2026-09-30)](https://github.com/mem0ai/dolphinbench/blob/81cb6f8405b40a9e76089cef650806a80af06ea2/README.md)

[Auxiliary material (checked 2026-09-30)](https://github.com/mem0ai/dolphinbench/blob/81cb6f8405b40a9e76089cef650806a80af06ea2/docs/CANONICAL_EVALUATION.md)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

DolphinBench evaluates history-dependent work inside simulated apps, measuring task success alongside ingestion-through-testing dollar cost and latency.

- **Measurement object & frozen protocol:** Three knowledge-worker personas each have ~500,000 user-message tokens; agents ingest dated messages, generate their own replies, and freeze memory before each task begins in a fresh conversation and app state. Requests omit remembered recipients, dates, preferences, or content (e.g., “Send the update to the project lead,” requiring both recipient and format checks in the same send call), and tasks pass only when all 1–4 graded actions succeed.
- **Compared to prior benchmarks:** Relative to LoCoMo’s historical QA, DolphinBench adds history-dependent app actions and total ingestion-to-test costs; relative to MemoryArena’s dependent subtasks, it evaluates frozen-history utility without test-time learning (note this paper overstates Mem2ActBench as full simulated execution, whereas Mem2ActBench’s main setup supplies the right tool and grades arguments).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Six hundred certified cross-app tasks combine deterministic tool-call checks with semantic judging across 13 reported configurations.

- **Personas & certification:** CEO, infrastructure engineer, and product manager each contribute 200 tasks (600 total; 500k tokens count user messages only); certification requires GPT-5.6-Luna to pass twice with original history and fail twice without it, checked for genuine missing-information dependence.
- **Evaluation protocol, grading & cost:** Deterministic call checks pair with GPT-5.6-Sol semantic grading (recipient and content must hold within the same send call); total USD includes ingestion, testing, and memory processing while median latency covers tasks/tools without ingestion wait; Table 2 lists 13 configurations without repeated-run intervals, uniform budgets, or independent human judge audits.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 2, selected Hermes / GPT-5.6-Luna configurations

Hermes and GPT-5.6-Luna are fixed, but each memory configuration ingests independently. Values are paper-v2 reports, not current prices or a live board; totals are not recomputed from rounded components. Built-in zero memory cost means no separately billed memory component, not free ingestion.

600 tasks across three personas; total costs cover the reported ingestion/test run, not USD per task.

| Memory system | Task success (%) | Agent cost (USD) | Memory cost (USD) | Total cost (USD) | Median task latency (s) |
|---|---|---|---|---|---|
| Built-in memory | 65.67 | 61.48 | 0 | 61.48 | 44.35 |
| Mem0 | 70.67 | 61.54 | 34.68 | 96.21 | 37.69 |
| Hindsight | 69.5 | 57.99 | 26.66 | 84.65 | 55.31 |

Locator: Table 2, selected Hermes / GPT-5.6-Luna configurations · [Source](https://arxiv.org/html/2609.24971v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 2, selected Claude Code / Claude Sonnet 5 configurations

Claude Code and Claude Sonnet 5 are fixed. Keep this group separate from Hermes; backbone/harness differences are not backend effects. Honcho outscores Mem0 here, unlike the Luna group.

600 tasks per configuration; one reported aggregate without repeated-run intervals.

| Memory system | Task success (%) | Total cost (USD) | Median task latency (s) |
|---|---|---|---|
| Built-in memory | 26.33 | 1132.75 | 32.19 |
| Mem0 | 32.33 | 1830.57 | 42.3 |
| Honcho | 35.83 | 1565.82 | 37.92 |

Locator: Table 2, selected Claude Code / Claude Sonnet 5 configurations · [Source](https://arxiv.org/html/2609.24971v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Pinned README dataset table, user-message corpus sizes

Counts use o200k_base over user messages only. Generated replies and memory representations add processing; multi-year simulated dates are not years of real provider operation.

Three complete histories; 600 total tasks.

| Persona | User-message tokens | Tasks |
|---|---|---|
| Alex Valdez | 500109 | 200 |
| Morgan Chen | 500100 | 200 |
| Riley Tanaka | 500056 | 200 |

Locator: Pinned README dataset table, user-message corpus sizes · [Source](https://github.com/mem0ai/dolphinbench/blob/81cb6f8405b40a9e76089cef650806a80af06ea2/README.md)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Certifier–backbone overlap, author affiliation, and a three-persona frozen-memory setup bound generalization and vendor comparisons.

- **Limitations & confounders:** Certification is conditional on GPT-5.6-Luna and two samples (neither proving universal failure without history nor forming a model-independent 100% ceiling), and the certifier matches the top-scoring backbone; authors are affiliated with evaluated vendor Mem0, reinforcing the need for independent reproduction; three synthetic personas, short tasks, and simulated apps omit cross-user transfer, live outages, and interleaved ingestion/testing; shared interfaces do not equalize context, internal models, cost, or latency.
- **Guide & provenance reconciliations:** The pinned canonical guide describes 5 systems across all 3 harness/model groups whereas the paper and README list 3 under Claude Code (follow the paper’s 13 rows); Morgan-only 82/200, 138/200, 126/200 runs and 18 approved reruns are separate from the 600-task Table 2; Supermemory uses a self-hosted patch, Hindsight runtime client 0.6.1 differs from tooling 0.9.2, and one-cent rounding gaps between components and printed totals are preserved as reported.
- **Remaining gap & next control:** Fix ingestion agent, executor, tools, and grader across no-history, budget-matched retrieval, and supplied relevant history; log evidence arrival separately from action correctness; report ingestion, maintenance, query cost, and amortization over repeated whole runs; and test online updating as a separate protocol.
<!-- EVIDENCE:limitations:END -->
