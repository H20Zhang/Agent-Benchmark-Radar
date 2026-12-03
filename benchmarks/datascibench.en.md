# DataSciBench: component checks and overall success in multi-step data science

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2025-02 · paper v1` · [Original source](https://arxiv.org/html/2502.13897v1)<br>
> **GPT-4o-2024-05-13 — Table 2 overall Score: 64.51**; **GPT-4o-2024-05-13 — Collected-prompts success: 19.82%**<br>
> <sub>Best overall Score in Table 2 and best success on collected prompts in Table 5; the latter is not whole-mixture accuracy. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](datascibench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/datascibench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · ↗ Transition · `2025-02†` |
| **Core Focus** | Benchmarks LLM agents on diverse data-science tasks with programmatic Task-Function-Code evaluation and human-verified ground truth. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2502.13897) · [💻 Code](https://github.com/THUDM/DataSciBench) · [📊 Results JSON](../data/results/datascibench.json) · [📚 Citations: 80](https://www.semanticscholar.org/paper/c4c9f7a2e76a1edfb4ab39eb78b99ff72763111c) |
| **Related Benchmarks** | [KramaBench](kramabench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [DA-Code](da-code.en.md) · [DABstep](dabstep.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/datascibench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/datascibench-light.svg" />
  <img alt="DataSciBench primary-track score comparison chart (Pass@1)" src="../assets/charts/datascibench-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 19 recorded entries · 10 backbone models · Best recorded: 19.82% (Direct · GPT-4o) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/datascibench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

Read the complete 40-page main text and Appendices A.1–A.13 and B, including code and examples; checked Tables 2, 5 and 6.

[arXiv 2502.13897v1 · 2025-02-19](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

DataSciBench decomposes multi-step data-science requests into task–function–check (TFC) units and uses reference solutions to build executable checks across 222 prompts and 519 checks.

- **Measurement object:** The 222 prompts combine 167 BigCodeBench-derived tasks with 55 otherwise collected prompts; a DataInterpreter-style planning and execution harness evaluates 23 models on output completion, requirement adherence, and visualization quality.
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared to DS-1000’s supplied-context snippets, DataSciBench extends the endpoint to multi-step data-science requests with task-specific checks; it offers finer granularity than a single pass rate, though component, visual, and overall metrics operate on different scales rather than one uniform definition of correctness.<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Each prompt is run 10 times under a multi-metric evaluation protocol whose components carry distinct scales and weights.

- **Evaluation protocol & controls:** SR estimates single-sample pass@1 for satisfying all TFC checks (not best-of-ten success); CR assigns 0 to missing/failed outputs, 1 to completed but noncompliant outputs, and 2 to compliant outputs.
- **Composite weights & visual judge:** The composite weights CR at 65% and SR, visual quality, and five function scores at 5% each; GPT-4o-mini supplies visual grades on a raw 0–5 scale that should not be silently converted to percentages.
- **Budget boundary:** Temperature, tool steps, token caps, and wall-clock limits are incompletely reported.

[Source](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected results across 222 prompts (Table 2)

All 222 prompts and 519 TFC checks; ten runs per prompt; SR estimates pass@1 and CR has two points per check; DataInterpreter-style harness with GPT-4o-mini visual judging; other budgets incompletely reported.

| Model | SR (%) | CR (%) | Composite Score |
| --- | --- | --- | --- |
| GPT-4o-2024-05-13 | 66.31 | 68.44 | 64.51 |
| Deepseek-Coder-33B-Instruct | 55.86 | 61.23 | 56.76 |
| o1-mini | 29.77 | 45.26 | 38.78 |

Source location: §3.2–3.3, §4.2, Eqs. 2–4; Table 2, PDF p. 6 · [Source](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Source slices for the same GPT-4o (Tables 5–6)

Same GPT-4o-2024-05-13; source groups have denominators 55 and 167, with ten runs per prompt; not difficulty-matched paired interventions.

| Model / source | Prompts | SR (%) |
| --- | --- | --- |
| GPT-4o-2024-05-13 / Other collected prompts | 55 | 19.82 |
| GPT-4o-2024-05-13 / BigCodeBench source | 167 | 81.62 |

Source location: §3.2, §5.2; Appendix A.8, Tables 5–6, PDF p. 15 · [Source](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

The same model performs very differently across prompt sources, so aggregate scores must be read alongside source composition and metric scales.

- **Limitations & confounders:** GPT-4o achieves 81.62% SR on the 167 BigCodeBench-derived prompts versus 19.82% on the remaining 55, showing strong source/difficulty composition effects; the 64.51 composite score is not end-to-end accuracy.
- **Scale & slice boundaries:** Visual and functional checks use different scales—preserve the paper’s formula and units—and source slices are not difficulty-matched experiments.
- **Remaining gap & next control:** Fix the harness and budget, report all-check success, partial completion, and visual-judge disagreement stratified by source and difficulty, and vary requirements over the same underlying data to separate execution from adherence.

[Source](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:limitations:END -->
