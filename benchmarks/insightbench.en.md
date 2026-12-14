# InsightBench: insight discovery and coverage in multi-step business analysis

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2024-07` · [Original source](https://arxiv.org/abs/2407.06423)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](insightbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/insightbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · ↗ Transition · `2024-07†` |
| **Core Focus** | Evaluates end-to-end business analytics from question formulation through insight extraction and actionable recommendations. |
| **Evaluation Facets** | `End-to-end analytics` · `Business semantics and delivery` · `Answer quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2407.06423) · [💻 Code](https://github.com/ServiceNow/insight-bench) · [📊 Results JSON](../data/results/insightbench.json) · [📚 Citations: 44](https://www.semanticscholar.org/paper/739526c3ba9536953b65373d66d3469138e227ef) |
| **Related Benchmarks** | [FDABench2](fdabench2.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) · [DSArena](dsarena.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/insightbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/insightbench-light.svg" />
  <img alt="InsightBench primary-track score comparison chart (insight LLaMA-3-Eval)" src="../assets/charts/insightbench-light.svg" width="100%" />
</picture>

<sub>insight LLaMA-3-Eval (normalized score) · 8 recorded entries · 4 backbone models · Best recorded: 0.6 normalized score (AgentPoirot / GPT-4o) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/insightbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

This review read the complete v4 main text and Appendices A–D, including all ten prompts; selected tables were cross-checked in HTML and PDF text. Figure pixels were not independently inspected.

[arXiv 2407.06423v4 · 2025-02-27](https://arxiv.org/pdf/2407.06423v4)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

InsightBench evaluates goal-directed insight discovery across 100 synthetic ServiceNow-inspired business datasets containing 475 planted reference insights.

- **Measurement object:** AgentPoirot inspects schemas, generates three root questions with four follow-ups each (up to 15 insights total), analyzes and plots with Python plus custom cba tools, and summarizes findings; controls include a modified iterative Pandas Agent and AgentPoirot given a generic goal.
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared to fixed-question data QA that specifies the target answer up front, InsightBench asks agents to propose analyses around a business objective—adding exploration and insight coverage, though soft matching to reference insights does not establish causal discovery, business value, or exhaustive annotation (with DDR-Bench offering another hidden-fact-coverage reference).<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/pdf/2407.06423v4)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Runs fix temperature at 0 across five seeds and use reference-oriented one-way soft matching via an LLM judge.

- **Evaluation protocol & controls:** On an incident table with shifting resolution times, for instance, the agent selects analyses, executes code, explains trends, and summarizes; LLaMA-3-70B selects the best matching prediction per reference insight and separately grades summaries (prompted on 1–10 and normalized in tables), averaging within each dataset and then across datasets rather than micro-averaging over 475 references.
- **Metric & budget boundary:** This directional soft similarity is neither bidirectional precision/recall nor business impact; extra false discoveries are not individually penalized, and matched token or wall-clock caps across harnesses are unspecified, making output count and compute key controls.

[Source](https://arxiv.org/pdf/2407.06423v4)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected GPT-4o controls (Table 1)

100 datasets and 475 reference insights; GPT-4o; mean ± standard deviation across five seeds, not confidence intervals; AgentPoirot produces up to fifteen insights; LLaMA-3-70B judge; no matched token/time cap.

| Agent / condition | Insight LLaMA-3-Eval (mean±SD, 0–1) | Summary LLaMA-3-Eval (mean±SD, 0–1) |
| --- | --- | --- |
| Pandas Agent / GPT-4o | 0.54±0.01 | 0.40±0.04 |
| AgentPoirot / GPT-4o | 0.60±0.03 | 0.44±0.03 |
| AgentPoirot / GPT-4o / Generic goal | 0.40±0.03 | 0.33±0.12 |

Source location: §2.2, §3.1–3.2, Table 1, PDF p. 8; Appendix D, Prompts 1–10 · [Source](https://arxiv.org/pdf/2407.06423v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:backbone-results:START -->
## Backbone controls and result tracks

v4 full 100 datasets; AgentPoirot; SMART goals and diverse follow-ups; generation and judge temperature 0; five-seed mean ± SD, not confidence intervals.

| Backbone | Insight soft score (0–1, mean±SD) | Summary soft score (0–1, mean±SD) |
|---|---|---|
| gpt-4o | 0.60±0.03 | 0.44±0.03 |
| gpt-4-turbo-2024-04-09 | 0.56±0.02 | 0.35±0.04 |
| gpt-3.5-turbo-0125 | 0.50±0.02 | 0.31±0.06 |
| llama-3-70b | 0.52±0.04 | 0.33±0.01 |

Metrics remain separate. Generic goals, descriptive-only follow-ups, Pandas Agent, and first-ten-dataset judge ablations are excluded. Equalized time/token/retry budgets are unestablished; these are neither accuracy, additive totals, nor a current leaderboard.

[Table 1](https://arxiv.org/pdf/2407.06423v4) · [JSON](../data/results/insightbench.json)
<!-- EVIDENCE:backbone-results:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

Specific business goals outperform generic ones, yet metric disagreements, synthetic trends, and hardware reporting conflicts bound generalization.

- **Limitations & confounders:** Advantage on one judge metric does not transfer universally—on GPT-4o insight ROUGE-1, Pandas Agent scores 0.35 versus AgentPoirot’s 0.32; synthetic trends and planted reference coverage also limit extrapolation to open-ended business discovery.
- **Hardware discrepancy:** One section reports four A100 GPUs while the reproducibility section reports two 80 GB A100s; no uniform hardware configuration is inferred.
- **Remaining gap & next control:** Fix insight counts and compute, include datasets without planted trends alongside previously unknown trends, blind-review evidence, correctness, and value, and separate reference coverage from false-discovery rates.

[Source](https://arxiv.org/pdf/2407.06423v4)
<!-- EVIDENCE:limitations:END -->
