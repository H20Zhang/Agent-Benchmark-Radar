# AI4AI-Bench: clean replay of learning-system source changes

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-20` · [Original source](https://arxiv.org/abs/2608.20318)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ai4ai-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ai4ai-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-08-20` |
| **Core Focus** | Evaluates agents that diagnose and modify learning algorithms inside frozen research repositories, with proxy-only exploration and a clean-start formal run behind a source-patch boundary. |
| **Evaluation Facets** | `End-to-end analytics` · `Data understanding and exploration` · `ML engineering` · `Web and live search` · `Code and research workspaces` · `Multi-source and heterogeneous data` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.20318) · [💻 Code](https://github.com/Einsia/AI4AI-Bench) · [📦 Data](https://lab.einsia.ai/ai4ai/trajectories/) · [📊 Results JSON](../data/results/ai4ai-bench.json) · [📚 Citations: 35](https://www.semanticscholar.org/paper/3a779ef95d25521f2859c5710184e96f473a3352) |
| **Related Benchmarks** | [DeltaML-Bench](deltaml-bench.en.md) · [MLE-bench](mle-bench.en.md) · [Spider 2.0](spider-2.en.md) · [AI4Sci-Bench](ai4sci-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ai4ai-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ai4ai-bench-light.svg" />
  <img alt="AI4AI-Bench primary-track score comparison chart (Mean σ (0–1))" src="../assets/charts/ai4ai-bench-light.svg" width="100%" />
</picture>

<sub>Mean σ (0–1) · 5 recorded entries · 2 backbone models · Best recorded: 0.288 (Claude Code · medium / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ai4ai-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read all substantive text of the 19-page v1, Appendix A's ten task protocols, and Appendix B's complete RAGEN contract; also checked the official evaluation and replay documentation on the stated date.

[arXiv 2608.20318v1 · 2026-08-20](https://arxiv.org/pdf/2608.20318v1) · [Official repository documentation · 2026-09-30](https://github.com/Einsia/AI4AI-Bench#evaluation-and-replay)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

AI4AI-Bench separates exploration from formal replay so that only source-code patches carry over into a fresh run. Scores normalize the baseline to 0.1 and the target optimum to 1; best single-configuration scores and averages across reasoning levels are distinct summaries.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** During exploration, agents inspect training code, trial modifications, and observe proxy evaluation; formal replay applies only the source patch in a clean environment to retrain or reevaluate, excluding exploration-generated weights and caches (for example, changing an optimizer or learning algorithm and validating via clean replay).
- **Isolation boundary:** This decouples source-level algorithmic contributions from accumulated state within one run, while outcomes remain conditioned on the supplied data, evaluator, and compute.
- **Compared to prior benchmarks:** Relative to DeltaML-Bench's research-repository improvements, AI4AI enforces a stricter source-patch-only phase boundary, measuring reproducible gains in a fresh run rather than lucky exploration checkpoints without automatically certifying algorithmic novelty.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Compute and time budgets:** Exploration runs for four hours on a single B300 GPU; formal replay allows up to twelve hours.
- **Checkpoints and grid scale:** Eight training tasks score the best of up to three latest valid checkpoints. Proxy and final evaluation samples are not always disjoint; the main grid covers 29 configurations across ten tasks.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V1; normalized σ is unitless, not accuracy. Each task/configuration has one scored cell; no repeated-seed confidence interval is supplied.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Claude Opus 5 / Claude Code / medium | 10 tasks; 10 cells | Mean σ (0–1) | 0.288 | Best reported configuration | Table 3, p. 8 |
| Claude Opus 5 / Claude Code / all efforts | 10 tasks × 5 efforts; 50 cells | Mean σ (0–1) | 0.250 | Across-effort system average | §3.2, p. 6; Figure 2, p. 8 |
| GPT-5.6 Sol / Codex / max | 10 tasks; 10 cells | Mean σ (0–1) | 0.245 | Model and harness both differ | Table 3, p. 8 |
| Learning-side patch cohort | 122 of 263 changed submissions | Mean σ (0–1) | 0.226 | Five systems; Kimi K3 excluded | Table 4, p. 9 |
| Run-side-only patch cohort | 141 of 263 changed submissions | Mean σ (0–1) | 0.126 | Five systems; Kimi K3 excluded | Table 4, p. 9 |

Fact source: [Table 3, p. 8; §3.2, p. 6; Figure 2, p. 8; Table 4, p. 9](https://arxiv.org/pdf/2608.20318v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** Learning-side patches average 0.226 vs. 0.126 for run-side-only patches, yet this is a post-hoc observational classification of changed submissions (excluding Kimi K3) rather than causal evidence for editing strategy; model and harness differences are also confounded.
- **Scoring infrastructure:** The official release currently supports self-hosted scoring rather than an independent blind evaluation service.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, replay identical patches across multiple seeds against strictly held-out final samples, matching models and harnesses while separately restricting edits to run configuration versus learning algorithms so controlled intervention replaces observational correlation.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
