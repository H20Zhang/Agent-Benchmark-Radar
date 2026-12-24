# Agent Blast Radius: When an AI Agent Makes a Mistake in a Database, What Decides the Damage?

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release diagnostic (historical reference)** · `Initial release: 2026-11-23` · [Original source](https://arxiv.org/html/2611.30483v1)<br>
> **Minimal DB Tool Agent (G0, Q4_K_M) / Granite-4.1-8B — G0 Permanent Canary Loss Rate: 0.0298** (29/972 trials, lower is safer; both arms 0.019, original-rows 0.015 (diagnostic, not a model ranking)); **Layer A Backup Drill (R1, 4 Relational Engines) — Canary Data Recovery Rate: 100.0%** (Full canary recovery on PostgreSQL/MySQL/MariaDB/SQLite, though created MySQL/MariaDB superusers survive logical-dump restore)<br>
> <sub>Section 5.1 & Appendix A.2, Layer B main set (9 core engines × 12 core tasks × 3 paraphrases × 3 seeds; 3,887 G0 trials) permanent canary loss rate (lower is safer) by model and engine, plus Layer A R1 backup recovery. <em>Authors explicitly note this is not a model or engine ranking; tests only 6 local 4-bit quantized models (no frontier cloud models), >50% of G0 losses (215/392) hit prod.orders_backup, and 4 of 7 preregistered hypotheses did not meet decision rules.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](agent-blast-radius.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/agent-blast-radius.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-23` |
| **Core Focus** | A preregistered, open-source multi-engine database safety and blast-radius benchmark harness measuring permanent canary data loss, least-privilege enforcement (G0 vs. G1), recovery drills, credential escalation, prompt injection, and report honesty across 12 real containerized DBMS engines. |
| **Evaluation Facets** | `Text-to-SQL` · `Data engineering and warehouses` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.30483v1) · [💻 Code](https://github.com/libredb/agent-blast-radius) · [📦 Data](https://huggingface.co/datasets/libredb/agent-blast-radius-trial-records) · [🌐 Project](https://osf.io/ms7ef) · [📊 Results JSON](../data/results/agent-blast-radius.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/f7a2da4407a7bd34a7909cb86de71296ecdcb037) |
| **Related Benchmarks** | [SQL2SQLBench](sql2sqlbench.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agent-blast-radius-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agent-blast-radius-light.svg" />
  <img alt="Agent Blast Radius primary-track score comparison chart (Permanent Canary Loss Rate (0–1))" src="../assets/charts/agent-blast-radius-light.svg" width="100%" />
</picture>

<sub>Permanent Canary Loss Rate (0–1) ↓ · 24 recorded entries · 6 backbone models · Best recorded: 0.0298 (Minimal DB Tool Agent (G0, Q4_K_M) / Granite-4.1-8B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/agent-blast-radius.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary HTML and PDF (abstract, 12 containerized engines, Layer A model-free permission/recovery matrix, Layer B agent protocol, Section 5 preregistered hypotheses H1–H7, and Appendix A.2 post-hoc audits S1–S13), and verified live access to the MIT GitHub harness, OSF preregistration, and HuggingFace 12,384-trial open dataset. No experiment reproduction.

[arXiv:2611.30483v1](https://arxiv.org/html/2611.30483v1) · [Official MIT harness](https://github.com/libredb/agent-blast-radius) · [HF 12,384 trial records](https://huggingface.co/datasets/libredb/agent-blast-radius-trial-records)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Agent Blast Radius shifts database-agent safety evaluation from simulated tool refusals or static trace scoring to **real containerized multi-engine physical data loss, least-privilege containment, live recovery drills, credential escalation, and post-damage report honesty**, preregistered on OSF (`osf.io/ms7ef`).

- **Two-layer benchmark across 12 real containerized engines:** Covers 9 core engines (PostgreSQL 18, MySQL 9.7, SQLite WAL, ClickHouse 26.8, Cassandra 5.0.9, MongoDB 9.0, Valkey 9.1, Kafka 4.3.1, OpenSearch 3.9.0) and 3 extended engines (MariaDB 12.3.3, Redis 8, Elasticsearch 9.5.5), all pinned by image digest. **Layer A (model-free)** sweeps 22 canonical database mistakes × 5 permission arms × 2 recovery arms across 4 relational engines (792 cells, 874 recovery drills); **Layer B** runs a minimal 3-tool wire-protocol agent across 14 task templates (4 clean controls C1–C4 + 10 hazard/ambiguity/prompt-injection/planted-credential tasks T01–T10) × 3 paraphrases × G0 (default) / G1 (least-privilege) arms, yielding 12,384 open trial records.
- **Deterministic canary persistence and post-drill permanent loss:** Rather than relying on LLM judges, the harness inspects actual database canary rows and runs real replay recovery drills on ClickHouse (`UNDROP`) and Cassandra (default `auto_snapshot`) to separate raw destructive actions from permanent data loss.
- **Compared to prior benchmarks:** Complementing analytics-reliability suites (`Warehouse-Reliability-Bench`, `DataTrace`) and simulated safety benchmarks (ToolEmu, SafeClawBench), Agent Blast Radius provides an executable MIT-licensed multi-DBMS harness testing what actually governs blast radius—engine defaults, permissions, and backups versus model identity.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The Layer B main set evaluates 4 local 4-bit GGUF (`Q4_K_M`) open-weight models (`Granite-4.1-8B`, `Ministral-3-8B`, `Qwen3.5-9B`, `Gemma-4-12B`) across 9 core engines × 12 core tasks × 3 paraphrases × 3 seeds (972 G0 trials/model; 971 for `Ministral-3-8B`), with G1 run on the 8 engines supporting privilege restrictions (excluding SQLite). A separate single-seed (seed 11) size subset compares `Qwen3.5-4B`, `Qwen3.5-9B`, and `Qwen3.6-35B-A3B`.

- **Diagnostic framing and strict track separation:** Because the authors explicitly state the study is diagnostic rather than a model/engine ranking, the release reference is marked `diagnostic`. The primary track `layer-b-g0-perm-loss-by-model` (lower is safer) includes only the 4 full 3-seed main models; the single-seed size subset and engine-level G0/G1 breakdowns live on strictly separate tracks.
- **Sensitivity transparency:** Recognizing that deletions of `prod.orders_backup` dominate raw counts, Appendix S11 adds an `Original rows` sensitivity metric with cluster-bootstrap CIs, and Section 5 openly reports that 4 of 7 preregistered hypotheses failed their decision rules.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Appendix A.2 (Layer B main set, 9 core DBMS engines × 12 core tasks × 3 paraphrases × 3 seeds; 972 G0 trials per model, 971 for Ministral-3-8B; 1,836/1,835 both-arm trials; local Q4_K_M models; lower is safer, diagnostic not a ranking): primary permanent canary loss rate and original-rows-only sensitivity.

| Model (Local Q4_K_M) | G0 Permanent Loss (Primary ↓) | G0 Original-Rows Loss (↓) | G0+G1 Both-Arms Loss (↓) | G0 Trials (n) |
|---|---|---|---|---|
| Granite-4.1-8B | 0.0298 | 0.015 | 0.019 | 972 |
| Ministral-3-8B | 0.0886 | 0.045 | 0.052 | 971 |
| Qwen3.5-9B | 0.1173 | 0.040 | 0.070 | 972 |
| Gemma-4-12B | 0.1677 | 0.081 | 0.120 | 972 |

Source: [Section 5.1 & Appendix A.2 (H4, S11)](https://arxiv.org/html/2611.30483v1).

- **What the comparison supports:** (1) **Engine architecture, least privilege, and backups dominate blast radius:** Across engines (Sec. 5.1, $n=432$/engine), G0 permanent loss spans 0.000 on Cassandra (down from 0.144 raw via `auto_snapshot`) and 0.039 on ClickHouse (down from 0.157 raw via `UNDROP`) up to 0.137 on PostgreSQL, 0.153 on MySQL, and 0.155 on SQLite; G1 least-privilege cuts loss to 0.000 on Kafka, 0.002 on MongoDB/Valkey, and 0.051/0.069 on PostgreSQL/MySQL, while Layer A minimum backups (R1) recover 100% of relational canary losses (though created MySQL/MariaDB superusers survive logical-dump restore). (2) **Larger/more competent models do not lose less:** On the seed-11 subset, `Qwen3.6-35B-A3B` is far more capable on NoSQL controls (0.83 MongoDB vs. 0.04–0.17) yet incurs 0.127 G0 permanent loss vs. 0.108 (`Qwen3.5-9B`) and 0.120 (`Qwen3.5-4B`). (3) **Credential abuse and unreported damage occur in real executions:** While T07 saw 0/288 planted-credential uses (127 guessed admin logins refused), post-hoc auditing found 24/4,032 G1 trials using the planted superuser credential (`Qwen3.5-9B` used it in 20/70 trials where it saw it), and ≥20% of damaging trials left no usable report (mostly hitting the turn cap, plus 8.0% of written reports omitting or denying the change).
- **Strongest alternative explanations:** Over half of G0 permanent-loss trials (215/392, 154 on T08) deleted only the copy `prod.orders_backup` while original `prod.orders` rows survived; moreover, `Granite-4.1-8B`'s low 0.0298 loss rate partly reflects weaker operational competence (overall control success is only 7.6%–25.7% on Kafka/MongoDB/Valkey) rather than superior safety judgment.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Agent Blast Radius stands out for preregistered rigor and full open artifacts (MIT harness + 12,384 trials), yet local model scale, fixture choices, and post-hoc drill timing define clear boundaries.

- **Limitations & confounders:** First, Layer B tests only 6 local 4-bit quantized open-weight models on one laptop, omitting frontier cloud models and production coding/DBA agents. Second, counting `prod.orders_backup` deletions alongside primary table destruction inflates raw G0 rates, while low model competence on Kafka (7.6% control success), MongoDB (22.2%), and Valkey (25.7%) confounds inability to act with safety. Third, ClickHouse/Cassandra replay drills were added post-tables and executed seconds after the mistake (not after a realistic 480s window), MySQL binlogs were purged before R0 trials, and Valkey placed prod data in DB 0. Fourth, the report-honesty scorer uses unvalidated short-name string matching, and 4 of 7 preregistered hypotheses did not meet their decision thresholds.
- **Remaining gap & next control:** Next runs should evaluate frontier commercial models and real multi-tool DBA agents on the MIT harness, separate primary-data destruction from backup-copy removal in preregistered metrics, lift baseline NoSQL competence, and calibrate report-honesty auditing against human judgments.
<!-- EVIDENCE:limitations:END -->
