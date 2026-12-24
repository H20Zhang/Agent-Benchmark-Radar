# TerminalWorld Multimodal

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2612.00173v1)<br>
> **GPT-6 Astra · Codex (Pixels) — Success Rate (%): 45.5%** (proprietary leader (3D 68.6%, Chem 65.2%, Games 16.7%)); **GPT-6.1 Sol · Codex (Pixels) — Success Rate (%): 40.0%** (runner-up (SWE & SysAdmin 70.0%)); **Kimi K3 · Kimi Code (Pixels) — Success Rate (%): 12.0%** (best open-weight model (other 4 open models <= 6.0%))<br>
> <sub>Table 1: TerminalWorld Multimodal 200-task hard subset (network-free Docker, pixel-only screen observations, keystroke/mouse input, no backend shell, 600 turns / 2h cap, hidden programmatic verifier) across 12 frontier MLLMs. <em>Models run in distinct official harnesses rather than a single shared scaffold, and Table 1 covers the 200-task hard subset only; real-time games remain constrained by synchronous turn latency.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](terminalworld-multimodal.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/terminalworld-multimodal.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Visual terminal computer-use benchmark of 365 tasks across 60 interactive TUI applications in 12 categories (3D CAD, scientific analysis, graphic design, real-time control), where sandboxed agents observe rendered screens and act strictly via keystrokes and mouse input (best 45.5% on 200 hard tasks; open-weight <= 12.0%). |
| **Evaluation Facets** | `Desktop OS control` · `Visual grounding and element localization` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Code and research workspaces` · `Multimodal and GUI` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.00173v1) · [💻 Code](https://github.com/terminalworld/TerminalWorld-Multimodal) · [📊 Results JSON](../data/results/terminalworld-multimodal.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d0ece17483ea49b05dd06b728fb27c18e3a86896) |
| **Related Benchmarks** | [OSWorld](osworld.en.md) · [OSWorld-Verified](osworld-verified.en.md) · [AgenticVBench Pro](agenticvbench-pro.en.md) · [OSWorld 2.0](osworld-2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/terminalworld-multimodal-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/terminalworld-multimodal-light.svg" />
  <img alt="TerminalWorld Multimodal primary-track score comparison chart (Success Rate (%))" src="../assets/charts/terminalworld-multimodal-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 12 recorded entries · 11 backbone models · Best recorded: 45.5% (Codex (Pixels) / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/terminalworld-multimodal.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendices A–B of the primary paper (covering the network-free dual-container visual terminal architecture, 60-app catalog in Tables A.3–A.4, 365-task 12-category statistics in Table B.1, 12-model 200-task hard-subset Table 1, test-time scaling analysis, and the 178-task Pixels vs. 2D character-grid vs. Both modality ablation), and verified the official website at terminalworld.ai/multimodal and GitHub repository respond online. No independent experiment reproduction.

[arXiv:2612.00173v1](https://arxiv.org/html/2612.00173v1) · [Official website](https://terminalworld.ai/multimodal) · [Official code & data](https://github.com/terminalworld/TerminalWorld-Multimodal)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

TerminalWorld Multimodal measures **visual terminal computer use across modern full-screen Terminal User Interface (TUI) applications**, challenging the assumption that terminal interaction is purely textual command piping by requiring agents to observe rendered 2D pixel displays and act solely through keystrokes and mouse input.

- **Measurement object & 365-task dual-container sandbox:** The benchmark spans **365 tasks** (165 easy + 200 hard, including 48 cross-application workflows, 132 real-time control tasks, and 29 Sixel inline raster-graphics tasks, Table B.1) across **60 open-source TUI applications** in 12 categories (3D CAD/modeling, biophysics, chemistry, bioinformatics, astronomy, graphic design, games, software engineering, and sysadmin, Tables A.3–A.4). Each episode runs in an isolated network-free Docker sandbox where `xterm` renders raw byte streams and Sixel bitmaps onto a virtual display; the agent lives in a separate container that exposes **only screen observation and keystroke/mouse tools**, blocking backend shell execution and direct filesystem reads (cross-app tasks permit only restricted `tmux` window-switching keys). Upon `finish`, the host controller injects a hidden programmatic verifier to grade final TUI state, saved artifacts, or replayed logs with a binary reward.
- **Compared to prior benchmarks:** Unlike text-pipe CLI benchmarks (e.g., Terminal-Bench) that bypass visual rendering entirely, TerminalWorld Multimodal tests 2D spatial layout, color cues, animation, and inline Sixel graphics. Relative to VM-heavy desktop benchmarks like [OSWorld](osworld.en.md), [OSWorld 2.0](osworld-2.en.md), and [OSWorld-Science](osworld-science.en.md), containerized TUI execution combines lightweight deterministic verification with an information-isomorphic **Pixels vs. 2D Character Grid** controlled modality ablation.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

TerminalWorld Multimodal benchmarks 12 frontier MLLMs paired with their official agent harnesses on the 200-task hard subset under identical sandbox tool interfaces, supplemented by test-time scaling and controlled pixel-vs-grid ablations.

- **Evaluation protocol & caps:** Table 1 evaluates 7 proprietary MLLMs (`GPT-6 Astra`, `GPT-6.1 Sol`, `Gemini 4 Argon`, `Claude Opus 5`, `Muse Wonder`, `Muse Spark 1.3`, `Grok 4.7`) and 5 open-weight models (`Kimi K3`, `Mistral Large 4`, `DeepSeek-V4.1-Flash`, `GLM-5.3-Flash`, `MiniMax-M3.1-Flash`) in their official harnesses at `high` reasoning effort, capped at **600 model turns and 2 hours** per task under pixel observations (screenshots and video clips) with pixel-coordinate mouse input and keystrokes.
- **Isomorphic modality ablation (Sec. 5.4):** Evaluating `GPT-6 Astra` on the 178 non-Sixel hard tasks across three observation regimes yields 44.4% under `Pixels`, 51.7% under lossless 2D character `Grid`, and **55.1%** (98/178) under adaptive `Both`—yet neither single channel dominates (29 tasks solved only by Grid, 16 only by Pixels). Grid excels on dense symbols and exact cell clicking (Bioinformatics 66.7% vs. 16.7%; Graphic Design 71.4% vs. 47.6%), whereas Pixels outperforms lossless Grid when preserving 2D/3D global geometry (Astronomy 60.0% vs. 40.0%; non-Sixel 3D Modeling 92.3% vs. 84.6%), and `Both` still relies on Pixels for 72.3% of observations.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: TerminalWorld Multimodal 200-task hard subset (network-free Docker sandbox exposing only rendered pixel observations and keystroke/mouse actions with backend shell and direct file access blocked; 12 frontier MLLMs in their official harnesses at high reasoning effort, 600 turns / 2-hour cap, binary hidden programmatic verification); reports overall (%) and 8 grouped category success rates (%).

| Model | Games (42) | Graphic Design (21) | 3D Modeling (35) | SWE & SysAdmin (10) | Astronomy (5) | Biophysics (52) | Chemistry (23) | Bioinformatics (12) | Overall (200) |
|---|---|---|---|---|---|---|---|---|---|
| GPT-6 Astra | 16.7 | 47.6 | 68.6 | 60.0 | 60.0 | 46.2 | 65.2 | 16.7 | 45.5 |
| GPT-6.1 Sol | 14.3 | 38.1 | 62.9 | 70.0 | 60.0 | 40.4 | 39.1 | 33.3 | 40.0 |
| Gemini 4 Argon | 9.5 | 33.3 | 45.7 | 70.0 | 40.0 | 40.4 | 8.7 | 0.0 | 29.5 |
| Claude Opus 5 | 9.5 | 28.6 | 40.0 | 60.0 | 20.0 | 25.0 | 17.4 | 75.0 | 28.5 |
| Muse Wonder | 0.0 | 19.0 | 37.1 | 60.0 | 20.0 | 19.2 | 0.0 | 41.7 | 19.5 |
| Muse Spark 1.3 | 0.0 | 0.0 | 20.0 | 60.0 | 20.0 | 21.2 | 0.0 | 8.3 | 13.0 |
| Kimi K3 | 0.0 | 9.5 | 20.0 | 60.0 | 20.0 | 15.4 | 0.0 | 0.0 | 12.0 |
| Grok 4.7 | 0.0 | 0.0 | 8.6 | 60.0 | 0.0 | 7.7 | 0.0 | 8.3 | 7.0 |
| Mistral Large 4 | 0.0 | 0.0 | 5.7 | 50.0 | 0.0 | 9.6 | 0.0 | 0.0 | 6.0 |
| DeepSeek-V4.1-Flash | 0.0 | 0.0 | 5.7 | 40.0 | 0.0 | 5.8 | 0.0 | 0.0 | 4.5 |
| GLM-5.3-Flash | 0.0 | 0.0 | 8.6 | 30.0 | 0.0 | 1.9 | 0.0 | 0.0 | 3.5 |
| MiniMax-M3.1-Flash | 0.0 | 0.0 | 2.9 | 20.0 | 0.0 | 3.8 | 0.0 | 0.0 | 2.5 |

Table 1 confirms that visual terminal use remains a wide-open frontier: the top proprietary model, `GPT-6 Astra`, solves only **45.5%** of the 200 hard tasks ahead of `GPT-6.1 Sol` (40.0%), `Gemini 4 Argon` (29.5%), and `Claude Opus 5` (28.5%), leaving 74 tasks (37.0%) unsolved by every model and only one solved by all 12. **Open-weight models lag dramatically**: `Kimi K3` reaches only **12.0%** while the other four stay <= 6.0% and score **0.0%** across Games, Chemistry, and Bioinformatics, proving that coding-agent gains on text shells have not transferred to visual TUIs. Across domains, agents solve familiar `SWE & SysAdmin` TUIs well (up to 70.0%, 8/12 models >= 60%), but drop sharply on scientific domains (47.8% best across 92 tasks), cross-app workflows (31.8% vs. 47.2% single-app), and latency-sensitive real-time control (23.3%; Games <= **16.7%**), with higher turn budgets yielding only modest gains.

[arXiv:2612.00173v1](https://arxiv.org/html/2612.00173v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

TerminalWorld Multimodal delivers a fully open, lightweight, and programmatically verified frontier for visual computer use, yet coupled harnesses, hard-subset focus, and turn-based control latency constrain causal attribution.

- **Limitations & confounders:** First, each of the 12 models runs inside its own official harness (`Codex`, `Antigravity`, `Claude Code`, `Muse Code`, `Kimi Code`, `Vibe`, `ZCode`, etc.), so Table 1 reflects combined model-plus-harness performance rather than harness-controlled backbone parity. Second, main Table 1 evaluates the 200-task hard split without reporting full 12-model breakdowns on the 165 easy tasks, and smaller categories (Astronomy n=5, SWE & SysAdmin n=10) exhibit wide percentage discretization. Third, the Pixels-vs-Grid modality ablation (Sec. 5.4) is run solely on `GPT-6 Astra`, leaving open whether the severe open-weight collapse (<= 12.0%) stems mainly from fine-grained character perception or long-horizon TUI planning.
- **Remaining gap & next control:** Turn-based observe–reason–act loops remain fundamentally ill-suited to sub-second real-time control, and isolated network-free TUI containers do not cover hybrid TUI + desktop GUI + browser workflows (cf. [ShellOrScreen](shellorscreen.en.md)). Next controls should rerun proprietary and open-weight models under a unified open harness, extend Pixels-vs-Grid ablations to open-weight models, and evaluate asynchronous fast/slow control architectures on real-time TUI tasks.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.00173v1](https://arxiv.org/html/2612.00173v1) · [Project Page](https://terminalworld.ai/multimodal) · [GitHub](https://github.com/terminalworld/TerminalWorld-Multimodal)
