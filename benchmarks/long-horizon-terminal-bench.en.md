# Long-Horizon-Terminal-Bench (LHTB) Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-07-09 (live board verified 2026-12-05)` · [Original source](https://zli12321.github.io/LHTB/)<br>
> **Terminus-2 + Grok 4.5 — Pass@1 at R≥0.95 (46 tasks): 28.3%** (13/46 solved, mean R=0.505, $11.19/task (best in paper & live board)); **Terminus-2 + Claude Fable 5 (Lehigh) — Pass@1 at R≥0.95 (46 tasks): 26.1%** (12/46 solved, mean R=0.487, $73.11/task (Lehigh verified addition))<br>
> <sub>Strict Pass@1 (R>=0.95, %) and Mean Subtask Reward R (0–1) across 46 90-minute containerized Harbor tasks on uniform Terminus-2. <em>79% of failures hit the 90-minute wall-clock timeout (confounding API speed), and the 4 Anthropic models were run by Lehigh University rather than Tencent.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](long-horizon-terminal-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/long-horizon-terminal-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-07-09` |
| **Core Focus** | A 46-task containerized Harbor benchmark across 9 domains testing 90-minute long-horizon terminal persistence (avg 239 episodes, 9.79M tokens, $10.79/task) with deterministic dense subtask rewards R in [0,1] and strict Pass@1 at R>=0.95. |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Terminal and DevOps` · `Debugging and defect repair` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2607.08964v3) · [🌐 Project](https://zli12321.github.io/LHTB/) · [📊 Results JSON](../data/results/long-horizon-terminal-bench.json) · [📚 Citations: 53](https://www.semanticscholar.org/paper/e00f9866d6bd7a031e0ee992462a1bd0d581b5e8) |
| **Related Benchmarks** | [Terminal-Bench](terminal-bench.en.md) · [AscendInfraBench](ascendinfrabench.en.md) · [SWE-Lancer](swe-lancer.en.md) · [MedSWE-Bench](medswe-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/long-horizon-terminal-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/long-horizon-terminal-bench-light.svg" />
  <img alt="Long-Horizon-Terminal-Bench primary-track score comparison chart (Pass@1 at R≥0.95 (%))" src="../assets/charts/long-horizon-terminal-bench-light.svg" width="100%" />
</picture>

<sub>Pass@1 at R≥0.95 (%) · 74 recorded entries · 28 backbone models · Best recorded: 28.3% (Terminus-2 / Grok 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/long-horizon-terminal-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2607.08964v3 abstract, 46 containerized long-horizon tasks across 9 domains, deterministic dense subtask reward R in [0,1] and R>=0.95 pass@1 protocol, Table 1 compute/cost telemetry for 17 models, timeout/partial-credit diagnostics, and limitations) and parsed the official live leaderboard script.js (v53) covering all 22 verified submissions (17 Tencent paper models, 4 Lehigh-verified Anthropic models, and post-paper Kimi K3). No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2607.08964v3`): [arXiv HTML v3](https://arxiv.org/html/2607.08964v3) / [arXiv v3](https://arxiv.org/abs/2607.08964v3) / [arXiv v1](https://arxiv.org/abs/2607.08964v1)
  - Official project and live leaderboard (`Official leaderboard`): [zli12321.github.io/LHTB](https://zli12321.github.io/LHTB/)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
Long-Horizon-Terminal-Bench (LHTB) directly succeeds the saturating [Terminal-Bench 2.1](terminal-bench-2-1.md) by measuring **sustained multi-hour autonomous terminal execution under extreme horizon pressure**. Relative to short-horizon terminal benchmarks, its 46 containerized Harbor tasks spanning 9 technical domains (software/reverse engineering, scientific simulation, climate/energy, multimodal imaging, ML reproduction, systems security, interactive games, professional workflows, and logic puzzles) require agents to average **239 episodes, 9.79M tokens, 88.9 wall-clock minutes, and $10.79 per task**.

To solve the resolution floor of binary pass/fail grading on ultra-hard workflows, LHTB replaces all-or-nothing evaluation with **deterministic, judge-free dense subtask reward functions `R ∈ [0, 1]`** while preserving strict `Pass@1` at `R ≥ 0.95`. Empirically, **79% of unresolved trajectories hit the 90-minute timeout, and 62.8% earn substantial partial credit invisible to binary grading**.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Uniform harness and timeout**: All 46 tasks execute inside Harbor containers with a strict **90-minute timeout** under one shared `Terminus-2` scaffold (except `GPT-5.3 Codex`, evaluated on `Codex`), isolating backbone long-horizon persistence from proprietary CLI scaffolding.
- **Dual-provenance live leaderboard**: arXiv v3 reports 17 models evaluated by Tencent; the official live `script.js` appends 4 Anthropic models independently verified by Lehigh University under the identical `Terminus-2` + 90-minute protocol (`Claude Fable 5`, `Claude Opus 4.8`, `Claude Sonnet 5`, `Claude Sonnet 4.6`), plus post-paper `Kimi K3` (2026-07-22).
- **Track separation**: `data/results/long-horizon-terminal-bench.json` records strict `Pass@1 (R ≥ 0.95, %)` across all 22 verified official entries on the primary track and preserves paired `Mean Normalized Reward R (0–1)` on a secondary track.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2607.08964v3](https://arxiv.org/html/2607.08964v3) (Section 3.1 & Table 1) and official live leaderboard [zli12321.github.io/LHTB](https://zli12321.github.io/LHTB/) (`script.js?v=53`, verified 2026-12-05).
- Experimental conditions: arXiv:2607.08964v3 Section 3.1 / Table 1 & official script.js (46 containerized 90-minute Harbor tasks under uniform Terminus-2 harness, GPT-5.3 Codex on Codex harness; plus 4 Lehigh-verified Anthropic models and post-paper Kimi K3): strict Pass@1 at R>=0.95 (%), tasks solved (/46), mean normalized subtask reward R (0–1), and mean cost/task (USD).

| Model (Provenance) | Pass@1 (R≥0.95, %) | Solved (/46) | Mean Reward R (0–1) | Mean Cost ($/task) |
| --- | ---: | ---: | ---: | ---: |
| `Grok 4.5` | 28.3% | 13 | 0.505 | $11.19 |
| `Claude Fable 5 (Lehigh verified)` | 26.1% | 12 | 0.487 | $73.11 |
| `Claude Opus 4.8 (Lehigh verified)` | 19.6% | 9 | 0.492 | $39.11 |
| `Claude Sonnet 5 (Lehigh verified)` | 17.4% | 8 | 0.497 | $60.37 |
| `GPT-5.6-sol` | 15.2% | 7 | 0.451 | $21.14 |
| `GPT-5.5` | 15.2% | 7 | 0.445 | $21.46 |
| `Kimi K3 (post-paper)` | 13.0% | 6 | 0.378 | N/A |
| `Claude Sonnet 4.6 (Lehigh verified)` | 8.7% | 4 | 0.373 | $38.00 |
| `MiniMax M3` | 6.5% | 3 | 0.385 | $6.13 |
| `Kimi K2.7 Code` | 6.5% | 3 | 0.367 | $8.31 |
| `DeepSeek V4 Pro` | 6.5% | 3 | 0.307 | $6.32 |
| `Qwen3.7 Max` | 4.3% | 2 | 0.296 | $7.78 |
| `Gemini 3.1 Pro` | 4.3% | 2 | 0.279 | $7.61 |
| `GLM 5.1` | 4.3% | 2 | 0.267 | $5.13 |

Key empirical takeaways:
1. **Wide frontier headroom (<30% peak Pass@1)**: `Grok 4.5` leads both metrics at **28.3%** Pass@1 (13/46, mean R **0.505**, $11.19/task), ahead of Lehigh-verified `Claude Fable 5` (**26.1%**, 12/46, R=0.487, $73.11/task), `Claude Opus 4.8` (**19.6%**, R=0.492), `Claude Sonnet 5` (**17.4%**, R=0.497), `GPT-5.6-sol` & `GPT-5.5` (**15.2%**, 7/46), and post-paper `Kimi K3` (**13.0%**, 6/46).
2. **Dense progress diverges from final completion**: `Claude Sonnet 5` ranks #2 in mean reward (**0.497**) above `Claude Fable 5` (0.487), yet crosses `R ≥ 0.95` on fewer tasks (8 vs. 12), distinguishing partial subtask progress from full end-to-end closure.
3. **Massive cost/efficiency dispersion**: `Grok 4.5` solves 13 tasks at $11.19/task versus $73.11/task for `Fable 5` (6.5× cost), while `Hy3` burns 25.33M tokens and 435 episodes yet completes only 1 task (2.2%).
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: LHTB measures long-horizon autonomous stamina under a single lightweight `Terminus-2` scaffold and a strict 90-minute wall-clock cap; it does **not** capture peak model ceilings under native agent CLIs (Claude Code / Codex) or unbounded multi-hour budgets.
- **Confounders**: (1) **Wall-clock latency penalty**—because 79% of failures are 90-minute timeouts, slower-decoding or heavy-thinking models are penalized by API latency rather than pure reasoning errors; (2) **cross-institution verification split**—the 4 Anthropic models were submitted by Lehigh University rather than Tencent, and `GPT-5.3 Codex` uniquely ran on Codex harness; (3) 46 tasks yield coarse 2.17 pp increments per task; (4) Autumn 2026 releases (`GPT-6 Astra`, `Claude Opus 5/5.5`) are not yet on the board.
- **Unmeasured gaps and next controls**: Next runs should introduce token-budget-matched controls independent of API wall-clock speed, add late-2026 frontier models, and expand beyond 46 tasks (read alongside [Terminal-Bench 2.1](terminal-bench-2-1.md) and [SWE Refactor Bench](swe-refactor-bench.md)).
<!-- EVIDENCE:limitations:END -->
