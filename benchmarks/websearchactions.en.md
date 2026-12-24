# WebSearchActions

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-16` · [Original source](https://arxiv.org/html/2612.26861v1)<br>
> **Rerank (BM25+Dense -> Qwen3-Reranker-4B) — Site Selection nDCG@10: 0.669** (best across all 583 queries (0.677 real English; BM25 only 0.276)); **Dense (Octen-Embedding-8B) — Site Selection nDCG@10: 0.503** (best single-stage dense retriever (+0.079 over raw homepage text))<br>
> <sub>Table 3: WebSearchActions 583 scored site-selection queries over 130,484 validated, annotated site endpoints, scored by 3-family LLM judge majority 0–3 nDCG@10. <em>Validates only 1.6% of declared endpoints and benchmarks stage-1 site selection only (no result merging or end-to-end agent QA), while 20% of HTTP-200 endpoints ignore queries.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](websearchactions.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/websearchactions.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-16` |
| **Core Focus** | Harvests 7.94M open-web schema.org SearchAction site-search endpoints (130,484 validated/annotated core), proves Brave web search misses 64% of sites' own top-10 results, and releases a 586-query federated site-selection benchmark where BM25 hits 0.276 vs. 0.669 nDCG@10 for LLM reranking. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Live and evolving corpora` · `Web and live search` · `Multi-source and heterogeneous data` · `Retrieval quality` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.26861v1) · [💻 Code](https://github.com/AAIRE-Agents-AI-and-Retrieval/websearchactions) · [📦 Data](https://huggingface.co/datasets/aaire/websearchactions) · [📊 Results JSON](../data/results/websearchactions.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/a22104669e555f00d3ce6d7d21aa8a9b518cd4ff) |
| **Related Benchmarks** | [MERRIN](merrin.en.md) · [EvoBrowseComp](evobrowsecomp.en.md) · [LiveBrowseComp](livebrowsecomp.en.md) · [BrowseComp-Plus](browsecomp-plus.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/websearchactions-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/websearchactions-light.svg" />
  <img alt="WebSearchActions primary-track score comparison chart (nDCG@10)" src="../assets/charts/websearchactions-light.svg" width="100%" />
</picture>

<sub>nDCG@10 · 8 recorded entries · Best recorded: 0.669 (Rerank (BM25+Dense top-50 -&gt; Qwen3-Reranker-4B) / Qwen3-Reranker-4B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/websearchactions.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 7 sections of the primary paper (covering Table 1 endpoint validation, Table 2 genre and language distributions, Table 3 site-selection nDCG@10 across four selectors and five slices, Section 4.3 Brave coverage-gap study, and Section 5.3 site-representation ablations), and verified the official GitHub repo, Hugging Face dataset, and public federated search service are accessible online. No independent experiment reproduction.

[arXiv:2612.26861v1](https://arxiv.org/html/2612.26861v1) · [Official code](https://github.com/AAIRE-Agents-AI-and-Retrieval/websearchactions) · [Hugging Face dataset](https://huggingface.co/datasets/aaire/websearchactions) · [Live search service](https://websearchactions.ourrs.eu)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

WebSearchActions measures **open-web federated resource selection for agentic search**, addressing the blind spot of search agents that rely exclusively on one general web search engine even though independent websites run their own site search reaching pages missed by web indexes. The authors harvest 7.94M schema.org `SearchAction` URL templates across 6.71M domains and build a 130K-site resource-selection benchmark testing whether a broker can route an information need to the right site search endpoints.

- **7.94M endpoint registry & search-coverage gap:** Extracting 10.08M `SearchAction` records from the October 2024 Web Data Commons release (2,194 files) and deduplicating by registrable domain + normalized URL template produces **7,941,993 endpoints across 6,713,767 domains**. Testing a 235,589-site core (186,776 Tranco top-1M popular sites capped at 3 per domain plus 50,000 uniformly sampled random sites) under strict `robots.txt` compliance verifies HTTP 200 responsiveness on 63.1% of random and 53.3% of popular sites (Table 1); `gemma4-31b-it` then summarizes each working homepage into structured genre (26 classes), topics, items, and search steps, forming the **130,484-site validated core**. Probing 62 readable random sites against Brave Search API (`site:` top-20) shows **64%** (95% CI 56%–71%) of a site's own top-10 search results are absent from web search (60% under native-language LLM queries).
- **Compared to prior benchmarks:** Unlike classic federated-search tracks over ~150 hand-picked engines (TREC FedWeb), BEIR-assembled corpora (FeB4RAG), single-site state-gated interfaces ([SGR-Bench](sgr-bench.en.md)), or general first-stage web retrieval ([Q2D-Web](q2d-web.en.md)), WebSearchActions scales resource selection to 130K real open-web site search endpoints and pairs the benchmark with a live MCP/REST/agent-skill search service and reusable judging pipeline.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Each of the 130,484 validated sites is indexed as a compact document combining homepage title, meta description, and the English `gemma4-31b-it` annotation, evaluated across 586 queries using four untuned default selectors and a three-family open-weight LLM judge ensemble.

- **Query composition & anti-leakage controls:** Queries split into 300 real English information needs (all 75 TREC FedWeb 2014 queries plus 225 non-navigational ORCAS-I queries, ensuring zero wording overlap with `gemma4-31b-it`) and 286 multilingual information needs across 44 languages generated from held-out site homepages (masking every site on the source registrable domain during scoring). Four untuned baselines are evaluated: `Popularity` (reordering BM25 top-50 by Tranco rank), `BM25` (`k1=1.2, b=0.75`), `Dense` (`Octen-Embedding-8B` cosine), and `Rerank` (`Qwen3-Reranker-4B` over the BM25+Dense top-50 union).
- **Three-family judge validation:** Pooling top-10 outputs across the four selectors and six site-representation ablations (33,075 query-site pairs) yields 0–3 graded relevance labels via majority/median vote of `gpt-oss-120b`, `DeepSeek-V4-Flash`, and `Mistral-Medium-3.5` (none used for annotation; 583 queries retain >=1 relevant site). Against independent references, the judge majority achieves quadratic-weighted `kappa=0.812 [0.765, 0.848]` with `Claude Opus 5.5` (200 pairs) and `0.685 [0.573, 0.787]` with an IR expert (100 pairs, exceeding Opus-vs-expert `0.600`), while Opus grading raw homepages vs. LLM annotations agrees at `kappa=0.949`.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: WebSearchActions site-selection benchmark over 130,484 validated, gemma4-31b-it-annotated working site endpoints (583 scored queries with >=1 relevant judged site out of 586: 300 real English queries from TREC FedWeb 2014 and non-navigational ORCAS-I plus 286 generated needs across 44 languages); 33,075 pooled query-site pairs graded 0–3 by a 3-family open-weight judge majority (gpt-oss-120b, DeepSeek-V4-Flash, Mistral-Medium-3.5; quadratic-weighted kappa=0.812 vs. Claude Opus 5.5 and 0.685 vs. IR expert), reporting nDCG@10 (0–1, higher is better) across five slices.

| Selector | All (583) | Popular (581) | Random (507) | Real (298) | Generated (285) |
|---|---|---|---|---|---|
| Rerank (Qwen3-Reranker-4B) | 0.669 | 0.662 | 0.649 | 0.677 | 0.661 |
| Dense (Octen-Embedding-8B) | 0.503 | 0.506 | 0.507 | 0.476 | 0.531 |
| BM25 | 0.276 | 0.272 | 0.276 | 0.287 | 0.264 |
| Popularity (Tranco on BM25-50) | 0.193 | 0.199 | 0.276 | 0.217 | 0.168 |

Table 3 shows sharp, statistically significant gains at every architectural tier (`p<0.001` paired randomization across both core sets): over all 583 scored queries, lexical `BM25` reaches only **0.276** `nDCG@10` (collapsing to `0.197` on non-English queries matched against English annotations vs. `0.319` on English) and `Popularity` reaches **0.193**; `Dense` (`Octen-Embedding-8B`) jumps to **0.503** (`+0.227`), and second-stage `Rerank` (`Qwen3-Reranker-4B`) climbs further to **0.669** (**0.677** on real English queries and **0.661** on 44-language generated needs, holding stably under single-judge sensitivity `0.650–0.690`). Site-representation ablations (Section 5.3) confirm the structured LLM annotations carry substantial signal: reverting to raw homepage text drops `Dense` by `-0.079` and `Rerank` by `-0.088` `nDCG@10`, while classic query-based sampling (which only returns results on 57.8% of sites) drops them by `-0.147` and `-0.180` (`p_Holm<0.001`).

[arXiv:2612.26861v1](https://arxiv.org/html/2612.26861v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

WebSearchActions turns open-web schema.org markup into a reproducible 130K-site federated selection benchmark and live agent service, yet narrow validated coverage (1.6%), single-engine gap comparison, and stage-1-only evaluation bound end-to-end conclusions.

- **Limitations & confounders:** The validated core covers only **1.6%** of the 7.94M declared endpoints and inherits Common Crawl/WDC English skew (42.7% English pages); HTTP 200 checks do not guarantee functional query handling (20 of 100 sampled sites returned 200 while ignoring the query string); the 286 generated multilingual queries were not individually human-verified, and the 64% web-search coverage gap was measured solely against Brave Search; pooled evaluation undervalues unpooled future runs by `0.040–0.127` nDCG@10 unless rescored with the released judging tool, and the live service defaults to fast BM25 rather than the reranker.
- **Remaining gap & next control:** WebSearchActions benchmarks only stage-1 resource selection and does not yet evaluate cross-site result parsing, federated result merging, or end-to-end QA accuracy gains when autonomous search agents invoke site endpoints. Next controls should benchmark end-to-end multi-step search agents over live site-search calls vs. general web search under matched latency and request budgets.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.26861v1](https://arxiv.org/html/2612.26861v1) · [GitHub](https://github.com/AAIRE-Agents-AI-and-Retrieval/websearchactions) · [Hugging Face](https://huggingface.co/datasets/aaire/websearchactions) · [Website](https://websearchactions.ourrs.eu)
