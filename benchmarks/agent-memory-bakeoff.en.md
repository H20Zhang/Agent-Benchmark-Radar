# Agent Memory Bakeoff: write enrichment under query vocabulary shifts

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-21` · [Original source](https://github.com/JaysonRawlins/agent-memory-bakeoff)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](agent-memory-bakeoff.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/agent-memory-bakeoff.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-21` |
| **Core Focus** | Component-level benchmark for cross-vocabulary retrieval from synthetic organizational memories, with a controlled write-time enrichment intervention. |
| **Evaluation Facets** | `Long-term recall` · `Structured memory` · `Documents and corpora` · `Code and research workspaces` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📦 Repo](https://github.com/JaysonRawlins/agent-memory-bakeoff) · [📊 Results JSON](../data/results/agent-memory-bakeoff.json) |
| **Related Benchmarks** | [MEMPROBE](memprobe.en.md) · [WorldMemArena](worldmemarena.en.md) · [The Compaction Cliff](compaction-cliff.en.md) · [ImplicitMemBench](implicitmembench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agent-memory-bakeoff-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agent-memory-bakeoff-light.svg" />
  <img alt="Agent Memory Bakeoff primary-track score comparison chart (MRR@10)" src="../assets/charts/agent-memory-bakeoff-light.svg" width="100%" />
</picture>

<sub>MRR@10 · 4 recorded entries · Best recorded: 0.783 (Write-enriched memory / BM25) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/agent-memory-bakeoff.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the pinned official protocol, settings, result artifacts and limitations; no independent reproduction.

Read pinned README and complete corpus/query generation, topic universe, retrieval runner and scorer. Parsed checked-in corpus/query counts and inspected a source scenario with its sibling documents. No independent retrieval run; the tree contains no committed raw retrieval-result matrix.

[57585be8bcf735ef783fc0b8134e809b943d9695](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/README.md)

[Auxiliary material (checked 2026-09-30)](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/gen/generate_corpus.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/gen/generate_queries.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/runners/retrieve.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/eval/score.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/data/queries/queries.jsonl)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

Agent Memory Bakeoff is a retrieval-component benchmark testing whether write-time index enrichment bridges vocabulary shifts without an answer model.

- **Measurement object:** Each fictional operations scenario generates 1–3 sibling memories indexed in plain and enriched forms (adding 2–3 future-search phrases and a symptom line); BM25, dense vector, and fused retrieval share identical documents and queries, measuring accessibility rather than downstream answer or repair quality.
- **Illustrative query shift:** A document records a fault under an internal cache-module name while a later query describes seeing stale values after an update; enrichment adds symptom phrasing at write time, and scoring checks only whether a same-scenario document is retrieved.
- **Compared to prior benchmarks:** Built as a public synthetic check motivated by the author’s private system rather than derived from LoCoMo or LongMemEval; relative to downstream QA benchmarks, evaluation stops at retrieving any same-scenario sibling, and private blind-eval/latency claims lack public traces here.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The pinned commit pairs synthetic operations records with three query buckets and sweeps hybrid fusion weights directly on the evaluation set.

- **Corpus & generation:** 225 scenarios, 497 documents, and 390 queries from 130 scenarios (one identifier, conceptual, and symptom query each); `claude-haiku-4-5` generates documents, enrichments, and queries, with queries seeing hidden scenarios but not document text or search phrases (reducing copying while retaining shared-model and scenario dependence).
- **Evaluation protocol & retrievers:** BM25 uses `bm25s` defaults and English stopwords; local `nomic-embed-text` provides cosine vectors; hybrid scores apply per-query min-max normalization and blend `α` BM25 + `(1−α)` vector across `α ∈ [0.1, 0.9]` with no held-out tuning split.
- **Scoring definitions:** MRR uses the first same-scenario hit within top 10, while Recall@1/@5 measure query-level any-gold-hit rate rather than full relevant-document coverage.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## README Results, selected matched write-representation comparisons

Same underlying documents, queries and gold sets; enrichment adds indexed text without matching storage or write-time compute. MRR is 0–1; other columns are percentages.

390 total queries, 130 per bucket; shared scenario clusters mean queries are correlated.

| System | MRR@10 | Recall@1 % | Recall@5 % | Symptom Recall@5 % |
|---|---|---|---|---|
| bm25-plain | 0.678 | 58.7 | 79.7 | 60 |
| bm25-enriched | 0.783 | 70.3 | 89.7 | 83.8 |
| vector-plain | 0.565 | 46.7 | 69.7 | 39.2 |
| vector-enriched | 0.625 | 52.1 | 76.7 | 63.1 |

Locator: README Results, selected matched write-representation comparisons · [Source](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/README.md)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## README Results, selected enrichment-versus-fusion contrasts

The best α is selected on the same query set. MRR rises by 0.023, but Recall@5 does not improve and conceptual-bucket recall falls. The selected optimum is not a held-out generalization gain.

390 queries; identifier/conceptual each 130. No repeated-run or cluster-bootstrap intervals are reported.

| System | MRR@10 | Recall@5 % | Identifier Recall@5 % | Conceptual Recall@5 % |
|---|---|---|---|---|
| bm25-enriched | 0.783 | 89.7 | 99.2 | 86.2 |
| hybrid α=0.5 enriched | 0.801 | 90.5 | 99.2 | 86.9 |
| hybrid α=0.6 enriched | 0.806 | 89.7 | 99.2 | 84.6 |

Locator: README Results, selected enrichment-versus-fusion contrasts · [Source](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/README.md)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Results support BM25 write-enrichment gains on this synthetic corpus, not universal redundancy of embeddings or verified private-system cost claims.

- **Limitations & confounders:** Both enrichments and queries deliberately emphasize symptom vocabulary, all scenario siblings count as gold without human verification that each answers every query, regeneration is nondeterministic, and no stable embedding digest, full raw retrieval matrix, confidence intervals, or public latency table are supplied.
- **Narrative & caching caveats:** Although the README claims gains concentrate entirely in symptoms, conceptual Recall@5 also climbs from 79.2% to 86.2% while identifier recall dips from 100% to 99.2%; blind queries are hidden from document text rather than statistically independent (three queries share each scenario and generator), and the vector cache keys on filename and row count rather than content hash, risking stale vectors after same-length edits.
- **Remaining gap & next control:** Pair with LongMemEval or InMind on natural, scenario-held-out queries; compare write expansion, query expansion, and reranking under matched extra-token budgets alongside downstream answer utility and erroneous enrichment; cluster-bootstrap by scenario, tune `α` on a separate split, and store model digests with full rankings.
<!-- EVIDENCE:limitations:END -->
