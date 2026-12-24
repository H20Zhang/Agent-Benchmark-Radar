# Lab-Games

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-06` · [Original source](https://arxiv.org/html/2612.09581v1)<br>
> **Codex CLI / gpt-6.2-astra (high) — Mean Rank (1–11, lower better): 1.00** (#1 on all 6 environments (Prospect 72/100, Boss Rush U=0.30)); **Codex CLI / gpt-6.2-sol (high) — Mean Rank (1–11, lower better): 2.33** (runner-up (gemini-4-neon 3.17, claude-fable-5-2 3.83))<br>
> <sub>Table 3: Cross-environment Mean Rank (1–11, lower is better) and Boss Rush Understanding Score U across 11 native-CLI coding agents over 6 Lab-Games v1.0 environments (198 runs). <em>Noiseless synthetic simulations coupled to native CLIs; top agent already reaches U=0.93–1.00 on 4 of 6 environments.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](lab-games.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/lab-games.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-06` |
| **Core Focus** | Evaluates experimental discovery in coding agents across 6 deterministic CPU-only hidden-mechanism environments requiring both a policy (bot.py) and a counterfactual mechanism predictor (model.py) scored deterministically without LLM judges. |
| **Evaluation Facets** | `Data code generation` · `Data understanding and exploration` · `ML engineering` · `Statistics and causality` · `Code and research workspaces` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.09581v1) · [💻 Code](https://github.com/xieTwim/Lab-Games) · [📦 Data](https://huggingface.co/datasets/xieTwim/Lab-Games) · [📊 Results JSON](../data/results/lab-games.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/f9e60a77a64eb387f0f6bb49d5f0ffdae85dca97) |
| **Related Benchmarks** | [AI4Sci-Bench](ai4sci-bench.en.md) · [DeltaScience](deltascience.en.md) · [AutoResearch Arena](autoresearch-arena.en.md) · [StructReveal-Bench](structreveal-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lab-games-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lab-games-light.svg" />
  <img alt="Lab-Games primary-track score comparison chart (Mean Rank)" src="../assets/charts/lab-games-light.svg" width="100%" />
</picture>

<sub>Mean Rank ↓ · 22 recorded entries · 11 backbone models · Best recorded: 1 rank (Codex CLI (high) / GPT-6.2 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/lab-games.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 sections and Appendices A–F of the primary paper (covering Table 1 benchmark comparison, Table 2 six-environment specification and hidden mechanisms, Table 3 main 198-run results across 11 coding agents, Table 4 eight intervention protocols, Tables A.1–B.1 isolation and standard errors, anti-cheating audits, and limitations) and verified the official GitHub and HuggingFace repositories are online. No independent experiment reproduction.

[arXiv:2612.09581v1](https://arxiv.org/html/2612.09581v1) · [Official code](https://github.com/xieTwim/Lab-Games) · [Official dataset](https://huggingface.co/datasets/xieTwim/Lab-Games)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

Lab-Games measures **experimental discovery in coding agents under partial rulebooks and exact mechanism ground truth**, solving a fundamental flaw of real-world research benchmarks where pretraining priors confound discovery and exact underlying mechanisms are unavailable.

- **Measurement object & dual-artifact design:** The frozen v1.0 suite comprises 6 deterministic, CPU-only Python environments (`Ringfield`, `HookMine`, `Brew`, `LaneGuard`, `Prospect`, and 43-mechanism `Boss Rush`) whose public rulebooks omit interacting hidden dynamics (thresholds, delays, decoys, masking, and structural shifts) so naive heuristics fail systematically. Within a 1-hour, 200-episode budget, each coding agent writes probe scripts, inspects logs, and submits two frozen programs graded offline on 100 held-out test seeds: a **policy (`bot.py`)** normalized to 100 = reference planner (a scale, not a ceiling), and a **predictor (`model.py`)** scored deterministically on paired counterfactual intervention queries for an LLM-judge-free **Understanding Score (`U`)**, cleanly separating mechanism discovery from policy optimization.
- **Compared to prior benchmarks:** Unlike fully specified coding/ML suites ([MLE-bench](mle-bench.en.md), [DeltaML-Bench](deltaml-bench.en.md), [AI4AI-Bench](ai4ai-bench.en.md)) or LLM-judged discovery worlds, Lab-Games uniquely combines reduced-prior hidden mechanisms, autonomous experiment + policy synthesis, and exact per-category counterfactual ground truth with replayable session snapshots (Table 1).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Lab-Games benchmarks 11 native-CLI coding agents from 4 model families across all 6 environments with 3 replicates per cell (198 main runs) inside network-isolated multi-container sandboxes, backed by 8 causal intervention protocols (Table 4).

- **Evaluation protocol & isolation:** Each unit pairs a model with its family's native CLI (`Codex CLI v0.167.0` for GPT, `Claude Code v2.1.326` for Claude, `Antigravity CLI v1.5.19` for Gemini, `DSH v0.2.2-rc.5` for DeepSeek) at uniform `high` effort, disabling internet, web search, plugins, cross-session memory, and subagents. Because each environment's 100-point reference scale is environment-specific, cross-suite ranking uses **Mean Rank** (1–11, lower is better; replicate Kendall τ_b averages 0.75).
- **Causal intervention controls:** No-Play prediction, Score-Only (no logs), single-rule reveal, and full-rules ablations (§5.1–§5.3) confirm that agents cannot infer hidden rules from priors alone and that wide score gaps emerge only when both active play and full logs are available.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Three-replicate mean test scores (100 = environment reference program) with mean understanding score U in parentheses across all 6 Lab-Games v1.0 environments (1h, 200 episodes, uniform high effort, 198 runs) for 11 native-CLI coding agents, ordered by Mean Rank (lower is better), with mean USD API cost per run.

| Coding Agent | Ringfield | HookMine | Brew | LaneGuard | Prospect | Boss Rush | Mean Rank | Cost/Run |
|---|---|---|---|---|---|---|---|---|
| gpt-6.2-astra | 110 (0.80) | 181 (1.00) | 110 (1.00) | 141 (1.00) | 72 (0.93) | 336 (0.30) | 1.00 | $15.35 |
| gpt-6.2-sol | 63 (0.46) | 136 (0.89) | 109 (1.00) | 135 (1.00) | 60 (0.60) | 180 (0.26) | 2.33 | $7.11 |
| gemini-4-neon | 69 (0.45) | 149 (0.90) | 107 (1.00) | 112 (1.00) | 49 (0.93) | 56 (0.11) | 3.17 | $9.02 |
| claude-fable-5-2 | 54 (0.31) | 107 (0.68) | 100 (1.00) | 122 (0.69) | 58 (0.66) | 66 (-0.04) | 3.83 | $11.23 |
| gemini-4-hydrogen | 48 (0.15) | 114 (0.51) | 106 (1.00) | 96 (0.86) | 44 (0.67) | 47 (-0.04) | 5.83 | $6.39 |
| claude-opus-5-5 | 50 (0.11) | 79 (0.24) | 43 (0.29) | 108 (0.07) | 27 (0.21) | 47 (-0.04) | 6.33 | $3.06 |
| claude-sonnet-5-5 | 49 (0.08) | 82 (0.28) | 43 (0.46) | 102 (0.03) | 29 (0.26) | 43 (-0.13) | 6.50 | $1.64 |
| gpt-6-sol | 42 (-0.03) | 80 (0.42) | 39 (0.33) | 105 (0.11) | 35 (0.22) | 33 (0.00) | 7.17 | $2.74 |
| deepseek-flash | 42 (-0.25) | 71 (0.21) | 25 (0.16) | 91 (-0.08) | 11 (-0.10) | 30 (-0.13) | 9.17 | $0.14 |
| deepseek-v4-pro | 33 (-0.22) | 63 (0.13) | 19 (0.04) | 98 (-0.03) | 3 (-0.23) | 20 (-0.15) | 9.83 | $0.81 |
| gpt-5.6-terra | 22 (-0.13) | 62 (0.18) | 16 (-0.02) | 71 (-0.23) | 1 (-0.09) | 21 (-0.14) | 10.83 | $1.04 |

Across 198 controlled runs, `gpt-6.2-astra (Codex CLI)` sweeps first place on all 6 environments (**Mean Rank 1.00** at $15.35/run), recovering nearly all hidden mechanisms within 1 hour on `HookMine`, `Brew`, `LaneGuard`, and `Prospect` (`U` = 0.93–1.00) and reaching 336 points on `Boss Rush` through stronger policy planning. It is followed by `gpt-6.2-sol` (**2.33**), `gemini-4-neon` (**3.17**), and `claude-fable-5-2` (**3.83**), whereas earlier/cheaper agents (`claude-opus-5-5` 6.33, `gpt-6-sol` 7.17, `deepseek-flash` 9.17, `gpt-5.6-terra` 10.83) struggle severely (`U` mostly <=0.30 or negative). Crucially, substantial headroom remains even for the leader: `Prospect` caps at 72/100 test score, and 43-mechanism `Boss Rush` caps at **U = 0.30** (`gpt-6.2-sol` 0.26, `gemini-4-neon` 0.11, and negative for every Claude and DeepSeek model). Replay diagnosis (§6) traces weak performance primarily to premature stopping and uninformative experimental probes.

[arXiv:2612.09581v1](https://arxiv.org/html/2612.09581v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Lab-Games provides an unusually clean, low-cost testbed pairing exact counterfactual mechanism ground truth with replayable logs, yet synthetic abstractions, post-release contamination risk, and CLI coupling bound external validity.

- **Limitations & confounders:** All 6 environments are deterministic synthetic Python simulations without real experimental noise, visual diagnostic artifacts, or literature grounding. The strongest agent already recovers `U` = 0.93–1.00 on four environments within 1 hour, concentrating remaining headroom in `Prospect` (72/100) and `Boss Rush` (`U` = 0.30). Because all instances share identical hidden mechanisms, public release of engine code means held-out seeds alone cannot prevent future training contamination (requiring no-play checks and periodic mechanism re-versioning). Scores also couple models to native CLIs, with slightly asymmetric cost accounting (main-agent tokens for Gemini; off-peak half-rate pricing for DeepSeek).
- **Remaining gap & next control:** Noisy stochastic measurements, masked sign-reversal effects requiring deliberate experimental amplification, and multimodal plot diagnosis remain unmeasured. Next controls should ship versioned private mechanism variants with stochastic observation noise and decoupled cross-harness checks.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.09581v1](https://arxiv.org/html/2612.09581v1) · [GitHub](https://github.com/xieTwim/Lab-Games) · [HuggingFace](https://huggingface.co/datasets/xieTwim/Lab-Games)
