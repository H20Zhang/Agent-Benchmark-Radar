# BRIGHT: when relevance itself requires reasoning

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2024-07` · [Original source](https://arxiv.org/abs/2407.12883)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](bright.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/bright.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · ↗ Transition · `2024-07†` |
| **Core Focus** | Benchmarks retrieval on real-world queries where identifying relevant documents itself requires substantial reasoning. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Documents and corpora` · `Multi-source and heterogeneous data` · `Retrieval quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2407.12883) · [📊 Results JSON](../data/results/bright.json) · [📚 Citations: 256](https://www.semanticscholar.org/paper/d79927715a88825737d2ff44f70b1d6698e0bae9) |
| **Related Benchmarks** | [Bright-Pro](bright-pro.en.md) · [BEIR](beir.en.md) · [BrowseComp-Plus](browsecomp-plus.en.md) · [EnterpriseRAG-Bench](enterpriserag-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bright-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bright-light.svg" />
  <img alt="BRIGHT primary-track score comparison chart (nDCG@10)" src="../assets/charts/bright-light.svg" width="100%" />
</picture>

<sub>nDCG@10 · 12 recorded entries · 6 backbone models · Best recorded: 69.4 (GRAIL) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/bright.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–6, Appendices A–I (construction/annotation guidelines, examples, prompts), and Tables 1–49; Table 2 visually verified, with PDF filling mirror truncation after Table 18.
- **Primary source:** [arXiv v4 (2025-03-26) — v4,2025-03-26, ICLR 2025; NOT initial-release result](https://arxiv.org/pdf/2407.12883v4)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to BEIR's heterogeneous zero-shot retrieval, BRIGHT makes relevance depend on solving the underlying problem rather than lexical or topical overlap.
- **Measurement shift:** It shifts retrieval evaluation toward reasoning-intensive relevance, while conversational search agents and independent downstream QA still need separate controls.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

BRIGHT establishes reasoning-dependent document relevance as its primary measurement object.

- **Measurement object & construction:** 1,384 queries span 12 tasks: seven StackExchange domains build positive evidence from answer citations plus human verification, while coding and math tasks define relevance via shared algorithms, syntax, or theorems.
- **Hard negatives & filtering:** Topically similar negatives remain unhelpful for solving the query, and selected math/coding tasks apply per-query candidate exclusions to suppress false negatives.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 2–4 requires keeping the v4 version, separate reranking block, and downstream coverage rubric distinct.

- **Evaluation protocol & encoders:** This note tracks v4 (1,384 queries, 12 tasks), scored by equal-weight dataset-macro `nDCG@10 × 100`. SFR is `SFR-Embedding-Mistral` (4,096-token cap) and Qwen is `gte-Qwen1.5-7B-instruct` (8,192-token cap).
- **Reranking block:** Reranking compares `MS-MARCO MiniLM-L12` (`k=100`) and `gpt-4-0125-preview` (`k=10`) on a separate block whose BM25 baseline is 14.3, not Table 2's 14.5.
- **Downstream QA scope:** Downstream QA covers only seven StackExchange domains with Claude 3.5 Sonnet acting as both generator and reference-coverage grader rather than binary accuracy.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Raw-query ranking

Macro nDCG@10 on a 0–100 scale across 12 datasets; v4 contains 1,384 queries and weights datasets equally.

| System | Score |
|---|---|
| BM25 | 14.5 |
| SFR | 18.3 |
| Qwen | 22.5 |

Source: Table 2 · [Paper](https://arxiv.org/pdf/2407.12883v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Separate reranking experiment block

Macro nDCG@10 on a 0–100 scale across 12 datasets; this separate experiment block uses a BM25 baseline of 14.3, which must not be mixed with Table 2’s 14.5.

| BM25 reranker | Candidate_k | Score |
|---|---|---|
| None | — | 14.3 |
| MiniLM-L12 | 100 | 8.3 |
| GPT-4 | 10 | 17.4 |

Source: Table 3/Table 41 · [Paper](https://arxiv.org/pdf/2407.12883v4)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Initial downstream evaluation

Mean reference-content coverage score on a 0–100 scale over seven StackExchange domains; Claude 3.5 Sonnet generates and judges, with domain query counts in the dataset table; this is not binary accuracy.

| Retrieval | Average |
|---|---|
| None | 77.7 |
| Qwen | 79.6 |
| Oracle | 81.8 |

Source: Table 4, Table 46 · [Paper](https://arxiv.org/pdf/2407.12883v4)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Initial downstream QA is present but bounded:** Evidence use is tested, yet same-model generation and reference-coverage scoring cannot establish independent factual accuracy or causal agent-policy gains.
- **Standard rerankers can hurt reasoning retrieval:** Within Table 3's block, MS-MARCO-trained `MiniLM-L12` drops BM25 from 14.3 to 8.3, whereas GPT-4 reranking over top 10 rises to 17.4.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Relevance judgments retain subjectivity, and GritLM continual-training checks test only one leakage regime without query–document mappings rather than universal contamination immunity.
- **Version & source discrepancies:** v1 uses 1,398 queries (SFR 18.0) vs. v4's 1,384 (SFR 18.3); v4 Table 2's best row is 22.5 while caption/text cite 24.3; Table 2 BM25 (14.5) and Table 3/41 rerank baseline (14.3) must stay separate; Table 46 places `predicted_answer` in both PROBLEM and STUDENT ANSWER; and Table 6 vs. Table 39 differ on some long-context averages (e.g., OpenAI 21.9 vs. 21.3).
- **Remaining gap & next control:** Independent answer grading and compute-matched iterative retrieval remain unmeasured; next, pin candidates, paper version, and compute while evaluating retrieval and answer accuracy separately with independent judges.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [beir](beir.en.md) · [bright-pro](bright-pro.en.md)
