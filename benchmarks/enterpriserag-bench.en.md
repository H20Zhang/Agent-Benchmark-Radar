# EnterpriseRAG-Bench: enterprise RAG is about cross-source conflict, constraints, and knowing when information is absent

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-04-14` · [Original source](https://arxiv.org/abs/2605.05253)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](enterpriserag-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/enterpriserag-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-04-14†` |
| **Core Focus** | Evaluates enterprise-style RAG over a coherent synthetic company corpus containing multiple source types, duplicates, noise, conflicts, and absent information. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Reliability and robustness` · `Documents and corpora` · `Multi-source and heterogeneous data` · `Answer quality` · `Retrieval quality` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.05253) · [💻 Code](https://github.com/onyx-dot-app/EnterpriseRAG-Bench) · [📦 Data](https://huggingface.co/datasets/onyx-dot-app/EnterpriseRAG-Bench) · [📊 Results JSON](../data/results/enterpriserag-bench.json) · [📚 Citations: 17](https://www.semanticscholar.org/paper/5d41c21f0cf12c5f0822b81cb8f77a6e3067ece6) |
| **Related Benchmarks** | [MERRIN](merrin.en.md) · [MC-Search](mc-search.en.md) · [T²-RAGBench](t2-ragbench.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/enterpriserag-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/enterpriserag-bench-light.svg" />
  <img alt="EnterpriseRAG-Bench primary-track score comparison chart (Correctness percent)" src="../assets/charts/enterpriserag-bench-light.svg" width="100%" />
</picture>

<sub>Correctness percent (%) · 4 recorded entries · Best recorded: 68.8% (BM25) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/enterpriserag-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–8 and Appendices A–D (artifact/harness overview, generation and question-type procedures, and exact corpus/gold statistics); no live run or public leaderboard lookup was performed.
- **Primary source:** [arXiv v1, 2026-05-05](https://arxiv.org/pdf/2605.05253v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to public-web or single-source QA, EnterpriseRAG-Bench packs multi-source enterprise files, conflicting versions, constraints, and missing-information queries into one synthetic company.
- **Measurement shift:** It brings workplace document organization and noise into evaluation while remaining a file-retrieval test rather than access-control enforcement or live app execution.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

EnterpriseRAG-Bench defines cross-source conflict resolution, constrained retrieval, multi-document completeness, and missing-info detection in an enterprise corpus as its measurement object.

- **Measurement object & construction:** The synthetic company Redwood Inference starts from organizational, initiative, employee, directory, and format scaffolds, pairing a coherent project core with topic-controlled background volume to reach 511,962 documents across nine enterprise source types and 500 questions across ten categories.
- **Noise & pooling:** Completeness tasks spread facts across 4–10 mutually visible files; injected noise includes 5% random misfiling, 3% model-selected plausible misfiling, conflicting near-duplicates, and informal files. Questions are back-generated, tool-discovered, or cluster-authored, with BM25, vector, and Bash-agent pools checking gold labels.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 6 and 7 requires separating fixed top-10 retrieval from variable-budget agent exploration and tracking each metric's denominator.

- **Retrieval & agent setup:** BM25 uses OpenSearch standard analysis over concatenated text; dense retrieval uses 3,072-dim `text-embedding-3-large` in Qdrant cosine search (both fixed top-10). The `GPT-5.4 low` Bash agent iterates `grep`/`find`/`read` for up to 10 minutes with variable output volume; all answer generation and judging use `GPT-5.4 medium`.
- **Evaluation protocol & denominators:** Correctness checks binary semantic alignment and completeness checks atomic-fact coverage independently after stripping citation markup; document recall and invalid extras cover only the 470 items with gold IDs (excluding 10 High Level and 20 Info Not Found tasks).
- **Leaderboard aggregation:** Leaderboard scores average per-item completeness gated by correctness (zero when incorrect), not the product of overall means.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Separate correctness from completeness

Answer metrics cover 500 tasks; invalid extras apply only to 470 tasks with gold IDs and count documents rather than a proportion. BM25 returns ten, while Bash has up to ten minutes and variable output volume; GPT-5.4 medium generates/judges.

| System | Correctness percent | Completeness percent | Invalid extra documents |
|---|---|---|---|
| BM25 | 68.8 | 56.0 | 9.0 |
| Bash Agent | 60.6 | 61.1 | 2.0 |

Source: Table 6; Section 6.1 · [Paper](https://arxiv.org/pdf/2605.05253v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Completeness tasks: more recall need not mean correctness

Twenty completeness questions with an average of 6.5 gold documents, range two to ten. Percentages measure gold-set recall and final-answer correctness, with unequal system budgets.

| System | Correctness percent | Document recall percent |
|---|---|---|
| BM25 | 40.0 | 46.5 |
| Bash Agent | 35.0 | 59.0 |

Source: Table 7, Completeness row · [Paper](https://arxiv.org/pdf/2605.05253v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Correctness and completeness trade off:** Overall, BM25 leads correctness (68.8% vs. 60.6%) while Bash leads completeness (61.1% vs. 56.0%) with far fewer invalid extras (2.0 vs. 9.0), preventing a single-number winner.
- **Higher recall does not guarantee synthesis:** On the 20 completeness items, Bash lifts document recall (59.0% vs. 46.5%) yet drops correctness (35.0% vs. 40.0%); with Bash granted up to 10 minutes vs. fixed top-10, this is a system-level tradeoff rather than a budget-matched algorithm test.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Only one tech company is simulated, flattened JSON omits thread trees, rich media, and permissions, and bulk background docs are less coherent than the core; local embedding density matching the authors' Onyx sample does not prove broad realism; pooling reuses evaluated baselines; and 100% scores on 20 missing-info tasks do not establish robust abstention.
- **Source discrepancies:** Constrained items are described as single-gold-doc in Sections 2/4.4/C.2 yet Table 11/Appendix D.3 show mean 1.4 (range 1–2); correction-aware experimental comparisons differ from frozen-gold within-release leaderboard scoring; ~500,000 and Table 1 estimates differ from Table 9's exact 511,962 total; and High Level generation explicitly does not guarantee full answerability from released files despite scaffolding-based references.
- **Remaining gap & next control:** Sequential clue discovery, multimodality, recency, permissions, and matched latency/token budgets remain unmeasured; next, freeze gold versions, add independent enterprise corpora with blinded human review, and align latency and token budgets.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [gatemem](gatemem.en.md) · [mudabench](mudabench.en.md)
