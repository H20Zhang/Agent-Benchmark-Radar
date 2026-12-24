# StatValidBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-16` · [Original source](https://arxiv.org/html/2612.26972v1)<br>
> **StatValidAgent · GPT-5 mini — Simulation Supported Rate (%): 97.2%** (70/72 (Generic 66/72 = 91.7%; 6-model mean 74.1%→85.4%)); **StatValidAgent · Claude Opus 4.7 — Public-Data Supported Rate (%): 95.0%** (19/20 (Generic 17/20 = 85.0%; 4-model mean 73.8%→86.3%))<br>
> <sub>Section 5.2 & Appendix Table A1: Supported-answer rate across 72 controlled simulation tasks (6 pitfalls) and 20 public-data transfer tasks under deterministic keys and single runs. <em>Primary grading checks only the categorical answer choice without automated trace verification, uses single runs, and evaluates author-adapted comparator scaffolds.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](statvalidbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/statvalidbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-16` |
| **Core Focus** | Benchmarks whether data-analysis agents produce statistically supported conclusions across 72 controlled simulation tasks (6 study-design pitfalls with executable keys) and 20 expert-confirmed public-data tasks, separating workflow completion from valid statistical inference. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Statistics and causality` · `Code and research workspaces` · `Answer quality` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.26972v1) · [💻 Code](https://github.com/liangyou03/StatValidBench) · [📊 Results JSON](../data/results/statvalidbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/bad967a4fc6dce3dfc5a738a4166f3117e9b260d) |
| **Related Benchmarks** | [AI4Sci-Bench](ai4sci-bench.en.md) · [DeltaScience](deltascience.en.md) · [HEP-Ex-Bench](hep-ex-bench.en.md) · [StructReveal-Bench](structreveal-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/statvalidbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/statvalidbench-light.svg" />
  <img alt="StatValidBench primary-track score comparison chart (Supported-Answer Rate (%))" src="../assets/charts/statvalidbench-light.svg" width="100%" />
</picture>

<sub>Supported-Answer Rate (%) · 36 recorded entries · 5 backbone models · Best recorded: 97.2% (StatValidAgent / GPT-5-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/statvalidbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 7 sections and Appendices A.1–A.7 of the primary paper (covering Table 1 six statistical settings and executable reference analyses, Sections 5.1–5.3 six-model paired simulation results and four-scaffold comparisons, Appendix Table A1 complete model-by-scaffold support counts on 72 simulation and 20 public-data tasks, Table A2 matched walkthrough, and human audit workflow), and verified the official GitHub repository is accessible online. No independent experiment reproduction.

[arXiv:2612.26972v1](https://arxiv.org/html/2612.26972v1) · [Official code & data](https://github.com/liangyou03/StatValidBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

StatValidBench measures **statistical conclusion support in data-analysis agents**, directly testing whether an agent's final scientific claim follows from the raw data under stated study conditions across the full context → analysis → evidence → answer chain rather than merely rewarding bug-free code execution.

- **Two-source construction & six statistical pitfalls:** Each task packet supplies a raw CSV `D_t`, scientific question `Q_t`, variable definitions and study context `M_t` (specifying the independent unit, target estimand, grouping/repeated measures, adjustment covariates, or discovery/confirmation splits without naming the pitfall or prescribing a statistical method), and fixed categorical options `A_t` (`positive`/`negative`/`none` at a shared two-sided `α=0.05` threshold for directional tasks; `target met`/`target not met` for grouped prediction). The suite separates two non-pooled partitions: (1) **72 controlled simulation tasks** across six statistical settings (Table 1: Multiplicity via Benjamini–Hochberg, Confounding via baseline-severity adjustment, Grouped validation via participant-grouped CV AUC, Rate normalization via count/exposure rate difference, Population weighting via fixed-weight stratum standardization, and Post-selection via independent confirmation sample), with 12 tasks per setting (6 standard, 6 harder) whose answer keys are recomputed directly by prespecified executable reference code; and (2) **20 public-data transfer tasks** built over 12 BLADE CSVs (58–2,568 rows) with freshly authored prompts, stripped provenance identifiers, dual prespecified statistical specifications, and expert confirmation (9 positive, 2 negative, 9 none).
- **Compared to prior benchmarks:** Unlike execution-centric suites such as [DSGym](dsgym.en.md) and [DA-Code](da-code.en.md), expert-choice comparisons like BLADE, or standalone statistical/causal reasoning suites like [StatABench](statabench.en.md), [StatFormBench](statformbench.en.md), and [CausalDS](causalds.en.md), StatValidBench embeds six recurring study-design pitfalls inside executable tabular workflows with deterministic answer keys rather than LLM judges.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

StatValidBench pairs a six-model primary protocol comparison with a four-model × four-scaffold transfer evaluation to separate base model capability from workflow-level statistical scaffolding.

- **Controlled evaluation protocol:** The primary comparison evaluates six models (`Claude Opus 4.7`, `DeepSeek V4 Pro`, `Gemini 2.5 Flash`, `GPT-4o mini`, `GPT-5 mini`, `Qwen3 Coder Next`) across all 72 simulation tasks under a matched `Generic Agent` baseline versus `StatValidAgent` (a four-stage Task Interpreter → Design Auditor → Analysis Engine → Evidence Record & Answer-Support Check loop sharing the exact same backbone, task packet, and local tool), yielding 864 runs (432 matched pairs) analyzed via a 95% t-interval over the six model-level paired gains. A secondary four-scaffold sweep compares `Generic Agent`, `StatValidAgent`, `CodeAct`, and `ScienceAgent Self-Debug` on all 72 simulation and 20 public-data tasks across four models (1,472 runs).
- **Deterministic grading & audit:** Primary scoring checks only exact match between the selected categorical answer `a_t` and the hidden fixed key `y_t` (avoiding LLM-judge bias), while logging claims, numerical evidence, and traces for offline dual-reviewer auditing (Appendix A.4).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Appendix Table A1: Supported-answer counts across four models under Generic Agent (G), StatValidAgent (S), CodeAct (C), and ScienceAgent Self-Debug (D) on 72 controlled simulation tasks (12 per statistical setting with executable reference keys) and 20 public-data transfer tasks (12 BLADE datasets with expert-confirmed keys); single run per condition under identical packets and scoring.

| Model | Sim Generic (/72) | Sim StatValidAgent (/72) | Sim CodeAct (/72) | Sim Self-Debug (/72) | Pub Generic (/20) | Pub StatValidAgent (/20) | Pub CodeAct (/20) | Pub Self-Debug (/20) |
|---|---|---|---|---|---|---|---|---|
| Gemini 2.5 Flash | 54 | 66 | 57 | 61 | 12 | 15 | 12 | 13 |
| GPT-5 mini | 66 | 70 | 67 | 68 | 14 | 17 | 14 | 15 |
| DeepSeek V4 Pro | 63 | 69 | 65 | 67 | 16 | 18 | 15 | 16 |
| Claude Opus 4.7 | 65 | 69 | 66 | 67 | 17 | 19 | 16 | 17 |
| Total | 248 | 274 | 255 | 263 | 59 | 69 | 57 | 61 |

Across all 432 matched simulation pairs over the six models (Sections 5.1–5.2), `StatValidAgent` lifts supported answers from **320/432 (74.1%)** to **369/432 (85.4%)**—a 43.8% relative reduction in unsupported answers and a mean paired gain of **+11.3 pp** (95% t-interval `[2.4, 20.3] pp`). For the two models outside Table A1, `Qwen3 Coder Next` jumps from 42/72 (58.3%) to 61/72 (84.7%, +26.4 pp) and `GPT-4o mini` rises from 30/72 (41.7%) to 34/72 (47.2%, +5.6 pp). By setting, gains concentrate in population weighting (44→61/72, +23.6 pp), post-selection (49→61/72, +16.7 pp), confounding (57→65/72, +11.1 pp), and rate normalization (52→60/72, +11.1 pp), while multiplicity moves only marginally (57→58/72). In the four-scaffold comparison (Table A1), `StatValidAgent` leads every model on both simulation (274/288 = 95.1% vs. Self-Debug 91.3%, CodeAct 88.5%, Generic 86.1%) and public-data tasks (69/80 = 86.3% vs. 76.3% / 71.3% / 73.8%), demonstrating that execution iteration or crash-triggered repair alone does not enforce statistical validity.

[arXiv:2612.26972v1](https://arxiv.org/html/2612.26972v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

StatValidBench moves data-agent evaluation from operational code execution toward justified statistical conclusions, yet its modest scale, single-pass runs, and answer-only grading create clear validity boundaries.

- **Limitations & confounders:** Primary scoring grades only the categorical answer choice without automatically verifying the executed code, numerical evidence, or claim sentence—allowing a keyed answer to be reached via a flawed procedure, while defensible alternative specifications on public data can disagree on categorical thresholds. Single runs per condition leave sampling variance unmeasured; `CodeAct` and `ScienceAgent Self-Debug` are author-adapted scaffolds rather than full official deployments; public-data questions share 12 underlying BLADE CSVs (inducing correlation and residual pretraining contamination risk despite anonymized prompts); and frontier models with statistical scaffolding already reach 95.8%–97.2% on the 72 simulation tasks, indicating rapid ceiling approach on the current six pitfalls.
- **Remaining gap & next control:** The suite does not yet test multi-table cleaning, missingness mechanisms (MAR/MNAR), survival or time-series dependence, or explicit threshold/sidedness comprehension (Appendix A.7 notes α=0.05 and two-sidedness are held fixed rather than ablated). Next controls should score code/evidence traces directly, add multi-seed replicates and official external agent deployments, and expand to uncontaminated real-world studies.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.26972v1](https://arxiv.org/html/2612.26972v1) · [GitHub](https://github.com/liangyou03/StatValidBench)
