# DSAgentBench: end-to-end data science through graphical desktops

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08` · [Original source](https://arxiv.org/abs/2608.10366)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dsagentbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dsagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-08†` |
| **Core Focus** | Evaluates agents on complete data-science workflows inside real computer environments using notebooks, IDEs, terminals, browsers, and databases. |
| **Evaluation Facets** | `End-to-end analytics` · `Data understanding and exploration` · `Web and live search` · `Databases and tables` · `Code and research workspaces` · `Multimodal and GUI` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.10366) · [💻 Code](https://github.com/vis-nlp/DSAgentBench) · [📊 Results JSON](../data/results/dsagentbench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/17d10be4ee45da17329d978cd9836467338ec0d4) |
| **Related Benchmarks** | [DataSpace](dataspace.en.md) · [DataClawBench](dataclawbench.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [KramaBench](kramabench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dsagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dsagentbench-light.svg" />
  <img alt="DSAgentBench primary-track score comparison chart (Task success (%))" src="../assets/charts/dsagentbench-light.svg" width="100%" />
</picture>

<sub>Task success (%) · 8 recorded entries · 3 backbone models · Best recorded: 56.7% (OSWorld GUI agent (Screenshot + A11y) / Claude Sonnet 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dsagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

Read the complete 23-page main text, limitations and Appendices A–D, covering tasks, environments, grading, every prompt template, results and error analysis; visually checked Tables 3/4/11 and failure screenshots in Figures 6–9.

[arXiv 2608.10366v1 · 2026-08-11](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

DSAgentBench builds 275 human-authored data-science tasks on an OSWorld-based Ubuntu desktop, evaluating agents that operate real tools entirely through a graphical interface.

- **Measurement object:** Tasks span acquisition, exploration, feature engineering, modeling, evaluation, and visualization; agents observe 1920×1080 screenshots (or screenshots plus accessibility trees) and control editors, notebooks, terminals, and browsers via PyAutoGUI, reaching the command line through desktop actions. Only 56.7% of tasks are multi-stage, so not every task covers the full lifecycle.
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared to DA-Code’s direct executable data-science tools, DSAgentBench requires GUI grounding and interaction recovery across desktop applications; GUI task success is not interchangeable with pure analytical reasoning, and only part of the suite spans multiple lifecycle stages.<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Main runs fix step, wall-clock, and decoding caps, combining deterministic task checks with selective visual judging on roughly 10% of tasks.

- **Evaluation protocol & controls:** Main runs permit 15 interaction steps and 1,800 seconds at temperature 0.1, top-p 0.9, at most 2,000 output tokens per call, and a 2-second post-action delay; open models are tested on screenshots only without accessibility-tree support.
- **Threshold & visual judge:** Evaluators verify files, execution, and numeric/visual requirements to assign 0–1 scores, counting scores ≥ 0.95 as task success (reporting average score separately); roughly 10% of tasks add a visual judge after deterministic gates (GPT-4o by default, or Gemini-2.5-Pro when grading GPT-4o outputs).

[Source](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected within-model success rates across observation interfaces

275-task benchmark; success requires task score≥0.95; fifteen interaction steps and 1,800 seconds; temperature 0.1, top-p 0.9, 2,000 output tokens/call; percentages reproduced as reported without inferring unpublished raw counts.

| Model | Screenshot success (%) | Screenshot + A11y success (%) |
| --- | --- | --- |
| Claude-4.6-Sonnet | 50.55 | 56.70 |
| GPT-5 | 23.63 | 29.81 |
| GPT-4o | 19.34 | 24.54 |

Source location: Table 3, p. 7; section 5.2; Appendix B.5–B.6, pp. 15–16 · [Source](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## GPT-4o budget ablation: selected endpoints

GPT-4o with screenshot+A11y; Table 11; success threshold 0.95, with mean score a separate metric; not a budget curve for other models.

| Interaction budget | Task success (%) | Mean score (0–1) |
| --- | --- | --- |
| 15 steps | 24.54 | 0.55 |
| 50 steps | 25.81 | 0.57 |

Source location: Section 5.4 and Table 11, pp. 8, 15 · [Source](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

Observation-interface effects, a single-model budget test, and internal reporting discrepancies bound what can be extrapolated from these scores.

- **Limitations & confounders:** Accessibility metadata aids models unevenly, so UI grounding and analytical reasoning should not be collapsed into general data-science ability; GPT-4o’s small gain from 15 to 50 steps tests only one model and does not prove general budget independence; error analysis samples 604 closed-source and 150 open-source runs, and limited reruns leave variance unreported for many configurations.
- **Reporting discrepancies:** The abstract calls evaluation deterministic whereas the main text notes ~10% of tasks use visual LLM judging after deterministic gates; Appendix Table 15 labels average score in percent while listing 0–1 values; the example JEDI prompt mentions 100 steps versus 15 in the main experiment (requiring runtime configs rather than templates to confirm budgets); the paper’s claim that DA-Code/MLAgentBench perform only static execution is overbroad and not adopted here.
- **Remaining gap & next control:** Hold data tasks fixed while comparing GUI, terminal API, and typed data-tool interfaces under matched wall-clock and model-call budgets, injecting interaction errors at identical intermediate states to separate grounding, analysis, and recovery.

[Source](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:limitations:END -->
