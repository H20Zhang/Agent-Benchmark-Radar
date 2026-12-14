# IGG: Interactive GUI Grounding Under Visibility Constraints

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-10-23` · [Original source](https://arxiv.org/html/2610.32536v1)<br>
> **GPT-5.5 — Overall Grounding Accuracy (GA): 79.4%** (best commercial reference (AC 4.04; 40.0% on Movable Occlusion)); **GUI-Owl-1.5-8B — Overall Grounding Accuracy (GA): 31.6%** (best open baseline (AC 6.34; 1.7% on Movable Occlusion)); **Qwen3-VL-8B — Overall Grounding Accuracy (GA): 30.8%** (intervention baseline (jumps to 81.9% once reveal is performed))<br>
> <sub>Table 2, IGG full 601 visibility-constrained interactive grounding tasks (16 controllable environments, 8-action budget, screenshot-only) across GPT-5.5 and 3 open 7B–8B VLMs. <em>Uses controlled high-fidelity HTML mockups rather than live services, open baselines are restricted to 7B–8B scale, and Total Time mixes API and local stacks.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](igg.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/igg.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-10-23` |
| **Core Focus** | Interactive GUI grounding benchmark of 601 tasks across 16 controllable Playwright environments and 7 visibility-constraint subtypes, isolating target visibility recovery (Scroll, Move, Drag, Wait) prior to final Click grounding. |
| **Evaluation Facets** | `Web action execution` · `Visual grounding and element localization` · `Environment state verification` · `Dynamic UI and safety robustness` · `Web and live search` · `Multimodal and GUI` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2610.32536v1) · [💻 Code](https://github.com/kaist-ami/IGG) · [🌐 Project](https://igg-bench.github.io/) · [📊 Results JSON](../data/results/igg.json) · [📚 Citations: 3](https://www.semanticscholar.org/paper/ba79050dfc306e7da617b584c83175b798536ed8) |
| **Related Benchmarks** | [DeepWork](deepwork.en.md) · [OSWorld 2.0](osworld-2.en.md) · [GUIOpsBench](guiopsbench.en.md) · [VisualWebArena](visualwebarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/igg-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/igg-light.svg" />
  <img alt="IGG primary-track score comparison chart (Grounding Accuracy (%))" src="../assets/charts/igg-light.svg" width="100%" />
</picture>

<sub>Grounding Accuracy (%) · 8 recorded entries · 4 backbone models · Best recorded: 79.4% (Direct · GPT-5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/igg.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper four-stage decomposition, 7 visibility-constraint definitions, Playwright 1440x900 protocol, Tables 1–6, and Appendix Tables A1–A9 (interventions, mock-real fidelity, SFT+GRPO); verified the official site and GitHub repo respond online. No experiment reproduction.

[arXiv:2610.32536v1](https://arxiv.org/html/2610.32536v1) · [Official code](https://github.com/kaist-ami/IGG) · [Official project](https://igg-bench.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Relative to static grounding benchmarks (ScreenSpot, ScreenSpot-Pro, OSWorld-G) that assume the target is already visible in a single initial screenshot, IGG (Interactive GUI Grounding) targets a missing interaction step. Real interfaces routinely hide targets off-screen, behind collapsed tabs or popups, inside hover-only labels, under movable overlays, or behind asynchronous loading delays. IGG decomposes interactive grounding into four explicit stages—reveal-action selection, reveal execution (visibility recovery), target recognition, and final-click localization—isolating the missing visibility-recovery step without confounding it with long-horizon navigation planning.

- **601 tasks across 16 controllable apps & 7 visibility constraints:** The 16 Playwright mockups mirror canonical apps including Gmail, Google Calendar, VS Code, Figma, Spotify, YouTube, Notion, and Google Maps (Table 6 human Likert ratings: visual realism 4.50/5, interaction realism 4.64/5, executability 4.75/5; Table A4 shows close mock–real score alignment across 16 paired live tasks). Seven subtypes fall into three constraint families: Viewport (CT1-1 Scroll Exploration), Multi-State (CT2-1 Hover Visual Disambiguation, CT2-2 Hidden State Activation, CT2-3 Removable Popup Occlusion), and Temporal/Manipulation (CT3-1 Delayed Activation, CT3-2 Dynamic Carousels/Tickers, CT3-3 Movable Occlusion).
- **Minimal 5-action space & click-time deterministic verification:** Receiving only 1440×900 screenshots, a goal-only instruction, and prior actions (DOM and accessibility tree hidden), agents act via `Scroll`, `Move`, `Drag`, `Wait`, and `Click`. A `Click` succeeds if and only if the clicked element ID matches the target ID, and human-verified ground-truth traces enable Reference Efficiency Ratio (RER) scoring.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Main runs execute inside Playwright Chromium (`1440×900` viewport) with deterministic resets, an **8-action episode budget**, and single greedy rollouts per task.

- **Metrics & evaluated baselines:** Evaluation reports Grounding Accuracy (`GA ↑`), Action Cost (`AC ↓`), Reference Efficiency Ratio (`RER = mean(|g_i|/|a_i|) ↑` over solved tasks), and descriptive Total Time (`TT ms ↓`, not hardware-normalized between API and local serving). Table 2 evaluates three 7B–8B open VLMs (Qwen2.5-VL-7B, Qwen3-VL-8B, GUI-Owl-1.5-8B) alongside GPT-5.5 (~$74.9 API cost for the full benchmark). Fifteen human participants achieved **94.6%** solvability (19.8s mean time) over a 21-task cross-subtype suite (315 trials, Table 5).
- **Causal interventions & learnability probes:** Table 4 contrasts full episodes against naming the required reveal action versus performing the reveal for the agent. Appendix Table A8 confirms learnability via SFT + online GRPO across three architectures (Qwen3-VL-8B 40.0%→59.2%, GUI-Owl-1.5-8B 35.0%→52.5%, InternVL3.5-8B 28.3%→47.5%), with consistent gains across five viewport sizes (Table A2).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (IGG full 601 interactive grounding tasks in Playwright Chromium 1440x900, screenshot-only, 5-action space, 8-action budget, single greedy run): reports Overall Grounding Accuracy (GA), Action Cost (AC), Reference Efficiency Ratio (RER), and descriptive Total Time (TT in ms).

| Model | Overall GA (%) | Action Cost AC↓ | Ref. Efficiency RER↑ | Total Time TT (ms↓) |
|---|---|---|---|---|
| GPT-5.5 | 79.4 | 4.04 | 0.92 | 77876 |
| GUI-Owl-1.5-8B | 31.6 | 6.34 | 0.89 | 15830 |
| Qwen3-VL-8B | 30.8 | 6.46 | 0.85 | 12094 |
| Qwen2.5-VL-7B | 22.3 | 6.88 | 0.72 | 15334 |

Source: [Table 2 (Results by Constraint Type and Overall)](https://arxiv.org/html/2610.32536v1).

- **47.8-point commercial–open gap & shared manipulation bottlenecks:** GPT-5.5 reaches **79.4%** GA overall (~15 points below the 94.6% human reference) yet struggles severely on **CT3-2 Dynamic Target Interaction (37.9%)** and **CT3-3 Movable Occlusion (40.0%)**. Open 7B–8B VLMs stall at **22.3%–31.6%** overall, failing almost completely on Movable Occlusion (**1.7%** across all three models) and Viewport Scrolling (10.8%–15.0% vs 86.2% for GPT-5.5).
- **Causal intervention proves reveal execution is the bottleneck:** Telling Qwen3-VL-8B which interaction is needed improves GA by only +3.1 points (**30.8% → 33.9%**, Table 4), whereas performing the reveal action boosts GA by +51.1 points to **81.9%** (GPT-5.4-Mini rises from 72.4% to 90.4%). Failed trace audits (Table A6) show Qwen3-VL-8B omits required `Drag`, `Scroll`, and `Move` actions in **100.0% (59/59)**, **83.8% (207/247)**, and **74.0% (71/96)** of failed episodes.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

IGG establishes visibility recovery as a clean, replayable diagnostic axis for GUI grounding, with well-defined scope limits.

- **Limitations & confounders:** First, all 16 environments are deterministic web mockups isolated from external services; while paired live checks and human realism ratings are high, mockups do not fully capture OS-level windowing, native desktop widgets, or real network jitter. Second, the main 601-task benchmark evaluates only four baselines (and only 7B–8B open models), omitting larger open MoE models and competing commercial CUAs (Claude Opus, Gemini 3). Third, human solvability (94.6%) is measured on a 21-task subset rather than all 601 tasks, and TT mixes local GPU and remote API latency.
- **Remaining gap & next control:** Broadening evaluation to 30B+ open models and multiple frontier commercial CUA families, adding mobile/native-desktop reveal patterns, and coupling IGG with latency-aware suites (ScreenSpot-Efficiency) are the clearest next controls.
<!-- EVIDENCE:limitations:END -->
