# DataClawBench: evaluating final outcomes and milestone progress separately

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-05-04` · [Original source](https://arxiv.org/abs/2605.02503)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dataclawbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dataclawbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-05-04†` |
| **Core Focus** | Evaluates exploratory financial analysis when agents receive little prior guidance and must find, understand, and reason across unfamiliar noisy data before producing verifiable conclusions. |
| **Evaluation Facets** | `End-to-end analytics` · `Data understanding and exploration` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.02503) · [💻 Code](https://github.com/GTML-LAB-sysu/DataClaw) · [📦 Data](https://huggingface.co/datasets/GTML-LAB/DataClaw) · [📊 Results JSON](../data/results/dataclawbench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/52d44ba95a8044cfb8f1f798c63deabefef06855) |
| **Related Benchmarks** | [DataSpace](dataspace.en.md) · [DSAgentBench](dsagentbench.en.md) · [Data Exploration Benchmark](data-exploration-benchmark.en.md) · [AgenticDataBench](agenticdatabench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dataclawbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dataclawbench-light.svg" />
  <img alt="DataClawBench primary-track score comparison chart (Acc (%))" src="../assets/charts/dataclawbench-light.svg" width="100%" />
</picture>

<sub>Acc (%) · 3 recorded entries · 3 backbone models · Best recorded: 63.4% (OpenClaw / Claude Opus 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dataclawbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

Read all 25 pages of v3 and Appendices A–F, including configurations, category results, costs, anonymization, annotation, three complete prompts and four case studies; visually checked Tables 4–5.

[arXiv 2605.02503v3 · 2026-05-27](https://arxiv.org/pdf/2605.02503v3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

DataClawBench v3 packages roughly 2.06 million enterprise, industry, and policy records into 18 noisy files (retaining missing values, alias drift, and unit inconsistencies) to evaluate both final answers and intermediate milestones across 492 tasks.

- **Measurement object:** The 492 tasks span 131 easy, 286 medium, and 75 hard tasks without task-specific source hints, complete schemas, or noise notes, with reference answers and milestones built by experts and agents in a cleaned workspace; eight models run under OpenClaw in read-only Docker workspaces with 1,200 seconds per task (web search is permitted only on International Comparison tasks).
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared to DA-Code and DataSciBench’s focus on final artifacts, DataClawBench adds milestone tracking and time discounting to diagnose how far failed runs progress; however, process metrics computed over disjoint correct/incorrect subsets cannot replace accuracy or serve as paired cross-model comparisons.<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/pdf/2605.02503v3)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

The four official metrics operate over different task populations (all, correct, and incorrect subsets), while reasoning effort is unmatched across models.

- **Evaluation protocol & controls:** GLM-5 grades Acc against references by averaging sub-question scores (not necessarily binary whole-task accuracy); EE divides reference steps by agent steps on correct tasks only; GPR measures milestone achievement on incorrect tasks only (allowing the judge to infer upstream milestones from correct downstream results); TPE discounts first-achievement times with γ = 0.9 over achieved milestones only, so it does not measure completeness alone.
- **Compute boundary:** Provider defaults and maximum context windows vary, with GPT-5.4 thinking turned off while Claude and Gemini run at high reasoning effort, preventing matched-compute interpretation.

[Source](https://arxiv.org/pdf/2605.02503v3)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected outcome and process measures with different populations

All 492 v3 tasks; Acc averages within-task parts; EE uses each model’s correct tasks, while GPR/TPE use its incorrect tasks, whose exact counts are not separately given; GLM-5 judge, γ=0.9, OpenClaw with 1,200 seconds per task; reasoning settings differ by model.

| Model | Acc (%) | EE (ratio) | GPR (%) | TPE (0–1) |
| --- | --- | --- | --- | --- |
| Claude Opus 4.6 | 63.4 | 0.42 | 45.1 | 0.59 |
| Gemini 3.1 Pro Preview | 45.8 | 0.32 | 33.6 | 0.41 |
| GPT-5.4 | 23.4 | 0.46 | 18.5 | 0.75 |

Source location: Tables 4–5, p. 6; equations 1–2, p. 3; Appendix A Table 7, p. 12; Appendix E, pp. 20–21 · [Source](https://arxiv.org/pdf/2605.02503v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

Conditional subset denominators, a small bundled intervention, and internal reporting conflicts mean process metrics must never be read apart from accuracy.

- **Limitations & confounders:** GPT-5.4 posts high EE and TPE alongside low Acc and GPR, showing that early stopping or a few quick early milestones can appear efficient; because models fail on different subsets, GPR is not a paired comparison; the environment intervention reruns only 30 previously failed tasks and bundles noise removal with source pruning, leaving individual causal contributions unidentified.
- **Reporting discrepancies:** Section 3.2 mentions deterministic evaluation whereas actual outcomes and milestones are judged by GLM-5; Table 16 prints 3,934 total tasks even though eight rows of 492 sum to 3,936; Case 2 claims a shared-denominator shift changes rankings after per-indicator min-max normalization, yet a common positive scaling factor cancels under standard min-max, requiring code inspection before repeating that causal claim.
- **Remaining gap & next control:** Match reasoning effort and budgets, independently intervene on noise, source selection, and schema guidance over identical tasks with repeated runs, and blind-review both correct and incorrect trajectories for exact outputs, milestone recall, and falsely inferred progress.

[Source](https://arxiv.org/pdf/2605.02503v3)
<!-- EVIDENCE:limitations:END -->
