# LifeArcBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-16` · [Original source](https://arxiv.org/html/2612.26010v1)<br>
> **Gemini-4-Neon — Task Success Rate (%): 78.00%** (rank 1 of 12 models (78.50% Test-200, $0.31/episode)); **gpt-6.2-astra — Task Success Rate (%): 74.50%** (leads Interaction & Proactivity at 81.5% (3rd overall behind Gemini-4-Carbon 76.50%))<br>
> <sub>Tables 2 & 10: Task success rate (%) across all 600 consecutive LifeArcBench episodes (and 200 zero-overlap judge test episodes) for 12 frontier models. <em>Public code/data release is still pending as of v1, personas cover a Chinese 8-city ecosystem only, Stage-2 relies on a fine-tuned 4B judge, and Claude models are omitted.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](lifearcbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/lifearcbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-16` |
| **Core Focus** | Long-horizon personal everyday-life delegation benchmark spanning 600 consecutive episodes over 825 simulated days (10 personas, household memory growing 9.2K to 166.8K tokens, 5 transactional ledgers, 9,459 services, clock-triggered proactive events, and bidirectional authorization) evaluated across 12 frontier models. |
| **Evaluation Facets** | `Policy and rule compliance` · `Multi-turn user collaboration` · `Workplace automation` · `Multi-step API composition` · `Conversation and long histories` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.26010v1) · [📊 Results JSON](../data/results/lifearcbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/61e51d2ca6e27a69e2a9c3a6d88e17b057fec19c) |
| **Related Benchmarks** | [Context2Agent Bench](context2agent-bench.en.md) · [AτA](ataua.en.md) · [MultiVerse](multiverse.en.md) · [Thinkingbox](thinkingbox.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lifearcbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lifearcbench-light.svg" />
  <img alt="LifeArcBench primary-track score comparison chart (Task Success Rate (%))" src="../assets/charts/lifearcbench-light.svg" width="100%" />
</picture>

<sub>Task Success Rate (%) · 24 recorded entries · 12 backbone models · Best recorded: 78% (LifeArcBench Harness (full memory + tools) / Gemini 4 Neon) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/lifearcbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading Scope

Read all 7 sections and all appendix tables of the Ant Group primary paper (covering the capability comparison against long-memory and personal-agent benchmarks in Table 1, construction of 600 consecutive episodes across 10 personas and 825 simulated days, 5 transactional ledgers and 9,459-service catalog, two-stage deterministic code plus frozen option-judge calibration, main results for 12 frontier models in Table 2, and the 200-episode zero-overlap judge test audit in Table 10); the paper states code and data will be released but no public repository URL is live yet, so experiments were not independently rerun.

[arXiv:2612.26010v1](https://arxiv.org/html/2612.26010v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What It Measures and How It Is Built

LifeArcBench measures **long-horizon everyday life delegation for personal agents**—testing whether an assistant operating continuously across months and years can combine unprompted cross-episode memory recall, permission-bounded transactional tool execution, mid-flow authorization checks, and asynchronous clock-triggered proactive outreach.

- **600 Consecutive Episodes, 825 Simulated Days & 5 Transactional Ledgers**: Grounded across 8 Chinese cities, the benchmark builds 10 personas inside 5-member households evolving over 825 days and 600 consecutive episodes (290 single-turn, 234 multi-turn, and 76 clock-driven asynchronous proactive events) spanning 9 everyday service domains. The suite embeds 60 unprompted long-range recall triggers, 38 mid-flow re-confirmations, and 11 standing pre-authorizations on top of 5 transactional ledgers, a 9,459-service local catalog, and 7 physically read-only external connectors, while household memory grows continuously from 9.2K to **166.8K tokens**.
- **Delta Compared with Prior Benchmarks**: Compared with tool-free long-memory QA datasets ([LoCoMo](locomo.en.md), [LongMemEval](longmemeval.en.md)) or short-horizon stateful tool benchmarks without multi-month personal evolution and bidirectional authorization ([AppWorld](appworld.en.md), [τ-bench](tau-bench.en.md), [GAIA](gaia.en.md)), LifeArcBench unifies clock-triggered proactive events, growing household memory, executable ledgers, and physical permission boundaries on one continuous timeline, verified via a two-stage Stage-1 deterministic code + Stage-2 frozen `Qwen3.5-4B` option-judge harness.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation Protocol and Comparability

The main experiment evaluates 12 frontier proprietary and open-weight models across all 600 consecutive episodes, measuring overall task success, three capability dimensions, tool-step efficiency, per-episode API cost, and judge generalization on a zero-overlap holdout split.

- **12 Evaluated Models & Two-Stage Verification**: Evaluated models span `Gemini-4-Neon`, `Gemini-4-Carbon`, `gpt-6.2-astra`, `Gemini-4-Hydrogen`, `MiniMax-M4`, `gpt-6.2-sol`, `gpt-6-astra`, `Kimi-K3.1-Pro`, `Qwen4-Max`, `DeepSeek-V4.1-Flash-1017`, `GLM-5.3`, and `Ling-3.2-Flash`. Every model operates under the identical tool API, household memory stream, and event clock; Stage-1 deterministic code checks all ledger states and permission invariants while Stage-2 uses a frozen `Qwen3.5-4B` option-judge for open-ended dialogue and implicit preference verification (86.33% agreement / $\kappa = 0.6474$ on human Set A; 93.33% / $\kappa = 0.8334$ on Set B).
- **Zero-Overlap Judge Test Audit (Table 10)**: To check whether the fine-tuned 4B option-judge overfits training episodes or seen model families, Table 10 separates the 400 judge train/val episodes from 200 strictly zero-overlap test episodes (flagging each model as `seen` or `unseen` by the judge), demonstrating high rank stability (Kendall $\tau = 0.8485$).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Primary Evidence

Tables 2 and 10: Task success rate across all 600 consecutive LifeArcBench episodes (All, %) and the 200 zero-overlap judge test episodes (Test-200, %), alongside three capability dimension means (Demand & memory, Execution & permissions, Interaction & proactivity, %), average tool steps per episode, and standard list-price API cost (USD) for 12 frontier models.

| Model | All (600) (%) | Test-200 (%) | Demand & Mem (%) | Exec & Perm (%) | Interact & Proact (%) | Tool Steps | Std Cost ($) |
|---|---|---|---|---|---|---|---|
| Gemini-4-Neon | 78.00% | 78.50% | 64.1% | 85.6% | 72.3% | 30.0 | $0.31 |
| Gemini-4-Carbon | 76.50% | 76.00% | 64.7% | 84.7% | 69.6% | 32.1 | $0.63 |
| gpt-6.2-astra | 74.50% | 72.00% | 56.9% | 83.8% | 81.5% | 20.9 | $0.84 |
| Gemini-4-Hydrogen | 70.67% | 73.00% | 51.9% | 81.5% | 66.6% | 26.8 | $0.16 |
| MiniMax-M4 | 69.00% | 69.50% | 46.5% | 80.8% | 65.3% | 28.3 | $0.15 |
| gpt-6.2-sol | 64.00% | 64.50% | 51.1% | 70.2% | 64.6% | 26.8 | $0.28 |
| gpt-6-astra | 63.50% | 63.50% | 46.4% | 73.8% | 67.6% | 18.1 | $1.20 |
| Kimi-K3.1-Pro | 62.83% | 63.00% | 47.5% | 76.0% | 66.7% | 28.3 | $0.38 |
| Qwen4-Max | 61.67% | 66.00% | 40.2% | 74.4% | 66.7% | 21.8 | $0.24 |
| DeepSeek-V4.1-Flash-1017 | 59.17% | 57.00% | 38.8% | 70.5% | 63.3% | 26.3 | $0.06 |
| GLM-5.3 | 58.83% | 61.00% | 35.6% | 70.5% | 61.7% | 26.9 | $0.27 |
| Ling-3.2-Flash | 55.17% | 52.00% | 32.9% | 68.9% | 55.8% | 22.2 | $0.04 |

Source: [Table 2; Table 10](https://arxiv.org/html/2612.26010v1).

- **Core Finding Supported by the Results**: Frontier models cross 75% on multi-month everyday delegation yet still fall more than 20 percentage points short of dependable autonomy: `Gemini-4-Neon` ranks first at **78.00%** (**78.50%** on zero-overlap Test-200 at **$0.31**/episode), closely followed by `Gemini-4-Carbon` (**76.50%**, highest Demand & Memory at **64.7%**) and `gpt-6.2-astra` (**74.50%**, leading Interaction & Proactivity by a wide margin at **81.5%** in just 20.9 steps). In the lower-cost tier, `Gemini-4-Hydrogen` (**70.67%** at **$0.16**) and `MiniMax-M4` (**69.00%** at **$0.15**) anchor the cost-performance frontier.
- **Long-Horizon Demand & Memory Is the Primary Bottleneck**: Across all 12 models, Execution & Permissions scores stay relatively strong (68.9%–85.6%), whereas Demand & Memory drives the steepest spread—spanning over 31 percentage points from `Ling-3.2-Flash` (**32.9%**) to `Gemini-4-Carbon` (**64.7%**). Even the top two Gemini 4 models miss over a third of long-range implicit household preferences and unprompted constraints as context swells toward 166.8K tokens.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and Next Controls

LifeArcBench introduces a rich multi-year timeline and hybrid verifier for personal-agent delegation, yet pending artifact release, single-locale synthesis, and 4B-judge residual noise define its current boundaries.

- **Validity Boundaries & Confounders**: First, although the authors commit to releasing code and data, no public repository or dataset link is live as of `2026-12-21` (v1), preventing immediate third-party reproduction. Second, Stage-2 grading depends on a fine-tuned `Qwen3.5-4B` judge (86.33% / $\kappa = 0.6474$ on human Set A) trained/validated on 400 of the 600 episodes; while Table 10 shows Kendall $\tau = 0.8485$ on the 200 zero-overlap test episodes, individual models still exhibit noticeable shifts (`Qwen4-Max` +6.50 pp, `Ling-3.2-Flash` −4.75 pp). Third, all 10 personas and 9,459 services sit inside a Chinese 8-city consumer ecosystem, and Table 1 explicitly notes that mid-trajectory action rewrites are not yet supported. Fourth, Anthropic Claude models are absent from the 12-model comparison.
- **Unmeasured Gaps & Next Controls**: Next controls should release the executable sandbox and blind 200-episode test set publicly, add Claude-family models and multilingual cross-regional service catalogs, introduce asynchronous cancellations and mid-flight action rewrites, and benchmark structured external memory systems against raw long-context prompting at 166.8K tokens.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.26010v1](https://arxiv.org/html/2612.26010v1)
