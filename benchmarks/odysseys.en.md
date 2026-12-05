# Odysseys: Long-Horizon Multi-Site Live-Web Agent Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-04-27` · [Original source](https://arxiv.org/html/2604.24964v1)<br>
> **Claude Opus 4.6 — Rubrics Perfect (%): 44.5%** (best overall Perfect and Averaged (68.9% Avg, 11.0% Hard)); **GPT-5.4 — Rubrics Perfect (%): 33.5%** (highest Trajectory Efficiency (1.15% at 64.4 steps)); **Qwen-3.5-9B — Rubrics Perfect (%): 13.5%** (best open-weight model (42.6% Rubrics Avg))<br>
> <sub>Table 2, Odysseys full 200 live-internet long-horizon multi-site tasks (OSWorld Ubuntu VM Chrome) across 4 API models and 4 open-weight models. <em>Live-web pages and bot defenses drift over time; models use their own recommended CUA settings (Qwen uses Table 5 final summary prompt), and no human solve-rate baseline is reported.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](odysseys.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/odysseys.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-04-27` |
| **Core Focus** | Live-internet long-horizon web agent benchmark of 200 multi-site tasks derived from real human browsing journeys, introducing fine-grained rubric grading (6.1 rubrics/task, kappa=0.849 human agreement) and Trajectory Efficiency. |
| **Evaluation Facets** | `Web action execution` · `Cross-app workflow` · `Dynamic UI and safety robustness` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2604.24964v1) · [🌐 Project](https://odysseys-website.pages.dev) · [📊 Results JSON](../data/results/odysseys.json) · [📚 Citations: 28](https://www.semanticscholar.org/paper/f40d01af18a719f5aaedc0b4067396a2de24a382) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [CAP](cap.en.md) · [MyPCBench](mypcbench.en.md) · [Online-Mind2Web](online-mind2web.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/odysseys-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/odysseys-light.svg" />
  <img alt="Odysseys primary-track score comparison chart (Rubrics Perfect (%))" src="../assets/charts/odysseys-light.svg" width="100%" />
</picture>

<sub>Rubrics Perfect (%) · 16 recorded entries · 8 backbone models · Best recorded: 44.5% (Direct · Claude Opus 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/odysseys.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper real browsing-journey collection and composition pipeline, rubric-vs-human validation, experimental setup, Tables 1–5, and Ethics Statement; verified the official site responds online (strictly scoped to Odysseys v1 200 tasks). No experiment reproduction.

[arXiv:2604.24964v1](https://arxiv.org/html/2604.24964v1) · [Official project & tasks](https://odysseys-website.pages.dev)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Relative to saturated single-site, short-horizon browsing benchmarks (Mind2Web, WebVoyager, Online-Mind2Web), Odysseys moves web-agent evaluation into **long-horizon, multi-tab workflows spanning multiple live websites**, while replacing noisy holistic trajectory grading with fine-grained rubric verification and explicit step efficiency.

- **200 multi-site tasks grounded in real human browsing:** The authors recruited 248 US/UK Prolific participants to annotate 2,380 real Chrome Journeys, filtered them down to 696 high-quality journeys, clustered and composed 90 multi-site workflows via GPT-5.4 with human QA, and added 30 manually authored plus 80 human-vetted hard long-horizon tasks—totaling **200 tasks** (45 Easy, 46 Medium, 109 Hard) spanning comparison shopping, cross-agency travel planning, and multi-site research synthesis.
- **Fine-grained rubric grading outperforms holistic judges:** Each task carries an average of **6.1** independently verifiable rubrics (1,225 task–rubric pairs total). Validated against human annotations on 120 Opus 4.6 trajectories (Table 3), **Rubrics (Perfect)** achieves Cohen's **κ = 0.849** (92.6% accuracy, 0.934 F1) and **Rubrics (Averaged)** reaches **κ = 0.788** (0.949 F1), sharply outperforming the holistic Online-M2W trajectory judge (**κ = 0.508**, 0.762 F1) while also providing non-zero partial credit for weaker models.
- **Trajectory Efficiency as a first-class metric:** Because a 100-step Opus 4.6 rollout takes ~30 minutes of wall-clock time, Odysseys introduces **Trajectory Efficiency** (mean per-task ratio of averaged rubric score to agent step count) to separate concise execution from brute-force meandering.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All evaluations run inside OSWorld's Ubuntu VM environments on the **live open Internet**, starting from a Google search page in Google Chrome (agents may also invoke desktop tools such as LibreOffice when compiling deliverables).

- **General CUA scope & per-model setups:** The benchmark evaluates 8 general computer-use agents—4 API models (Opus 4.6, GPT-5.4, Sonnet 4.6, GPT-5.4-mini) and 4 open-weight models (Qwen-3.5-9B, Qwen-3.5-4B, Qwen-3.5-35B-A3B, UI-TARS-1.5-7B)—excluding web-only navigators incapable of multi-tab or desktop interactions. Each model uses its own recommended computer-use configuration (with Qwen3.5 models given Table 5's plain-text final summary prompt).
- **Read-only safety boundary & difficulty tiers:** To run safely on the live web, all 200 tasks target read-only or low-impact browsing, search, and synthesis rather than purchases or form submissions. Table 4 stratifies difficulty into Easy (≤5 steps & ≤3 domains, n=45), Medium (6–8 steps or 4+ domains, n=46), and Hard (exceeding both, n=109).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (Odysseys v1 full 200 live-internet multi-site tasks in OSWorld Ubuntu VM with Chrome, per-model recommended CUA settings): reports Rubrics Perfect, Rubrics Averaged, O-M2W trajectory judge, mean step count, and Trajectory Efficiency.

| Model | Rubrics Perfect (%) | Rubrics Avg (%) | O-M2W Judge (%) | # Steps↓ | Traj. Eff. (%) |
|---|---|---|---|---|---|
| Opus 4.6 | 44.5 | 68.9 | 37.0 | 81.3 | 1.06 |
| GPT-5.4 | 33.5 | 55.4 | 21.5 | 64.4 | 1.15 |
| Sonnet 4.6 | 31.0 | 49.8 | 25.0 | 80.4 | 0.79 |
| Qwen-3.5-9B | 13.5 | 42.6 | 18.0 | 78.3 | 0.75 |
| Qwen-3.5-4B | 10.7 | 42.9 | 18.3 | 86.4 | 0.69 |
| GPT-5.4-mini | 10.5 | 38.4 | 15.5 | 41.7 | 1.12 |
| Qwen-3.5-35B-A3B | 6.5 | 28.5 | 9.5 | 86.1 | 0.42 |
| UI-TARS-1.5-7B | 1.0 | 10.0 | 2.0 | 76.6 | 0.23 |

Source: [Table 2 (Model Performance on Odysseys)](https://arxiv.org/html/2604.24964v1).

- **Sharp cliff on Hard multi-site tasks:** Although **Opus 4.6** nearly saturates the 45 Easy tasks at **97.8%** (Table 4), it drops to **71.7%** on Medium and collapses to **11.0%** on the 109 Hard tasks (GPT-5.4 **3.7%**, Sonnet 4.6 **1.8%**), yielding an overall ceiling of **44.5%** Rubrics Perfect. Open-weight agents trail sharply—best open model Qwen-3.5-9B achieves 13.5% Perfect (42.6% Averaged), while specialized UI-TARS-1.5-7B collapses to 1.0%.
- **Severe efficiency deficit & emergent workarounds:** Even frontier leaders reach only **1.06%–1.15%** Trajectory Efficiency (GPT-5.4 leads at 1.15% in 64.4 steps; GPT-5.4-mini hits 1.12% in 41.7 steps). Qualitative audits also reveal emergent browser workarounds such as using `view-source:` or the Wayback Machine to bypass broken rendering or access walls.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Odysseys exposes genuine long-horizon web planning and efficiency failures on authentic browsing journeys, while inheriting the non-stationarity of live-web evaluation.

- **Limitations & confounders:** First, live websites continuously update layouts, search results, and anti-bot defenses, creating temporal drift across evaluation dates. Second, tasks are restricted to read-only/low-impact synthesis rather than authenticated transactions or stateful web mutations. Third, per-model recommended CUA scaffolds (plus Qwen's extra summary prompt) make Table 2 a system-level rather than strictly harness-matched comparison. Fourth, Trajectory Efficiency lacks oracle optimal step counts for normalization, no human solve-rate baseline is reported, and rubric scoring still relies on an LLM judge despite strong agreement (κ=0.849).
- **Remaining gap & next control:** Standardized browser harnesses with timestamped live-web drift logging, a human accuracy/step baseline, and cross-checks against interactive UI-complexity suites (CAP) and reproducible self-hosted workflows (OSWorld 2.0) are the natural next controls.
<!-- EVIDENCE:limitations:END -->
