# TheAgentCompany: End-to-End Simulated Software Company Workplace Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-12-18` · [Original source](https://arxiv.org/html/2412.14161)<br>
> **OpenHands 0.14.2 + Claude-3.5-Sonnet — Full Success Rate: 24.0%** (Partial Score 34.4% / $6.34/task); **OpenHands 0.14.2 + Gemini-2.0-Flash — Full Success Rate: 11.4%** (Partial Score 19.0% / $0.58/task); **OpenHands 0.14.2 + GPT-4o — Full Success Rate: 8.6%** (Partial Score 16.7% / $1.29/task)<br>
> <sub>Initial release (OpenHands 0.14.2, fixed Claude 3.5 Sonnet NPC/judge environment) Full Success Rate (%) across all 175 workplace tasks. <em>Freezes the Dec 2024 launch baseline only; subsequent live verified submissions reached 33.14% under the standard environment (OpenHands-Versa + Claude Sonnet 4) and 42.86% with swapped env LLM (TTE-MatrixAgent + DeepSeek-V3.2), tracked in data/results/theagentcompany.json.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](theagentcompany.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/theagentcompany.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🏛️ Foundation · `2024-12-18` |
| **Core Focus** | Benchmarks end-to-end workplace agents across 175 long-horizon professional tasks spanning 7 job departments (SDE, HR, PM, Admin, DS, Finance, Other) inside a self-hosted simulated software startup running GitLab, ownCloud, Plane, RocketChat, and LLM-simulated colleagues. |
| **Evaluation Facets** | `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Workplace automation` · `Multi-step API composition` · `Web and live search` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2412.14161) · [💻 Code](https://github.com/TheAgentCompany/TheAgentCompany) · [🏆 Leaderboard](https://the-agent-company.com/) · [📊 Results JSON](../data/results/theagentcompany.json) · [📚 Citations: 461](https://www.semanticscholar.org/paper/c13e8d0d00687e8fc04b4e263818abd451d8e4de) |
| **Related Benchmarks** | [Context2Agent Bench](context2agent-bench.en.md) · [FrontierCowork](frontiercowork.en.md) · [MS-Eval](ms-eval.en.md) · [CoworkerBench](coworkerbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/theagentcompany-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/theagentcompany-light.svg" />
  <img alt="TheAgentCompany primary-track score comparison chart (Full Resolution Rate (%))" src="../assets/charts/theagentcompany-light.svg" width="100%" />
</picture>

<sub>Full Resolution Rate (%) · 27 recorded entries · 14 backbone models · Best recorded: 42.86% (TTE-MatrixAgent (env: Qwen_Plus) / DeepSeek-V3.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/theagentcompany.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper architecture, 175-task multi-department curation, Tables 1/4/5, and Appendix J limitations, and pulled all 17 trajectory-verified submissions directly from the official live leaderboard (the-agent-company.com). No experiment reproduction.

[arXiv:2412.14161](https://arxiv.org/html/2412.14161) · [Official Live Leaderboard (2026-12-05)](https://the-agent-company.com/) · [Official code](https://github.com/TheAgentCompany/TheAgentCompany)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Created by CMU, TheAgentCompany is a foundational end-to-end workplace benchmark that hosts an entire **simulated software startup in local Docker containers**, evaluating whether LLM agents can operate as autonomous digital employees across tools, web apps, code, and human-like colleagues.

- **Four self-hosted enterprise apps + workstation + NPC colleagues:** Agents work inside a sandboxed Linux workstation (browser, Bash, Python, office utilities) connected to four self-hosted platforms—**GitLab** (71 tasks), **RocketChat** (79 tasks), **ownCloud** (70 tasks), and **Plane** (17 tasks)—alongside LLM-powered company colleagues (HR, managers, engineers, finance) whom the agent must message on RocketChat to gather missing specifications or approvals.
- **175 consequential tasks across 7 departments:** Tasks cover SDE (69), HR (29), PM (28), Admin (15), DS (14), Finance (12), and Other (8). Evaluation relies on task-specific programmatic checkpoints plus LLM-as-a-Judge for qualitative deliverables, reporting both strict **Full Resolution Rate (%)** and half-weighted **Partial Completion Score (%)**.
- **Compared to prior benchmarks:** Unlike single-app tool benchmarks (WorkBench, CRMArena), TheAgentCompany integrates terminal coding, browser GUI control, document authoring, and inter-colleague communication inside one reproducible enterprise network.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Paper Table 1 benchmarks 13 proprietary and open-weight models using OpenHands CodeAct (0.14.2 / 0.28.1) and OWL RolePlay while fixing NPC colleagues and LLM judges to `Claude-3-5-Sonnet-20241022`; the official live leaderboard (`https://the-agent-company.com/`) tracks 17 trajectory-verified submissions (latest 2025-11-10).

- **Platform & department difficulty gradients (Tables 4–5):** Under the standard environment, agents perform best on Plane (`Gemini-2.5-Pro` 41.18%) and GitLab (33.80%), moderately on RocketChat (29.11%), and worst on GUI-heavy **ownCloud (12.86%)**; by role, SDE (37.68%) and PM (39.29%) outpace DS (14.29%) and Admin (13.33%).
- **Environment-model confounder disclosure:** Because the top two external leaderboard entries (`TTE-MatrixAgent + DeepSeek-V3.2` and `MUSE + Gemini 2.5 Flash`) substituted `Qwen_Plus` and `GPT-4o` for the default `Claude 3.5 Sonnet` NPC/judge model, we explicitly tag each entry's environment model in both the note and result metadata.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official live leaderboard (175 tasks): top 12 trajectory-verified entries showing Full Resolution Rate (%), Partial Completion Score (%), and NPC/judge environment model.

| System / Model | Resolved (%) | Partial Score (%) | Env Model |
|---|---|---|---|
| TTE-MatrixAgent + DeepSeek-V3.2 | 42.86 | 52.40 | Qwen_Plus |
| MUSE + Gemini 2.5 Flash | 41.14 | 51.78 | GPT 4o |
| OpenHands-Versa + Claude Sonnet 4 | 33.14 | 43.19 | Claude 3.5 Sonnet |
| OpenHands-Versa + Claude 3.7 Sonnet | 30.86 | 40.18 | Claude 3.5 Sonnet |
| OpenHands + Gemini 2.5 Pro | 30.29 | 39.28 | Claude 3.5 Sonnet |
| OpenHands + Claude 3.7 Sonnet | 26.29 | 36.41 | Claude 3.5 Sonnet |
| OpenHands + Claude 3.5 Sonnet | 24.00 | 34.40 | Claude 3.5 Sonnet |
| OpenHands + Gemini 2.0 Flash | 11.40 | 19.00 | Claude 3.5 Sonnet |
| OpenHands + GPT-4o | 8.60 | 16.70 | Claude 3.5 Sonnet |
| OpenHands + Llama-3.1-405B | 7.40 | 14.10 | Claude 3.5 Sonnet |
| OpenHands + Llama-3.3-70B | 6.90 | 12.80 | Claude 3.5 Sonnet |
| OpenHands + Qwen-2.5-72B | 5.70 | 11.80 | Claude 3.5 Sonnet |

Source: [Official Live Leaderboard (verified entries, checked 2026-12-05)](https://the-agent-company.com/).

- **What the comparison supports:** At initial release (Dec 2024), `OpenHands + Claude 3.5 Sonnet` fully resolved only **24.00%** of tasks ($6.34/task), `GPT-4o` managed **8.60%**, and top open model `Llama-3.1-405B` reached **7.40%**. Under the standardized `Claude 3.5 Sonnet` environment, scores climbed to **30.29%** (`OpenHands + Gemini 2.5 Pro`) and **33.14%** (`OpenHands-Versa + Claude Sonnet 4`, 43.19% partial, $1.63/task). Specialized late-2025 agent frameworks pushed headline live resolution to **42.86%** (`TTE-MatrixAgent + DeepSeek-V3.2`, $0.40/task) and **41.14%** (`MUSE + Gemini 2.5 Flash`), still leaving over half of workplace tasks unresolved.
- **Failure modes & alternative explanations:** Section 7.3 documents brittle web UI interaction (especially ownCloud), incomplete social querying on RocketChat, shortcut-taking behaviors, and goal drift over 25–50 steps; swapping the NPC/judge LLM on the top two entries introduces an unquantified comparability shift.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

TheAgentCompany set the gold standard for holistic digital-worker evaluation, yet operational heaviness and environment-model drift limit clean longitudinal comparison.

- **Limitations & confounders:** First, **no human baseline** (Appendix J) due to the cost of multi-hour professional tasks. Second, **environment LLM substitution**—allowing external submissions to replace the `Claude 3.5 Sonnet` NPC/judge backbone compromises strict apples-to-apples ranking. Third, **heavy infrastructure & slow cadence**—running four self-hosted enterprise stacks keeps verified submissions small (17 total, with no 2026 frontier models verified yet).
- **Remaining gap & next control:** Next-generation workplace suites need locked judge/NPC environments, lighter standardized tool interfaces (MCP), explicit enterprise confidentiality governance (CRMArena-Pro), and human-parity economic baselines.
<!-- EVIDENCE:limitations:END -->
