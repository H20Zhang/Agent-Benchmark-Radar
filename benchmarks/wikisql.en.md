# WikiSQL: single-table SQL generation on held-out tables

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2017-08-31 · paper v1` · [Original source](https://arxiv.org/abs/1709.00103v1)<br>
> **Seq2SQL — Execution accuracy: 60.3%**; **Seq2SQL — Logical-form accuracy: 49.2%**<br>
> <sub>Initial-version Seq2SQL execution and logical-form accuracy, with 87,726 examples in v1. The later v7 values 59.4% / 48.3% and 80,654 examples are separate revision evidence. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](wikisql.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/wikisql.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🧩 Precursor · `2017-08†` |
| **Core Focus** | A large early benchmark for translating natural-language questions into executable SQL over individual Wikipedia tables. |
| **Evaluation Facets** | `Text-to-SQL` · `Databases and tables` · `Answer quality` · `Execution success` · `Deterministic metric` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/1709.00103) · [📊 Results JSON](../data/results/wikisql.json) · [📚 Citations: 1,617](https://www.semanticscholar.org/paper/cbd569036fc72ae7ff747350b91816440282596b) |
| **Related Benchmarks** | [DS-1000](ds-1000.en.md) · [Spider](spider.en.md) · [DA-Code](da-code.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/wikisql-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/wikisql-light.svg" />
  <img alt="WikiSQL primary-track score comparison chart (Test execution accuracy)" src="../assets/charts/wikisql-light.svg" width="100%" />
</picture>

<sub>Test execution accuracy (%) · 10 recorded entries · Best recorded: 93% (SeaD + Execution-Guided Decoding) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/wikisql.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

Read all substantive main text and Appendices A–C of both v1 and v7, including collection, baseline details and predictions.

[arXiv 1709.00103v7 · 2017-11-09](https://arxiv.org/pdf/1709.00103v7) · [arXiv 1709.00103v1 · 2017-08-31](https://arxiv.org/pdf/1709.00103v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What the method measures

WikiSQL holds out tables at test time while restricting every query to a single table; Seq2SQL separates aggregation and selection before training WHERE generation with execution rewards—a training mechanism rather than inference-time repair.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Questions originate from SQL templates over Wikipedia HTML tables, followed by crowd paraphrasing and verification. Outputs are restricted to a selected column, optional aggregation, and WHERE conditions without joins (e.g., given an athlete table and a request for one country’s mean age, selecting age, applying AVG, and filtering by country).
- **Structured decoding & reward:** Seq2SQL restricts pointer outputs, predicts aggregation and selection separately, and learns conditions with execution reward; because condition order need not change meaning, reward-based learning avoids overfitting to a single reference order.
- **Compared to prior benchmarks:** Compared with generic sequence-to-sequence semantic parsing, WikiSQL combines larger table-disjoint evaluation with executable supervision, whereas Spider later extends the coordinate to multi-table and nested SQL. The contribution concerns training objectives and structured decoding, not an interactive database agent.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The v7 release contains 80,654 examples across 24,241 tables under a table-disjoint split.

- **Evaluation protocol & controls:** Training runs for at most 300 epochs with early stopping selected by development execution accuracy.
- **Input & scoring boundary:** Inference uses only the question and schema, while table contents are used for training rewards and evaluation.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V7 Table 2; table-disjoint test split; EX = execution accuracy, LF = logical-form accuracy, both percentages of test examples. Same training/evaluation family.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Aug Ptr Network | WikiSQL v7 test | EX / LF (%) | 53.3% / 43.3% | Restricted pointer outputs | Table 2, p. 7 |
| Seq2SQL (no RL) | WikiSQL v7 test | EX / LF (%) | 57.1% / 47.4% | Structured decoder; teacher forcing | Table 2, p. 7 |
| Seq2SQL | WikiSQL v7 test | EX / LF (%) | 59.4% / 48.3% | WHERE policy gradient after pretraining | Table 2, p. 7 |

Fact source: [Table 2, p. 7](https://arxiv.org/pdf/1709.00103v7)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

The no-RL ablation supports a 2.3-point EX gain within v7, whereas broader comparisons and revision differences require careful separation.

- **Limitations & confounders:** The full baseline gap bundles multiple architectural changes; LF can reject semantically equivalent SQL, while EX can accept accidental result agreement.
- **Version separation:** The header reports true v1 values (EX 60.3%, LF 49.2%) with 87,726 examples and a 100-epoch cap, whereas the body reports v7’s 80,654 examples and 300-epoch cap; keep them separate.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap & next control:** Next, hold the pointer architecture and split fixed while changing only WHERE supervision, and perturb table contents to expose accidental result equality. Add join tasks separately to test transfer rather than extrapolating cross-database capability from single-table scores.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
