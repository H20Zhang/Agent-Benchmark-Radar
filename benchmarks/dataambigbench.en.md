# DataAmbigBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-15` · [Original source](https://arxiv.org/html/2612.24662v1)<br>
> **Claude Haiku 5.5 — Hinted E2E Accuracy (%): 64.88%** (highest 8-subset mean (Given 94.59%, Open SR 62.94%, Open AR 61.48%)); **Gemini 3.5 Flash-Lite — Hinted E2E Accuracy (%): 61.95%** (highest Type F1 (86.26%), yet Open SR drops to 27.19% / Open AR 41.64%)<br>
> <sub>Table II: Full DataAmbigBench (1,600 queries, equal-weighted 8-subset means, 4,462 pairs) graded deterministically across five models. <em>Evaluates only compact/mini models via single-turn direct prompting without tool execution, omits unambiguous controls, and predates NYC311 in manual auditing.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dataambigbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dataambigbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-15` |
| **Core Focus** | Benchmarks ambiguity-aware reasoning in data analytics across 1,600 underspecified queries (4,462 interpretation–answer pairs) from eight real-world sources and eight ambiguity dimensions, exposing a 28.6 pp drop from hinted (74.86%) to unhinted open answer recall (46.30%). |
| **Evaluation Facets** | `End-to-end analytics` · `Data understanding and exploration` · `Business semantics and delivery` · `Documents and corpora` · `Multi-source and heterogeneous data` · `Answer quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.24662v1) · [💻 Code](https://github.com/Ruyu-Li/DataAmbigBench) · [📊 Results JSON](../data/results/dataambigbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/ab43a4a464f089e965f8c8089ad084955238d998) |
| **Related Benchmarks** | [FDABench2](fdabench2.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) · [DSArena](dsarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dataambigbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dataambigbench-light.svg" />
  <img alt="DataAmbigBench primary-track score comparison chart (Hinted E2E Accuracy (%))" src="../assets/charts/dataambigbench-light.svg" width="100%" />
</picture>

<sub>Hinted E2E Accuracy (%) · 20 recorded entries · 5 backbone models · Best recorded: 64.88% (Direct · Claude Haiku 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dataambigbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 11 sections of the primary paper (covering Table I eight-subset and 4,462 interpretation-answer statistics, Table II five-model main results across all eight subsets and six metrics, Table III token/latency profiles, Table IV table-size scalability, Table V 160-instance manual audit, Tables VI–VII construction controls and error examples, and Sections VIII–X prompts and deterministic normalization), and verified the official GitHub ICDE 2027 reproducibility package and main results CSV online. No independent experiment reproduction.

[arXiv:2612.24662v1](https://arxiv.org/html/2612.24662v1) · [Official code & ICDE 2027 data](https://github.com/Ruyu-Li/DataAmbigBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

DataAmbigBench measures **ambiguity-aware reasoning in data analytics**, testing whether LLMs serving as natural-language analytical interfaces recognize underspecified queries—where silent assumptions can flip signs, magnitudes, or rankings—identify the missing analytical condition, and return grounded condition-specific answers.

- **Eight real-world sources & eight ambiguity dimensions:** The main benchmark contains **1,600 ambiguous queries** and **4,462 interpretation–answer pairs** (Table I; 200 queries per subset, mean 2.79 pairs/query) spanning eight structured and semi-structured real-world sources mapped one-to-one to eight executable ambiguity dimensions: **Metric-definition** (SEC filings where 'profit' resolves to gross profit vs. net income, often with opposite signs), **Temporal** (TAT-QA multi-year financial tables with omitted period), **Unit** (Online Retail II invoices aggregated by day, ISO week, month, quarter, or year), **Name** (AmbigDocs Wikipedia entities), **Perspective** (OpinionQA Pew survey-weighted demographic groups), **Legal-scope** (U.S. Code statutory definitions across provisions), **Event-status** (SF311 'pending' read as not closed vs. work status open), and **Geography** (NYC311 identical community board numbers or streets across boroughs). Every instance enforces at least two valid interpretations yielding distinct computable answers inside the same context (Table VI).
- **Compared to prior benchmarks:** Unlike general open-domain ambiguous QA (AmbigQA, ASQA, CLAMBER), well-specified table QA (TAT-QA, FinQA), or database-only ambiguity tests like [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) and [BIRD-Persona](bird-persona.en.md), DataAmbigBench covers eight heterogeneous analytical domains with deterministic multi-answer scoring and directly contrasts hinted ambiguity resolution against unhinted open resolution (`E2E-open`).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

DataAmbigBench isolates computation capability from ambiguity recognition via four progressive evaluation settings and fully deterministic normalization.

- **Four evaluation settings & five main models:** Five models (`GPT-5 mini`, `Gemini 3.1 Flash-Lite`, `Gemini 3.5 Flash-Lite`, `Claude Haiku 4.5`, `Claude Haiku 5.5`) are evaluated across all 1,600 queries (with `GPT-4.1 mini` added in efficiency/scalability and `DeepSeek-V4-Flash` tested on NYC311). The four settings cover Detection (`Type F1` over dimensions and `Interp. F1` over normalized conditions), Condition-Given (`Given`, supplying one gold condition as a computation ceiling), Hinted E2E (`Hinted`, stating the query may be ambiguous with allowed dimensions and requiring all interpretation–answer pairs), and Open E2E (`E2E-open`, removing every mention of ambiguity to measure multi-interpretation Surfacing Rate `Open SR` and Answer-only Recall `Open AR`).
- **Deterministic grading & manual audit:** Scoring uses zero LLM judges, applying text/numeric equivalence, canonical period forms (e.g., `2011Q3`), and keyword-overlap one-to-one condition matching (gold annotations score 100% across all metrics). A stratified 160-instance manual audit of an earlier version (Table V) confirmed 100.0% genuine ambiguity, dimension correctness, and interpretation coverage, 96.5% pair-level answer accuracy (437/453), 85.6% naturalness, and 80.6% full six-check pass rate.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table II equal-weighted 8-subset macro means (1,600 ambiguous analytical queries, 4,462 interpretation-answer pairs, 200 per source across SEC, TAT-QA, Online Retail II, AmbigDocs, OpinionQA, U.S. Code, SF311, and NYC311 spanning eight ambiguity dimensions); all metrics in % graded by deterministic text/numeric/condition normalization without an LLM judge, averaged directly across all eight subset rows per model in Table II and the released ICDE 2027 main CSV (DeepSeek-V4-Flash covers NYC311 only).

| Model | Type F1 (%) | Interp. F1 (%) | Given (%) | Hinted E2E (%) | Open SR (%) | Open AR (%) |
|---|---|---|---|---|---|---|
| Claude Haiku 5.5 | 80.94 | 59.71 | 94.59 | 64.88 | 62.94 | 61.48 |
| Gemini 3.5 Flash-Lite | 86.26 | 67.12 | 88.90 | 61.95 | 27.19 | 41.64 |
| Gemini 3.1 Flash-Lite | 81.51 | 65.59 | 89.10 | 59.86 | 23.69 | 45.40 |
| Claude Haiku 4.5 | 71.01 | 63.31 | 84.42 | 58.21 | 22.38 | 41.92 |
| GPT-5 mini | 34.44 | 35.11 | 83.36 | 53.54 | 18.00 | 41.06 |

The results expose a sharp gap between conditional computation and assumption-aware resolution: when supplied the resolving condition, models reach **83.36%–94.59%** mean `Given` accuracy (paper rounds to 83.4%–94.6%), yet `Hinted E2E` drops to **53.54%–64.88%**, collapsing on `Online Retail II` (**6.1%–15.0%**) and `NYC311` (**0.0%–24.4%** despite 92.1%–100.0% Given accuracy; `DeepSeek-V4-Flash` hits 71.1% Hinted on NYC311 but 0.0% Open SR). Removing the ambiguity hint lowers mean answer-only recall across 8,000 matched model–query pairs by 28.56 pp from **74.86%** (Hinted) to **46.30%** (E2E-open); outside `Claude Haiku 5.5` (62.94% Open SR at higher 652–1,343 output tokens), the other four models silently answer under a single unstated assumption on 72.8%–82.0% of queries. Table IV further shows accuracy degrading rapidly as table rows scale (e.g., Haiku 5.5 falling from 37.56% at 1,000 Retail rows to 7.80% at 8,000 rows).

[arXiv:2612.24662v1](https://arxiv.org/html/2612.24662v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

DataAmbigBench turns silent-assumption errors in real analytical data into a reproducible multi-domain benchmark, though compact model selection, direct-prompt ingestion, and audit coverage bound interpretation.

- **Limitations & confounders:** All five full-coverage models are lightweight/mini tiers (`GPT-5 mini`, `Gemini Flash-Lite`, `Claude Haiku`) evaluated without code/SQL execution tools and with unmatched temperature settings (`T=0` for Gemini and Haiku 4.5, unspecified for GPT-5 mini and Haiku 5.5). Because `Hinted E2E` and `E2E-open` also differ in JSON schema, the 28.56 pp recall gap partly reflects output-schema effects. Manual validation (Table V) covered an earlier version excluding `NYC311` and flagged naturalness or minor issues on 19.4% of sampled queries (80.6% all-six pass). In scalability sweeps (Table IV), incomplete valid response coverage for `Haiku 5.5` (99–100/200 on SF311) makes scaling trends descriptive rather than matched.
- **Remaining gap & next control:** The benchmark contains only ambiguous queries—omitting well-specified negative controls needed to measure false-positive over-clarification—and tests single-turn direct prompting rather than interactive clarification dialogues or tool-augmented SQL/Python agents over large warehouses. Next controls should add unambiguous control queries, evaluate flagship code-executing data agents at matched decoding settings, and audit NYC311 independently.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.24662v1](https://arxiv.org/html/2612.24662v1) · [GitHub](https://github.com/Ruyu-Li/DataAmbigBench)
