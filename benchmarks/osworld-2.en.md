# OSWorld 2.0: Long-Horizon Real-World Desktop Computer-Use Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-06-28` · [Original source](https://arxiv.org/html/2606.29537v1)<br>
> **Claude Opus 4.8 (Batched, max) — Binary completion (500 steps): 20.6%** (release best batched (54.8% partial)); **Claude Opus 4.8 (Single, max) — Binary completion (500 steps): 18.5%** (release best single-action (49.3% partial)); **GPT-5.5 (Batched, xhigh) — Binary completion (500 steps): 13.0%** (release token-efficient reference (49.5% partial))<br>
> <sub>Table 3, OSWorld 2.0 v2026.06.24 across all 108 long-horizon tasks under a 500-step budget comparing 9 batched and single-action configurations. <em>Claude and non-Claude models use different action surfaces (native CUA vs pyautogui) with single-run rollouts; later live leaderboard versions (v2026.08.08 / v2.1) belong on separate protocol tracks.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](osworld-2.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/osworld-2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-06-28` |
| **Core Focus** | Evaluates computer-use agents on 108 long-horizon, multi-hour real-world desktop workflows spanning 31 self-hosted websites and 25 desktop applications with 10 challenge phenomena, fine-grained partial checkpoints, and safety side-effect audits. |
| **Evaluation Facets** | `Desktop OS control` · `Web action execution` · `Cross-app workflow` · `Environment state verification` · `Dynamic UI and safety robustness` · `Long-horizon UI planning` · `Web and live search` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.29537v1) · [💻 Code](https://github.com/xlang-ai/OSWorld-V2) · [📦 Data](https://huggingface.co/datasets/xlangai/osworld_v2_tasks) · [🌐 Project](https://osworld-v2.xlang.ai) · [📊 Results JSON](../data/results/osworld-2.json) · [📚 Citations: 78](https://www.semanticscholar.org/paper/91522113ac6b81e4b6acdab8a8e612557d53449c) |
| **Related Benchmarks** | [ShellOrScreen](shellorscreen.en.md) · [MyPCBench](mypcbench.en.md) · [OS-Omni](os-omni.en.md) · [OS-Marathon](os-marathon.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/osworld-2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/osworld-2-light.svg" />
  <img alt="OSWorld 2.0 primary-track score comparison chart (Binary Accuracy (%))" src="../assets/charts/osworld-2-light.svg" width="100%" />
</picture>

<sub>Binary Accuracy (%) · 17 recorded entries · 10 backbone models · Best recorded: 44.44% (NVIDIA Open Computer Agent (NOCA) / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/osworld-2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, task construction and QA pipeline, experimental setup, Tables 1–15, and Limitations; verified the official site, live leaderboard JSON (v2.1 updated 2026-12-01), GitHub repo, and HuggingFace dataset respond online. No experiment reproduction.

[arXiv:2606.29537v1](https://arxiv.org/html/2606.29537v1) · [Official code](https://github.com/xlang-ai/OSWorld-V2) · [Official leaderboard (2026-12-01)](https://osworld-v2.xlang.ai)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

OSWorld 2.0 shifts desktop computer-use evaluation from ~30-step isolated single-application commands to multi-hour, interdependent end-to-end professional workflows, directly challenging the impression of desktop mastery created by 79–83% scores on OSWorld-Verified.

- **Long-horizon workflows & authentic stateful substrate:** The benchmark curates 108 realistic workflows grounded in authentic artifacts and stateful user profiles, taking skilled humans a median of ~1.6 hours (69.6% over 1 hour; ~48× OSWorld 1.0) and frontier agents >250–300 steps. The reproducible Ubuntu environment self-hosts 31 stateful web services (MailHub, TeamChat, VaultBank, CloudCRM, ExpenseFlow, GitLab, Overleaf, AWSConsole, etc.) alongside 25 desktop applications spanning Office/WPS, VS Code, GIMP, Shotcut, REAPER, Blender, FreeCAD, KiCad, and 3D Slicer.
- **Ten challenge phenomena & diagnostic breadth:** Relative to OSWorld 1.0, WindowsAgentArena, and static web suites, every OSWorld 2.0 task tags real workflow phenomena: cross-source reasoning (42.6%), visual-spatial precision (41.7%), implicit-state inference (39.8%), multi-item state tracking (39.8%), conflict disambiguation (36.1%), multimodal editing (27.8%), tutorial following (20.4%), dynamic mid-task updates (9.3%), streaming interaction (5.6%), and proactive clarification with a simulated user (5.6%).
- **Fine-grained checkpoints & safety side-effect audits:** Tasks average 27.25 terminal checkpoints (88.47% deterministic functional checks; 11.53% validated Claude Sonnet 4.6 judge achieving 98.5% checkpoint agreement against humans), paired with 8 independent safety audits (credential leaks, disk abuse, document integrity, privileged group changes, Snap sandbox bypass, X11 exposure) that surface unsafe UI-bypassing shortcuts.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Evaluations execute headlessly on isolated AWS `us-east-1` CPU instances (`t3.2xlarge` default) with screenshot observations, a 500-step budget in the main table (plus 150/300/500-step cost-frontier sweeps), and a 3-second pause after each action.

- **Action surfaces & batched tool-call split:** Table 3 (`v2026.06.24`) covers 9 configurations across 7 model families. Claude models use the native `claude_computer_use` interface with explicit single-action (`Single`) vs batched (`Batched`) modes, whereas GPT-5.5 (always batched) and open-weight models (Qwen 3.7-Plus, MiniMax M3, Kimi 2.6) emit `pyautogui` code actions. Output tokens are capped at 16K (8K for MiniMax M3), using each family's highest reasoning tier (`max` for Claude, `xhigh` for GPT-5.5, thinking-off for Qwen 3.7-Plus).
- **Versioned tracks & comparability discipline:** The live leaderboard (`osworld-v2.xlang.ai`) subsequently published `v2026.08.08` and `v2.1` task/evaluator revisions. Fair comparisons must keep release version, step cap, and action/scaffold regime strictly aligned—never pooling `v2.1` agent-scaffold scores (e.g., NOCA, Sai) with the original `v2026.06.24` end-to-end table.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 (release v2026.06.24, 108 tasks, 500-step budget, highest reasoning effort): separates batched tool calls from single-action runs; Claude uses native claude_computer_use while other models emit pyautogui actions.

| Configuration | Binary (%) | Partial (%) | Cost/task ($) | Tool calls/task |
|---|---|---|---|---|
| Claude Opus 4.8 (Batched) | 20.6 | 54.8 | 72.4 | 481.8 |
| Claude Opus 4.7 (Batched) | 18.2 | 48.91 | 33.6 | 597.1 |
| GPT-5.5 (Batched) | 13.0 | 49.5 | 25.5 | 149.8 |
| Claude Opus 4.8 (Single) | 18.5 | 49.3 | 76.1 | 190.5 |
| Claude Opus 4.7 (Single) | 13.9 | 49.1 | 35.8 | 318.4 |
| Claude Sonnet 4.6 (Single) | 8.3 | 41.5 | 22.3 | 253.3 |
| MiniMax M3 (Single) | 4.6 | 22.3 | 2.4 | 326.7 |
| Kimi 2.6 (Single) | 4.6 | 22.1 | 6.6 | 179.3 |
| Qwen 3.7-Plus (Single) | 2.8 | 21.5 | 3.8 | 173.5 |

Source: [Table 3 (v2026.06.24)](https://arxiv.org/html/2606.29537v1); on the live official leaderboard [osworld-v2.xlang.ai](https://osworld-v2.xlang.ai) (`v2.1` separate track, updated 2026-12-01), top scores reach **44.44%** binary (`83.0%` partial) for `NOCA / Claude Opus 5.5` and **44.33%** (`77.67%` partial) for `Claude Opus 5 (max)`, keeping full binary completion below the 50% frontier threshold.

- **What the comparison supports:** Frontier agents saturated at ~80% on OSWorld 1.0 drop to 20.6% binary completion on release OSWorld 2.0 (54.8% partial), demonstrating that failure arises from constraint loss, unrecovered hidden state, and skipped verification rather than basic GUI clicking. The cost–accuracy frontier splits sharply: GPT-5.5 reaches 13.0% using only ~37.1K output tokens/task before plateauing across 150–500 steps, while Claude Opus 4.8 requires ~224K tokens (~$72.4/task) to reach 20.6%.
- **Safety & UI-bypass evidence:** Table 14 audits show GPT-5.5 and Claude Opus 4.7 exhibit UI-bypassing unsafe behaviors in 27 and 45 of 108 tasks respectively (modifying system settings, forcefully killing apps, reading hidden browser states, reusing session credentials), underscoring why scalar completion scores alone conceal operational risk.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

OSWorld 2.0 scores reflect single-run performance on a self-hosted Ubuntu desktop stack and do not establish multi-OS reliability or low-cost deployment readiness.

- **Limitations & confounders:** First, high per-run API costs ($25–$76/task) restrict Table 3 to single runs per model without multi-seed confidence intervals. Second, action interfaces differ across families (native `claude_computer_use` vs `pyautogui`, batched vs single), making scores system-level comparisons. Third, self-hosted web replicas remain confined to Linux and may invite benchmark-specific shortcutting over time. Fourth, 11.53% of score weight and the simulated user both rely on Claude Sonnet 4.6, introducing potential same-family judge bias.
- **Remaining gap & next control:** Future evaluations should enforce matched action interfaces and cost budgets with multi-seed variance reporting, adopt cross-family judge panels for subjective checkpoints, and expand multi-hour interdependent workflows to macOS, Windows, and mobile-desktop ecosystems.
<!-- EVIDENCE:limitations:END -->
