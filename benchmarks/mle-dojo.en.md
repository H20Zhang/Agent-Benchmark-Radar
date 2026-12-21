# MLE-Dojo: iterative ML with score feedback

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-05-12` · [Original source](https://arxiv.org/abs/2505.07782)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mle-dojo.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mle-dojo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · ↗ Transition · `2025-05-12` |
| **Core Focus** | Provides Gym-style ML-engineering environments with iterative code execution, score feedback, and train/evaluation task splits. |
| **Evaluation Facets** | `ML engineering` · `Conversation and long histories` · `Code and research workspaces` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2505.07782) · [💻 Code](https://github.com/MLE-Dojo/MLE-Dojo) · [📊 Results JSON](../data/results/mle-dojo.json) · [📚 Citations: 43](https://www.semanticscholar.org/paper/13b3a820b0d8cf00d20ce647761e736db5c9876c) |
| **Related Benchmarks** | [FantasticML](fantasticml.en.md) · [AutoResearch Arena](autoresearch-arena.en.md) · [Lab-Games](lab-games.en.md) · [RSI-Exam 1.0](rsi-exam.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mle-dojo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mle-dojo-light.svg" />
  <img alt="MLE-Dojo primary-track score comparison chart (Mean HumanRank (%))" src="../assets/charts/mle-dojo-light.svg" width="100%" />
</picture>

<sub>Mean HumanRank (%) · 4 recorded entries · 3 backbone models · Best recorded: 42.64% (MLE Agent / Gemini 2.5 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mle-dojo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read all substantive text of the 36-page v1 and Appendices A–I, including the full task inventory, metric definitions, prompts, examples, and both agent integrations.

[arXiv 2505.07782v1 · 2025-05-12](https://arxiv.org/pdf/2505.07782v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

MLE-Dojo exposes competition-score feedback inside a resettable iterative machine-learning environment. HumanRank averages relative public and private leaderboard percentiles rather than task success, while AUP summarizes a cross-task performance profile rather than step-by-step improvement along a single trajectory.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Organizes 200 competitions as resettable tasks where agents submit predictions, receive leaderboard-mapped feedback, and iterate (training baselines, tuning features, and picking a final submission), supporting both evaluation and future policy training.
- **Metric semantics:** Measures feedback-conditioned optimization rather than blind one-shot submission; HumanRank captures relative historical leaderboard position rather than task completion rate or independently tested experts surpassed.
- **Compared to prior benchmarks:** Relative to MLE-bench's competition-delivery setting, MLE-Dojo adds iterative rewards and a train/evaluation task split, turning an evaluation suite into a potential learning environment—though providing a training interface does not itself demonstrate trained-policy transfer.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Task split:** The corpus is partitioned into 150 training tasks and 50 evaluation tasks.
- **Protocol and resource caps:** Main results run MLE Agent under a best-of-two protocol with at most 15 steps and 12 hours per run, capped at 32 GB GPU memory, 50k input tokens, and 8,192 output tokens.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V1 Table 2; same MLE Agent and best-of-two feedback protocol. HumanRank is a mean leaderboard percentile, higher is better.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Gemini-2.5-Pro · Tabular | Tabular; 10 evaluation tasks | Mean HumanRank (%) | 42.64% | exp-3-25; shared harness | Table 2, p. 9; Table 4, pp. 25–26 |
| DeepSeek-r1 · Tabular | Tabular; 10 evaluation tasks | Mean HumanRank (%) | 38.13% | Shared harness | Table 2, p. 9; Table 4, pp. 25–26 |
| Gemini-2.5-Pro · CV | CV; 10 evaluation tasks | Mean HumanRank (%) | 42.83% | exp-3-25; shared harness | Table 2, p. 9; Table 4, p. 25 |
| o3-mini · CV | CV; 10 evaluation tasks | Mean HumanRank (%) | 35.02% | 2025-01-31; shared harness | Table 2, p. 9; Table 4, p. 25 |

Fact source: [Table 2, p. 9; Table 4, pp. 25–26; Table 2, p. 9; Table 4, p. 25](https://arxiv.org/pdf/2505.07782v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** The train/eval split enables future policy-training studies, yet the paper does not demonstrate learned-policy transfer; the Tabular and CV subsets shown each cover only ten tasks.
- **Reporting discrepancies:** MLE-Lite counts conflict between a footnote (22) and the evaluation inventory (21), and an unresolved mismatch between AUP's formula and reporting prevents safe exact AUP comparisons.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, compare no-score, public-validation-only, and full-feedback arms on identical tasks with matched steps, hardware, and an independent final holdout, replacing oracle best-of-two selection with a prespecified selection rule to separate feedback overfitting from transferable gains.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
