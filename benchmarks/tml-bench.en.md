# TML-Bench: automated modeling and prediction under short deadlines

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-03-05` · [Original source](https://arxiv.org/abs/2603.05764)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](tml-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/tml-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-03-05†` |
| **Core Focus** | Evaluates whether coding agents can reliably produce valid, competitive tabular-ML submissions under fixed wall-clock budgets and hidden labels. |
| **Evaluation Facets** | `End-to-end analytics` · `ML engineering` · `Business semantics and delivery` · `Documents and corpora` · `Code and research workspaces` · `Answer quality` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2603.05764) · [💻 Code](https://github.com/MykolaPinchuk/TML-bench) · [📊 Results JSON](../data/results/tml-bench.json) · [📚 Citations: 3](https://www.semanticscholar.org/paper/83d1649c2fb9e8ea0d8d6e2eb4071a6aeceb6163) |
| **Related Benchmarks** | [DSGym](dsgym.en.md) · [DeltaML-Bench](deltaml-bench.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [RecurSciBench](recurscibench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tml-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tml-bench-light.svg" />
  <img alt="TML-Bench primary-track score comparison chart (RMSE)" src="../assets/charts/tml-bench-light.svg" width="100%" />
</picture>

<sub>RMSE ↓ · 4 recorded entries · 2 backbone models · Best recorded: 0.0655 RMSE (Kilo Code (1200 s, XGBoost prompt) / MiniMax-M2.1) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/tml-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

Read the complete 19-page v1 and Appendices A–F, including scoring, harness operation and competition dimensions; all result figures were visually inspected.

[arXiv 2603.05764v1 · 2026-03-05](https://arxiv.org/pdf/2603.05764v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What the method measures

TML-Bench evaluates predictive modeling quality under short agent-stage deadlines: Kilo Code runs offline, validates submitted predictions, and scores a hidden holdout after the deadline, while the headline aggregate picks each model’s best normalized budget per competition.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Each competition provides training data and test inputs; the offline agent loads tables, constructs a validation split, chooses preprocessing and algorithms under time pressure, and writes predictions for every test row before post-deadline hidden-holdout scoring.
- **Quality vs. reliability:** Short deadlines simultaneously test modeling quality, execution speed, and timely delivery; taking medians over successful runs only separates conditional solution quality from submission reliability.
- **Compared to prior benchmarks:** Compared to MLE-bench’s longer competition workflows, TML-Bench makes short wall-clock deadlines central, measuring deliverable modeling under time pressure rather than general research ability from a normalized aggregate.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

Reported scores take the median of the earliest five successful runs, while the longest time condition also changes prompt guidance.

- **Evaluation protocol & controls:** Each entry is the median of the earliest five successful runs (not five total attempts), and only models covering all 12 settings enter the main comparison.
- **Prompt–budget confound:** The 1,200-second condition adds XGBoost-focused instructions, so time budget and prompt guidance vary together.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V1 §3.6; native hidden-holdout metrics, each median over five successful runs. Deadlines apply to the agent, excluding later scoring.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| MiniMax-M2.1-TEE · 240 s | Foot traffic; 10,289 holdout rows | RMSE ↓ | 0.066846 | Kilo Code; 240 s | §3.6, p. 6; Table 2, p. 19 |
| MiniMax-M2.1-TEE · 600 s | Foot traffic; 10,289 holdout rows | RMSE ↓ | 0.065770 | Kilo Code; 600 s | §3.6, p. 6; Table 2, p. 19 |
| MiniMax-M2.1-TEE · 1200 s | Foot traffic; 10,289 holdout rows | RMSE ↓ | 0.065489 | Kilo Code; 1200 s; XGBoost prompt | §3.6, p. 6; Table 2, p. 19 |
| GPT OSS120B TEE · 1200 s | Bank customer churn; 3,000 holdout rows | AUC ↑ (0–1) | 0.928000 | Kilo Code; 1200 s; XGBoost prompt | §3.6, p. 6; Table 2, p. 19 |

Fact source: [§3.6, p. 6; Table 2, p. 19](https://arxiv.org/pdf/2603.05764v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Best-budget aggregation, successful-run filtering, and omitted hardware/token disclosures constrain causal claims about time scaling.

- **Limitations & confounders:** MiniMax-M2.1-TEE leads the relative best-budget aggregate rather than accuracy or every fixed-budget slice; taking medians among successful runs omits delivery reliability; precise hardware and token usage are unavailable, and the 1,200-second XGBoost prompt confounds extra time with changed instructions.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap & next control:** Next, hold prompts, hardware, and network conditions fixed while varying only deadlines, include timeouts and invalid submissions in the denominator alongside separate conditional quality, and disentangle XGBoost guidance, additional time, and successful-run selection.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
