# Thinkingbox: A Sandbox and Benchmark for Agents in Stateful Business Workflows

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-08-20` · [Original source](https://arxiv.org/html/2608.19741v1)<br>
> **GPT-5.4 — pass@1 (N=20 avg): 65.36%** (best pass@1 (pass@20=91.12%)); **GPT-5.4 — pass^20 (20/20 strict): 25.25%** (best 20/20 reliability)<br>
> <sub>Tables 4 & 11, 507 stateful MCP business tasks across 5 domains (N=20 trials/task, T=1.0, medium reasoning, terminal backend state & side-effect verification). <em>Agents run at T=1.0 and medium reasoning effort with a fixed GPT-5.4-mini user simulator and 30-task judge; T=1.0 amplifies pass^20 variance.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](thinkingbox.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/thinkingbox.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-08-20` |
| **Core Focus** | Microsoft's MCP-compatible tool-agent-user sandbox and 507-task stateful business workflow benchmark across 5 domains (retail, booking, auto insurance, neobank IT, consulting IT/HR), running N=20 repeated trials per task with backend side-effect checks to expose the discovery-reliability gap. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Multi-step API composition` · `Conversation and long histories` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.19741v1) · [💻 Code](https://github.com/microsoft/thinkingbox) · [📊 Results JSON](../data/results/thinkingbox.json) · [📚 Citations: 9](https://www.semanticscholar.org/paper/80fe8a01cb89f44051c54f0097cbe0ad979ef82b) |
| **Related Benchmarks** | [MultiVerse](multiverse.en.md) · [Context2Agent Bench](context2agent-bench.en.md) · [EnterpriseSim](enterprisesim.en.md) · [Cooperation Bench](cooperation-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/thinkingbox-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/thinkingbox-light.svg" />
  <img alt="Thinkingbox primary-track score comparison chart (pass@1 (%))" src="../assets/charts/thinkingbox-light.svg" width="100%" />
</picture>

<sub>pass@1 (%) · 24 recorded entries · 12 backbone models · Best recorded: 65.36% (Thinkingbox Sandbox / GPT-5.4) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/thinkingbox.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, POMDP formulation, five-domain side-effect verification design, inference parameters (Tables 9–10), main leaderboard and N=20 reliability tables (Tables 4, 5, 11–13); verified the official Microsoft GitHub repository responds online. No experiment reproduction.

[arXiv:2608.19741v1](https://arxiv.org/html/2608.19741v1) · [Official code](https://github.com/microsoft/thinkingbox)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Thinkingbox and Thinkingbox-bench (Microsoft with Pitt, Northwestern, and UC Irvine) separate occasional trajectory discovery from dependable business execution through an isolated MCP tool-agent-user sandbox evaluated across 20 repeated trials per task.

- **507 MCP-compatible stateful business tasks & side-effect judging:** Spanning Retail/e-commerce (98), Travel/hospitality (104), Auto insurance (100), Neobank internal IT (104), and Consulting IT/HR (101) across 47 backend systems, 103 tables, and 163 MCP read/write tools (Table 2), each task splits user goals into an opening prompt and hidden facts disclosed only when asked. Conjunctive executable checks inspect terminal backend state and collateral side effects (477 DB-only + 30 DB-plus-response-rubric tasks), allowing alternative valid trajectories while catching wrong-entity or unauthorized extra writes.
- **N=20 reliability & weak-evaluator audit:** Running `N=20` isolated trials per task exposes the gulf between `pass@20` discovery and `pass^20` dependability. Retrospective evaluator ablation (Table 12) proves why terminal state checking is indispensable: among all trials failing executable DB verification, **84.86%** terminated cleanly, **80.88%** executed a state-changing call, and **67.24%** had zero explicit error in the final tool response.
- **Compared to prior benchmarks:** Unlike stateless API/MCP suites (BFCL, MCP-Atlas), non-conversational app sandboxes (AppWorld), or non-MCP domain simulators (τ-bench / τ²-bench) (Table 1), Thinkingbox unifies MCP tool servers, on-policy user dialogue, collateral side-effect checks, and N=20 reliability in one training-ready sandbox.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The main leaderboard (Tables 4 & 11) evaluates 12 proprietary and open-weight models (plus Qwen3-8B and MiniMax-M2.5 in Table 11) under identical prompts, policies, MCP tools, and executable checks at `N=20` isolated trials per task (~10,140 trials/model).

- **Pinned inference & simulator parameters (Tables 9–10):** API agents run at `temperature=1.0`, `reasoning_effort=medium`, `max_completion_tokens=4096`, `top_p=1.0`, and 600 s timeout; local Qwen models run via vLLM (65k context, `qwen3`/`qwen3_coder` parsers). Both the simulated user (`T=0.3`) and the 30-task binary response judge (`T=0.0`) are pinned to `GPT-5.4-mini` (non-reasoning). Note that `o3-pro` excludes 636 harness-error trials.
- **Deterministic failure attribution:** Table 5 assigns each failed trace to one mutually exclusive observable signature: Tool Usage / error recovery (77.5% avg), Wrong State Update (12.1%), Incomplete User Resolution (7.9%), or No State-Changing Action (2.5%).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 4 & 11: Micro-averaged pass@1 (%), strict 20/20 pass^20 (%), and at-least-once pass@20 (%) across all 507 Thinkingbox-bench tasks (5 domains, N=20 trials/task, T=1.0, medium reasoning, GPT-5.4-mini user simulator).

| System / Model | pass@1 (%) | pass^20 (%) | pass@20 (%) | Auto Ins. (%) |
|---|---|---|---|---|
| GPT-5.4 | 65.36% | 25.25% | 91.12% | 62.65% |
| Claude Sonnet 4.6 | 58.45% | 20.12% | 88.56% | 58.20% |
| GPT-5.2 | 46.28% | 8.68% | 84.81% | 22.40% |
| DeepSeek-V4-Pro | 43.26% | 3.55% | 84.62% | 29.65% |
| Claude Opus 4.6 | 37.91% | 13.81% | 70.02% | 14.65% |
| Kimi-K2.6 | 37.66% | 3.16% | 84.22% | 24.50% |
| GLM-5.1 | 33.19% | 2.76% | 69.82% | 25.70% |
| Qwen3.6-27B | 32.94% | 2.37% | 78.50% | 29.00% |
| o3-pro | 20.60% | 1.65% | 61.54% | 2.96% |
| Grok-4.3 | 14.38% | 0.00% | 45.96% | 2.60% |
| Qwen3.5-9B | 5.41% | 0.03% | 30.77% | 0.45% |
| Mistral-Large-3 | 4.66% | 0.00% | 25.44% | 1.30% |

Source: [Table 4 & Table 11; Table 5 and Table 12](https://arxiv.org/html/2608.19741v1).

- **What the comparison supports:** `GPT-5.4` discovers a valid solution at least once on 91.12% of tasks (`pass@20`) and achieves **65.36%** `pass@1`, yet passes all 20 independent attempts on only **25.25%** (`pass^20`, 128/507 tasks); `Claude Sonnet 4.6` follows at 58.45% `pass@1` / 20.12% `pass^20`. Open-weight models show an even starker reliability cliff: `DeepSeek-V4-Pro` (43.26% `pass@1`, 84.62% `pass@20`) and `Kimi-K2.6` (37.66%, 84.22%) collapse to 3.55% and 3.16% on `pass^20`.
- **Domain asymmetry & recovery failure:** Auto insurance (~23% mean) is far harder than retail (~52%) and exposes abrupt model-specific cliffs—`Claude Opus 4.6` scores 74.90% on retail but just 14.65% on auto insurance (Table 4). Table 5 shows 77.5% of failures stem from failing to recover after tool errors or failed preconditions (89.6% for GPT-5.4), while 12.1% commit wrong state mutations despite error-free tool returns (27.8% for o3-pro).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores measure repeated-trial reliability at `temperature=1.0` and medium reasoning effort against a single simulated user inside synthetic single-actor business worlds, and do not directly equate to low-temperature production reliability.

- **Limitations & confounders:** First, fixing agent sampling at `T=1.0` and `medium` reasoning effort magnifies variance in `pass^20` relative to greedy/low-temperature deployment. Second, pinning `GPT-5.4-mini` as both simulated user and 30-task response judge creates potential same-family alignment favoring OpenAI's `GPT-5.4`. Third, `o3-pro` excludes 636 harness-error trials (altering denominators), and `Qwen3.5-9B` reports 5.41% in Table 4 vs. 5.84% in Table 11. Fourth, backends lack concurrent background actors or network-fault races.
- **Remaining gap & next control:** Future evaluations should pair `T=0.0` vs. `T=1.0` reliability sweeps with cross-family user simulators and benchmark RL-trained policies on held-out business domains.
<!-- EVIDENCE:limitations:END -->
