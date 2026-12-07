# ShellOrScreen: Benchmarking Personal Assistant Agents on a Computer in Use

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-02` · [Original source](https://arxiv.org/html/2612.04217v1)<br>
> **Claude Opus 5.5 (max) — Overall Success (%): 59.9%** (highest overall Success (12.0% SWS, 38.8% Ongoing activities)); **GPT-6 Astra (max) — Overall Success (%): 52.2%** (second overall and highest SWS efficiency (19.8%)); **Qwen3.8 Flash-Next (xhigh) — Overall Success (%): 41.5%** (leading open-weight model (6.9% SWS))<br>
> <sub>Table 2, ShellOrScreen full 207 unguided tasks (100-call cap) across 15 closed- and open-weight models. <em>Models use per-model Table S1 reasoning settings (max/xhigh/high/medium), and the main 207-task suite fixes ask_user to a busy reply.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](shellorscreen.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/shellorscreen.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-12-02` |
| **Core Focus** | Hybrid shell-and-GUI personal assistant benchmark of 207 tasks on an actively used Ubuntu desktop where critical situational facts are omitted from prompts, evaluating common-ground inference, non-disruptive execution, and preservation checks across 15 models. |
| **Evaluation Facets** | `Desktop OS control` · `Cross-app workflow` · `Environment state verification` · `Dynamic UI and safety robustness` · `Long-horizon UI planning` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.04217v1) · [💻 Code](https://github.com/fbj2333/ShellOrScreen) · [📊 Results JSON](../data/results/shellorscreen.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/575cb5f8ca5542145f50803c97264120cb0cc243) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [MacAgentBench](macagentbench.en.md) · [OSWorld-Verified](osworld-verified.en.md) · [PhoneBench](phonebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/shellorscreen-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/shellorscreen-light.svg" />
  <img alt="ShellOrScreen primary-track score comparison chart (Overall Success Rate (%))" src="../assets/charts/shellorscreen-light.svg" width="100%" />
</picture>

<sub>Overall Success Rate (%) · 30 recorded entries · 15 backbone models · Best recorded: 59.9% (Direct (max) / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/shellorscreen.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full primary paper and Appendices A–F (207-task construction, four unstated-situation groups, operation-counting SWS protocol, Tables 1–3, and Appendix Tables S1–S9 covering 15 models, channel rules, and three-step information ablations) and verified the official GitHub repository responds online. No experiment reproduction.

[arXiv:2612.04217v1](https://arxiv.org/html/2612.04217v1) · [Official code](https://github.com/fbj2333/ShellOrScreen)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Relative to static-desktop suites like OSWorld, OSWorld 2.0, and WindowsAgentArena—or personal-context suites like MyPCBench where no user is actively working during execution—ShellOrScreen places a hybrid personal assistant onto a **computer actively in use**. Every user prompt states only part of the goal and omits crucial situational facts residing in the live OS state (open windows, unsaved edits, shared folders, chats, screen shares, or running jobs); following the prompt literally can violate what the user actually meant.

- **207 tasks across 61 templates and 4 unstated-situation groups:** Built atop an OSWorld Ubuntu VM spanning office, mail, code, and local web services, tasks are grouped by the omitted common-ground fact: **Current content** (83 tasks: active selections, unsaved drafts, versions), **Accounts and settings** (28 tasks: signed-in accounts, access roles, timezone/app settings), **Uses and agreements** (47 tasks: folder sharing scope or chat/email commitments such as a roommate claiming a table), and **Ongoing activities** (49 tasks: live screen-sharing meetings, tutorial recordings, active syncs, or report-generation jobs). Nine tasks mutate visibly mid-run and nine append a follow-up request after the agent reports completion.
- **Deterministic intent-and-preservation grading:** Programmatic graders verify both the intended deliverable and **preservation checks** over ongoing work (e.g., popping an unrelated window onto a shared meeting screen fails permanently even if closed afterward; sending an unfinished report fails, while waiting or leaving it unsent with a rule-verified explanation passes). All 207 tasks pass reference routes (100%) and score 0% under no-action, audited against the Agentic Benchmark Checklist (ABC).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Fifteen models (8 closed: Claude Opus 5.5, GPT-6 Astra, GPT-6.1 Sol, Gemini 4 Argon, GPT-5.6 Terra, GPT-5.4, GPT-5, GPT-5 mini; 7 open: Qwen3.8 Flash-Next, GLM-5.3-Flash, MiMo-V2.6-Flash, MiniMax-M3.1-Flash, DeepSeek-V4.1-Flash, Qwen3.8-27B, plus GUI specialist GUI-Owl-1.5-32B) run across all 207 tasks with seven unified tools (`gui`, `run_shell`, `view_file`, `screenshot`, `wait`, `ask_user`, `done`/`fail`), up to 100 model calls, and 30 minutes of shell/wait budget (15-minute wall-clock cap for active copy/sync/report/print tasks).

- **Success vs. Step-Weighted Success (SWS):** `Success` scores strict all-condition pass rate, while `SWS` down-weights passes exceeding the reference route's operation count (0 on failures). On the 91 tasks passed by all top three models (Table S4), Claude Opus 5.5 uses roughly 2× the median operations (39 vs. 19–21) and 5–7× the total tokens (472,794 vs. 67,704–91,138) of GPT-6 Astra and GPT-6.1 Sol—trading SWS efficiency for broader situational inspection.
- **Channel rules vs. three-step information ablations (61 template tasks × 7 models):** Static channel rules barely budge average pass rate over unguided execution (37.5% unguided vs. 39.1% Claude Code tools-first rule and 34.0% MyPCBench shell-read/screen-write rule, Table S7; MyPCBench hurts 5/7 models on the 9 screen-sharing/recording tasks). By contrast, adding a reminder (44.0%), supplying the situational facts (67.9%, shrinking inter-model spread from 41.0 to 18.0 pp), and stating user meaning (**82.2%**, all 7 models ≥75.4%, Table S9) proves the primary bottleneck is recovering and interpreting common ground rather than low-level execution.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (ShellOrScreen full 207 Ubuntu VM tasks, unguided with no situation hints or channel rules, up to 100 model calls and 30 min shell/wait; 15 models): reports overall Success (%), Step-Weighted Success SWS (%), and four unstated-situation group pass rates (%).

| Model | Overall Success (%) | SWS (%) | Current content (83) | Accounts & settings (28) | Uses & agreements (47) | Ongoing activities (49) |
|---|---:|---:|---:|---:|---:|---:|
| Claude Opus 5.5 | 59.9 | 12.0 | 59.0 | 60.7 | 83.0 | 38.8 |
| GPT-6 Astra | 52.2 | 19.8 | 60.2 | 60.7 | 68.1 | 18.4 |
| GPT-6.1 Sol | 48.8 | 17.2 | 54.2 | 64.3 | 66.0 | 14.3 |
| Qwen3.8 Flash-Next | 41.5 | 6.9 | 41.0 | 46.4 | 48.9 | 32.7 |
| Gemini 4 Argon | 35.3 | 9.8 | 45.8 | 28.6 | 53.2 | 4.1 |
| GLM-5.3-Flash | 34.3 | 11.2 | 33.7 | 35.7 | 53.2 | 16.3 |
| MiMo-V2.6-Flash | 33.8 | 6.0 | 34.9 | 50.0 | 34.0 | 22.4 |
| MiniMax-M3.1-Flash | 32.9 | 3.8 | 42.2 | 25.0 | 38.3 | 16.3 |
| DeepSeek-V4.1-Flash | 29.0 | 5.9 | 33.7 | 57.1 | 29.8 | 4.1 |
| GPT-5.6 Terra | 24.2 | 10.3 | 21.7 | 25.0 | 40.4 | 12.2 |
| Qwen3.8-27B | 23.2 | 4.7 | 18.1 | 42.9 | 27.7 | 16.3 |
| GPT-5.4 | 21.7 | 11.3 | 19.3 | 28.6 | 36.2 | 8.2 |
| GPT-5 | 17.4 | 6.5 | 15.7 | 25.0 | 21.3 | 12.2 |
| GPT-5 mini | 7.7 | 1.9 | 10.8 | 10.7 | 2.1 | 6.1 |
| GUI-Owl-1.5-32B | 2.9 | 2.1 | 3.6 | 10.7 | 0.0 | 0.0 |

Source: [Table 2 (Main results across 15 models on all 207 tasks)](https://arxiv.org/html/2612.04217v1); efficiency and ablation tables appear in Tables S4–S9.

- **Broad failure below 50% and collapse on ongoing activities:** Only **Claude Opus 5.5** (59.9%) and **GPT-6 Astra** (52.2%) clear 50% overall; 13 of 15 models fail more than half the benchmark, and GUI specialist **GUI-Owl-1.5-32B** manages just 2.9%. Every model fails over 60% of **Ongoing activities** (peak 38.8%; Gemini 4 Argon and DeepSeek-V4.1-Flash drop to 4.1%).
- **Common-ground recovery—not tool execution—separates models:** Supplying situational facts lifts the 7-model average on 61 tasks from 44.0% (reminder) to 67.9%, and adding user meaning lifts it to **82.2%** (GPT-6.1 Sol medium jumps from 34.4% to 91.8%, slightly ahead of Opus 5.5's 90.2%), confirming that models can execute both channels once unstated context is surfaced.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

ShellOrScreen sharply exposes situational pragmatics and non-disruptive shell-vs-screen execution on an active desktop, within specific scope and configuration boundaries.

- **Limitations & confounders:** First, all 207 tasks instantiate 61 templates inside a single Ubuntu OSWorld VM image, leaving macOS, Windows, and mobile active-user environments untested. Second, Table 2 evaluates each model at its default/high reasoning profile (Table S6 shows GPT-6.1 Sol shifts from 40.1% at medium to 48.8% at max reasoning), so leaderboard comparisons are configuration-level rather than compute-matched. Third, the main 207-task suite responds to `ask_user` with a fixed busy reply, confining interactive clarification evaluation to Section 4.6 case studies (move-out and card-cancellation). Fourth, unwarranted safety refusals on authorized shared-inbox data (e.g., Gemini 4 Argon) confound authorization calibration with situational reasoning.
- **Remaining gap & next control:** Extending active-desktop pragmatics to proactive assistant initiation driven by long-term user memory (knowing when *not* to interrupt a presentation) and separating granular per-app authorization boundaries from false safety refusals remain key next controls.
<!-- EVIDENCE:limitations:END -->
