# LoHoSearch: long-horizon search with large candidate sets and complex constraints

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-06-11` · [Original source](https://arxiv.org/abs/2606.12837)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](lohosearch.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/lohosearch.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-06-11†` |
| **Core Focus** | Evaluates long-horizon web search on questions constructed to have large candidate spaces and structurally complex constraint graphs. |
| **Evaluation Facets** | `Reasoning-intensive retrieval` · `Live and evolving corpora` · `Web and live search` · `Code and research workspaces` · `Deterministic metric` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.12837) · [📦 Data](https://huggingface.co/datasets/meituan-longcat/LoHoSearch) · [📊 Results JSON](../data/results/lohosearch.json) · [📚 Citations: 10](https://www.semanticscholar.org/paper/744f895e1aa9a6c1f919ac6d37beb03ca2424056) |
| **Related Benchmarks** | [LiveBrowseComp](livebrowsecomp.en.md) · [BrowseComp](browsecomp.en.md) · [WANDR](wandr.en.md) · [MERRIN](merrin.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lohosearch-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lohosearch-light.svg" />
  <img alt="LoHoSearch primary-track score comparison chart (Mean two-judge accuracy (%))" src="../assets/charts/lohosearch-light.svg" width="100%" />
</picture>

<sub>Mean two-judge accuracy (%) · 6 recorded entries · 3 backbone models · Best recorded: 34.74% (Direct · GPT-5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/lohosearch.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

- **Checked scope:** Complete substantive v2 text, limitations, and Appendices A–D (graph construction, filtering, calibration formula, full prompt/tool definitions, and both case studies); Tables 2–3 visually checked.
- **Primary source:** [arXiv 2606.12837v2 · 2026-06-17](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

LoHoSearch defines large-candidate-space intersection, cyclic graph-constraint search, and long-horizon context management as its core measurement object.

- **Measurement object & construction:** A graph of ~7.62M English Wikipedia entities and 265M directed hyperlink edges seeds low-popularity entities with large relation-specific candidate pools. Tree items intersect constraints for a unique target while graph items add cycles and cross-constraints (up to 10 entities); `DeepSeek-V3.2` verbalizes obfuscated structures and assists validation/difficulty screening, yielding 544 tasks (282 tree, 262 graph) across 11 categories.
- **Search task profile:** Agents must prune candidates across linked attributes (e.g., album, singers, producers) and return a single entity with confidence rather than stopping at a locally matching candidate.
- **Compared to prior benchmarks:** Directly contrasting BrowseComp, LoHoSearch replaces hand-crafted web puzzles with graph-controlled candidate spaces and structural constraints; it is not a recency benchmark and complements rather than replaces LiveBrowseComp.

[Source](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Interpreting Tables 2 and 3 requires pinning the dual-judge averaging protocol, the 80%-context management triggers, and undisclosed global call limits.

- **Evaluation protocol & tools:** Shared search/browse tools allow up to five queries and three page reads per call at `temperature = 1.0`, with a 200K context split into 184K input and 16K output and official default reasoning settings; global call caps, wall-clock timeouts, and repeat counts are unspecified.
- **Judges & calibration:** Accuracy averages independent scores from `GPT-4.1` (BrowseComp prompt) and `Qwen2.5-32B` (SimpleQA prompt) rather than requiring consensus; ECE uses five equal-width bins, with missing confidence values adding noise.
- **Context management:** Summary or discard triggers above 80% context usage, and `Verify` checks constraints pre-submission without equalizing total compute.

[Source](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected model scores and calibration error

All 544 v2 questions; each judge uses question-level accuracy and the two values are averaged. Lower ECE is better, with missing-confidence handling incompletely specified. Reasoning modes differ rather than matching inference compute.

| Model | Mean two-judge accuracy (%) | ECE (%) |
| --- | --- | --- |
| GPT-5.5 | 34.74 | 48 |
| Claude-Opus-4.6 | 15.62 | 31 |
| DeepSeek-V4-Flash | 10.02 | 48 |

Source location: Table 2, p. 5; Appendix A, pp. 10–11 · [Source](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Context interventions with DeepSeek-V4-Flash fixed

544 questions with the same backbone/tools; history is managed above 80% context use. Verify additionally checks conditions before submission, without equalized realized compute. Three selected strategies; the gain is 6.80 percentage points, not a 6.8% relative increase.

| Strategy | LoHoSearch accuracy (%) |
| --- | --- |
| Baseline | 10.02 |
| Summary | 11.31 |
| Discard-all + Verify | 16.82 |

Source location: Table 3, p. 5; Section 3.3, p. 6 · [Source](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

- **What the evidence supports & boundaries:** Fixed-backbone context tests show `Discard-all + Verify` gains 6.80 pp (10.02% to 16.82%), supporting specific management bundles rather than raw window scaling; graph vs. tree difficulty co-varies with entity/edge count; the 35 → 61 tool-call rise reflects correct traces only; and 16-sample `pass@16` (38.3%) vs. confidence selection (24.6%) separates coverage from deployable selection.
- **Limitations & source discrepancies:** Single-family DeepSeek difficulty filtering, English Wikipedia grounding, and incomplete uniqueness (humans could not exclude alternatives on 29.2% of items, so in-graph uniqueness is not open-world uniqueness) bound generalization; this note tracks June 17 v2 rather than the unverified June 11 release; "6.8% gain" is 6.80 pp; and Table 2 marks GPT-5.5 and Claude as non-reasoning while most others use reasoning, with service instability and refusals affecting selected rows.
- **Remaining gap & next control:** Orthogonal candidate-size vs. constraint-density controls and budget-matched context ablations remain unmeasured; next, freeze tasks, vary candidate counts and constraint density independently, match total tokens/calls across summaries, explicit candidate state, and verification, add human-confirmed alternatives and independent judges, and report full-run costs, failures, selection rules, and calibration.

[Source](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:limitations:END -->
