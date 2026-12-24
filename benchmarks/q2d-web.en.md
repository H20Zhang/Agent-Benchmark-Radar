# Q2D-Web

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-08` · [Original source](https://arxiv.org/abs/2609.08887)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](q2d-web.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/q2d-web.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-09-08` |
| **Core Focus** | Tests document retrieval for agent-rewritten queries against a large production-derived corpus, with citation, production-ranking, and pooled relevance labels. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.08887) · [🏆 Leaderboard](https://huggingface.co/spaces/perplexity-ai/q2d-web-leaderboard) · [📊 Results JSON](../data/results/q2d-web.json) · [📚 Citations: 4](https://www.semanticscholar.org/paper/6ec7cd479421e66a8393ec0c20f64a748dbc7bfe) |
| **Related Benchmarks** | [OntologyBench](ontologybench.en.md) · [BRIGHT](bright.en.md) · [BEIR](beir.en.md) · [KILT](kilt.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/q2d-web-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/q2d-web-light.svg" />
  <img alt="Q2D-Web primary-track score comparison chart (Full Recall@1000)" src="../assets/charts/q2d-web-light.svg" width="100%" />
</picture>

<sub>Full Recall@1000 (%) · 31 recorded entries · Best recorded: 74.83% (pplx-embed-v2-late-9B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/q2d-web.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–6, query/corpus/label construction, subsampling, all results and error taxonomy; appendices inspected: Appendix A pooling and sampling retriever configurations. Not performed: Private corpus, queries and judgments were not accessible; no leaderboard execution or rerun

[arXiv v1, 2026-09-08](https://arxiv.org/pdf/2609.08887v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to BrowseComp-Plus’s smaller research-question set and BEIR’s heterogeneous collections, Q2D-Web scales both corpus and production agent-reformulated queries with deeper positive pools—targeting first-stage candidate recall rather than end-to-end answers, and using a query-conditioned corpus unlike corpus-first ClimbMix.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

Q2D-Web draws 69,721 agent-reformulated queries from nine months of production traffic to evaluate first-stage retrieval across ~190M documents.

- **Measurement object & query sampling:** Queries stem from ~23,000 user searches (12,365 primary, 57,356 support), month-stratified to keep domain/language distributions across 10 major languages after stripping PII, duplicates, sub-3-char queries, and operators such as `site`.
- **Corpus union & qrel tiers:** Unioning top-5,000 production results per query and deduplicating 5-gram Jaccard ≥ 0.975 clusters (keeping longest representatives) yields ~190M documents. Three qrel tiers cover agent citations, top-50 production hybrid/reranked hits (mean 43.1), and their union with LLM judgments over a separate candidate pool (averaging 99.6 positives/query).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Evaluation caps document inputs at 512 tokens behind a private-data leaderboard and offers a 31.7% subcorpus for efficient ranking.

- **Evaluation protocol & truncation:** Nine pre-2025 retrievers build an RRF pool whose top-500 unlabeled docs are strictly judged by DeepSeek-V4-Flash for all query constraints (no independent human calibration reported). Thirteen evaluated models cover BM25, 10 dense, and 2 late-interaction rankers (neural models are temporally held out, whereas BM25 spans both); dense models use official default prompts and encode only the first 512 document tokens (32 query tokens for late interaction)—not full-document retrieval.
- **Metrics & private subcorpus:** Primary Recall@1000 sits alongside Recall@100 and nDCG@10. Subsampling keeps all labeled positives plus 1,000 old-model RRF distractors per query (~60M docs / 31.7%); data remain private behind an open-weight-model leaderboard.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Different leaders for deep recall and shallow ranking

69,721 queries and roughly 190 million documents with Combined binary qrels. All metrics×100 and aggregated by query. Neural document inputs cap at 512 tokens with checkpoint instructions; these are not generated-answer scores.

| Retriever | Recall@1000 | Recall@100 | nDCG@10 |
|---|---|---|---|
| pplx-embed-v1-4b | 69.11 | 29.82 | 45.84 |
| Nemotron-3-Embed-8B | 68.58 | 30.03 | 47.44 |
| BM25-tantivy | 44.77 | 18.16 | 30.3 |

Source: Table 3, full corpus Combined columns · [Paper](https://arxiv.org/pdf/2609.08887v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Subsampling preserves order while inflating recall

Same 69,721 queries and Combined qrels, metrics×100. Old-model RRF supplies one thousand distractors per query while retaining all known positives. Kendall τb=1 applies to this thirteen-model panel, not guaranteed future models.

| Retriever | Full Recall@1000 | 31.7 percent subcorpus Recall@1000 |
|---|---|---|
| pplx-embed-v1-4b | 69.11 | 74.07 |
| Nemotron-3-Embed-8B | 68.58 | 72.79 |
| Qwen3-Embedding-8B | 64.53 | 69.61 |

Source: Table 3, Combined Recall@1000 full/sub columns; Section 4.2 · [Paper](https://arxiv.org/pdf/2609.08887v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Deep-recall and shallow-ranking leaders diverge, subsampling inflates absolute scores, and BM25’s unique hits point to fusion tests rather than proven gains.

- **Metric & subcorpus shifts:** Under Combined labels, pplx-4B leads Recall@1000 (69.11 vs. Nemotron8B’s 68.58), while Nemotron leads Recall@100 and nDCG@10 and Citation deep-recall leadership differs. The 31.7% subcorpus preserves this panel’s ranking yet inflates Recall@1000 by ~5.1 points without guaranteeing future-model rank invariance.
- **Lexical complementarity:** BM25 posts the lowest aggregate recall yet contributes the most unique positives, motivating controlled fusion experiments rather than proving fusion gains directly.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Single-vendor query/corpus coupling, private audit barriers, and internal compute/pooling caveats limit generalization.

- **Limitations & confounders:** One vendor’s agent queries and production search define the corpus (not independent web sampling), and private data limit external auditing. Ranking and strict LLM labels carry distinct biases (the same judge reclassifies 15.8% of 4,000 shared hard negatives as relevant), 512-token truncation mixes deep-evidence omission with model skill, comparative CIs are absent, and support queries are clustered within user requests.
- **Compute & pooling caveats:** Section 4.2 claims ~8 hours on an 8-H200 node yet cites ~1,500 H200 GPU-hours for the 4B model (~187.5h on 8 GPUs)—the 8-hour claim fits only ~70-GPU-hour small models. Calling Citation high-precision assumes citations reflect relevant use without verification, BM25 breaks pooling/evaluation separation, and exact 9-month dates, production identities, and full ANN parameters are undisclosed.
- **Remaining gap & next control:** Cluster inference by user search, human-audit label tiers, hold out independent retrieval pools, and benchmark full documents plus cost-matched fusion.
<!-- EVIDENCE:limitations:END -->
