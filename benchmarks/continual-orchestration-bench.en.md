# Continual Orchestration Bench: Benchmarking Continual Learning in Orchestration Agents

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.00604v1)<br>
> **Compact-ICL (Claude Sonnet 5) — Mean Reward (Stream 1 / 2): 0.54 / 0.66** (best deployable method (+26% / +30% norm. gain)); **Privileged Retrieval Control (Claude Sonnet 5) — Mean Reward (Stream 1 / 2): 0.71 / 0.76** (privileged positive control (+53% / +51% norm. gain))<br>
> <sub>Table 3 (Claude Sonnet 5 efficiency-weighted mean reward and normalized gain across 64-episode Stream 1 and Stream 2, single run, deterministic final-state assertions). <em>Deployable memory methods close at most 30% of headroom on Sonnet 5, trail Stateless on GPT-5.6 Terra (0.443 vs. 0.452), and fail to recover pre-shock reward within 8 post-shock episodes.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](continual-orchestration-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/continual-orchestration-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | Evaluates whether enterprise orchestration agents can reuse experience across 128 recurring cross-service episodes (8 workflow families, 18 MCP services, 226 tools) while adapting to unannounced organizational Policy A-to-B shocks under deterministic final-state assertions and reference-call efficiency reward. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Policy and rule compliance` · `Enterprise workflows and CRM` · `Workplace automation` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.00604v1) · [📊 Results JSON](../data/results/continual-orchestration-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/adc4789e903fc171bdc431f46cbc215540efd26c) |
| **Related Benchmarks** | [ORGWorld](orgworld.en.md) · [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [CloudGym](cloudgym.en.md) · [EnterpriseSim](enterprisesim.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/continual-orchestration-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/continual-orchestration-bench-light.svg" />
  <img alt="Continual Orchestration Bench primary-track score comparison chart (Stream 1 Mean Reward (0–1))" src="../assets/charts/continual-orchestration-bench-light.svg" width="100%" />
</picture>

<sub>Stream 1 Mean Reward (0–1) · 13 recorded entries · 2 backbone models · Best recorded: 0.71 (Privileged Retrieval (Positive Control) / Claude Sonnet 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/continual-orchestration-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, eight enterprise workflow families and Policy A-to-B shock construction, 128-episode deterministic validation, evaluation metrics (strict success, calls/reference, composite reward, normalized gain), Tables 1–9 (both streams plus GPT-5.6 Terra ablation), Limitations, and Appendix H reproducibility plan; repository release is scheduled before the NeurIPS workshop presentation. No experiment reproduction.

[arXiv:2612.00604v1](https://arxiv.org/html/2612.00604v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Continual Orchestration Bench shifts multi-service enterprise orchestration evaluation from one-off workflow completion to whether an agent can reuse prior experience across recurring cross-team requests while detecting unannounced organizational policy shocks that invalidate memorized procedures.

- **Fixed MCP tool catalog under unannounced policy shocks:** Extending AutomationBench's mutable worlds and final-state assertions, the benchmark defines 8 canonical cross-service workflow families (stale invoice cleanup, refund processing, calendar conflict, annual review, CSAT follow-up, churn-risk analysis, event registration consent, GDPR scoped legal holds) arranged into two 64-episode streams (Stream 1: 14 MCP services / 171 tools; Stream 2: 18 services / 226 tools across QuickBooks, Salesforce, Gmail, Slack, DocuSign, Jira, etc.). Each stream interleaves 32 Policy A episodes before abruptly switching to matched Policy B rules at episode 33 without changing user goals, schemas, or tool APIs; permissive tools execute obsolete Policy A actions without error, so only final-state assertions catch stale replay.
- **Deterministic dual validation and reference-call reward:** All 128 episodes start from fresh worlds compiled deterministically and verified via positive trajectories plus negative stale-replay failure checks. A frozen hand-engineered reference controller sets per-episode call cost `c_ref` to score `r_t = y_t * min(1, c_ref / c_t)`, rewarding both strict correctness and tool-call efficiency without incentivizing unsafe policy-reading shortcuts.
- **Compared to prior benchmarks:** Unlike independent-episode enterprise suites (AutomationBench, EnterpriseOps-Gym, EnterpriseSim) or interface-drift suites (DynamicMCPBench, MCPEvol-Bench), this benchmark holds tool schemas fixed while isolating longitudinal orchestration efficiency gains and post-shock adaptation under executable final-state grading.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Each method processes a 64-episode stream sequentially on a frozen backbone and fixed tool catalog (fresh world and context every episode, capped at 50 turns and 15,000 output tokens/turn), receiving only identical sparse post-episode feedback (strict-success bit plus coarse failure category, never failed assertions or gold trajectories).

- **Four evaluated memory regimes plus positive control:** Using `Claude Sonnet 5` (Bedrock Converse API) across Streams 1 and 2, experiments compare `Stateless` (no cross-episode memory), `Compact-ICL` (bounded FIFO compact episode summaries), `Mem0` (Amazon Titan Text Embeddings v2 retrieval with Sonnet 5 note consolidation), and a `Privileged Retrieval` positive control that uses hidden family-and-policy labels to surface the shortest prior strict-successful transcript for that exact regime.
- **Normalized gain and cross-backbone ablation:** Normalized gain divides mean reward gain over `Stateless` by remaining headroom `1 - r_stateless`. Appendix Table 9 replicates Stream 1 on `GPT-5.6 Terra` and adds full-transcript `Full-ICL` to separate memory-method behavior from model-specific context utilization.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Claude Sonnet 5 strict success (of 64), Calls/reference on strict successes, mean reward (0–1), and normalized gain (%) across Stream 1 (171 tools) and Stream 2 (226 tools), single run per method.

| System / Model | S1 Strict Success | S1 Calls / Ref | S1 Mean Reward | S1 Norm. Gain (%) | S2 Strict Success | S2 Mean Reward | S2 Norm. Gain (%) |
|---|---|---|---|---|---|---|---|
| Stateless (Sonnet 5) | 43/64 | 2.04 | 0.38 | 0 | 48/64 | 0.52 | 0 |
| Compact-ICL (Sonnet 5) | 54/64 | 1.68 | 0.54 | 26 | 54/64 | 0.66 | 30 |
| Mem0 (Sonnet 5) | 46/64 | 1.51 | 0.49 | 18 | 51/64 | 0.58 | 14 |
| Privileged Retrieval (Control) | 52/64 | 1.16 | 0.71 | 53 | 57/64 | 0.76 | 51 |

Source: [Table 3; Tables 6, 7, and 9](https://arxiv.org/html/2612.00604v1).

- **What the comparison supports:** Practical memory methods (`Compact-ICL` and `Mem0`) close at most 26%–30% of the headroom above `Stateless` (mean reward 0.49–0.66), whereas `Privileged Retrieval` closes 51%–53% (reward 0.71–0.76, trimming calls to 1.15–1.16× reference), showing current models can exploit relevant trajectories once retrieved while autonomous selection and preservation remain weak.
- **Policy-shock drop and model sensitivity:** After the episode-33 policy shock, even policy-aware `Privileged Retrieval` plunges on Stream 1 from 0.96 rolling reward to 0.45 (recovering only to 0.61 over B5–B8) due to cold start, while `Mem0`'s lossy note consolidation fails all 16 stale-invoice episodes (0/16). On `GPT-5.6 Terra` (Table 9), both `Compact-ICL` (0.443) and `Mem0` (0.443) underperform `Stateless` (0.452, gain -0.008), while only `Full-ICL` (0.613) and `Privileged Retrieval` (0.770) improve reward.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores reflect single-run streams under fixed tool schemas, immediate noiseless sparse feedback, and simultaneous one-shot policy shocks, and do not directly estimate deployment gains under delayed feedback, gradual drift, or changing APIs.

- **Limitations & confounders:** First, every method runs once per 64-episode stream with no confidence intervals over sampling, stream ordering, or shock timing, and `GPT-5.6 Terra` / `Full-ICL` are tested only on Stream 1. Second, all four families flip simultaneously at episode 33 with an eight-episode recovery horizon, leaving stale-memory interference partially confounded with Policy B intrinsic difficulty. Third, real deployments rarely obtain immediate accurate strict-success feedback, and public code release is still pending prior to the workshop.
- **Remaining gap & next control:** Future controls should add repeated runs, Policy-B-only and reset-at-shock baselines, delayed/noisy feedback regimes, staggered or gradual policy drift, and joint tool-schema evolution.
<!-- EVIDENCE:limitations:END -->
