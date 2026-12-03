# StatFormBench: statistical formulation and variable roles before execution

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-02` · [Original source](https://arxiv.org/abs/2609.01982)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](statformbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/statformbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-09-02` |
| **Core Focus** | Tests the upstream formulation of a statistical problem: selecting its coarse and fine task category, identifying variables, and assigning their roles. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.01982) · [💻 Code](https://github.com/THU-CongLab/StatFormBench) · [📦 Data](https://huggingface.co/datasets/THU-CongLab/StatFormBench) · [📊 Results JSON](../data/results/statformbench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/d22cdb6b40b1785f7f59ad63e7d9284244c5f7a2) |
| **Related Benchmarks** | [MLE-bench](mle-bench.en.md) · [Spider](spider.en.md) · [BIRD](bird.en.md) · [MLAgentBench](mlagentbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/statformbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/statformbench-light.svg" />
  <img alt="StatFormBench primary-track score comparison chart (Fine ACC)" src="../assets/charts/statformbench-light.svg" width="100%" />
</picture>

<sub>Fine ACC (%) · 10 recorded entries · 2 backbone models · Best recorded: 72% (Direct / Base · zero-shot / Gemini 3.1 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/statformbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read the complete 20-page v2 (September 5 revision) and Appendices A–E covering data processing, all taxonomy entries and prompts, exact-match validation, source breakdowns, and all supplementary result figures.

[arXiv 2609.01982v2 · 2026-09-05](https://arxiv.org/pdf/2609.01982v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

StatFormBench evaluates pre-execution statistical problem categorization and variable/role specification. Variables match only under exact serialized equality without semantic normalization; JCV averages per-sample variable-set overlap, and VRI averages the fraction of reference variables both recovered and assigned the right role.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Given a statistical problem narrative and compact data summary, models output analysis category, relevant variables, and their roles before writing code (for example, choosing a group-comparison class and separating outcome from grouping variables). Labels derive from solved textbook and case-library items mapped into a shared taxonomy; runnable downstream code cannot rescue an incorrectly formulated target.
- **Compared to prior benchmarks:** Whereas StatABench evaluates statistical tools and reports and typical analysis benchmarks score final answers, StatFormBench isolates pre-execution problem and variable formulation as an explicit diagnostic coordinate, without replacing estimation, execution, or scientific interpretation.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Sample composition:** Full zero-shot evaluation covers 1,013 items—629 textbook problems and 384 case-library items.
- **Input format and unpinned parameters:** Case inputs consist of data summaries with simulated previews rather than complete raw datasets; sampling parameters, context/token caps, and repeat counts are not pinned in the paper.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V2; main metrics are percentages or mean ratios ×100. Definition rows report percentage-point changes. The audit denominator is 60 selected cases, not 1,013.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Gemini 3.1 Pro · zero-shot | 1,013 samples | Fine ACC / JCV / VRI (%) | 72.0 / 61.5 / 63.1 | Shared formulation prompt | Table 1, p. 6 |
| Claude Opus 4.6 · zero-shot | 1,013 samples | Fine ACC / JCV / VRI (%) | 69.5 / 63.2 / 66.2 | Shared formulation prompt | Table 1, p. 6 |
| Gemini 3.1 Pro · category definitions | 1,013 samples; change from zero-shot | Δ Fine ACC / JCV / VRI (points) | +3.8 / -0.7 / -0.9 | Added taxonomy definitions | Table 3, p. 8 |
| Claude Opus 4.6 · matching audit | 60 sampled from 387 difficult textbook cases | Outputs with ≥1 matching-induced error (%) | 11.7% (7/60) | Human review; nonrepresentative subset | Table 6, p. 18 |

Fact source: [Table 1, p. 6; Table 3, p. 8; Table 6, p. 18](https://arxiv.org/pdf/2609.01982v2)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** Top fine-category accuracy and top variable-overlap/role scores belong to different models, and supplying category definitions improves classification while slightly lowering JCV and VRI.
- **Audit scope and generalization:** Matching-induced errors were audited only on 60 targeted difficult textbook cases rather than a benchmark-wide sample; reliance on solved-source taxonomies, class imbalance, and translated items limits generalization to ambiguous real-world consultations.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, add human-confirmed synonym matching on identical items with frozen taxonomy definitions to compare serialized equality against semantic matching, then couple formulation to a shared statistical executor to verify whether better formulation improves downstream analytical outcomes.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
