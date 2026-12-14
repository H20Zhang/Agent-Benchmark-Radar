# AppWorld: Controllable 9-App, 457-API Interactive Coding & Tool-Use World

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-07-26 (ACL 2024 Best Resource Paper)` · [Original source](https://arxiv.org/html/2407.18901)<br>
> **ReAct / GPT-4o — Test-Challenge TGC: 30.2%** (release best (SGC 13.0%; Test-Normal TGC 48.8%)); **PlanExec / GPT-4o — Test-Challenge TGC: 19.7%** (Test-Normal TGC 44.6%); **FullCodeRefl / LLaMA-3-70B — Test-Challenge TGC: 7.0%** (release open-weight best (Test-Normal TGC 24.4%))<br>
> <sub>Paper Table 3, TGC and SGC (%) on Test-Normal (168 tasks) and unseen-app Test-Challenge (417 tasks) across ReAct, PlanExec, FullCodeRefl, and IPFunCall. <em>Live leaderboard scores reached 92.8% Test-Challenge TGC by late 2026, including domain-trained/RL entries (e.g., SynthAPI, AgentRL) that differ in training regime from 2024 zero-shot prompting baselines.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](appworld.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/appworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🏛️ Foundation · `2024-07-26` |
| **Core Focus** | Evaluates interactive coding and multi-API tool agents in a self-contained execution engine of 9 everyday apps, 457 APIs, and ~100 simulated users across 750 tasks (Test-Normal & unseen-app Test-Challenge), graded via programmatic database unit tests (TGC/SGC). |
| **Evaluation Facets** | `Function and API calling` · `Workplace automation` · `Multi-step API composition` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2407.18901) · [💻 Code](https://github.com/stonybrooknlp/appworld) · [🌐 Project](https://appworld.dev/appworld) · [🏆 Leaderboard](https://appworld.dev/appworld/leaderboard) · [📊 Results JSON](../data/results/appworld.json) · [📚 Citations: 624](https://www.semanticscholar.org/paper/19430ba54cc873dc5061bb53601fc576486d5a3c) |
| **Related Benchmarks** | [Context2Agent Bench](context2agent-bench.en.md) · [MCP-Universe](mcp-universe.en.md) · [MCP-Bench](mcp-bench.en.md) · [BFCL (Berkeley Function Calling Leaderboard)](bfcl.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/appworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/appworld-light.svg" />
  <img alt="AppWorld primary-track score comparison chart (Test-Challenge TGC (%))" src="../assets/charts/appworld-light.svg" width="100%" />
</picture>

<sub>Test-Challenge TGC (%) · 23 recorded entries · 13 backbone models · Best recorded: 92.8% (IBM CUGA / GLM-5.3-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/appworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, AppWorld Engine architecture, state-based unit-test grading, Tables 1–11, and Section 7 Limitations; directly pulled the official live leaderboard JSON (appworld.dev/appworld/leaderboard.json, 26 entries through 2026-10-28). No experiment reproduction.

[arXiv:2407.18901](https://arxiv.org/html/2407.18901) · [Official AppWorld Leaderboard (verified 2026-12-05)](https://appworld.dev/appworld/leaderboard) · [Official code](https://github.com/stonybrooknlp/appworld)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Built by Stony Brook University and AI2 (ACL 2024 Best Resource Paper), AppWorld is a landmark foundation for **interactive coding and large-scale cross-app API composition**, elevating tool use from flat JSON calls to full Python programs with loops, pagination, error handling, and cross-database state updates.

- **Controllable 9-app, 457-API execution engine:** AppWorld Engine (60K LOC) implements **9** interconnected everyday apps (Amazon, Gmail, Venmo, Spotify, Splitwise, Phone, SimpleNote, FileSystem, Supervisor) exposing **457** documented APIs populated with ~100 simulated users' digital histories, distractor emails, expired promo codes, and realistic edge cases.
- **Contrast-set scenarios & programmatic state tests:** The 750 tasks instantiate 250 scenarios into three contrast variants each (90 Train, 57 Dev, 168 in-distribution Test-Normal, 417 unseen-app Test-Challenge). Test-Challenge tasks average **46.8 API calls** (max 649) and **56.9 lines of solution code**. Hash-based database-diff unit tests (avg 8.0 assertions/task on Test-Challenge) verify both goal completion and absence of collateral damage, reporting Task Goal Completion (**TGC**) and strict all-variants-correct Scenario Goal Completion (**SGC**).
- **Evolutionary delta vs. prior benchmarks:** Relative to single-step function suites (early BFCL), non-coding sandboxes (WorkBench), and 28-API customer service (τ-bench), AppWorld established a deterministic, self-contained arena for code-driven multi-app autonomy.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Agents operate inside an interactive Python shell, querying `ApiDocs` to discover endpoints and iteratively executing code until calling `task_completed` or hitting an interaction budget.

- **Strict Test-Challenge vs. Test-Normal separation:** Because Test-Normal (168 tasks) shares apps with Train/Dev while Test-Challenge (417 tasks) tests unseen app combinations (up to 6 apps per task), our primary track follows the official leaderboard default (**Test-Challenge TGC**), isolating Test-Normal TGC onto a secondary track and showing strict contrast-set SGC alongside.
- **Retrieval ablation & training-regime caveat:** Paper Table 4 shows API retrieval is not the primary bottleneck (oracle APIs raise `GPT-4o ReAct` Test-Challenge TGC only from 30.2% to 35.2%). On the 2025–2026 live board, general multi-agent harnesses (IBM CUGA, AtlasHarness, LARA MAS, Button Agent) sit alongside AppWorld-trained/RL models (SynthAPI, AgentRL, LOOP), which must be distinguished when interpreting generalization.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official live AppWorld leaderboard (appworld.dev/appworld/leaderboard.json through 2026-10-28): Task Goal Completion (TGC %) and Scenario Goal Completion (SGC %) on Test-Normal (168 tasks) and unseen-app Test-Challenge (417 tasks).

| System / Model | Test-Normal TGC (%) | Test-Normal SGC (%) | Test-Challenge TGC (%) | Test-Challenge SGC (%) |
|---|---|---|---|---|
| IBM CUGA / GLM-5.3-Flash (2026-09) | 93.5 | 91.1 | 92.8 | 84.2 |
| AtlasHarness / GLM-5.3 (2026-10) | 94.0 | 87.5 | 89.5 | 78.4 |
| LARA MAS / Claude Opus 4.7 (2026-09) | 88.7 | 82.1 | 85.6 | 77.0 |
| SynthAPI / Qwen3.5-27B (2026-10) | 88.7 | 83.9 | 83.7 | 71.2 |
| kecaipan capybara / GPT-5.6-Luna (2026-08) | 85.1 | 73.2 | 73.4 | 52.5 |
| Button Agent / Claude Opus 4.6 (2026-03) | 91.1 | 89.3 | 72.4 | 64.8 |
| ApsaraLab AgentRL / Qwen3-14B (2026-02) | 86.9 | 80.4 | 67.6 | 50.4 |
| IBM CUGA / GPT-4.1 (2025-07) | 73.2 | 62.5 | 57.6 | 48.2 |
| LOOP / Qwen2.5-32B (2025-04) | 72.6 | 53.6 | 47.2 | 28.8 |
| ReAct / GPT-4o (2024-07 paper best) | 48.8 | 32.1 | 30.2 | 13.0 |

Source: [leaderboard.json (26 live entries through 2026-10-28, verified 2026-12-05) & Paper Table 3](https://appworld.dev/appworld/leaderboard).

- **Two-year surge from 30.2% to 92.8%:** At July 2024 launch, the top baseline (`ReAct / GPT-4o`) scored 48.8% Test-Normal TGC (32.1% SGC) and just **30.2% Test-Challenge TGC** (**13.0% SGC**), while `Llama-3-70B` reached 7.0% and `ToolLLaMA` scored 0.0%. Following 2025 milestones (`IBM CUGA / GPT-4.1` 57.6%, `LOOP / Qwen2.5-32B` 47.2%), late-2026 submissions surged past 90%: `IBM CUGA / GLM-5.3-Flash` (2026-09-07) leads Test-Challenge at **92.8% TGC / 84.2% SGC** (93.5% Test-Normal), `AtlasHarness / GLM-5.3` reaches **89.5% Test-Challenge / 94.0% Test-Normal**, `LARA MAS / Claude Opus 4.7` achieves **85.6%**, and fine-tuned 27B `SynthAPI / Qwen3.5-27B` hits **83.7%**.
- **Overfitting & SGC gap beneath high TGC:** Sharp Normal-vs-Challenge gaps expose environment overfitting (e.g., `RooAGI_agentbuilder_memtune_rl` scores 76.2% on Test-Normal but collapses to 15.3% on Test-Challenge), and even the 92.8% leader drops 8.6 points on strict contrast-set SGC (84.2%).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

AppWorld's engineering rigor made it a premier yardstick for code-based tool orchestration, yet >92% Test-Challenge TGC signals approaching saturation on its fixed 9-app environment.

- **Limitations & confounders:** First, **API-only modality**—Section 7 notes that real digital workflows frequently involve GUI-only web/mobile apps lacking clean REST APIs. Second, **single-turn task specifications**—the original benchmark lacks interactive user ambiguity and clarification loops (later motivating `AppWorld-UL`). Third, **RL/fine-tuning exposure to the open engine**—because the 9-app schema is open source, domain-specific synthetic training or RL can inflate scores relative to zero-shot transfer.
- **Remaining gap & next control:** Beyond AppWorld, evaluation must test live heterogeneous external MCP servers (MCP-Universe / MCP-Bench), multi-colleague enterprise operations with GUI + code + chat (TheAgentCompany), and dual-control user collaboration (τ²-Bench, AppWorld-UL).
<!-- EVIDENCE:limitations:END -->
