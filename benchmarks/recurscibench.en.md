# RecurSciBench: Benchmarking Recursive Self-Improvement Transfer in Data-Driven Scientific Research

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-24` · [Original source](https://arxiv.org/html/2611.32508v1)<br>
> **SIA-H (Initial) / GLM-5.3-Flash — G-test Mean Task Score S*: 0.5178** (±0.0046 SE; its F-evolved state drops to 0.4995 (Δ* = -3.34%, 8/12 W/L)); **EvoScientist (F-evolved) / GLM-5.3-Flash — G-test Mean Task Score S*: 0.5112** (Δ* = +1.42% (9/11 W/L); its Chem.-F cross-domain state reaches 0.5159 (+2.24%))<br>
> <sub>Tables 2, 3 & S1, Mean Task Score S* (reference = 0.5, optimum = 1.0) and Evolution Gain Δ* (%) across 4 RSI systems on fixed GLM-5.3-Flash over 20 held-out G-test scientific modeling tasks (5 per domain). <em>Online leaderboard is live but no downloadable code/task archive is public yet; single GLM-5.3-Flash backbone shares a model family with the GLM-5.3 task generator, G-test is small (N=20), and G-evolve held-out score access differs across the 4 RSI systems.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](recurscibench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/recurscibench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-24` |
| **Core Focus** | A benchmark evaluating frozen-state transfer of recursive self-improvement (RSI) agents on data-driven scientific research across 58 task families (96 executable tasks in Physics, Chemistry, Earth & Space, and Life Sciences) under within-type, cross-type, and cross-domain transfer protocols. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `ML engineering` · `Code and research workspaces` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.32508v1) · [🏆 Leaderboard](https://www.scihorizon.cn/SelfEvolution) · [📊 Results JSON](../data/results/recurscibench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/0cf0991f255d50cfe1146e15563061d08a0955b8) |
| **Related Benchmarks** | [RSI-Exam 1.0](rsi-exam.en.md) · [DA-Code](da-code.en.md) · [AutoResearch Arena](autoresearch-arena.en.md) · [DeltaScience](deltascience.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/recurscibench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/recurscibench-light.svg" />
  <img alt="RecurSciBench primary-track score comparison chart (Mean Task Score (0–1))" src="../assets/charts/recurscibench-light.svg" width="100%" />
</picture>

<sub>Mean Task Score (0–1) · 20 recorded entries · 1 backbone model · Best recorded: 0.5178 (SIA-H (Initial) / GLM-5.3-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/recurscibench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary HTML and PDF (abstract, RecurSciPipe four-agent construction and 7-gate validation, 58 task families / 96 executable scientific tasks, frozen-state transfer formulation, Tables 1–3, Table S1 standard errors, and limitations), and verified live access to the scihorizon.cn/SelfEvolution leaderboard while confirming no downloadable GitHub/HuggingFace code or task archive is live yet in v1. No experiment reproduction.

[arXiv:2611.32508v1](https://arxiv.org/html/2611.32508v1) · [Official Leaderboard Platform](https://www.scihorizon.cn/SelfEvolution)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

RecurSciBench shifts scientific data-agent evaluation from per-task iterative optimization to **frozen-state transfer of recursive self-improvement (RSI)**, directly testing whether an agent's self-evolved memory, harness, or meta-improver generalizes to unseen scientific modeling tasks rather than overfitting source tasks.

- **RecurSciPipe and 58 task families / 96 executable tasks:** A four-agent pipeline (`SciDataProfiler`, `SciTaskDesigner`, `SciTaskBuilder`, `SciTaskReviewer`, powered by `GLM-5.3` with 4 execution checks + 3 scientific validity gates) synthesizes 58 task families from real datasets across Physics, Chemistry, Earth & Space, and Life Sciences. `G-evolve` contains 38 paired families (each with one data-analysis task `A` and one modeling task `F`, 76 tasks total), while `G-test` holds out 20 independent modeling tasks `F` (5 per domain).
- **Frozen-state transfer protocol and normalized scoring:** Agent state is formalized as $(R_t, M_t, H_t, I_t, \theta_t)$ (solutions, memory, harness, improver, fixed weights). Each RSI system evolves under six `G-evolve` source regimes (all F, all A, and each single-domain F), producing 24 evolved states that are frozen and evaluated blind on `G-test` without test-time evolution. Task error is normalized against a reference baseline via $q^* = e_{\text{ref}}/(e_{\text{ref}} + e^*)$ (reference = 0.5, optimum = 1.0), reporting Mean Task Score $S^*$ and task-level percentage Evolution Gain $\Delta^*$.
- **Compared to prior benchmarks:** Unlike `MLE-Bench`, `AI4AI-Bench`, or `DSArena`, which measure static agents or single-task search, RecurSciBench isolates whether cross-task, cross-type ($A\to F$), and cross-domain self-improvement actually transfers under strict train/test separation.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Four RSI frameworks—`EvoScientist` (memory + harness), `SIA-H` (harness only), `HyperAgents` (memory + harness + improver), and `InternAgent-1.5` (memory only)—are evaluated on fixed-weight `GLM-5.3-Flash` (thinking enabled, high reasoning effort) inside offline containers (1× A800 GPU, 15 logical CPUs, 96 GiB RAM, 6-hour limit/task) for up to 3 valid runs per `G-test` task.

- **Primary track and transfer separation:** This radar tracks `within-type-f-evolved-score` (Initial vs. F-evolved $S^*$ across all 4 systems on `G-test`) as the primary track, while separating Evolution Gain $\Delta^*$ (%), cross-type `A-evolved`, and cross-domain (`Chem.-F`) transfer onto distinct non-pooled tracks.
- **Protocol asymmetries:** Retaining each system's native evolution loop introduces two confounders: (1) unequal held-out score access during `G-evolve` (0 held-out scores for `EvoScientist`, 2 for `SIA-H`, 5 for `HyperAgents` and `InternAgent-1.5`), and (2) >10× dispersion in test-time token consumption (`HyperAgents` 0.68–1.16M input tokens vs. `InternAgent-1.5` 12.07–14.81M).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (RecurSciBench G-test 20 independent scientific modeling tasks, 5 per domain across Physics, Life, Earth, and Chemistry, on fixed GLM-5.3-Flash with high reasoning effort on offline single A800 GPU; S* normalized with reference=0.5 and optimum=1.0; SIA-H A-evolved excludes 1 task without a valid run): Mean Task Score S* and Evolution Gain Δ* (%) for Initial, cross-type A-evolved, and within-type F-evolved states.

| Agent & State | Overall S* | Physics | Life | Earth | Chem. | Evolution Gain Δ* (%) |
|---|---|---|---|---|---|---|
| EvoScientist (Initial) | 0.5053 | 0.5050 | 0.5001 | 0.5151 | 0.5008 | — |
| EvoScientist (A-evolved) | 0.5090 | 0.5266 | 0.4912 | 0.5252 | 0.4928 | +1.13 |
| EvoScientist (F-evolved) | 0.5112 | 0.5261 | 0.4911 | 0.5159 | 0.5117 | +1.42 |
| SIA-H (Initial) | 0.5178 | 0.5200 | 0.4987 | 0.5347 | 0.5177 | — |
| SIA-H (A-evolved) | 0.5012 | 0.5135 | 0.4762 | 0.5257 | 0.4920 | -2.74 |
| SIA-H (F-evolved) | 0.4995 | 0.4890 | 0.4913 | 0.5249 | 0.4927 | -3.34 |
| HyperAgents (Initial) | 0.5021 | 0.5080 | 0.4993 | 0.5119 | 0.4892 | — |
| HyperAgents (A-evolved) | 0.5037 | 0.5204 | 0.4873 | 0.5262 | 0.4808 | +0.55 |
| HyperAgents (F-evolved) | 0.4931 | 0.5012 | 0.4841 | 0.5051 | 0.4822 | -1.64 |
| InternAgent-1.5 (Initial) | 0.4903 | 0.4847 | 0.4772 | 0.5047 | 0.4947 | — |
| InternAgent-1.5 (A-evolved) | 0.4888 | 0.4993 | 0.4805 | 0.4919 | 0.4834 | -0.13 |
| InternAgent-1.5 (F-evolved) | 0.4939 | 0.5026 | 0.4796 | 0.5060 | 0.4873 | +1.05 |

Source: [Table 2 (Within-Type & Cross-Type Transfer); Tables 3 & S1](https://arxiv.org/html/2611.32508v1).

- **What the comparison supports:** (1) **Frozen RSI transfer is small and inconsistent:** Across all 24 evolved states in Tables 2 and 3, $\Delta^*$ spans `-3.34%` to `+2.62%`, exactly half of the states lose ground overall, and no F-evolved system beats un-evolved `SIA-H (Initial)` (0.5178). (2) **Task-level regressions are universal:** Every single evolved state regresses on at least 8 of 20 tasks (e.g., `EvoScientist` F-evolved has a 9/11 W/L split, and Table 3's top evolved state `EvoScientist Chem.-F` reaches 0.5159 / `+2.24%` with 8 wins vs. 12 losses, carried by a `+7.28%` Physics jump). (3) **Update scope shapes transfer stability:** `EvoScientist` improves in all 6 evolved states (`+0.39%` to `+2.24%`), whereas harness-only `SIA-H` declines in all 6 (`-3.34%` to `-0.46%`) while inflating input tokens from 2.74M to 6.98M–10.48M.
- **Strongest alternative explanations:** Table S1 shows repeated-run standard errors around 0.004–0.008; on $N=20$ tasks (5 per domain), many 1%–2% aggregate deltas lie close to run noise, and `SIA-H`'s higher initial baseline (0.5178) narrows headroom while increasing regression-to-the-mean sensitivity.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

RecurSciBench exposes the fragility of current recursive self-improvement on unseen scientific tasks, yet missing downloadable artifacts, single-backbone evaluation, and small test size bound generalization.

- **Limitations & confounders:** First, while an online platform (`scihorizon.cn/SelfEvolution`) is live, no downloadable GitHub repository, RecurSciPipe code, or 96-task data archive is public yet in v1, preventing independent local reproduction. Second, all experiments fix a single backbone (`GLM-5.3-Flash`) from the same family as the `GLM-5.3` task generator, leaving cross-family generality untested. Third, `G-test` contains only 20 tasks (5 per domain), making aggregate gains sensitive to single-task outliers. Fourth, `G-evolve` validation-score access and test-time token budgets vary substantially across the 4 RSI systems.
- **Remaining gap & next control:** Next iterations should release all 96 tasks, containers, and grading scripts publicly, expand `G-test` well beyond $N=20$, evaluate multiple disjoint frontier backbones, and equalize evolution feedback access and total token budgets across RSI frameworks.
<!-- EVIDENCE:limitations:END -->
