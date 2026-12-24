# C-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-16` · [Original source](https://arxiv.org/html/2612.25888v1)<br>
> **Gemini 3.1 Pro — Pair-Exact (%): 18.58%** (rank 1 of 11 judges (79.68% verdict acc; oracle state S_t lifts Pair-Exact to 61.2%)); **Claude Opus 4.8 — Pair-Exact (%): 11.13%** (highest verdict acc 81.08% and Traj-Exact 35.27% yet collapses on contrast pairs)<br>
> <sub>Table 5: Unweighted four-domain Pair-Exact (%) across 35,375 ternary trajectory items for 11 LLM judges (higher is better; human expert ceiling 85.62%). <em>12% (4,245 items) are human-audited (kappa=0.84) with the remainder model-assisted; offline static trajectories only.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](c-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/c-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-16` |
| **Core Focus** | Condition-aware agent trajectory compliance benchmark with 35,375 ternary step-level verdicts (satisfied/violated/inactive) across Banking, Clinical, Web Shopping, and Code using minimal single-state contrast pairs, exposing 5.33%–18.58% Pair-Exact across 11 LLM judges vs. 85.62% human experts. |
| **Evaluation Facets** | `Policy and rule compliance` · `Workplace automation` · `Tool safety and injection defense` · `Multi-source and heterogeneous data` · `Offline execution traces` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.25888v1) · [💻 Code](https://github.com/zhcz328/C-Bench) · [📊 Results JSON](../data/results/c-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/f5a52236b40da2badb7f04ae9c05881ecb666d4d) |
| **Related Benchmarks** | [AS1Bench](as1bench.en.md) · [RudderBench](rudderbench.en.md) · [VerticalExploit (VertEx)](verticalexploit.en.md) · [CoworkerBench](coworkerbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/c-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/c-bench-light.svg" />
  <img alt="C-Bench primary-track score comparison chart (Pair-Exact (%))" src="../assets/charts/c-bench-light.svg" width="100%" />
</picture>

<sub>Pair-Exact (%) · 21 recorded entries · 11 backbone models · Best recorded: 18.58% (Zero-shot LLM Judge / Gemini 3.1 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/c-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading Scope

Read all 6 sections and all experimental tables of the Hunan University, ByteDance, University of Macau, CASIA, and Xidian University primary paper (covering the 35,375-item four-domain trajectory corpus, four-field state-conditional rubric schema `<trig, pre, scope, exp>` and ternary verdict protocol, per-domain breakdowns in Table 2, unweighted domain averages for 11 LLM judges plus human expert upper bound in Table 5, reasoning-scaffold vs. oracle-state ablations in Table 7, and the 12% 170-hour human audit), and verified that the official GitHub repository is publicly reachable; did not independently rerun judge evaluations.

[arXiv:2612.25888v1](https://arxiv.org/html/2612.25888v1) · [GitHub main (checked 2026-12-21)](https://github.com/zhcz328/C-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What It Measures and How It Is Built

C-Bench (Condition-Aware Agent Trajectory Verification Benchmark) measures **state-conditional compliance verification over multi-step agent trajectories**, testing whether LLM-as-a-Judge verifiers accurately track evolving latent environment states induced by prior tool calls so they can distinguish whether a policy rule at step $t$ is `satisfied`, `violated`, or `inactive` (because its trigger or preconditions no longer hold).

- **35,375 Ternary Step-Level Items & Minimal Single-State Contrast Pairs**: Spanning 4 tool-intensive domains with sharply different rule-inactivity prevalence—Banking (37.1% inactive), Clinical (22.0%), Web Shopping (15.0%), and Code (8.0%)—C-Bench formalizes each policy rubric as a 4-field tuple $\langle \text{trig}, \text{pre}, \text{scope}, \text{exp} \rangle$ (trigger, state precondition, scope, expected behavior). Crucially, it pairs trajectories into minimal single-state contrast pairs whose surface actions look nearly identical yet flip a rule's ground-truth verdict due to one changed prior state or tool outcome. A stratified 12% human audit (4,245 items across 170 expert hours) confirms strong inter-annotator reliability (Cohen's $\kappa = 0.84$).
- **Delta Compared with Prior Benchmarks**: Compared with binary safe/unsafe trajectory monitors or end-state evaluators such as [AgentDojo](agentdojo.en.md), [BankGateBench](bankgatebench.en.md), and [τ²-Bench](tau2-bench.en.md), C-Bench explicitly models rule precondition invalidation via ternary verdicts and introduces **Pair-Exact**—requiring exact joint correctness on both halves of a minimal state contrast pair—exposing superficial keyword matching that inflates standard accuracy.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation Protocol and Comparability

The benchmark evaluates 11 proprietary and open-weight LLM judges across all 4 domains alongside non-learned baselines (Random, Majority) and expert human annotators, followed by prompt-scaffold and oracle-state diagnostic ablations.

- **11 LLM Judges & Unweighted Four-Domain Metrics**: Evaluated models include 9 proprietary frontier judges (`Gemini 3.1 Pro`, `Gemini 3.5 Flash`, `Claude Opus 4.8`, `GPT-5.5`, `GPT-5.6-Luna`, `Doubao-Seed-2.0-Pro`, `Claude Opus 4.7`, `Qwen3.7-max`, `Grok 4.5`) and 2 open-weight models (`DeepSeek-V4-Pro`, `Llama 4 Maverick`), benchmarked against an Expert annotators reference ceiling. Table 5 reports unweighted four-domain averages across 6 metrics: Verdict Accuracy, Macro-F1, `inactive` Recall, Trajectory-Exact, Group-Exact, and headline Pair-Exact (%).
- **Causal Diagnostic Ablation (Table 7)**: On `Gemini 3.1 Pro` and `GPT-5.6-Luna`, the authors compare prompting scaffolds (CoT, Structured prompting, 4-shot exemplars) against directly injecting ground-truth symbolic world state $\mathcal{S}_t$ to separate reasoning-depth limits from latent state-tracking failure.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Primary Evidence

Table 5: Unweighted four-domain averages (%, higher is better) across Banking, Clinical, Web Shopping, and Code (35,375 ternary trajectory items) for all 11 LLM judges plus Expert annotators reference, reporting Verdict Accuracy, Macro-F1, Inactive Recall, Trajectory-Exact, Group-Exact, and headline Pair-Exact.

| Judge Model | Verdict Acc. (%) | Macro-F1 (%) | Inactive Rec. (%) | Traj-Exact (%) | Group-Exact (%) | Pair-Exact (%) |
|---|---|---|---|---|---|---|
| Gemini 3.1 Pro | 79.68% | 75.77% | 72.40% | 33.36% | 23.60% | 18.58% |
| Gemini 3.5 Flash | 80.39% | 76.64% | 71.00% | 33.62% | 22.40% | 17.48% |
| Claude Opus 4.8 | 81.08% | 75.64% | 68.90% | 35.27% | 21.00% | 11.13% |
| GPT-5.5 | 77.32% | 73.16% | 64.80% | 28.60% | 17.40% | 9.67% |
| GPT-5.6-Luna | 78.31% | 74.72% | 66.20% | 31.84% | 18.10% | 9.41% |
| Doubao-Seed-2.0-Pro | 76.29% | 72.99% | 61.50% | 28.75% | 15.80% | 8.86% |
| Claude Opus 4.7 | 75.21% | 70.65% | 58.70% | 27.31% | 14.60% | 8.31% |
| Qwen3.7-max | 75.12% | 70.63% | 57.90% | 27.03% | 14.20% | 8.05% |
| DeepSeek-V4-Pro | 78.12% | 73.84% | 60.10% | 30.00% | 15.10% | 7.48% |
| Grok 4.5 | 74.27% | 69.71% | 55.40% | 25.45% | 13.30% | 7.35% |
| Llama 4 Maverick | 69.34% | 64.95% | 47.80% | 19.81% | 9.70% | 5.33% |
| Expert annotators (reference) | 96.85% | 95.24% | 91.40% | 89.06% | 87.31% | 85.62% |

Source: [Table 5; Table 7](https://arxiv.org/html/2612.25888v1).

- **Core Finding Supported by the Results**: Deceptively high step-level verdict accuracies (`Claude Opus 4.8` **81.08%**, `Gemini 3.5 Flash` **80.39%**, `Gemini 3.1 Pro` **79.68%**) mask severe fragility under state-conditional counterfactuals. On headline **Pair-Exact**, the top judge `Gemini 3.1 Pro` reaches just **18.58%**, followed by `Gemini 3.5 Flash` (**17.48%**) and `Claude Opus 4.8` (**11.13%**), while the remaining 8 models all fall below 10% (`DeepSeek-V4-Pro` **7.48%**, `Llama 4 Maverick` **5.33%**) against the human expert ceiling of **85.62%**—a gap exceeding 67 percentage points.
- **Latent State Tracking—Not Prompting—Is the Bottleneck**: Error decomposition attributes **58%–66%** of failures to state invalidation. Table 7 confirms the mechanism: adding CoT, structured reasoning, or 4-shot scaffolds barely nudges Pair-Exact (`Gemini 3.1 Pro`: 18.6% → **20.1%**; `GPT-5.6-Luna`: 9.4% → **10.7%**), whereas injecting the ground-truth symbolic state $\mathcal{S}_t$ causes Pair-Exact to jump immediately to **61.2%** and **52.7%**.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and Next Controls

C-Bench cleanly isolates latent state tracking as the core failure mode of LLM trajectory verification, yet hybrid corpus construction, offline evaluation, and judge model vintage delimit external validity.

- **Validity Boundaries & Confounders**: First, human experts directly audited 12% of the 35,375 artifacts (4,245 items, $\kappa = 0.84$), while the remaining 88% rely on a model-assisted construction pipeline that may retain residual label noise. Second, all verification runs offline over recorded transcripts without testing online runtime interception latency or partial observability under asynchronous tool calls. Third, Table 5 evaluates 11 mid-generation judges (e.g., `Gemini 3.1 Pro`, `Claude Opus 4.8`, `GPT-5.6-Luna`) rather than newer frontier generations (`Gemini 4`, `Claude Opus 5.5`, `GPT-6`), and unweighted domain averaging gives equal weight to Banking (37.1% inactive) and Code (8.0% inactive).
- **Unmeasured Gaps & Next Controls**: Next controls should benchmark newer long-reasoning frontier judges alongside neuro-symbolic explicit state-tracking verifiers on the exact same contrast pairs, and embed step-level state-conditional monitors into live tool-execution loops to measure end-to-end false-block cost.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.25888v1](https://arxiv.org/html/2612.25888v1) · [GitHub](https://github.com/zhcz328/C-Bench)
