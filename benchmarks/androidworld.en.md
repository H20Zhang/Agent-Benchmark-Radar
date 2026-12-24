# AndroidWorld: foundational live Android emulator benchmark (archived saturated)

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-05-23` · [Original source](https://arxiv.org/abs/2405.14573)<br>
> **M3A / GPT-4 Turbo (a11y tree) — AndroidWorld SR: 30.6%** (best at release; SoM multimodal 25.4%); **Human — AndroidWorld SR: 80.0%** (human reference)<br>
> <sub>Table 3, success rates (%) on 116 AndroidWorld tasks and 92 MobileMiniWoB++ tasks comparing M3A, M3A-Simple, and SeeAct across A11y tree and SoM observations; human baseline is 80.0%. <em>The official leaderboard was formally archived in November 2026 after five agent submissions reached 100.0% pass@1, confirming full saturation.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](androidworld.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/androidworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🏛️ Foundation · `2024-05-23` |
| **Core Focus** | Foundational live Android emulator benchmark of 116 dynamically parameterized tasks across 20 real Android apps with durable SQLite/filesystem/system-state verification, officially archived at 100% saturation in November 2026. |
| **Evaluation Facets** | `Mobile GUI control` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Multimodal and GUI` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2405.14573) · [💻 Code](https://github.com/google-research/android_world) · [🌐 Project](https://google-research.github.io/android_world/) · [🏆 Leaderboard](https://docs.google.com/spreadsheets/d/1cchzP9dlTZ3WXQTfYNhh3avxoLipqHN75v1Tb86uhHo/edit?gid=0#gid=0) · [📊 Results JSON](../data/results/androidworld.json) · [📚 Citations: 626](https://www.semanticscholar.org/paper/d1b2eaf7aaebbd3d847272da04be180e35c7b68b) |
| **Related Benchmarks** | [OS-Omni](os-omni.en.md) · [PhoneBench](phonebench.en.md) · [ProSeek-Bench](proseek-bench.en.md) · [AndroidDaily](androiddaily.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/androidworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/androidworld-light.svg" />
  <img alt="AndroidWorld primary-track score comparison chart (Success Rate (pass@1, %))" src="../assets/charts/androidworld-light.svg" width="100%" />
</picture>

<sub>Success Rate (pass@1, %) · 14 recorded entries · 8 backbone models · Best recorded: 100% (agent-qa (Screen+A11y) / GPT-6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/androidworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full ICLR 2025 LaTeX source (environment design, dynamic parameterization, SQLite/filesystem reward verification, Tables 1–5, and Limitations) and parsed the official archived leaderboard CSV (Nov 2026 archive snapshot). No experiment reproduction.

[arXiv:2405.14573v5](https://arxiv.org/abs/2405.14573) · [Official code](https://github.com/google-research/android_world) · [Official AndroidWorld Leaderboard (Archived Nov 2026)](https://docs.google.com/spreadsheets/d/1cchzP9dlTZ3WXQTfYNhh3avxoLipqHN75v1Tb86uhHo/edit?gid=0#gid=0)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

AndroidWorld (Rawles et al., Google Research, ICLR 2025) overcame the offline single-trajectory rigidity of earlier mobile datasets (AITW, AndroidControl, PixelHelp) by introducing **116 dynamically parameterized tasks across 20 real Android applications** inside a live Android emulator (plus 92 MobileMiniWoB++ tasks).

- **Procedural parameterization & durable system-state rewards:** Each task instantiates fresh names, dates, expenses, files, and distractor records at reset time to defeat memorization. Rather than relying on brittle UI matching or LLM judges, evaluators inspect underlying **SQLite databases, Android filesystems, and OS settings** (`event_exists`, `sql_rows_exist`, `file_exists`), supporting compositional multi-app tasks (e.g., Markor note creation + SMS sharing).
- **Compared to prior benchmarks:** Relative to offline mobile corpora (AndroidControl, GUIOdyssey), AndroidWorld served as the mobile counterpart to OSWorld, defining the canonical live execution standard for mobile GUI agents from 2024 until saturation.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

AndroidWorld's official Google Sheet leaderboard meticulously logged screen representation, model stacks, and `pass@1` vs. `pass@k` trials across its entire 2024–2026 lifecycle.

- **Modality & scaffold tracking:** Paper baselines compared `a11y tree` vs. `SoM (screen + a11y tree)` with M3A; the live leaderboard cleanly distinguished **Screenshot-only** agents (`AGI-0` 100.0%, `MobileUseAgent / Seed1.8-GUI` 97.4%, `Midscene.js / Gemini 3.5 Flash` 93.1%) from **Screenshot + A11y tree** stacks (`FluizAI`, `Kirk Engine`, `MobileRun / GPT-6 Astra`, `agent-qa / GPT-6-Sol`, all 100.0%).
- **Official November 2026 archival:** Google Research formally posted `Leaderboard Archived (Nov 2026): With multiple submissions reaching 100%, AndroidWorld is now considered saturated and is no longer accepting new submissions`, cementing its transition to a paused historical foundation anchor.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Initial release baseline success rates (%) on 116 live AndroidWorld tasks and 92 MobileMiniWoB++ tasks comparing accessibility-tree and Set-of-Marks (SoM) observations.

| Agent, Input & Base Model | AndroidWorld SR (%) | MobileMiniWoB++ SR (%) |
|---|---|---|
| Human (screen) | 80.0 | 100.0 |
| M3A (a11y tree) / GPT-4 Turbo | 30.6 | 59.7 |
| M3A (SoM) / GPT-4 Turbo | 25.4 | 67.7 |
| M3A (SoM) / Gemini 1.5 Pro | 22.8 | 40.3 |
| M3A-Simple (a11y tree) / GPT-4 Turbo | 19.8 | 67.7 |
| M3A (a11y tree) / Gemini 1.5 Pro | 19.4 | 57.4 |
| SeeAct (SoM) / GPT-4 Turbo | 15.5 | 66.1 |
| M3A-Simple (a11y tree) / Gemini 1.5 Pro | 14.7 | 55.2 |
| M3A (a11y tree) / Gemma 2 | 9.5 | 45.6 |
| M3A-Simple (a11y tree) / Gemma 2 | 3.4 | 35.5 |

Source: [Table 3 (Section 5)](https://arxiv.org/abs/2405.14573).

- **Complete 30.6% -> 100.0% saturation arc:** At release in May 2024, `M3A / GPT-4 Turbo (a11y tree)` scored just **30.6%** (SoM 25.4%) against an **80.0%** human reference. Through late 2025, mobile models and agent scaffolds surged—`AutoGLM-Mobile (9B)` (**80.2%**), `Surfer 2` (**87.1%**), `mobile-use` (**91.4%**) —before hitting the absolute ceiling in 2026: `Midscene.js / Gemini 3.5 Flash` (**93.1%**, screenshot-only), `MobileUseAgent / Seed1.8-GUI` (**97.4%**, screenshot-only), `Qalion / Claude Haiku 5.5` (**99.1%**), and five systems reaching **100.0% pass@1** (`FluizAI`, `Kirk Engine`, `MobileRun / GPT-6 Astra`, pure-vision `AGI-0`, and `agent-qa / GPT-6-Sol`).
- **Key takeaway:** Even screenshot-only agents have completely mastered single-session tasks over these 20 offline open-source Android apps.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

AndroidWorld's November 2026 saturation archival sharply delineates what next-generation mobile benchmarks must cover.

- **Limitations & confounders:** First, its 20 apps are offline open-source or built-in Android utilities, omitting real commercial super-apps with logins, dynamic ads, anti-bot checks, and nested WebViews. Second, 116 fixed task templates reset independently per episode, enabling specialized closed-source scaffolds (several 100% entries lack open code) to engineer exhaustive coverage. Third, single-episode resets omit lifelong user memory, cross-session state retention, and privacy/security boundaries.
- **Remaining gap & next coordinate:** Shift mobile frontier benchmarking toward cross-session memory and failure recovery (**MemGUI-Bench**), long-horizon cross-app trajectories (**GUIOdyssey**), and 2026 dynamic commercial/multi-app mobile suites.
<!-- EVIDENCE:limitations:END -->
