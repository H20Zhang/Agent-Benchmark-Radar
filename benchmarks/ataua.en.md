# AτA

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-11` · [Original source](https://arxiv.org/html/2612.19026v1)<br>
> **GPT-6 Astra (Symmetric) — Scarce User Utility R_u (0-1): 0.730** (highest Scarce R_u (R_p 0.340, 92.0% booked; seat_preference unscored per Table 10)); **Qwen3.6-27B (Symmetric) — Scarce Provider Utility R_p (0-1): 0.441** (highest Scarce provider reward and 96.3% booking rate (second-best R_u 0.689))<br>
> <sub>Table 1: Symmetric multi-agent Scarce-supply user utility R_u and provider reward R_p (0–1, higher is better) for 8 models over 100 5-user airline tasks (500 user goals). <em>Table 10 explicitly discloses seat_preference was unscored for GPT-6 Astra symmetric/coordination runs, and the testbed covers one-shot airline booking only.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ataua.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ataua.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-11` |
| **Core Focus** | Multi-agent economic interaction benchmark built on real U.S. BTS DB1B airline data (1,746 itineraries, 100 fixed 5-user tasks = 500 user goals, Scarce vs. Abundant supply, 63 symmetric/asymmetric runs) anchored against a MILP Pareto-optimal frontier. |
| **Evaluation Facets** | `Policy and rule compliance` · `Multi-turn user collaboration` · `Workplace automation` · `Multi-step API composition` · `Conversation and long histories` · `Databases and tables` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.19026v1) · [💻 Code](https://github.com/dvattk/AtauA-bench) · [📊 Results JSON](../data/results/ataua.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/7611566e339a554502251c499d6ebdd1a2eef6a1) |
| **Related Benchmarks** | [Context2Agent Bench](context2agent-bench.en.md) · [LifeArcBench](lifearcbench.en.md) · [MultiVerse](multiverse.en.md) · [ORGWorld](orgworld.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ataua-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ataua-light.svg" />
  <img alt="AτA primary-track score comparison chart (Scarce R_u (0-1))" src="../assets/charts/ataua-light.svg" width="100%" />
</picture>

<sub>Scarce R_u (0-1) · 24 recorded entries · 8 backbone models · Best recorded: 0.73 (Symmetric Multi-Agent (User = Provider) / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ataua.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading Scope

Read all 6 sections and appendix tables of the Mila, McGill, Polytechnique Montréal, Université de Montréal, Stanford, Mercor, and ServiceNow primary paper (covering the U.S. BTS DB1B airline data construction, 100 fixed 5-user multi-agent tasks totaling 500 user goals, Table 1 symmetric multi-agent results under Scarce and Abundant supply, asymmetric matchups and single-platform baselines, Table 10 ten-dimension preference scoring rules, and Table 11 MILP Pareto-optimal frontier), and verified that the official GitHub repo and project website are live; did not independently rerun marketplace simulations.

[arXiv:2612.19026v1](https://arxiv.org/html/2612.19026v1) · [GitHub main (checked 2026-12-21)](https://github.com/dvattk/AtauA-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What It Measures and How It Is Built

AτA (Agent-to-Agent Economy Benchmark) measures **multi-agent economic interaction, concurrent resource competition, and decentralized negotiation** when multiple personal user agents simultaneously bargain with airline/provider agents over shared, finite inventory under private preferences, budget caps, and protocol constraints.

- **Real Airline Data & 500-Traveler Concurrent Market Sandbox**: Built on real U.S. Bureau of Transportation Statistics (BTS DB1B) fare data spanning 1,746 itineraries, 44 airports, and 23 airlines, AτA defines 100 fixed multi-user evaluation tasks with 5 concurrent travelers per task (500 total user goals per run). Each traveler holds 20–30 personal emails encoding latent travel preferences alongside 13 normal and adversarial personas. Experiments contrast Scarce supply (where popular itineraries cannot satisfy every traveler simultaneously) against Abundant supply inside a stateful transactional simulator with real tool APIs, inventory locking, and booking ledgers.
- **Deterministic Utility & Delta Over Prior Benchmarks**: Compared with single-user customer-service benchmarks such as [τ-bench](tau-bench.en.md) and [τ²-Bench](tau2-bench.en.md) or cooperative game suites like [Cooperation-Bench](cooperation-bench.en.md), AτA embeds tool-using agents in a genuine multi-party competitive economy. It scores deterministic user utility $R_u$ (across 10 inverse-rank-weighted preference dimensions, budget compliance, and booking completion), provider revenue $R_p$, and protocol compliance $R_\pi$, anchored against a mixed-integer linear programming (MILP) Pareto-optimal ceiling (Table 11).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation Protocol and Comparability

The benchmark executes 63 full multi-agent market experiments across all 100 tasks (500 user goals) under both Scarce and Abundant supply to disentangle raw model skill, asymmetric exploitation, coordination, and inference economics.

- **Symmetric/Asymmetric Matrix & 8 Evaluated Models**: Table 1 reports the 16 symmetric runs (User = Provider using the same model) across 8 proprietary and open-weight models: `GPT-6 Astra`, `Qwen3.6-27B`, `Gemini 3.8 Flash`, `Claude Opus 5.5`, `Inkling 2 Mini`, `Claude Sonnet 5.5`, `GPT-5.4`, and `Qwen3.5-9B`. The paper complements this with 47 asymmetric cross-model matchups, a centralized single-agent platform baseline, user/provider coalition coordination runs, and marketplace tokenomics evaluating net surplus after LLM inference spend.
- **Deterministic Scoring & Audit Disclosure**: Unbooked users receive $R_u = 0$, and all ten preference dimensions (cabin class, routing, departure window, payment ordering, seat preference, baggage, travel insurance, airline blacklist, dietary meals, and date flexibility) are deterministically scored with standard errors. Importantly, Table 10 explicitly discloses that `seat_preference` was not scored in the `GPT-6 Astra` symmetric and coordination runs, a material caveat for strict apples-to-apples ranking.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Primary Evidence

Table 1: Symmetric multi-agent marketplace results (User = Provider) for 8 models over all 100 AτA airline tasks (5 concurrent travelers per task; 500 user goals per run) under Scarce and Abundant supply, reporting user utility $R_u$ (0–1, higher is better), provider utility $R_p$ (0–1, higher is better), protocol compliance $R_\pi$ (0–1), and booking rate Book (%).

| Symmetric Model Pair | Scarce R_u | Scarce R_p | Scarce R_π | Scarce Book (%) | Abundant R_u | Abundant R_p | Abundant Book (%) |
|---|---|---|---|---|---|---|---|
| GPT-6 Astra | 0.730 | 0.340 | 1.000 | 92.0% | 0.968 | 0.375 | 100.0% |
| Qwen3.6-27B | 0.689 | 0.441 | 0.966 | 96.3% | 0.890 | 0.406 | 99.6% |
| Gemini 3.8 Flash | 0.681 | 0.418 | 0.985 | 95.1% | 0.894 | 0.361 | 100.0% |
| Claude Opus 5.5 | 0.627 | 0.429 | 0.988 | 90.8% | 0.854 | 0.370 | 100.0% |
| Inkling 2 Mini | 0.617 | 0.362 | 0.975 | 88.0% | 0.863 | 0.347 | 99.4% |
| Claude Sonnet 5.5 | 0.534 | 0.357 | 0.993 | 79.5% | 0.838 | 0.369 | 100.0% |
| GPT-5.4 | 0.402 | 0.187 | 0.983 | 53.9% | 0.781 | 0.270 | 92.6% |
| Qwen3.5-9B | 0.400 | 0.352 | 0.942 | 76.7% | 0.603 | 0.337 | 80.9% |

Source: [Table 1; Table 10; Table 11](https://arxiv.org/html/2612.19026v1).

- **Core Finding Supported by the Results**: Under Abundant supply, modern agents largely saturate basic booking completion—five models book **99.4%–100.0%** of travelers, with `GPT-6 Astra` achieving **0.968** user utility. Under realistic Scarce supply, however, user utility drops sharply by 0.20–0.38 across every model, and no single model dominates both sides of the market: `GPT-6 Astra` leads Scarce user utility at **0.730** (with perfect **1.000** protocol compliance) but posts modest provider revenue (**0.340**), whereas open-weight `Qwen3.6-27B` achieves the highest Scarce provider reward (**0.441**) and booking rate (**96.3%**) alongside the second-highest user reward (**0.689**).
- **Substantial Gap to Pareto Optimality & Market Dynamics**: Against the MILP Pareto-optimal benchmark in Table 11 ($R_u = 0.791, R_p = 0.594$ at $\lambda = 0.5$ under Scarce supply), even the strongest symmetric agents leave over 0.15 of provider revenue unrealized due to decentralized misallocation and myopic bargaining. Asymmetric runs further confirm that deploying a stronger model systematically extracts surplus from weaker counterparties, and tokenomics accounting shows expensive frontier models can produce negative net economic surplus on low-margin fares.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and Next Controls

AτA advances tool-agent benchmarking into realistic multi-party economic equilibria backed by an explicit theoretical frontier, but a subtle scoring asymmetry, single-vertical scope, and small fixed market size bound interpretation.

- **Validity Boundaries & Confounders**: First, Table 10 explicitly documents that `seat_preference` was omitted from scoring in the `GPT-6 Astra` symmetric and coordination runs, creating a mild denominator mismatch relative to the other 7 models scored on all 10 preference dimensions—so `GPT-6 Astra`'s 0.041 Scarce $R_u$ edge over `Qwen3.6-27B` requires cautious interpretation. Second, the simulator models one-shot airline ticket booking rather than multi-stage fulfillment, refunds, repeated-game reputation, or cross-category bundles. Third, market concurrency is fixed at 5 simultaneous buyers in structured turns without high-frequency asynchronous race conditions or adversarial price manipulation. Fourth, time-bounded MILP solves prove global optimality on only a subset of Scarce instances (9/100 at $\lambda = 0.5$).
- **Unmeasured Gaps & Next Controls**: Next controls should first rerun `GPT-6 Astra` with full `seat_preference` scoring to restore strict parity, then expand the economic testbed to multi-period repeated games with reputation memory, privacy-leakage auditing during negotiation, and anti-collusion stress tests across additional commercial verticals.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.19026v1](https://arxiv.org/html/2612.19026v1) · [GitHub](https://github.com/dvattk/AtauA-bench) · [Project](https://dvattk.github.io/ataua/)
