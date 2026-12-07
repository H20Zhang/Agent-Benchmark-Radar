# MLAgentBench: iterative experiments over supplied ML baselines

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2023-10` · [Original source](https://arxiv.org/abs/2310.03302)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mlagentbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mlagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · ↗ Transition · `2023-10†` |
| **Core Focus** | Benchmarks agents that iteratively design, execute, inspect, and improve machine-learning experiments rather than merely generating code once. |
| **Evaluation Facets** | `ML engineering` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2310.03302) · [💻 Code](https://github.com/snap-stanford/MLAgentBench) · [📊 Results JSON](../data/results/mlagentbench.json) · [📚 Citations: 504](https://www.semanticscholar.org/paper/b8ee0b5322382807e687c95cc87b059d3f348495) |
| **Related Benchmarks** | [DeltaScience](deltascience.en.md) · [DSGym](dsgym.en.md) · [TML-Bench](tml-bench.en.md) · [FantasticML](fantasticml.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mlagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mlagentbench-light.svg" />
  <img alt="MLAgentBench primary-track score comparison chart (Mean success (%))" src="../assets/charts/mlagentbench-light.svg" width="100%" />
</picture>

<sub>Mean success (%) · 4 recorded entries · 2 backbone models · Best recorded: 37.5% (ResearchAgent / Claude 3 Opus) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mlagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

Read all substantive text of the 39-page v2 and Appendices A–F, including the complete example trajectory. V1 was checked only for its abstract, method/experiment sections and Figures 3–6; no full v1 reading is claimed.

[arXiv 2310.03302v2 · 2024-04-14](https://arxiv.org/pdf/2310.03302v2) · [arXiv 2310.03302v1 · 2023-10-05](https://arxiv.org/pdf/2310.03302v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What the method measures

MLAgentBench asks an agent to improve supplied ML baselines through code edits, experiments, and a research log; because the paper agent bundles recent history, planning, and fact checking, scaffold comparisons do not isolate any single component.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Agents receive a task description, training/evaluation code, and data, modify modeling or preprocessing inside a workspace, execute experiments, and record observations in a research log (e.g., inspecting a classifier baseline, modifying a module, training a candidate, reading validation output, and delivering code).
- **Scoring & attribution boundary:** Success is defined relative to each task’s own baseline, so identical relative thresholds do not imply uniform difficulty; because planning, history retrieval, and fact checking change behavior together, whole-scaffold gains cannot be labeled a standalone memory benefit.
- **Compared to prior benchmarks:** Compared with DS-1000’s isolated code snippets, MLAgentBench adds experimental choices and iterative feedback, whereas MLE-bench covers broader competitions and medal thresholds—keeping “improving a supplied baseline” separate from “reaching historical competition tiers.”
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

V2 averages success across 13 ML tasks with 8 trials per task, under task-specific baselines and explicit action/time caps.

- **Evaluation protocol & controls:** Success requires at least a 10% improvement over each task’s baseline (some of which are trivial predictors); the matched scaffold comparisons below share a 50-action, 5-hour cap, whereas GPT-4 elsewhere receives only 30 actions.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V2 Tables 3/5; success is percent of trials meeting the task-specific improvement threshold, averaged over tasks. Matched backbone comparisons, not component ablations.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Claude v3 Opus + paper agent | 13 tasks × 8 trials | Mean success (%) | 37.5% | opus-20240229; 50 actions; 5 h | Table 3, p. 7; Table 5, p. 15 |
| Claude v3 Opus + LangChain | 13 tasks × 8 trials | Mean success (%) | 33.7% | 50 actions; 5 h; ReAct | Table 5, p. 15 |
| GPT-4-turbo + paper agent | 13 tasks × 8 trials | Mean success (%) | 26.0% | 0125; 50 actions; 5 h | Table 3, p. 7; Table 5, p. 15 |
| GPT-4-turbo + LangChain | 13 tasks × 8 trials | Mean success (%) | 1.0% | 0125; 50 actions; 5 h; ReAct | Table 5, p. 15 |

Fact source: [Table 3, p. 7; Table 5, p. 15; Table 5, p. 15](https://arxiv.org/pdf/2310.03302v2)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Revision provenance, mismatched metric denominators, and uneven test-score isolation bound how v2 results can be interpreted or compared across benchmarks.

- **Limitations & confounders:** The 37.5% Opus score comes from the April 2024 v2 revision rather than the 2023 release; average improvement excludes invalid submissions (unlike success); the appendix CIFAR-10 trace exposes test accuracy rather than guaranteeing hidden-test isolation; baseline strength and per-task evaluation also limit direct comparison with Kaggle medal benchmarks.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap & next control:** Next, hold model, action cap, and baselines fixed while separately removing log retrieval, planning, and fact checking, reporting valid-submission rate and compute cost across all attempts alongside success—since small task coverage and weak baselines remain key alternative explanations.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
