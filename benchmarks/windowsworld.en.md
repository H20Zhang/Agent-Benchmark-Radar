# WindowsWorld: Process-Centric Cross-Application Windows GUI Agent Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-04-30` · [Original source](https://arxiv.org/html/2604.27776v1)<br>
> **Gemini-3-flash-preview (Hybrid) — Final completion S_final: 20.44%** (overall best (50.32% S_int)); **Agent-S3 / Gemini-3-flash-preview — Final completion S_final: 17.13%** (best agent scaffold (42.42% S_int))<br>
> <sub>Table 2, WindowsWorld full 181-task suite (L1–L4) across 5 base models × 3 observation modalities plus 3 specialized agent stacks. <em>Observation modalities and external UI-TARS-1.5-7B grounding strongly affect rankings, and tight 15–40 step caps plus PyAutoGUI wrapping penalize models whose native GUI action schemas differ.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](windowsworld.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/windowsworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-04-30` |
| **Core Focus** | Process-centric Windows desktop benchmark of 181 occupation-grounded tasks across 17 productivity apps (77.9% multi-application, L1–L4 including infeasible tasks) using intermediate checkpoint scoring (4.97/task) to expose cross-app failure cascades. |
| **Evaluation Facets** | `Desktop OS control` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Documents and corpora` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2604.27776v1) · [💻 Code](https://github.com/HITsz-TMG/WindowsWorld) · [📊 Results JSON](../data/results/windowsworld.json) · [📚 Citations: 10](https://www.semanticscholar.org/paper/1b4ceeae1abfbb14c2f68321389980fca7667e91) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [AgenticVBench Pro](agenticvbench-pro.en.md) · [MacAgentBench](macagentbench.en.md) · [MyPCBench](mypcbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/windowsworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/windowsworld-light.svg" />
  <img alt="WindowsWorld primary-track score comparison chart (Final Completion S_final (%))" src="../assets/charts/windowsworld-light.svg" width="100%" />
</picture>

<sub>Final Completion S_final (%) · 13 recorded entries · 5 backbone models · Best recorded: 20.44% (Hybrid (Shot+A11y) / Gemini 3 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/windowsworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper task-level taxonomy, 16-occupation persona pipeline, experimental setup, Tables 1–8 (including human judge validation in Table 7), and Limitations; verified the official GitHub repo responds online. No experiment reproduction.

[arXiv:2604.27776v1](https://arxiv.org/html/2604.27776v1) · [Official code](https://github.com/HITsz-TMG/WindowsWorld)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Relative to WindowsAgentArena (0% multi-app) and OSWorld's small Windows split (49 tasks, 27.4% multi-app), WindowsWorld upgrades Windows desktop agent evaluation from isolated single-application tasks and binary end-state grading to occupation-grounded cross-application workflows with process-level checkpoint scoring.

- **Four-tier complexity & 16 professional personas:** Steered by 16 occupational personas spanning administrative, business, creative, technical, and general roles, a multi-agent generator produces tasks and interdependent workspace files refined by four human researchers into 181 verified tasks across 17 Windows productivity apps (77.9% multi-application). Tasks span L1 (single-app atomic), L2 (multi-app linear), L3 (dynamic conditional reasoning across apps), and L4 (intentionally infeasible tasks such as broken URLs or missing files).
- **Flexible intermediate process checkpoints:** Because binary end-state metrics collapse near zero on hard cross-app tasks, WindowsWorld attaches an average of 4.97 functional intermediate checkpoints per L1–L3 task, permitting alternative valid paths while reporting both intermediate progress (`S_int`) and terminal completion (`S_final`). Against human labels on 100 stratified tasks (518 checkpoints), the VLM checkpoint judge achieves Cohen's `κ = 0.8668` (`S_int` Pearson `r = 0.9108`) and `κ = 0.8271` on final verdicts.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All tasks run in controlled Windows VMs using strictly GUI interactions without privileged APIs, under level-specific step budgets: 15 (L1), 25 (L2), 40 (L3), and 20 (L4).

- **Modality & scaffold controls:** Five general multimodal models (Gemini-3-flash-preview, Gemini-3-pro-preview, GPT-5.2, Claude-Sonnet 4.5, Qwen3-vl-plus) share a 16-action PyAutoGUI space across three observation inputs: raw Screenshot, Screenshot + Accessibility Tree (Hybrid), and Set-of-Marks (SoM). Two specialized agent frameworks—Agent-S3 and UiPath Screen Agent (the latter using OSWorld's `Computer_13` space)—are tested on Screenshot input paired with `UI-TARS-1.5-7B` for visual grounding.
- **Diagnostics & language ablation:** Table 3(b) compares English vs Chinese instructions (20.00% vs 17.13% `S_final`), and Table 4 maps checkpoint-wise first-failure distributions on feasible L2–L3 multi-app tasks, showing over half of failures occur by checkpoints `c_1`–`c_2`.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (181 tasks, fixed step caps L1=15 / L2=25 / L3=40 / L4=20): base models use unified PyAutoGUI actions under Hybrid (Screenshot+A11y) and Screenshot-only; Agent-S3 and UiPath pair with UI-TARS-1.5-7B grounding.

| Model / Configuration | Intermediate S_int (%) | Final S_final (%) | L1 Final (%) | L3 Final (%) | L4 Infeasible (%) |
|---|---|---|---|---|---|
| Gemini-3-flash-preview (Hybrid) | 50.32 | 20.44 | 35.90 | 14.00 | 16.67 |
| Gemini-3-pro-preview (Hybrid) | 38.80 | 14.77 | 41.94 | 6.52 | 0.00 |
| Qwen3-vl-plus (Hybrid) | 19.37 | 4.97 | 7.69 | 10.00 | 0.00 |
| GPT-5.2 (Hybrid) | 6.62 | 1.12 | 2.56 | 0.00 | 8.33 |
| Claude-Sonnet 4.5 (Hybrid) | 5.84 | 0.55 | 0.00 | 0.00 | 8.33 |
| Gemini-3-flash-preview (Screenshot) | 43.58 | 17.13 | 38.46 | 8.00 | 0.00 |
| Agent-S3 / Gemini-3-flash-preview | 42.42 | 17.13 | 30.77 | 10.00 | 8.33 |
| Agent-S3 / Qwen3-vl-plus | 33.47 | 7.18 | 17.95 | 2.00 | 16.67 |
| UiPath / Gemini-3-flash-preview | 14.96 | 4.64 | 3.03 | 0.00 | 50.00 |

Source: [Table 2, Table 4, and Table 7](https://arxiv.org/html/2604.27776v1).

- **What the comparison supports:** Every evaluated system remains below 21% terminal completion on cross-application Windows workflows. The best configuration, `Gemini-3-flash-preview (Hybrid)`, reaches 50.32% on intermediate checkpoints (`S_int`) yet drops 30 points to 20.44% final completion (`S_final`), falling from 35.90% on L1 to 14.00% on L3. Pairing `Qwen3-vl-plus` with `Agent-S3 + UI-TARS-1.5-7B` nearly doubles its `S_int` (17.22% → 33.47%) and raises `S_final` from 0.55% to 7.18%.
- **Modality schism & L4 confounders:** Structured accessibility trees (Hybrid) consistently outperform heuristic SoM overlays. Near-zero scores for GPT-5.2 and Claude-Sonnet 4.5 (0.00–1.78% `S_final`) reflect severe grounding mismatch under the uniform PyAutoGUI prompt wrapper rather than absolute model ceilings, while UiPath's 50.00% L4 score stems from conservatively flagging tasks incomplete rather than calibrated infeasibility detection.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

WindowsWorld sharply diagnoses cross-app Windows failure cascades, but its current numbers reflect harness-specific wrapping and tight step constraints.

- **Limitations & confounders:** First, near-zero `S_final` scores for GPT-5.2 and Claude-Sonnet 4.5 under the shared PyAutoGUI harness indicate strong prompt/action-schema mismatch confounded with tight 15–40 step caps. Second, checkpoint scoring relies on full-trajectory VLM judging (`κ=0.8668`) over manually audited specs, limiting online RL scalability. Third, the environment focuses on a single-language Windows UI and excludes CLI or MCP hybrid tooling.
- **Remaining gap & next control:** Future evaluations should test providers' native computer-use action interfaces under matched longer step caps to decouple grounding wrapper effects from cross-app reasoning, introduce deterministic OS/file hooks for intermediate checkpoints, and add multi-lingual Windows locales and MCP/CLI hybrid tracks.
<!-- EVIDENCE:limitations:END -->
