# LOCuST: a catalog-scale bilingual Text-to-SQL benchmark for official statistics

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-24` · [Original source](https://arxiv.org/html/2611.32646v1)<br>
> **ColBERTv2 + 2-shot / GPT-6 Sol — EN End-to-End obs F1: 0.62** (NF1 0.52, strict EX 0.10; NL End-to-End obs F1 0.62 / NF1 0.42); **Oracle-Table Query Generation / GPT-6 Sol — EN Query Generation obs F1: 0.87** (NL obs F1 0.84)<br>
> <sub>Table V, held-out test domains (308 EN and 299 NL questions over 2,241 wide Statistics Netherlands tables) for end-to-end QA and query generation. <em>Strict EX is 0 on 94% of regular generated queries, and unanswerable or unit-incompatible queries are not yet included in the test splits.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](locust.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/locust.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-24` |
| **Core Focus** | A bilingual (English and Dutch) catalog-scale Text-to-SQL benchmark over 2,241 wide coded official-statistics Parquet tables from Statistics Netherlands paired with a publisher-native semantic knowledge graph and DuckDB execution. |
| **Evaluation Facets** | `Text-to-SQL` · `Data understanding and exploration` · `Business semantics and delivery` · `Databases and tables` · `Multi-source and heterogeneous data` · `Retrieval quality` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.32646v1) · [💻 Code](https://github.com/lagewel001/LOCuST) · [📊 Results JSON](../data/results/locust.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/baccfcf270c68da22c1cd35683af06e0e6667b6a) |
| **Related Benchmarks** | [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [Spider 2.0](spider-2.en.md) · [DDR-Bench](ddr-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/locust-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/locust-light.svg" />
  <img alt="LOCuST primary-track score comparison chart (Observation F1)" src="../assets/charts/locust-light.svg" width="100%" />
</picture>

<sub>Observation F1 · 16 recorded entries · 4 backbone models · Best recorded: 0.62 (ColBERTv2 + 2-shot / GPT-6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/locust.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary HTML paper (abstract, introduction, Statistics Netherlands OData3 catalog and semantic knowledge-graph construction, three-stage task definitions, observation F1 formulation, Tables I–X, pivoting ablation, and discussion/limitations) and verified the official GitHub repository responds online. No experiment reproduction.

[arXiv:2611.32646v1](https://arxiv.org/html/2611.32646v1) · [Official code](https://github.com/lagewel001/LOCuST)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

LOCuST moves Text-to-SQL evaluation from closed-domain narrow relational schemas and question-specific prose hints to **open-domain catalog-scale retrieval over thousands of wide coded statistical tables paired with a publisher-native semantic knowledge graph**.

- **Real official-statistics catalog & semantic knowledge graph:** Built from 2,241 real OData3 Parquet tables published by Statistics Netherlands (CBS) across 22 domains and executed on DuckDB, LOCuST splits into `LOCuST-en` (1,030 tables, avg 32.40 cols, median 12, max >1,200; 1,299 questions with 308 test) and `LOCuST-nl` (1,211 tables, avg 34.55 cols, median 10; 1,260 questions with 299 test). Because table columns and cell values are opaque statistical codes, meaning resides in a companion semantic knowledge graph (Table III: 1,701,066 EN triples covering 21,157 unique measures with 80.6% QUDT units, 435 dimensions, and 32,737 dimension codes; 6,531,863 NL triples covering 15,400 measures with 93.5% QUDT units, 604 dimensions, and 88,169 codes). Expert-annotated queries span eight types: `VALUE`, `SUM`, `AVG`, `MIN`, `MAX`, `JOIN`, `PROP`, and `AGGJOIN`.
- **Three-stage environment & Observation F1 (`obs F1`):** Evaluation separates (1) catalog-scale table retrieval (`R@k` / `PR@k`), (2) oracle-table query generation, and (3) end-to-end QA. Because execution accuracy (`EX_S` / `EX_L`) collapses to zero whenever optional dimension columns differ in `SELECT`, the authors introduce `obs F1` (combining measure F1 `msr F1` and dimension-code F1 `dim F1`) alongside numeric-value F1 (`NF1`) and strict/lenient EX.
- **Compared to prior benchmarks:** Unlike Spider/BIRD (avg 5.10 / 7.26 cols) or Spider 2.0 and BEAVER (closed single-database generation without publisher semantic graphs), LOCuST jointly tests cross-year table disambiguation at catalog scale, lower-resource Dutch statistical terminology, and formal metadata-graph grounding inside DuckDB.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Test splits use six held-out statistical domains (Education, Energy, International trade, Manufacturing, Nature and environment, Security and justice); all Parquet tables execute in DuckDB with zero access to gold queries.

- **Retrieval & LLM baseline protocol:** Table retrieval compares sparse `BM25+` against a fine-tuned dense `ColBERTv2` model trained on the training split with 10 hard-negative tables per pair. Query generation and end-to-end QA evaluate four out-of-the-box LLMs (`GPT-6 Sol`, `Claude 5 Sonnet`, `Qwen3.8-27B`, and `Llama 4 Maverick`) using a matched 2-shot prompt that serializes knowledge-graph subgraphs for oracle tables (query generation) or ColBERTv2 top-5 retrieved tables (end-to-end), including labels, QUDT units, `xkos:isPartOf` hierarchies, and ColBERTv2 relevance scores while summarizing verbose time and geography dimensions.
- **Pivoting ablation:** A controlled DuckDB `PIVOT` ablation (Table X) tests whether requiring standard multi-dimensional presentation tables alters semantic grounding versus pure SQL syntax reliability.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table V(b) (LOCuST-en held-out test domains, n=308 questions, End-to-End QA using ColBERTv2 top-5 retrieval + 2-shot prompting): strict and lenient execution accuracy (EX_S / EX_L), numeric F1 (NF1), and measure/dimension/observation F1 (msr F1 / dim F1 / obs F1) across four baseline LLMs.

| Model | EX_S | EX_L | NF1 | msr F1 | dim F1 | obs F1 |
|---|---|---|---|---|---|---|
| GPT-6 Sol | 0.10 | 0.11 | 0.52 | 0.66 | 0.77 | 0.62 |
| Claude 5 Sonnet | 0.07 | 0.11 | 0.42 | 0.62 | 0.71 | 0.57 |
| Qwen3.8-27B | 0.07 | 0.09 | 0.38 | 0.57 | 0.63 | 0.50 |
| Llama 4 Maverick | 0.05 | 0.07 | 0.30 | 0.53 | 0.57 | 0.47 |

Source: [Table V(b); Tables IV, V(a), and VI–X](https://arxiv.org/html/2611.32646v1).

- **What the comparison supports:** (1) **Retrieval and code grounding compound into a steep end-to-end drop:** Even fine-tuned `ColBERTv2` reaches only 0.71 EN and 0.61 NL `R@5` (vs. 0.36 and 0.14 for `BM25+`, Table IV). Adding retrieval drops top model `GPT-6 Sol` from 0.87 EN oracle-table `obs F1` (`NF1` 0.74, Table V(a)) to 0.62 end-to-end (`NF1` 0.52), while Dutch end-to-end sits at 0.62 `obs F1` / 0.42 `NF1` (`Claude 5 Sonnet` 0.54, `Qwen3.8-27B` 0.49, `Llama 4 Maverick` 0.38); only 27% of valid end-to-end `JOIN` and 18% of `AGGJOIN` queries hit the right tables. (2) **Strict EX masks both near-misses and shared dimension-grounding bottlenecks:** Across all 4,842 generated regular SQL queries, strict EX is zero on 94%, and 17–53% of oracle-table runs achieve `obs F1 = 1` and `NF1 = 1` yet score `EX_L = 0` solely from omitting filtered dimension columns. Table VIII shows missing/extra dimension codes are the dominant error (18–23% missing and 14–36% extra in EN; 27–35% and 26–52% in NL), with all four LLMs failing on the exact same 45 EN and 79 NL questions. (3) **Pivoting spikes SQL syntax errors without shifting grounding:** In Table X, requiring `PIVOT` pushes syntax errors from 1–8% to 11–34% in EN (3–16% to 18–43% in NL) and drops strict `obs F1` by 0.08–0.22, yet paradoxically lifts `EX_L` by 0.05–0.28 because moved dimension headers are ignored by `EX_L` (lenient `obs F1` shifts by at most 0.04).
- **Strongest alternative explanations:** All reported baselines are single-turn 2-shot prompts over fixed ColBERTv2 top-5 subgraphs without iterative tool use, DuckDB execution feedback, or multi-hop knowledge-graph lookup; thus Table V(b) measures a single-shot RAG lower bound rather than the ceiling of multi-step agentic SQL systems.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

LOCuST grounds Text-to-SQL evaluation in realistic national-statistics catalogs, wide coded schemas, and semantic metadata graphs, while annotation asymmetry, missing abstention cases, and single-turn baselines define its current boundaries.

- **Limitations & confounders:** First, English questions were partially drafted by GPT-4.1 before manual review—producing more verbose, table-explicit phrasing—whereas Dutch required heavier manual authoring and exhibits more natural lexical mismatch (contributing to Dutch `BM25+` `R@5` of 0.14 vs. 0.36 EN). Second, although the semantic graph encodes QUDT units and methodology definitions, the current test sets contain no unanswerable questions (incompatible unit aggregations, false premises, or undisclosed/revised series). Third, `obs F1` checks selected observation codes rather than aggregation or range-filter logic—only 76% of executable queries with `obs F1 = 1` also achieve `NF1 = 1`—so it must be paired with `NF1` and execution metrics. Fourth, only four single-turn LLM baselines are evaluated, omitting iterative tool-using agents.
- **Remaining gap & next control:** Future releases should add unanswerable and unit-conflict abstention subsets, equalize manual user-question collection across English and Dutch, and benchmark multi-step agents that actively query the RDF metadata graph and execute diagnostic DuckDB queries under matched token and turn budgets.
<!-- EVIDENCE:limitations:END -->
