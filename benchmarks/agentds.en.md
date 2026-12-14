# AgentDS: AI-allowed teams versus later autonomous baselines

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-10-18` · [Original source](https://arxiv.org/abs/2603.19005)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](agentds.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/agentds.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · ↗ Transition · `2025-10-18†` |
| **Core Focus** | Benchmarks AI-only and human-AI collaborative performance on domain-specific predictive data-science challenges across six industries. |
| **Evaluation Facets** | `Data understanding and exploration` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2603.19005) · [📦 Data](https://huggingface.co/datasets/lainmn/AgentDS) · [🌐 Project](https://agentds.org/) · [📊 Results JSON](../data/results/agentds.json) · [📚 Citations: 11](https://www.semanticscholar.org/paper/c8677d78a6989da7c8fc3166083c979ece5d4cda) |
| **Related Benchmarks** | [AI4Sci-Bench](ai4sci-bench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [KramaBench](kramabench.en.md) · [DataClawBench](dataclawbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agentds-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agentds-light.svg" />
  <img alt="AgentDS primary-track score comparison chart (Overall quantile (0–1))" src="../assets/charts/agentds-light.svg" width="100%" />
</picture>

<sub>Overall quantile (0–1) · 4 recorded entries · 2 backbone models · Best recorded: 0.51 (MorphMind / Claude Opus 4.7) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/agentds.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read the complete 21-page v3, including the disclosure and Appendices A.1–A.3 and B covering full prompts, data previews, manual repair policy, inference settings, and agent deployment; the June revision follows the October 2025 competition.

[arXiv 2603.19005v3 · 2026-06-03](https://arxiv.org/pdf/2603.19005v3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

AgentDS places AI-allowed competition teams alongside later autonomous AI baselines across 17 synthetic multimodal challenges without a controlled human-only arm. Overall scores are participant-relative quantiles averaged within each domain and then equally across six domains, rather than absolute success rates.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Seventeen synthetic challenges span six domains across tables, text, and images, with difficulty calibrated against generic pipelines. Teams may use AI, choose tools, and iterate over multiple submissions, while autonomous agents and direct-prompt baselines are evaluated afterward under far shorter deadlines.
- **Relative quantile scoring:** Because outcomes are converted into participant-relative quantiles, changing the comparison cohort can shift the relative score of an unchanged solution.
- **Compared to prior benchmarks:** Compared with MLE-bench's autonomous agents and historical medal lines, AgentDS embeds AI-allowed competition teams in the same outcome distribution. It offers a descriptive view of collaborative practice, but lacks budget- and population-matched human-only controls required for causal collaboration claims.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Competition teams:** Teams had ten days and up to 100 submissions per challenge.
- **Agent and direct-prompt protocol:** Agentic harnesses share Claude Opus 4.7 with a ten-minute budget and score their best submitted result; direct prompting makes a single call followed by code execution (default one-hour timeout) with limited manual repair.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V3; all 17 challenges, six equally weighted domain scores. Quantiles use each challenge’s successful-submitter pool; non-submissions score zero. Human and AI conditions are deliberately shown separately.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Claude Opus 4.7 + MorphMind | 17 challenges / 6 domains | Overall quantile (0–1) | 0.510 | 10 min; best submitted result | §2.6.2/Figure 2, p. 6 |
| Claude Opus 4.7 + Claude Code | 17 challenges / 6 domains | Overall quantile (0–1) | 0.458 | 10 min; CLI 2.1.30; best submitted result | §2.6.2, p. 6; Appendix B, p. 21 |
| GPT-5.5 · direct prompting | 17 challenges / 6 domains | Overall quantile (0–1) | 0.415 | One call; limited manual code repair | §2.6.2, p. 6; Appendix A.2, p. 20 |
| Best human–AI team | 17 challenges / 6 domains; 29-team competition | Overall quantile (0–1) | 0.860 | 10 days; up to 100 submissions/challenge | Figure 5, p. 9; §2.5, p. 5 |

Fact source: [§2.6.2/Figure 2, p. 6; §2.6.2, p. 6; Appendix B, p. 21; §2.6.2, p. 6; Appendix A.2, p. 20; Figure 5, p. 9; §2.5, p. 5](https://arxiv.org/pdf/2603.19005v3)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** Time, retries, compute, and participant selection are all unmatched, so observed gaps cannot establish a causal collaboration gain or replacement claim.
- **Weighting and disclosure:** Domains rather than individual challenges are weighted equally, synthetic difficulty is deliberately tuned against generic pipelines, and the authors disclose affiliations with MorphMind's developer.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, randomize similarly experienced teams into no-AI, standardized-AI, and unrestricted-tool arms with matched time, submission caps, and compute while giving autonomous agents the same resources, and normalize against fixed external references to prevent cohort-composition score drift.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
