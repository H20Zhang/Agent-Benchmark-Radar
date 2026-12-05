# DevOps-Gym Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-01-27` · [Original source](https://arxiv.org/html/2601.20882v1)<br>
> **Claude Code + Claude-4-Sonnet — Issue Resolving (310 tasks): 23.87%** (Tied best with OpenHands + Claude-4-Sonnet); **Claude Code + Claude-4-Sonnet — Build & Config / Monitoring / Test Gen: 51.85% / 20.56% / 13.87%** (All systems score 0% on 18 sequential 4-stage pipeline tasks)<br>
> <sub>Table 1, pass rates (%) across four DevOps stages on 30+ Java/Go repos (Build & Config 54, Monitoring 34, Issue Resolving 310, Test Generation 310). <em>Baseline suite stops at 2025-era checkpoints (no 2026 frontier reasoning models yet), and Build & Config (54) and Monitoring (34) are much smaller than the 310-task stages.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](devops-gym.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/devops-gym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-01-27` |
| **Core Focus** | An end-to-end containerized benchmark evaluating AI coding agents across four real-world DevOps stages—build & configuration, runtime monitoring, issue resolving, and test generation—plus sequential four-stage pipelines across 30+ Java and Go repositories. |
| **Evaluation Facets** | `Issue resolution and patching` · `Terminal and DevOps` · `Multi-language engineering` · `Test generation and verification` · `Code and research workspaces` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2601.20882v1) · [💻 Code](https://github.com/ucsb-mlsec/DevOps-Gym) · [🌐 Project](https://devops-gym.com/) · [📊 Results JSON](../data/results/devops-gym.json) · [📚 Citations: 16](https://www.semanticscholar.org/paper/b11371be8ac0cc4afac9ea95b0a071d37e9f7e87) |
| **Related Benchmarks** | [PatchBench](patchbench.en.md) · [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [MergeReady-Bench](mergeready-bench.en.md) · [SWE-bench-Live](swe-bench-live.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/devops-gym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/devops-gym-light.svg" />
  <img alt="DevOps-Gym primary-track score comparison chart (Issue Resolving Rate (%))" src="../assets/charts/devops-gym-light.svg" width="100%" />
</picture>

<sub>Issue Resolving Rate (%) · 32 recorded entries · 5 backbone models · Best recorded: 23.87% (Claude Code / Claude Sonnet 4) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/devops-gym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (abstract, four-stage DevOps curation and decontamination workflow, 30+ Java/Go Docker evaluation harness, Table 1 main results, Table 2 five-run stability study, end-to-end pipeline results, failure analysis, and limitations) and verified the official GitHub repository and project page online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2601.20882v1`): [arXiv HTML](https://arxiv.org/html/2601.20882v1) / [arXiv Abstract](https://arxiv.org/abs/2601.20882v1)
  - Official protocol and Docker harness (`Official code`): [GitHub ucsb-mlsec/DevOps-Gym](https://github.com/ucsb-mlsec/DevOps-Gym)
  - Official project page (`Project page`): [devops-gym.com](https://devops-gym.com/)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
DevOps-Gym moves software-engineering agent evaluation beyond isolated bug patching into the **full software DevOps cycle**, spanning **Build & Configuration**, **Runtime Monitoring**, **Issue Resolving**, **Test Generation**, and **sequential four-stage end-to-end pipelines**. Relative to Python single-stage precursors like SWE-bench, DevOps-Gym introduces two underrepresented operational stages—diagnosing broken compilation/dependency configurations (`Build & Config`) and triaging live runtime anomalies via logs, metrics, and profiling (`Monitoring`)—while shifting issue resolution and test generation into compiled enterprise Java and Go ecosystems.

Tasks are curated from 30+ real-world Java (Maven/Gradle) and Go repositories using a semi-automated extraction pipeline paired with expert verification. Every task runs inside an isolated Docker container formatted for Terminal-Bench compatibility, with Git history stripped and build artifacts sanitized so agents cannot cheat via commit logs and must actively interact with real compilers, build tools, monitoring commands, and test suites.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Scale and ecosystem**: Table 1 reports 708 standalone tasks across four stages—Build & Config (54), Monitoring (34), Issue Resolving (310), and Test Generation (310)—plus 18 sequential four-stage end-to-end pipeline tasks (Appendix Table 5 records 48/30/310/310) spanning 30+ real Java and Go repositories.
- **Executable verification**: Every stage uses deterministic execution checks (build/compile exit codes, runtime fault-localization and recovery assertions, Fail-to-Pass and Pass-to-Pass regression suites) inside containerized environments with Git history removed.
- **Controlled scaffold vs. model matrix**: The paper fixes `Claude-4-Sonnet` across four scaffolds (`Claude Code`, `OpenHands`, `mini-SWE-Agent`, `Aider`) and fixes `OpenHands` across five models (`Claude-4-Sonnet`, `o4-mini`, `Qwen3-Coder-30B`, `Gemini-2.5-Pro`, `DeepSeek-V3.1`), supplemented by a 5-round stability study on 50 tasks (Table 2).
- **Track separation**: `data/results/devops-gym.json` places the largest single-stage evaluation (`Issue Resolving`, n=310) on the primary track while preserving `Build & Config` (n=54), `Monitoring` (n=34), and `Test Generation` (n=310) on separate secondary tracks so heterogeneous stage sizes are never pooled.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2601.20882v1](https://arxiv.org/html/2601.20882v1), Table 1 (Section 4.2 Results) and Table 2 (Section 4.3 Stability).
- Experimental conditions: Table 1 (arXiv:2601.20882v1, containerized Terminal-Bench format across 30+ real Java and Go repositories): task resolution rate (%) for 8 agent-model configurations across Build & Config (54 tasks), Monitoring (34 tasks), Issue Resolving (310 tasks), and Test Generation (310 tasks).

| Agent + Model | Build & Config (%) | Monitoring (%) | Issue Resolving (%) | Test Generation (%) |
| --- | ---: | ---: | ---: | ---: |
| `Claude Code + Claude-4-Sonnet` | 51.85% | 20.56% | 23.87% | 13.87% |
| `OpenHands + Claude-4-Sonnet` | 42.59% | 14.70% | 23.87% | 11.61% |
| `OpenHands + o4-mini` | 24.07% | 8.82% | 10.32% | 8.70% |
| `OpenHands + Qwen3-Coder-30B` | 20.37% | 5.89% | 13.22% | 6.13% |
| `OpenHands + Gemini-2.5-Pro` | 16.66% | 11.76% | 10.96% | 2.90% |
| `OpenHands + DeepSeek-V3.1` | 11.11% | 0.00% | 14.20% | 3.22% |
| `mini-SWE-Agent + Claude-4-Sonnet` | 29.62% | 2.91% | 5.16% | 0.98% |
| `Aider + Claude-4-Sonnet` | 5.55% | 0.00% | 9.67% | 2.25% |

Key empirical findings:
1. **Substantial headroom across all four stages and 0% end-to-end**: Even the top-performing system (`Claude Code + Claude-4-Sonnet`) reaches **51.85%** on Build & Config, **23.87%** on Issue Resolving, **20.56%** on Monitoring, and **13.87%** on Test Generation. On the 18 end-to-end four-stage pipeline tasks, **every evaluated configuration scores 0%**, demonstrating that single-stage capabilities do not yet compose across the DevOps lifecycle.
2. **Scaffold sensitivity rivals model choice**: Holding `Claude-4-Sonnet` fixed, `Claude Code` achieves 51.85% Build & Config and 20.56% Monitoring versus 5.55% and 0.00% for `Aider` (and 29.62% / 2.91% for `mini-SWE-Agent`), highlighting how terminal interaction loops govern operational success.
3. **Run-to-run variance**: Across 5 independent rounds on a 50-task subset (Table 2), `Claude Code + Claude-4-Sonnet` averages 18.80% (STD 2.40, Pass@5 26.00%) while `OpenHands + o4-mini` averages 16.80% (STD 2.04, Pass@5 20.00%).
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: High scores on DevOps-Gym demonstrate single-host containerized terminal engineering on Java/Go repositories; they do **not** establish production SRE proficiency on distributed Kubernetes clusters, multi-service cascading outages, or infrastructure-as-code deployments.
- **Confounders**: (1) Evaluated models reflect mid/late-2025 checkpoints (`Claude-4-Sonnet`, `o4-mini`, `Gemini-2.5-Pro`, `DeepSeek-V3.1`, `Qwen3-Coder-30B`) rather than 2026 frontier reasoning releases; (2) `Build & Config` (54) and `Monitoring` (34) have much smaller sample sizes than the 310-task coding stages, with a minor count discrepancy between Table 1 (54/34) and Appendix Table 5 (48/30); (3) all source repositories are public GitHub projects, leaving residual pretraining exposure despite Git-history stripping.
- **Unmeasured gaps and next controls**: Next evaluations should benchmark 2026 frontier models under matched token/time budgets, add staged partial credit to break the 0% floor on end-to-end pipelines, and pair DevOps-Gym with cloud-native cluster benchmarks like [SREGym](sregym.md) and [Terminal-Bench 2.1](terminal-bench-2-1.md).
<!-- EVIDENCE:limitations:END -->
