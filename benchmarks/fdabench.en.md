# FDABench: analytical workflows and tool-call evaluation over heterogeneous evidence

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-09` · [Original source](https://arxiv.org/abs/2509.02473)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](fdabench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/fdabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2025-09†` |
| **Core Focus** | Evaluates data agents on analytical queries over heterogeneous structured, unstructured, web, and multimodal data. |
| **Evaluation Facets** | `Text-to-SQL` · `End-to-end analytics` · `Documents and corpora` · `Web and live search` · `Databases and tables` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `Trajectory quality` · `Efficiency and cost` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2509.02473) · [💻 Code](https://github.com/fdabench/FDAbench) · [📊 Results JSON](../data/results/fdabench.json) · [📚 Citations: 20](https://www.semanticscholar.org/paper/61f18d20ee4050500319ae16ca35257385195f08) |
| **Related Benchmarks** | [DataSpace](dataspace.en.md) · [DA-Code](da-code.en.md) · [DSAEval](dsaeval.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/fdabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/fdabench-light.svg" />
  <img alt="FDABench primary-track score comparison chart (RS (0–1))" src="../assets/charts/fdabench-light.svg" width="100%" />
</picture>

<sub>RS (0–1) · 8 recorded entries · 1 backbone model · Best recorded: 0.45 (Tool-use / GPT-5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/fdabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

Read all 12 pages of v3 including Appendices A–D, plus the complete five-page official technical report; checked Tables 6 and 10.

[arXiv 2509.02473v3 · 2026-08-15](https://arxiv.org/pdf/2509.02473v3)
[Official technical report · 2026-09-30](https://github.com/fdabench/FDAbench/blob/main/technical_report.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

FDABench v3 builds 2,007 tasks over 139 databases and frozen document, web, image, video, and audio evidence to compare analytical workflows and tool use over heterogeneous sources.

- **Measurement object:** The 2,007 tasks include 579 single-choice, 760 multiple-choice, and 668 report tasks across planning, reflection, and direct tool-use workflows; some prior systems are reimplementations rather than original releases, and systems without native multimodality receive text fallbacks (introducing an input-interface confound).
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared with DA-Code’s interactive artifact tasks, FDABench focuses on organizing analytical workflows over heterogeneous evidence and scoring tool selection/calls; tool-call success complements final-artifact checks but is not interchangeable with end-to-end analytical task success.<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Evaluation pairs separate metrics for choice accuracy, report quality, tool-graph structure, and tool execution with a pinned LLM judge.

- **Evaluation protocol & controls:** EX scores choice answers, RS grades report quality dimensions, and TOS measures agreement with reference tool structures; SR denotes tool-call execution success, not end-to-end task completion.
- **Judge & budget boundary:** The technical report specifies Gemini-3-Flash-preview judging at temperature 0 with at most 500 output tokens; no common agent step/token cap is given, and construction-model limits must not be treated as evaluation budgets.

[Source](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected workflows with GPT-5 fixed (v3 Table 6)

V3 with GPT-5 fixed; EX covers 1,339 choice tasks, RS covers 668 reports, and TOS is a tool/structure score; token budgets are not equalized; Cost is a reported resource outcome.

| Model / workflow | RS (0–1) | EX (0–1) | TOS (0–1) | Cost (tokens, reported) |
| --- | --- | --- | --- | --- |
| GPT-5 / Reflection | 0.418 | 0.628 | 0.331 | 12331 |
| GPT-5 / Planning | 0.409 | 0.610 | 0.412 | 4430 |
| GPT-5 / Tool-use | 0.450 | 0.536 | 0.392 | 2587 |

Source location: Main §4.3, §5.1, §5.3 / Table 6, PDF p. 8; technical report §1, §6, §9 · [Source](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Report-grading agreement sample (v3 Table 10)

200 sampled tasks across types and three independent experts; report-subset size unspecified; agreement coefficients are not task accuracy.

| Comparison | Krippendorff alpha | ICC(A,1) | Kendall tau-b |
| --- | --- | --- | --- |
| Report: Human vs Human | 0.81 | 0.84 | 0.95 |
| Report: Human vs LLM | 0.76 | 0.79 | 0.92 |

Source location: Main §5.5, Table 10, PDF p. 9; technical report §5 gives per-dimension detail · [Source](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

With GPT-5 fixed, reflection, planning, and direct tool use trade report quality, choice accuracy, and token cost against one another.

- **Limitations & confounders:** Judge agreement rests on 200 sampled tasks across types with the report-only subset size unspecified, so it does not guarantee all report grades; reference tool graphs may also omit valid alternative execution paths.
- **Version boundary:** This note evaluates v3 dated August 15, 2026 rather than initial 2025 release results; the official technical report supplements the reading, and scorer settings should stay pinned to code revisions.
- **Remaining gap & next control:** Fix model, budget, and modality inputs, ablate planning and reflection separately, blind-review alternative tool paths, and jointly report answers, reports, tool selection, and runtime failures.

[Source](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:limitations:END -->
