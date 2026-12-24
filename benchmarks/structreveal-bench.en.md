# StructReveal-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-14` · [Original source](https://arxiv.org/html/2612.22335v1)<br>
> **PlotPilot · GPT-5.4 — All Accuracy (0–1): 0.711** (Hard 0.602; +6.67 pp over best external baseline PandasAI (0.644)); **PlotPilot · DeepSeek V3.2 — All Accuracy (0–1): 0.654** (still leads matched TaskWeaver + Visual (0.590) by 6.44 pp)<br>
> <sub>Table 3: Full StructReveal-Bench (300 statistically deceptive raw-table tasks, 3-run mean ± SD) across three backbones and four agents. <em>V1 releases no public data/code repo, Table 3 VLM access is only matched on DeepSeek V3.2 (Table 4), and explanation metrics use a single DeepSeek V3.2 judge.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](structreveal-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/structreveal-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-14` |
| **Core Focus** | Benchmarks evidence-aware claim adjudication across 300 statistically deceptive raw-table tasks (10 deception types, 5 workflow demands including a visualization-driven subset), exposing evidential failures when aggregate summaries mask hidden structure. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Data understanding and exploration` · `Statistics and causality` · `Code and research workspaces` · `Answer quality` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.22335v1) · [📊 Results JSON](../data/results/structreveal-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/4dea36fcf91180e31af8e9a713d0267302194803) |
| **Related Benchmarks** | [AI4Sci-Bench](ai4sci-bench.en.md) · [MariBench](maribench.en.md) · [StatValidBench](statvalidbench.en.md) · [FDABench2](fdabench2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/structreveal-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/structreveal-bench-light.svg" />
  <img alt="StructReveal-Bench primary-track score comparison chart (All Accuracy (0–1))" src="../assets/charts/structreveal-bench-light.svg" width="100%" />
</picture>

<sub>All Accuracy (0–1) · 16 recorded entries · 3 backbone models · Best recorded: 0.711 (PlotPilot / GPT-5.4) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/structreveal-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 sections of the primary paper (covering target failure mode and 300-instance ten-deception construction, PlotPilot support-graph and selective-visualization loop, Tables 1–2 standard benchmark controls, Table 3 three-backbone × four-agent three-run main results, Table 4 DeepSeek V3.2 matched visual-access controls, Table 5 two-backbone mechanism ablations, and process-level audits over 150 verifier calls). No public code or dataset repository is linked in v1; no independent experiment reproduction.

[arXiv:2612.22335v1](https://arxiv.org/html/2612.22335v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

StructReveal-Bench measures **evidence-aware claim adjudication with selective visualization in data agents**, targeting **evidential failure**—cases where raw-table computation succeeds yet aggregate summaries hide decisive data structure and leave the resulting claim unsupported.

- **Ten statistical deceptions over raw tables only:** The benchmark comprises **300 raw-table instances** (288 retained from 379 candidates after programmatic uniqueness checks and independent review plus 12 constructed under the same protocol; pre-adjudication reviewer agreement `Cohen's κ = 0.7433`). Instances span ten deception types grouped into three families—**aggregation fallacies** (e.g., subgroup reversals), **relationship misspecification** (nonlinearity or wrong functional form), and **structural blindness** (multimodality, regime shifts, temporal breaks)—organized across five dominant workflow demands (Types A–E, with **Type D** isolating visualization-driven tasks), nine task forms, Easy/Medium/Hard tiers, and single- or multi-file tables. Crucially, **no pre-made charts are provided**: agents receive only raw tables and must diagnose insufficient evidence, actively generate targeted visual or tabular checks, and revise conflicted claims.
- **Compared to prior benchmarks:** Unlike execution and insight suites such as [InsightBench](insightbench.en.md) and [Data Exploration Benchmark](data-exploration-benchmark.en.md), plotting-quality suites like [matplotgym](matplotgym.en.md), or pre-rendered chart QA benchmarks, StructReveal-Bench treats visualization as a claim-conditioned evidence-acquisition action and jointly evaluates deterministic answer accuracy and evidence-grounded explanation validity (`EVS`, `AES-Prec`).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

StructReveal-Bench combines a three-backbone × four-agent main comparison with matched visual-access controls, two-backbone ablations, and verifier trace audits to separate visual tooling from closed-loop adjudication.

- **Evaluation protocol & matched controls:** Table 3 compares `TaskWeaver`, `SheetAgent`, `PandasAI`, and `PlotPilot` (which maintains a provenance-aware support graph, adjudicates sufficient/insufficient/conflict states, selectively plots, and performs localized repair) across `GPT-5.4`, `Qwen3.7-plus`, and `DeepSeek V3.2`, reporting means and sample standard deviations over three runs. Because only `PlotPilot` uses a VLM in Table 3 (native vision for GPT-5.4/Qwen3.7-plus; GPT-4o-mini for DeepSeek V3.2), Table 4 adds **matched visual-access controls** on `DeepSeek V3.2` granting every baseline PlotPilot's plotting tools and GPT-4o-mini vision, while Table 5 ablates visualization, adaptive triggering, and local repair on two backbones.
- **Grading & audits:** Deterministic answer accuracy (`All/Easy/Medium/Hard`) is paired with `EVS` and `AES-Prec` scored by anonymized deterministic `DeepSeek V3.2` (calibrated against human judgments on 120 stratified outputs), plus an independent manual audit of 150 intermediate verifier calls.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Full StructReveal-Bench (300 statistically deceptive raw-table tasks across 5 workflow demands, 3 difficulty levels, and 10 deception types), reporting mean ± sample SD over 3 independent runs; Accuracy on 0–1 scale, with explanation validity (EVS) and precision (AES-Prec) scored by anonymized deterministic DeepSeek V3.2 judge; only PlotPilot uses a VLM (native vision for GPT-5.4/Qwen3.7-plus, GPT-4o-mini for DeepSeek V3.2).

| Agent & Backbone | All Acc (0–1) | Easy Acc (0–1) | Medium Acc (0–1) | Hard Acc (0–1) | EVS | AES-Prec |
|---|---|---|---|---|---|---|
| PlotPilot (GPT-5.4) | 0.711 ± 0.012 | 0.874 ± 0.025 | 0.748 ± 0.023 | 0.602 ± 0.016 | 6.410 ± 0.104 | 0.840 ± 0.026 |
| PandasAI (GPT-5.4) | 0.644 ± 0.016 | 0.749 ± 0.038 | 0.691 ± 0.018 | 0.556 ± 0.004 | 6.154 ± 0.079 | 0.801 ± 0.010 |
| SheetAgent (GPT-5.4) | 0.640 ± 0.009 | 0.847 ± 0.041 | 0.682 ± 0.016 | 0.506 ± 0.020 | 5.956 ± 0.229 | 0.816 ± 0.029 |
| TaskWeaver (GPT-5.4) | 0.622 ± 0.017 | 0.787 ± 0.049 | 0.706 ± 0.023 | 0.473 ± 0.016 | 5.893 ± 0.199 | 0.712 ± 0.025 |
| PlotPilot (Qwen3.7-plus) | 0.689 ± 0.015 | 0.836 ± 0.033 | 0.739 ± 0.010 | 0.576 ± 0.012 | 6.910 ± 0.347 | 0.838 ± 0.040 |
| TaskWeaver (Qwen3.7-plus) | 0.669 ± 0.023 | 0.831 ± 0.025 | 0.703 ± 0.023 | 0.563 ± 0.024 | 6.426 ± 0.229 | 0.794 ± 0.028 |
| PandasAI (Qwen3.7-plus) | 0.632 ± 0.017 | 0.792 ± 0.019 | 0.630 ± 0.019 | 0.558 ± 0.016 | 4.780 ± 0.193 | 0.678 ± 0.028 |
| SheetAgent (Qwen3.7-plus) | 0.629 ± 0.032 | 0.776 ± 0.050 | 0.627 ± 0.051 | 0.561 ± 0.009 | 6.571 ± 0.181 | 0.802 ± 0.042 |
| PlotPilot (DeepSeek V3.2) | 0.654 ± 0.017 | 0.765 ± 0.025 | 0.673 ± 0.027 | 0.587 ± 0.009 | 5.654 ± 0.233 | 0.652 ± 0.031 |
| TaskWeaver (DeepSeek V3.2) | 0.460 ± 0.022 | 0.689 ± 0.028 | 0.445 ± 0.033 | 0.364 ± 0.013 | 4.702 ± 0.268 | 0.653 ± 0.044 |
| SheetAgent (DeepSeek V3.2) | 0.436 ± 0.011 | 0.694 ± 0.025 | 0.470 ± 0.019 | 0.284 ± 0.012 | 4.730 ± 0.326 | 0.597 ± 0.022 |
| PandasAI (DeepSeek V3.2) | 0.414 ± 0.019 | 0.617 ± 0.034 | 0.448 ± 0.021 | 0.289 ± 0.012 | 3.981 ± 0.247 | 0.610 ± 0.034 |

Table 3 demonstrates that general data agents struggle severely on statistically deceptive raw tables: even with `GPT-5.4`, external baselines reach only **0.622–0.644** overall (**0.473–0.556** Hard), dropping to **0.414–0.460** overall (**0.284–0.364** Hard) under `DeepSeek V3.2`. `PlotPilot` reaches **0.711** (+6.67 pp), **0.689** (+2.00 pp), and **0.654** (+19.44 pp) across the three backbones, with gains concentrated heavily in the visualization-driven Type D subset (+21.0, +14.5, and +32.3 pp over the strongest baseline). In Table 4's matched visual-access controls on `DeepSeek V3.2`, giving baselines plotting tools and `GPT-4o-mini` lifts `TaskWeaver` only to 0.590—still 6.44 pp below `PlotPilot` overall and 8.53 pp below on Hard tasks. Ablations (Table 5) reveal strong component interaction: adaptive visualization without repair (`0.544 / 0.512`) actually underperforms no visualization (`0.563 / 0.539`), showing that surfacing conflicts without localized repair hurts adjudication. Process audits (Figure 4C) further highlight fallible verification: state Macro-F1 is 0.759–0.842, false-sufficient rates sit at 4.8%–9.7%, and local repair fixes 66.7%–77.8% of initial errors while introducing 8.3%–15.4% harmful revisions.

[arXiv:2612.22335v1](https://arxiv.org/html/2612.22335v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

StructReveal-Bench cleanly operationalizes evidential failure in raw-table analysis, yet unreleased v1 artifacts, incomplete cross-backbone visual controls, and explanation-judge coupling bound current conclusions.

- **Limitations & confounders:** Paper v1 does not yet link a public repository for the 300 tasks, reference explanations, or evaluation harness, limiting immediate external reproduction. In Table 3, only `PlotPilot` accesses a VLM; matched visual-access controls (Table 4) are run only on `DeepSeek V3.2` rather than `GPT-5.4` and `Qwen3.7-plus`. Explanation metrics (`EVS`, `AES-Prec`) rely on `DeepSeek V3.2` as judge—overlapping with one evaluated backbone—and gains outside the visualization-driven Type D subset remain backbone-dependent. Because instances target ten crafted statistical deception classes, scores do not directly establish transfer to unseen deception mechanisms or open production pipelines.
- **Remaining gap & next control:** Controls do not isolate visual encoding against information-equivalent non-visual statistical diagnostics (e.g., programmatic residual/subgroup checks), nor do they track token/plotting cost overhead. Next controls should publicly release the 300-task dataset and harness, complete matched visual and information-equivalent non-visual baselines on every backbone, and replace single-model explanation judging with a cross-family panel.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.22335v1](https://arxiv.org/html/2612.22335v1)
