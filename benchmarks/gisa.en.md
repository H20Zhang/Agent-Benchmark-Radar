# GISA: web search can combine deterministic structured answers with complete human trajectories

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-02-06` · [Original source](https://arxiv.org/abs/2602.08543)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](gisa.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/gisa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-02-06†` |
| **Core Focus** | Evaluates general information-seeking assistants on human-authored stable and live web queries with structured answers and complete human search trajectories. |
| **Evaluation Facets** | `Reasoning-intensive retrieval` · `Iterative agentic search` · `Live and evolving corpora` · `Trajectory diagnosis` · `Web and live search` · `Databases and tables` · `Multi-source and heterogeneous data` · `Answer quality` · `Trajectory quality` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.08543) · [💻 Code](https://github.com/RUC-NLPIR/GISA) · [📦 Data](https://huggingface.co/datasets/RUC-NLPIR/GISA) · [📊 Results JSON](../data/results/gisa.json) · [📚 Citations: 7](https://www.semanticscholar.org/paper/85dbc02766ab1e47b63a4422e5392694fe31e49f) |
| **Related Benchmarks** | [MERRIN](merrin.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [MC-Search](mc-search.en.md) · [EvoBrowseComp](evobrowsecomp.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/gisa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/gisa-light.svg" />
  <img alt="GISA primary-track score comparison chart (Overall EM)" src="../assets/charts/gisa-light.svg" width="100%" />
</picture>

<sub>Overall EM (%) · 4 recorded entries · 1 backbone model · Best recorded: 19.3% (ReAct (thinking) / Claude Sonnet 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/gisa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–8 and Appendices A–C (data format, normalization, prompts, tool schema, and behavioral metric formulas); actual monthly live-update history was not verified.
- **Primary source:** [arXiv v1 — arXiv v1, 2026-02-09, as printed in PDF](https://arxiv.org/pdf/2602.08543v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Sitting between BrowseComp's short answers and DeepResearch Bench's long-report rubrics, GISA requires deterministically normalizable sets, lists, and tables.
- **Measurement shift:** Broad web information gathering becomes deterministically gradable while exposing how strongly whole-table exact match penalizes partial errors.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

GISA defines structured web information gathering—paired with human search trajectories—as its core measurement object.

- **Measurement object & construction:** Fifteen IR graduate annotators craft browsing-inspired tasks with explicit item, set, list, or table schemas and ordering constraints, solve them via Google while logging queries, SERPs, and clicks, and verify answer–trace consistency.
- **Filtering & split:** Items solved directly by `DeepSeek-V3.2` without reasoning or search are pruned, leaving 373 tasks (223 stable, 150 live).
- **Deterministic structured metrics:** TSV outputs undergo case, whitespace, and numeric normalization for whole-answer EM alongside set F1, list content F1, SequenceMatcher order score, and table row/cell F1; human traces act as process references rather than unique optimal paths.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 3 and 4 requires tracking answer-type counts, ReAct tool limits, and manual conversion steps for commercial products.

- **Evaluation protocol & tool limits:** The four types contain 22, 50, 48, and 253 tasks. ReAct retrieves top-10 Google Serper hits and reads pages via Jina, summarized by the same backbone in non-thinking mode, with a 30-call cap, 8,192 output tokens/step, and no parallel calls.
- **Commercial asymmetry:** Commercial systems operate under opaque budgets, and Google AI Mode outputs are manually converted to CSV, preventing direct ranking against ReAct baselines.
- **Scoring & maintenance note:** Answer grading is deterministic after normalization (no LLM answer judge), though page summaries remain model-dependent; monthly live-answer updates are promised but unverified.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Complete success and partial information quality

Scores are percentages; overall EM uses 373 tasks and table metrics use 253 tasks, with shared ReAct tools and a 30-call limit.

| Claude 4.5 Sonnet mode | Overall EM | Table EM | Table row F1 | Table cell F1 |
|---|---|---|---|---|
| Non-thinking | 16.36 | 9.49 | 47.85 | 63.71 |
| Thinking | 19.3 | 13.04 | 49.92 | 65.17 |

Source: Table 3 · [Paper](https://arxiv.org/pdf/2602.08543v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Higher scores need not require more calls or cost

Per-question means over 373 tasks; costs use historical paper prices and include model tokens for main reasoning and browse summaries, not current prices or necessarily total service cost.

| Claude 4.5 Sonnet mode | Search calls | Browse calls | Token cost USD |
|---|---|---|---|
| Non-thinking | 10.11 | 5.67 | 1.62 |
| Thinking | 7.57 | 4.63 | 1.37 |

Source: Tables 3–4 · [Paper](https://arxiv.org/pdf/2602.08543v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Whole-table EM diverges from cell-level extraction:** Claude 4.5 Sonnet thinking reaches 19.30% overall EM yet 65.17% table cell F1, separating strict schema completeness from partial fact recovery.
- **Thinking mode can reduce total spend:** Enabling thinking lifts overall EM (16.36% to 19.30%) while lowering estimated per-question token cost ($1.62 to $1.37) via fewer search and browse calls, refuting a blanket rule that reasoning always costs more; opaque commercial budgets and manual CSV conversion prevent pure backbone comparisons.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Lower live-subset scores do not prove contamination because content and difficulty also change; single-model no-search screening does not guarantee retrieval necessity for all models; 253/373 table dominance makes overall EM format-sensitive; human-trace similarity is correlational; and multi-label error breakdowns come from 50 failures rather than all tasks.
- **Source discrepancies:** The conclusion cites 18.23% best EM while abstract and Table 3 show 19.30%; Figure 5 lists 40 queries yet 8.90% and 22.22% are not multiples of 1/40; Appendix C's prose reverses the direction of its own Jaccard diversity formula; the claim that reasoning raises token cost has a direct Table 4 counterexample; and registry date 2026-02-06 differs from PDF date 2026-02-09.
- **Remaining gap & next control:** Format-repair sensitivity and snapshot-pinned comparisons remain unmeasured; next, pin answer dates and tool budgets, audit scores before and after format repair, and test deeper browsing via paired interventions.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [sgr-bench](sgr-bench.en.md) · [wandr](wandr.en.md)
