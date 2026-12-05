# IRTS-ToolBench: tool-assisted reasoning over irregular time series

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-06-13` · [Original source](https://arxiv.org/abs/2606.15107)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](irts-toolbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/irts-toolbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-06-13†` |
| **Core Focus** | Evaluates tool-grounded question answering over irregularly sampled time series with asynchronous observations, informative observation gaps, and varying frequencies. |
| **Evaluation Facets** | `End-to-end analytics` · `Answer quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.15107) · [💻 Code](https://github.com/SanhornC/IRTS-ToolBench) · [📊 Results JSON](../data/results/irts-toolbench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/db7f79b56c8dbb846510867063c07a20bdd29b23) |
| **Related Benchmarks** | [DA-Code](da-code.en.md) · [DataClawBench](dataclawbench.en.md) · [HEP-Ex-Bench](hep-ex-bench.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/irts-toolbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/irts-toolbench-light.svg" />
  <img alt="IRTS-ToolBench primary-track score comparison chart (Overall accuracy (%))" src="../assets/charts/irts-toolbench-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 4 recorded entries · 2 backbone models · Best recorded: 78.59% (Zero-shot without tools / Qwen3.6-27B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/irts-toolbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

- **Scope reviewed:** Read Sections 1–6 and Appendices A–E (15 pages), covering task definitions, construction pipeline, tools, results, and three illustrated cases; visually checked Table 2.

[arXiv 2606.15107v1 · 2026-06-13](https://arxiv.org/pdf/2606.15107v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

IRTS-ToolBench evaluates tool-assisted reasoning on irregular univariate time series across 1,700 multiple-choice or true/false questions spanning ten task types and thirteen domains.

- **Measurement object and construction:** Regular sequences from two existing time-series QA resources are transformed via LLM-selected missingness mechanisms and executable parameters; GPT-5.1, Claude Sonnet 4.5, and Gemini 2.5 Flash assist generation and quality filtering.
- **Tool library and reference sets:** Provides seven irregularity operators and 23 analytical tools. Reference tool sets are created by three-model voting with a union fallback, making them conventional references rather than mathematically proven minimal necessary sequences.

[Source](https://arxiv.org/pdf/2606.15107v1)

<!-- EDITORIAL-METHOD:START -->
- **Compared to prior benchmarks:** Compared with general data-analysis suites that underemphasize sampling structure, IRTS-ToolBench specifically tests irregular time-series handling and tool fit across regularity, statistics, and other reasoning targets beyond forecasting, without assuming tool use always improves accuracy.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and evaluation protocol

- **Separated answer and tool scoring:** Final options are scored by exact match for sample-weighted overall and per-category accuracy; exact, partial, and mismatched tool-set rates are tracked separately and do not enter answer accuracy.
- **Protocol and row selection:** The table below retains two models with all ten categories reported to avoid the missing categories in two no-tool Claude rows. Evaluation is zero-shot, while complete step, token, temperature, and repetition settings are not disclosed.

[Source](https://arxiv.org/pdf/2606.15107v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected within-model comparisons with and without tools

Table 2 rows reporting all ten categories; overall denominator 1,700, category denominators shown in headers; exact option matching; zero-shot; tool availability is the reported contrast, but budgets, repeats and scaffold details are incomplete.

| Model | Overall accuracy (%) | Anomaly detection (%, 250 questions) | Irregularity severity (%, 150 questions) |
| --- | --- | --- | --- |
| Qwen3.6-27B / Without tools | 78.59 | 96.80 | 58.00 |
| Qwen3.6-27B / With tools | 74.41 | 99.60 | 81.33 |
| DeepSeek-V4-Flash / Without tools | 60.29 | 59.20 | 31.33 |
| DeepSeek-V4-Flash / With tools | 74.00 | 96.40 | 98.67 |

Source location: Appendix C Table 2, p. 11; task counts Appendix A Table 1, p. 7; metrics section 4, pp. 3–4 · [Source](https://arxiv.org/pdf/2606.15107v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

- **Limitations and confounders:** Tool effects vary across models and tasks: DeepSeek-V4-Flash gains sharply on missingness-density estimation and overall accuracy, whereas Qwen3.6-27B improves on anomaly detection yet drops in overall accuracy (notably on regularity discrimination). Synthesized missingness mechanisms and contextual text can tie answers to construction rules and do not establish causal identification of missingness in real sensors.
- **Reporting caveats:** Two no-tool Claude rows omit forecasting and regularity discrimination, leaving their overall denominator opaque and excluding them here. The prose claim that Qwen leads in every setting is too strong given its with-tools score (74.41) trails Claude's with-tools score (76.00); human review covers only roughly 2% by two reviewers, not a full human baseline.
- **Remaining gap and next control:** Next, hold model, prompt, total budget, and tool-selection interface fixed while reporting numerical computation, regularity detection, and mechanism attribution separately; add naturally irregular series and accept multiple equivalent valid tool paths to check whether reference tool sets penalize valid solutions.

[Source](https://arxiv.org/pdf/2606.15107v1)
<!-- EVIDENCE:limitations:END -->
