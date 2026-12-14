# DynamicMCPBench: A Trace-Grounded, Effect-Scored Benchmark for LLM Agents over Live MCP Servers

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-07-10` · [Original source](https://arxiv.org/html/2607.20531v1)<br>
> **qwen3.7-max (API) — Tier-1 Effect pass^3: 51.2%** (best overall & API (p@1 58.9%)); **qwen3.6-35b (local) — Tier-1 Effect pass^3: 48.5%** (best local open-weight (p@1 55.5%))<br>
> <sub>Tables 2 & 4 across 24 API and local models on the 750-task 15-category balanced slice (121 MCP servers, deterministic replay, Tier-1 effect scoring) under pass^3 (%) and p@1 (%). <em>31% of tasks are solved by no model and 5+ tool chains drop to 13% mean pass^3; Tier-1 deterministic scoring is a conservative lower bound (95% precision on passes).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dynamicmcpbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dynamicmcpbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-07-10` |
| **Core Focus** | A reusable forward-generated MCP benchmark framework that distills live successful trajectories over 121 MCP servers into path-agnostic effect checkpoints, forbidden minefields, and partial orders (1,845-task corpus, 750-task balanced 15-category slice), scoring 24 API and local models with deterministic replay under pass^3. |
| **Evaluation Facets** | `Function and API calling` · `MCP and multi-tool orchestration` · `Multi-step API composition` · `Tool safety and injection defense` · `Web and live search` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2607.20531v1) · [📦 Data](https://huggingface.co/datasets/TokenWasteGroup/DynamicMCPBench) · [📊 Results JSON](../data/results/dynamicmcpbench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/7416308123460043a107d884e89964b9211b2d31) |
| **Related Benchmarks** | [GraphToolBench](graphtoolbench.en.md) · [EnterpriseSim](enterprisesim.en.md) · [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [MCP-Atlas](mcp-atlas.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dynamicmcpbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dynamicmcpbench-light.svg" />
  <img alt="DynamicMCPBench primary-track score comparison chart (Tier-1 Effect pass^3 (%))" src="../assets/charts/dynamicmcpbench-light.svg" width="100%" />
</picture>

<sub>Tier-1 Effect pass^3 (%) · 48 recorded entries · 23 backbone models · Best recorded: 51.2% (Direct Flat-Pool Loop (API) / Qwen3.7-Max) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dynamicmcpbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper forward trace-distillation design, Tier-1 deterministic effect scorer and Tier-2 equivalence judge, 750-run human audit (Gwet AC1=0.76), Tables 1–8 (24-model pass^3 and p@1 leaderboards, own-family check, distractor ablation, live-decay test), and Limitations; verified the Hugging Face dataset page responds online. No re-execution.

[arXiv:2607.20531v1](https://arxiv.org/html/2607.20531v1) · [Official Hugging Face dataset](https://huggingface.co/datasets/TokenWasteGroup/DynamicMCPBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

DynamicMCPBench addresses two structural failure modes of live MCP evaluation—stale natural-language reference answers and rigid gold tool lists that penalize valid alternative routes—by making the execution trace itself the benchmark primitive.

- **Forward exploration & path-agnostic effect distillation:** Starting from 121 live MCP servers (88% live-read, 12% sandboxed state-changing, 29% cross-server), a goal generator samples persona-varied user goals, an explorer agent solves them live across 2,051 trajectories, and a cross-family distiller (`T=0`) emits 1,845 task specs (tool-dependency depth 1–77, mean 5.2). Each spec strips tool names from the prompt and encodes **effect checkpoints** (tool-effect equivalence sets—16% accept 2 to 12 interchangeable tools—plus value-produced checks), forbidden destructive **minefields**, and causal partial orders.
- **Deterministic replay & empirical drift audit:** Candidates are graded under deterministic replay of each task's recorded world while a refresh check probes live server decay; Table 7 finds only 36% of 126 recorded calls reproduce identically live (33% drifted, 32% broken). Relative to fixed-snapshot suites like MCP-Atlas or mutation-based MCPEvol-Bench, DynamicMCPBench functions both as a rerunnable private-fleet diagnostic pipeline and a 15-category judge-free public benchmark.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Headline scores rely exclusively on deterministic **Tier-1 effect scoring** under **pass^3** (all three independent attempts must reproduce every required effect in valid partial order with zero minefield hits; an optional Tier-2 equivalence judge is excluded from headline scores and never reads the final answer).

- **750-task 15-category balanced slice across 24 models:** Eight API models and 16 single-H100 local models are evaluated on 50 tasks per category (neutral baselines, near-misses, cross-server complementary/alternative chains, recovery, look-alike minefields, and underspecified goals) using raw MCP descriptions and flat exposure of required tools plus 8 fixed distractors (half same-name tools on other servers), requiring 3.4k–25.7k prompt tokens (`>=32k` context; Tables 2 & 4).
- **Human validity & bias controls:** Annotators audited all 750 outputs of the top local model, finding 99% question validity (Gwet AC1=0.99), 0.76 grader agreement, and 95% precision on automatic passes—while reference answers were fully right only 79% of the time (confirming answer-grading would wrongly penalize ~1 in 5 tasks). Aggregate own-family authorship bias stays within +0.5 pp (Table 5), and server-attribution errors stay near floor at 0.2% (Table 6).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 2 & 4: Top 12 models (all 8 API models plus top 4 local models) on the 750-task balanced slice (121 MCP servers, deterministic replay, Tier-1 effect scoring) reporting pass^3 (%), 95% CI, single-attempt p@1 (%), and mean calls.

| System / Model | pass^3 (%) | 95% CI | p@1 (%) | Mean Calls |
|---|---|---|---|---|
| qwen3.7-max (API) | 51.2 | [47.6, 54.8] | 58.9 | 4.2 |
| glm-5.1 (API) | 50.3 | [46.7, 53.8] | 58.0 | 4.4 |
| qwen3.6-35b (local) | 48.5 | [45.0, 52.1] | 55.5 | 5.0 |
| deepseek-v4-pro (API) | 46.4 | [42.9, 50.0] | 57.8 | 4.8 |
| gemma4-31b (local) | 42.5 | [39.0, 46.1] | 45.3 | 3.7 |
| minimax-m3 (API) | 42.4 | [38.9, 46.0] | 53.6 | 3.9 |
| claude-haiku-4.5 (API) | 41.1 | [37.6, 44.6] | 46.5 | 3.7 |
| kimi-k2.6 (API) | 40.7 | [37.2, 44.2] | 51.4 | 4.2 |
| grok-4.3 (API) | 31.6 | [28.4, 35.0] | 38.2 | 3.5 |
| qwen3.5-4b (local) | 27.3 | [24.3, 30.6] | 32.3 | 4.0 |
| gpt-5.4-mini (API) | 25.7 | [22.7, 29.0] | 29.2 | 5.2 |
| granite-3b (local) | 22.5 | [19.7, 25.7] | 25.6 | 3.8 |

Source: [Table 2 (Full Leaderboard pass^3) & Table 4 (p@1 and Cost Profile)](https://arxiv.org/html/2607.20531v1).

- **What the comparison supports:** Across all 24 models, `pass^3` spans 7.2% (smollm3-3b) to 51.2% (qwen3.7-max), leaving **31% of all 750 tasks unsolved by any model** and only 2% solved by all. Local open-weight models compete directly with API models: qwen3.6-35b (48.5%) and gemma4-31b (42.5%) surpass several API entries, and qwen3.5-4b (27.3%) beats every 7–8B local baseline including specialized tool-calling models (xlam2-8b 19.5%, toolace2-8b 17.5%, hammer2.1-7b 9.7%).
- **Chain-length collapse & one-shot inflation:** Pooled over all 24 models, `pass^3` drops monotonically from 39% on short chains (1–2 tools) to 23% on medium chains (3–4) and **13% on long chains (5+)**, with cross-server alternative/complementary categories averaging ~14% vs. ~40% on single-tool traps. Table 4 also shows one-shot `p@1` overstates dependability by 7–11 pp among leading models (e.g., deepseek-v4-pro 57.8% vs. 46.4%, minimax-m3 53.6% vs. 42.4%).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

DynamicMCPBench establishes a rigorous trace-grounded paradigm for live MCP evaluation, but its headline scores are conservative lower bounds and its 24-model cohort omits several top proprietary flagships.

- **Limitations & confounders:** First, Tier-1 deterministic checking only accepts recorded effect equivalence sets, so valid unrecorded routes can be rejected (74% overall human agreement with 95% pass precision). Second, the 12% state-changing tasks are more fragile when required sandbox state (files or tables) is not provisioned at creation time. Third, reasonable clarifying questions are currently penalized as failures. Fourth, although mean own-family authorship delta is +0.5 pp, individual models exhibit large variance on own-family slices (Table 5: glm-5.1 +25.5 pp, gpt-5.4-mini +28.2 pp, minimax-m3 -19.0 pp). Fifth, the human audit covers only the top local model over mostly English public MCP servers.
- **Remaining gap & next control:** Future releases should snapshot per-task sandbox initial states at generation time, support legitimate clarification steps before distillation, and benchmark top proprietary reasoning flagships on the same 750-task slice.
<!-- EVIDENCE:limitations:END -->
