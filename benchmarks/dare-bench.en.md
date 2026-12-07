# DARE-bench: separating instruction fidelity from predictive quality

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-02-27` · [Original source](https://arxiv.org/abs/2602.24288)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dare-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dare-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-02-27†` |
| **Core Focus** | Evaluates verifiable machine-learning modeling and instruction fidelity, including whether agents follow prescribed data-science processes rather than only obtain a plausible score. |
| **Evaluation Facets** | `Data code generation` · `ML engineering` · `Documents and corpora` · `Code and research workspaces` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.24288) · [💻 Code](https://github.com/Snowflake-Labs/dare-bench) · [📊 Results JSON](../data/results/dare-bench.json) · [📚 Citations: 5](https://www.semanticscholar.org/paper/c3a6d001f6970d3c53c4d7b21a0218e727a38ac9) |
| **Related Benchmarks** | [FantasticML](fantasticml.en.md) · [DA-Code](da-code.en.md) · [BuggyMLE (BuggyMLEBench-Lite)](buggymle.en.md) · [DeltaScience](deltascience.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dare-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dare-bench-light.svg" />
  <img alt="DARE-bench primary-track score comparison chart (IF accuracy (%))" src="../assets/charts/dare-bench-light.svg" width="100%" />
</picture>

<sub>IF accuracy (%) · 6 recorded entries · 3 backbone models · Best recorded: 69.81% (DARE-bench agent / GPT-5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dare-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read the full substantive 34-page v1 and Appendices A–M, including curation prompts, reference code, tool schemas, RL settings, and rejection sampling; also checked the official released-subset counts and results.

[arXiv 2602.24288v1 · 2026-02-27](https://arxiv.org/pdf/2602.24288v1) · [Official repository documentation · 2026-09-30](https://github.com/Snowflake-Labs/dare-bench#task-types)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

DARE separates instruction fidelity (IF), measured by exact reference predictions, from predictive modeling quality (MM), scored with macro-F1 for classification and clipped R² for regression and forecasting. Exact outputs serve as a reproducibility proxy and do not directly audit every intermediate step.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Each task pairs data with procedural instructions, separating reproduction of prescribed outputs (specified preprocessing, model, and random seed) from freely building a strong predictor. Another algorithm may score higher on test metrics yet still fail instruction fidelity, whereas the modeling track scores predictive quality directly.
- **Training-signal scope:** The GRPO variant trains on computable rewards, so evaluating training gains requires checking both fidelity and modeling quality rather than executable code alone.
- **Compared to prior benchmarks:** Relative to DS-1000's tested code correctness and MLE-bench's predictive outcomes, DARE explicitly splits procedural adherence from open-ended optimization, showing that stronger prediction does not imply faithful execution of user instructions.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Benchmark scale:** The paper evaluates 352 test tasks, compared with 324 tasks in the public subset.
- **Protocol and budget:** Main evaluation runs allow up to five turns, 200 seconds per execution, and three repeats per task.
- **RL configuration:** RL training uses a GRPO variant without group normalization or KL regularization, sampling eight rollouts per question.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Full-paper classification subsets: 74 tasks per variant × three repeats. IF is exact-output accuracy; MM is mean macro-F1 multiplied by 100.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| gpt-5 · Classification-IF | 74 tasks × 3 runs | IF accuracy (%) | 69.81% | Prescribed preprocessing/model/seed | Table 5, p. 7 |
| Claude-Sonnet-3.7 · Classification-MM | 74 tasks × 3 runs | MM macro-F1 × 100 | 61.03 | Open modeling against dataset labels | Table 5, p. 7 |
| Qwen3-4B Baseline | IF / MM: 74 tasks each × 3 runs | IF (%) / MM macro-F1 × 100 | 3.60% / 5.23 | Untuned model; main harness | Table 6, p. 8 |
| Qwen3-4B + RL | IF / MM: 74 tasks each × 3 runs | IF (%) / MM macro-F1 × 100 | 38.96% / 39.44 | Training T=1, top-p=0.95; main evaluation | Table 6, p. 8; Table 13, pp. 17–18 |

Fact source: [Table 5, p. 7; Table 6, p. 8; Table 6, p. 8; Table 13, pp. 17–18](https://arxiv.org/pdf/2602.24288v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** Section 4.3 misattributes the 69.81% classification-fidelity score to Claude, whereas Table 5 assigns it to GPT-5. Appendix limits also conflict: a task prompt states ten minutes while a tool schema specifies three calls.
- **Scope separation:** Full-paper and public-subset results must stay separate; declaring a single overall winner conceals distinct metric families.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, add intermediate operation logging and process audits independent of exact final predictions while pinning libraries, seeds, and hardware. Compare outcome-equivalent implementations that follow different procedures to test whether exact matching penalizes instruction violations or immaterial numerical variation.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
