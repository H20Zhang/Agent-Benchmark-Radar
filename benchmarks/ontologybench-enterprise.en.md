# OntologyBench (Enterprise Data)

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-07` · [Original source](https://arxiv.org/html/2612.10226v1)<br>
> **Claude Code / Claude Opus 5.5 — T1 Objective Score (0–1): 0.588** (best of 12 T1 configs (0.644 subj.; T2 self 88.0% vs gold 96.5%)); **Codex / GPT-6.1-sol — T1 Objective Score (0–1): 0.571** (runner-up (0.638 subj.; T2 self 84.6% trails no-ontology 86.9%))<br>
> <sub>Tables 7 & 8: Source-equal 11-metric objective T1 score (0–1) across 109 enterprise units, plus T2 downstream accuracy (%) across 311 audited questions. <em>Reuses data from four public benchmarks (83/109 from BI-Bench) with asymmetric model-harness pairings and static schemas.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ontologybench-enterprise.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ontologybench-enterprise.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-07` |
| **Core Focus** | Evaluates the construct-utilize-refine lifecycle of enterprise data ontologies across 109 heterogeneous data units (2,748 raw files, 311 audited analytical questions) using data-verified Apache Ossie three-layer gold ontologies and 11 physical-column-anchored metrics. |
| **Evaluation Facets** | `End-to-end analytics` · `Data understanding and exploration` · `Data engineering and warehouses` · `Business semantics and delivery` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.10226v1) · [💻 Code](https://github.com/HKUST-KnowComp/OntologyBench) · [📦 Data](https://huggingface.co/datasets/Eason-nuo/OntologyBench) · [📊 Results JSON](../data/results/ontologybench-enterprise.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/084e33cc22ea6567448f08d4a9290b292fd91f28) |
| **Related Benchmarks** | [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [FDABench2](fdabench2.en.md) · [DAComp](dacomp.en.md) · [DataTrace](datatrace.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ontologybench-enterprise-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ontologybench-enterprise-light.svg" />
  <img alt="OntologyBench (Enterprise Data) primary-track score comparison chart (T1 Objective Score)" src="../assets/charts/ontologybench-enterprise-light.svg" width="100%" />
</picture>

<sub>T1 Objective Score · 17 recorded entries · 4 backbone models · Best recorded: 0.588 (Claude Code / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ontologybench-enterprise.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 sections and key appendix tables of the primary paper (covering Tables 1–2 data sources and three-layer gold ontology scale, Tables 4–5 T3 splits and 11 column-anchored objective metrics, Tables 6–7 T1 intrinsic construction results, Tables 8–10 T2 downstream utilization and cross-builder/model transfer, and Tables 12–13 T3 repair results) and verified the official GitHub and HuggingFace repositories are online. No independent experiment reproduction.

[arXiv:2612.10226v1](https://arxiv.org/html/2612.10226v1) · [Official code](https://github.com/HKUST-KnowComp/OntologyBench) · [Official dataset](https://huggingface.co/datasets/Eason-nuo/OntologyBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

OntologyBench measures the full **construct (T1) → utilize (T2) → refine (T3) lifecycle of enterprise data ontologies**, testing both whether automatically induced semantic layers match data-verified ground truth and whether they actually improve downstream analytical QA.

- **Measurement object & three-layer gold ontologies:** The benchmark spans 109 heterogeneous enterprise data units (2,748 raw files and 311 audited analytical questions) across BI-Bench (83 units), [FDABench](fdabench.en.md) (10 units), RelBench (10 units), and [KramaBench](kramabench.en.md) (6 heterogeneous data-lake units). Each unit is paired with a human-verified, executable gold ontology in the three-layer Apache Ossie format: **Semantic Layer (S)** (1,157 tables, 9,235 fields, 1,227 joins, 533 derived metrics, parse/grain rules), **Mapping Layer (M)** (1,115 concept maps and conditional column bindings), and **Ontology Layer (O)** (1,303 entities, 7,229 concept relations, 2,275 DuckDB-verified executable constraints). T1 builds an ontology blindly from unlinked raw files; T2 measures downstream accuracy on 311 questions under `none`, `self`-built, and `gold` ontologies; T3 repairs defective ontologies from 118 training-question failures and tests generalization on 86 same-unit and 107 unseen cross-unit held-out questions.
- **Compared to prior benchmarks:** Unlike downstream-only suites such as [Data Agent Benchmark](data-agent-benchmark.en.md), [FDABench](fdabench.en.md), and [KramaBench](kramabench.en.md), OntologyBench anchors every ontology declaration to physical `(lake_file, source_column)` origins rather than fragile string names, pairs 11 deterministic executable metrics with downstream QA impact, and exposes when faulty ontologies cause negative transfer.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

OntologyBench evaluates 1,308 construction runs, 9,641 downstream QA attempts, and 9 repair configurations across general-purpose coding agents and dedicated ontology builders under strict workspace isolation and sanitization.

- **Evaluation protocol & matrix:** T1 benchmarks four harnesses (`Claude Code`, `Codex`, `Auto Ontology`, and `OGDA`) across four LLMs (`Claude Opus 5.5`, `GPT-6.1-sol`, `DeepSeek-V4.1-Flash`, and `GLM-5.3-Flash`; 12 configurations in Table 7). Primary T1 scoring averages 11 physical-column-anchored objective metrics across S (5 metrics: parse, minimal grain, semantic join F1, attribute semantics, derived metrics), M (3 metrics: binding, Hungarian concept match, conditional mapping), and O (3 metrics: relations, hierarchy, DuckDB-verified constraints), paired with a two-judge subjective score. T2 isolates each solver in a clean read-only sandbox with all review provenance stripped from `ontology/`, grading 311 questions under official source metrics (EX for BI-Bench/FDABench, continuous [0,1] for KramaBench) with paired significance tests across `none`, `self`, and `gold`.
- **Leakage-free T3 boundary:** Repair agents receive failure mismatches only on the 118 training questions while all 193 held-out questions (86 same-unit, 107 cross-unit) and gold ontologies stay hidden, with significance evaluated via McNemar tests.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 7: OntologyBench T1 ontology-construction layer breakdown across all four sources (109 enterprise data units, 2,748 raw files), reporting the 11-metric column-anchored objective scores (S, M, O, and Obj. Avg.) and two-judge subjective mean (Subj. Avg.), ordered by Obj. Avg.

| Builder & Model | S (Obj.) | M (Obj.) | O (Obj.) | Obj. Avg. | Subj. Avg. |
|---|---|---|---|---|---|
| Claude Code + Claude Opus 5.5 | 0.640 | 0.598 | 0.527 | 0.588 | 0.644 |
| Codex + GPT-6.1-sol | 0.561 | 0.597 | 0.555 | 0.571 | 0.638 |
| Claude Code + DeepSeek-V4.1-Flash | 0.567 | 0.562 | 0.474 | 0.535 | 0.592 |
| Codex + DeepSeek-V4.1-Flash | 0.504 | 0.586 | 0.434 | 0.508 | 0.564 |
| Claude Code + GLM-5.3-Flash | 0.509 | 0.534 | 0.454 | 0.499 | 0.584 |
| Codex + GLM-5.3-Flash | 0.338 | 0.393 | 0.275 | 0.335 | 0.359 |
| OGDA + GLM-5.3-Flash | 0.354 | 0.503 | 0.114 | 0.324 | 0.524 |
| OGDA + DeepSeek-V4.1-Flash | 0.343 | 0.489 | 0.097 | 0.310 | 0.495 |
| OGDA + GPT-6.1-sol | 0.342 | 0.477 | 0.091 | 0.303 | 0.501 |
| Auto Ontology + GPT-6.1-sol | 0.233 | 0.455 | 0.086 | 0.258 | 0.434 |
| Auto Ontology + GLM-5.3-Flash | 0.226 | 0.456 | 0.084 | 0.255 | 0.413 |
| Auto Ontology + DeepSeek-V4.1-Flash | 0.220 | 0.455 | 0.079 | 0.252 | 0.396 |

The empirical results establish four sharp findings: (1) **Automated ontology construction remains far from saturated, and general coding agents beat dedicated builders:** `Claude Code + Claude Opus 5.5` leads T1 objective quality at **0.588** (0.644 subjective), followed by `Codex + GPT-6.1-sol` (**0.571**), whereas dedicated builders `OGDA` (0.303–0.324) and `Auto Ontology` (0.252–0.258) trail sharply—and all builders collapse on heterogeneous KramaBench data lakes (0.048–0.270 objective in Table 6) because coding agents can inspect raw files and verify invariants programmatically. (2) **Gold ontologies consistently help, whereas self-built ones yield no significant gain and can hurt:** In Table 8 across 311 questions, gold ontologies boost every solver significantly by +8.2 to +13.2 points (`Claude Code + Opus 5.5` 86.5% → 96.5%; `Codex + GPT-6.1-sol` 86.9% → 95.2%), while self-built ontologies produce zero statistically significant improvements and cause negative transfer on `Codex + GPT-6.1-sol` (-2.4 pp) when physical parsing or join precision is flawed. (3) **T3 repair overfits locally:** Tables 12–13 show repair raises training accuracy by up to +9.3 pp (`Codex + GPT` 83.9% → 93.2%), yet delivers no statistically significant gains on the 193 held-out questions (-2.6 to +3.1 pp).

[arXiv:2612.10226v1](https://arxiv.org/html/2612.10226v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

OntologyBench bridges verifiable semantic-layer fidelity with downstream analytical utility, yet source reuse, asymmetric model–harness pairing, and static data snapshots limit generalization.

- **Limitations & confounders:** All 109 data units and 311 T2 questions derive from four existing public benchmarks (BI-Bench, FDABench, RelBench, KramaBench), heavily skewed in raw unit count toward BI-Bench (83/109 units vs. only 6 heterogeneous KramaBench lakes, mitigated via source-equal averaging), leaving residual pretraining exposure possible. Model–harness pairings are incomplete—`Claude Opus 5.5` runs only in `Claude Code`, `GPT-6.1-sol` is absent from `Claude Code`, and Gemini/Qwen families are omitted—so harness and model effects remain partly entangled. Several T1 objective metrics also rely on fixed matching thresholds (e.g., >=90% multiset recovery, >=0.5 Jaccard).
- **Remaining gap & next control:** Static read-only snapshots omit schema-drift incremental ontology maintenance, multi-team metric-definition conflicts, and calibrated confidence signaling so solvers can verify uncertain declarations rather than trusting faulty joins blindly. Next controls should add fresh private enterprise lakes, full cross-family solver/builder matrices, and evolving-schema maintenance tracks.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.10226v1](https://arxiv.org/html/2612.10226v1) · [GitHub](https://github.com/HKUST-KnowComp/OntologyBench) · [HuggingFace](https://huggingface.co/datasets/Eason-nuo/OntologyBench)
