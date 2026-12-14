# OS-Marathon: Vast-Horizon Repetitive Desktop Workflow CUA Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-01-28` · [Original source](https://arxiv.org/html/2601.20650v1)<br>
> **AgentS2.5 + GPT-5 w/ FCWD — Expense Web SWA @ 200 steps: 37.50%** (best with human FCWD demo (0.00% SR; human 95.00% SWA)); **AgentS2.5 + GPT-5 — Expense Web SWA @ 200 steps: 5.00%** (best zero-demo baseline (12.50% Sheet SWA))<br>
> <sub>Tables 2 & 3, 24-task L1–L2 subset (16 Expense, 8 Transcript) at up to 200 steps across 3 zero-demo baselines, FCWD-guided agent, and human operator. <em>Experiments cover only a 24-task L1–L2 subset of the 242 tasks (reserving L3–L4), and the top agent uses few-shot human condensed demonstrations (FCWD) rather than zero-shot execution.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](os-marathon.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/os-marathon.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-01-28` |
| **Core Focus** | Evaluates computer-use agents on 242 long-horizon, repetitive Ubuntu desktop workflows across 7 environments and 7 difficulty levels (expense reporting and transcript entry), using Sub-Workflow Accuracy (SWA) and strict Success Rate (SR) to expose iterative drift. |
| **Evaluation Facets** | `Desktop OS control` · `Web action execution` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Documents and corpora` · `Web and live search` · `Multimodal and GUI` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2601.20650v1) · [🌐 Project](https://os-marathon.github.io/) · [📊 Results JSON](../data/results/os-marathon.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/ad1267fd3d2b4c63bc42f15ba48ceb7df2422581) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [OS-Omni](os-omni.en.md) · [HealthOpsBench](healthopsbench.en.md) · [MyPCBench](mypcbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/os-marathon-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/os-marathon-light.svg" />
  <img alt="OS-Marathon primary-track score comparison chart (Sub-Workflow Accuracy SWA@200 (%))" src="../assets/charts/os-marathon-light.svg" width="100%" />
</picture>

<sub>Sub-Workflow Accuracy SWA@200 (%) · 12 recorded entries · 3 backbone models · Best recorded: 37.5% (AgentS2.5 w/ FCWD / GPT-5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/os-marathon.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper repetitive-POMDP formulation, 242-task statistics, FCWD condensed demonstration method, experimental setup, Tables 1–6, and Limitations; verified the official project page responds online. No experiment reproduction.

[arXiv:2601.20650v1](https://arxiv.org/html/2601.20650v1) · [Official project page](https://os-marathon.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with short desktop suites like OSWorld, OS-Marathon targets an orthogonal axis of long-horizon computer use: structured, repetitive batch workflows where an invariant sub-workflow logic must execute cleanly across 5 to ~30 heterogeneous documents without losing state or terminating early.

- **Repetitive-POMDP framing & 242-task scale:** Formally modeling a task over dataset `D = {d_1, …, d_N}` as `N` sequential sub-workflows `m_i` on OSWorld Ubuntu VMs, OS-Marathon spans 242 scalable tasks across 7 environments and 7 difficulty tiers in two domains: **Expense Report** (L1–L4, 160 tasks across 2 synthetic corporate/university web portals and 3 spreadsheet templates scaling from 5 receipts to ~30 multi-page PDFs) and **Transcript** (L1–L3, 82 tasks across 2 web portals scaling from 1-column single-page to multi-column multi-page documents).
- **Sub-workflow diagnostics & failure modes:** Pairing sparse terminal Success Rate (SR) with Sub-Workflow Accuracy (SWA), field-level accuracy (date, category, payment method, currency, amount), spreadsheet style preservation, and attempted/finished ratios isolates three failure modes: logical incoherence, ungrounded hallucinated filling, and premature termination after only a few iterations.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Because frontier agents already fail at the simplest tiers, the paper evaluates a stratified 24-task L1–L2 subset (8 Expense Web, 8 Expense Spreadsheet, 4 Transcript L1, 4 Transcript L2; 1 run per task), reserving L3–L4 as stretch benchmarks.

- **Step checkpoints & baselines:** Calibrated to human operators (~150 steps for Expense L1–L2), Expense and Transcript L2 are logged at 50/100/150/200 steps (Transcript L1 at 50/100 steps). Systems include two 7B open GUI models (`OpenCUA-7B`, `UI-TARS-1.5-7B`), `AgentS2.5 + GPT-5`, and `AgentS2.5 + GPT-5 w/ FCWD` (Few-Shot Condensed Workflow Demonstration distilling human examples into environment comprehension, global planning, data extraction, and execution milestones).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 2 & 3 (24-task L1–L2 subset, 1 run/task): reports Sub-Workflow Accuracy (SWA) at 200 steps on Expense Web and Spreadsheet (all agents score 0.00% SR), plus Transcript L1 (100 steps) and L2 (200 steps) SWA.

| Agent Configuration | Expense Web SWA@200 (%) | Expense Sheet SWA@200 (%) | Transcript L1 SWA@100 (%) | Transcript L2 SWA@200 (%) |
|---|---|---|---|---|
| Human | 95.00 | 97.50 | 100.00 | 86.10 |
| AgentS2.5 + GPT-5 w/ FCWD | 37.50 | 25.00 | 91.74 | 42.05 |
| AgentS2.5 + GPT-5 | 5.00 | 12.50 | 27.08 | 23.53 |
| UI-TARS-1.5-7B | 0.00 | 0.00 | 0.00 | 0.00 |
| OpenCUA-7B | 0.00 | 0.00 | 0.00 | 0.00 |

Source: [Table 2, Table 3, and Tables 4–6](https://arxiv.org/html/2601.20650v1).

- **What the comparison supports:** On L1–L2 Expense Report tasks (even with only 5 receipts), every evaluated agent achieves **0.00%** full-horizon SR at 200 steps (versus 75.00% for humans). Both 7B specialized GUI models score 0.00% SWA across all 24 tasks, while zero-demo `AgentS2.5 + GPT-5` reaches just 5.00% Expense Web SWA (12.50% Spreadsheet). Adding condensed human demonstrations (FCWD) raises Expense Web SWA to 37.50% and Transcript L1 SWA from 27.08% to 91.74% (50% SR), yet full-horizon completion remains 0.00% on Expense and Transcript L2.
- **Process breakdown:** Tables 4–5 show zero-demo `AgentS2.5 + GPT-5` attempts 62.50% of Expense Web sub-workflows yet gets only 5.00% fully accurate (5.00% date accuracy, 20.00% amount) and 0.00% spreadsheet meta-information accuracy, confirming systematic field drift and dropped finalization across repetitive loops.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

OS-Marathon isolates repetitive long-horizon fragility effectively, though its initial empirical coverage remains small and heavily demonstration-conditioned.

- **Limitations & confounders:** First, empirical results cover only 24 of 242 tasks (L1–L2, single run), leaving L3–L4 (15–30 documents) unmeasured. Second, baseline coverage is narrow (two 7B open models and one GPT-5 scaffold), omitting newer Claude and Gemini CUA families. Third, top performance relies on human-crafted FCWD prompts that act only as soft guidance without hard loop-tracking enforcement, and full public code/task packaging beyond the project site remains limited.
- **Remaining gap & next control:** Future evaluations should benchmark multi-family frontier CUAs across all 242 tasks (including L3–L4), strictly separate zero-demo from human-demonstration tracks, and test explicit external ledger/state-machine architectures designed to prevent loop truncation.
<!-- EVIDENCE:limitations:END -->
