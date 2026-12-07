# BEIR: retrieval quality, cost and judgment bias across domains

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2021-04` · [Original source](https://arxiv.org/abs/2104.08663)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](beir.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/beir.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🏛️ Foundation · `2021-04†` |
| **Core Focus** | A heterogeneous benchmark for zero-shot information retrieval generalization across diverse domains and retrieval tasks. |
| **Evaluation Facets** | `Relevance and recall` · `Reliability and robustness` · `Documents and corpora` · `Multi-source and heterogeneous data` · `Retrieval quality` · `Robustness and safety` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2104.08663) · [💻 Code](https://github.com/beir-cellar/beir) · [📊 Results JSON](../data/results/beir.json) · [📚 Citations: 2,406](https://www.semanticscholar.org/paper/807600ef43073cd9c59d4208ee710e90cf14efa8) |
| **Related Benchmarks** | [BRIGHT](bright.en.md) · [Bright-Pro](bright-pro.en.md) · [HotpotQA](hotpotqa.en.md) · [EnterpriseRAG-Bench](enterpriserag-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/beir-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/beir-light.svg" />
  <img alt="BEIR primary-track score comparison chart (nDCG@10)" src="../assets/charts/beir-light.svg" width="100%" />
</picture>

<sub>nDCG@10 · 16 recorded entries · 1 backbone model · Best recorded: 0.6265 (NV-Embed-v2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/beir.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated primary-paper version, method, setup, key results and limitations; no independent experiment reproduction.

- **Checked scope:** v4 main Sections 1–7 plus appendix dataset, model, corpus inventories, and experimental settings; key Tables 3, 9, 10 and Figures 3–4 checked in the PDF.
- **Primary source:** [arXiv:2104.08663v4](https://arxiv.org/pdf/2104.08663v4)
- **Scope note:** The tables reorganize selected sourced facts. The title-level historical reference may use a different version, split, or model; do not pool scores across those settings.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement, method and comparison

BEIR targets zero-shot out-of-domain retrieval ranking while making resource costs and relevance-judgment bias explicit.

- **Measurement object & construction:** Corpora, queries, and relevance labels are normalized into a unified retrieval interface across 18 English evaluation datasets, keeping MS MARCO as the in-domain reference.
- **Metrics & regimes:** nDCG@10 accommodates both binary and graded relevance, while first-stage retrieval, reranking, and domain adaptation retain distinct resource regimes.

[Primary source](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and denominators

Reproducing or interpreting BEIR scores requires holding the evaluation protocol, truncation rules, and hardware context alongside accuracy.

- **Evaluation protocol & scoring:** The primary metric is nDCG@10 (0–1), computed via `pytrec_eval` with no LLM judge. MS MARCO serves as the in-domain reference; out-of-domain tasks use each dataset's relevance judgments.
- **Representative baselines:** BM25 uses Anserini `k=0.9`, `b=0.4`; TAS-B is MS-MARCO-trained DistilBERT; BM25+CE reranks the top 100 hits with MiniLM-L6.
- **Truncation & controls:** Most neural inputs truncate at 512 wordpieces, while ColBERT uses a separate length-300 setting; hardware, corpus, and truncation belong with the scores.

[Setup source](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## In-domain advantage does not guarantee transfer

Selected datasets from Table 2, nDCG@10 on 0–1; compare within rows rather than treating absolute scores across datasets as a common difficulty scale. Query counts for the three splits are 6,980, 500 and 49 respectively; nDCG@10 is averaged over queries.

| Dataset / split | BM25 nDCG@10 | TAS-B nDCG@10 | BM25+CE nDCG@10 |
|---|---|---|---|
| MS MARCO dev | 0.228 | 0.408 | 0.413 |
| BioASQ test | 0.465 | 0.383 | 0.523 |
| Touché-2020 test | 0.367 | 0.162 | 0.271 |

- **Takeaway:** TAS-B beats BM25 on in-domain MS MARCO but reverses on these two out-of-domain examples; transfer must be tested empirically rather than assuming dense retrieval always loses.

Fact source: Table 2, Section 5 · [Source](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## The paper did measure latency and index size

One million DBpedia documents, Xeon 8168 / 8 CPU cores and V100 GPU; dense retrieval uses exact search and a dash means unreported.

| System | CPU latency (ms) | GPU latency (ms) | Index (GB) |
|---|---|---|---|
| BM25 | 20 | — | 0.4 |
| TAS-B | 125 | 14 | 3 |
| BM25+CE | 6100 | 450 | 0.4 |

- **Takeaway:** Latency and index size are not wholly unmeasured gaps, though they require revalidation under modern hardware, indexing libraries, and production workloads.

Fact source: Table 3, Section 5.1 · [Source](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Additional judgments change the interpretation

TREC-COVID with 980 added human query-document judgments; judgment sets change on the same dataset, still using nDCG@10.

| System | Original-judgment nDCG@10 | Expanded-judgment nDCG@10 |
|---|---|---|
| BM25 | 0.656 | 0.668 |
| ANCE | 0.654 | 0.735 |

- **Takeaway:** ANCE moves from slightly below BM25 to clearly above it, exposing sensitivity to lexical annotation-pool bias; even expanded judgments remain non-exhaustive over unjudged documents.

Fact source: Table 4, Section 6 · [Source](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations, remaining gaps and next experiment

- **Limitations & confounders:** These are single-turn retrieval-ranking results and do not directly establish multi-step search performance or final RAG answer quality.
- **Source discrepancy:** The prose states docT5query beats BM25 on 11/18 datasets while Figure 3 shows 12/18; no reconciliation is invented.
- **Compared to prior benchmarks & next control:** Relative to single-dataset optimization, BEIR foregrounds domain transfer, resources, and judgment bias. Next, fix corpus, truncation, hardware, and judgment sets for cost-matched comparisons with expanded relevance assessment.

[Primary evidence](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

Use the method, comparisons and limitations together to decide whether this benchmark fits a claim. These tables are not a cross-protocol leaderboard; structural checks do not certify factual correctness or reproduction.

Related measurements and controls: [BRIGHT](bright.en.md) · [RAGBench](ragbench.en.md) · [KILT](kilt.en.md)

<!-- RESEARCH-DECISION:END -->
