# RepoClean Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-23` · [Original source](https://arxiv.org/html/2611.30350v1)<br>
> **mini-swe-agent 2.4.6 + GPT-6 Astra — Full Resolved / Coverage (200 tasks): 23.0% / 76.2%** (73.2% Recovery, 33.9 mean steps (2.3M input tokens), 15.0% Lite); **mini-swe-agent 2.4.6 + DeepSeek-V4.1-Flash — Full Resolved / Coverage (200 tasks): 21.5% / 71.0%** (293.0 mean steps (8.6× more steps, 77.9M input tokens); GLM-5.3 17.5%, GPT-6.1 Sol / Kimi K3 13.5%)<br>
> <sub>Table 3, Full 200-task Resolved (%) and Deletion Coverage (%) across 7 frontier/open-weight models under uniform mini-swe-agent 2.4.6 + Harbor (60-min timeout, hidden validation tests). <em>Python-only scope focused on test-breaking reinserted code, omits Claude and Gemini peers, and lacks a direct public dataset URL in v1.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](repoclean.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/repoclean.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-11-23` |
| **Core Focus** | A 200-task repository-level obsolete-code cleanup benchmark across 34 popular Python OSS repos constructed by AST-reinserting historically deleted code into current snapshots, evaluating safe deletion via hidden test suites and deletion coverage. |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Debugging and defect repair` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.30350v1) · [📊 Results JSON](../data/results/repoclean.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d8eab4966d20071f18af0d49ba1b5bef6df2d644) |
| **Related Benchmarks** | [SWE-Lancer](swe-lancer.en.md) · [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.en.md) · [MedSWE-Bench](medswe-bench.en.md) · [MergeReady-Bench](mergeready-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/repoclean-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/repoclean-light.svg" />
  <img alt="RepoClean primary-track score comparison chart (Resolved (%))" src="../assets/charts/repoclean-light.svg" width="100%" />
</picture>

<sub>Resolved (%) · 14 recorded entries · 7 backbone models · Best recorded: 23% (mini-swe-agent 2.4.6 / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/repoclean.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2611.30350v1 abstract, automated historical pure-deletion reinsertion pipeline across 34 popular Python OSS repos yielding 200 Full / 40 Lite tasks, leakage-hardened single-commit/timestamp-normalized workspaces, Table 3 main results across 7 frontier/open-weight models on Full and Lite, Table 4 file-hint ablation, Table 5 general-repair instruction ablation showing a 28.2–37.1 pp deletion-coverage drop, and Limitations). No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2611.30350v1`): [arXiv HTML](https://arxiv.org/html/2611.30350v1) / [arXiv Abstract](https://arxiv.org/abs/2611.30350v1)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
RepoClean (released 2026-11-23) isolates an under-measured axis of real software maintenance: **autonomously identifying and safely deleting obsolete, conflicting historical code across a working repository without writing new features or breaking existing functionality**. Relative to whole-stack migration benchmark [SWE Refactor Bench](swe-refactor-bench.en.md) or single-file CanItDelete, RepoClean contributes three clean evaluation shifts:
1. **Automated historical pure-deletion reinsertion**: Mines 34 popular Python repositories (>5,000 stars across web, dev tools, data, infra, scientific computing, and multimedia), using AST analysis to extract pure-deletion diff hunks (100–600 lines across 10–200 functions; mean gold patch **256.85 deleted lines across 15.62 files**) from mainline history and reinserting them into the current target commit $C_0$ wherever they break previously passing validation tests (mean 39.15 failing test files). Three-pass stability verification yields **200 Full** and **40 Lite** tasks.
2. **Coupled functional recovery and deletion-coverage metrics**: Because passing tests alone can be gamed by patching around dead code, RepoClean tracks full task `Resolved` (all tests restored, zero regressions), test `Recovery`, and line-level `Deletion Coverage` against the exact deletion-only gold patch.
3. **Three-layer anti-leakage workspace sanitization**: Strips all validation tests $T$, destroys `.git` history in favor of a single-commit repo, and normalizes every file/directory timestamp to `2000-01-01 00:00:00 UTC` so agents cannot exploit history or mtimes.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Uniform harness and isolated grading**: All 7 models (`GPT-6 Astra` [xhigh], `GPT-6.1 Sol` [high], `DeepSeek-V4.1-Flash` [max], `GLM-5.3` [max], `Kimi K3` [max], `Qwen3.8-27B`, `Qwen3.6-35B-A3B`) run in identical `mini-swe-agent 2.4.6` + `Harbor` containers (2 CPUs, 8 GB RAM, 60-min timeout, unlimited steps, no internet, validation tests withheld), with final patches graded in fresh 30-minute containers.
- **Controlled instruction ablations (Lite 40 tasks, Tables 4–5)**: (1) Adding file-path hints (without line numbers) tests whether file localization is the bottleneck; (2) replacing explicit cleanup prompts with a generic repair request tests whether agents clean up obsolete code unprompted.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2611.30350v1](https://arxiv.org/html/2611.30350v1), Table 3 (main Full 200 and Lite 40 results across 7 models), Table 4 (file-path hint ablation), and Table 5 (generic repair instruction ablation).
- Experimental conditions: Table 3 (arXiv:2611.30350v1, 200 Full and 40 Lite obsolete-code cleanup tasks across 34 popular Python OSS repos, mean gold patch 256.85 deleted lines across 15.62 files with 39.15 failing test files; uniform mini-swe-agent 2.4.6 + Harbor offline containers, 2 CPUs / 8 GB RAM, 60-min timeout, unlimited steps, validation tests hidden): Full Resolved (%), Recovery (%), Deletion Coverage (%), mean steps, and Lite Resolved (%) across 7 models.

| Model (mini-swe-agent 2.4.6) | Full Resolved (%) | Full Recovery (%) | Full Coverage (%) | Full Avg. Steps | Lite Resolved (%) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `GPT-6 Astra` | 23.0% | 73.2% | 76.2% | 33.9 | 15.0% |
| `DeepSeek-V4.1-Flash` | 21.5% | 67.6% | 71.0% | 293.0 | 20.0% |
| `GLM-5.3` | 17.5% | 72.5% | 70.7% | 201.4 | 17.5% |
| `GPT-6.1 Sol` | 13.5% | 67.4% | 70.2% | 33.7 | 15.0% |
| `Kimi K3` | 13.5% | 68.7% | 65.5% | 157.9 | 15.0% |
| `Qwen3.8-27B` | 9.5% | 58.4% | 52.2% | 120.1 | 10.0% |
| `Qwen3.6-35B-A3B` | 1.0% | 23.1% | 14.3% | 147.8 | 0.0% |

Key empirical takeaways:
1. **Deep frontier headroom (23.0% SOTA on Full 200)**: Even though every required modern implementation already exists in the codebase, top-ranked `GPT-6 Astra` resolves only **23.0%** (76.2% deletion coverage, 73.2% recovery). `DeepSeek-V4.1-Flash` reaches **21.5%** but requires **293.0 mean steps** (**8.6×** `GPT-6 Astra`'s 33.9 steps; 77.9M vs. 2.3M input tokens), followed by `GLM-5.3` (**17.5%**), `GPT-6.1 Sol` (**13.5%**), and `Kimi K3` (**13.5%**).
2. **High deletion coverage still fails, and file hints give uneven lift**: Among 1,201 unresolved runs, 12.4% deleted $\ge 90\%$ of gold lines yet failed full resolution. Giving exact file paths on Lite (Table 4) lifts `GPT-6.1 Sol` by **+12.5 pp** (15.0% $	o$ 27.5%) yet *drops* `DeepSeek-V4.1-Flash` by **-2.5 pp** (20.0% $	o$ 17.5%), proving cross-file dependency reasoning—not file localization—is the bottleneck.
3. **Without explicit cleanup requests, deletion coverage collapses by 28–37 pp**: Replacing cleanup wording with a generic repair instruction (Table 5) drops deletion coverage by **-37.1 pp** for `DeepSeek-V4.1-Flash` (69.7% $	o$ 32.7%), **-32.2 pp** for `GPT-6.1 Sol` (69.5% $	o$ 37.2%), and **-28.2 pp** for `Qwen3.8-27B` (50.0% $	o$ 21.8%), showing agents patch around dead code rather than removing it autonomously.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: RepoClean creates cleanly verifiable cleanup tasks via test-breaking reinsertions, yet it specifically measures **test-conflicting obsolete code** and does **not** directly evaluate silent dead-code removal where obsolete paths never trigger test failures; passing repo tests also cannot rule out regressions on untested paths.
- **Confounders**: (1) **Python-only scope**—the AST reinsertion pipeline covers 34 Python repos only, excluding statically typed compiled ecosystems (Rust/Go/C++/TS); (2) **Reasoning-effort spread & missing peers**—models run at vendor-specific effort tiers (Table 10: xhigh/high/max/default) and `Claude Opus 5.5` and `Gemini 4` are absent; (3) the 34 high-star Python repos exist in pretraining corpora; (4) v1 HTML does not yet publish a direct external dataset/code URL.
- **Unmeasured gaps and next controls**: Future releases should publish the 200-task dataset and containers openly, add `Claude Opus 5.5`, `GPT-6.2`, and `Gemini 4`, generalize AST extraction to statically typed languages, and add a silent-dead-code cleanup track.
<!-- EVIDENCE:limitations:END -->
