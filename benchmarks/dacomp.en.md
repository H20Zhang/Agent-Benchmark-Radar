# DAComp: separate evaluations of data engineering, analysis and workflow evolution

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-12` · [Original source](https://arxiv.org/abs/2512.04324)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dacomp.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dacomp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2025-12†` |
| **Core Focus** | Benchmarks both repository-level data engineering and open-ended data analysis to cover a broader data-intelligence lifecycle. |
| **Evaluation Facets** | `End-to-end analytics` · `Data understanding and exploration` · `Data engineering and warehouses` · `Business semantics and delivery` · `Code and research workspaces` · `Execution success` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2512.04324) · [💻 Code](https://github.com/ByteDance-Seed/DAComp) · [📊 Results JSON](../data/results/dacomp.json) · [📚 Citations: 23](https://www.semanticscholar.org/paper/3225bcfaed8f408d32912f1bf143bbb7fb238f3e) |
| **Related Benchmarks** | [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [Spider 2.0](spider-2.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [Data Exploration Benchmark](data-exploration-benchmark.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dacomp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dacomp-light.svg" />
  <img alt="DAComp primary-track score comparison chart (DE Score)" src="../assets/charts/dacomp-light.svg" width="100%" />
</picture>

<sub>DE Score · 5 recorded entries · 3 backbone models · Best recorded: 43.45 (Direct · GPT-5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dacomp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

Read the complete 41-page v1 main text and Appendices A–F, including metrics, harnesses, prompts, cases, errors and annotation analysis; checked Tables 3–6.

[arXiv 2512.04324v1 · 2025-12-03](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

DAComp partitions 210 tasks into four independently evaluated stages—architecture (30), implementation (30), evolution (50), and analysis (100)—rather than chaining them into a single end-to-end project lifecycle.

- **Measurement object:** Implementation and evolution run DuckDB checks on selected columns, contrasting Component Score (CS, evaluated with gold upstream inputs) against Cascading Failure Score (CFS, propagating upstream errors); architecture and analysis use hierarchical rubrics, with analysis combining 60% normalized rubric score and 40% GSB against five baseline reports.
- **GSB relative scoring:** GSB (Good–Same–Bad) compares a candidate report against five supplied baselines on readability, analytical depth, and visualization criteria, defined in the main text as `max(0, G - B) / (G + S + B)`—a nonnegative relative-comparison score rather than factual accuracy. Although the appendix prompt outputs −10 to 10 scores for readability and depth, exact conversion thresholds into G/S/B are unspecified, so reproduction must pin the scorer (§2.2, Appendix A.3.2).
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared to DA-Code’s unified data-science task suite, DAComp separates data engineering, analysis, and workflow evolution into distinct stage coordinates; stage success rates and soft scores must not be collapsed into undifferentiated data intelligence.<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Engineering and analysis tracks use separate harnesses and caps, with open discrepancies in framework naming and evolution success thresholds.

- **Evaluation protocol & controls:** Engineering tables report weighted component/cascading scores on 0–100 alongside eight-attempt SR@8 (whose threshold conflicts between main text and appendix); Gemini-2.5-Flash is the default report judge.
- **Harness mapping & caps:** The main table labels the harness DE-Agent while the text and appendix also reference OpenHands CodeAct and multi-agent setups, leaving mappings ambiguous; OpenHands allows 200 rounds, 120 seconds/action, and stops after three repeated actions, complex implementation allows 50 steps per SQL agent plus 100 validation steps, and the custom analysis agent’s global cap is unreported.

[Source](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected English DE results (Table 3)

English track: 30 implementation and 50 evolution tasks; engineering total also includes 30 architecture tasks. CS/CFS are weighted scores; SR@8 uses eight attempts, with a conflict between strict main-text success and Appendix CFS≥80. Do not call it strict perfect-task success.

| Model | Impl CS | Impl CFS | Evol CFS | Evol SR@8 (%) | DE Score |
| --- | --- | --- | --- | --- | --- |
| GPT-5 | 61.98 | 30.79 | 38.75 | 20.00 | 43.45 |
| Qwen3-Coder | 54.21 | 23.64 | 27.12 | 12.00 | 32.80 |

Source location: Table 3, PDF p. 6; §2.2; Appendix A.1, pp. 16–17; B.2, pp. 22–23 · [Source](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## English 100-task analysis track (Table 5)

100 English analysis tasks; 0.6 normalized rubric +0.4 GSB; Gemini-2.5-Flash judge; reported variability retained; not binary task accuracy.

| Model / harness | DA Score (reported 0–100) |
| --- | --- |
| GPT-5 / OpenHands | 46.99 |
| GPT-5 / DA-Agent | 50.84±3.12 |
| Kimi-K2 / DA-Agent | 41.89±1.78 |

Source location: §2.2, §3.1; Table 5, PDF p. 7; Appendix A.3 / B.1 · [Source](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

CS exceeding CFS motivates dependency-propagation diagnostics, but differing stage scales and main-text/appendix conflicts restrict direct cross-stage conclusions.

- **Limitations & confounders:** Stage scores measure different quantities and cannot prove independent engineering vs. analysis abilities; the prose also misassociates 56.14 from a judge-validation table with the main results, whereas Table 5 gives 50.84±3.12.
- **Threshold & checker boundaries:** Main-text evolution success requires every component correct while the appendix allows CFS ≥ 80 (SR@8 is kept with this conflict noted); DuckDB checks only selected columns, rounds numbers to two decimals, and excludes time columns rather than verifying strict full-output equality.
- **Remaining gap & next control:** Harmonize success thresholds, framework mappings, and budgets, then chain implementation, evolution, and analysis while toggling between gold and actual upstream outputs to measure error propagation and repair benefits.

[Source](https://arxiv.org/pdf/2512.04324v1)
<!-- EVIDENCE:limitations:END -->
