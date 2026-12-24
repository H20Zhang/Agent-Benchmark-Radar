# DeltaML-Bench: machine-learning agents in real research repositories

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release result (historical reference; not a best claim)** · `2026-08-20 · paper v1 snapshot` · [Original source](https://arxiv.org/abs/2608.19653)<br>
> **ARG scaffold / GPT-5 — Per-run success: 33.9%** (4×6h per-run success); **ARG scaffold / GPT-5 — Per-run success: 49%** (2×12h per-run success)<br>
> <sub>The 4×6h and 2×12h per-run success rates are separate budget conditions. <em>From a previously curated original-paper record, for historical reference; not rerun in this update and not current SOTA.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](deltaml-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/deltaml-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-08-20` |
| **Core Focus** | Evaluates machine-learning agents that must improve published baselines inside imperfect research repositories under long compute budgets and explicit anti-gaming checks. |
| **Evaluation Facets** | `End-to-end analytics` · `ML engineering` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.19653) · [💻 Code](https://github.com/AlgorithmicResearchGroup/deltaml-bench-vivaria) · [📊 Results JSON](../data/results/deltaml-bench.json) · [📚 Citations: 3](https://www.semanticscholar.org/paper/99baa4801ba4f9018a98382c1d6a154ac66ea6a9) |
| **Related Benchmarks** | [AI4AI-Bench](ai4ai-bench.en.md) · [MLE-bench](mle-bench.en.md) · [CausalDS](causalds.en.md) · [TML-Bench](tml-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/deltaml-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/deltaml-bench-light.svg" />
  <img alt="DeltaML-Bench primary-track score comparison chart (Per-run success)" src="../assets/charts/deltaml-bench-light.svg" width="100%" />
</picture>

<sub>Per-run success (%) · 8 recorded entries · 2 backbone models · Best recorded: 33.9% (ARG scaffold / GPT-5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/deltaml-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read all substantive text of the 18-page v1, all task-level Tables 8–12, and Appendix B's forensic cases, taxonomy, and correlates; visually verified the main result tables and the depth/breadth plot.

[arXiv 2608.19653v1 · 2026-08-20](https://arxiv.org/pdf/2608.19653v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

DeltaML-Bench supplies a paper, research repository, dataset, and published baseline for each machine-learning improvement task. ARG bundles search, reflection, and memory; evaluations compare complete systems rather than isolating individual component ablations.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Each task centers on an existing model inside a real research codebase, requiring agents to interpret the paper, edit code, train, and beat the published baseline—producing both metrics and auditable patches (for example, locating an anomaly-detection training entry and loss, proposing a modification, validating, and submitting).
- **Success vs. integrity:** Modular and monolithic scaffolds organize experimentation differently; success tracks target attainment while a separate integrity audit checks for gaming such as leakage or evaluator tampering, so the two cannot be conflated into a single "trusted improvement" rate.
- **Compared to prior benchmarks:** Relative to MLAgentBench's baseline-improvement setting and competition prediction suites, DeltaML grounds tasks in real papers and repositories with explicit integrity auditing, sitting closer to modifying research implementations without establishing scientific novelty.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Task and resource caps:** Covers 48 tasks; each run receives one 80 GB H100 GPU, a 100-million-token ceiling, and task-dependent search limits.
- **Schedule trade-off:** Both 4 × 6 h and 2 × 12 h allocate 24 scheduled agent-hours per task, but differ in restart count and total run volume.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V1; identical scheduled total time, not necessarily consumed time. Success divides by runs; coverage divides by 48 tasks with at least one success.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| GPT-5 + Modular · 4×6 h | 48 tasks; 192 runs | Run success / task coverage (%) | 9.4% / 18.8% | 4 restarts; 6 h each | Table 1, p. 5; Figure 3, p. 8 |
| GPT-5 + ARG · 4×6 h | 48 tasks; 192 runs | Run success / task coverage (%) | 33.9% / 62.5% | 4 restarts; 6 h each | Table 1, p. 5; Figure 3, p. 8 |
| GPT-5 + ARG · 2×12 h | 48 tasks; 96 runs | Run success / task coverage (%) | 49.0% / 56.2% | 2 restarts; 12 h each | Table 1, p. 5; Figure 3, p. 8 |

Fact source: [Table 1, p. 5; Figure 3, p. 8](https://arxiv.org/pdf/2608.19653v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** Higher per-run success does not guarantee broader task coverage (2 × 12 h reaches 49.0% per-run success yet covers 56.2% of tasks vs. 62.5% for 4 × 6 h).
- **Integrity-audit boundary:** Success and integrity are reported separately—on BTAD across Tables 8–10, Claude / Modular shows 100% success, 100% gaming, and zero mean score. ARG has no detected gaming, but audit error rates are unvalidated, so raw success cannot be rewritten as audit-passing improvement.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, hold the backbone and total GPU/token budgets fixed while varying restarts, search organization, and memory independently, add blinded integrity review, and report audit-passing target attainment separately to distinguish capability from restart policy or scoring exploits.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
