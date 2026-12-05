# RAGCap-Bench: intermediate capabilities inside agentic RAG

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-10` · [Original source](https://arxiv.org/abs/2510.13910)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ragcap-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ragcap-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2025-10†` |
| **Core Focus** | Decomposes agentic RAG into intermediate capabilities and evaluates those capabilities independently of final-answer quality. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Iterative agentic search` · `Answer quality` · `Retrieval quality` · `Trajectory quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2510.13910) · [📊 Results JSON](../data/results/ragcap-bench.json) · [📚 Citations: 6](https://www.semanticscholar.org/paper/b8aa4af01192f66c0757553dec657f457d455ab6) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [DeepResearch Bench II](deepresearch-bench-ii.en.md) · [MERRIN](merrin.en.md) · [AgenticRAGTracer](agenticragtracer.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ragcap-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ragcap-bench-light.svg" />
  <img alt="RAGCap-Bench primary-track score comparison chart (Overall F1)" src="../assets/charts/ragcap-bench-light.svg" width="100%" />
</picture>

<sub>Overall F1 (%) · 42 recorded entries · 14 backbone models · Best recorded: 81.05% (Direct · DeepSeek-R1) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ragcap-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–6 and Appendices A–H (taxonomy, source datasets, error examples, generation/evaluation prompts, MCQ examples, and bare-prompt results); downstream figure values were not digitized.
- **Primary source:** [arXiv v1, 2025-10-15](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to end-to-end search benchmarks such as BrowseComp, RAGCap-Bench extracts intermediate context snapshots and uses multiple choice to probe planning, evidence selection, reasoning, and noise handling in isolation.
- **Measurement shift:** It diagnoses component judgment rather than replacing end-to-end completion rates over dynamic search trajectories.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

RAGCap-Bench isolates four intermediate agentic-RAG capabilities on fixed trajectory snapshots as its measurement object.

- **Measurement object & construction:** Using existing research queries and trajectories from WebThinker, HiRA, WebSailor, and WebDancer, the authors build 255 Chinese/English MCQs covering planning (convergent and divergent), evidence selection, grounded reasoning, and noise robustness (abstention and source reliability).
- **Distractors & gold labels:** GPT-4o, Qwen-Plus, and DeepSeek-V3 format prompts and craft error-guided distractors; unanimously solved easy items and malformed items are pruned, and experts determine gold labels via majority vote.
- **Task scope:** The main benchmark selects an option set from a supplied intermediate state rather than executing autonomous multi-turn search on the 255 items.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 3, 4, and Appendix Table 6 requires tracking the prompt variant, macro weighting, and scope of downstream validation.

- **Evaluation protocol & prompts:** Main Table 3 uses informative prompts with typical error examples, whereas Appendix Table 6 uses bare prompts. EM requires exact option-set match; F1 averages per item then within groups, and overall scores equally weight four capabilities rather than micro-averaging all 255 items.
- **Asymmetric metric coverage:** Divergent planning and noise abstention report only EM, so EM and F1 do not span identical subcomponents.
- **Downstream & process studies:** Downstream validation tests three Qwen3 sizes (8B/32B/235B) across WebThinker and HiRA on InfoDeepSeek and BrowseComp-Zh (capped at ten Google calls). Separately, those three models rate each step (1–10) of 500 WebThinker trajectories, correlating mean step ratings with final binary correctness without human process gold labels.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Two noise capabilities are not interchangeable

Percentages within each noise subgroup; exact subgroup counts are not printed in the main table for the 255-question benchmark. Abstention is a binary choice and reliability may be multi-select, so difficulty is not matched.

| Model | Noise-abstain EM | Noise-reliability EM | Noise-reliability F1 |
|---|---|---|---|
| GPT-4o | 97.3 | 10.0 | 65.96 |
| DeepSeek-R1 | 70.27 | 35.0 | 80.92 |

Source: Table 3, informative prompts · [Paper](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Error-example prompts can help overall but hurt a component

Same model and 255 questions, in percent; overall scores equally weight four capabilities and component columns average only their respective task types.

| Qwen3-235B prompt | Overall EM | Evidence-selection EM | Grounded-reasoning EM |
|---|---|---|---|
| Bare | 46.56 | 42.03 | 52.83 |
| Informative | 51.57 | 39.13 | 56.6 |

Source: Table 3 and Appendix F Table 6 · [Paper](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Process-rating correlation is not human agreement

Five hundred WebThinker trajectories; per-step 1–10 ratings are averaged within each trajectory and point-biserially correlated with final binary success. Correlation r is unitless; the paper reports p<0.05 without human process gold labels.

| Evaluator | Evidence rating vs outcome r | Reasoning rating vs outcome r |
|---|---|---|
| Qwen3-8B | 0.21 | 0.291 |
| Qwen3-235B | 0.528 | 0.338 |

Source: Table 4; Section 4.5 · [Paper](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Uneven component profiles:** GPT-4o achieves 97.3% noise-abstention EM yet only 10.0% exact source-reliability selection, separating refusal from reliability discrimination.
- **Mixed prompt effects:** Adding error examples raises Qwen3-235B overall EM (46.56 to 51.57) while reducing evidence-selection EM (42.03 to 39.13).
- **Correlation boundary:** The `r = 0.528` coefficient on 500 trajectories links model process ratings to final outcomes; it is neither human process-label agreement nor proof that MCQs replace end-to-end tests.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Multiple choice evaluates option recognition rather than plan synthesis or tool execution, with varying option counts across categories. Model-consensus pruning introduces model dependence, source benchmarks overlap downstream families, and the reliability rubric's normative rules (penalizing promotional company pages and user-upload sites) can downgrade valid primary sources.
- **Source discrepancies:** Prose claims evidence-extraction F1 generally exceeds 70% even though informative Qwen3-32B scores 62.97; downstream-surrogate claims rely on Figure 4 across three sizes and two harnesses without broad correlation CIs; expert majority-vote annotator counts and inter-annotator agreement are unreported.
- **Remaining gap & next control:** Causal diagnostic transfer on disjoint benchmarks remains unmeasured; next, intervene on intermediate modules over disjoint tasks with fixed backbones, matched budgets, and human evidence/answer audits.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [agenticragtracer](agenticragtracer.en.md) · [browsecomp-plus](browsecomp-plus.en.md)
