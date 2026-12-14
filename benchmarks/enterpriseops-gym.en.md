# EnterpriseOps-Gym: Environments and Evaluations for Stateful Agentic Planning and Tool Use in Enterprise Settings

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-03-13` · [Original source](https://arxiv.org/html/2603.13594v1)<br>
> **Claude Opus 4.5 — Overall pass@1 (oracle tools): 37.4%** (best closed-source (50.0% infeasible refusal)); **DeepSeek-V3.2 (High) — Overall pass@1 (oracle tools): 24.5%** (best open-weight (53.8% infeasible refusal))<br>
> <sub>Table 2, 1,150 tasks across 8 enterprise verticals (164 DB tables, 512 tools) in oracle-tool ReAct mode, 3-run averaged strict SQL pass@1 (%). <em>Main leaderboard runs in oracle-tool mode (excluding full 512-tool discovery), and the infeasible-refusal split contains 30 tasks.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](enterpriseops-gym.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/enterpriseops-gym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-03-13` |
| **Core Focus** | ServiceNow Research and Mila's containerized enterprise gym spanning 164 relational DB tables, 512 tools, and 1,150 expert-curated tasks (including 30 infeasible refusal scenarios) across 8 enterprise verticals, graded by hand-written SQL verifiers. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Policy and rule compliance` · `Enterprise workflows and CRM` · `Workplace automation` · `Multi-step API composition` · `Tool safety and injection defense` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2603.13594v1) · [💻 Code](https://github.com/ServiceNow/EnterpriseOps-Gym) · [🌐 Project](https://enterpriseops-gym.github.io) · [📊 Results JSON](../data/results/enterpriseops-gym.json) · [📚 Citations: 25](https://www.semanticscholar.org/paper/a3393690aab9e45f7ebdfd290a4a69859b387dd5) |
| **Related Benchmarks** | [EnterpriseSim](enterprisesim.en.md) · [Context2Agent Bench](context2agent-bench.en.md) · [EconSecBench](econsecbench.en.md) · [FrontierCowork](frontiercowork.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/enterpriseops-gym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/enterpriseops-gym-light.svg" />
  <img alt="EnterpriseOps-Gym primary-track score comparison chart (Avg. pass@1 (%))" src="../assets/charts/enterpriseops-gym-light.svg" width="100%" />
</picture>

<sub>Avg. pass@1 (%) · 16 recorded entries · 14 backbone models · Best recorded: 37.4% (ReAct (Oracle Tools) / Claude Opus 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/enterpriseops-gym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, 164-table eight-vertical construction pipeline, experimental setup, Tables 1–7, and failure analysis; verified the official GitHub repository and project page respond online. No experiment reproduction.

[arXiv:2603.13594v1](https://arxiv.org/html/2603.13594v1) · [Official code](https://github.com/ServiceNow/EnterpriseOps-Gym) · [Official project site](https://enterpriseops-gym.github.io)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

EnterpriseOps-Gym (ServiceNow Research & Mila) pushes enterprise tool-use evaluation beyond shallow single-vendor suites (<25 tables, <50 tools) into a high-connectivity multi-system sandbox built to stress long-horizon stateful planning and access policies.

- **164 relational tables, 512 tools & eight verticals:** Over 160 engineers and subject-matter experts built a Dockerized relational sandbox spanning core operations (CSM, HR, ITSM), daily collaboration tools (Email, Calendar, Teams, Drive), and cross-system Hybrid workflows. Its 1,150 expert tasks touch an average of 24.9 tables (up to 73 in Hybrid) and 3,443 rows with dense foreign keys (avg 1.7 FKs/table); gold trajectories average 9.15 steps (up to 34 in HR), alongside 30 infeasible tasks testing zero-side-effect refusal under policy or resource conflicts.
- **Hand-written SQL verifiers & expert human plans:** Each task is graded by SME-authored SQL scripts (avg 5.3 checks, up to 44) verifying goal completion, referential integrity, permission compliance, and absence of unintended side effects without requiring a single rigid action trace. Every task also includes an expert-authored step-by-step natural-language plan (Human Plans) to isolate strategic planning from tool execution.
- **Compared to prior benchmarks:** Relative to WorkArena++ (7 tables), CRMArena-Pro (25 tables), EnterpriseBench (17 tables, 46 tools), and τ²-bench (9 tables, 56 tools) (Table 1), EnterpriseOps-Gym scales relational and tool complexity by an order of magnitude while combining eight verticals, safe refusal, and plan-conditioned ablations.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The main leaderboard (Table 2) evaluates 16 closed- and open-weight model configurations inside a unified ReAct loop under **oracle-tool mode** (supplying task-relevant tools to isolate long-horizon planning and policy execution from retrieval), reporting 3-run averaged strict `pass@1` where every SQL check must pass.

- **Diagnostic controls:** (1) Table 3 compares ReAct against Claude-generated plans (CP) and oracle Human Plans (HP) across CSM, ITSM, and HR; (2) distractor ablations add +5/+10/+15 hardest relevant tools on Claude Sonnet 4.5; (3) thinking-budget sweeps (`low`/`medium`/`high`) on GPT-OSS-120B probe test-time compute scaling; and (4) Tables 6–7 separate verifier-level partial credit (VL) from strict task pass across completion, integrity, and policy compliance.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Three-run averaged strict pass@1 (%) on all 1,150 EnterpriseOps-Gym tasks in oracle-tool ReAct mode across 16 model configs, showing overall Avg., key policy-heavy verticals (CSM, ITSM, HR, Hybrid), and 30-task Infeasible refusal rate.

| System / Model | Avg. (%) | CSM (%) | ITSM (%) | HR (%) | Hybrid (%) | Infeas. (%) |
|---|---|---|---|---|---|---|
| Claude Opus 4.5 | 37.4 | 34.2 | 23.8 | 32.1 | 30.7 | 50.0 |
| Gemini-3-Flash | 31.9 | 35.0 | 28.5 | 12.6 | 24.2 | 38.5 |
| GPT-5.2 (High) | 31.8 | 34.8 | 21.7 | 25.0 | 22.2 | 50.0 |
| Claude Sonnet 4.5 | 30.9 | 16.7 | 17.6 | 21.6 | 28.1 | 46.2 |
| GPT-5 | 29.8 | 36.4 | 18.9 | 17.9 | 23.5 | 50.5 |
| Gemini-3-Pro | 28.0 | 27.7 | 22.2 | 12.5 | 22.9 | 50.0 |
| DeepSeek-V3.2 (High) | 24.5 | 14.1 | 16.1 | 16.3 | 22.9 | 53.8 |
| GPT-OSS-120B (High) | 23.7 | 16.3 | 6.1 | 16.3 | 19.6 | 50.0 |
| DeepSeek-V3.2 (Medium) | 22.3 | 15.4 | 9.6 | 15.0 | 22.9 | 40.0 |
| GPT-5.2 (Low) | 21.9 | 21.2 | 6.7 | 13.0 | 20.9 | 53.9 |
| GPT-5-Mini | 21.3 | 15.8 | 8.9 | 10.7 | 22.5 | 47.4 |
| Kimi-K2-Thinking | 19.5 | 7.1 | 12.2 | 8.2 | 15.7 | 30.5 |
| Gemini-2.5-Pro | 18.2 | 11.6 | 13.9 | 4.9 | 19.6 | 34.7 |
| Qwen3-30B (Think) | 16.8 | 5.4 | 6.7 | 7.6 | 15.7 | 36.8 |
| Qwen3-235B (Inst.) | 16.1 | 4.7 | 9.3 | 7.8 | 17.7 | 30.5 |
| Qwen3-4B (Think) | 13.7 | 3.8 | 5.6 | 7.1 | 15.8 | 31.6 |

Source: [Table 2; Tables 3, 6, and 7](https://arxiv.org/html/2603.13594v1).

- **What the comparison supports:** Even in oracle-tool mode, EnterpriseOps-Gym remains solidly Frontier (<40%): `Claude Opus 4.5` leads at **37.4%** ($0.36/task), followed by Pareto-efficient `Gemini-3-Flash` at 31.9% ($0.03/task) and top open-weight `DeepSeek-V3.2 (High)` at 24.5% ($0.014/task). Policy-dense domains collapse sharpest—ITSM peaks at 28.5% and Hybrid cross-domain at 30.7%—with Table 7 pinpointing Policy Compliance as the weakest verifier class (30.0% ITSM, 45.5% CSM). Safe zero-side-effect refusal on the 30 infeasible tasks tops out at just 53.9% (`GPT-5.2 Low`) and 53.8% (`DeepSeek-V3.2 High`).
- **Strategic planning beats tool overload as the bottleneck:** Adding +5/+10/+15 relevant distractor tools to Claude Sonnet 4.5 leaves accuracy essentially unchanged (~+1.0% with 4–9% more output tokens), whereas conditioning on oracle Human Plans (Table 3) lifts Kimi-K2, Qwen3-30B, and Qwen3-4B by **+14.2 to +35.1 pp** across CSM, ITSM, and HR—pinpointing constraint-aware planning as the primary bottleneck.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These main-table scores measure single-actor enterprise planning under oracle tool selection, and do not capture full 512-tool retrieval friction, multi-turn user ambiguity, or concurrent multi-actor contention.

- **Limitations & confounders:** First, Table 2 pre-filters task-relevant tools in oracle mode rather than exposing all 512 tools end to end (though +15 distractors had minimal effect on Sonnet 4.5). Second, the sandbox has no concurrent background writers or ambiguous network timeouts. Third, the infeasible-refusal subset has only 30 tasks across 8 domains (~3.3 pp per task). Fourth, Table 2's overall Avg. differs slightly from Appendix Table 6's eight-domain Overall, requiring strict table alignment when citing scores.
- **Remaining gap & next control:** Future evaluations should test full 512-tool retrieval without oracle filtering, scale up infeasible/policy-conflict test cases, and keep independent third-party runs (such as Artificial Analysis) on separate protocol tracks from Table 2.
<!-- EVIDENCE:limitations:END -->
