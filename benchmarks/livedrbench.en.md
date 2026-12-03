# LiveDRBench: separating broad claim discovery from report writing

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2025-08-06 · paper v1` · [Original source](https://arxiv.org/abs/2508.04183v1)<br>
> **OpenAI deep research — Overall F1: 0.55**<br>
> <sub>Best deep-research system in the initial experiment, scoring structured claim discovery across 100 tasks, not report style. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](livedrbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/livedrbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · ↗ Transition · `2025-08-06` |
| **Core Focus** | Tests broad research as structured claim discovery, scoring precision, recall, and F1 separately from the writing quality of a long report. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2508.04183) · [💻 Code](https://github.com/microsoft/LiveDRBench) · [📦 Data](https://huggingface.co/datasets/microsoft/LiveDRBench) · [📊 Results JSON](../data/results/livedrbench.json) · [📚 Citations: 31](https://www.semanticscholar.org/paper/c025deaa6087ba2ee3a8d18ab94a047d233ef6e0) |
| **Related Benchmarks** | [BEIR](beir.en.md) · [KILT](kilt.en.md) · [RGB](rgb.en.md) · [BRIGHT](bright.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/livedrbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/livedrbench-light.svg" />
  <img alt="LiveDRBench primary-track score comparison chart (Category macro F1)" src="../assets/charts/livedrbench-light.svg" width="100%" />
</picture>

<sub>Category macro F1 · 6 recorded entries · 1 backbone model · Best recorded: 0.555 F1 (OpenAI Deep Research) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/livedrbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–6, formal definition, construction, claim metrics, experiments and trace analysis; appendices inspected: A–D, every task example, agreement/trace prompts and author-rejudged results. Not performed: No execution or code audit; commercial internal budgets and versions remain opaque

[arXiv v1, 2025-08-06](https://arxiv.org/pdf/2508.04183v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to DeepResearch Bench’s long-report scoring, LiveDRBench constrains outputs to structured claims and subclaims—isolating evidence discovery and field extraction at the cost of not directly evaluating free-form report organization.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

LiveDRBench turns 100 deep-research prompts into nested JSON claim/subclaim targets to grade structured discovery and extraction.

- **Measurement object & categories:** Eight categories span 100 tasks: materials (17), geoscience (19), novel-dataset identification (6), identification/extraction (11), peer-dataset retrieval (3), prior art (17), entity enumeration (20), and flight investigations (7), inverted from papers, reviews, and investigation reports.
- **Recursive scoring & gold enrichment:** Standard metrics combine top-level agreement with recursive subclaim precision/recall before per-query F1 (so finding a paper while extracting the wrong material loses credit; a strict worst-subclaim variant is defined but not used in main tables). Authors inspect all system outputs to add valid omissions to gold before rescoring—improving coverage without proving web-wide exhaustiveness.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Commercial chat-UI research agents and API search baselines differ in interaction, compute budgets, and manual JSON parsing.

- **Evaluation protocol & system settings:** Three Deep Research systems run manually via chat interfaces (answering clarifications with a fixed proceed reply), whereas API baselines run o4-mini (low), Sonar reasoning (medium), and Gemini 2.5 Pro (128 thinking tokens, ~30s), with OpenAI/Perplexity search context medium and other defaults—not compute-matched to commercial DR.
- **Judging & aggregation:** GPT-4o judges claim agreement; NovelDS/Flights align dictionaries by primary keys and grade fields 0–3 (1% numeric tolerance), and some Gemini prose reports are manually converted to JSON. F1 averages per-question values (never recomputed from mean precision/recall), and Appendix D’s author rejudgment reports no independent blinded agreement coefficient.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Overall scores under two aggregations

One hundred tasks and eight categories; all metrics are on zero-to-one scales, higher is better. GPT-4o judges agreement. Count weighting corresponds to a query average; macro averaging weights categories equally. Commercial DR budgets are opaque and unmatched.

| System | Weighted precision | Weighted recall | Weighted F1 | Category macro F1 |
|---|---|---|---|---|
| OpenAI Deep Research | 0.629 | 0.519 | 0.55 | 0.555 |
| Perplexity Deep Research | 0.462 | 0.286 | 0.331 | 0.355 |
| Gemini Deep Research 2.5 Pro | 0.309 | 0.215 | 0.236 | 0.263 |

Source: Table 2; Section 5.2 · [Paper](https://arxiv.org/pdf/2508.04183v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Category structure and author rejudgment

Materials has seventeen tasks and geoscience nineteen; the final columns are eight-category macro averages over one hundred tasks, on zero-to-one scales. Materials requires nested extraction unlike geoscience, so cross-category gaps do not isolate retrieval ability. Independent annotation agreement is not reported for author rejudgment.

| System | Materials F1 GPT-4o | Geoscience F1 GPT-4o | Macro F1 GPT-4o | Macro F1 authors |
|---|---|---|---|---|
| OpenAI Deep Research | 0.314 | 0.721 | 0.555 | 0.556 |
| Perplexity Deep Research | 0.15 | 0.186 | 0.355 | 0.361 |
| Gemini Deep Research 2.5 Pro | 0.022 | 0.316 | 0.263 | 0.261 |

Source: Table 2; Appendix D Table 11 · [Paper](https://arxiv.org/pdf/2508.04183v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Aggregation choices must stay separate, and nested joint F1 exposes sharp gaps beyond single-field retrieval.

- **Aggregation & nesting drop:** Count-weighted F1 (0.550/0.331/0.236) differs from equal-category macro F1 (0.555/0.355/0.263). On materials, OpenAI scores 0.735 on paper-title F1 and 0.504 on material-name F1 yet only 0.314 jointly, showing isolated hits do not complete an evidence chain.
- **Rejudgment & trace proxies:** Author rejudgment preserves macro order without proving unbiased future grading, and F1 per source or backtrack is a behavioral proxy rather than dollar, latency, or token efficiency.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Small uneven categories, opaque commercial stacks, and prose-table discrepancies restrict current reuse.

- **Limitations & confounders:** Categories are small and unbalanced (only 3 peer-retrieval tasks) with differing nesting difficulty; authors both build and rejudge tasks while expanding gold from tested outputs. Opaque commercial interfaces lack reproducible versions, tools, and compute budgets (not current product rankings), summarized traces are not full reasoning, and ongoing “Live” refreshes were not verified.
- **Internal discrepancies:** Section 4.2.1 says 31 SciFacts tasks vs. Table 1’s 17+19=36 (totaling 100); materials prose lists Perplexity 0.158 / Gemini 0.023 vs. Table 2’s 0.150/0.022 (used here). Appendix B’s judge prompt treats CNN and ResNet as equivalent—potentially erasing specificity—and Table 11 author rejudgment is an alternate condition, not a drop-in fix for Table 2.
- **Remaining gap & next control:** Pin versions and compute budgets, preregister independent human judges, release per-question outputs and gold additions, and test sensitivity to field-match strictness and missing sources.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [deepresearch-bench](deepresearch-bench.en.md) · [claimprobe](claimprobe.en.md) · [mr-lhdr](mr-lhdr.en.md)
