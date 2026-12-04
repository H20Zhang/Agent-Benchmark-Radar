# SQL2SQLBench: a fine-grained benchmark for database dialect translation

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.00785v1)<br>
> **DeepSeek-R1 — Oracle→* Translation Accuracy: 55.5%** (largest source-dialect slice, 218 points); **CrackSQL / DeepSeek-R1 — PostgreSQL / SQLServer / Snowflake / SQLite→*: 57.0% / 86.6% / 68.7% / 49.6%** (leads 4 of 6 dialects; Claude Sonnet 4.6 leads MySQL→* at 63.8%)<br>
> <sub>Table 5, semantic translation accuracy (%) across 1,820 SQL translation pairs (920 single-point + 900 multi-point over 18 databases and 6 dialects). <em>Progressive equivalence verification still requires manual review on 16% of translated queries (~15 person-hours), and translation-point density varies across source dialects.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](sql2sqlbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/sql2sqlbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | A fine-grained SQL dialect translation benchmark spanning six DBMS dialects via 920 formal TPDL translation points, 1,820 multi-table query pairs, and a three-stage progressive semantic equivalence verification pipeline. |
| **Evaluation Facets** | `Text-to-SQL` · `Data engineering and warehouses` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.00785v1) · [💻 Code](https://github.com/TsinghuaDatabaseGroup/SQL2SQLBench) · [📊 Results JSON](../data/results/sql2sqlbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/fa90fb5879d28e7f8e6b93f6f1bc98c88d667941) |
| **Related Benchmarks** | [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [WikiSQL](wikisql.en.md) · [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/sql2sqlbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/sql2sqlbench-light.svg" />
  <img alt="SQL2SQLBench primary-track score comparison chart (Oracle→* Translation Accuracy (%))" src="../assets/charts/sql2sqlbench-light.svg" width="100%" />
</picture>

<sub>Oracle→* Translation Accuracy (%) · 30 recorded entries · 6 backbone models · Best recorded: 55.5% (Direct / DeepSeek-R1) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/sql2sqlbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full primary paper and appendices (database augmentation, TPDL formalization, query-pair synthesis, three-stage progressive equivalence verification, Tables 1–10, and sensitivity studies) and verified the official GitHub repository responds online. No experiment reproduction or independent figure-pixel inspection.

[arXiv:2612.00785v1](https://arxiv.org/html/2612.00785v1) · [Official code](https://github.com/TsinghuaDatabaseGroup/SQL2SQLBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

SQL2SQLBench (accepted to KDD 2027) reframes cross-dialect SQL translation evaluation from execution-only checks over narrow single-table queries into **controllable atomic translation-point coverage paired with progressive semantic equivalence verification**.

- **Six-dialect augmented databases & TPDL:** The testbed collects and translates 18 real-world databases (Oracle docs, 14 open benchmarks including TPC-H/TPC-DS/BIRD, and 3 Kaggle/SNAP databases; 154 tables, 3,003 columns enriched with JSON/POINT types, cross-dialect reserved-keyword names, foreign/self-referencing keys, and `0 / ±INT_MAX / NULL` edge values) plus 1,114 real reference queries across MySQL 8.0, PostgreSQL 14 (+PostGIS), Oracle 19c, SQL Server 2022, SQLite 3.45.1 (+SpatiaLite), and Snowflake. Its **Translation Point Definition Language (TPDL)** formalizes 920 atomic cross-dialect translation points as 6-tuples `[SrcDialect, TgtDialect, Category, SrcPattern, Condition, TgtPattern]` across Clause, Table, Column, and Value categories (including DB parameter and type-mapping conditions). Greedy reference-query sharing and subquery joins assemble **1,820 query pairs** (920 single-point averaging 3.2 tables/3.2 joins; 900 multi-point with 2–11 points averaging 9.5 tables, 12.1 joins, and 4.7 subqueries).
- **Progressive equivalence verification:** Because execution on static data misses semantic bugs (the authors find 4/50 sampled PARROT pairs are inequivalent) while formal solvers are slow and dialect-limited, SQL2SQLBench applies three stages (Table 6): (1) hierarchical LLM synthesis of discriminative non-empty database instances filters 72% of inequivalent queries in 26.5s average; (2) dialect-normalizing rewrite rules plus a formal equivalence verifier resolve 12% in 64.3s; and (3) manual review resolves the remaining 16% (~5–7 min/query, ~15 person-hours total).
- **Compared to prior benchmarks:** Relative to BIRD-Dialect (72 points, 0.67 points/SQL), CrackSQL's suite (135 points, 1.5 points/SQL), and PARROT (854 points, 1.6 tables/SQL, no formal equivalence check or point labels), SQL2SQLBench delivers higher point density (3.6 points/SQL), deeper multi-table joins (4.7 tables/SQL), and fine-grained error tags (syntactic hallucination, implicit casting, reserved keywords, advanced syntax, configuration sensitivity).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The main evaluation (Table 5) runs 3 rule-based translators (`SQLGlot`, `Ora2Pg`, `SQLines`) and 8 LLM/framework translators on the identical 1,820 query pairs, grading semantic equivalence via the progressive verification pipeline and reporting translation accuracy (%) grouped by source dialect.

- **Prompting & system baselines:** Six standalone LLMs (`GPT-4o`, `Claude Sonnet 4.6`, `DeepSeek-V3`, `DeepSeek-R1`, `Qwen3-30B-A3B`, `Qwen3-Coder-30B-A3B-Instruct`) share one manually engineered prompt (Appendix B.3 verifies it beats DSPy optimization by 6 points on DeepSeek-R1: 55.0% vs. 49.0%). Both database-feedback frameworks (`CrackSQL`, `Mallet`) run on `DeepSeek-R1`. `Ora2Pg`, `SQLines`, and `Mallet` cover only their supported dialect subsets (`–` elsewhere).
- **Sensitivity controls:** Appendix B audits schema perturbation (+10% columns, 5% renames: ~1.2% drop for direct LLMs, 0% for CrackSQL), resampled point sets (<=2% variance), and embedding-model bias during TPDL extraction (CrackSQL embedding vs. `Qwen3-Embedding-0.6B`: 82.0% vs. 81.0%, <2% delta).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 5 (SQL2SQLBench, 1,820 cross-dialect query pairs spanning 6 DBMS dialects and 920 TPDL translation points): semantic translation accuracy (%) for 11 rule-based and LLM-based translators grouped by source dialect (X→* denotes translating from dialect X to other dialects; – indicates unsupported dialect).

| Translator | MySQL→* (%) | PostgreSQL→* (%) | Oracle→* (%) | SQLite→* (%) | SQLServer→* (%) | Snowflake→* (%) |
|---|---|---|---|---|---|---|
| CrackSQL (DeepSeek-R1) | 63.5 | 57.0 | 54.3 | 49.6 | 86.6 | 68.7 |
| Claude Sonnet 4.6 | 63.8 | 50.1 | 51.2 | 44.6 | 79.3 | 66.7 |
| DeepSeek-R1 | 62.5 | 50.8 | 55.5 | 43.4 | 76.6 | 65.0 |
| DeepSeek-V3 | 53.0 | 38.2 | 42.6 | 44.2 | 59.0 | 56.0 |
| GPT-4o | 53.0 | 40.8 | 40.4 | 43.0 | 53.3 | 53.1 |
| Qwen3-30B-A3B | 45.7 | 34.6 | 30.9 | 40.7 | 50.6 | 44.0 |
| Qwen3-Coder-30B-A3B | 42.5 | 28.8 | 30.6 | 31.4 | 47.5 | 38.3 |
| Mallet (DeepSeek-R1) | 27.6 | 20.0 | 16.0 | – | – | – |
| SQLines | 17.5 | 11.3 | 11.7 | – | 18.4 | – |
| SQLGlot | 16.2 | 15.5 | 12.7 | 15.5 | 19.9 | 17.2 |
| Ora2Pg | 8.0 | – | 4.3 | – | 3.1 | – |

Source: [Table 5; Tables 4, 6–10 and Sections 5.2–5.5](https://arxiv.org/html/2612.00785v1).

- **What the comparison supports:** (1) **LLMs outperform rule engines yet remain far from saturated:** Rule-based tools (`SQLGlot` 12.7%–19.9%, `SQLines` 11.3%–18.4%, `Ora2Pg` 3.1%–8.0%) collapse on implicit casting, advanced syntax (recursive CTEs, procedural SQL, hints), and configuration-sensitive mappings. Reasoning boosts `DeepSeek-R1` ~10 points over `DeepSeek-V3`, and DB-feedback + retrieval enables `CrackSQL` to lead 4 of 6 source dialects (PostgreSQL 57.0%, SQLite 49.6%, SQL Server 86.6%, Snowflake 68.7%), yet top accuracy on Oracle→* (55.5%), PostgreSQL→* (57.0%), and SQLite→* (49.6%) still sits in the 50%–57% climbing band. (2) **Feedback-driven blind spot on syntactic hallucinations:** On 65 query pairs that remain syntactically valid in the target dialect while changing semantics (Section 5.3), `CrackSQL` underperforms standalone LLMs because zero target syntax errors prevent its feedback loop from triggering translation. (3) **Context inflation & multi-point decay:** Adding 100–400 irrelevant SQL tokens sharply degrades standalone LLMs whereas rule engines and `CrackSQL` stay stable; scaling from 1 to 10–11 translation points degrades every translator sharply.
- **Strongest alternative explanations:** `CrackSQL` and `Mallet` were paired only with `DeepSeek-R1` rather than frontier reasoning models, and source-dialect point counts differ substantially (218 Oracle vs. 120 Snowflake), so cross-dialect accuracy differences blend dialect expressiveness, training exposure, and point composition.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

SQL2SQLBench establishes a rigorous diagnostic testbed for cross-dialect SQL translation, but verification automation, newer frontier-model baselines, and procedural/DDL migration coverage remain open limits.

- **Limitations & confounders:** First, 16% of translated queries still fall outside formal verifier syntax and require manual inspection (~15 person-hours), introducing human cost and inter-rater friction for fully automated community re-evaluation. Second, LLM-extracted translation points and synthesized multi-point compositions may not match production enterprise migration query distributions, even with real reference-query grounding. Third, evaluated LLMs omit the newest 2026 frontier reasoning releases (e.g., GPT-5/6, Claude Opus 5) and do not report multi-seed variance or end-to-end token/latency budgets.
- **Remaining gap & next control:** Future iterations should expand dialect-normalized formal verification to drive the 16% manual review rate near zero, evaluate newer reasoning agents on matched compute/latency budgets, and extend beyond SELECT queries to DDL migrations, stored procedures, triggers, and transaction-isolation semantics on uncontaminated enterprise migration logs.
<!-- EVIDENCE:limitations:END -->
