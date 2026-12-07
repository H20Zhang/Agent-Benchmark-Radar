# MLE-bench: competition submissions and historical medal thresholds

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2024-10-09 · paper v1` · [Original source](https://arxiv.org/abs/2410.07095v1)<br>
> **o1-preview + AIDE — Competitions with at least bronze: 16.9%**<br>
> <sub>Best main-experiment setup in the initial 75-competition benchmark; not per-question accuracy or a later extended-budget board. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mle-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mle-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🏛️ Foundation · `2024-10-09` |
| **Core Focus** | Evaluates from-scratch ML engineering on reconstructed Kaggle competitions with local grading and human-relative medal thresholds. |
| **Evaluation Facets** | `End-to-end analytics` · `ML engineering` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2410.07095) · [💻 Code](https://github.com/openai/mle-bench) · [📊 Results JSON](../data/results/mle-bench.json) · [📚 Citations: 678](https://www.semanticscholar.org/paper/7c44b7fdcec2e517799f6c54f6ba42bf1a89d2e6) |
| **Related Benchmarks** | [AI4AI-Bench](ai4ai-bench.en.md) · [DeltaML-Bench](deltaml-bench.en.md) · [Spider 2.0](spider-2.en.md) · [DABstep](dabstep.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mle-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mle-bench-light.svg" />
  <img alt="MLE-bench primary-track score comparison chart (Any Medal)" src="../assets/charts/mle-bench-light.svg" width="100%" />
</picture>

<sub>Any Medal (%) · 39 recorded entries · 19 backbone models · Best recorded: 78.2% (HMA (Claude Opus 5 ↔ GPT-5.6-sol) / Claude Opus 5 + GPT-5.6-sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mle-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read the entire substantive 27-page v1 and Appendices A.1–A.8, including the full competition/split inventory, scaffold configuration, and obfuscated-task example.

[arXiv 2410.07095v1 · 2024-10-09](https://arxiv.org/pdf/2410.07095v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

MLE-bench grades final prediction files against historical private-leaderboard medal thresholds. Its submission validator returns format validity only rather than test scores; AIDE searches candidate programs and uses GPT-4o for feedback even when paired with a different generation model.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Repackages 75 Kaggle competitions in which agents read task descriptions and training data, iterate locally, and emit submission files aligned to test rows for hidden scoring against historical medal lines. AIDE searches and debugs a tree of candidate programs, whereas OpenHands runs an interactive software workflow.
- **Feedback and contamination boundary:** Because the validator checks format without revealing hidden scores, agents cannot repeatedly probe test performance, though prior exposure to public competitions and solutions can still influence outcomes.
- **Compared to prior benchmarks:** Compared with MLAgentBench's improvement over supplied baselines, MLE-bench targets full competition delivery and historical medal tiers, whereas MLE-Dojo adds explicit iterative score feedback. Final delivery without hidden-score feedback differs fundamentally from score-visible optimization.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Time and hardware budget:** Each run receives 24 hours, one 24 GB A10 GPU, 36 vCPUs, and 440 GB host RAM; OpenHands uses a 100 GiB subcontainer allowance.
- **Configuration mismatch:** Main text specifies 500 AIDE nodes while the appendix configuration lists 2,000 steps; this discrepancy remains unresolved.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V1; 75 competitions. Any Medal is the proportion of runs earning at least bronze, averaged over seeds; values are mean ± SEM.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| o1-preview + AIDE | 75 competitions × 16 seeds | Any Medal (%) | 16.9 ± 1.1% | 24 h; GPT-4o feedback | Table 2, p. 6 |
| GPT-4o + AIDE | 75 competitions × 36 seeds | Any Medal (%) | 8.7 ± 0.5% | 2024-08-06; 24 h | Table 2, p. 6 |
| GPT-4o + OpenHands | 75 competitions × 3 seeds | Any Medal (%) | 4.4 ± 1.4% | 2024-08-06; 24 h; 100 GiB | Table 2, p. 6; A.6.2, p. 18 |
| GPT-4o + AIDE · pass@6 | 75 competitions; estimated from 36 seeds | Any-success coverage (%) | 17.0% | 6 independent attempts × 24 h | §3.2, p. 6; Figure 3, p. 7 |

Fact source: [Table 2, p. 6; Table 2, p. 6; A.6.2, p. 18; §3.2, p. 6; Figure 3, p. 7](https://arxiv.org/pdf/2410.07095v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** Medal rates include failed runs, and SEM captures seed-to-seed variance. Pass@6 measures any-success coverage rather than a demonstrated candidate-selection policy.
- **Historical and scaffold caveats:** Reconstructed holdouts and newer methods complicate historical human comparisons, while differing scaffolds and memory caps prevent single-component causal attribution.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, compare tree search against linear revision under matched models, hardware, and budgets, evaluate candidate-selection policies without hidden scores, and retest on fresh or obfuscated competitions; higher pass@6 coverage does not establish how to select among six outputs at deployment.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
