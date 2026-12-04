# Snapshot Compatibility Audit

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-24` · [Original source](https://arxiv.org/abs/2608.22856)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](snapshot-compatibility-audit.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/snapshot-compatibility-audit.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-24` |
| **Core Focus** | Audits answer compatibility across nested corpus snapshots while subtracting within-snapshot stochastic disagreement. |
| **Evaluation Facets** | `Relevance and recall` · `Live and evolving corpora` · `Trajectory diagnosis` · `Corpus state and feedback` · `Reliability and robustness` · `Documents and corpora` · `Web and live search` · `Databases and tables` · `Answer quality` · `Retrieval quality` · `Robustness and safety` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.22856) · [📊 Results JSON](../data/results/snapshot-compatibility-audit.json) · [📚 Citations: 4](https://www.semanticscholar.org/paper/b57acad4dcfb773ba69da1f92b72cdb595b36f03) |
| **Related Benchmarks** | [KBGym / Training a Knowledge Base](kbgym.en.md) · [RAG Collapse](rag-collapse.en.md) · [AgenticRAGTracer](agenticragtracer.en.md) · [MC-Search](mc-search.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/snapshot-compatibility-audit-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/snapshot-compatibility-audit-light.svg" />
  <img alt="Snapshot Compatibility Audit primary-track score comparison chart (Excess answer churn (pp))" src="../assets/charts/snapshot-compatibility-audit-light.svg" width="100%" />
</picture>

<sub>Excess answer churn (pp) ↓ · 14 recorded entries · 2 backbone models · Best recorded: 8.75 pp (DeepResearchGym RAG (NQ-100 subset) / DeepSeek-V4-Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/snapshot-compatibility-audit.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Complete Sections 1–7, equations 1–8, all results tables/figures and ethical/validity discussion; appendices inspected: No separate appendices; detailed prompts and ledgers are artifact references rather than printed templates. Not performed: No artifact verification, semantic relabeling or experiment rerun

[arXiv v1, 2026-08-24](https://arxiv.org/pdf/2608.22856v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to controlled-noise tests like RGB and accuracy-only corpus-scaling studies, this audit shifts corpus access while explicitly subtracting within-state repeat noise—adding behavioral compatibility to show answer distributions can move even when net utility barely shifts.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

This audit tests whether a fixed single-turn retriever-generator preserves its answers across a corpus-snapshot change after subtracting baseline repeat noise.

- **Measurement object & statistic:** Each question gets two independent generations per endpoint; averaging the two within-snapshot similarities (w) minus the four cross-snapshot similarities (c) yields excess answer churn D—an agreement gap rather than a fraction of changed questions.
- **Co-primary kernels & strict flips:** Normalized exact equality and blinded semantic equivalence serve as co-primary kernels (under exact equality population D equals half the squared distribution difference, whereas semantic judgments are not guaranteed positive-semidefinite or transitive and cannot automatically be read as MMD). Post-hoc strict flips require semantic agreement within each endpoint and disagreement across all four cross pairs.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

The study pins nested FineWeb shards and single-turn inference under a two-stage blind-judgment then gold-unlock scoring workflow.

- **Evaluation protocol & retrieval:** Confirmatory NQ draws 400 hash-selected questions (excluding 2,400 dev IDs) and supportive TriviaQA independently uses 200. DeepResearchGym exposes nested FineWeb prefixes of 0, 1, 3, and 7 shards, retrieving 8 documents per nonzero state (≤1,200 whitespace-compacted characters each)—neither an iterative agent nor a real temporal refresh.
- **Generation & judging rules:** Main deepseek-v4-flash runs as independent singleton sessions via a Claude CLI DeepSeek adapter (low effort, no tools/session state, 512 UTF-8 byte cap; provider-default temperature/top-p unset and unrecorded). A blind semantic judge labels all 28 pairs of 8 anonymous answers before unlocking gold for EM/F1; 50,000 question-cluster bootstraps require exact D ≥ 3 pp and positive one-sided 95% lower bounds on both kernels.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Excess churn after repeat-noise subtraction

NQ has four hundred questions, TriviaQA two hundred; deepseek-v4-flash, one-to-seven shards, two independent generations per state and fifty thousand question-cluster bootstrap draws. Agreement columns are percentages; differences and intervals are percentage points. TriviaQA is supportive and unpooled.

| Study / kernel | Within agreement percent | Cross agreement percent | Excess churn pp | 95% two-sided CI pp |
|---|---|---|---|---|
| NQ / exact | 25.25 | 18.813 | 6.438 | [4.188, 8.750] |
| NQ / semantic | 89.125 | 78.875 | 10.25 | [7.188, 13.438] |
| TriviaQA / semantic | 96.75 | 94.625 | 2.125 | [0.125, 4.500] |

Source: Table 2 · [Paper](https://arxiv.org/pdf/2608.22856v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Small utility changes can hide answer changes

EM averages normalized exact matches over two answers; changes/churn are percentage points. Strict flips count questions and are post-hoc diagnostics. V4-Pro is a post-hoc joint same-family model/serving change; its EM-change interval [−2.00,8.50] does not establish significant improvement.

| Study / generator | Questions | EM change pp | Semantic excess churn pp | Strict semantic flips |
|---|---|---|---|---|
| NQ / V4-Flash | 400 | -1.5 | 10.25 | 40/400 |
| TriviaQA / V4-Flash | 200 | 1.25 | 2.125 | 5/200 |
| NQ subset / V4-Pro | 100 | 3.0 | 8.75 | 6/100 |

Source: Sections 5.2–5.4; Table 4 · [Paper](https://arxiv.org/pdf/2608.22856v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Small net EM shifts conceal offsetting flips and EM-invisible semantic switches, though churn itself does not equate to harm.

- **Noise-corrected churn:** NQ cross-state semantic disagreement is 21.125%, while within-state repeat disagreement is already 10.875%, leaving 10.250 pp excess churn—justifying neither attributing all 21.125% to expansion nor reading 10.25% as a deterministic changed-question share.
- **Hidden switches under EM:** Net EM drops only 1.50 pp because 46 match-to-nonmatch and 34 reverse shifts cancel across 800 matched pairs, while 155 pairs switch between distinct EM-nonmatching answers; strict semantic flips hit 40/400 (35 with all four outputs EM-nonmatching, invisible to EM). Because changes mix improvements, aliases, ambiguity, and errors, churn is not automatically harmful or release-blocking.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

One shard path, minimal repetition, and unrecorded serving defaults bound causal and production transfer.

- **Limitations & confounders:** A single fixed shard path confounds scale with added-document identity/ranking, two repeats provide minimal identifiability rather than precise per-item distributions, and bootstraps capture only question sampling. Retrieval EM trails closed-book EM across every main-study scale (not an optimized production stack), EM nonmatches need not be wrong, and semantic judging lacks human validation.
- **Reporting gaps & ablation bounds:** No decisive numerical conflict appears in the main tables, but provider-default temperature/top-p, absolute shard counts, and full retriever configs are omitted (blocking a universal 7× scale claim). The 50-item second-model judge check is not human validation and omits raw traces, while V4-Pro simultaneously alters generator, serving interface, and judge packet size (4 vs. 8 answers).
- **Remaining gap & next control:** Randomize multiple corpus paths, collect more repeats with recorded decoding controls, replicate across model families and real temporal refreshes, and run human audits of factual and operational risks on high-impact flips.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [crag](crag.en.md) · [rag-collapse](rag-collapse.en.md)
