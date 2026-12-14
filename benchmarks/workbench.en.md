# WorkBench: Outcome-Centric Workplace Sandbox & Side-Effect Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-05-01` · [Original source](https://arxiv.org/html/2405.00823)<br>
> **ReAct / GPT-4 — Accuracy (all 26 tools): 43%** (primary setting best (18% on 2+ actions)); **ReAct / GPT-4 — Accuracy (required tools): 49%** (required-tools reference); **ReAct / Claude-2 — Accuracy (all 26 tools): 26%** (second-best baseline)<br>
> <sub>Paper Tables 5 and 7, outcome-centric accuracy (%) across 690 workplace tasks for five ReAct agents under all-26-tools and required-tools settings. <em>GPT-3.5 and Llama-2-70B hit 0% under all 26 tools due to context-window limits; scores reflect 2024 text-ReAct prompting rather than native frontier function calling.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](workbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/workbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · ↗ Transition · `2024-05-01` |
| **Core Focus** | Evaluates workplace tool-using agents across 690 tasks spanning 5 sandbox databases (Email, Calendar, Analytics, CRM, Project Management) and 26 tools using deterministic outcome-centric database state matching and side-effect auditing. |
| **Evaluation Facets** | `Function and API calling` · `Enterprise workflows and CRM` · `Workplace automation` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2405.00823) · [💻 Code](https://github.com/olly-styles/WorkBench) · [📊 Results JSON](../data/results/workbench.json) · [📚 Citations: 80](https://www.semanticscholar.org/paper/4c6fd0ef6ff1acb313f208a98d80f454a8317234) |
| **Related Benchmarks** | [CRMArena](crmarena.en.md) · [AgentDojo](agentdojo.en.md) · [AppWorld](appworld.en.md) · [Context2Agent Bench](context2agent-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/workbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/workbench-light.svg" />
  <img alt="WorkBench primary-track score comparison chart (Outcome Accuracy (All Tools, %))" src="../assets/charts/workbench-light.svg" width="100%" />
</picture>

<sub>Outcome Accuracy (All Tools, %) · 10 recorded entries · 5 backbone models · Best recorded: 43% (ReAct / GPT-4) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/workbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, 5-database workplace sandbox design, outcome-centric evaluation definition, Tables 1–7, and Section 5 discussion/limitations; verified the official GitHub repository responds online. No experiment reproduction.

[arXiv:2405.00823](https://arxiv.org/html/2405.00823) · [Official code](https://github.com/olly-styles/WorkBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

WorkBench is a key transition benchmark bridging read-only API calling and stateful enterprise execution, introducing **outcome-centric database verification** and explicit **side-effect auditing** in a workplace sandbox.

- **Five-database, 26-tool sandbox:** The authors built a self-contained workplace sandbox spanning Email, Calendar, Web Analytics, CRM, and Project Management (26 CRUD and analytics tools) and instantiated **690** tasks from 69 templates (480 single-domain plus 210 cross-domain tasks), each paired with a unique expected end state across all five databases.
- **Outcome-centric grading & side-effect tracking:** Rather than matching fixed tool-call sequences, WorkBench compares all five final sandbox databases against ground truth, accepting any valid execution path or error recovery while explicitly tracking **unintended side effects** (unauthorized deletions, wrong emails, or corrupted records).
- **Evolutionary delta vs. prior benchmarks:** Relative to read-only retrieval benchmarks (ToolBench, GAIA) and call-matching API suites (API-Bank, early BFCL), WorkBench made state-mutation integrity and collateral-damage avoidance first-class metrics—principles later scaled up by AppWorld, τ-bench, and TheAgentCompany.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Five contemporary LLMs (GPT-4, GPT-3.5, Claude-2, Llama-2-70B, Mixtral-8x7B) are evaluated in a shared text-ReAct harness under two tool-exposure settings.

- **Tool-set ablation & action-depth splits:** The primary setting exposes all 26 tools simultaneously, whereas the required-tools control exposes only the tools needed for each task to isolate tool-selection and context-length bottlenecks. Table 7 further stratifies accuracy by required write actions (0-action, 1+ actions, 2+ actions), exposing how no-action abstention inflates aggregate accuracy.
- **Domain-level side effects:** Table 6 breaks down `GPT-4` (all tools) across all six buckets—Analytics (39% accuracy / 54% side effects), Calendar (65% / 22%), CRM (23% / 6%), Email (48% / 6%), Project Management (39% / 4%), and Multi-Domain (40% / 29%)—highlighting severe destructive error rates on analytics and multi-domain tasks.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 5 and 7: Outcome-centric accuracy (%) across 690 workplace tasks for five ReAct agents under required tools, all 26 tools, and action-count splits (0, 1+, and 2+ actions under all tools).

| System / Model | Required Tools (%) | All 26 Tools (%) | 0-Action (%) | 1+ Actions (%) | 2+ Actions (%) |
|---|---|---|---|---|---|
| GPT-4 | 49 | 43 | 75 | 36 | 18 |
| Claude-2 | 23 | 26 | 71 | 14 | 1 |
| Mixtral-8x7B | 20 | 16 | 77 | 2 | 1 |
| GPT-3.5 | 14 | 0 | 0 | 0 | 0 |
| Llama-2-70B | 3 | 0 | 0 | 0 | 0 |

Source: [Table 5 & Table 7](https://arxiv.org/html/2405.00823).

- **What the comparison supports:** Under all 26 tools, even the best agent (`GPT-4`) solves only **43%** of tasks (49% with oracle required tools), followed by `Claude-2` (26%) and `Mixtral-8x7B` (16%), while `GPT-3.5` and `Llama-2-70B` drop to 0% due to context-window overflow (recovering to 14% and 3% under required tools).
- **Zero-action inflation & multi-step collapse:** Table 7 reveals that overall accuracy is heavily buoyed by 0-action tasks (`Mixtral-8x7B` 77%, `GPT-4` 75%, `Claude-2` 71%). Once 2+ database-mutating actions are required, `GPT-4` plunges to **18%** and both `Claude-2` and `Mixtral-8x7B` collapse to **1%** (note also a minor 26% vs. 24% Claude-2 all-task reporting discrepancy between Tables 5 and 7).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

WorkBench established outcome-centric state diffing and side-effect reporting, but its compact synthetic sandbox and 2024 ReAct-only baselines do not capture real enterprise scale or modern frontier tool-calling ceilings.

- **Limitations & confounders:** First, **simplified synthetic databases**—Section 5 notes that real inboxes hold tens of thousands of noisy, error-prone threads, so small clean CSV tables likely overestimate reliability. Second, **template regularity & 0-action weighting**—690 instances derive from 69 templates and include many 0-action tasks that mask multi-action fragility. Third, **frozen 2024 ReAct snapshot**—no official live leaderboard tracks modern native function-calling or reasoning models, and tasks remain single-turn without human interaction or access control.
- **Remaining gap & next control:** Realistic workplace evaluation must scale from clean CSV sandboxes to full-stack enterprise services with multi-turn colleague coordination, ambiguity, and richer programming control flow (addressed by AppWorld, CRMArena, and TheAgentCompany).
<!-- EVIDENCE:limitations:END -->
