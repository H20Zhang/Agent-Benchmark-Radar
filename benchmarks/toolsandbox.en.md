# ToolSandbox: Stateful, Conversational & Implicit-Dependency Tool Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-08-08` · [Original source](https://arxiv.org/html/2408.04682)<br>
> **GPT-4o-2024-05-13 — Avg Similarity Score: 73.0** (1,032 scenarios default prompting (SD 84.0 / II 42.0)); **Claude-3-Opus-20240229 — Avg Similarity Score: 69.2** (1,032 scenarios default prompting (SD 74.5 / II 57.3)); **GPT-3.5-Turbo-0125 — Avg Similarity Score: 65.6** (1,032 scenarios default prompting (SD 82.6 / II 22.3))<br>
> <sub>Paper Table 5, average milestone similarity score (0–100, higher is better) across 13 proprietary and open-weight models over 1,032 scenarios under default prompting. <em>Table 9 shows ReAct prompting yields only marginal gains (GPT-4o 73.0 to 73.6); high Insufficient Information (II) scores on weak models can reflect inability to invoke tools rather than calibrated abstention.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](toolsandbox.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/toolsandbox.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · ↗ Transition · `2024-08-08` |
| **Core Focus** | Evaluates conversational LLM tool use over 1,032 stateful scenarios and 34 device/personal-assistant tools with implicit state dependencies, parameter canonicalization, insufficient-information detection, and milestone/minefield DAG trajectory grading. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Multi-step API composition` · `Conversation and long histories` · `Databases and tables` · `Execution success` · `Trajectory quality` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2408.04682) · [💻 Code](https://github.com/apple/ToolSandbox) · [📊 Results JSON](../data/results/toolsandbox.json) · [📚 Citations: 447](https://www.semanticscholar.org/paper/7738e909d563d84fbd4ab5cb6aacf62c84fe2ab9) |
| **Related Benchmarks** | [τ-Knowledge](tau-knowledge.en.md) · [τ²-Bench](tau2-bench.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) · [Thinkingbox](thinkingbox.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/toolsandbox-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/toolsandbox-light.svg" />
  <img alt="ToolSandbox primary-track score comparison chart (Average Milestone Similarity (0–100))" src="../assets/charts/toolsandbox-light.svg" width="100%" />
</picture>

<sub>Average Milestone Similarity (0–100) (%) · 20 recorded entries · 13 backbone models · Best recorded: 73% (Default Prompting / GPT-4o) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/toolsandbox.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper design (stateful DB, message bus, Milestone/Minefield DAGs), Tables 1–11, and Section 7 limitations; verified the official Apple GitHub repository responds online. No experiment reproduction.

[arXiv:2408.04682](https://arxiv.org/html/2408.04682) · [Official code](https://github.com/apple/ToolSandbox)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Introduced by Apple, ToolSandbox marks a key transition from stateless API checklists to realistic personal-assistant sandboxes, uniting **stateful tool execution, implicit inter-tool state dependencies, on-policy user simulation, and Milestone/Minefield DAG trajectory grading**.

- **Implicit state dependencies & challenging categories:** Backed by a SQLite device world (Contacts, Messaging, Reminders, and system Settings such as Wi-Fi, cellular, low-battery, and location) with 34 tools, the benchmark comprises 1,032 human-authored scenarios (Table 4: avg 13.9 turns, 3.80 tool calls). Beyond single/multi-tool and single/multi-turn splits, it explicitly targets **State Dependency (SD, 192)**—e.g., enabling cellular or Wi-Fi before messaging or weather queries—**Canonicalization (C, 472)** of relative dates, places, and contact names, and **Insufficient Information (II, 224)** requiring clarification or abstention.
- **Milestone & Minefield DAG evaluation:** Rather than grading only final DB states (τ-bench) or static ASTs (early BFCL), each scenario encodes required intermediate/final database milestones ($G_{M+}$) and forbidden minefields ($M_-$), matching trajectory snapshots optimally (0–100) so valid alternative paths earn credit while ordering or side-effect violations are penalized.
- **Compared to prior benchmarks:** ToolSandbox bridged stateless REST benchmarks (ToolBench) and final-state suites by diagnosing process-level ordering errors plus tool-augmentation stress tests (0/3/10 distractors and tool/argument name scrambling).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Table 5 evaluates 13 models—7 proprietary APIs (`GPT-4o-2024-05-13`, `GPT-4-0125-Preview`, `GPT-3.5-Turbo-0125`, `Claude-3 Opus/Sonnet/Haiku`, `Gemini-1.5-Pro-001`), `Gemini-1.0-Pro`, and 5 open-weight models (`Hermes-2-Pro-Mistral-7B`, `Mistral-7B-Instruct-v0.3`, `C4AI-Command-R/R+`, `Gorilla-Openfunctions-v2`)—under default prompting with a 30-turn cap and an on-policy simulated user.

- **Simulator calibration & prompting ablation:** Tables 2–3 audit simulator reliability across 4 repeated trials, showing ~**8.0%** residual total user-simulator error (6.4%–7.2% hallucination + 0.9%–1.4% IF error) even after adding knowledge-boundary prompts and demonstrations. Table 9 compares default vs. ReAct prompting across four flagship models and finds minimal impact (`GPT-4o` 73.0 to 73.6; `Claude-3-Opus` 69.2 to 69.3).
- **Tool-response template gap:** Table 10 documents that `Gorilla-Openfunctions-v2` and HuggingFace `Command-R/R+` releases lacked native tool-response consumption formats, causing turn counts to saturate at 24.2–30.0 (Table 11) and SD scores to collapse to 0.0–4.0.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 5: Default-prompting Average Milestone Similarity (Avg), State Dependency (SD), Canonicalization (C), and Insufficient Information (II) scores (0–100) across 13 models on 1,032 stateful scenarios.

| System / Model | Avg Score | State Dep. (SD) | Canonical. (C) | Insuff. Info (II) |
|---|---|---|---|---|
| GPT-4o-2024-05-13 | 73.0 | 84.0 | 76.6 | 42.0 |
| Claude-3-Opus-20240229 | 69.2 | 74.5 | 71.1 | 57.3 |
| GPT-3.5-Turbo-0125 | 65.6 | 82.6 | 70.4 | 22.3 |
| GPT-4-0125-Preview | 64.3 | 69.2 | 65.2 | 33.6 |
| Claude-3-Sonnet-20240229 | 63.8 | 84.5 | 65.5 | 44.2 |
| Gemini-1.5-Pro-001 | 60.4 | 70.5 | 51.6 | 76.2 |
| Claude-3-Haiku-20240307 | 54.9 | 69.5 | 54.4 | 39.4 |
| Gemini-1.0-Pro | 38.1 | 39.3 | 18.2 | 65.5 |
| Hermes-2-Pro-Mistral-7B | 31.4 | 27.1 | 19.9 | 48.3 |
| Mistral-7B-Instruct-v0.3 | 29.8 | 19.5 | 6.1 | 76.8 |
| C4AI-Command-R-v01 | 26.2 | 3.1 | 18.0 | 47.8 |
| Gorilla-Openfunctions-v2 | 25.6 | 0.0 | 8.9 | 69.2 |
| C4AI-Command R+ | 24.7 | 4.0 | 19.4 | 35.3 |

Source: [Table 5](https://arxiv.org/html/2408.04682).

- **What the comparison supports:** Across all 1,032 scenarios, `GPT-4o-2024-05-13` leads at **73.0**, followed by `Claude-3-Opus` (**69.2**) and `GPT-3.5-Turbo` (**65.6**), leaving a 27-point headroom even for top proprietary models and a >40-point chasm over contemporary open-weight models (**24.7–31.4**).
- **Sharp capability trade-offs:** While `GPT-4o` (84.0 SD / 76.6 C) and `Claude-3-Sonnet` (84.5 SD / 65.5 C) excel at state dependencies and canonicalization, `GPT-4o` plunges to **42.0** on Insufficient Information (`GPT-3.5-Turbo` 22.3) due to over-eager parameter hallucination, whereas `Gemini-1.5-Pro` (**76.2**) and `Claude-3-Opus` (**57.3**) abstain far better. High II scores for weak open models (`Mistral-7B` 76.8, `Gorilla-v2` 69.2) partly stem from failing to invoke tools at all and must never be read in isolation.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

ToolSandbox pioneered fine-grained stateful trajectory grading, yet its August 2024 paper snapshot carries clear scaling and measurement boundaries.

- **Limitations & confounders:** First, **manual DAG authoring bottleneck** (Section 7)—encoding mandatory intermediate milestones and minefields requires deep hand-engineering across only 34 personal-assistant tools. Second, **~8% user-simulator noise and open-model template mismatches** confound fine comparisons. Third, **II abstention vs. capability collapse**—inactive weak models can inflate II scores without true epistemic calibration.
- **Remaining gap & next control:** Scaling stateful tool evaluation requires automated/programmatic task generation across hundreds of multi-app APIs or live MCP servers (AppWorld, τ²-Bench, MCP-Universe) plus active leaderboard maintenance.
<!-- EVIDENCE:limitations:END -->
