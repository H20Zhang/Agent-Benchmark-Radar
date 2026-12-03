# ScholarQuest: paper-set retrieval conditioned on research intent

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-05-19` · [Original source](https://arxiv.org/abs/2606.20235)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](scholarquest.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/scholarquest.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-05-19†` |
| **Core Focus** | Benchmarks iterative academic paper search as intent-conditioned set retrieval over a shared arXiv-scale backend and citation graph. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Documents and corpora` · `Answer quality` · `Retrieval quality` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.20235) · [💻 Code](https://github.com/pty12345/ScholarQuest) · [📊 Results JSON](../data/results/scholarquest.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d28ae019fc3e3d737353e14f322c658719d3789c) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [Agent Retrieval Bench](agent-retrieval-bench.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [Bright-Pro](bright-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/scholarquest-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/scholarquest-light.svg" />
  <img alt="ScholarQuest primary-track score comparison chart (Overall R@100 (0–1))" src="../assets/charts/scholarquest-light.svg" width="100%" />
</picture>

<sub>Overall R@100 (0–1) · 5 recorded entries · Best recorded: 0.314 (PaperScout) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/scholarquest.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

Read Sections 1–6 and Appendices A–E, including construction settings, the human confusion matrix, complete tool-call cases and gold lists, four intent examples and all prompts; visually checked Table 2, Figure 4 and appendix cases.

[arXiv 2606.20235v1 · 2026-06-18](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

ScholarQuest constructs 1,111 paper-set retrieval queries across ACM computer-science topics and controlled intents to evaluate coverage and scope adherence.

- **Measurement object & construction:** Qwen3-Max maps 1,682 ACM topics to arXiv categories (retaining 1,638 CS seeds), generates four intent variants per seed, and filters to 1,111 queries. Gold sets combine ten rewrites across multiple sources with up to two hops of reference/citation expansion, deduplicated by arXiv ID and judged by multiple unnamed LLMs using titles, abstracts, and metadata.
- **Exclusion behavior & annotation boundary:** An illustrative query asks for remote-replication papers while excluding local replication; treating the excluded concept as a positive keyword pulls search into the wrong neighborhood. Gold relevance does not represent full-text verification of every claim.
- **Compared to prior benchmarks:** Compared to PaSa’s RealScholar/AutoScholar and SPARBench, ScholarQuest adds taxonomy-driven topics, controlled intents, and a shared agent backend; unlike MAPLE’s many queries per paper, it retrieves many papers per query to measure set coverage and scope preservation rather than full-text fact checking or survey quality.

[Source](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

The evaluation standardizes the retrieval backend and computes query-level recall, though internal policies and total compute budgets remain unmatched.

- **Evaluation protocol & backend:** ScholarBase indexes abstract-bearing S2/arXiv records with BGE-M3 dense retrieval, BM25/RRF hybrid search, metadata lookup, and citation expansion. PaSa, SPAR, and PaperScout keep their released code/checkpoints on this shared backend without fully specifying backbones, call/token/time caps, or repeats; external search systems return up to 300 papers per query without sharing an internal ranker.
- **Metrics & human audit:** Recall@100 measures gold recovery in the top 100 and Recall@All over all returned papers, both averaged per query rather than pooled across one global denominator. Human auditing samples 150 pairs per automatic-label tier (450 total), taking majority votes from three PhD experts.

[Source](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected overall recall and scope-control results

All 1,111 queries, with unequal gold-set sizes and reported answer-size bins spanning 5–200 papers. Overall columns summarize query-level recall; scope control uses its subset. Agent and one-shot budgets differ, preventing a matched-compute ablation interpretation.

| System | Overall R@100 (0–1) | Overall R@All (0–1) | Scope-control R@100 (0–1) |
| --- | --- | --- | --- |
| Hybrid Retrieval | 0.214 | 0.244 | 0.091 |
| PaSa | 0.281 | 0.310 | 0.193 |
| PaperScout | 0.314 | 0.355 | 0.182 |

Source location: Table 2, p. 5; Section 4.1 and Appendix A.2 · [Source](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Selected agent search workload

Process statistics on the same 1,111 queries. Candidate/call counts are not tokens, latency or monetary cost, and ratios of aggregate means must not be substituted for the paper’s query-level efficiency summaries. Total compute is not matched.

| System | Mean tool calls/query | Mean observed candidates/query |
| --- | --- | --- |
| PaSa | 60.1 | 744 |
| PaperScout | 45.0 | 408 |

Source location: Figure 4, p. 5; Section 4.3, pp. 6–7 · [Source](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

Higher aggregate recall does not guarantee wins across intents, and label noise, unmatched budgets, and record discrepancies bound interpretation.

- **Limitations & confounders:** PaperScout leads overall recall yet trails PaSa on scope-control R@100. Only 129/150 automatically high-scoring pairs pass strict human agreement (148/150 relaxed), so relaxed agreement neither removes gold-label errors nor measures relevant papers missed before candidate pooling. Policies, backbones, and actual budgets vary jointly—blocking exclusive attribution to autonomous planning—and missing gold does not mean out-of-gold papers are useless.
- **Record & scope discrepancies:** The header preserves May 19 while the inspected arXiv v1 is June 18 (pending verification). Case BQ_002897 lists 12 gold papers in Tables 10–11 versus 11 in Appendix D (omitting 2002.03740), preventing unified denominator inference. Actual intents are method, setting, scope control, and claim comparison—not generic survey/method-comparison labels—and the paper verifies a million-scale backend rather than an unverified ~3M figure.
- **Remaining gap & next control:** Fix backbone, backend, and call/candidate budgets while separately toggling rewrites, citation expansion, and exclusion checks. Audit full texts for gold and out-of-gold hits—reporting precision, deduplicated recall, and marginal utility—stratify by intent and answer-set size, and reconcile versioned case lists.

[Source](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:limitations:END -->
