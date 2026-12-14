# OSWorld: foundational real-OS desktop computer-use benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-04-11` · [Original source](https://arxiv.org/html/2404.07972)<br>
> **GPT-4 (A11y tree) — Overall SR (15 steps): 12.24%** (best on A11y tree); **GPT-4V (Screenshot + A11y) — Overall SR (15 steps): 12.17%** (best multimodal; screenshot-only best 5.80% (Gemini-ProV)); **Human — Overall SR: 72.36%** (human reference)<br>
> <sub>Table 5, full 369 Ubuntu tasks (15-step budget) across A11y tree, Screenshot, Screenshot+A11y, and Set-of-Mark observation tracks; human baseline is 72.36%. <em>Original 369 tasks underwent 300+ task and evaluator fixes in July 2025 as OSWorld-Verified (361 tasks); post-mid-2025 frontier scores are tracked separately under OSWorld-Verified.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](osworld.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/osworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🏛️ Foundation · `2024-04-11` |
| **Core Focus** | Foundational real-OS computer-use benchmark providing controllable Ubuntu (369 tasks) and Windows (43 analytic tasks) virtual machines across 9 real desktop applications and multi-app workflows with 134 execution-based evaluators. |
| **Evaluation Facets** | `Desktop OS control` · `Visual grounding and element localization` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Documents and corpora` · `Web and live search` · `Code and research workspaces` · `Multimodal and GUI` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2404.07972) · [💻 Code](https://github.com/xlang-ai/OSWorld) · [🌐 Project](https://os-world.github.io/) · [📊 Results JSON](../data/results/osworld.json) · [📚 Citations: 1,706](https://www.semanticscholar.org/paper/ff3e4f7c2481fb6df539f02be5945235101cbc19) |
| **Related Benchmarks** | [OSWorld-Verified](osworld-verified.en.md) · [TerminalWorld Multimodal](terminalworld-multimodal.en.md) · [WindowsAgentArena](windowsagentarena.en.md) · [OSWorld 2.0](osworld-2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/osworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/osworld-light.svg" />
  <img alt="OSWorld primary-track score comparison chart (Success Rate (%))" src="../assets/charts/osworld-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 21 recorded entries · 12 backbone models · Best recorded: 45.2% (GTA1 (100 steps) / o3) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/osworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the NeurIPS 2024 paper real-VM architecture, 134 execution evaluators, Tables 4–14, and Appendices A–C; verified the official GitHub repo and historical self-reported leaderboard (`self_reported_results.xlsx`). No experiment reproduction.

[arXiv:2404.07972v2](https://arxiv.org/html/2404.07972) · [Official code](https://github.com/xlang-ai/OSWorld) · [Official OSWorld Self-Reported Leaderboard](https://os-world.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

OSWorld (Xie et al., NeurIPS 2024), built by HKU XLANG Lab over ~1,800 annotator hours, expanded multimodal agent evaluation beyond browser sandboxes (WebArena, WorkArena) into a **full real desktop operating system**—369 Ubuntu 22.04 tasks plus a 43-task Windows analytic set.

- **Nine desktop apps, intermediate states & 134 evaluators:** Ubuntu tasks span OS/terminal (24), LibreOffice Calc (47), Impress (47), Writer (23), Chrome (46), VLC (17), Thunderbird (15), VS Code (23), GIMP (26), and **101 multi-app workflows (27.4%)**, including **30 infeasible tasks (8.13%)**. Hybrid initialization boots a clean VM snapshot, stages cloud files, and runs setup commands to reproduce realistic mid-work desktop states, while **134 custom execution-based evaluators** directly inspect files, configs, cookies, OOXML spreadsheets, or live accessibility trees.
- **Compared to prior benchmarks:** Relative to browser-only sandboxes (WebArena, VisualWebArena) and offline datasets (Mind2Web, OmniAct), OSWorld established executable cross-application OS-level benchmarking—becoming the central yardstick for generalist computer-use agents.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Strict separation of observation modalities and step budgets is essential for interpreting OSWorld scores across 2024–2025.

- **Four observation tracks & action spaces:** The paper isolates `A11y tree`, `Screenshot`, `Screenshot + A11y tree`, and `Set-of-Mark` over a `PyAutoGUI` mouse/keyboard API (plus a discrete `computer_13` variant for RL) under a **15-step budget**.
- **Budget expansion & transition to OSWorld-Verified:** Between April 2024 and July 2025, self-reported Screenshot submissions expanded step caps from 15 to 50, 100, and 200 steps (`OpenAI CUA` at 200 steps, `UI-TARS-1.5` and `GTA1` at 100 steps, `Agent S2` at 50 steps). Keeping original 369-task OSWorld distinct from the cleaned 361-task **OSWorld-Verified** (July 2025) prevents silent cross-version mixing.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 5: Success rate (%) across all 369 original Ubuntu OSWorld tasks (15-step budget, PyAutoGUI action space) grouped by OS, Office, Daily, Professional, Workflow, and Overall.

| Model & Input Modality (15 steps) | OS (%) | Office (%) | Daily (%) | Profess. (%) | Workflow (%) | Overall (%) |
|---|---|---|---|---|---|---|
| GPT-4 (A11y tree) | 20.83 | 3.58 | 25.64 | 26.53 | 2.97 | 12.24 |
| GPT-4o (A11y tree) | 20.83 | 6.99 | 16.81 | 16.33 | 7.56 | 11.36 |
| Qwen-Max (A11y tree) | 29.17 | 3.58 | 8.36 | 10.20 | 2.61 | 6.87 |
| Gemini-ProV (Screenshot) | 8.33 | 3.58 | 6.55 | 16.33 | 2.08 | 5.80 |
| GPT-4V (Screenshot) | 12.50 | 1.86 | 7.58 | 4.08 | 6.04 | 5.26 |
| GPT-4o (Screenshot) | 8.33 | 3.58 | 6.07 | 4.08 | 5.58 | 5.03 |
| GPT-4V (Screenshot + A11y) | 16.66 | 6.99 | 24.50 | 18.37 | 4.64 | 12.17 |
| GPT-4o (Screenshot + A11y) | 41.67 | 6.16 | 12.33 | 14.29 | 7.46 | 11.21 |
| Claude-3-Opus (Screenshot + A11y) | 12.50 | 3.57 | 5.27 | 8.16 | 1.00 | 4.41 |
| GPT-4V (Set-of-Mark) | 8.33 | 8.55 | 22.84 | 14.28 | 6.57 | 11.77 |
| Human | 75.00 | 71.79 | 70.51 | 73.47 | 73.27 | 72.36 |

Source: [Table 5 (Section 4.2)](https://arxiv.org/html/2404.07972).

- **Launch-time desktop cliff:** Table 5 revealed a massive gap against **72.36%** human performance: at 15 steps, `GPT-4 (A11y tree)` scored **12.24%** and `GPT-4V (Screenshot + A11y)` **12.17%**, while every pure-screenshot model sat below 6% (`Gemini-ProV` 5.80%, `GPT-4V` 5.26%, `GPT-4o` 5.03%) and multi-app workflows topped out at 7.56%.
- **Pre-Verified 369-task progression (2024-04 to 2025-07):** On the official `self_reported_results.xlsx` Screenshot track, specialized GUI grounders and native CUAs rapidly advanced scores: `Agent S2 / Claude 3.7` (50 steps, **34.50%**) -> `OpenAI CUA 4o` (200 steps, **38.10%**) -> `Agent S2 / Gemini 2.5` (50 steps, **41.40%**) -> `UI-TARS-1.5` (100 steps, **42.50%**) -> `OpenAI CUA o3` (200 steps, **42.90%**) -> `GTA1 / o3` (100 steps, **45.20%**, Jul 2025), while Screenshot+A11y peaked at **23.85%** (`AgentStore / GPT-4o`). From July 2025 onward, canonical evaluation migrated to **OSWorld-Verified**.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

OSWorld established the real-OS evaluation standard, but community-scale deployment surfaced substantial infrastructure and evaluator noise in its original release.

- **Limitations & confounders:** First, local VMware/Docker serial runs took 10+ hours and made pass rates sensitive to host machine latency and initialization race conditions. Second, live-web Chrome tasks suffered from CAPTCHAs, IP blocks, and DOM drift, while Google Drive file hosting throttled downloads. Third, ~300 community-reported bugs revealed ambiguous prompts, missing fonts, and overly rigid evaluators rejecting valid alternative solutions. Fourth, public coverage focuses on Ubuntu open-source apps (only 43 analytic Windows tasks, no macOS).
- **Remaining gap & next coordinate:** Use **OSWorld-Verified** (361 audited tasks on 50x parallel AWS infrastructure) for comparable desktop CUA benchmarking, paired with **WindowsAgentArena** (Windows 11) and **ScreenSpot-Pro** (dense professional software).
<!-- EVIDENCE:limitations:END -->
