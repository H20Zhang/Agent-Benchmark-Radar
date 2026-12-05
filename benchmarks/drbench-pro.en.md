# DRBench Pro

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-11-25` · [Original source](https://arxiv.org/abs/2611.34852v1)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](drbench-pro.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/drbench-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-11-25` |
| **Core Focus** | Uses Wikipedia-derived local knowledge trees and 44,102 relation-aligned rubrics to separately score deep research breadth across directions and depth along knowledge chains. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Documents and corpora` · `Web and live search` · `Answer quality` · `Retrieval quality` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.34852v1) · [💻 Code](https://github.com/ZJU-REAL/DRBenchPro) · [📊 Results JSON](../data/results/drbench-pro.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d0ef6790f40d9338e8f64591af44626330c752b9) |
| **Related Benchmarks** | [CompareDR](comparedr.en.md) · [DeepResearch Bench II](deepresearch-bench-ii.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [MC-Search](mc-search.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/drbench-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/drbench-pro-light.svg" />
  <img alt="DRBench Pro primary-track score comparison chart (Overall Coverage (%))" src="../assets/charts/drbench-pro-light.svg" width="100%" />
</picture>

<sub>Overall Coverage (%) · 16 recorded entries · 11 backbone models · Best recorded: 57.04% (Native Search / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/drbench-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary construction method, topology-aware knowledge-coverage protocol, main results Table 2, and Appendices H–J (including judge and human-annotation protocols), and checked the official repository link. No experiment reproduction.

[arXiv:2611.34852v1](https://arxiv.org/html/2611.34852v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

DRBench Pro makes structured knowledge coverage the primary evaluation target for deep research agents across 144 professional research cases spanning 24 domains and 44,102 rubrics.

- **Measurement object & construction:** An automated pipeline builds local knowledge trees from Wikipedia, samples directed subgraphs, and synthesizes open-ended research queries together with relation-aligned rubrics. Evaluated agents receive only the research query, never the underlying tree or rubric items.
- **Compared to prior benchmarks:** Compared to existing deep-research benchmarks that score holistic report quality or flat checklists (e.g., DeepResearch Bench, LiveResearchBench), DRBench Pro uses tree topology to decompose coverage into **Breadth** across major research directions and **Depth** along connected knowledge chains, combining them via their geometric mean into **Overall Coverage**.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Sixteen deep research agents across three architectural groups are graded under a shared judge and three-tier explicit-presence rules, though search tools and compute budgets are not matched across groups.

- **Evaluation protocol & controls:** All `144 × 16 = 2,304` report–case pairs are judged by Gemini 2.5 Pro using a three-tier rubric (`1` satisfied, `0.5` partially satisfied, `0` not satisfied) grounded strictly in text explicitly present in the report. Appendix I audits agreement against ten PhD-level human annotators on 3,695 report–rubric pairs across 12 domains.
- **Cross-group comparison boundary:** Table 2 spans (1) commercial deep research systems, (2) native search-enabled LLMs, and (3) backbone LLMs running inside a shared local research framework. While queries and judging are fixed, live search backends, browsing budgets, and tool latencies differ across commercial vs. local groups.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: all 144 DRBench Pro cases across 24 domains (44,102 rubrics), judged by Gemini 2.5 Pro on a three-tier 0/0.5/1 rubric scale; reports Overall Coverage (geometric mean of Breadth and Depth, %).

| Agent / Model | Group | Overall Coverage (%) | Breadth (%) | Depth (%) |
|---|---|---|---|---|
| Native Search · Claude Opus 5 | Native Search LLM | 57.04 | 53.09 | 61.91 |
| Native Search · Grok 4.5 | Native Search LLM | 50.98 | 49.06 | 53.69 |
| o3 Deep Research | Deep Research System | 49.45 | 45.77 | 54.32 |
| Local Research Framework · Qwen3.8 Max | Local Framework | 47.94 | 46.62 | 50.37 |
| Native Search · GPT-5.6 Sol | Native Search LLM | 47.80 | 43.13 | 53.96 |
| Perplexity Sonar Deep Research | Deep Research System | 46.06 | 40.00 | 54.08 |
| Native Search · Gemini 3.1 Pro Preview | Native Search LLM | 45.50 | 42.65 | 49.44 |
| Local Research Framework · MiniMax M3 | Local Framework | 45.34 | 44.34 | 47.55 |
| Local Research Framework · GLM 5.2 | Local Framework | 45.34 | 44.61 | 47.09 |
| Native Search · Sonar Reasoning Pro | Native Search LLM | 44.76 | 40.86 | 50.24 |
| Local Research Framework · DeepSeek V4 Flash | Local Framework | 42.63 | 41.42 | 45.04 |
| Local Research Framework · DeepSeek V4 Pro | Local Framework | 39.22 | 36.96 | 43.03 |
| Native Search · Qwen3.8 Max | Native Search LLM | 36.53 | 31.08 | 44.09 |
| Local Research Framework · Qwen3.7 Plus | Local Framework | 36.10 | 35.37 | 37.94 |
| Qwen Deep Research | Deep Research System | 35.16 | 29.33 | 43.37 |
| Local Research Framework · Gemma 4 31B | Local Framework | 32.00 | 30.43 | 34.82 |

Even the top agent—Claude Opus 5 with native search—reaches only 57.04% Overall Coverage (53.09% Breadth, 61.91% Depth), showing substantial headroom in balancing multi-angle breadth and deep evidence chains. Notably, Qwen3.8 Max climbs 11.41 percentage points under the local research framework (47.94%) versus its native search mode (36.53%), underscoring how strongly harness planning affects coverage.

[arXiv:2611.34852v1](https://arxiv.org/html/2611.34852v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Deriving reference knowledge trees from Wikipedia enables scalable topology-aware scoring, but limits generalization to primary scientific literature, proprietary databases, or live non-encyclopedic events.

- **Limitations & confounders:** Wikipedia-derived reference spaces cannot fully reflect frontier preprints or primary-data analysis tasks; commercial systems and local frameworks operate under unmatched search indices, tool budgets, and cost envelopes; formal evaluation relies on a single LLM judge (Gemini 2.5 Pro).
- **Remaining gap & next control:** Knowledge coverage alone does not establish citation faithfulness, hallucination rate, or cost efficiency. Next controls should benchmark leading models under a shared search backend and matched compute/cost caps alongside claim-level attribution checks such as ClaimProbe.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.34852v1](https://arxiv.org/html/2611.34852v1) · [Official repository](https://github.com/ZJU-REAL/DRBenchPro)
