# OSWorld-Verified: audited AWS-parallel desktop CUA leaderboard

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-07-28` · [Original source](https://xlang.ai/blog/osworld-verified)<br>
> **GTA1 / o3 (100 steps, code=Yes) — Verified SR: 53.10%** (launch best with coding action); **Jedi-7B / o3 (100 steps, code=No) — Verified SR: 51.00%** (launch best pure-GUI agentic); **Claude Sonnet 4 (50 steps, code=No) — Verified SR: 43.90%** (launch best general model)<br>
> <sub>OSWorld-Verified initial July 28, 2025 official AWS re-evaluation leaderboard (361 tasks, a11y=No, single rollout), separating coding-augmented (code=Yes), pure-GUI agentic (code=No), and general foundation models. <em>The launch blog also discusses CoACT-1 (60.76%) and Agent S2.5 w/ o3 (56.0%); by Aug 2026 verified scores reached 85.96% pure-GUI (Claude Fable 5) and 90.19% with coding actions.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](osworld-verified.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/osworld-verified.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · ↗ Transition · `2025-07-28` |
| **Core Focus** | Audited, AWS-parallelized (50x) upgrade of OSWorld resolving 300+ community-reported task, evaluator, font, timing, and anti-bot defects across 361 verified Ubuntu desktop tasks with an official apples-to-apples public leaderboard. |
| **Evaluation Facets** | `Desktop OS control` · `Visual grounding and element localization` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Documents and corpora` · `Web and live search` · `Code and research workspaces` · `Multimodal and GUI` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://xlang.ai/blog/osworld-verified) · [💻 Code](https://github.com/xlang-ai/OSWorld) · [🌐 Project](https://os-world.github.io/) · [📊 Results JSON](../data/results/osworld-verified.json) |
| **Related Benchmarks** | [OSWorld](osworld.en.md) · [TerminalWorld Multimodal](terminalworld-multimodal.en.md) · [OSWorld 2.0](osworld-2.en.md) · [WindowsAgentArena](windowsagentarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/osworld-verified-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/osworld-verified-light.svg" />
  <img alt="OSWorld-Verified primary-track score comparison chart (Verified SR (Pure GUI, %))" src="../assets/charts/osworld-verified-light.svg" width="100%" />
</picture>

<sub>Verified SR (Pure GUI, %) · 28 recorded entries · 19 backbone models · Best recorded: 85.96% (Direct (100 steps) / Claude Fable 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/osworld-verified.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full XLANG Lab OSWorld-Verified technical release report (covering 300+ issue categories, AWS infrastructure, verification rules, and limitations) and parsed the official raw leaderboard spreadsheet `osworld_verified_results.xlsx` (149 verified rows as of 2026-12-05). No experiment reproduction.

[XLANG Lab Release Report (2025-07-28)](https://xlang.ai/blog/osworld-verified) · [Official OSWorld-Verified Leaderboard (2026-12-05)](https://os-world.github.io/) · [Official code](https://github.com/xlang-ai/OSWorld)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

OSWorld-Verified (XLANG Lab, Jul 28, 2025) is a comprehensive audit and infrastructure overhaul of original OSWorld: over ~2 months, a ~10-person team incorporating feedback from Moonshot AI, OpenAI, Anthropic, ByteDance Seed, and Simular systematically resolved **300+ verified issues**, producing a cleaned **361-task** Ubuntu desktop suite and official verification platform.

- **Five systematic repair pillars:** To restore authentic reward signals, the team fixed (1) live-web DOM/URL changes; (2) anti-bot and CAPTCHA blocks via proxies, fixed IPs, and site replacements (e.g., SeatGeek -> Ticketek); (3) expired date-sensitive tasks; (4) ambiguous prompts and false-negative rigid graders (adding continuous `compare_docx_files`, perceptual-hash PDF/image matching, color/format tolerances, and multi-solution acceptance); and (5) VM timing and hosting fragility (synchronous `open_file`, complete font installation, 50GB -> 25GB image optimization, and full migration from rate-limited Google Drive to Hugging Face).
- **Compared to prior benchmarks:** Relative to original OSWorld's 10+-hour local VMware runs and divergent private forks, OSWorld-Verified adopts **50x parallel AWS cloud execution** (inspired by WindowsAgentArena) and centralized verification or trajectory audits—establishing the gold-standard apples-to-apples desktop CUA benchmark.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

OSWorld-Verified's greatest methodological discipline is explicitly logging four major protocol confounders for every row in `osworld_verified_results.xlsx`.

- **Explicit protocol metadata:** Every verified submission declares `Max steps` (15 / 50 / 100), `Additional a11y tree used` (No / Yes), `Additional coding-based action` (No / Yes—whether agents can bypass GUI clicking with Bash/Python code execution), and `Multiple rollout` (No / Yes, e.g., Simular Agent S3's Best-of-N `bBoN N=10`).
- **Strict track separation:** Our structured ledger pins **Pure GUI Screenshot-only** (`code=No, a11y=No, multi=No, <=100 steps`) as the primary track and isolates **Screenshot + Coding/Bash** (`code=Yes`) and **Multi-rollout / Self-reported** runs onto secondary tracks, preventing direct ranking confusion between pure visual models (`Claude Fable 5` 85.96%) and code-augmented harnesses (`Intelligence-Indeed Agent` 90.19%).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Selected official `osworld_verified_results.xlsx` verified entries (361 tasks, a11y=No, single rollout multi=No, max_steps<=100), explicitly separating pure-GUI screenshot-only (`code=No`) from coding/bash-augmented (`code=Yes`) protocols.

| Model / Agent System (Institution) | Max Steps | Coding Action | Date | Success Rate (%) |
|---|---|---|---|---|
| Intelligence-Indeed Agent (code=Yes) | 100 | Yes | 2026-07-25 | 90.19 |
| Claude Fable 5 [1m] (pure GUI) | 100 | No | 2026-08-01 | 85.96 |
| Pointer Agent w/ Opus 4.7 (code=Yes) | 100 | Yes | 2026-05-21 | 83.64 |
| Claude Opus 5 [1m] (pure GUI) | 100 | No | 2026-08-01 | 83.39 |
| Coasty CUA v1 (code=Yes) | 100 | Yes | 2026-07-01 | 82.81 |
| Holo3-35B-A3B (pure GUI, open) | 100 | No | 2026-04-20 | 82.56 |
| Muse Spark 1.1 (pure GUI) | 100 | No | 2026-07-09 | 80.67 |
| OpenAPA w/ Gemini 3.1 Pro (code=Yes) | 100 | Yes | 2026-04-17 | 78.34 |
| MiniMax M3 (pure GUI) | 100 | No | 2026-06-08 | 75.19 |
| Qwen 3.7 Plus (pure GUI) | 100 | No | 2026-05-25 | 73.30 |
| Kimi K2.6 (pure GUI) | 100 | No | 2026-04-20 | 73.06 |
| Claude Sonnet 4.6 (pure GUI) | 100 | No | 2026-03-08 | 72.11 |
| GTA1 w/ o3 (2025-07 launch, code=Yes) | 100 | Yes | 2025-07-28 | 53.10 |
| Claude Sonnet 4 (2025-07 launch, pure GUI) | 50 | No | 2025-07-28 | 43.90 |

Source: [osworld_verified_results.xlsx (Eval Results, 2026-12-05)](https://os-world.github.io/).

- **Rapid 12-month climb to saturation (44% -> 86%–90%):** At the July 28, 2025 launch, general models topped out at `Claude Sonnet 4` (**43.90%**, 50 steps), `OpenCUA-32B` (**35.70%**), and `OpenAI computer-use-preview` (**31.40%**), with agentic stacks at **51.00%** (`Jedi-7B / o3`, pure GUI) and **53.10%** (`GTA1 / o3`, coding action). Within 12 months, pure screenshot GUI-only models surged past both the ~72.4% human reference and 80% saturation: `Claude Sonnet 4.6` (**72.11%**) -> `Kimi K2.6` (**73.06%**) -> `Qwen 3.7 Plus` (**73.30%**) -> `MiniMax M3` (**75.19%**) -> `Muse Spark 1.1` (**80.67%**) -> open-weight `Holo3-35B-A3B` (**82.56%**) -> `Claude Opus 5 [1m]` (**83.39%**) -> `Claude Fable 5 [1m]` (**85.96%**, Aug 2026).
- **Coding-action boost:** Enabling Bash/Python tools (`code=Yes`) pushes verified single-rollout SOTA even higher—`Agent S3 / Opus 4.5` (**67.46%**) -> `OpenAPA / Gemini 3.1 Pro` (**78.34%**) -> `Pointer Agent / Opus 4.7` (**83.64%**) -> `Intelligence-Indeed Agent` (**90.19%**, Jul 2026)—confirming the compounding value of hybrid GUI+CLI execution.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

OSWorld-Verified restored desktop evaluation integrity, yet crossing 85%–90% in late 2026 signals approaching ceiling saturation on its 361 Ubuntu tasks.

- **Limitations & confounders:** First, XLANG Lab explicitly notes that the suite omits very long-horizon multi-session workflows, deep professional software expertise (CAD, video editing), real-time continuous interaction, and asynchronous processes. Second, rapid gains heavily leverage large human trajectory corpora on the same 9 open-source Ubuntu apps, making overfitting to known Ubuntu patterns hard to separate from zero-shot adaptability. Third, residual live-web tasks remain sensitive to proxy stability. Fourth, comparing across step caps (15/50/100) or GUI-only vs. coding-augmented tracks invalidates naive rankings.
- **Remaining gap & next coordinate:** Retain OSWorld-Verified on quarterly monitoring as an iconic saturated anchor while shifting frontier desktop discrimination toward 2026 long-horizon OSWorld 2.x environments, high-resolution professional grounding (**ScreenSpot-Pro**), and cross-OS security/reliability suites.
<!-- EVIDENCE:limitations:END -->
