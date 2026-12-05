# OS-Omni: Generalist Cross-Platform Long-Horizon Computer-Using Agent Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-25` · [Original source](https://arxiv.org/html/2611.34232v1)<br>
> **Claude Opus 5.5 — Macro-Avg. Success Rate: 68.5%** (best Macro-Avg (66.7% Micro-Avg)); **GPT-6-Astra — Micro-Avg. Success Rate: 67.0%** (best Micro-Avg (66.1% Macro-Avg)); **Human Performance — Macro-Avg. Success Rate: 77.3%** (human reference (76.5% Micro-Avg))<br>
> <sub>Table 1, OS-Omni v1 across all 300 tasks (48 per OS across 6 platforms + 12 cross-device workflows), screenshot-only with 3-step history across 9 models vs human reference. <em>Macro-Avg weights the 12 cross-platform tasks equally with each 48-task OS track; macOS/iOS require Apple hardware, Windows requires activation, and default agents see only a 3-step screenshot history.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](os-omni.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/os-omni.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-11-25` |
| **Core Focus** | Live cross-platform computer-use benchmark evaluating generalist agents on 300 long-horizon stateful tasks across Windows, Linux, macOS, iOS, Android, Web, and cross-device desktop-mobile workflows with deterministic final-state verification. |
| **Evaluation Facets** | `Desktop OS control` · `Web action execution` · `Mobile GUI control` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.34232v1) · [💻 Code](https://github.com/OS-Copilot/OS-Omni) · [🌐 Project](https://os-copilot.github.io/OS-Omni-Home/) · [📊 Results JSON](../data/results/os-omni.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/4812759c622f13d5e16e64ea9a2752aa4e5da54a) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [MyPCBench](mypcbench.en.md) · [OS-Marathon](os-marathon.en.md) · [WorkArena++](workarena-plus-plus.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/os-omni-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/os-omni-light.svg" />
  <img alt="OS-Omni primary-track score comparison chart (Macro-Avg Success Rate (%))" src="../assets/charts/os-omni-light.svg" width="100%" />
</picture>

<sub>Macro-Avg Success Rate (%) · 18 recorded entries · 8 backbone models · Best recorded: 68.5% (Direct · Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/os-omni.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, multi-OS reset orchestration, 18 Open-series controlled apps, experimental setup, Tables 1–8, and conclusion; verified the official project page and GitHub repository respond online. No experiment reproduction.

[arXiv:2611.34232v1](https://arxiv.org/html/2611.34232v1) · [Official code](https://github.com/OS-Copilot/OS-Omni)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

OS-Omni moves computer-use benchmarking from single-OS silos to unified generalist evaluation across all six mainstream operating surfaces plus cross-device workflows, directly testing whether strong Linux scores reflect general GUI mastery or platform-specific overfitting.

- **Six platforms + cross-device orchestration:** OS-Omni v1 contains 300 stateful tasks—48 each across Windows, Linux, macOS, iOS, Android, and Web (288 single-platform) plus 12 cross-device desktop-mobile workflows. Cross-device episodes project an Android companion onto an Ubuntu or Windows desktop via `scrcpy`, giving the agent one unified mouse/keyboard surface for cross-device artifact transfers. Deterministic per-platform reset layers handle Linux VM snapshots, Windows golden storage, macOS Tart VMs, iOS simulators, and Android ADB resets.
- **18 controlled Open-series applications:** To preserve reproducibility without brittle third-party logins or commercial API drift, the benchmark builds 18 custom applications powering 180 of 300 tasks (60%): 9 cross-platform consumer apps (OpenShop, OpenNote, OpenTwitter, OpenBank, OpenDriver, OpenTrip, OpenFood, OpenNavigation, OpenPhotoEdit) and 9 browser-hosted specialist tools (OpenDoc, OpenSheet, OpenSlide, OpenMail, OpenFinance, OpenCode, OpenBlender, OpenWireshark, OpenZotero).
- **Compared to prior benchmarks:** Unlike isolated suites (OSWorld on Linux, WindowsAgentArena on Windows, MacArena on macOS, AndroidWorld on Android), OS-Omni enforces a shared task schema and deterministic terminal-state verification (Office parsers, SQLite/plist stores, local APIs, `localStorage`, ADB containers) across every OS, planned as a live benchmark expanding in 300-task waves.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All nine evaluated models run in `screenshot_only` mode receiving the current screenshot plus the three most recent interaction steps and screenshots. Single-platform episodes allow up to 300 steps (180s/step timeout), while cross-device workflows allow 300–650 steps (120s/step timeout).

- **Action spaces & deterministic grading:** Desktop guests (Linux, Windows, macOS) expose an identical 11-action mouse/keyboard schema (`TAP`, `DOUBLE_TAP`, `RIGHT_CLICK`, `DRAG`, `SCROLL`, `TYPE_TEXT`, `KEYBOARD`, `HOTKEY`, `WAIT`, `DONE`, `FAIL`), while Android and iOS expose 15 mobile touch/system actions including clipboard, alert handling, and `LAUNCH_APP`. Every task is graded strictly by final-state evaluators `g(s_T)` with zero trajectory matching or LLM judges.
- **Dual aggregation & human reference:** Table 1 reports both 7-track equal-weight `Macro-Avg.` and 300-task equal-weight `Micro-Avg.`, calibrated against unexposed human annotators who maintain consistent 72.6–83.3% accuracy across all seven tracks.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1 (OS-Omni v1, 300 tasks: 48 per OS across 6 platforms + 12 cross-platform workflows): screenshot-only observation, 3-step history window, max 300 steps single-platform (300–650 cross-platform), deterministic final-state scoring.

| Model / Agent | Linux (%) | Windows (%) | macOS (%) | iOS (%) | Android (%) | Web (%) | Cross-Platform (%) | Macro-Avg (%) | Micro-Avg (%) |
|---|---|---|---|---|---|---|---|---|---|
| Human Performance | 74.6 | 78.4 | 79.8 | 75.2 | 72.6 | 76.9 | 83.3 | 77.3 | 76.5 |
| Claude Opus 5.5 | 85.4 | 62.5 | 54.2 | 41.7 | 81.3 | 70.8 | 83.3 | 68.5 | 66.7 |
| GPT-6-Astra | 89.6 | 66.7 | 50.0 | 33.3 | 77.1 | 87.5 | 58.3 | 66.1 | 67.0 |
| Gemini 4 Argon | 95.8 | 58.3 | 39.6 | 18.8 | 66.7 | 81.3 | 50.0 | 58.6 | 59.7 |
| DeepSeek V4.1 Flash | 62.5 | 22.9 | 16.7 | 12.5 | 41.7 | 22.9 | 33.3 | 30.4 | 30.0 |
| GLM-5.3-753B | 68.8 | 6.3 | 8.3 | 10.4 | 8.3 | 45.8 | 16.7 | 23.5 | 24.3 |
| Kimi K3 2.8T | 50.0 | 20.8 | 4.2 | 12.5 | 16.7 | 25.0 | 25.0 | 22.0 | 21.7 |
| Qwen 3.8 Max | 6.3 | 6.3 | 4.2 | 12.5 | 31.3 | 6.3 | 25.0 | 13.1 | 11.7 |
| Qwen 3.8 27B | 0.0 | 0.0 | 2.1 | 6.3 | 0.0 | 0.0 | 0.0 | 1.2 | 1.3 |
| Qwen 3.8 9B | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

Source: [Table 1 (OS-Omni v1)](https://arxiv.org/html/2611.34232v1).

- **What the comparison supports:** Even the strongest generalist agent trails humans by 8.8 points on Macro-Avg (Claude Opus 5.5 68.5% vs 77.3%). On Micro-Avg, GPT-6-Astra (67.0%, 201/300) and Claude Opus 5.5 (66.7%, 200/300) nearly tie, but Claude Opus 5.5 dominates the 12 cross-platform workflows (83.3%, matching humans) over GPT-6-Astra (58.3%) and Gemini 4 Argon (50.0%). Open-weight models drop steeply: DeepSeek V4.1 Flash reaches 30.4%, while Qwen 3.8 27B/9B nearly collapse (1.2% / 0.0%).
- **Severe cross-OS divide:** All three frontier proprietary models surpass humans on Linux (Gemini 4 Argon reaches 95.8% vs 74.6% human), yet collapse on Apple ecosystems—trailing humans by 33.5 points on iOS (41.7% best) and 25.6 points on macOS (54.2% best). Single-platform Linux scores clearly overstate cross-OS generalization.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

OS-Omni v1 exposes cross-platform fragility cleanly, but its v1 scores carry structural constraints from track sizing, fixed short visual history, and host hardware requirements.

- **Limitations & confounders:** First, the Cross-Platform track contains only 12 tasks, giving each cross-device task 4× the weight of a single-platform task in Macro-Avg. Second, the default 3-step screenshot history window constrains long-horizon state tracking unless models maintain internal summaries or external memory. Third, 60% of tasks rely on custom Open-series clones, trading real-world third-party UI churn for determinism. Fourth, full local reproduction requires Apple hardware for macOS/iOS and licensed Windows activation.
- **Remaining gap & next control:** Future waves should scale cross-device workflows (including macOS–iOS handoffs), add ablations over longer history windows and hybrid GUI+CLI controllers, and report initializer/runtime system errors separately alongside multi-run variance.
<!-- EVIDENCE:limitations:END -->
