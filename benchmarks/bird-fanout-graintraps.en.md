# BIRD-FanOut & GrainTraps: evaluating fan-out over-counting and grain traps in Text-to-SQL agents

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-21` · [Original source](https://arxiv.org/html/2611.29009v2)<br>
> **Grain-FD (tool) / Claude Sonnet 5.5 — BIRD-FanOut train correct: 171 / 229** (10 fan-out errors vs. 151/229 and 31 errors with no evidence; FD (tool) reaches 172/229); **Grain-FD / GPT-5.6 Luna — BIRD-FanOut train correct: 171 / 229** (8 fan-out errors; GrainTraps no-evidence best Claude Sonnet 5.5 165/168)<br>
> <sub>Table 1 & Appendix C Tables 2–4, 229 reviewed distorted BIRD-FanOut train questions and 168 non-control GrainTraps runs across 8 LLM agents × 7 evidence arms (38,232 agent runs). <em>All gold reviews and judged fan-out labels come from LLM judges with zero human annotation, and agents see only the known tables read by reference queries.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](bird-fanout-graintraps.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/bird-fanout-graintraps.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-21` |
| **Core Focus** | A dual Text-to-SQL diagnostic suite (BIRD-FanOut: 486 reviewed BIRD questions; GrainTraps: 59 synthetic six-trap questions) and data-grounded grain audit measuring silent join fan-out over-counting and Grain-FD mitigation across SQL agents. |
| **Evaluation Facets** | `Text-to-SQL` · `Data understanding and exploration` · `Business semantics and delivery` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.29009v2) · [💻 Code](https://github.com/ahmed-mahran/misqal) · [📊 Results JSON](../data/results/bird-fanout-graintraps.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/a13501e40a098a8c76fd3bb925eb7ebaa85af3b7) |
| **Related Benchmarks** | [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [LOCuST](locust.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) · [CAT-BIRD & CAT-Spider](cat-bird-spider.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bird-fanout-graintraps-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bird-fanout-graintraps-light.svg" />
  <img alt="BIRD-FanOut &amp; GrainTraps primary-track score comparison chart (Correct (/229))" src="../assets/charts/bird-fanout-graintraps-light.svg" width="100%" />
</picture>

<sub>Correct (/229) (tasks) · 32 recorded entries · 8 backbone models · Best recorded: 171 tasks (Grain-FD (tool) / Claude Sonnet 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/bird-fanout-graintraps.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary HTML paper (abstract, introduction, Proposition 2.1 grain condition, data-grounded fan-out audit across eight SQLite benchmarks, BIRD-FanOut and GrainTraps construction, 38,232-run controlled experiment across eight LLM agents and seven evidence arms, Appendices A–E tables, and limitations) and verified the official GitHub repository (`misqal`) responds online. No experiment reproduction.

[arXiv:2611.29009v2](https://arxiv.org/html/2611.29009v2) · [Official code](https://github.com/ahmed-mahran/misqal)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

BIRD-FanOut & GrainTraps targets one of the most dangerous silent failure modes in Text-to-SQL—**aggregate fan-out over-counting and grain mismatch**—introducing both a data-grounded query-level audit and two reusable benchmark suites showing that standard set-based Execution Accuracy (EX) not only hides multiplicity bugs in model outputs but also suffers from distorted gold answers.

- **Data-grounded grain audit & dual benchmark release:** Formalizing OLAP summarizability at the SQL relation level (Proposition 2.1), the paper identifies two schema-invisible facts—each measure's entity grain and each join key's row-repetition factor—and audits eight public SQLite benchmarks (Table 5). Fan-out distorts 4.2% of BIRD dev golds (median 6.3× inflation), BIRD's independent Nov 2025 revision changed 44% of definite-flagged golds vs. 16% of unflagged ones, and enterprise BEAVER warehouse query logs hit **23.9%** distorted golds (22/92; generated warehouse 9.1%, network 10.3%), whereas Spider 1.0 is ≤0.2%. The release provides: (1) **BIRD-FanOut**, 486 reviewed BIRD questions (295 distorted: 229 train [183 strictly held out from Grain-FD design + 46 design] and 66 dev, plus 191 intended controls where counting repeats is right); and (2) **GrainTraps**, 59 synthetic SQLite questions across three databases (`bookings`, `supply`, `shop`; 29 explicit + 27 vague twins + 3 controls) isolating six traps (Fan, Chasm, Many-to-many, Rank-then-attach, Projection join, and NULL split).
- **Direct fan-out & grain error measurement:** Alongside answer accuracy, the protocol tracks exact fan-out matches (reproducing the distorted gold or agreed trap query) and LLM-judged fan-out/grain errors, preventing non-fan-out errors from masking data-model evidence gains.
- **Compared to prior benchmarks:** Unlike BIRD, Spider, and Spider 2.0—which assume gold queries are fan-out-free and score solely via output match—BIRD-FanOut & GrainTraps turns data-model cardinality checking and grain-aware functional dependencies (`Grain-FD`) into a controlled agent benchmark.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The main controlled study runs 8 LLM agents across 7 evidence arms inside a SQLite tool harness (`38,232` total agent runs; known-tables setting showing only the reference queries' tables, up to 50 `execute_sql` steps before calling `submit_answer`).

- **Eight agents & seven evidence arms:** Across three error tiers, evaluation covers `Claude Sonnet 5.5`, `Claude Haiku 5.5`, `GPT-5.6 Luna`, `DeepSeek V4.1 Flash`, `GPT-5.6 Terra`, `GLM-5.3-Flash`, `Gemini 3.5 Flash-Lite`, and `Nemotron 3.5 Super` (NVIDIA Nemotron 3.5 Super VL 120B-A12B). Seven arms vary only the data-derived evidence supplied: `no evidence`, `Stats` (per-column cardinality stats), `Stats+Rep` (adding join-key repetition counts), `FD` (qualitative functional dependency labels), `FD (tool)` (mandatory `cardinality_matrix` tool call), `Grain-FD` (stating each measure's grain, repetition per key, and blank-broken dependencies), and `Grain-FD (tool)`. GrainTraps runs 3 repeats per question (56 non-control questions × 3 = 168 runs/cell); BIRD-FanOut train runs once per question (229 distorted questions = 1,832 runs/arm).
- **Token cost & sanity checks:** Evidence is precomputed and cached per table (up to 27 min on 5 GB BIRD tables); median input tokens per BIRD train run grow from 4.4k (`no evidence`) to 8.7k (`Grain-FD`) and 7.7k (`Grain-FD (tool)`). On 150 ordinary BIRD Mini-Dev questions, `FD (tool)` causes no regression (+1.0 pts [-2.0, +4.2]).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Appendix C Tables 2, 3, and 4 (BIRD-FanOut train, 229 reviewed distorted questions & GrainTraps, 168 non-control runs, known-tables SQL agent protocol): per-model BIRD-FanOut correct count (/229) and fan-out errors (Table 4) under no evidence and Grain-FD (tool), alongside GrainTraps no-evidence correct runs (/168).

| Model | No-Evidence Correct (/229) | No-Evidence Fan-Out Errors | Grain-FD (tool) Correct (/229) | Grain-FD (tool) Fan-Out Errors | GrainTraps No-Evidence Correct (/168) |
|---|---|---|---|---|---|
| Claude Sonnet 5.5 | 151 | 31 | 171 | 10 | 165 |
| Claude Haiku 5.5 | 152 | 32 | 150 | 35 | 162 |
| GPT-5.6 Luna | 148 | 37 | 164 | 11 | 150 |
| DeepSeek V4.1 Flash | 140 | 36 | 150 | 31 | 147 |
| GPT-5.6 Terra | 142 | 43 | 147 | 27 | 145 |
| GLM-5.3-Flash | 134 | 46 | 130 | 39 | 130 |
| Gemini 3.5 Flash-Lite | 122 | 64 | 133 | 45 | 88 |
| Nemotron 3.5 Super | 116 | 48 | 112 | 42 | 83 |

Source: [Appendix C Tables 2–4; Tables 1, 5–11, and Section 6](https://arxiv.org/html/2611.29009v2).

- **What the comparison supports:** (1) **Plain FD labels add nothing over column stats, whereas grain-aware FDs cut fan-out reliably:** Pooled across all 8 models (Table 1), `FD` (12.1%) and `FD (tool)` (13.1%) fail to beat `Stats` (12.8%) on GrainTraps, while `Grain-FD` and `Grain-FD (tool)` cut grain errors from 17.4% (`no evidence`) to 8.3% and 7.7%. On BIRD-FanOut train, `Grain-FD` and `Grain-FD (tool)` reduce fan-out errors from 18.4% (`no evidence`) and 17.0% (`Stats`) down to 13.6% and 13.1%—and replicate on the 183 strictly held-out questions from 16.1% to 12.4% and 12.2% (Table 11: 236 → 181 / 179 errors). (2) **Proactive data checking separates tiers:** Without evidence, GrainTraps error rates span 2% (`Claude Sonnet 5.5`: 3/168, checking data in 98% of runs) to 42% (`Nemotron 3.5 Super`: 70/168, checking in only 11%, Table 6), yet merely instructing models to check raises tool calls without cutting errors. (3) **Why overall accuracy rises less (+3 pts):** Pooled BIRD accuracy climbs modestly from 60.3% to 63.2–63.3% because 127 of the 229 distorted train questions include BIRD formula hints that explicitly prescribe the over-counted query, and remaining failures stem from non-fan-out mistakes and failure to compose per-table facts across joins.
- **Strongest alternative explanations:** GrainTraps was synthesized by a Claude agent and filtered to questions solvable by strong models, and without evidence the two Claude models make far fewer errors (3 and 5 of 168) than the other six models (18–70); cross-model rankings on GrainTraps may therefore reflect generator affinity, making within-model cross-arm contrasts the cleanest evidence.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

BIRD-FanOut & GrainTraps brings dimensional-modeling grain theory and data-grounded auditing into Text-to-SQL evaluation, yet zero human annotation, known-table scoping, and SQLite-only scope constrain generalizability.

- **Limitations & confounders:** First, zero humans annotated or verified any data: BIRD-FanOut gold corrections, column roles, and Table 4 judged fan-out errors all rely on LLM judges—two of which (`Claude Haiku 5.5` and `GPT-5.6 Terra`) are also evaluated models (although judge-free exact fan-out and audit signals agree, and batch re-judging agrees on 98.7%). Second, main runs expose only the reference queries' tables (shrinking BIRD's schema to 27%), easing schema discovery relative to full production databases. Third, the seven arms ran on different dates in November 2026 (`Stats+Rep` last without same-day repeats), leaving subtle inter-arm contrasts exposed to silent provider updates. Fourth, GrainTraps is small (59 questions) with no held-out split, 46 BIRD train questions served in Grain-FD rule design, and auditing covers SQLite only (relying on `rowid`, omitting Spider 2.0's BigQuery/Snowflake warehouses and EHRSQL subquery joins).
- **Remaining gap & next control:** Next steps should apply independent human expert verification to BIRD-FanOut golds and composite-key measure grains, extend the data-grounded audit to cloud SQL dialects (Snowflake, BigQuery, PostgreSQL) including subquery joins, and test query-level runtime auditing that checks each agent's draft SQL directly against the database before final submission.
<!-- EVIDENCE:limitations:END -->
