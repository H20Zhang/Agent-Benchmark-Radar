# CompAct-Bench: Working-Context Compaction in Long-Horizon Agent Tasks

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-19` · [Original source](https://arxiv.org/html/2611.25673v1)<br>
> **Claude Opus 5 (Max) — Full 200-instance Post-compaction Avg@3: 68.5%** (best overall (Search 62.0%, Coding 81.2%)); **Gemini 3.8 Flash (High) — Post-compaction Avg@3: 65.5%** (best Workspace 56.0%); **Kimi K3 (Max) — Post-compaction Avg@3: 62.0%** (best open-weight)<br>
> <sub>Tables 2 and 12, 200 pass^3-screened long-horizon trajectories (79 BrowseComp, 96 SWE-bench Verified, 25 internal CompanyBench), calibrated to a 10% character-level body retention target via Iterative Ratio Calibration (IRC) and resumed for 3 independent continuations under matched T-b action budgets. <em>Workspace relies on 25 internal CompanyBench tasks and v1 does not yet publish trajectory dumps or IRC harness code; scores are conditioned on fixed single executors and one compaction boundary per episode.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](compact-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/compact-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-11-19` |
| **Core Focus** | Evaluates LLM working-context compaction through downstream executable task survival across 200 pass^3-screened BrowseComp, SWE-bench Verified, and CompanyBench trajectories using Iterative Ratio Calibration (10% retention) and matched remaining action budgets. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Memory-driven action` · `Lifecycle integrity` · `Web and live search` · `Code and research workspaces` · `Offline execution traces` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.25673v1) · [🌐 Project](https://compaction-eval.github.io/CompAct-Bench/) · [📊 Results JSON](../data/results/compact-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/31e041c39b32f5ef9b412b3739a14d7e182687e2) |
| **Related Benchmarks** | [DC-Bench](dc-bench.en.md) · [MemoryDojo](memorydojo.en.md) · [AstroMemBench](astromembench.en.md) · [R²-MobileMemory](r2-mobilememory.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/compact-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/compact-bench-light.svg" />
  <img alt="CompAct-Bench primary-track score comparison chart (Post-compaction Avg@3 (%))" src="../assets/charts/compact-bench-light.svg" width="100%" />
</picture>

<sub>Post-compaction Avg@3 (%) · 48 recorded entries · 12 backbone models · Best recorded: 68.5% (IRC Compactor (Max) / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/compact-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, Iterative Ratio Calibration (IRC), all main experiments, stage/persistence/failure analyses, and Appendices A–H (Tables 1–25); verified the official project page responds online. Confirmed no public code or trajectory repository is released in v1; no experiment reproduction.

[arXiv:2611.25673v1](https://arxiv.org/html/2611.25673v1) · [Project page](https://compaction-eval.github.io/CompAct-Bench/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

CompAct-Bench turns LLM working-context compaction from retrospective summary scoring into a prospective, execution-grounded measurement: whether replacing accumulated history `H_b` with a compacted working context `M_b` still lets the same executor finish the task from the boundary state within a matched remaining action budget.

- **Three task-state regimes & pass^3 screening:** The benchmark screens 200 long-horizon tasks (>=8 interaction rounds) solved in all three pre-compaction rollouts (`pass^3`) to separate compaction loss from executor variance across three complementary state regimes: 79 BrowseComp Search tasks (35.3K mean tokens, 30.4 rounds; predominantly context-resident evidence), 96 SWE-bench Verified Coding tasks (8.8K mean tokens, 19.4 rounds; repository-persisted edits), and 25 internal CompanyBench Workspace tasks (122.8K mean tokens, 58.5 rounds; mixed environment state and long histories). Each trajectory is assigned length-stratified to a 25%, 50%, or 75% boundary; boundary environment states are reconstructed by deterministic action replay, and post-compaction continuations receive strictly `T - b` actions.
- **Iterative Ratio Calibration (IRC):** To prevent compactors from trading verbosity for accuracy, IRC runs a tokenizer-independent two-stage character-length calibration (progressive contraction plus decaying-step refinement) over the compressible interaction body while keeping the system/task head verbatim, targeting `r = 0.10` within tolerance `[0.097, 0.103]`.
- **Compared to prior benchmarks:** Relative to summary-overlap benchmarks (SummEval), long-context reading suites (LongBench, RULER), and hard-constraint retention checks (The Compaction Cliff), CompAct-Bench directly evaluates frontier LLMs themselves as working-context compactors inside multi-domain executable agent continuations, separating environment-persisted vs. context-resident state and factual omission vs. epistemic state distortion.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Main evaluations pin downstream executors, boundary states, the shared base compaction prompt, and the 10% retention target so only the evaluated compactor varies across rows.

- **Twelve frontier compactors & fixed executors:** Twelve models—`Claude Opus 5`, `Gemini 3.8 Flash`, `Kimi K3`, `GPT-5.6-Sol`, `DeepSeek V4 Pro`, `HY3`, `GLM 5.3 Flash`, `Qwen3.8-Flash`, `GLM 5.2`, `Gemini 3.1 Pro Preview`, `Qwen3.7-Plus`, and `Doubao Seed 2.1 Pro`—run at each model's strongest reasoning configuration (Tables 3–4) using the shared base prompt (Table 5) and IRC (`r=0.10`, `epsilon=0.03`, `K=30`; median realized ratio `0.0986` across 2,400 compactions, 86.0%–86.7% inside tolerance, 4.6–11.8 compactor calls/instance). Downstream executors and evaluators are pinned per domain (Table 6): `Claude Opus 4.8` for Search (`Gemini 3.5 Flash` judge) and Coding (repository tests), and `GPT-5.5 Codex` for Workspace (native CompanyBench evaluator).
- **One-compaction × three-continuation & error audit:** Each compactor generates `M_b` once per instance and is scored by strict `Avg@3` over three independent continuations within `T - b` actions; Overall is the 200-instance micro-average with 10,000-resample stratified task-level bootstrap 95% CIs (Table 12). Appendix G runs a blinded three-stage annotation pipeline (`GPT-5.6-Sol` with verbatim quote checks and manual review) over six error categories and seven downstream failure behaviors.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (Full 200-instance suite, 10% IRC character-level retention target): Strict post-compaction task accuracy Avg@3 (%) across Search (79 BrowseComp), Coding (96 SWE-bench Verified), Workspace (25 internal CompanyBench), and 200-instance micro-average (Overall); all retained tasks pass 3/3 before compaction.

| Model | Search (%) | Coding (%) | Workspace (%) | Overall (%) |
|---|---|---|---|---|
| Claude Opus 5 (Max) | 62.0 | 81.2 | 40.0 | 68.5 |
| Gemini 3.8 Flash (High) | 57.0 | 75.0 | 56.0 | 65.5 |
| Kimi K3 (Max) | 50.6 | 79.2 | 32.0 | 62.0 |
| GPT-5.6-Sol (Max) | 51.9 | 76.0 | 20.0 | 59.5 |
| DeepSeek V4 Pro (Max) | 44.3 | 72.4 | 44.0 | 57.8 |
| HY3 (High) | 44.3 | 72.9 | 40.0 | 57.5 |
| GLM 5.3 Flash (Max) | 39.2 | 76.0 | 40.0 | 57.0 |
| Qwen3.8-Flash (Max) | 34.2 | 77.1 | 32.0 | 54.5 |
| GLM 5.2 (Max) | 32.9 | 75.0 | 24.0 | 52.0 |
| Gemini 3.1 Pro Preview (High) | 39.2 | 70.8 | 16.0 | 51.5 |
| Qwen3.7-Plus (64K) | 31.6 | 66.7 | 32.0 | 48.5 |
| Doubao Seed 2.1 Pro (High) | 31.6 | 67.7 | 8.0 | 46.0 |

Source: [Table 2; bootstrap 95% CIs in Table 12, boundary and state-persistence ablations in Tables 13–14, and failure taxonomy in Appendix G Tables 16–17](https://arxiv.org/html/2611.25673v1).

- **What the comparison supports:** Although every task passes 3/3 pre-compaction, 10% compaction reduces average accuracy across the 12 frontier compactors to 56.7% (range 46.0%–68.5%); top-ranked `Claude Opus 5` reaches 68.5% (95% CI `[62.0, 74.5]`), separating cleanly from lowest-ranked `Doubao Seed 2.1 Pro` (`[40.0, 52.5]`). Cross-domain Spearman correlations stay modest (0.26–0.62), and the top four compactors jointly fail on 15.2% of Search, 7.3% of Coding, and 32.0% of Workspace tasks.
- **Stage reversal, state persistence & dual failure pathways:** Table 13 reveals opposite stage curves: moving from 25% to 50% to 75% boundaries degrades Search monotonically (52.9% -> 42.6% -> 34.6%) while improving Coding (64.0% -> 72.7% -> 86.1%, peaking at 75% for all 12 models). Table 14's without-`H_b` ablation explains the split: reconstructing Coding's boundary repo state alone achieves 71.9% at 75% (vs. 15.6% from initial state, +56.3 pp) because materialized edits serve as external memory, whereas context-resident Search gains +26.0 to +27.2 pp from `M_b` at every stage. Across failed continuations (Tables 16–17), 91.6%–97.7% exhaust budgets; critical omissions raise repeated work by +18.2 pp, while premature commitment (56.7% vs. 46.0%) and progress/state loss (55.2% vs. 44.6%) disproportionately trigger early wrong submissions.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores measure single-boundary post-compaction survival conditioned on tasks a fixed executor already solves 3/3 without compaction, and do not establish unconstrained task-solving ability, cross-executor invariance, or multi-cycle compaction stability.

- **Limitations & confounders:** First, each domain pins one executor (`Claude Opus 4.8` for Search/Coding; `GPT-5.5 Codex` for Workspace), so compactor scores may partially reflect executor-family style compatibility. Second, Workspace relies on 25 internal `CompanyBench` tasks, and although v1 publishes an interactive project site, it does not yet release reference trajectories, replay harnesses, or IRC code publicly. Third, character-level IRC excludes the verbatim retained head (~30K chars in Workspace), achieves uneven tolerance adherence (`Doubao Seed 2.1 Pro` 52.5%; Workspace 59.7%), and incurs 4.6–11.8 compactor calls per instance that are not priced into the main table. Fourth, each compactor generates only one `M_b` per instance (only continuations average 3 rollouts), and RQ4 error coding relies on one annotator model (`GPT-5.6-Sol`) with spot-checked human review.
- **Remaining gap & next control:** The protocol applies only one compaction event per trajectory, leaving multi-cycle repeated compaction drift and structured external-memory alternatives untested. Next controls should publish the BrowseComp/SWE-bench trajectories and IRC harness openly, replace internal CompanyBench with an open workspace suite, run cross-executor matrices, and report end-to-end token and latency overhead across both compaction calibration and continuation.
<!-- EVIDENCE:limitations:END -->
