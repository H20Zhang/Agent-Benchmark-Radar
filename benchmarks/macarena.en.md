# MacArena: Online Apple Silicon macOS Computer-Use Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-06-04` · [Original source](https://arxiv.org/html/2606.06560v1)<br>
> **OpenAI CUA — Overall Success Rate: 31.83%** (best overall and native (36.73% native subset)); **Qwen3-VL 4B — Overall Success Rate: 24.23%** (best open-weight (16.36% OSWorld port)); **UI-TARS-1.5 7B — OSWorld Subset SR: 21.27%** (leads OSWorld port yet drops to 10.20% on native)<br>
> <sub>Table 3, MacArena full 421 human-verified macOS tasks (15-step budget, raw screenshots, 2 runs per model) across 4 baseline agents. <em>The 15-step horizon and 4-model scope (omitting Claude/Gemini) bound ceiling claims, and no human baseline is reported yet.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](macarena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/macarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-06-04` |
| **Core Focus** | Online macOS computer-use benchmark of 421 human-verified tasks across 50 apps running on Apple's native Virtualization framework (Apple Silicon), combining OSWorld ports, macOSWorld tasks, and 49 native macOS tasks to expose cross-OS ranking inversions. |
| **Evaluation Facets** | `Desktop OS control` · `Visual grounding and element localization` · `Cross-app workflow` · `Environment state verification` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.06560v1) · [💻 Code](https://github.com/MacPaw/MacArena) · [📊 Results JSON](../data/results/macarena.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/13298225f1b3fa32fa3cd339321c5b2de3dae2b8) |
| **Related Benchmarks** | [TerminalWorld Multimodal](terminalworld-multimodal.en.md) · [OSWorld](osworld.en.md) · [OSWorld-Verified](osworld-verified.en.md) · [AgenticVBench Pro](agenticvbench-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/macarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/macarena-light.svg" />
  <img alt="MacArena primary-track score comparison chart (Overall Success Rate (%))" src="../assets/charts/macarena-light.svg" width="100%" />
</picture>

<sub>Overall Success Rate (%) · 8 recorded entries · 4 backbone models · Best recorded: 31.83% (Direct · OpenAI CUA) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/macarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper environment design, dual-VM copy-on-use isolation, experimental setup, Tables 1–5, and Limitations; verified the official GitHub repository responds online. No experiment reproduction.

[arXiv:2606.06560v1](https://arxiv.org/html/2606.06560v1) · [Official code](https://github.com/MacPaw/MacArena)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

MacArena brings online desktop computer-use benchmarking to modern Apple Silicon macOS via Apple's native Virtualization framework, overcoming macOSWorld's x86 VM incompatibility and first-party-only focus while using a three-subset design to separate Linux task familiarity from true cross-OS generalization.

- **Three-source 421-task verified suite:** Spanning 50 first- and third-party macOS applications, every task is 100% human-verified for executability and unambiguous evaluation across three subsets: (1) a curated port of OSWorld tasks enabling direct Ubuntu-vs-macOS comparisons; (2) verified tasks from macOSWorld; and (3) 49 newly authored native MacArena tasks across 20 apps targeting macOS-specific shortcuts, window management, and third-party UI patterns.
- **Native Apple Silicon virtualization & clean state reset:** Managed via UTM over Apple's Virtualization framework, MacArena maintains a manually configured VM for OSWorld/macOSWorld compatibility and an automated build-script VM for extensible MacArena tasks. Because UTM lacks native snapshots, copy-on-use VM cloning restores a clean state before each episode, graded deterministically by execution scripts.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Four baseline agents—OpenAI Computer Use Preview (`OpenAI CUA`), `Qwen3-VL 4B`, `UI-TARS-1.5 7B`, and `Qwen3-VL 2B`—are evaluated purely through raw desktop screenshots and 16 mouse/keyboard primitives (Table 2: `MOVE_TO`, `CLICK`, `RIGHT_CLICK`, `DOUBLE_CLICK`, `DRAG_TO`, `SCROLL`, `TYPING`, `HOTKEY`, `WAIT`, `DONE`/`FAIL`).

- **Matched 15-step budget & cross-OS pairing:** Every task is capped at 15 steps with 2 runs per model, reporting execution-verified Success Rate (SR). Table 4 pairs MacArena's OSWorld subset against official 15-step Ubuntu OSWorld scores for the same four models to isolate operating-system transfer loss.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 3 & 4 (421 verified macOS tasks, raw screenshot input, 15-step budget, 2 runs/model): reports Overall SR, three subset SRs (OSWorld port, macOSWorld, native MacArena), and delta vs Ubuntu OSWorld (15 steps).

| Agent Model | Overall SR (%) | OSWorld Subset (%) | macOSWorld Subset (%) | MacArena Native (%) | Delta vs Ubuntu (pp) |
|---|---|---|---|---|---|
| OpenAI CUA | 31.83 | 16.74 | 52.32 | 36.73 | -9.26 |
| Qwen3-VL 4B | 24.23 | 16.36 | 39.74 | 12.24 | -9.84 |
| UI-TARS-1.5 7B | 21.14 | 21.27 | 24.50 | 10.20 | -3.23 |
| Qwen3-VL 2B | 11.40 | 9.95 | 15.89 | 4.08 | -7.05 |

Source: [Table 3, Table 4, and Table 5](https://arxiv.org/html/2606.06560v1).

- **What the comparison supports:** First, moving identical OSWorld tasks from Ubuntu to macOS degrades every model by 3.23 to 9.84 percentage points due to platform-specific menus, hotkeys, and window mechanics. Second, **rankings invert dramatically between ported and native tasks**: `UI-TARS-1.5 7B` leads `OpenAI CUA` on the OSWorld subset (21.27% vs 16.74%, excelling on VS Code at 68.42% and OS at 50.00%), yet plunges to 10.20% on native MacArena tasks versus OpenAI CUA's 36.73%—a **26.53-point reversal** pointing to Linux/OSWorld training familiarity rather than general GUI mastery.
- **Multi-app breakdown:** Multi-App tasks remain near zero across every model on the OSWorld subset (0.00–3.45%) and low on macOSWorld (5.00–15.00%), while even OpenAI CUA scores 0.00% on MacArena native File Management.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MacArena establishes a crucial cross-OS transfer diagnostic on Apple Silicon, yet its current scope leaves absolute headroom and longer-horizon scaling open.

- **Limitations & confounders:** First, no human performance study is included to anchor remaining headroom above 31.83%. Second, the 15-step cap tightly constrains complex tasks (OpenAI CUA already averages 13.96 steps on the MacArena subset), and only four baselines are tested without Claude or Gemini frontier models. Third, copy-on-use VM cloning on Apple Silicon hardware limits large-scale cloud parallelization compared to Linux containers.
- **Remaining gap & next control:** Future iterations should add human baselines, extend step budgets to 50–100 steps, benchmark frontier 2026 CUA families with optional accessibility-tree or CLI controls, and expand multi-app native macOS workflows.
<!-- EVIDENCE:limitations:END -->
