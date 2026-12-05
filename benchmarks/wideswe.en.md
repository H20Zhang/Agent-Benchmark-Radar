# WideSWE Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-09-27` · [Original source](https://arxiv.org/html/2609.33382v1)<br>
> **Codex CLI + GPT-5.6-sol — Overall Case Success (120 cases): 42.50%** (63.64% Repo / 41.67% Bugfix / 43.33% Feature (86.7 API calls)); **Claude Code + Qwen 3.8 Max — Overall Case Success (120 cases): 37.50%** (Top open-weight model and #1 Bugfix at 48.33%)<br>
> <sub>Table 1, conjunctive Overall Case Success (%) across 120 cross-repo tasks (60 Bugfix + 60 Feature, 253 target repos). <em>Only GPT-5.6-sol was tested on both Codex CLI and Claude Code (10 pp harness delta); the other 5 models ran only on Claude Code.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](wideswe.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/wideswe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-09-27` |
| **Core Focus** | A cross-repository software engineering benchmark of 120 real multi-repo tasks (60 bugfix, 60 feature) spanning 253 target repositories and 41 ecosystems (up to 20 context repos), requiring conjunctive F2P/P2P passage across every affected repository. |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Multi-language engineering` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.33382v1) · [💻 Code](https://github.com/ZJU-ACES-ISE/WideSWE) · [📊 Results JSON](../data/results/wideswe.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/008876c2fdc37b7c912ee5e2eec8c59fcaf482ec) |
| **Related Benchmarks** | [SWE-bench Pro](swe-bench-pro.en.md) · [SWE-Lancer](swe-lancer.en.md) · [MergeReady-Bench](mergeready-bench.en.md) · [Multi-SWE-bench](multi-swe-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/wideswe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/wideswe-light.svg" />
  <img alt="WideSWE primary-track score comparison chart (Overall Case Success (%))" src="../assets/charts/wideswe-light.svg" width="100%" />
</picture>

<sub>Overall Case Success (%) · 14 recorded entries · 6 backbone models · Best recorded: 42.5% (Codex CLI / GPT-5.6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/wideswe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2609.33382v1 abstract, curation of 120 real cross-repository tasks spanning 253 target repos across 41 ecosystems from 103 GitHub orgs, 96 producer-consumer and 24 parallel-propagation topologies, Table 1 main results, Table 4 joint vs independent ablation, Table 8 granular F2P/P2P breakdowns, and limitations) and verified the official GitHub repository online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2609.33382v1`): [arXiv HTML](https://arxiv.org/html/2609.33382v1) / [arXiv Abstract](https://arxiv.org/abs/2609.33382v1)
  - Official code & multi-repo harness (`Official code`): [GitHub ZJU-ACES-ISE/WideSWE](https://github.com/ZJU-ACES-ISE/WideSWE)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
As single-repository issue patching saturates at **99.4%** on [SWE-Bench Pro V2](swe-bench-pro-v2.md), WideSWE isolates the next structural bottleneck in real-world software engineering: **coordinated multi-repository bug-fixing and feature propagation across interdependent codebases**. Relative to single-repo SWE benchmarks, WideSWE mines **120 real cross-repository tasks** (60 Bugfix + 60 Feature) spanning **253 target repositories** and up to **20 simultaneous context repositories** across **41 ecosystems** from 103 top GitHub organizations, capturing both **producer-consumer contract updates (96 tasks)** and **parallel propagation (24 tasks)**.

Verification is strictly conjunctive: a `Case` succeeds only when every affected target repository passes all **2,815 Fail-to-Pass** and **22,139 Pass-to-Pass** executable tests together.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Scale and verification**: 120 cross-repo tasks (60 Bugfix, 60 Feature), 253 target repos, 2,815 F2P and 22,139 P2P deterministic container tests.
- **Model & harness controls**: Compares 6 late-2026 models inside `Claude Code` (`Qwen 3.8 Max`, `Claude Opus 5`, `GPT-5.6-sol`, `DeepSeek V4 Pro`, `GLM 5.3`, `Gemini 3.8 Flash`) plus `Codex CLI + GPT-5.6-sol` to isolate harness impact (+10.00 pp on the identical model).
- **Joint vs. independent ablation (Table 4)**: Joint multi-repo execution beats per-repo independent execution on overall success (40.45% vs. 35.96%), cross-repo features (43.33% vs. 31.67%), and API calls (94.7 vs. 296.6, -68%).
- **Track separation**: `data/results/wideswe.json` places strict conjunctive `Overall Case Success (%)` on the primary track and individual-repository `Overall Repo Success (%)` on a secondary track.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2609.33382v1](https://arxiv.org/html/2609.33382v1), Table 1 (main results), Table 4 (joint vs. independent ablation), and Table 8 (test-level F2P/P2P rates).
- Experimental conditions: Table 1 (arXiv:2609.33382v1, 120 real cross-repository tasks = 60 Bugfix + 60 Feature across 253 target repos, up to 20 context repos, 2,815 F2P and 22,139 P2P tests; all target repos must pass for Case success): Overall Case (%), Repo (%), Bugfix Case (%), Feature Case (%), and mean API calls across 7 configurations.

| Agent + Model | Overall Case (%) | Repo (%) | Bugfix (%) | Feature (%) | Mean API Calls |
| --- | ---: | ---: | ---: | ---: | ---: |
| `Codex CLI + GPT-5.6-sol` | 42.50% | 63.64% | 41.67% | 43.33% | 86.7 |
| `Claude Code + Qwen 3.8 Max` | 37.50% | 56.92% | 48.33% | 26.67% | 177.1 |
| `Claude Code + Claude Opus 5` | 35.00% | 55.34% | 41.67% | 28.33% | 160.2 |
| `Claude Code + GPT-5.6-sol` | 32.50% | 56.92% | 33.33% | 31.67% | 134.8 |
| `Claude Code + DeepSeek V4 Pro` | 26.67% | 47.83% | 38.33% | 15.00% | 160.2 |
| `Claude Code + GLM 5.3` | 20.00% | 39.92% | 30.00% | 10.00% | 151.1 |
| `Claude Code + Gemini 3.8 Flash` | 10.83% | 15.81% | 21.67% | 0.00% | 146.1 |

Key empirical takeaways:
1. **95%–99% single-repo giants drop to ≤42.5% across repositories**: `Codex CLI + GPT-5.6-sol` leads at **42.50%** Overall Case success (63.64% Repo, 86.7 API calls), followed by open-weight `Claude Code + Qwen 3.8 Max` at **37.50%** (and #1 on Bugfix at **48.33%**) and `Claude Code + Claude Opus 5` at **35.00%**. `Gemini 3.8 Flash` collapses to **0.00%** on cross-repo features.
2. **Incomplete cross-repo propagation dominates failures**: In **48 of 69 failed cases** for top-ranked `Codex CLI + GPT-5.6-sol`, at least one repository passes all its F2P tests—meaning agents solve isolated repos yet fail to identify or synchronize every dependent repository.
3. **Strong harness leverage and Bugfix-vs-Feature cliff**: Moving `GPT-5.6-sol` from `Claude Code` (32.50%, 134.8 API) to `Codex CLI` (42.50%, 86.7 API) gains **+10.00 pp** while cutting API calls by 36%; outside `Codex + GPT-5.6-sol`, every model falls below 32% on cross-repo features.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: WideSWE cleanly diagnoses static/unit-tested multi-repository API and bug propagation, but does **not** test live cross-service runtime deployment (see [SREGym](sregym.md)) or greenfield multi-repo architecture design.
- **Confounders**: (1) **Asymmetric harness testing**—only `GPT-5.6-sol` was run on both `Codex CLI` and `Claude Code`, leaving open whether `Qwen 3.8 Max`, `Opus 5`, or `DeepSeek V4 Pro` would shift under alternative CLIs; (2) 120 cases (60 per split) yield 0.83 pp overall / 1.67 pp split granularity; (3) mined from historical public GitHub orgs requiring rolling cutoffs against future pretraining exposure.
- **Unmeasured gaps and next controls**: Next steps should evaluate `GPT-6` and `Claude Opus 5.5` across matched harnesses, introduce rolling post-cutoff multi-repo PRs, and track the single-repo-to-multi-repo transfer gap against [SWE-Bench Pro V2](swe-bench-pro-v2.md) and [FeatureBench](featurebench.md).
<!-- EVIDENCE:limitations:END -->
