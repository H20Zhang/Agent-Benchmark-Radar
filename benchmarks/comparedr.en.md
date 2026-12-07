# CompareDR

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-22` · [Original source](https://arxiv.org/html/2611.29549v1)<br>
> **ChatGPT Deep Research · GPT-6 — CompareDR Total Score: 83.08** (highest Total and Evidence (86.09)); **LongCat-DeepResearch · LongCat — CompareDR Total Score: 82.62** (highest Reasoning (82.64) and Synthesis (78.79))<br>
> <sub>Table 3: all 40 bilingual CompareDR tasks (360 reports from 9 systems, 1,099 frozen human-reviewed criteria, all within-query report pairs judged in both orders by the GPT-5.5 medium hybrid evaluator) reporting Total Score (0–100). <em>Covers 40 queries and 80 human preference pairs across unmatched commercial/open deep-research systems, and system rank correlation drops to ρ=0.400 when switching the judge to Gemini 2.5 Pro.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](comparedr.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/comparedr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-11-22` |
| **Core Focus** | Combines task-specific pointwise audits with passage-linked pairwise comparisons and selective evidence verification across 40 bilingual tasks, 360 deep-research reports, and 80 blinded human preference pairs. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Trajectory diagnosis` · `Documents and corpora` · `Web and live search` · `Answer quality` · `Retrieval quality` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.29549v1) · [💻 Code](https://github.com/CompareDR/CompareDR) · [📊 Results JSON](../data/results/comparedr.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/c8dba320ac5db0e0ae3a447b0cc9e4fea995f242) |
| **Related Benchmarks** | [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [MC-Search](mc-search.en.md) · [DeepResearch Bench II](deepresearch-bench-ii.en.md) · [DRBench Pro](drbench-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/comparedr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/comparedr-light.svg" />
  <img alt="CompareDR primary-track score comparison chart (Total Score (0–100))" src="../assets/charts/comparedr-light.svg" width="100%" />
</picture>

<sub>Total Score (0–100) · 13 recorded entries · 6 backbone models · Best recorded: 83.08 (ChatGPT Deep Research · GPT-6 / GPT-6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/comparedr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary hybrid evaluation protocol (Section 3.4), benchmark composition Tables 1–2, system results Table 3, human-preference and revision-sensitivity Tables 4–5, component and cross-judge ablations Tables 6–8, and Limitations section, and verified the official GitHub repository. No experiment reproduction.

[arXiv:2611.29549v1](https://arxiv.org/html/2611.29549v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

CompareDR addresses a core limitation of single-report deep-research scoring—that scalar scores hide which evidence or analytical contributions make one report more useful than another—by jointly measuring **individual task fulfillment and comparative merit**.

- **Measurement object & construction:** The benchmark compiles 40 bilingual research tasks (20 Chinese, 20 English: 6 DRB-I, 22 DRB-II, 12 ResearchRubrics), 360 reports across nine deep-research systems, and 1,099 frozen human-reviewed criteria split into 776 **pointwise rubrics (PT)** (Responsiveness and core Evidence) and 323 **pairwise guidelines (PW)** (Evidence strength, Reasoning, Synthesis, Readability), paired with 80 blinded human preference pairs and 119 human-confirmed controlled revisions.
- **Compared to prior benchmarks:** Unlike single-report evaluators such as DeepResearch Bench (RACE) or coverage-tree scoring in DRBench Pro, CompareDR builds passage-linked claim/support graphs to surface concrete cross-report differences and triggers bounded selective verification on consequential claims. On the 119 controlled revisions (Table 5), CompareDR reaches 64.2% macro-F1 versus 37.8% for same-coverage pointwise grading and 40.8% for RACE.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Evaluation combines 1–5 pointwise scoring (mapped to 0–100) with order-swapped ordinal pairwise comparisons aggregated via a cumulative-logit Bradley–Terry model under a fixed judge.

- **Evaluation protocol & controls:** Default runs use GPT-5.5 medium with every report pair scored in both orders; selective verification checks cited URLs plus bounded supplementary search and feeds findings back without adding a separate score. On the 80 blinded human-annotated pairs (Table 4), CompareDR achieves 86.25% three-class agreement (69/80, Cohen's κ=0.746), outperforming Direct judging (83.75%), OpenRS (78.75%), and native source protocols (63.75%).
- **Cross-system & judge boundary:** The nine evaluated commercial and open deep-research products operate under unmatched search backends and compute budgets. Table 7's 20-query cross-judge test shows DeepSeek-v4.1-flash preserves GPT-5.5's exact system ranking (ρ=1.000), whereas Gemini 2.5 Pro drops to ρ=0.400 (15.29% strict reversals), demonstrating nontrivial judge sensitivity.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: all 40 bilingual CompareDR tasks (6 DRB-I, 22 DRB-II, 12 ResearchRubrics; 360 reports from 9 systems, 1,099 frozen human-reviewed criteria) evaluated by the GPT-5.5 medium hybrid framework (pointwise audit + order-swapped passage-graph pairwise comparison + selective verification); reports five dimensions and Total Score (0–100).

| System / Model | Responsiveness | Evidence | Reasoning | Synthesis | Readability | Total |
|---|---|---|---|---|---|---|
| ChatGPT Deep Research · GPT-6 | 93.07 | 86.09 | 74.83 | 73.74 | 72.35 | 83.08 |
| LongCat-DeepResearch · LongCat | 93.59 | 83.60 | 82.64 | 78.79 | 66.61 | 82.62 |
| Kimi Researcher · Kimi K3 | 90.88 | 76.55 | 70.19 | 67.04 | 74.52 | 78.86 |
| Claude Research · Claude Opus 5 | 86.74 | 69.58 | 52.03 | 57.61 | 45.33 | 66.93 |
| MiniMax Agent · MiniMax M3 | 84.41 | 60.85 | 47.33 | 46.19 | 57.63 | 64.46 |
| GPT Researcher · GPT-5.5 | 78.86 | 59.11 | 36.35 | 46.75 | 46.30 | 58.96 |
| DuMate Deep Research | 82.92 | 50.24 | 35.08 | 37.93 | 44.05 | 56.06 |
| Gemini Deep Research · Gemini 3.7 Flash | 81.25 | 46.11 | 35.51 | 27.73 | 33.42 | 51.22 |
| Qwen Deep Research · Qwen 3.8 Max | 70.18 | 39.60 | 16.05 | 14.22 | 12.44 | 38.45 |

ChatGPT Deep Research (GPT-6) leads overall at 83.08 and tops Evidence (86.09), with LongCat-DeepResearch close behind at 82.62 while leading Reasoning (82.64) and Synthesis (78.79). Kimi Researcher (78.86) achieves the highest Readability (74.52) yet trails LongCat by over 11 points in Reasoning and Synthesis, showing that polish alone does not equate to analytical merit.

[arXiv:2611.29549v1](https://arxiv.org/html/2611.29549v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

CompareDR establishes clear sensitivity advantages over purely pointwise report judges, yet modest query count, quadratic comparison scaling, and judge variance bound generalization.

- **Limitations & confounders:** Coverage is limited to 40 queries and 80 human preference pairs; revision tie thresholds are calibrated on the evaluated set with uneven dimension coverage (only 2 Responsiveness revisions); Table 6 shows removing selective verification leaves 80-pair human agreement unchanged at 86.25% (Δ=0.00), and audits note verification errors from inaccessible URLs or mismatched years; all-pairs evaluation scales quadratically with system count.
- **Remaining gap & next control:** Selective verification audits consequential claims rather than exhaustive sentence-level faithfulness, and system search/cost envelopes remain unmatched. Next controls should scale beyond 40 tasks, test sub-quadratic anchor-pair scheduling, and adopt cross-family judge ensembles.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.29549v1](https://arxiv.org/html/2611.29549v1) · [Official repository](https://github.com/CompareDR/CompareDR)
