# OntologyBench

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-08` · [Original source](https://arxiv.org/abs/2609.08174)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ontologybench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ontologybench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-09-08` |
| **Core Focus** | Tests whether dense retrieval satisfies ontology-defined concepts, relations and conjunctive phenotype constraints rather than semantic similarity alone. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.08174) · [💻 Code](https://github.com/cindyzhangxy/OntologyBench) · [📦 Data](https://huggingface.co/datasets/cxyzhang/OntologyBench) · [📊 Results JSON](../data/results/ontologybench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/1a2f185b8dc6fc634d02effac33863fe191753b8) |
| **Related Benchmarks** | [Q2D-Web](q2d-web.en.md) · [BRIGHT](bright.en.md) · [BEIR](beir.en.md) · [KILT](kilt.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ontologybench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ontologybench-light.svg" />
  <img alt="OntologyBench primary-track score comparison chart (Phenotype-definition nDCG@10)" src="../assets/charts/ontologybench-light.svg" width="100%" />
</picture>

<sub>Phenotype-definition nDCG@10 · 7 recorded entries · 3 backbone models · Best recorded: 0.864 nDCG@10 (Grounding-only fine-tuning) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ontologybench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–8, split-integrity audit, metrics, training, ontology reference, reranking, discussion and limitations; appendices inspected: A–H, all examples/statistics/training/metric formulas/scoring prompt/full result grids/error rules. Not performed: No code/data rerun; exact ontology snapshot versions and failure-subset denominator not fully specified

[arXiv v1, 2026-09-08](https://arxiv.org/pdf/2609.08174v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to BEIR/NFCorpus topical document relevance, OntologyBench defines directional relations and multi-phenotype intersections via biomedical ontologies—shifting from topical similarity to structural compatibility, though shared vocabularies and cross-task relations make it transductive and ontology references operate under a richer information regime.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

OntologyBench constructs eight biomedical retrieval tasks from disease, phenotype, and gene ontologies, centering on joint multi-phenotype compatibility.

- **Measurement object & scale:** Using 6,611 MONDO diseases, 8,253 HPO phenotypes, and 2,345 HGNC/NCBI genes, eight tasks span three alias-to-definition lookups, four directional disease/phenotype/gene relations, and phenotype-triplet-to-disease retrieval; 471,854 train and 125,744 eval relevance pairs are not independent query counts.
- **Compositional targets & transductive splits:** Triplets come from one disease and target all jointly compatible diseases (5,642 train queries averaging 4.39 positives; 2,537 eval queries averaging 2.26). Directed pairs do not overlap within tasks, yet inverse relations appear across training tasks and 146 test triplets recur with other training diseases—making this transductive relational/compositional transfer over a shared vocabulary.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Evaluation ranks full unpruned corpora under two-epoch single-seed fine-tuning and retains zero-credit misses during top-50 reranking.

- **Evaluation protocol & training:** Each task ranks its full candidate space without ontology pruning, macro-averaging binary nDCG/MRR/Hit across queries. Grounding-only and all-task regimes run two epochs on one H100 MIG at seed 42 (not multi-seed means) with BioLORD cached multiple-negative loss, Qwen0.6B InfoNCE, and ModernColBERT MaxSim (bi-encoders cap at 256 tokens; ColBERT 48 query / 300 doc).
- **Reranking & reference regime:** Tier 3 reranking fixes unified-supervision Qwen’s top 50 (2,083/2,537 contain a positive; 454 remain zero-credit). LLMs score each triplet–disease description pair 0–100 without external medical knowledge, whereas Phenomizer-style references directly query ontology structure unavailable in full to text models.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Supervision tradeoffs within one architecture

Definition retrieval has 4,581 test queries and triplet retrieval 2,537. Metrics are zero-to-one query macro-averages over each full task corpus. Fine-tuning uses two epochs/one seed. The 0.234 cell follows the appendix; prose 0.170 remains unresolved.

| Qwen3-Embed-0.6B setting | Phenotype-definition nDCG@10 | Triplet-disease nDCG@10 | Triplet Hit@10 |
|---|---|---|---|
| Pretrained | 0.605 | 0.109 | 0.234 |
| Grounding-only fine-tuning | 0.864 | 0.158 | 0.321 |
| All-tier fine-tuning | 0.572 | 0.313 | 0.572 |

Source: Table 2; Appendix Table 12 · [Paper](https://arxiv.org/pdf/2609.08174v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## End-to-end reranking of fixed top-fifty candidates

All 2,537 queries, including 454 zero-credit cases with no positive in the top fifty; metrics zero-to-one. Scorers reorder candidates without adding diseases; paired confidence intervals are unavailable.

| Method | MRR@10 | Hit@10 | nDCG@10 |
|---|---|---|---|
| Qwen0.6B all-tier retriever | 0.297 | 0.572 | 0.313 |
| ModernColBERT | 0.168 | 0.384 | 0.18 |
| Qwen3.6-27B scorer | 0.306 | 0.571 | 0.315 |
| GPT-5.4-mini scorer | 0.301 | 0.574 | 0.312 |

Source: Table 4 · [Paper](https://arxiv.org/pdf/2609.08174v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

All-task supervision introduces clear task trade-offs, top-50 reranking yields tiny unverified deltas, and ontology references operate with richer information.

- **Supervision trade-off & reranking:** All-task supervision lifts Qwen0.6B triplet nDCG from 0.109 to 0.313 while dropping phenotype-definition nDCG from 0.605 to 0.572; fixed-candidate reranking peaks at nDCG 0.315 / Hit 0.574 (near the retriever’s 0.313/0.572) without paired CIs to establish a winner.
- **Structure-reference bound:** The ontology reference’s 0.739 underscores explicit structure’s value without proving embeddings inherently cannot represent composition.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Incomplete text descriptions, unmatched training volumes, and prose-table conflicts bound compositional and clinical claims.

- **Limitations & confounders:** Disease descriptions may omit structural cues used to define relevance; varying candidate spaces, ambiguity, and positive counts prevent isolated complexity tests, and equal epochs do not match training volume or updates. Failure classes follow operational priority rules rather than causal cognitive diagnoses, and lacking disease course, prevalence, demographics, or patient records precludes clinical validation.
- **Internal discrepancies:** Section 5.5 cites pretrained Qwen Tier 3 Hit@10 as 0.170 vs. Appendix Table 12’s 0.234 (used here). The “~5 compatible diseases” stat reflects ontology-wide triplets rather than eval AvgPos 2.26 or train 4.39; four failure percentages omit exact failure denominators and model attribution, and within-task disjointness still retains inverse relations and 5.8% repeated triplets.
- **Remaining gap & next control:** Match supervision volume, hold out inverse relations and full triplet combinations across tasks, run multiple seeds under equal candidate information, and human-audit joint constraint satisfaction.
<!-- EVIDENCE:limitations:END -->
