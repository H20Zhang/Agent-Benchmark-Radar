# BrowseComp-Plus: fixing the corpus to separate agent and retriever progress

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-08` · [Original source](https://arxiv.org/abs/2508.06600)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](browsecomp-plus.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/browsecomp-plus.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · ↗ Transition · `2025-08†` |
| **Core Focus** | Recasts deep-research evaluation over a fixed, curated corpus to isolate retriever and agent contributions and improve fairness and reproducibility. |
| **Evaluation Facets** | `Relevance and recall` · `Live and evolving corpora` · `Documents and corpora` · `Web and live search` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` · `Deterministic metric` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2508.06600) · [💻 Code](https://github.com/texttron/BrowseComp-Plus) · [📊 Results JSON](../data/results/browsecomp-plus.json) · [📚 Citations: 266](https://www.semanticscholar.org/paper/a1b1590452727b80805cf9c90d4a181856267794) |
| **Related Benchmarks** | [MERRIN](merrin.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [BrowseComp](browsecomp.en.md) · [EvoBrowseComp](evobrowsecomp.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/browsecomp-plus-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/browsecomp-plus-light.svg" />
  <img alt="BrowseComp-Plus primary-track score comparison chart (Accuracy)" src="../assets/charts/browsecomp-plus-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 30 recorded entries · 15 backbone models · Best recorded: 95.66% (Sangfor multi-agent scaffold (Hybrid BM25 + Qwen3-Embed-8B) / DeepSeek-V4.1-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/browsecomp-plus.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–6 and Appendices A–H (evidence mining, annotation example, excluded cases, search/judge prompts, and API costs); Tables 4–5 visually verified on rendered page 11.
- **Primary source:** [arXiv v1 (2025-08-08) — arXiv v1, 2025-08-08; not asserted identical to ACL 2026 version](https://arxiv.org/pdf/2508.06600v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** BrowseComp-Plus reuses BrowseComp questions while replacing the live web with a frozen document collection and explicit relevance labels.
- **Measurement shift:** Freezing the corpus separates retriever, agent, and interaction effects; the follow-up ClimbMix projection then asks whether a small query-mined corpus is overly easy.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

BrowseComp-Plus defines multi-turn retriever–agent interaction over a frozen, annotated document corpus as its core measurement object.

- **Measurement object & construction:** Starting from 1,266 BrowseComp QAs, o3 mines clue sources with answers supplied; items with scraping failures or unverifiable chains are dropped, and 14 annotators mark supporting spans, yielding 830 questions.
- **Frozen corpus & dual qrels:** GPT-4o decomposes queries for Google hard-negative mining into 100,195 deduplicated documents; `evidence` documents (supporting clues) and `gold` documents (containing the answer) are scored separately.
- **Agent interface:** Agents query the fixed corpus iteratively—receiving the first 512 tokens of the top five hits by default—before emitting an answer, document citations, and confidence.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 1, 4, and 5 requires preserving retrieval tooling, truncation interfaces, and cost boundaries.

- **Evaluation protocol & retrievers:** All 830 questions share 100,195 documents using Pyserini BM25 and Tevatron dense retrieval, returning five 512-token previews per call. Main runs set GPT-5, o3, and gpt-oss to high reasoning effort; Search-R1 keeps its training prompt while others share a tool prompt, graded by `gpt-4.1` for reference equivalence.
- **Under-specified controls:** Exact dated model snapshots and a common absolute stopping/token cap are not uniformly specified.
- **Oracle & cost scope:** The oracle injects all labeled documents directly (causing 50 context overflows for Qwen3-32B), and reported API dollars reflect total 830-question agent spend excluding retrieval infrastructure.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Same agent, different retriever

GPT-5 high on 830 questions; accuracy and evidence recall are percentages, calls are per-question means, and dollars cover the full experiment’s agent API use, excluding retrieval infrastructure.

| GPT-5 retriever | Accuracy | Evidence recall | Search calls | Total agent API USD |
|---|---|---|---|---|
| BM25 | 55.9 | 61.7 | 23.23 | 400.36 |
| Qwen3-Embedding-8B | 70.12 | 78.98 | 21.74 | 360.71 |

Source: Table 1; Appendix H Table 8 · [Paper](https://arxiv.org/pdf/2508.06600v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Benefit of reading full documents

830 questions with Qwen3-Embedding-8B throughout; accuracy is in percent and calls are per-question means; previews contain only the first 512 tokens per document.

| GPT-4.1 interface | Accuracy | Search calls | Get-document calls |
|---|---|---|---|
| Preview only | 35.42 | 8.67 | — |
| Preview + get-document | 43.61 | 10.03 | 1.85 |

Source: Table 5; Section 4.8.3 · [Paper](https://arxiv.org/pdf/2508.06600v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## More reasoning effort also increases search

830 questions with Qwen3-Embedding-8B fixed; accuracy and recall are percentages and search calls are per-question means; search budgets are not matched.

| gpt-oss-20B effort | Accuracy | Evidence recall | Search calls |
|---|---|---|---|
| Low | 13.37 | 17.37 | 1.87 |
| High | 34.58 | 49.29 | 23.87 |

Source: Table 4 · [Paper](https://arxiv.org/pdf/2508.06600v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Retriever gains hold with the agent fixed:** Keeping GPT-5 high fixed, switching BM25 to `Qwen3-Embedding-8B` raises accuracy from 55.90% to 70.12% while reducing search calls (23.23 to 21.74); this applies strictly to this frozen corpus and interface rather than live BrowseComp or guaranteed lower total compute.
- **Interface and search budget act as confounders:** Enabling `get-document` lifts GPT-4.1 accuracy from 35.42% to 43.61%, and raising `gpt-oss-20B` effort expands calls from 1.87 to 23.87, so reading access and search budgets must be controlled explicitly.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Filtering for scrapability, verification, and human effort alters the 1,266-question population (42 map-distance and 13 ambiguous items removed); 512-token previews retain an answer in at least one gold document for 86.5% of items without guaranteeing all clues; the oracle changes both selection and visible length; and expanded corpus documents remain unjudged.
- **Source discrepancies:** Section 4.8.4 calls 9,771,311 documents roughly 10× 100,195 when the actual ratio is ~97.5×; BM25 `Recall@1000` is 13.7 in Table 2 vs. 13.6 in Table 6; and main citation metrics omit zero-citation formulas and reflect document-level precision rather than claim-level entailment.
- **Remaining gap & next control:** Independently sampled large corpora and budget-matched cross-factor tests remain unmeasured; next, pin total tokens, call budgets, and full-document access over an independently sampled larger corpus with expanded relevance judgments.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [browsecomp](browsecomp.en.md) · [browsecomp-plus-cm](browsecomp-plus-cm.en.md)
