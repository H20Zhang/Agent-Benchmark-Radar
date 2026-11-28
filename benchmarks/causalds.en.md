# CausalDS: identifiability in association, intervention and counterfactual tasks

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-07-09` · [Original source](https://arxiv.org/abs/2607.08093)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](causalds.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.en.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-07-09†` |
| **Core Focus** | Evaluates tool-using data-science agents on executable causal tasks across all three Pearl rungs, including identification, counterfactuals, uncertainty, and warranted abstention. |
| **Evaluation Facets** | `Statistics and causality` · `Business semantics and delivery` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Execution success` · `Trajectory quality` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2607.08093) · [💻 Code](https://github.com/andleb/causalds) · [📚 Citations: 0](https://www.semanticscholar.org/paper/9b3b77ebcc2bc86a07c3ae6c202aa03fddb656ab) |
| **Related Benchmarks** | [StatABench](statabench.en.md) · [DeltaML-Bench](deltaml-bench.en.md) · [DSGym](dsgym.en.md) · [DDR-Bench](ddr-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read the complete substantive 55-page v1 and Appendix A.1–A.16 covering generation/audits, task composition, every scoring family, breakdowns, restarts, matched ablations, failure modes, deployment, and full prompts; visually verified Tables 3, 4, 24, and 25.

[arXiv 2607.08093v1 · 2026-07-09](https://arxiv.org/pdf/2607.08093v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

CausalDS pairs narrated synthetic structural causal models with observational files and private ground truth across associational, interventional, and counterfactual tasks. CausalDSScore is a lower-is-better loss combining binary, numeric, and graph/set errors; because abstention alters scoring pools and missing numeric answers are excluded, loss must always be read alongside coverage.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Each scene generates observational data, narrative context, and private ground truth from a controlled structural causal model, then asks associational, interventional, or counterfactual questions. An agent must infer relationships from the story, judge identifiability, inspect the data, and either estimate an intervention effect or abstain rather than merely predicting correlation.
- **Scoring and semantic scope:** Task families score identification decisions, numeric estimates, or graph/set outputs separately; synthetic mechanisms yield exact ground truth, yet unintended causal phrasing in the narrative can still shift the underlying question.
- **Compared to prior benchmarks:** Compared with generic analysis or prediction suites that assume every prompt has a computable numeric answer, CausalDS explicitly tests whether the evidence identifies the target. Like StatFormBench, it prioritizes problem formulation, adding structural causal semantics and abstention.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Exam scale:** The evaluation exam samples 100 scene/task instances from 953 constructed scenes.
- **Protocol and budget:** Mini-swe-agent runs offline with a 100-step budget and a $10 cap where priced (never reached).
- **Model-setting asymmetry:** Closed models run with high reasoning effort while open models use serving defaults; Qwen's 32k context limit restricts cross-model comparability.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Main: 100-task exam, but Pass Rate covers 34 binary tasks and continuous validity has 39 targets. Matched rows: one run per view; paired loss capped at 1, including missing/invalid/abstained answers.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Claude Opus 4.8 · main | 100 tasks; 34 binary / 39 numeric targets | Score ↓ / Pass Rate (%) / valid count | 0.2780 / 82.4% / 38/39 | High reasoning; adaptive thinking | Table 3, p. 10; Table 4, p. 12 |
| GPT-5.5 · main | 100 tasks; 34 binary / 39 numeric targets | Score ↓ / Pass Rate (%) / valid count | 0.5610 / 82.4% / 37/39 | High reasoning | Table 3, p. 10; Table 4, p. 12 |
| Kimi K2.6 · hard minus clean | 10 matched scene/task pairs | Mean loss Δ ± SD; 95% CI | +0.20 ± 0.27; [+0.053, +0.373] | proxy_hard − clean; diagnostic loss | Table 24, p. 38 |
| Qwen 3.6-35B · hard minus clean | 10 matched scene/task pairs | Mean loss Δ ± SD; 95% CI | +0.33 ± 0.47; [+0.070, +0.626] | proxy_hard − clean; diagnostic loss | Table 24, p. 38 |

Fact source: [Table 3, p. 10; Table 4, p. 12; Table 24, p. 38](https://arxiv.org/pdf/2607.08093v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** The matched observation ablation uses only ten selected identifiable tasks and switches to a diagnostic loss assigning 1 to failures, so it cannot be interpreted as a full-population effect.
- **Audit and denominator caveats:** Story audits flag unintended causal claims as warnings rather than guaranteeing perfect semantic validation; small interval-coverage samples and answer-dependent denominators constrain broad capability rankings.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, hold causal graphs and queries fixed while varying sample size, narrative wording, and observational access. Report coverage, identification accuracy, and answered-task loss side by side to separate justified abstention from lower mean loss achieved via excluded missing answers.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
