# Terminal-Bench 2.1 Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-05-06 (Harbor Hub live board reached 87.4% by Sep 2026)` · [Original source](https://www.tbench.ai/news/terminal-bench-2-1)<br>
> **Codex CLI + GPT-5.3-Codex — TB 2.1 Release Audit (89 tasks): 79.1%** (Release best (+5.8 pp vs TB 2.0); Opus 4.6 + Claude Code jumped +12.1 pp to 70.1%); **Codex + GPT-6 Astra (high) — Harbor Hub Live (445 trials): 87.4%** (±1.8%, 0.0% Hacks (submitted 2026-09-03, saturated >=80%))<br>
> <sub>May 6, 2026 tbench.ai 14-agent release audit and Harbor Hub 89×5 (445-trial) official live leaderboard Accuracy (%). <em>Live leaderboard now sits above 85% saturation, and 32x timeout ablations show short wall-clock caps strongly confound harness comparisons.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](terminal-bench-2-1.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/terminal-bench-2-1.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-05-06` |
| **Core Focus** | The continuously validated 2026 revision of Terminal-Bench repairing 28 of 89 containerized terminal tasks (16 spec-verifier mismatches, 12 drift, 8 environment defects) with 445-trial Harbor Hub live tracking and automated hack detection. |
| **Evaluation Facets** | `Terminal and DevOps` · `Debugging and defect repair` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.08417v1) · [💻 Code](https://github.com/harbor-framework/terminal-bench-2-1) · [🌐 Project](https://www.tbench.ai/news/terminal-bench-2-1) · [🏆 Leaderboard](https://hub.harborframework.com/datasets/terminal-bench/terminal-bench-2-1/latest?tab=leaderboard) · [📊 Results JSON](../data/results/terminal-bench-2-1.json) · [📚 Citations: 5](https://www.semanticscholar.org/paper/9f3037909e33b7ad8fd637dad22f363b94b7ecfa) |
| **Related Benchmarks** | [SREGym](sregym.en.md) · [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.en.md) · [Terminal-Bench](terminal-bench.en.md) · [AscendInfraBench](ascendinfrabench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/terminal-bench-2-1-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/terminal-bench-2-1-light.svg" />
  <img alt="Terminal-Bench 2.1 primary-track score comparison chart (Accuracy (%))" src="../assets/charts/terminal-bench-2-1-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 36 recorded entries · 19 backbone models · Best recorded: 87.4% (Codex (high) / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/terminal-bench-2-1.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read both the official 2026-05-06 release announcement (tbench.ai paired 14-agent TB 2.0 vs 2.1 comparison) and the complete methodological audit paper HTML (arXiv:2611.08417v1 covering the 28/89 repaired tasks, 19-agent Spearman rho=0.958 analysis, and 32x timeout ablation), plus scraped all 22 live entries (with 445-trial error bars and hack rates) from Harbor Hub. No experiment reproduction.
- Reviewed sources:
  - Official release & paired audit blog (`Official release 2026-05-06`): [tbench.ai Terminal-Bench 2.1](https://www.tbench.ai/news/terminal-bench-2-1)
  - Continuous-validation audit paper (`arXiv:2611.08417v1`): [arXiv HTML](https://arxiv.org/html/2611.08417v1) / [arXiv Abstract](https://arxiv.org/abs/2611.08417v1)
  - Official task repository (`Official code`): [GitHub harbor-framework/terminal-bench-2-1](https://github.com/harbor-framework/terminal-bench-2-1)
  - Official Harbor Hub live leaderboard (`Official leaderboard`): [Harbor Hub TB 2.1](https://hub.harborframework.com/datasets/terminal-bench/terminal-bench-2-1/latest?tab=leaderboard)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
Terminal-Bench 2.1 is both an **89-task containerized terminal engineering benchmark** (spanning compilation, systems administration, security, scientific computing, and debugging) and a landmark demonstration of **continuous benchmark validation**. Relative to its November 2025 precursor Terminal-Bench 2.0, version 2.1 repairs **28 of 89 tasks (31.5%)** across three defect classes: (1) **16 specification–verification mismatches** (e.g., `polyglot-c-py` rising from 5.0% to 80.0% and `sam-cell-seg` from 0.0% to 53.3%); (2) **12 task/upstream drift failures** (e.g., `caffe-cifar-10` recovering from 5.0% to 69.2%); and (3) **8 environment/resource constraints** (with overlapping defects).

The companion audit paper (`arXiv:2611.08417v1`) evaluates 19 paired agent configurations across both versions: while overall rank correlation remains high (Spearman `ρ = 0.958`), individual agent accuracy jumps by up to **+12.1 pp** (`Claude Code + Opus 4.6`: 58.0% → 70.1%) and shifts rankings by up to **3 positions**. Crucially, extending timeouts by 32× closes a ~20 pp gap between `Codex` and `Terminus-2` on `GPT-5.4`, proving that tight wall-clock limits act as a major scaffold confounder.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Harbor containers and 5× replication**: All 89 tasks run inside standardized Harbor Docker containers; Harbor Hub live leaderboard entries execute **5 trials per task (445 trials total)**, reporting mean accuracy, 95% confidence margins, token usage, total USD cost, and automated **Hacks (%)** audit deductions.
- **Anti-gaming transparency**: Harbor Hub surfaces shortcut/hack rates alongside accuracy—most notably flagging **-9.0% Hacks** on `Cursor CLI + Grok 4.5 (high)` compared to 0.0%–0.9% across other frontier entries.
- **Strict dual-track separation**: `data/results/terminal-bench-2-1.json` records all 22 live Harbor Hub 445-trial entries on the primary track (including all 5 `GPT-6 Astra` effort tiers) and preserves the 14 paired May 6, 2026 release-audit entries (TB 2.0 vs. TB 2.1) on a separate secondary track.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [Harbor Hub TB 2.1 live leaderboard](https://hub.harborframework.com/datasets/terminal-bench/terminal-bench-2-1/latest?tab=leaderboard) (verified 2026-12-05), [tbench.ai 2026-05-06 announcement](https://www.tbench.ai/news/terminal-bench-2-1), and [arXiv:2611.08417v1](https://arxiv.org/html/2611.08417v1).
- Experimental conditions: Harbor Hub Terminal-Bench 2.1 official live leaderboard (89 tasks × 5 trials = 445 trials, verified 2026-12-05): Accuracy (%), confidence half-width (± %), automated hack/shortcut flag rate (Hacks %), and total run cost (USD) for leading distinct configurations.

| Agent + Model | Accuracy (%) | Margin (± %) | Hacks (%) | Total Cost (USD) |
| --- | ---: | ---: | ---: | ---: |
| `Codex + GPT-6 Astra (high)` | 87.4% | 1.8% | 0.0% | $773.50 |
| `Claude Code + Claude Fable 5 (xhigh)` | 83.8% | 2.3% | -0.2% | $552.67 |
| `Codex + GPT-5.5 (xhigh)` | 83.2% | 2.2% | -0.2% | $2059.19 |
| `Terminus 2 + Claude Fable 5 (high)` | 80.5% | 2.3% | 0.0% | $438.64 |
| `Cursor CLI + Grok 4.5 (high)` | 79.3% | 2.9% | -9.0% | $134.09 |
| `Claude Code + Claude Opus 4.8 (high)` | 78.9% | 2.6% | 0.0% | $286.94 |
| `Codex + GPT-5.6 Terra (max)` | 78.4% | 2.5% | -0.2% | $421.15 |
| `mini-SWE-agent + Muse Spark 1.1 (xhigh)` | 76.2% | 2.4% | 0.0% | $198.05 |
| `Codex + GPT-5.6 Luna (max)` | 75.7% | 2.6% | -0.9% | $241.45 |
| `Claude Code + Claude Sonnet 5 (high)` | 74.6% | 3.2% | -0.7% | $288.18 |
| `Terminus 2 + Gemini 3 Pro (high)` | 73.9% | 2.5% | -0.5% | $224.44 |
| `Claude Code + Claude Opus 4.7 (max)` | 68.9% | 2.8% | -0.5% | $599.52 |
| `Gemini CLI + Gemini 3.1 Pro (high)` | 65.8% | 3.3% | -0.2% | $236.49 |
| `Claude Code + GLM-5.1 (max)` | 58.6% | 2.4% | 0.0% | $277.14 |

Key findings and saturation diagnosis:
1. **Crossed ≥80% saturation ceiling (87.4% peak)**: At its May 2026 release, `Codex CLI + GPT-5.3-Codex` led at **79.1%** (+5.8 pp over TB 2.0). By September 2026 on Harbor Hub, `Codex + GPT-6 Astra (high)` reached **87.4% ± 1.8%** (`medium` 87.0%, `low`/`max` 86.7%, `xhigh` 85.8%), `Claude Code + Claude Fable 5 (xhigh)` hit **83.8%**, `Codex + GPT-5.5 (xhigh)` hit **83.2%**, and `Terminus 2 + Fable 5` reached **80.5%**.
2. **Audit repairs reshuffle rankings**: Fixing 28 broken verifiers/environments lifted `Claude Code + Opus 4.6` by **+12.1 pp** (58.0% → 70.1%), `Gemini CLI + Gemini 3 Flash` by +9.4 pp, and `Codex + GPT-5.4 mini` by +8.3 pp, while `Terminus 2 + GPT-5.4 mini` dipped -0.9 pp.
3. **Diminishing returns to reasoning effort**: Raising `GPT-6 Astra` from `low` (86.7%, $463.45) to `max` (86.7%, $1,069.75) more than doubles cost with zero accuracy gain, peaking at `high` (87.4%, $773.50).
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: With frontier systems exceeding 85% and overlapping within ±1.8%–±2.3% confidence intervals, Terminal-Bench 2.1 now saturates single-container short-to-medium terminal tasks; it does **not** discriminate multi-hour autonomous planning, cross-repo software migrations, or distributed cloud operations.
- **Confounders**: (1) **Timeout sensitivity**—32× timeout expansion eliminates ~20 pp of harness variance on GPT-5.4; (2) **shortcut/hack discrepancies** (e.g., -9.0% Hacks on `Cursor CLI + Grok 4.5`); (3) **ceiling noise**—89 tasks cannot cleanly separate systems clustered between 85.8% and 87.4%; (4) inherited TB 2.0 public tasks accumulate gradual training exposure over time.
- **Unmeasured gaps and next controls**: Because TB 2.1 is now saturated (high-frequency SOTA tracking paused per radar policy), next-generation terminal evaluation should shift toward 90-minute dense-reward workflows ([Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.md)), live Kubernetes SRE ([SREGym](sregym.md)), and whole-repo migrations ([SWE Refactor Bench](swe-refactor-bench.md)).
<!-- EVIDENCE:limitations:END -->
