# Data Exploration Benchmark: how initial discovery affects downstream analysis

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-17` · [Original source](https://arxiv.org/abs/2608.16045)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](data-exploration-benchmark.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.en.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-08-17†` |
| **Core Focus** | Evaluates whether an agent can first construct a structured, source-grounded understanding of a complex workbook before attempting downstream analysis. |
| **Evaluation Facets** | `End-to-end analytics` · `Data understanding and exploration` · `Business semantics and delivery` · `Databases and tables` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.16045) · [💻 Code](https://github.com/coconut0621/walk-before-you-run) · [📚 Citations: 0](https://www.semanticscholar.org/paper/31ee11d6693100b69dba5b38e1e9d2af00bdca6f) |
| **Related Benchmarks** | [AgenticDataBench](agenticdatabench.en.md) · [DataClawBench](dataclawbench.en.md) · [DAComp](dacomp.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

- **Scope reviewed:** Read Sections 1–8, scoring formulas, and case studies (9 pages including references; no appendix), and visually checked the result heatmaps in Figures 3–6.

[arXiv 2608.16045v1 · 2026-08-17](https://arxiv.org/pdf/2608.16045v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

Data Exploration Benchmark turns pre-analysis data understanding into an explicit scorable artifact and tests how that artifact affects downstream analysis.

- **Measurement object:** Models convert raw Excel workbooks into schema-fixed JSON capturing logical tables, field semantics, primary/foreign keys, relationships, provenance locations, and lightweight data profiles.
- **Task and model scope:** Experiments span one real Vitamin D study workbook and 12 purposively selected DSBench tasks (4 simple, 5 middle, 3 difficult). Main models are Gemini 3.1 Pro, Claude Opus 4.6, and GPT 5.4, while GPT agent is evaluated only on the difficult group and the real workbook.

[Source](https://arxiv.org/pdf/2608.16045v1)

<!-- EDITORIAL-METHOD:START -->
- **Compared to prior benchmarks:** Unlike analysis benchmarks that supply schemas and field meanings up front, this suite probes how initial discovery shapes downstream reasoning; relative to KramaBench's broader data journey, it targets a narrower exploration and guidance intervention. Its coordinate is pre-analysis information formation, not proof of a general exploration policy or shared-memory benefit.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and evaluation protocol

- **Structural grading protocol:** Tables and columns are aligned via maximum-weight matching, then scored on table/column/relation F1, types, semantics, provenance, and numeric profiles; an LLM-judged summary can reduce the total score by up to 30%.
- **Downstream intervention:** Holding questions and grading fixed, Control provides raw files only, Middle adds the model's own exploration JSON, and Treatment supplies oracle metadata excluding downstream answers. Total token cost is deliberately left unmatched.

[Source](https://arxiv.org/pdf/2608.16045v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Correct-answer counts on two downstream cases

Section 6.2 case studies; cells are correct answers divided by questions within the case, not overall benchmark scores; questions/scoring are fixed, but tokens and exploration effort are not; repeated-run variance is unreported.

| Model | Task | Control (correct/total) | Middle (correct/total) | Treatment (correct/total) |
| --- | --- | --- | --- | --- |
| GPT 5.4 | Financial model | 15/20 | 16/20 | 17/20 |
| Claude Opus 4.6 | Depot allocation | 6/9 | 7/9 | 9/9 |
| Gemini 3.1 Pro | Depot allocation | 6/9 | 9/9 | 7/9 |

Source location: Section 6.2, PDF pp. 7–8; intervention Table 1, p. 6 · [Source](https://arxiv.org/pdf/2608.16045v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

- **Limitations and confounders:** The two downstream cases illustrate both gains and a counterexample: explicit metadata can aid dependency recovery, yet Gemini 3.1 Pro answers two fewer depot-allocation questions with oracle metadata than with its own JSON, showing that supplying a representation does not guarantee effective use. Small, targeted samples and unreported repetition variance restrict these findings to mechanism hypotheses and case studies rather than production reliability or long-term shared-state benefits.
- **Coverage and disclosure gaps:** GPT agent does not cover all 12 tasks; Figure 6 evaluates DeepAnalyze on only one simple task and ai-analyst on two, preventing equal-denominator ranking against the four-task main group. The summary judge model and repeat count are also undisclosed.
- **Remaining gap and next control:** Next, match total budgets while comparing raw files, generated JSON, human-corrected JSON, and equal-length prose summaries across multiple follow-up queries and data updates, measuring accuracy, repeated profiling cost, and invalidation detection to test whether reusable representations truly improve amortized cost.

[Source](https://arxiv.org/pdf/2608.16045v1)
<!-- EVIDENCE:limitations:END -->
