# RAG Collapse

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-22` · [Original source](https://arxiv.org/abs/2608.22118)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](rag-collapse.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/rag-collapse.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-22` |
| **Core Focus** | Diagnoses recursive retrieval feedback when model-authored sources displace independent evidence across rounds. |
| **Evaluation Facets** | `Relevance and recall` · `Corpus state and feedback` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.22118) · [📊 Results JSON](../data/results/rag-collapse.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/eba9ce0d2a0c0accc93c7518ead27c857f6ee44a) |
| **Related Benchmarks** | [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [KBGym / Training a Knowledge Base](kbgym.en.md) · [MC-Search](mc-search.en.md) · [MultiHop-RAG](multihop-rag.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/rag-collapse-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/rag-collapse-light.svg" />
  <img alt="RAG Collapse primary-track score comparison chart (Collapsed at end (%))" src="../assets/charts/rag-collapse-light.svg" width="100%" />
</picture>

<sub>Collapsed at end (%) ↓ · 10 recorded entries · 1 backbone model · Best recorded: 75.44% (Search (editorial, n=57) / GPT-5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/rag-collapse.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–17, all simulation definitions, metrics, results, mechanism analyses and limitations; appendices inspected: A.1–A.3 complete Replace One results; visual checks: Appendix Figures 29–31 inspected in rendered pages 34–36; other figures read with their detailed accompanying text/captions. Not performed: No raw-data rerun, human judge validation or real-web deployment measurement

[arXiv 2608.22118v1 — arXiv v1, margin 2026-08-22; title page 2026-08-25](https://arxiv.org/pdf/2608.22118v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to recursive-training model collapse, this protocol holds weights fixed and feeds answer-derived articles back into retrieval—extending single-turn QA evaluation to longitudinal diversity feedback without equating simulated collapse with real-web or factual degradation.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

RAG Collapse tests whether a weight-frozen model loses answer diversity when repeatedly retrieving articles expanded from its own outputs.

- **Measurement object & feedback modes:** Each round generates 10 answers, strips citations, and expands selected answers into substance-preserving articles using the same model. Replace All swaps all references each round, Replace One swaps one original reference per round, and Search appends one self-authored article to a pool keeping originals and retrieves 10 chunks.
- **Seed pool & scale:** Seed references scrape main text from January 2026 ChatGPT or Google AI Overview citations with URLs hidden and order shuffled; the study spans 1,019 unique questions and 1,528 simulations, primarily entity comparisons and open-ended advice.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Feedback mechanisms differ in round caps, context units, and model coverage, while collapse relies on sampled pairwise LLM judging.

- **Evaluation protocol & models:** Caps are 10 rounds for Replace All (10 articles/round), 20 for Replace One (1 article), and 30 for Search (1 article). Tasks require ≥5 references; replacement keeps ≤10 longest sources with model-selected excerpts, whereas Search indexes full text via OpenAI vector stores default chunking (exact chunker/embedding versions unspecified). Temperature stays 1.0; GPT-5.2 Chat runs main contrasts, GPT-5.2 runs larger Search sets, Gemini 3 Pro and Claude Sonnet 4.5 run Replace One only, mostly one simulation per question.
- **Collapse metrics & early stopping:** GPT-5.2 judges paraphrases, extracts entities, and rates quality, sampling 10 of 45 answer pairs per round. Entity collapse requires identical entity sets across all 10 answers; editorial collapse requires all 10 sampled pairs to be paraphrases; large runs stop early after four consecutive 100%-same-answer rounds.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Three feedback mechanisms within one model

GPT-5.2 Chat, ten answers per round. Entity collapse requires identical sets; editorial collapse requires all ten sampled pairs to be equivalent. Round caps and context units differ, preventing a single matched-budget treatment interpretation. Start precedes added self-authored articles.

| Simulation / question type | Questions | Collapsed at start percent | Collapsed at end percent |
|---|---|---|---|
| Replace All / entity | 101 | 2.97 | 88.12 |
| Replace One / entity | 101 | 2.97 | 88.12 |
| Search / entity | 101 | 1.98 | 77.23 |
| Search / editorial | 57 | 31.58 | 75.44 |

Source: Table 3; Sections 8–9.2 · [Paper](https://arxiv.org/pdf/2608.22118v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Larger Search simulations on additional questions

GPT-5.2 rather than the Chat variant; at most thirty rounds with early stopping after four fully same-answer rounds. One simulation per question, definitions as above; this is not a paired model-version comparison.

| Question type | Questions | Collapsed at start percent | Collapsed at end percent |
|---|---|---|---|
| Entity | 742 | 7.01 | 73.85 |
| Editorial | 102 | 7.84 | 83.33 |

Source: Table 3; Section 9.4 · [Paper](https://arxiv.org/pdf/2608.22118v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

High terminal collapse and self-citation rates reveal closed-loop feedback risk without establishing real-web probabilities or pure causal attribution.

- **Headline & single-article scope:** The 79.6% figure (1,216/1,528) aggregates terminal collapse across heterogeneous simulations—neither a unique-question rate, a net-over-baseline increase, nor a real-internet probability. Round-2 Replace One reaching 22.8% after one self-authored article demonstrates risk under this intervention rather than inevitability from any single article.
- **Self-authorship association:** Across 193 quality-matched references, self-authored citation hits 38.2% vs. 13.3% for originals, yet the eight-variable regression’s +0.26 coefficient remains a conditional association subject to answer-directness, style, or unmeasured-quality confounds.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Closed-pool injection, marketing-keyword sampling, and sampled-pair metrics limit external validity.

- **Limitations & confounders:** Simulations add same-question derivatives without fresh human/independent inflow (replacement forces self-authored text into context; Search competes in a finite pool). Marketing-related queries and search/reference filters narrow representativeness, factual consensus legitimately lowers diversity, and real multi-turn search, cross-model recursion, deduplication mitigations, and repeated seeds remain largely untested.
- **Definitions & date notes:** The PDF margin (Aug 22) and title page (Aug 25) both belong to v1. “100% same-answer” inspects 10 sampled pairs out of 45 rather than proving full-distribution degeneracy; Section 9.3’s cross-model comparison uses a 41-entity/45-editorial intersection with differing seed sources; claiming seed contamination is strictly conservative is untested, and AI-source shares rely on unverified GPTZero predictions.
- **Remaining gap & next control:** Retain ongoing external human inflow, separate style from answer substance, use blinded humans for equivalence and factual audits, and repeat across retrievers and seeds while reporting diversity alongside correctness.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [snapshot-compatibility-audit](snapshot-compatibility-audit.en.md) · [kbgym](kbgym.en.md)
