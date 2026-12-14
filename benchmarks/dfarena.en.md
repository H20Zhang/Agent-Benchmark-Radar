# dfArena: an evaluation framework for cross-backend agentic DataFrame programming

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-02` · [Original source](https://arxiv.org/pdf/2612.04701v1)<br>
> **Codex / GPT-6 Astra — DAB Interactive 4-backend Avg: 76.2%** (Clarified Avg 84.1%, Direct Avg 76.7%); **Codex / GPT-6 Astra — PrepBench Interactive 4-backend Avg: 94.9%** (Clarified Avg 96.0%, PWM Transpilation 3-backend Avg 94.5%)<br>
> <sub>Tables IV & V, Pass@1 (%) on dfArena's 472 curated workloads (104 DAB, 295 PrepBench, 73 PandasBench) across pandas, Polars, Ibis, and PySpark. <em>Excludes Anthropic Claude and Gemini families due to API credit limits, fixes reasoning effort at low, and uses a GPT-6 Astra user simulator for Interactive runs.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dfarena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dfarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-02` |
| **Core Focus** | A containerized evaluation framework for agentic DataFrame programming across four execution backends (pandas, Polars, Ibis, PySpark), three requirement-clarification modes (Direct, Interactive, Clarified), and pandas workflow migration. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Data engineering and warehouses` · `Databases and tables` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.04701v1) · [💻 Code](https://github.com/luweizheng/dfArena) · [📊 Results JSON](../data/results/dfarena.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/e6ffe1e77d7ed1ad5fa2598ae45030d0447cccf7) |
| **Related Benchmarks** | [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [FDABench2](fdabench2.en.md) · [AI4Sci-Bench](ai4sci-bench.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dfarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dfarena-light.svg" />
  <img alt="dfArena primary-track score comparison chart (Pass@1 (%))" src="../assets/charts/dfarena-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 18 recorded entries · 5 backbone models · Best recorded: 76.2% (Codex (Interactive) / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dfarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary PDF and LaTeX source (abstract, introduction, problem formulation, curation and manual verification of all 472 workloads, RQ1–RQ3 tables, failure taxonomies, cost analysis, and appendix structure) and verified the official GitHub repository responds online (arXiv HTML truncates at Table III, so all quantitative tables were verified directly from the official PDF/LaTeX source). No experiment reproduction.

[arXiv:2612.04701v1](https://arxiv.org/pdf/2612.04701v1) · [Official code](https://github.com/luweizheng/dfArena)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

dfArena shifts agentic data-programming evaluation from single-backend (pandas) one-shot code generation to a controlled **4-backend × 3-clarification-mode × 2-workflow** evaluation object, decoupling agent-side implementation errors (`NA`) from human/specification ambiguity and clarification failures (`NH`).

- **Curated dual-setting corpus:** The corpus curates and manually verifies 472 workloads across 12 domains from three real-world sources: DataAgentBench (104 tasks exported to Parquet with DB-specific instructions removed), PrepBench (295 Tableau Prep weekly challenges rewritten as DataFrame tasks preserving realistic ambiguities), and PandasBench (73 Kaggle notebook workflows). Two evaluation settings cover: (1) **NL-driven DataFrame Generation (NLDG)** across `Direct` (initial prompt only), `Interactive` (multi-turn clarification with a simulated user), and `Clarified` (full curated rules upfront) over pandas 2.3.3, Polars 1.39.3, Ibis 12.0.0 (DuckDB 1.5.1), and PySpark 4.2.0; and (2) **Pandas Workflow Migration (PWM)** contrasting direct code transpilation against semantic regeneration from recovered NL specifications.
- **Dual failure taxonomies:** NLDG separates six agent-side error types (`NA1–NA6`: task planning, data interpretation, operation logic, workflow composition, output delivery, incomplete solution) from three human/specification categories (`NH1–NH3`: unclear task rules, unclear output rules, clarification issues); PWM defines `P1–P7` (implicit pandas semantics, data interpretation, operation errors, workflow errors, incomplete, materialization errors, and distorted recovered specifications).
- **Compared to prior benchmarks:** Relative to snippet-level DS-1000 or single-backend DataAgentBench and DA-Code, dfArena explicitly measures cross-backend semantic consistency (`All 4` / `All 3` intersection pass rates), multi-turn clarification net gain (`G_rel`), and matched multi-harness (Codex, OpenCode, Claude Code) cost-accuracy trade-offs inside one reproducible containerized harness.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All runs execute inside isolated Docker containers (Python 3.11.15); submitted programs are frozen before deterministic validation against private references (task validators for DAB, configurable schema/key/value/ordering table comparator for PrepBench, cell-output equivalence for PandasBench) with zero evaluation feedback returned for repair.

- **Models, harnesses, and run scale:** Main NLDG runs total 20,400 executions (104 DAB tasks × 5 models × 3 modes × 4 backends = 6,240; 295 PrepBench tasks × 4 models excluding GPT-5.5 = 14,160), alongside 876 PWM code-transpilation runs (73 tasks × 4 models × 3 target backends) and 5,760 matched harness runs across Codex, OpenCode, and Claude Code. All models fix `reasoning effort = low`; Interactive mode uses `GPT-6 Astra` as the programmatic user simulator backed by hidden curated rules.
- **Controlled clarification skill & cost accounting:** A 15-task DAB subset (720 records) isolates missing business rules (`F/S/M/A1/A2/A3`) to test a reusable clarification skill; amortized cost per correct result (`C_correct`) uses Nov 26, 2026 API prices across all retained runs (including failures), excluding user-simulator and human specification costs.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table IV (NLDG, DAB n=104 tasks across pandas, Polars, Ibis, and PySpark): 4-backend mean Pass@1 (%) for 5 models at low reasoning effort across Direct, Interactive, and Clarified modes, plus Clarified All-4 backend intersection pass rate (%).

| Model | Direct Avg (%) | Interactive Avg (%) | Clarified Avg (%) | Clarified All 4 (%) |
|---|---|---|---|---|
| GPT-6 Astra | 76.7 | 76.2 | 84.1 | 80.8 |
| GPT-6.1 Sol | 68.3 | 70.4 | 79.8 | 72.1 |
| GPT-5.5 | 57.9 | 61.1 | 68.5 | 55.8 |
| Kimi K3 | 54.8 | 59.4 | 61.1 | 39.4 |
| GLM-5.3 | 51.4 | 55.3 | 60.6 | 33.7 |

Source: [Table IV; Tables V–VII and Sections IV-B through IV-D](https://arxiv.org/pdf/2612.04701v1).

- **What the comparison supports:** (1) **Bottleneck shift from coding to requirement interpretation:** Under `Clarified` specs, `GPT-6 Astra` reaches 84.1% DAB (`All 4`: 80.8%) and 96.0% PrepBench (`All 4`: 92.5%) with only 5.5% and 1.8% agent-side (`NA`) failure rates—65.2% (DAB) and 55.3% (PrepBench) of its remaining errors stem from specification ambiguity (`NH`). By contrast, open-weight `Kimi K3` and `GLM-5.3` still suffer substantial cross-backend coding errors (PySpark trails pandas by 11.9 and 10.8 pp on Clarified PrepBench; PWM All-3 transpilation pass rate is only 31.5% and 12.3% vs. 87.7% for `GPT-6 Astra`). (2) **Clarification is double-edged and skills saturate:** On ambiguity-heavy PrepBench, `Interactive` boosts `GPT-6 Astra` from 54.8% to 94.9% (`G_rel = 97.3%`), yet on DAB it dips from 76.7% to 76.2% (`G_rel = -6.5%`, 43 gains vs. 45 regressions) because imprecise replies derail independent exploration. On the 15-task missing-rule ablation, the clarification skill lifts `Kimi K3` by +10.0 pp (31→37/60, though raising cost/correct from $0.477 to $0.522) while yielding zero gain on `GPT-6 Astra` (56/60 in both A1 and A2). (3) **Small harness aggregates hide per-task divergence:** Across 5,760 matched runs, Codex, OpenCode, and Claude Code span only 1.50–2.78 pp in aggregate Pass@1, yet disagree on 38.06% of DAB configurations for `GLM-5.3` and `Kimi K3`.
- **Strongest alternative explanations:** DAB `Interactive` regressions partly reflect wording choices of a single simulated user (`GPT-6 Astra`) rather than real domain experts; additionally, PWM semantic regeneration and code transpilation retain post-review asset revisions and reruns, so the authors explicitly caution against treating them as a strict causal contrast.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

dfArena cleanly exposes how frontier coding agents shift from syntax/API bottlenecks toward requirement-interpretation bottlenecks across DataFrame backends, yet model coverage, simulator fidelity, and distributed scale leave clear boundaries.

- **Limitations & confounders:** First, API credit constraints excluded Anthropic Claude and Google Gemini models (and omitted `GPT-5.5` from PrepBench), while locking every run to `reasoning effort = low`. Second, `GPT-6 Astra` acts simultaneously as both the top evaluated model and the Interactive user simulator, introducing potential same-family pragmatic bias. Third, all 472 workloads derive from public benchmarks (DAB, PrepBench, PandasBench) executed in single-host Docker containers rather than distributed clusters, leaving distributed PySpark execution optimization and memory scaling untested, and harness comparisons omit lightweight ReAct baselines.
- **Remaining gap & next control:** Next iterations should incorporate Claude and Gemini families across matched low/medium/high reasoning budgets, replace the single-model simulator with cross-family simulators and human domain analysts, and evaluate distributed execution efficiency (runtime, shuffle cost, OOM failures) alongside output correctness on fresh private workloads.
<!-- EVIDENCE:limitations:END -->
