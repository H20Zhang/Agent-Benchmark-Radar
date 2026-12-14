# AgenticVBench Pro

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial paper: 2026-12-09 (live board as of 2026-12-07)` · [Original source](https://agenticvbench.com)<br>
> **GPT-6.3 Astra · Codex (GUI+CLI) — Creator & Brand Mean Score (0–1): 0.5037** (live-board leader (Short Films 0.3441, $19.01/run)); **Claude Fable 5.2 · Claude Code (GUI+CLI) — Creator & Brand Mean Score (0–1): 0.3903** (best of 12 paper agents (Short Films 0.2703, $80.33/run)); **GPT-6.2 Astra · Codex (GUI+CLI) — Short Films Mean Score (0–1): 0.2787** (best of 12 paper agents on Short Films (Creator & Brand 0.3712))<br>
> <sub>Official live leaderboard at agenticvbench.com (20 Creator & Brand desktop-app tasks, GUI+CLI, released edit = 1.0, zero VLM judge) across 13 frontier agents (12 paper agents + GPT-6.3 Astra). <em>Evaluates models coupled with distinct native coding harnesses; film and app-independent judgment items use evaluated agent Gemini 4 Hydrogen as VLM judge (zero VLM judge on Creator & Brand).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](agenticvbench-pro.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/agenticvbench-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-12-09` |
| **Core Focus** | Professional desktop post-production benchmark of 53 real client editing jobs across CapCut, DaVinci Resolve, Premiere Pro, and Kdenlive (GUI+CLI) plus 12 app-independent tasks, graded against released edits with 0.97 Spearman agreement against blind professional editors. |
| **Evaluation Facets** | `Desktop OS control` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.14340v1) · [🏆 Leaderboard](https://agenticvbench.com) · [📊 Results JSON](../data/results/agenticvbench-pro.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/33d691a72908ae4e8c5ccd2b24775d358f79a114) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [ShellOrScreen](shellorscreen.en.md) · [MacAgentBench](macagentbench.en.md) · [WindowsWorld](windowsworld.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agenticvbench-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agenticvbench-pro-light.svg" />
  <img alt="AgenticVBench Pro primary-track score comparison chart (Mean Edit Score (0–1))" src="../assets/charts/agenticvbench-pro-light.svg" width="100%" />
</picture>

<sub>Mean Edit Score (0–1) · 35 recorded entries · 12 backbone models · Best recorded: 0.5037 (Codex (GUI+CLI) / GPT-6.3 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/agenticvbench-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 sections and Appendices A–D of the primary paper (covering the 53 real post-production tasks in Tables 1 and 4, 12 frontier coding agents in Table 2, coding vs. video agent comparison in Table 3, GUI-only vs. GUI+CLI ablation in Table 5, the 7-editor blind human study, and limitations) and verified the live leaderboard data at agenticvbench.com (as of 2026-12-07, covering 13 agents across all categories and costs). No independent experiment reproduction.

[arXiv:2612.14340v1](https://arxiv.org/html/2612.14340v1) · [Official leaderboard (2026-12-07)](https://agenticvbench.com)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

AgenticVBench Pro measures **end-to-end commercial video post-production inside professional desktop editing software**, testing whether computer-use agents can execute complex timeline edits, sound mixes, graphics, and color grades on real client footage under production deadlines.

- **Measurement object & real-production construction:** The suite comprises 53 complete post-production tasks across four professional desktop editors—`CapCut`, `DaVinci Resolve`, `Premiere Pro`, and open-source `Kdenlive`—plus 12 app-independent tasks (Table 1). Tasks fall into three categories: (1) **Creator & Brand Videos (20 tasks)** drawn from 15 real paid client deliveries (influencer, brand advertising, documentary), 5 tasks per app with 65–130 minute deadlines; (2) **Short Films (21 tasks)** comprising 15 live-action `DaVinci Resolve` jobs co-designed with the original directing, camera, and post crews (130–310 minutes) plus 6 `Kdenlive` tasks on AI-generated film footage requiring take selection and artifact removal (130 minutes); and (3) **App-Independent Tasks (12 tasks)** built specifically to compare CLI-only coding harnesses (`ffmpeg`, `melt`, `HyperFrames`, Python) against built-in commercial video agents (`Luma Agents`, `Runway Agent`, `Descript Underlord`). Each app task supplies the client's brief, an open starter project, and media bins across four pipeline stages (cut, finish, first pass, end-to-end), requiring both a rendered video and a saved project file before the deadline.
- **Compared to prior benchmarks:** Relative to general desktop benchmarks like [OSWorld](osworld.en.md), [OSWorld 2.0](osworld-2.en.md), and [WindowsWorld](windowsworld.en.md), or CLI-only / single-step video benchmarks, AgenticVBench Pro moves evaluation into hour-scale creative GUI workflows with **reference-anchored graders**: the released client edit anchors 1.0, the untouched starter project scores <= 0.05, deterministic checks verify explicit specifications (loudness, locked cuts, exact captions), and judgment items award graded partial credit calibrated against flawed-edit ladders. In a blind study across 47 tasks (51 pages), seven professional editors ranked 15 agent setups at **Spearman ρ = 0.97** against the automated graders (90% pairwise agreement on film tasks).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

AgenticVBench Pro explicitly evaluates **models coupled with their native harnesses**, enforcing strict API-proxy version locking, hard deadline/delivery penalties, and controlled GUI-only vs. GUI+CLI ablations to separate software manipulation from editorial craft.

- **Evaluation protocol & controls:** The paper selects the 12 image-capable, version-lockable models from the top 15 of the 1 Dec 2026 Artificial Analysis Coding Agent Index (extended to 13 on the live `agenticvbench.com` board with `GPT-6.3 Astra` as of 2026-12-07), running each at highest reasoning effort in its developer-shipped harness (`Muse Wonder` in `Claude Code`) over 3 runs per task, alongside manual web runs of `Luma Agents`, `Runway Agent`, and `Descript Underlord` on the 12 app-independent tasks. Missing renders at deadline or stated-rule violations score 0. Crucially, the 20 Creator & Brand app tasks use **zero VLM judge**; only judgment-heavy items on film and CLI tasks employ a `Gemini 4 Hydrogen` VLM judge selected for matching human editors slightly better than inter-editor agreement (0.77 vs. 0.71).
- **Action-space ablation & cost frontier:** Table 5 shows adding a CLI alongside the desktop GUI (enabling loudness checks, frame extraction, and transcript scripts) lifts two of three ablated agents by ~0.10. However, trace inspection (Table 3) reveals that **no evaluated harness actually plays back video or audio**, forcing agents to audit edits indirectly through static frames and meters.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Live official leaderboard at agenticvbench.com (data as of 2026-12-07, spanning the 12 paper coding agents plus newly added GPT-6.3 Astra, 3-run means per task): each model runs at its highest reasoning setting in its native coding harness (Muse Wonder in Claude Code) with GUI + CLI; released client edit = 1.0, reporting Creator & Brand (20 tasks, deterministic reference-anchored checks with zero VLM judge), Short Films (21 tasks), App-Independent (12 tasks), on-time app delivery rate (%), and mean cost per app run (USD).

| Model | Creator & Brand (20) | Short Films (21) | App-Independent (12) | Delivered On Time (%) | Mean Cost (USD) |
|---|---|---|---|---|---|
| GPT-6.3 Astra | 0.5037 | 0.3441 | 0.4065 | 100.0 | 19.01 |
| Fable 5.2 | 0.3903 | 0.2703 | 0.4000 | 97.6 | 80.33 |
| GPT-6.2 Astra | 0.3712 | 0.2787 | 0.3852 | 92.7 | 11.22 |
| Sonnet 5.5 | 0.3145 | 0.1983 | 0.3931 | 97.6 | 24.21 |
| Opus 5.5 | 0.3100 | 0.2161 | 0.3634 | 100.0 | 24.47 |
| Gemini 4 Neon | 0.2146 | 0.1324 | 0.4092 | 51.2 | 20.89 |
| GPT-6.2 Sol | 0.1869 | 0.1491 | 0.1864 | 95.1 | 2.53 |
| Muse Wonder | 0.1727 | 0.1293 | 0.2022 | 87.8 | 25.94 |
| Gemini 4 Hydrogen | 0.1429 | 0.1174 | 0.3020 | 39.0 | 10.79 |
| Muse Ember 1.0 | 0.0566 | 0.0973 | 0.1574 | 61.0 | 0.44 |
| Kimi K3.1 Pro | 0.0537 | 0.1276 | 0.1929 | 78.1 | 10.33 |
| Grok 4.7 | 0.0236 | 0.0000 | 0.1142 | 12.2 | 42.42 |
| Mistral Large 4 | 0.0010 | 0.0000 | 0.0187 | 4.9 | 0.42 |

Performance bifurcates sharply across agents and skills. Among the 12 paper agents, only the top four (`Fable 5.2`, `GPT-6.2 Astra`, `Sonnet 5.5`, `Opus 5.5`) deliver valid renders on 93%–100% of app runs, with `Fable 5.2` topping Creator & Brand at **0.3903** and `GPT-6.2 Astra` leading Short Films at **0.2787**; on the live board, `GPT-6.3 Astra` pushes Creator & Brand to **0.5037** and Short Films to **0.3441** at less than one-quarter of `Fable 5.2`'s cost ($19.01 vs. $80.33/run). Across the 12 paper agents, 42% of all app runs score below 0.01, mostly due to failed export pipelines or expired deadlines. Skill breakdowns show leading agents excel on meter-verifiable specs such as audio levels (0.85) and leaving locked material intact (0.77), yet collapse to **0.34** on cut placement (0.79 when told exact cuts vs. 0.33 when choosing cuts). On the 12 app-independent tasks, general coding harnesses (`Gemini 4 Neon` 0.4092, `GPT-6.3 Astra` 0.4065, `Fable 5.2` 0.4000) outperform dedicated commercial video agents (`Luma Agents` 0.31, `Runway Agent` 0.24, `Descript Underlord` 0.08).

[Official leaderboard (2026-12-07)](https://agenticvbench.com) · [arXiv:2612.14340v1](https://arxiv.org/html/2612.14340v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

AgenticVBench Pro establishes the highest-realism benchmark to date for creative desktop GUI agents, yet coupled harnesses, single-editor reference anchoring, and licensed media restrictions bound generalization.

- **Limitations & confounders:** First, models run inside their distinct native coding harnesses (except `Muse Wonder` in `Claude Code`), so scores reflect model-plus-harness systems rather than isolated backbones. Second, `Gemini 4 Hydrogen` serves as both an evaluated agent and the VLM judge for judgment-heavy short-film and CLI items (although Creator & Brand app tasks use zero VLM judge and blind human editor rankings agree at ρ = 0.97). Third, each task is anchored to a single professional editor's released cut rather than a multi-editor consensus panel, which cannot fully capture directorial intent and multiple valid artistic interpretations. Fourth, commercial client footage is licensed strictly for internal benchmarking, preventing public redistribution of raw tasks and grading containers.
- **Remaining gap & next control:** None of the tested harnesses support live audio-visual playback during editing, nor does the suite cover multi-turn client revision rounds or multi-editor project handoffs. Next controls should decouple the VLM judge from evaluated agents, test multimodal-native harnesses capable of watching and hearing intermediate renders, and release a royalty-free open-licensed subset for community replication.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.14340v1](https://arxiv.org/html/2612.14340v1) · [Website & Leaderboard](https://agenticvbench.com)
