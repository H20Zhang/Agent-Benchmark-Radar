# SREGym Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-05-08 (verified against arXiv v4)` · [Original source](https://arxiv.org/html/2605.07161v4)<br>
> **Claude Code + Claude Sonnet 4.6 — Noisy E2E (90×3): 53.7%** (Clean E2E 60.7%; Noisy Diag 62.6% / Mitig 76.3%); **Codex + GPT-5.4 — Noisy E2E (90×3): 45.9%** (Clean E2E 53.3%; fastest TTM at 397.7s)<br>
> <sub>Table 3, End-to-End resolution (%) across 90 live Kubernetes problems × 3 runs under Noisy (■) and Clean (□) regimes. <em>Diagnosis oracle uses same-family Sonnet 4.6 (human κ=0.90), and Clean E2E drops to 10.3%–28.2% on the 13 novel failures.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](sregym.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/sregym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-05-08` |
| **Core Focus** | A live cloud-native Kubernetes SRE benchmark with 90 validated incidents across 5 microservice apps, 47 fault primitives (including eBPF and metastable failures), ambient noise injection, MCP tool interfaces, and decoupled diagnosis/mitigation oracles. |
| **Evaluation Facets** | `Terminal and DevOps` · `Debugging and defect repair` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.07161v4) · [💻 Code](https://github.com/SREGym/SREGym) · [📊 Results JSON](../data/results/sregym.json) · [📚 Citations: 23](https://www.semanticscholar.org/paper/22e9c3d3b34aa9442cb5c639998be48c03248f09) |
| **Related Benchmarks** | [Terminal-Bench](terminal-bench.en.md) · [Terminal-Bench 2.1](terminal-bench-2-1.en.md) · [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.en.md) · [AscendInfraBench](ascendinfrabench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/sregym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/sregym-light.svg" />
  <img alt="SREGym primary-track score comparison chart (Noisy E2E (%))" src="../assets/charts/sregym-light.svg" width="100%" />
</picture>

<sub>Noisy E2E (%) · 8 recorded entries · 3 backbone models · Best recorded: 53.7% (Claude Code / Claude Sonnet 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/sregym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2605.07161v4 abstract, live Kubernetes cluster architecture with 47 fault primitives and eBPF injection, MCP tool interface, 9-question checklist diagnosis oracle kappa=0.90 calibration, Tables 1–11 across all 90 clean/noisy tasks, novel-failure breakdown, command telemetry, and limitations) and verified the official GitHub repository online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2605.07161v4`): [arXiv HTML v4](https://arxiv.org/html/2605.07161v4) / [arXiv v4](https://arxiv.org/abs/2605.07161v4) / [arXiv v1](https://arxiv.org/abs/2605.07161v1)
  - Official cluster harness & problem suite (`Official code`): [GitHub SREGym/SREGym](https://github.com/SREGym/SREGym)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
SREGym evaluates **end-to-end site reliability engineering (SRE) diagnosis and online mitigation inside live cloud-native Kubernetes microservice clusters**. Relative to offline log-QA datasets or single-container terminal benchmarks (such as [DevOps-Gym](devops-gym.md)), SREGym connects agents via a standardized **MCP server interface** to 5 live microservice applications and introduces three realistic production pressures: (1) **full-stack fault injection** spanning 47 fault primitives and 3,623 viable fault-target pairs—including eBPF kernel/disk faults, Kubernetes misconfigurations, application bugs, and concurrent/metastable cascading failures; (2) **ambient background noise injection**, layering realistic distracting alerts and non-fatal anomalies on top of live incidents; and (3) **decoupled dual oracles** combining a 9-question structured LLM checklist for root-cause diagnosis (`Sonnet-4.6` reaches 95% agreement, Cohen's `κ = 0.90` with human SREs) and deterministic programmatic cluster-health/SLO probes for mitigation verification.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Scale and novelty stratification**: 90 validated live SRE problems split into `Ported` (34), `Similar Failures` (43), and `New Failures` (13 novel kernel/metastable faults), each executed across **3 independent runs** under both clean (□) and noisy (■) regimes (540 live cluster runs per agent configuration).
- **Systems and telemetry**: Compares two general-purpose coding agents (`Claude Code + Claude Sonnet 4.6`, `Codex + GPT-5.4`) against the specialized multi-agent SRE framework `Stratus` (with `Sonnet 4.6` and open-weight `Kimi K2.5`), tracking time-to-diagnose (TTD), time-to-mitigate (TTM), tokens, and read-to-write `kubectl` ratios (Tables 8–11).
- **Track separation**: `data/results/sregym.json` puts the realistic **Noisy E2E (%)** setting on the primary track and preserves **Clean E2E (%)** on a separate secondary track so clean-lab and noisy-production rates are never mixed.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2605.07161v4](https://arxiv.org/html/2605.07161v4), Table 3 (main clean/noisy results), Table 4 (novelty breakdown), and Table 1 (diagnosis judge human agreement).
- Experimental conditions: Table 3 (arXiv:2605.07161v4, 90 live Kubernetes SRE incidents × 3 runs = 270 trials under ambient background noise ■ vs clean baseline □): Diagnosis (%), Mitigation (%), and End-to-End resolution (%) across 4 frontier agent-model configurations.

| Agent + Model (Noise Regime) | Diag. (%) | Mitig. (%) | E2E (%) | TTD (s) | TTM (s) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `Claude Code + Claude Sonnet 4.6 (Noisy)` | 62.6% | 76.3% | 53.7% | 314.0 | 736.5 |
| `Codex + GPT-5.4 (Noisy)` | 59.3% | 61.9% | 45.9% | 218.1 | 397.7 |
| `Stratus + Claude Sonnet 4.6 (Noisy)` | 51.5% | 61.1% | 39.6% | 170.5 | 885.0 |
| `Stratus + Kimi K2.5 (Noisy)` | 38.1% | 41.9% | 26.7% | 656.4 | 1283.2 |
| `Claude Code + Claude Sonnet 4.6 (Clean)` | 72.6% | 75.6% | 60.7% | 292.5 | 702.0 |
| `Stratus + Claude Sonnet 4.6 (Clean)` | 61.5% | 78.5% | 54.8% | 114.0 | 771.1 |
| `Codex + GPT-5.4 (Clean)` | 70.0% | 63.7% | 53.3% | 176.4 | 376.0 |
| `Stratus + Kimi K2.5 (Clean)` | 40.4% | 40.4% | 27.4% | 674.5 | 1348.8 |

Key empirical takeaways:
1. **Generalist coding agents beat specialized SRE scaffolds, yet remain in the climbing tier**: Under ambient noise, `Claude Code + Claude Sonnet 4.6` leads at **53.7%** E2E (62.6% Diag., 76.3% Mitig.), outperforming `Codex + GPT-5.4` (**45.9%** E2E, fastest TTM at 397.7 s), `Stratus + Sonnet 4.6` (**39.6%**), and `Stratus + Kimi K2.5` (**26.7%**). Clean-regime E2E peaks at **60.7%** (`Claude Code + Sonnet 4.6`).
2. **Ambient noise severely penalizes rigid workflows**: Adding realistic background noise drops `Stratus + Sonnet 4.6` by **-15.2 pp** E2E (54.8% → 39.6%), `Codex + GPT-5.4` by -7.4 pp, and `Claude Code + Sonnet 4.6` by -7.0 pp, revealing premature lock-in to false leads.
3. **Sharp collapse on genuinely new failures (Table 4)**: On the 13 novel failures (clean), E2E plunges to **10.3%–28.2%** (`Claude Code` 28.2%, `Stratus + Sonnet 4.6` 17.9%, `Codex` 15.4%) versus 57.8%–63.7% on ported incidents, proving heavy reliance on familiar failure patterns.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: SREGym validates live troubleshooting and service recovery in controlled 5-application Kubernetes clusters; it does **not** certify production blast-radius safety when agents issue destructive `kubectl delete`/`patch`/`rollout` commands under strict enterprise change-control policies.
- **Confounders**: (1) **Same-family diagnosis judge risk**—the diagnosis oracle uses `Claude Sonnet 4.6` (calibrated at κ=0.90 vs. human), which shares the exact model family of the top-scoring agent (`Claude Code + Sonnet 4.6`); (2) only 4 configurations across 3 models are benchmarked, excluding late-2026 frontier releases (Opus 5, GPT-5.6/6, Gemini 3.8, DeepSeek-V4); (3) the 13-task `New Failures` slice has high variance (noisy runs anomalously score higher than clean for Claude Code on this tiny slice).
- **Unmeasured gaps and next controls**: Next work should pair cross-family blinded diagnosis judges with collateral-damage safety penalties, expand `New Failures` to 50+ incidents, and benchmark late-2026 frontier models alongside [DevOps-Gym](devops-gym.md) and [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.md).
<!-- EVIDENCE:limitations:END -->
