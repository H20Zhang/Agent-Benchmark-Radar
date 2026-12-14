# MS-Eval: Benchmarking Sub-Agent Delegation and Orchestration in MCP-Intensive Working Scenarios

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-10-16` · [Original source](https://arxiv.org/html/2610.22869v1)<br>
> **GLM-5.3 (MAD-SAE Spec) — MAD-SAE Quality (MSQ): 24.6%** (best practical model (F1_hit 51.1%)); **Qwen-3.8-Max (MAD-SAE Spec) — MAD-SAE Quality (MSQ): 22.7%** (second-best practical model (ΔSR +10.2 pp))<br>
> <sub>Table 1(b) across 8 frontier models under MAD-SAE (Spec) on 166 MS-Eval MCP-intensive tasks in the controlled Kimi-Code harness reporting MSQ (%), with Table 1(a) Oracle reference. <em>Even the golden-prior Oracle reference reaches only 39.1% MSQ; all runs use the controlled Kimi-Code harness rather than vendor-native harnesses.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ms-eval.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ms-eval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-10-16` |
| **Core Focus** | Benchmarks Main-Agent Delegation and Sub-Agent Execution (MAD-SAE) on 166 tasks from Toolathlon-Gym across eight MCP-intensive work domains (89 delegation-needed, 77 no-need) with golden delegation priors in a controlled Kimi-Code harness, scoring delegation appropriateness and net performance/efficiency/cost utility over Single-Agent via the MSQ index. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Enterprise workflows and CRM` · `Workplace automation` · `Multi-step API composition` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2610.22869v1) · [💻 Code](https://github.com/LINs-lab/MS-Eval) · [📊 Results JSON](../data/results/ms-eval.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/54a99df071dfd2b6880e3ed75d6c3c578283d54d) |
| **Related Benchmarks** | [SmartGridBench](smartgridbench.en.md) · [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [Context2Agent Bench](context2agent-bench.en.md) · [FrontierCowork](frontiercowork.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ms-eval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ms-eval-light.svg" />
  <img alt="MS-Eval primary-track score comparison chart (MAD-SAE Quality MSQ (%))" src="../assets/charts/ms-eval-light.svg" width="100%" />
</picture>

<sub>MAD-SAE Quality MSQ (%) · 20 recorded entries · 7 backbone models · Best recorded: 24.6% (MAD-SAE (Spec · Kimi-Code) / GLM-5.3) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ms-eval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper MAD-SAE definition and four variants, 166-task golden delegation prior curation, controlled Kimi-Code harness, MSQ metric equations, and Tables 1–10 (variant comparison, 8-model Spec leaderboard, pricing, and beneficial/adverse case taxonomy); verified the official GitHub repository responds online. No re-execution.

[arXiv:2610.22869v1](https://arxiv.org/html/2610.22869v1) · [Official code and evaluation kit](https://github.com/LINs-lab/MS-Eval)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

MS-Eval evaluates the widely deployed yet rarely quantified **Main-Agent Delegation and Sub-Agent Execution (MAD-SAE)** paradigm used across Claude Code, Codex, Cursor, and Kimi-Code—testing whether hierarchical parallel delegation yields net gains or pure overhead over a monolithic Single-Agent (SA) in MCP-intensive work.

- **166 MCP-intensive tasks with golden delegation priors:** Curated and criteria-aligned from Toolathlon-Gym's local MCP servers and databases across eight work domains (LMS, Enterprise Data Warehouse, E-Commerce, Stock Market, Video Platform, Railway System, Academic Research, Food & Catering), every task carries a golden delegation plan specifying parallel waves, read-only vs. writable sub-agent types, and subtask scopes, partitioning the suite into **89 `D_need`** and **77 `D_no-need`** tasks.
- **Compared to prior MAS benchmarks & MSQ:** Relative to accuracy-only suites like MultiAgentBench or short-horizon MAS comparisons, MS-Eval measures **Delegation Appropriateness**—Under-Delegation Rate (`UDR`), Over-Delegation Rate (`ODR`), and wave-bounded maximum bipartite matching `F1_hit` over 24 functional tags—paired with normalized **Orchestration Utilities** over a matched Single-Agent baseline (`U_p` success rate, `U_e` critical steps, `U_c` API cost, where `50%` denotes SA parity), unified as `MSQ = F1_hit × (U_p + U_e + U_c) / 3`.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All runs execute autonomously inside a controlled Kimi-Code harness with built-in skills and host terminals disabled (task-scoped terminal access runs via a mock MCP server), giving every main agent and isolated sub-agent a 128K context window, 100-step limit, 7,200s wall-clock cap, up to 128 concurrent `AgentSwarm` workers, and a 6-repeat loop breaker.

- **Four MAD-SAE variants & 8-model Spec comparison:** Table 1(a) compares `Gen` (generic Planner/Explorer/Coder), `Spec` (domain-specialized 4 read-only + 2 writable experts + Planner), `Plan-1st` (mandatory upfront planning), and golden-prior `Oracle` on DeepSeek-V4-Flash-0731. Table 1(b) and Table 6 evaluate eight models (six open-source: GLM-5.3, Qwen-3.8-Max, DeepSeek-V4-Flash-0731, Kimi-K3, GLM-5.3-Flash, MiniMax-M3; two closed-source: GPT-5.6-Sol, Claude-Sonnet-5) under `Spec` against matched Single-Agent runs, computing task success via Toolathlon-Gym verifiers, `U_c` from official API pricing (Table 3), and `F1_hit` via DeepSeek-V4.1-Flash 24-label tagging.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1(b): Model comparison under MAD-SAE (Spec) on 166 MS-Eval MCP-intensive tasks reporting Under-Delegation Rate (UDR↓), Over-Delegation Rate (ODR↓), Sub-agent Hit F1_hit (↑), mean Orchestration Utility Avg. (↑), and MSQ (↑).

| System / Model | UDR↓ | ODR↓ | F1_hit↑ | OU Avg.↑ | MSQ↑ |
|---|---|---|---|---|---|
| GLM-5.3 | 8.9% | 64.9% | 51.1% | 48.0% | 24.6% |
| Qwen-3.8-Max | 15.7% | 59.7% | 47.6% | 47.6% | 22.7% |
| DeepSeek-V4-Flash-0731 | 16.8% | 57.1% | 47.4% | 43.8% | 20.8% |
| Kimi-K3 | 50.5% | 16.8% | 34.1% | 52.6% | 17.9% |
| GLM-5.3-Flash | 26.9% | 50.6% | 37.0% | 45.8% | 16.9% |
| GPT-5.6-Sol | 7.8% | 93.5% | 41.0% | 38.0% | 15.6% |
| Claude-Sonnet-5 | 39.3% | 29.8% | 31.4% | 42.3% | 13.2% |
| MiniMax-M3 | 79.7% | 9.0% | 15.5% | 41.0% | 6.3% |

Source: [Table 1(b) (Model Comparison with Spec) & Table 1(a) / Table 6](https://arxiv.org/html/2610.22869v1).

- **What the comparison supports:** Among MAD-SAE variants on DeepSeek-V4-Flash-0731 (Table 1a), domain specialization (`Spec`, 20.8% MSQ) beats overly conservative `Gen` (11.6%, UDR 52.8%) and over-delegating `Plan-1st` (17.6%, ODR 61.0%); even golden-prior `Oracle` tops out at **39.1% MSQ** (`U_p 49.6%`, `U_e 53.5%`, `U_c 23.6%`), exposing an inherent cost-for-efficiency trade-off. Across eight models under `Spec` (Table 1b), open-source models sweep the top five slots: GLM-5.3 leads at 24.6% MSQ (`F1_hit 51.1%`), followed by Qwen-3.8-Max (22.7%, `ΔSR +10.2 pp`), while Kimi-K3 (17.9%) is the only system beating Single-Agent simultaneously on performance (`56.4%`), efficiency (`50.3%`), and cost (`50.9%`, -$0.4/task with `+10.2 pp` SR).
- **Closed-source double penalty & failure anatomy:** Both closed models incur negative orchestration utility in this setup: GPT-5.6-Sol triggers an extreme **93.5% ODR**, adding +$4.2/task while slashing full-suite SR by **-21.7 pp** (15.6% MSQ); Claude-Sonnet-5 loses -4.2 pp SR (13.2% MSQ). Across 1,328 paired runs (625 beneficial vs. 703 adverse, Tables 5–6), 48.8% (305) of beneficial outcomes still come from Main-Agent-Only runs, genuine sub-agent wins come from Context Offloading (148) and Delegated Parallelism (129), and adverse regressions stem mainly from Unnecessary Delegation (124) and Delegated Failure Propagation (>50% of Success-to-Failure flips).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MS-Eval provides the first rigorous controlled quantification of sub-agent delegation quality and orchestration payoff over Single-Agent baselines, yet its findings are tightly coupled to one harness and pricing schedule.

- **Limitations & confounders:** First, all models run inside a modified Kimi-Code harness with unified prompts, leaving open whether GPT-5.6-Sol (93.5% ODR, -21.7 pp SR) and Claude-Sonnet-5 (-4.2 pp SR) behave similarly inside their native Codex and Claude Code harnesses. Second, the closed-source cohort includes only two models, and `U_c` is sensitive to official API pricing tiers (Table 3). Third, `F1_hit` relies on a single LLM tagger (DeepSeek-V4.1-Flash across 24 labels), and Table 6 reports `ΔSR` without printing raw absolute SA success rates per model. Fourth, 48.8% of beneficial Spec cases finish Main-Agent-Only, indicating prompt-induced single-agent shifts confound pure delegation gains.
- **Remaining gap & next control:** Future evaluations should cross-validate native harnesses (Claude Code, Codex, Cursor), publish absolute SA and MAD-SAE success rates alongside token-normalized cost metrics, and decouple prompt-shaping effects from true parallel sub-agent execution.
<!-- EVIDENCE:limitations:END -->
