# BrowseComp-Plus_CM: projecting agentic search onto an independent large corpus

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release result (historical reference; not a best claim)** · `2026-08-18 · paper v1 snapshot` · [Original source](https://arxiv.org/abs/2608.20317)<br>
> **Independent 553M-document corpus / GPT-5.6 Sol — Answer accuracy: 80.7%** (Cross-corpus answer accuracy)<br>
> <sub>Selected original-track results; metrics, subsets, and systems are not pooled into one winner. <em>From a previously curated original-paper record, for historical reference; not rerun in this update and not current SOTA.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](browsecomp-plus-cm.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/browsecomp-plus-cm.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-18` |
| **Core Focus** | Projects BrowseComp-Plus onto the independently assembled 553-million-document ClimbMix corpus so agentic-search retrieval can be tested at web-like scale with fixed questions and question-level relevance judgments. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Iterative agentic search` · `Trajectory diagnosis` · `Documents and corpora` · `Web and live search` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.20317) · [💻 Code](https://github.com/castorini/cmass) · [📦 Data](https://huggingface.co/datasets/castorini/cmass) · [📊 Results JSON](../data/results/browsecomp-plus-cm.json) · [📚 Citations: 4](https://www.semanticscholar.org/paper/73a1e136f0cd192cd654364386d81e0b0e61995f) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [MERRIN](merrin.en.md) · [CompareDR](comparedr.en.md) · [AgenticRAGTracer](agenticragtracer.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/browsecomp-plus-cm-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/browsecomp-plus-cm-light.svg" />
  <img alt="BrowseComp-Plus_CM primary-track score comparison chart (Evidence recall)" src="../assets/charts/browsecomp-plus-cm-light.svg" width="100%" />
</picture>

<sub>Evidence recall (%) · 11 recorded entries · 3 backbone models · Best recorded: 21.4% (PIIKA + Pyserini BM25 / GPT-5.6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/browsecomp-plus-cm.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–7, all projection stages, failure cases, paired corpus and closed-book evaluations; appendices inspected: A–B, complete corpus duplication analysis, examples and evaluation/judge prompts. Not performed: No data/code rerun or private hop-label inspection

[arXiv v1, 2026-08-20](https://arxiv.org/pdf/2608.20317v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to BrowseComp-Plus’s query-conditioned document selection, this benchmark projects those questions onto the independent ClimbMix corpus and keeps only a fully grounded subset—shifting to a corpus-first design while altering selection bias and relevance denominators.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

BrowseComp-Plus_CM retains original multi-hop questions while projecting every supporting hop onto an independently assembled 553M-document corpus.

- **Measurement object & construction:** ClimbMix comprises ~553M documents and nominally 400B tokens (410.6B with Llama-2 tokenization; 559 GB Lucene index). GPT-5.5/Codex decomposes questions using gold answers and original support as hints, then grounds atomic facts via BM25 search and full-document reads.
- **Filtering funnel & qrels:** Out of 830 questions, 326 are answerable and 65 retain evidence for both necessary and confirmatory redundant hops; independent PIIKA/GPT-5.5 verification with supplied evidence plus author review of qualifiers (such as dates) leaves 57 items. Opus 5 pools candidates, prunes unsupported hop links, and expands exact and verified near duplicates into question-level qrel unions.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

The same 57 questions are paired across the original ~100K-document corpus and ClimbMix, though several judge and budget specifications remain incomplete.

- **Evaluation protocol & models:** PIIKA accesses Pyserini BM25 and full-document tools for GPT–5.6 Sol (max effort), Gemma 4 31B IT, and Qwen 3.5 9B; closed-book runs disable all tools at execution level. A GPT judge scores semantic answer equivalence without fully specifying judge version, unified token/call caps, or sampling parameters.
- **Metrics & completion rules:** Recall averages relevant documents shown in search results rather than documents read, used, or required-hop coverage. Only completed runs are scored (three initially incomplete GPT ClimbMix runs failed upon identical rerun, yielding 46/57); construction revisits near misses at k=500, which is not a documented universal evaluation depth.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Paired questions across corpora

The same 57 tasks, GPT at max effort. Accuracy is final-answer correctness; recall macro-averages coverage of each corpus’s own qrels, whose denominators differ. Calls are mean retrieval calls. Only completed runs are included; no confidence intervals are given.

| Model / corpus | Accuracy percent | Qrel recall percent | Calls per query |
|---|---|---|---|
| GPT–5.6 Sol / BrowseComp-Plus | 86.0 | 84.3 | 60.2 |
| GPT–5.6 Sol / ClimbMix | 80.7 | 21.4 | 98.3 |
| Gemma 4 31B IT / BrowseComp-Plus | 26.3 | 24.9 | 24.5 |
| Gemma 4 31B IT / ClimbMix | 15.8 | 2.8 | 23.4 |

Source: Table 1; Section 6 · [Paper](https://arxiv.org/pdf/2608.20317v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Closed-book success and projection selection

All tools are disabled at execution level; only the question is supplied, with the same answer-equivalence judge. Denominators are 830 and 57, not independent identically distributed samples. Correctness does not prove memorization of the exact benchmark item.

| Model | All 830 accuracy percent | Projected 57 accuracy percent |
|---|---|---|
| GPT–5.6 Sol (max) | 46.1 | 70.2 |
| Gemma 4 31B IT | 0.8 | 1.8 |
| Qwen 3.5 9B | 0.1 | 0.0 |

Source: Table 2 · [Paper](https://arxiv.org/pdf/2608.20317v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Cross-corpus pairing conflates changing relevance denominators with strong closed-book priors, preventing pure corpus-scale attribution.

- **Shifting recall denominator:** The strongest model moves from 86.0% to 80.7% accuracy, 84.3% to 21.4% recall, and 60.2 to 98.3 calls, yet larger and unevenly redundant ClimbMix qrels mean the 62.9-point drop does not equal equivalent loss of necessary evidence.
- **Selection & closed-book confounds:** Because the same model solves 70.2% of the 57 projected items closed-book (vs. 46.1% across all 830), correct answers do not prove retrieval and banning internal knowledge in prompts cannot guarantee compliance; conclusions stay bounded to this strongly filtered 57-item subset under BM25.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Strong selection into 57 items, skewed hop redundancy, and internal reporting discrepancies bound causal claims.

- **Limitations & confounders:** The 57-item subset lacks confidence intervals, construction and validation share a model family, and author review lacks inter-annotator agreement; failing to ground a hop under lexical search and budget caps does not prove absence from 553M documents. Across 347 question–hop pairs, 40 have ≤2 supporting docs while ~25% exceed 40—skewing union recall while hop labels stay private—and a question-independent corpus is neither contamination-free nor a natural web distribution.
- **Internal discrepancies:** Prose names `get_document` while the released prompt uses `read_document` (exact schema unverified in code); independent oracle validation ran GPT-5.5 on 65 tasks whereas main evaluation ran GPT–5.6 Sol on 57. Restating BrowseComp-Plus’s 86.5% top-5-prefix figure as truncation removing necessary evidence for 13.5% overstates causal necessity, and closed-book hits cannot distinguish item memorization, learned facts, and prior-knowledge deduction.
- **Remaining gap & next control:** Compare dense/hybrid retrieval under controlled corpus sizes and matched budgets, reporting required-hop coverage, citation support, and closed-book gains alongside an independently auditable hidden-label scoring service.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [browsecomp-plus](browsecomp-plus.en.md) · [livebrowsecomp](livebrowsecomp.en.md)
