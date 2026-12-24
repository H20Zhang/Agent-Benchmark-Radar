# DeltaScience: Benchmarking AI Agents on Real Scientific Problems

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Historical paper result (not the initial version)** · `v2: 2026-12-01 (initial release 2026-11-26)` · [Original source](https://arxiv.org/html/2611.35868v2)<br>
> **Codex / GPT-6.2 Astra — 5-Run Mean (0–100): 61.3** (95% CI [51.3, 70.6], pass@1 55.7%, pass@5 60.0%, pass^5 49.2%); **Codex / GPT-6.2 Sol — 5-Run Mean (0–100): 56.0** (Qwen4-Max + Qoder 44.0 (leads Tool-Use & Planning at 41.8))<br>
> <sub>Table 5, five-run equal-weight mean score (0–100), pass@1, and strict pass^5 reliability across all 65 private DeltaScience v1.0 tasks (3,575 runs). <em>Inaugural v1.0 omits Anthropic Claude and Google Gemini families; outside four controlled contrasts most models pair with a single harness, and all 65 test tasks remain private.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](deltascience.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/deltascience.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-26` |
| **Core Focus** | An open multi-disciplinary evaluation platform for AI agents on 65 private frontline scientific and industrial R&D deliverables across 7 discipline groups, graded in isolated Bohrium sandboxes with continuous physical acceptance metrics, 5-run reliability (pass@1, pass@5, pass^5), and controlled Model-vs.-Harness contrasts. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `ML engineering` · `Statistics and causality` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.35868) · [💻 Code](https://github.com/deepmodeling/DeltaScience) · [🌐 Project](https://deltascience.bohrium.com/) · [📊 Results JSON](../data/results/deltascience.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/07b6224f439294a179e0b0a42fb041206c8990d9) |
| **Related Benchmarks** | [AI4Sci-Bench](ai4sci-bench.en.md) · [RSI-Exam 1.0](rsi-exam.en.md) · [AutoResearch Arena](autoresearch-arena.en.md) · [HEP-Ex-Bench](hep-ex-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/deltascience-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/deltascience-light.svg" />
  <img alt="DeltaScience primary-track score comparison chart (5-Run Mean (0–100))" src="../assets/charts/deltascience-light.svg" width="100%" />
</picture>

<sub>5-Run Mean (0–100) · 33 recorded entries · 10 backbone models · Best recorded: 61.3 (Codex / GPT-6.2 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/deltascience.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary arXiv HTML full text (abstract, introduction, Tables 1–11, four-tuple specification and cross-disciplinary taxonomy of all 65 private tasks, 5-run reliability metrics and paired bootstrap inference, Bohrium three-layer isolated sandbox and 10,000+ concurrent scheduling stack, full 11-configuration leaderboard, variance decomposition and controlled contrasts, zero-score trace attribution, and three-layer governance roadmap) and verified the official GitHub repository and live platform respond online. No experiment reproduction.

[arXiv:2611.35868v2](https://arxiv.org/html/2611.35868v2) · [Official code](https://github.com/deepmodeling/DeltaScience) · [Official leaderboard](https://deltascience.bohrium.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

DeltaScience shifts scientific AI-agent evaluation from static disciplinary QA or one-shot code snippets to **private contamination-resistant frontline research tasks × continuous physical/analytical acceptance verifiers × 5-run engineering reliability (`pass@1`, `pass@5`, `pass^5`) × versioned `Model + Harness` evaluation units**, directly measuring whether agent deliverables pass real academic and industrial R&D acceptance criteria.

- **65 cross-disciplinary private tasks across four mutually exclusive workflows:** Release v1.0 comprises 65 private tasks sourced from active academic labs and industrial R&D teams (pharma, materials, energy, engineering), alongside 7 open-source representative tasks on GitHub. Each task is specified as a four-tuple $\langle\mathcal{I},\mathcal{C},\mathcal{D},\mathcal{V}\rangle$ pinning inputs, container/compute/time constraints, machine-checkable deliverables, and independent continuous scientific acceptance scores $s\in[0,1]$. Tasks span 7 discipline groups and 35 subfields (Chemistry 24, Physics 22, Life Sciences 21, Math & CS 11, Materials Science 9, Engineering 6, Earth Science 1; 29 tasks or 44.6% cross two or more groups) and partition into four workflows: **Open Design & Search** (23, e.g., molecular glues, stellarator coils, quantum codes), **Multi-Stage Analysis** (16, e.g., multi-cohort and single-cell/tumor heterogeneity multi-omics pipelines), **Simulation & Computation** (15, e.g., tokamak equilibrium, supersonic boundary layers), and **Tool-Use & Planning** (11, e.g., open-route retrosynthesis).
- **Multi-run reliability & controlled Model-vs.-Harness contrasts:** Beyond the 5-run unweighted mean (0–100), every task enforces a binary scientific pass threshold to report single-trial `pass@1`, at-least-once `pass@5`, and strict 5-of-5 `pass^5`, paired with 5,000-draw task-level bootstrap CIs that cancel out wide task-difficulty spread. Four built-in controlled contrasts (swapping `DSH` vs. `CodeBuddy` on fixed `HY4`, and swapping models inside fixed `DSH`, `CodeBuddy`, and `Codex`) explicitly decouple harness orchestration from model capability.
- **Compared to prior benchmarks:** Relative to outcome-prediction-only SPU, open-repo Terminal-Bench-Science, or binary unit-test container suites, DeltaScience combines a private anti-contamination task set, continuous physical/analytical verification, 5-run reliability accounting, macro zero-score trace attribution (separating execution failures from scientific-judgment errors), and three-layer decoupled governance separating non-profit standards (`DeltaScience Benchmark`), open task competitions (`Playground`), and isolated compute (`Bohrium`).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All 3,575 evaluation runs (11 versioned `Model + Harness` configurations × 65 private tasks × 5 independent trials) run inside isolated Bohrium Sandbox containers backed by Wenyon immutable object storage, Flywheel versioned asset bundles, Harbor LBG per-task runners, EvalWheel dual-bottleneck admission scheduling, a unified Model Gateway (logging TTFT, latency, and input/output/cached tokens), and the Trisol GPU serving/compute platform.

- **Configuration matrix and budgets:** Inaugural v1.0 covers 10 model versions and 8 agent harnesses: `GPT-6.2 Astra / Sol + Codex`, `Qwen4-Max + Qoder`, `Kimi K3.1 Pro + Kimi Code`, `HY4 + DSH / CodeBuddy`, `DeepSeek V4.1 Flash 1017 + DSH`, `GLM 5.3 + ZCode`, `HY4 Flash + CodeBuddy`, `MiMo V2.6 Pro + MiMo Code`, and `Doubao Seed 2.1 Pro + TRAE`. Median task time budget is 8 hours (e.g., 5h on medicinal chemistry design tasks, 8h on retrosynthesis planning); independent verifiers grade submitted deliverables offline.
- **Scoring & fairness boundaries:** Primary score averages the 5 trials per task before taking an unweighted 65-task mean (0–100). Timeouts, refusals, and harness errors score 0 in the primary mean, while on-time conditional means isolate underlying problem-solving quality from timeout erosion. Notably, v1.0 omits Anthropic Claude and Google Gemini model families.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 5 (DeltaScience v1.0 full 65 private scientific tasks × 5 independent runs = 3,575 runs): five-run equal-weight mean score (0–100), single-trial acceptance rate pass@1 (%), any-of-5 pass@5 (%), strict 5-of-5 pass^5 (%), and timeout/error rate (%) across all 11 versioned Model + Harness configurations.

| Configuration (Model + Harness) | 5-Run Mean (0–100) | pass@1 (%) | pass@5 (%) | pass^5 (%) | Timeout/Error (%) |
|---|---|---|---|---|---|
| GPT-6.2 Astra + Codex | 61.3 | 55.7 | 60.0 | 49.2 | 4.9 |
| GPT-6.2 Sol + Codex | 56.0 | 46.2 | 53.8 | 36.9 | 3.1 |
| Qwen4-Max + Qoder | 44.0 | 33.2 | 49.2 | 20.0 | 12.4 |
| Kimi K3.1 Pro + Kimi Code | 40.5 | 29.5 | 50.8 | 15.4 | 8.6 |
| HY4 + DSH | 38.3 | 24.3 | 44.6 | 10.8 | 6.2 |
| DeepSeek V4.1 Flash 1017 + DSH | 32.3 | 17.8 | 40.0 | 4.6 | 8.2 |
| HY4 + CodeBuddy | 27.3 | 15.1 | 29.2 | 4.6 | 14.9 |
| GLM 5.3 + ZCode | 23.9 | 15.4 | 36.9 | 3.1 | 32.3 |
| HY4 Flash + CodeBuddy | 22.2 | 9.8 | 21.5 | 1.5 | 5.2 |
| MiMo V2.6 Pro + MiMo Code | 20.5 | 9.2 | 16.9 | 4.6 | 13.6 |
| Doubao Seed 2.1 Pro + TRAE | 19.8 | 10.8 | 24.6 | 1.5 | 37.5 |

Source: [Table 5, Table 7, Table 10, and Sections 4.1–5.1](https://arxiv.org/html/2611.35868v2).

- **What the comparison supports:** (1) **Nearly 40 points of headroom and steep reliability decay:** `GPT-6.2 Astra + Codex` leads at 61.3 (95% CI `[51.3, 70.6]`), with 45/55 configuration pairs statistically separated on task-paired bootstrap tests. Yet even #1 drops >10 points from `pass@5 = 60.0%` to `pass^5 = 49.2%`, while `Kimi K3.1 Pro + Kimi Code` falls from 50.8% `pass@5` to 15.4% `pass^5`; 61.1% of configuration-task cells never pass, 6 tasks score 0 across every system, and 18/65 tasks are never passed by any configuration. (2) **Harness orchestration outweighs same-tier model swaps:** Two-way variance decomposition attributes 52.3% of variance to task difficulty, 15.9% to configuration, and 31.8% to task–configuration interaction/residual. In controlled contrasts (Table 10), swapping `CodeBuddy` to `DSH` on fixed `HY4` adds `+11.0` points (`[+6.7, +15.4]`, 42/10 W/L; `+8.6` even on non-timeout runs), outstripping model swaps inside `DSH` (`HY4` vs. `DeepSeek V4.1 Flash 1017`: `+6.0`) or `CodeBuddy` (`HY4` vs. `HY4 Flash`: `+5.1`). (3) **Complementarity and negative runtime correlation:** Despite `r = 0.60` mean inter-agent correlation, Best-of-11 Oracle reaches 69.6 (`+8.4` over #1), and `Qwen4-Max + Qoder` leads Tool-Use & Planning at 41.8 vs. `GPT-6.2 Sol` (36.4) and `Astra` (34.5). Median solving time correlates negatively with accuracy (Spearman $\rho = -0.56$): Tier-1 finishes in 35–42 min (3.68–4.97 pts/M tokens), whereas `GLM 5.3 + ZCode` (32.3% timeout; 35.6 on-time mean) and `Doubao Seed 2.1 Pro + TRAE` (37.5% timeout; 31.6 on-time mean) lose ~12 points to unproductive retry loops. (4) **Scientific judgment is the primary failure mode:** Among all zero-score runs, 68.4% execute cleanly and emit valid deliverables that fail scientific verification, vs. 28.2% timeouts and 3.4% refusals/harness errors.
- **Strongest alternative explanations & score boundary:** Outside the four partial controlled contrasts (`HY4`, `DSH`, `CodeBuddy`, `Codex`), most models are evaluated on a single proprietary harness, so rankings cannot be attributed solely to base-model reasoning; keeping all 65 evaluation tasks private also prevents independent third-party offline reproduction.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

DeltaScience delivers a rigorous, contamination-hardened, 5-run benchmark grounded in real scientific acceptance criteria, yet model coverage, disciplinary skew, and closed-set auditability impose clear boundaries.

- **Limitations & confounders:** First, inaugural v1.0 omits Anthropic Claude (e.g., Claude Opus 5.5 / Fable 5.2) and Google Gemini (e.g., Gemini 4) families, leaving a major gap in cross-provider frontier coverage. Second, the 65 tasks skew heavily toward Chemistry (24), Physics (22), and Life Sciences (21), with sparse coverage in Earth Science (1) and Engineering (6), and evaluate single-step computational deliverables rather than closed-loop wet-lab or physical validation. Third, keeping all 65 tasks private protects against contamination but restricts independent community auditing (only 7 representative tasks are open-sourced). Fourth, mixing Trisol self-hosted endpoints with first-party APIs and heterogeneous harness timeout policies introduces operational confounders under 8-hour budgets.
- **Remaining gap & next control:** Next releases should benchmark Claude and Gemini families alongside a fuller cross-harness factorial matrix (e.g., Codex and DSH across all models), expand sparse disciplines (Earth/climate, engineering, translational medicine), release anonymized trace audits and staged public splits for saturated tasks, and extend toward multi-stage simulation–experiment feedback loops.
<!-- EVIDENCE:limitations:END -->
