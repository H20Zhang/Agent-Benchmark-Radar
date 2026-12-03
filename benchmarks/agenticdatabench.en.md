# AgenticDataBench: data-science tasks and fine-grained skill evaluation

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-07` · [Original source](https://arxiv.org/abs/2607.01647)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](agenticdatabench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/agenticdatabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-07†` |
| **Core Focus** | Benchmarks data agents across realistic data-science workflows using a skill taxonomy to quantify fine-grained coverage. |
| **Evaluation Facets** | `End-to-end analytics` · `Business semantics and delivery` · `Trajectory quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2607.01647) · [📊 Results JSON](../data/results/agenticdatabench.json) · [📚 Citations: 11](https://www.semanticscholar.org/paper/737422a2cb857d6f59da6d51036d7ec14fc73fe6) |
| **Related Benchmarks** | [Data Exploration Benchmark](data-exploration-benchmark.en.md) · [DataClawBench](dataclawbench.en.md) · [DSGym](dsgym.en.md) · [StatABench](statabench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agenticdatabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agenticdatabench-light.svg" />
  <img alt="AgenticDataBench primary-track score comparison chart (Overall accuracy)" src="../assets/charts/agenticdatabench-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 12 recorded entries · 3 backbone models · Best recorded: 49.39% (Codex / Kimi-K2.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/agenticdatabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

Read Sections 1–7 and all method, setup, result, skill-diagnosis and budget discussions (14 pages including references; no appendix), checking Table 4 and Figures 7–9.

[arXiv 2607.01647v1 · 2026-07-02](https://arxiv.org/pdf/2607.01647v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

AgenticDataBench builds a 433-skill data-science taxonomy and pairs it with 344 executable tasks across 15 domains inside Dockerized Bash, Python, and database workspaces.

- **Measurement object:** The authors extract 29,602 step descriptions from 6,510 Stack Overflow solutions and apply embedding clustering, LLM splitting/merging, and expert review to derive 433 skills; these guide 102 real business tasks plus 242 generated and human-validated tasks over public data (344 total).
- **Harness & budget differences:** Four harnesses are paired with Qwen3.5-397B-A17B, Kimi-K2.5, and Claude Sonnet 4.6 under default temperatures but heterogeneous caps: DA-Agent allows 80 steps, a 15-step history, and 1 minute/action; Smolagents allows 40 coding steps and 5 minutes/action; Claude Code and CodeX receive 60 minutes/task with adaptive action timeouts.
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared to DataSciBench and DA-Code’s focus on final task outputs, AgenticDataBench adds fine-grained skill labels to executing such tasks—raising diagnostic resolution rather than creating a universal success definition, while harness budgets and soft-score differences remain separate constraints.<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/pdf/2607.01647v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Evaluation combines heterogeneous artifact/metric grading with post-hoc LLM skill diagnosis across distinct verification tiers.

- **Evaluation protocol & controls:** Task scores combine table, JSON, text, and chart checks with normalized modeling metrics, mapped to 0–1 and reported on a 0–100 scale.
- **Diagnostic boundary:** A separate LLM diagnoses skill applications from reference solutions, skill annotations, and scoring feedback (excluding skills appearing fewer than three times from skill comparisons); this interpretive layer is not independent executable step-level ground truth.

[Source](https://arxiv.org/pdf/2607.01647v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected harness and cost comparison with Kimi-K2.5 fixed

344 tasks; task scores include binary and continuous grading, with complete aggregation weights unspecified; tokens are trajectory means; successful-step ratio uses execution steps as its denominator, not questions; budgets differ by harness, preventing an equal-cost ablation.

| Harness | Overall task score (0–100) | Tokens per trajectory (thousands) | Successful-step ratio (%) |
| --- | --- | --- | --- |
| Smolagents | 43.8 | 379.4 | 88.1 |
| DA-Agent | 44.8 | 145.4 | 94.1 |
| CodeX | 48.8 | 1091.2 | 59.5 |

Source location: Tables 4–5, PDF pp. 9–10; sections 3.3 and 6.1 · [Source](https://arxiv.org/pdf/2607.01647v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

Fixing Kimi-K2.5 reveals wide score and token disparities across harnesses, while bundled design differences block single-factor attribution.

- **Limitations & confounders:** CodeX scores higher yet takes more steps with a lower successful-step ratio, reflecting an exploration–efficiency tradeoff rather than a simple error-rate ranking; because budgets, context management, and prompt adaptation vary together, gains cannot be attributed solely to skill coverage or cross-step data reuse.
- **Reporting & disclosure gaps:** Table 4 reports Claude Code / Kimi-K2.5 at 44.3 while one text passage prints 43.3 (this note uses Table 4); the skill-judge model, human agreement, repeats, and full aggregation weights are unspecified, and a budget test on at most ten failures cannot establish general budget insensitivity.
- **Remaining gap & next control:** Within one harness, fix model, wall-clock time, and token budget, then separately add data profiles, cross-step caching, and skill retrieval—scoring final task outputs, manually auditing skill diagnosis, and measuring redundant large-file reads and stale-cache failures.

[Source](https://arxiv.org/pdf/2607.01647v1)
<!-- EVIDENCE:limitations:END -->
