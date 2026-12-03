# WANDR: large-scale discovery, enrichment and record-level evidence verification

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-07-14` · [Original source](https://arxiv.org/abs/2608.14747)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](wandr.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/wandr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-07-14` |
| **Core Focus** | Live-web benchmark for wide-and-deep record collection with hierarchical tasks and reference-free record verification. |
| **Evaluation Facets** | `Live and evolving corpora` · `Web and live search` · `Code and research workspaces` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.14747) · [💻 Code](https://github.com/perplexityai/wandr) · [📊 Results JSON](../data/results/wandr.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/d8c31710779e097a4aecedee399ad29f3e511334) |
| **Related Benchmarks** | [LoHoSearch](lohosearch.en.md) · [LiveBrowseComp](livebrowsecomp.en.md) · [BrowseComp-Plus](browsecomp-plus.en.md) · [MERRIN](merrin.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/wandr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/wandr-light.svg" />
  <img alt="WANDR primary-track score comparison chart (Soft F1 (0–1))" src="../assets/charts/wandr-light.svg" width="100%" />
</picture>

<sub>Soft F1 (0–1) · 7 recorded entries · 2 backbone models · Best recorded: 0.363 F1 (Perplexity · high · Search as Code / GPT-5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/wandr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

Read all forty-five pages and Appendices A–J, including task creation/admission, identity resolution, scoring pseudocode and worked trees, costs, detailed failures, delivery ablations and RL caveats; visually checked Tables 3–4 and the page-41 scoring tree. No live research runs or refetching of benchmark evidence.

[arXiv 2608.14747v1 · 2026-08-14](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

WANDR frames large-scale web investigation as recursive entity-and-subtask trees scored via live-source verification at the record level.

- **Measurement object & construction:** Five hundred tasks abstract reusable shapes from de-identified product requests through author/critic loops, executability/difficulty filters, near-quota feasibility witnesses merged from 10–12 runs (not answer keys), sampled judge audits, and optional human sign-off; median quotas are 100 core members and 245 records, forming curated stress cases rather than random deployment traffic.
- **Entity trees & multiplicative scoring:** Leaf records pair identifying keys, URLs, excerpts, and structured claims (e.g., 70 companies each requiring appointment evidence plus listing status, totaling at least 140 aligned leaves rather than any 140 rows). Canonicalization and semantic deduplication align branches, and subtask scores multiply at shared keys so a missing branch can zero an entity.
- **Compared to prior benchmarks:** Compared to collection predecessors WideSearch and DeepWideSearch—which rely on cell/table checks and human gold sets—WANDR makes requirements recursive and replaces exhaustive enumeration with live-source verification. It complements DRACO’s report scoring, though its recall reflects quality-adjusted quota completion rather than recall over every qualifying real-world entity.

[Source](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

A shared GPT-5.4 verifier scores leaf records and aggregates them recursively, while the six evaluated production systems run once each under unmatched stacks.

- **Evaluation protocol & leaf verification:** GPT-5.4 runs at low effort for fetch triage/canonicalization, medium for judgment, and high for deduplication, with browser fallback for problematic pages. Full leaf credit requires a usable page, clear claim, faithful excerpts, valid identity, page-level satisfaction of all requirements, and excerpt-only proof; retrieval-only checks page satisfaction. Only confidence levels 2–3 enter scoring; lower-confidence leaves are omitted from precision yet can reduce quota recall.
- **Aggregation & run boundaries:** Soft precision averages supplied children; recall takes the worst duplicate-identity score, keeps top required distinct members, and zero-pads shortfalls; hard scoring thresholds incomplete scores to zero recursively while keeping subtask multiplication and dispatch averaging. F1 is computed per task then equally averaged (never reconstructed from mean precision/recall), and terminal failures after retries score zero in the 500-task denominator.

[Source](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Substantial losses remain in evidence quality and quota completion

One run per five hundred tasks, full verdict, zero-filled terminal errors and equal task weighting. Matching model names do not match system stacks. Costs are historical solver charges, latency excludes verification, and neither is current pricing or budget matching. Perplexity uses file sharing; the other two use sandbox files.

| System / main configuration | Completed / 500 | Soft F1 (0–1) | Hard F1 (0–1) | Solve cost (USD/task) | Median solve latency (min) |
| --- | --- | --- | --- | --- | --- |
| Perplexity / GPT-5.5 high / Search as Code | 500 | 0.363 | 0.133 | 5.20 | 14.9 |
| Anthropic / Opus 4.8 high / Managed Agents | 500 | 0.249 | 0.072 | 46.43 | 73.7 |
| OpenAI / GPT-5.5 high / Responses API | 499 | 0.121 | 0.035 | 0.50 | 8.6 |

Source location: Tables 3–5, PDF pp. 15–16 · [Source](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Higher effort does not uniformly help on the same forty-five tasks

Same forty-five scheduled tasks with each system’s selected delivery route. Perplexity xhigh completes 44/45; others 45/45, while scores/costs retain denominator forty-five. No repeat-run variance; identically named effort is not a common compute budget.

| System/effort | Soft F1 (0–1) | Hard F1 (0–1) | Solve cost (USD/task) |
| --- | --- | --- | --- |
| Perplexity / high | 0.397 | 0.156 | 4.75 |
| Perplexity / xhigh | 0.447 | 0.224 | 7.32 |
| OpenAI / high | 0.153 | 0.073 | 0.49 |
| OpenAI / xhigh | 0.127 | 0.060 | 0.74 |

Source location: Tables 6–7, PDF p. 18 · [Source](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

Leading scores align with programmable orchestration, yet shared fetch backends, metric nuances, and single-run designs prevent causal isolation.

- **Limitations & confounders:** Perplexity’s lead aligns with programmable fan-out, persistent candidate state, and quota backfilling, but mechanisms are not isolated and its solver shares the grader’s initial fetch backend. Live-page drift, missing dynamic content, and LLM identity/evidence judgments affect scores; best hard F1=0.133 averages member-based task scores rather than a 13.3% whole-task pass rate. Depth/volume covary with content difficulty, the 45-task delivery ablation uses independent stochastic runs, and the RL section reports no training gains.
- **Metric & date discrepancies:** Prose casually links hard precision to complete members, yet Appendix G zero-pads quotas only in recall (Appendix H’s Delhi case submits 1/2 required heritage sites and still gets hard/soft precision 1/1 versus recall 0/0.5). Headline scores cover all 500 tasks while diagnostics use smaller available-detail subsets (e.g., 350 for Parallel); the manuscript is dated July 16 and arXiv v1 August 14, distinct from the registry’s July 14 record date.
- **Remaining gap & next control:** Match model, search/fetch backend, cost, and token budget across paired repeated runs while toggling code orchestration, parallel search, explicit quota state, and backfilling. Freeze evidence snapshots for independent-fetcher and human audits, report quota completion, condition support, excerpt fidelity, and estimated real-set coverage separately, and test over-submission, alias padding, and cache artifacts.

[Source](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:limitations:END -->
