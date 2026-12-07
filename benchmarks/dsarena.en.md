# DSArena: evaluating LLMs as data science agents through human preferences

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-27` · [Original source](https://arxiv.org/html/2611.36888v1)<br>
> **LAMBDA / Claude Opus 5 — Bradley–Terry Rating: 1858.2** (324/366 wins, 88.5% raw win rate, 95% CI [1812.9, 1912.9]); **LAMBDA / GPT-5.6 Sol — Bradley–Terry Rating: 1725.1** (433/551 wins, 78.6% raw win rate)<br>
> <sub>Appendix Table 3, regularized Bradley–Terry ratings (μ=1500, Δ=400, λ=0.5) over 2,038 blinded human votes from 779 users across 12 LLMs inside LAMBDA. <em>Reasoning effort and vision tooling are unmatched across models (e.g., Gemini 3.1 Pro ran at Low effort), and human preference does not certify statistical correctness.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dsarena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dsarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-27` |
| **Core Focus** | A live blinded pairwise human-preference arena evaluating end-to-end LLM data science agents on real user-submitted datasets and open-ended analytical deliverables inside the LAMBDA runtime. |
| **Evaluation Facets** | `End-to-end analytics` · `Data understanding and exploration` · `Business semantics and delivery` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Trajectory quality` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.36888v1) · [🌐 Project](https://lambda.com.ai/) · [🏆 Leaderboard](https://lambda.com.ai/dsarena) · [📊 Results JSON](../data/results/dsarena.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/10415e44d89af8d4bdeb501f9482c3b648b90931) |
| **Related Benchmarks** | [Spider 2.0](spider-2.en.md) · [DAComp](dacomp.en.md) · [Data Exploration Benchmark](data-exploration-benchmark.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dsarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dsarena-light.svg" />
  <img alt="DSArena primary-track score comparison chart (Bradley-Terry Rating (Elo))" src="../assets/charts/dsarena-light.svg" width="100%" />
</picture>

<sub>Bradley-Terry Rating (Elo) · 24 recorded entries · 12 backbone models · Best recorded: 1858.2 Elo (LAMBDA / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dsarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary paper and Appendices A–C (online blinded voting protocol, regularized Bradley–Terry modeling, covariate-adjusted logistic regressions, 500-pair human vs. three-LLM-judge study, and Appendix Tables 3–5 model configurations) and verified the official leaderboard URL responds online. No experiment reproduction or independent figure-pixel inspection.

[arXiv:2611.36888v1](https://arxiv.org/html/2611.36888v1) · [Official leaderboard](https://lambda.com.ai/dsarena)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

DSArena shifts end-to-end data-science agent evaluation from fixed static datasets graded by scripts or LLM judges to a **live, blinded human-preference arena over user-submitted tasks and datasets**, explicitly measuring both what users reward and where humans diverge from automated judges.

- **Blinded A/B evaluation of full analytical deliverables:** Built on PolyU's unified LAMBDA agent runtime, users upload their own datasets and open-ended requests, choose one model, and are paired with a second competing model running in an isolated sandbox to produce a full analysis (`report, code, generated files, execution log`; averaging 24.8 LLM turns, 28.5 tool calls, 12.0 min runtime, 10.2 figures, 13.24 PDF pages, and 3,189 words). Outputs are randomized into positions A/B with model identities hidden until voting, alongside seven optional subjective reason tags (`More complete`, `More accurate`, `Better charts`, `Better report`, `Better code`, `Faster`, `Other`).
- **Four-stage statistical analysis:** Over four months, DSArena gathered **2,038 blinded votes from 779 users** covering 12 pre-screened LLMs (4,076 appearances across all 66 unordered pairs), fitting an L2-regularized Bradley–Terry model (`λ = 0.5, μ_S = 1500, Δ_S = 400`, 500 bootstrap resamples), joint dynamic-covariate logistic regressions over nine execution/report features controlling for position and model identity, and a 500-pair blinded audit against three LLM judges (`GPT-5.6 Luna`, `Claude Sonnet 5.5`, `MiMo V2.6 Pro`).
- **Compared to prior benchmarks:** Relative to closed-form suites (DABstep, DA-Code, DataSciBench) or static judge-scored workflows such as the same group's DSAEval, live user-submitted workloads mitigate static contamination and directly measure perceived analytical utility, visual clarity, and runtime patience.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All 12 LLMs operate inside one shared LAMBDA runtime (32,768 max tokens) with randomized A/B position assignment and blind voting to mitigate brand and position biases; however, Appendix Table 4 reveals substantial model-configuration asymmetries.

- **Rating & regression controls:** Overall leaderboard scores report opponent-adjusted Bradley–Terry ratings (a 400-point gap equals 10:1 winning odds) alongside raw win rates. Joint logistic regressions include a position-A intercept, model fixed effects, and all nine standardized log-feature differences simultaneously (2,000 bootstrap resamples) to separate report attributes from model identity.
- **Unmatched model configurations (Table 4):** `GPT-5.6 Sol/Terra/Luna` and `Claude Opus 4.6-Thinking` run at explicit `High` reasoning effort, `Gemini 3.1 Pro` runs at `Low` reasoning effort, and others leave reasoning unset. Meanwhile, `DeepSeek V4 Pro`, `DeepSeek V4 Flash`, and `MiMo V2.5 Pro` delegate vision to an external `GPT-5.6 Luna` tool whereas the remaining nine models use native vision.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Appendix Table 3 (DSArena overall leaderboard, 2,038 blinded human votes from 779 users across 12 LLMs inside LAMBDA, λ=0.5, μ_S=1500, Δ_S=400): Bradley–Terry rating, 95% bootstrap CI bounds, battle count, win count, and raw win rate (%).

| Model | BT Rating | 95% CI Low | 95% CI High | Battles | Wins | Raw Win Rate (%) |
|---|---|---|---|---|---|---|
| Claude Opus 5 | 1858.2 | 1812.9 | 1912.9 | 366 | 324 | 88.5 |
| GPT-5.6 Sol | 1725.1 | 1683.3 | 1767.6 | 551 | 433 | 78.6 |
| DeepSeek V4.1 Flash | 1640.2 | 1571.1 | 1713.1 | 147 | 105 | 71.4 |
| Claude Sonnet 5 | 1604.1 | 1537.3 | 1683.3 | 102 | 69 | 67.6 |
| GPT-5.6 Terra | 1481.1 | 1447.8 | 1519.0 | 476 | 238 | 50.0 |
| Claude Opus 4.8 | 1465.0 | 1394.8 | 1527.7 | 106 | 48 | 45.3 |
| Claude Opus 4.6-Thinking | 1463.1 | 1401.4 | 1524.8 | 127 | 59 | 46.5 |
| DeepSeek V4 Pro | 1438.3 | 1404.0 | 1473.2 | 465 | 202 | 43.4 |
| MiMo V2.5 Pro | 1410.8 | 1372.7 | 1444.1 | 449 | 171 | 38.1 |
| GPT-5.6 Luna | 1399.7 | 1360.9 | 1433.6 | 463 | 180 | 38.9 |
| DeepSeek V4 Flash | 1350.3 | 1312.2 | 1385.8 | 527 | 166 | 31.5 |
| Gemini 3.1 Pro | 1164.2 | 1106.9 | 1213.4 | 297 | 43 | 14.5 |

Source: [Appendix Table 3; Tables 1, 4 and Sections 6.1–6.4](https://arxiv.org/html/2611.36888v1).

- **What the comparison supports:** (1) **Clear top tier with specialized dimension leaders:** `Claude Opus 5` leads at 1858.2 by 133.1 points over `GPT-5.6 Sol` (1725.1; 95% CI [72.5, 195.6], ~2.15:1 fitted odds), with open-weight `DeepSeek V4.1 Flash` third at 1640.2. Conditional BT fits show complementary strengths: `Claude Opus 5` leads `More complete` and `Better charts`, `GPT-5.6 Sol` leads `More accurate` (1972.1) and `Better report` (1944.1) with faster median completion (10.7 min vs. 14.1 min), and `DeepSeek V4.1 Flash` leads `Better code`. (2) **Visual richness and sustained depth independently drive human wins:** `More complete` is the top subjective reason (60.9% of 1,751 tagged votes), and the joint regression (Table 1) confirms figure count (`OR = 1.68`), execution duration (`OR = 1.59`), table count (`OR = 1.58`), and generated files (`OR = 1.24`) remain independently predictive after controlling for model identity, whereas word count, page count, turns, and tool calls do not. (3) **Systematic human–LLM judge misalignment:** Across 500 sampled pairs, three LLM judges agree with human votes only 66.2%–67.2% of the time and yield modest leaderboard rank correlations (`ρ = 0.455–0.643`); humans pick reports with more figures (`+13.0 pp`) and pages (`+11.3 pp`) more often, while on 37 pairs where all judges agree visual quality and statistical correctness conflict, LLM judges pick the more correct report 67.6%–78.4% of the time versus only 40.5% for humans.
- **Strongest alternative explanations:** `Gemini 3.1 Pro`'s bottom rating (1164.2) is heavily confounded by its `Low` reasoning configuration versus `High` on GPT-5.6 models; additionally, user-initiated model selection and completion survivorship (80.6% of manual cancellations occur within 10 minutes) introduce non-uniform matchup and patience biases.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

DSArena pioneers live human-preference benchmarking for end-to-end data science agents and exposes a sharp presentation-versus-rigor gap, yet preference ratings cannot substitute for verified statistical accuracy.

- **Limitations & confounders:** First, unmatched reasoning settings (`Low` on `Gemini 3.1 Pro` vs. `High` on GPT-5.6 models) and heterogeneous vision tooling (`GPT-5.6 Luna` vision helper for three open-weight models) confound direct cross-family comparisons. Second, every model runs exclusively inside the LAMBDA harness, coupling model capability with LAMBDA prompt/skill compatibility. Third, human voters exhibit strong visual-presentation bias—selecting the statistically weaker report in 59.5% of figure-vs-correctness conflict pairs—so optimizing pure human votes risks rewarding polished charts over sound inference. Fourth, user-uploaded datasets and full pairwise traces are not publicly released due to privacy.
- **Remaining gap & next control:** Future iterations should equalize reasoning budgets and native multimodal setups across multiple agent harnesses, test whether surfacing automated statistical-audit summaries to voters closes the human-judge correctness gap, and release a privacy-sanitized public preference-and-verification corpus for reward-model evaluation.
<!-- EVIDENCE:limitations:END -->
