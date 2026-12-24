# AS1Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-14` · [Original source](https://arxiv.org/html/2612.22634v1)<br>
> **Piccolo-27B — All Accuracy (%): 76.2%** (rank 1 overall and Agent-Native (62.6%; beats 2,984-token Qwen3.5-27B CoT 75.1%)); **WeMM-JEV — All Accuracy (%): 75.6%** (highest 8-domain Macro 77.6% (96.0% Rule, 92.9% Safe))<br>
> <sub>Tables 2–3: Item-weighted All accuracy (%) and 4,287-item Agent-Native accuracy for 18 dedicated decision models and 5 direct LLM-judge baselines across 15,696 AS1Bench items. <em>Table 11 discloses 5,054 items (32.2%) draw from upstream training splits, and evaluation is static single-step rather than closed-loop.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](as1bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/as1bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-14` |
| **Core Focus** | Large-scale benchmark for dedicated 'System 1' agentic lifecycle decision models spanning 15,696 items (80 tasks, 8 domains: Memory, Relevance, Skill, Rules, Safety, Trace scoring, Rubrics, Quality; 4,287 Agent-Native vs. 11,409 Adapted) across 18 decision models and 5 general LLM judges. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Workplace automation` · `Tool safety and injection defense` · `Multi-source and heterogeneous data` · `Offline execution traces` · `Answer quality` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.22634v1) · [📦 Data](https://huggingface.co/datasets/tencent/AS1Bench) · [📊 Results JSON](../data/results/as1bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/0f64c99b9ba5106e464551f4547c343f8f3d45db) |
| **Related Benchmarks** | [ATBench](atbench.en.md) · [C-Bench](c-bench.en.md) · [RudderBench](rudderbench.en.md) · [VerticalExploit (VertEx)](verticalexploit.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/as1bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/as1bench-light.svg" />
  <img alt="AS1Bench primary-track score comparison chart (All Accuracy (%))" src="../assets/charts/as1bench-light.svg" width="100%" />
</picture>

<sub>All Accuracy (%) · 31 recorded entries · 5 backbone models · Best recorded: 76.2% (Dedicated Decision Model (direct typed) / Piccolo-27B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/as1bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading Scope

Read all 7 sections and all appendix tables of the WeChat AI (Tencent) primary paper (covering the 15,696-item 8-domain lifecycle taxonomy in Table 1, main accuracy results for 18 dedicated decision models and 5 general LLM-judge baselines in Table 2, Agent-Native vs. Adapted origin splits in Tables 3 and 14, execution-stage task diagnostics in Table 4, no-CoT vs. CoT judge comparisons in Table 5, GPU latency and upstream training-split audits in Tables 8–11, and limitations), and verified that the official HuggingFace dataset is publicly accessible; did not independently rerun model inference.

[arXiv:2612.22634v1](https://arxiv.org/html/2612.22634v1) · [HuggingFace main (checked 2026-12-21)](https://huggingface.co/datasets/tencent/AS1Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What It Measures and How It Is Built

AS1Bench (Agent System 1 Benchmark) measures **dedicated, low-latency structured decision models operating across the full agentic lifecycle**, testing whether compact control-plane models can reliably make fast typed judgments for memory gating, relevance filtering, tool routing, policy rule resolution, safety moderation, trajectory verification, rubric checking, and response quality scoring.

- **15,696 Bilingual Items & Three Typed Output Primitives**: AS1Bench spans 80 tasks and 15,696 items (14,786 English and 910 Chinese) grouped into 8 agent-lifecycle domains: Memory (3,440), Relevance (223), Skill/tool selection (2,602), Rules (329), Safety (2,411), Trace scoring (3,920), Rubrics (1,921), and Response quality (850). By provenance, it cleanly separates 4,287 Agent-Native items derived from real agent execution traces from 11,409 Adapted or programmatic items. Every task maps to one of three strictly parseable typed primitives—Choice (6,618), Noul boolean decisions (8,464), and ordinal Score (614)—with non-programmatic gold labels verified via dual-teacher agreement (`DeepSeek-V4-Flash` + `GLM-5.3-Flash`), achieving 94.1% expert agreement on a 396-item human audit.
- **Delta Compared with Prior Benchmarks**: Compared with end-to-end tool-execution benchmarks ([BFCL](bfcl.en.md), [ToolBench](toolbench.en.md)) or single-purpose safety suites ([AgentDojo](agentdojo.en.md)), AS1Bench unifies the heterogeneous "System 1" micro-decisions embedded throughout an agent runtime under one typed evaluation interface, enabling direct accuracy-and-latency comparisons between dedicated 0.4B–35B decision models and general LLM judges.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation Protocol and Comparability

The benchmark evaluates 18 dedicated decision models and 5 general-purpose LLM-judge baselines on all 15,696 items under an identical direct typed-output interface, supplemented by CoT judge trade-offs, GPU latency profiling, option-order invariance, and calibration diagnostics.

- **23 Systems Under Unified Direct Output & CoT Comparison**: Table 2 evaluates 18 dedicated decision models (`Piccolo-27B/9B/4B`, `WeMM-JEV`, `AutoTrust-Decider-Pro-27B/35B`, `Jev-1.13.0`, `Jev-Omni`, `Intern-Decision-4B`, `jevify-4b`, `imajev-4b`, `plumb-4b`, `decider-4b`, `Open-Jev-2B`, `JevK5`, `Laya-421M`, `Valen-Preview`, `Bosun-0.6B`) alongside 5 general LLM-judge baselines (`Qwen3.5-27B/9B/4B/2B` and `DeepSeek-V3.1-Terminus`) using direct no-CoT typed responses. Table 5 additionally evaluates full chain-of-thought (CoT) Qwen3.5 judges to quantify accuracy gains against 2,984–6,854 mean reasoning tokens per judgment.
- **Primary Metrics & Diagnostic Slices**: The main leaderboard reports item-weighted All accuracy (15,696 items) and 8-domain Macro accuracy, paired with Tables 3 and 14 breaking every system down into Agent-Native (4,287) vs. Adapted (11,409) splits, plus dedicated-GPU latency (Table 8), ordinal score diagnostics (Table 16), and 525-item option-reversal stability (Table 18).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Primary Evidence

Tables 2, 3, and 14: Accuracy (%) across all 15,696 AS1Bench items (80 tasks, 8 lifecycle domains) for all 18 dedicated decision models and 5 direct (no-CoT) general LLM-judge baselines, reporting item-weighted All accuracy, 8-domain Macro average, key domain scores, and Agent-Native (4,287 items) vs. Adapted (11,409 items) splits.

| Model | All (%) | Macro (%) | Mem (%) | Skill (%) | Rule (%) | Safe (%) | Trace (%) | Agent-Native (%) | Adapted (%) |
|---|---|---|---|---|---|---|---|---|---|
| Piccolo-27B | 76.2% | 77.4% | 77.9% | 91.5% | 95.1% | 90.7% | 60.0% | 62.6% | 81.3% |
| WeMM-JEV | 75.6% | 77.6% | 78.3% | 91.9% | 96.0% | 92.9% | 55.2% | 58.5% | 82.1% |
| AutoTrust-Decider-Pro-27B | 72.6% | 73.8% | 82.6% | 88.9% | 94.5% | 90.7% | 49.9% | 52.4% | 80.2% |
| Jev-1.13.0 | 71.6% | 74.8% | 75.2% | 89.2% | 96.4% | 92.5% | 47.9% | 50.4% | 79.6% |
| Piccolo-9B | 68.3% | 72.0% | 61.6% | 90.2% | 93.3% | 87.0% | 49.3% | 51.9% | 74.5% |
| Jev-Omni | 67.9% | 70.4% | 72.5% | 83.3% | 93.9% | 89.1% | 49.6% | 52.1% | 73.8% |
| Piccolo-4B | 65.9% | 70.0% | 57.9% | 88.6% | 91.5% | 86.6% | 46.6% | 49.4% | 72.1% |
| AutoTrust-Decider-Pro-35B | 65.9% | 69.1% | 66.5% | 86.6% | 95.1% | 90.8% | 42.8% | 43.5% | 74.3% |
| Intern-Decision-4B | 64.7% | 66.9% | 51.8% | 83.5% | 82.1% | 86.8% | 58.3% | 59.1% | 66.9% |
| jevify-4b | 64.3% | 67.8% | 50.1% | 82.4% | 84.8% | 84.7% | 54.6% | 56.3% | 67.3% |
| imajev-4b | 62.1% | 67.7% | 50.9% | 85.8% | 93.9% | 83.9% | 42.3% | 44.8% | 68.5% |
| plumb-4b | 58.1% | 62.1% | 50.8% | 82.4% | 79.9% | 78.7% | 40.6% | 42.5% | 63.9% |
| decider-4b | 58.0% | 65.1% | 37.7% | 83.8% | 89.7% | 81.6% | 40.8% | 43.2% | 63.5% |
| Open-Jev-2B | 57.5% | 59.3% | 47.2% | 74.6% | 76.0% | 67.1% | 54.9% | 55.7% | 58.3% |
| JevK5 | 57.4% | 62.6% | 50.4% | 83.8% | 81.8% | 78.0% | 37.4% | 39.4% | 64.2% |
| Laya-421M | 48.8% | 46.2% | 51.4% | 50.8% | 23.7% | 62.1% | 44.7% | 44.5% | 50.5% |
| Valen-Preview | 47.4% | 43.2% | 44.8% | 58.7% | 36.8% | 54.1% | 49.6% | 47.7% | 47.3% |
| Bosun-0.6B | 44.3% | 45.1% | 40.5% | 64.1% | 40.7% | 56.6% | 31.8% | 31.9% | 48.9% |
| Qwen3.5-27B (Judge no-CoT) | 70.2% | 74.7% | 76.5% | 88.0% | 94.2% | 86.2% | 46.4% | 49.1% | 78.1% |
| DeepSeek-V3.1-Terminus (Judge no-CoT) | 67.1% | 70.6% | 57.1% | 85.2% | 87.5% | 84.3% | 56.7% | 57.5% | 70.7% |
| Qwen3.5-9B (Judge no-CoT) | 60.3% | 66.3% | 53.5% | 83.3% | 80.5% | 78.2% | 40.0% | 41.8% | 67.3% |
| Qwen3.5-4B (Judge no-CoT) | 58.4% | 62.6% | 51.3% | 80.9% | 73.6% | 75.2% | 41.9% | 42.7% | 64.3% |
| Qwen3.5-2B (Judge no-CoT) | 49.2% | 49.8% | 55.8% | 67.0% | 46.5% | 49.9% | 32.6% | 35.1% | 54.5% |

Source: [Table 2; Table 3; Table 14](https://arxiv.org/html/2612.22634v1).

- **Core Finding Supported by the Results**: Dedicated decision models substantially outperform size-matched general LLM judges under direct single-pass inference: `Piccolo-27B` leads overall accuracy at **76.2%** (`WeMM-JEV` follows at **75.6%** with the highest 8-domain Macro score of **77.6%**), beating direct `Qwen3.5-27B` (**70.2%**) by 6.0 percentage points and even edging past full-CoT `Qwen3.5-27B` (Table 5: **75.1%** at **2,984** average reasoning tokens). Rule compliance (up to 96.4%), safety gating (92.9%), and single-step tool routing (91.9%) are nearing saturation for top decision models.
- **Sharp Agent-Native Deficit & Trace-Scoring Bottleneck**: Whereas Adapted items reach **82.1%**, nearly every model drops 18–31 percentage points on the 4,287 Agent-Native items (`Piccolo-27B` **62.6%**, `WeMM-JEV` **58.5%**, `AutoTrust-Decider-Pro-35B` **43.5%**). Trace scoring (peaking at **60.0%**), execution reflection triggering (Table 4 `exec_reflection_trigger` max 73.7%), and subjective response quality (where dedicated models cap at 44.1% vs. `Qwen3.5-27B`'s 61.8%) expose the core remaining blind spots of fast agentic controllers.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and Next Controls

AS1Bench establishes the first large-scale multi-domain yardstick for fast agentic decision models, but offline item-level scoring, partial upstream train-split overlap, and teacher-distilled gold labels bound external validity.

- **Validity Boundaries & Confounders**: First, Table 11 transparently discloses that 13 of 80 tasks (5,054 items, or 32.2% of the suite) draw in whole or in part from upstream public training splits, introducing contamination risk for models trained broadly on public datasets. Second, every item is scored statically in isolation rather than inside a live closed-loop agent runtime, leaving downstream compounding error from false-positive gating or missed reflection triggers unmeasured. Third, non-programmatic gold labels rely on dual-teacher consensus (`DeepSeek-V4-Flash` + `GLM-5.3-Flash`) audited against humans on 396 items (94.1% agreement), implying ~5.9% label noise. Fourth, Chinese items represent only 5.8% (910/15,696), limiting cross-lingual inference.
- **Unmeasured Gaps & Next Controls**: Next controls should release a strictly decontaminated evaluation subset excluding the 5,054 upstream-train items, plug top decision models into live multi-step agent sandboxes to measure end-to-end task lift and latency savings, and expand agent-native trajectory attribution and calibrated ordinal-scoring coverage.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.22634v1](https://arxiv.org/html/2612.22634v1) · [HuggingFace Dataset](https://huggingface.co/datasets/tencent/AS1Bench)
