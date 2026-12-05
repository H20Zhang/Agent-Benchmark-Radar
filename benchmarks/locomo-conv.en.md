# LoCoMo-Conv: separating query framing, evidence recall and response quality

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-03` · [Original source](https://arxiv.org/abs/2609.03467)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](locomo-conv.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/locomo-conv.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-09-03` |
| **Core Focus** | Recasts LoCoMo into dialog, implicit, counterfactual, and composed queries while separating source-evidence recall from conversational response quality. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.03467) · [💻 Code](https://github.com/MiuLab/LoCoMo-Conv) · [📦 Data](https://github.com/MiuLab/LoCoMo-Conv/tree/main/data) · [📊 Results JSON](../data/results/locomo-conv.json) · [📚 Citations: 6](https://www.semanticscholar.org/paper/c8f255f5fc741dc8e619b32d45a370be073e600f) |
| **Related Benchmarks** | [LoCoMo](locomo.en.md) · [LongMemEval](longmemeval.en.md) · [MemoryAgentBench](memoryagentbench.en.md) · [MPBench](mpbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/locomo-conv-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/locomo-conv-light.svg" />
  <img alt="LoCoMo-Conv primary-track score comparison chart (Dialog recall)" src="../assets/charts/locomo-conv-light.svg" width="100%" />
</picture>

<sub>Dialog recall · 15 recorded entries · 1 backbone model · Best recorded: 0.659 (AnchorMem / Gemma 4 31B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/locomo-conv.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read main Sections 1–8 and Appendices A–H, including all prompts, human questionnaires, qualitative cases and stochastic-source tables; PDF extraction checked for prompt availability. Read pinned README and complete retrieval/compute_retrieval_metrics.py at 1925e924c36e632283ea91f2212157829f4e0e45. No full result-cache audit or independent run.

[arXiv 2609.03467v2 (2026-09-22)](https://arxiv.org/html/2609.03467v2)

[Auxiliary material (checked 2026-09-30)](https://github.com/MiuLab/LoCoMo-Conv/blob/1925e924c36e632283ea91f2212157829f4e0e45/README.md)

[Auxiliary material (checked 2026-09-30)](https://github.com/MiuLab/LoCoMo-Conv/blob/1925e924c36e632283ea91f2212157829f4e0e45/retrieval/compute_retrieval_metrics.py)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

LoCoMo-Conv holds LoCoMo10 conversation histories fixed while rewriting user requests to separate query framing, source-snippet recall, and answer fact use.

- **Measurement object & rewrites:** Inherits LoCoMo10 dialogues, gold answers, and evidence IDs, rewriting queries into explicit first-person dialogue (1,986), implicit situations (1,986), counterfactual false premises (1,540 after excluding 446 unanswerable adversarial items), and composed requests (1,069 source-QA pairs with overlapping but nonidentical evidence); for example, turning an explicit hobby question into a situational advice request where the system must infer which stored fact is needed.
- **Compared to prior benchmarks:** Directly reuses LoCoMo data rather than offering a conceptual contrast only; unlike LoCoMo-Plus’s latent-constraint consistency, it retains exact answers and evidence IDs to measure source retrieval and fact use separately (not interchangeable dialogue-quality scores).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Five memory systems share one embedder and reader backbone, while memory-unit granularity and threshold adjustments leave effective text budgets unequal.

- **Evaluation protocol & unit differences:** All five systems use `all-MiniLM-L6-v2` and `gemma-4-31B-it` retrieving top-10 units (temperature 0, max 300 output tokens); AnchorMem chunks average 12.8 turns (unequal text budgets), and Memora’s default 0.4 threshold is disabled because it otherwise returns nothing on 42–71% of conversational queries.
- **Retrieval & response scoring:** Retrieval recall checks verbatim substrings or metadata `dia_id` coverage (not semantic preservation inside summaries); Dialog/Implicit score fact use at 0/0.5/1, counterfactuals score unaware/hedged/corrected, and composed queries score atomic-fact coverage; GPT-5.4-mini rewrites and primarily judges, while Claude-Opus-4.7 runs three-dimensional quality comparisons.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 4, selected retrieval-to-response contrasts

Scores are 0–1, with per-query recall averaging and partial-credit fact use. mem0 has higher implicit recall than AnchorMem but lower fact use; retrieved source IDs do not establish semantic preservation or use.

Published pools: 1986 dialog and 1986 implicit items. The inspected scorer aggregates processed cache records; exact completed per-row cache counts were not independently audited.

| System | Dialog recall | Implicit recall | Dialog fact use | Implicit fact use |
|---|---|---|---|---|
| AnchorMem | 0.659 | 0.368 | 0.598 | 0.364 |
| mem0 | 0.547 | 0.456 | 0.366 | 0.33 |
| Memora | 0.608 | 0.445 | 0.501 | 0.388 |

Locator: Table 4, selected retrieval-to-response contrasts · [Source](https://arxiv.org/html/2609.03467v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 4, selected query-rewriting effects

Same backbone/index; additional GPT-5.4-mini rewrites into 3–5 facets, searched separately and fused with RRF into ten results. Calls/candidates increase without matched-cost controls. Composed coverage differs from implicit fact-use scoring.

Published implicit pool 1986; composed release 1069 clusters. Main-table selected values are kept separate from Appendix H’s older 300-cluster sampling study.

| Configuration | Implicit recall | Implicit fact use | Composed recall | Composed coverage |
|---|---|---|---|---|
| AnchorMem baseline | 0.368 | 0.364 | 0.279 | 0.31 |
| AnchorMem + rewriting | 0.524 | 0.47 | 0.432 | 0.413 |
| mem0 baseline | 0.456 | 0.33 | 0.374 | 0.29 |
| mem0 + rewriting | 0.453 | 0.337 | 0.364 | 0.284 |

Locator: Table 4, selected query-rewriting effects · [Source](https://arxiv.org/html/2609.03467v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Appendix F Table 13, selected counterfactual prompt interventions

Identical top-ten memories with answer prompts changed; correction score is 0/0.5/1. Restating the user situation first hurts performance and citation selection recovers only part. This concerns the tested prompt, not all reasoning strategies.

1540 counterfactual items in the released pool; one greedy main run.

| System | Plain answer | Reasoning only | Reasoning + selection |
|---|---|---|---|
| AnchorMem | 0.653 | 0.49 | 0.523 |
| mem0 | 0.548 | 0.381 | 0.387 |

Locator: Appendix F Table 13, selected counterfactual prompt interventions · [Source](https://arxiv.org/html/2609.03467v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Appendix G Tables 15 and 18, selected human diagnostics

Three annotators, majority vote for categorical labels. The first row is a count; other rows are 0–1 proportions. Composed agreement is per-fact over 50 sampled items. Humans prefer oracle more often on relevance, so aggregate direction does not establish per-dimension CoT equivalence.

Sampling scopes appear in each row; validation covers subsets, not every generated rewrite.

| Check | Count or proportion | Sampled items |
|---|---|---|
| Implicit has no explicit question | 36 | 40 |
| Fact-use judge agreement | 0.72 | 50 |
| Counterfactual judge agreement | 0.76 | 50 |
| Composed judge agreement | 0.79 | 50 |
| Human relevance: CoT win | 0.12 | 50 |
| Human relevance: oracle win | 0.3 | 50 |

Locator: Appendix G Tables 15 and 18, selected human diagnostics · [Source](https://arxiv.org/html/2609.03467v2)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Conditioned diagnostic subsets, unequal judge views, and numerical discrepancies between main tables and appendices bound attribution and reproducibility.

- **Limitations & confounders:** Silent-grounding analysis inspects only 332 implicit items where oracle still omits the gold fact (not full-set prevalence); quality judging grades each response against its own visible memory while rewarding specific memory use; `supportive_memory` derives from successful CoT selections rather than independent human gold; and mem0–Memora gaps mix indexing, prompts, and retained content rather than isolating compression.
- **Discrepancies & scorer behavior:** Table 4 AnchorMem composed recall rises 0.279 → 0.432 (+15.3 pp) while prose states 14.7; Appendix H Table 20 uses the older 300 composed clusters with much lower scores (do not attach its 0.4-pp claim or SDs to the 1,069-cluster table); Appendix F’s 1,112 flips do not reconcile with 175–195 per system across five systems; the scorer skips missing caches and scores empty gold sets as zero; and small human samples plus shared source dialogues limit significance claims.
- **Remaining gap & next control:** Keep rewriting, memory-off, random-memory, and oracle controls under matched source items, backbones, and token budgets; audit semantic answer preservation inside summaries separately from `dia_id` recall; use common evidence views for human quality ratings; disclose completed per-row counts; and separate the 300-cluster variance study from expanded results.
<!-- EVIDENCE:limitations:END -->
