# SGR-Bench: retrieval state and structured answers on specialist portals

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2026-05 · paper v1` · [Original source](https://arxiv.org/html/2605.22219v1)<br>
> **GPT-5.5 / CLI agent — Overall Item-F1: 66.18%**; **GPT-5.5 / CLI agent — Overall Row-F1: 43.37%**<br>
> <sub>Best configuration in Tables 2–3 on 100 tasks; item and full-row F1 remain separate metrics. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](sgr-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/sgr-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-05†` |
| **Core Focus** | Benchmarks search agents when answer-bearing evidence appears only after the agent establishes the correct site-specific retrieval state. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Web and live search` · `Answer quality` · `Retrieval quality` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.22219) · [📦 Data](https://huggingface.co/datasets/PKUAIWeb/SGR-BENCH) · [📊 Results JSON](../data/results/sgr-bench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/3f6def10f5444e66469fd5cd5d81800344096e53) |
| **Related Benchmarks** | [MERRIN](merrin.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [DeepResearch Bench II](deepresearch-bench-ii.en.md) · [LiveBrowseComp](livebrowsecomp.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/sgr-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/sgr-bench-light.svg" />
  <img alt="SGR-Bench primary-track score comparison chart (Item-F1)" src="../assets/charts/sgr-bench-light.svg" width="100%" />
</picture>

<sub>Item-F1 (%) · 22 recorded entries · 8 backbone models · Best recorded: 66.18% (Direct · GPT-5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/sgr-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

- **Checked scope:** Main Sections 1–5 and Appendices A–K (metric formulas, tool restrictions, six cases, error analyses, and output-cardinality analysis); Table 3 visually checked. References are excluded from experimental evidence.
- **Primary source:** [arXiv 2605.22219v1 · 2026-05-21](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

SGR-Bench pairs specialist-portal retrieval-state control with ordered-table extraction as its joint measurement object.

- **Measurement object & construction:** The 100 tasks encode 50 underlying problems under paired formulations (one explicit about retrieval constraints, one goal-oriented), sharing target site, reference answer, and ordered-table schema across six source families and 12 public data ecosystems.
- **Site selection & filtering:** Sites come from Wikipedia external links prioritized with Qwen-Plus; ChatGPT-5.2 Pro assists drafting before human solving, state-necessity, and shortcut checks. Retaining items with partial baseline progress conditions the distribution on that baseline (e.g., altering `medical OR doctor` to `medical bills OR doctors` yields plausible records for the wrong cohort).
- **Compared to prior benchmarks:** Relative to BrowseComp's evidence discovery, SGR-Bench requires configuring portal filters, hierarchies, and scope to recover structured rows; unlike general web-action suites, the endpoint remains information extraction rather than arbitrary site mutations.

[Source](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Interpreting SGR-Bench requires tracking the CLI evaluation protocol, normalization rules, and separate structured-output metrics.

- **Evaluation protocol & controls:** Eight CLI systems are restricted to Serper search, webpage fetching, and PDF reading in isolated sessions at medium effort, with a 6,000-second timeout and 3,000-second stall cap. Commercial products tested manually via web UIs are not protocol-matched.
- **Deterministic scoring:** Reviewer-defined alias, date, and unit canonicalization precedes scoring without filling missing values or repairing errors. Item-F1 scores fields, Row-F1 scores complete rows, and P.O.A. evaluates pairwise order over shared rows (zero if fewer than two match).
- **Aggregation note:** Overall scores average across tasks rather than reporting binary task pass rates; repeat counts and variance are incompletely reported.

[Source](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected CLI results on the complete task set

Macro averages over 100 task formulations representing fifty paired problems; controlled external retrieval tools and 6,000-second caps, but different CLIs/models. These are system scores, not model-only rankings under an identical controller.

| System | Item-F1 (%) | Row-F1 (%) | P.O.A. (%) |
| --- | --- | --- | --- |
| GPT-5.5 / Codex CLI | 66.18 | 43.37 | 90.40 |
| GLM-5.1 / Claude Code | 65.64 | 33.32 | 87.25 |
| Claude Opus 4.7 / Claude Code | 61.38 | 38.51 | 81.31 |

Source location: Table 3, p. 18; Table 2, p. 8; Appendix C, pp. 16–17 · [Source](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Selected primary causes in audited failures

Denominator: 156 analyzable failed trajectories, not all tasks or systems; eight CLI models × twenty-two aligned slots produce 176 runs, with twenty classified as correct. Each failure has one primary label; three of six categories are selected here.

| Cause | Failures | Share of failures (%) |
| --- | --- | --- |
| Retrieval-scope drift | 58 | 37.2 |
| Criterion mismatch | 43 | 27.6 |
| Final answer composition | 16 | 10.3 |

Source location: Appendices G–H, Table 4, pp. 20–21 · [Source](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

- **What the evidence supports:** Large gaps between Item-F1 and Row-F1 (e.g., 66.18% vs. 43.37% for GPT-5.5) motivate row-bound constraint evaluation, though F1 gaps alone do not establish state control as the sole causal bottleneck.
- **Limitations & confounders:** The manual failure audit covers 22 slots × 8 models (176 runs, 156 failures), assigning one earliest unrecoverable cause while excluding commercial systems and vulnerability databases; public-site selection, assisted drafting, modest scale, and unreleased batch runners and trajectory logs limit generalization and reproduction.
- **Controller mismatch & source discrepancies:** GPT-5.5 runs on Codex CLI whereas others use Claude Code; the claim that explicit guidance significantly lowers difficulty overreaches (some models score higher on goal-oriented prompts with no significance test); Figure 5 labels scholarly samples as 62 vs. 64 in Table 5, and Figure 7 cardinality figures conflict with surrounding prose and are omitted here.
- **Remaining gap & next control:** Matched API-versus-page access and paired statistical tests remain unmeasured; next, freeze page snapshots and models, supply site, retrieval state, and full evidence incrementally, run paired inference on the 50 problem pairs, and report item, row, order, time, and call budgets together.

[Source](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:limitations:END -->
