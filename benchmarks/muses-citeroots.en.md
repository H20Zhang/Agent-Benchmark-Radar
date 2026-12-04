# MUSES / CiteRoots

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-31` · [Original source](https://arxiv.org/abs/2609.00313)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](muses-citeroots.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/muses-citeroots.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-31` |
| **Core Focus** | Tests prospective literature retrieval from an author’s prior work, separating later citations, unfamiliar sources, rhetorical roots and author-endorsed inspiration. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.00313) · [📊 Results JSON](../data/results/muses-citeroots.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/48db3a0d3112b6bca44d34bf2659d221c8da530d) |
| **Related Benchmarks** | [BEIR](beir.en.md) · [KILT](kilt.en.md) · [RGB](rgb.en.md) · [BRIGHT](bright.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/muses-citeroots-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/muses-citeroots-light.svg" />
  <img alt="MUSES / CiteRoots primary-track score comparison chart (CiteNext Hit@100)" src="../assets/charts/muses-citeroots-light.svg" width="100%" />
</picture>

<sub>CiteNext Hit@100 · 6 recorded entries · Best recorded: 0.534 Hit@100 (MC-SPECTER2 K=16 / specter2_base) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/muses-citeroots.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–5, prospective contract, familiarity/function axes, all comparisons and limitations; appendices inspected: A–D, complete release funnel, rhetorical taxonomy/prompt/human guide/distillation, endorsement outreach and training/reranking recipes. Not performed: No release-code audit; incompatible cohort/ceiling statements remain unresolved

[arXiv 2609.00313v1 — arXiv 2609.00313v1; PDF margin 2026-08-31](https://arxiv.org/pdf/2609.00313v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to SAGE and AutoResearchBench—which retrieve from explicit current requests—MUSES predicts unwritten future citations from prior author trajectories while stratifying citation behavior, local rhetoric, and author endorsement; it adds prospective discovery and familiarity control, though shifting cohorts across tiers require separate interpretation.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

MUSES and CiteRoots frame prospective citation prediction from author publication histories across familiarity and functional layers.

- **Measurement object & scale:** Last-author trajectories from S2ORC (2026-03-10) predict which existing papers enter a subsequent bibliography given pre-time-t history. A fixed 2,330,779-paper pool is filtered per instance to publication ≤ t, and 1,038,780 instances split author-disjointly at career midpoints into 687,624 train / 182,543 val / 168,613 test.
- **Familiarity & function tiers:** CiteNext includes all future citations, CiteNew removes previously cited works, and CiteNew-Isolated also removes 5-year coauthor-exposure targets. CiteRoots separates local rhetorical roles (3 of 6 roles—theoretical foundation, method extension, generative motivation—count as roots, making a paper edge positive if ≥1 linked passage is a root) from retrospective author-confirmed inspiration.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Retrieval receives only historical titles and abstracts, while scoring separates any-hit rates, distilled rhetorical labels, and the narrowed author-endorsed cohort.

- **Evaluation protocol & models:** Inputs exclude future text, bibliographies, and author replies. MC-SPECTER2 encodes history with unfine-tuned `specter2_base`, clusters into K=16, and scores candidates by max centroid cosine (~48 A100-80GB hours for pool encoding); BM25 uses Pyserini (k1=0.9, b=0.4). BGE trains 3 epochs, the sequence model 5; both rerankers start from MC top-1,000, with greedy Qwen2.5-14B scoring 20 candidates per page and merging within-page ranks.
- **Metrics & label provenance:** Hit@k measures hitting at least one target rather than target recall. GPT-5.4-mini (medium) serves as rhetorical teacher distilled into Qwen3-8B for release labels (teacher κ=0.896 does not automatically validate all student labels); author endorsement narrows from 1,518 pairs/753 papers to 402 in-pool pairs/134 papers (145 habitual, 257 novel).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Retrieval under familiarity restrictions

Denominators are 168,613/167,568/166,180 author–paper instances. Zero-to-one any-hit rates use the fixed 2,330,779 pool with time filtering. Empty-target removal slightly changes cohorts across tiers; these are not citation-count recall.

| Retriever | CiteNext Hit@100 | CiteNew Hit@100 | Isolated Hit@100 |
|---|---|---|---|
| BM25 | 0.307 | 0.248 | 0.217 |
| Single-centroid SPECTER2 | 0.447 | 0.347 | 0.296 |
| MC-SPECTER2 K=16 | 0.534 | 0.424 | 0.366 |

Source: Table 1 · [Paper](https://arxiv.org/pdf/2609.00313v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Endorsed-cohort multi-centroid gains are not uniform

402 endorsed target pairs across 134 papers, including 145 habitual and 257 novel pairs; all metrics zero-to-one. Do not mix this with the body’s 0.171 on novel pairs only. K16 leads Hit@100, while K8 has higher Hit@1000 and single-centroid higher MRR.

| History retriever | Hit@10 | Hit@100 | Hit@1000 | MRR |
|---|---|---|---|---|
| Single centroid | 0.102 | 0.201 | 0.346 | 0.051 |
| Multi centroid K=8 | 0.109 | 0.234 | 0.376 | 0.044 |
| Multi centroid K=16 | 0.122 | 0.251 | 0.371 | 0.046 |

Source: Table 14 · [Paper](https://arxiv.org/pdf/2609.00313v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

The drop across functional tiers mixes changing cohorts and scoring units, and local rhetoric diverges sharply from author endorsement.

- **Shifting cohorts:** MC Hit@100 moves from 0.424 (broad CiteNew) to 0.205 (rhetorical CiteNew) and 0.171 (novel endorsed pairs), yet cohorts and units shift at each step—so the 3.1-fold drop is not a controlled same-question intervention.
- **Construct & negative-label gaps:** Last-author history proxies public citing rather than full reading or inspiration; teacher agreement is κ=0.896 with human rhetoric but κ=0.037 with endorsement, and because unselected items are not negatives, endorsement-recovery negative provenance and denominators need clarification.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Temporal filtering does not rule out encoder pretraining leakage, and several cohort, ceiling, and reranker figures conflict across tables.

- **Limitations & confounders:** Candidate-date filtering does not prove pretrained encoders never saw future citation links (temporal truncation of global citation counts/coauthor edges needs verification), career-midpoint splits differ from year splits, and last-author norms vary by field. Voluntary author responses miss uncited/conversational inspiration, and the 1,900-context human audit must stay separate from the 1,202-context model-selection subset.
- **Internal discrepancies:** The abstract cites ~140K test instances vs. Table 4’s 168,613/167,568/166,180; the functional climb switches from ~167K broad instances to 5,702/4,483 rhetorical instances and 257/402 endorsed pairs. Table 10’s 47.8% “unsolved by all” at K=1,000 (implying 52.2% union hit) conflicts with Table 15’s 67.6% single-MC CiteNext hit; 13.8 mean targets vs. 0.0405 density use mismatched denominators; reranker h@1000 falls far below MC top-1,000 without explaining output truncation, and focal-paper vs. next-paper time alignment needs code verification.
- **Remaining gap & next control:** Run matched-question/target-count nested comparisons, publish eight-method audit scope, reranker output lengths, and temporal edge filtering, and validate on independent author endorsements.
<!-- EVIDENCE:limitations:END -->
