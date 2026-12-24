# GoodCodeBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-04` · [Original source](https://arxiv.org/html/2612.07307v4)<br>
> **mini-swe-agent + Claude Fable 5.2 — Resolved (3/3 Judge, N=100): 72.0%** (Best of 13 models (98% Gate 1, 72% LOFO; still fails 26/98 green builds)); **mini-swe-agent + GPT-6.1 Terra — Resolved (3/3 Judge, N=100): 71.0%** (Runner-up (98% Gate 1, 82% LOFO; top open-weight Kimi-K3 38.0%))<br>
> <sub>Table 2, Gate 1 build/test pass rate and unanimous 3-family judge Resolved (%) across 13 frontier models in unified offline mini-swe-agent containers on 100 real PR maintainability tasks. <em>Unanimous 3/3 judging lacks full maintainer human gold calibration; GPT-6 Astra casts 233 single-judge vetoes across 1,172 green builds and upstream reference commits may contain auxiliary edits.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](goodcodebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/goodcodebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-04` |
| **Core Focus** | Evaluates Pass-to-Pass repository-level code maintainability across 100 real GitHub PR review tasks spanning 91 repositories, 13 languages, and 7 offline Docker lanes, combining build/test guards (Gate 1), a 3-family reference-guided LLM judge panel (Gate 2), and static complexity/clone telemetry. |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Debugging and defect repair` · `Multi-language engineering` · `Architecture refactoring and review` · `Code and research workspaces` · `Answer quality` · `Execution success` · `Trajectory quality` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.07307v4) · [💻 Code](https://github.com/PeiYangLiu/GoodCodeBench) · [📦 Data](https://hub.docker.com/r/ttv56/goodcodebench) · [📊 Results JSON](../data/results/goodcodebench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d62476acdbea9e8555b487331d3e791f31381f4d) |
| **Related Benchmarks** | [PatchlessBench](patchlessbench.en.md) · [CyberPlayground](cyberplayground.en.md) · [NL2Repo-Pro](nl2repo-pro.en.md) · [SpaghettiCodeBench](spaghetticodebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/goodcodebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/goodcodebench-light.svg" />
  <img alt="GoodCodeBench primary-track score comparison chart (Resolved (%))" src="../assets/charts/goodcodebench-light.svg" width="100%" />
</picture>

<sub>Resolved (%) · 26 recorded entries · 13 backbone models · Best recorded: 72% (mini-swe-agent / Claude Fable 5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/goodcodebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary arXiv HTML full text (arXiv:2612.07307v4 Sections 1–8, Limitations, Ethics, and Appendix A, covering dataset composition Table 1, 13-model / 1,300-run leaderboard Table 2, Green-Test Trap archetypes Table 3, three-family judge vote breakdown Table 4, and LOFO bias audits) and verified the official GitHub repository and Docker Hub images online. No independent reproduction.

[arXiv:2612.07307v4](https://arxiv.org/html/2612.07307v4) · [Official code & data](https://github.com/PeiYangLiu/GoodCodeBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

GoodCodeBench measures **Pass-to-Pass repository-level maintainability resolution in real open-source pull requests**: even when a branch already builds and passes its tests, maintainers routinely request module decoupling, API cleanup, deduplication, or complexity reduction—structural requirements invisible to Fail-to-Pass repair suites.

- **Measurement object & leak-safe curation:** The benchmark curates 100 real PR review tasks (2022–2026; 27 from 2025–2026) across 91 GitHub repositories, 13 languages, and 7 offline Docker lanes (86% statically typed C/C++, Rust, JVM, C#, and Go), spanning Modularity (33%), API Design (25%), Duplication (20%), Complexity (18%), Testability (3%), and Readability (1%). Each task pins the pre-review commit `s` with later Git history, tags, reflogs, and remotes stripped under `network=none`, giving the agent only the terse verbatim review comment (median 322.5 chars) and scoped production files; on 23 signature-changing tasks, named test files are whitelisted strictly for call-site updates while log parsers enforce minimum executed test counts.
- **Compared to prior benchmarks:** Unlike Fail-to-Pass bug-fixing suites such as [SWE-bench](swe-bench.en.md), narrower single-language/rule-mined suites such as [SWE Refactor Bench](swe-refactor-bench.en.md) and [RepoClean](repoclean.en.md), or general review/merge gates such as [FineCR](finecr.en.md) and [MergeReady-Bench](mergeready-bench.en.md), GoodCodeBench combines 13-language offline build verification with a three-family reference-guided LLM judge panel (supplied with unmodified downstream callers and the hidden human follow-up commit) plus Lizard/Pygments static telemetry to expose the **Green-Test Trap**.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

GoodCodeBench evaluates 13 proprietary and open-weight models under one standardized offline execution harness and three-stage verification pipeline, explicitly auditing judge length and self-preference biases.

- **Uniform offline rollouts & 3-stage grading:** All 13 models (8 proprietary, 5 open-weight) run inside `network=none` Docker containers via `mini-swe-agent` at maximum native reasoning effort with a 200-step budget (1,300 rollouts). **Gate 1** verifies non-empty in-scope diffs, offline compilation, and passing repository test suites above task-specific minimum test counts. **Gate 2** feeds all 1,172 Gate 1 green builds as anonymized grading packets—containing the review comment, full pre-review files, candidate diff, test counts, AST-extracted unmodified downstream callers, and the grader-only human follow-up commit—to three independent model-family judges (`GPT-6 Astra`, `Claude Fable 5.2`, `Gemini 4 Carbon`) checking four boolean criteria plus a 5-point score (`>=4`), requiring 3/3 unanimity for `Resolved`. **Axis 3** runs Lizard and Pygments on 1,137 supported green builds for cyclomatic complexity and Type-1 clone deltas.
- **Bias & contamination audits:** Because lenient judges exhibit length bias (Spearman ρ = +0.178 for Fable 5.2, +0.188 for Carbon) and self-preference (Fable 5.2 passes 100.0% of its own green patches; Carbon passes 92.7%), 3/3 unanimity eliminates all 10 lone self-approvals, and leave-one-family-out (LOFO) checks keep top-tier rankings intact. Temporal checks show no significant correlation between score and PR date across all 13 models (all Holm-adjusted p > 0.11; `GPT-6 Astra` scores 70.4% on 2025–2026 PRs vs. 69.9% on 2022–2024).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (arXiv:2612.07307v4, N=100, counts equal percentages, * denotes open-weight): 13 models run in unified offline mini-swe-agent Docker containers (200-step cap, highest reasoning effort) on real PR maintainability critiques, reporting Gate 1 build/test pass rate, unanimous 3-family reference-guided judge Resolved (%), green-build conversion (Res. / Gate 1), and leave-one-family-out (LOFO) scores.

| Configuration / Model | Gate 1 (%) | Resolved (%) | 95% CI | Res. / Gate 1 (%) | LOFO (%) |
|---|---|---|---|---|---|
| Claude Fable 5.2 | 98 | 72 | [63, 81] | 73.5% | 72 |
| GPT-6.1 Terra | 98 | 71 | [62, 80] | 72.4% | 82 |
| GPT-6 Astra | 97 | 70 | [61, 79] | 72.2% | 84 |
| GPT-6.1 Sol | 97 | 69 | [60, 78] | 71.1% | 84 |
| Grok-4.7 | 94 | 49 | [39, 59] | 52.1% | 49 |
| Gemini 4 Carbon | 96 | 46 | [36, 56] | 47.9% | 46 |
| GPT-6 Luna | 96 | 40 | [30, 50] | 41.7% | 61 |
| Kimi-K3 * | 93 | 38 | [29, 48] | 40.9% | 38 |
| GLM-5.3 * | 78 | 33 | [24, 42] | 42.3% | 33 |
| DeepSeek-V4.1-Flash-1017 * | 96 | 28 | [20, 37] | 29.2% | 28 |
| Gemini 3.8 Flash | 97 | 26 | [18, 35] | 26.8% | 27 |
| Qwen3.8-27B * | 75 | 24 | [16, 33] | 32.0% | 24 |
| Gemma-4-31B-IT * | 57 | 4 | [1, 8] | 7.0% | 4 |

Across 1,300 rollouts, **90.2% (1,172/1,300)** pass Gate 1 with compiling builds and green tests—10 of 13 models stay green on 93%–98% of tasks—yet **51.4% (602/1,172)** of those green builds fail unanimous maintainability review, leaving an overall Resolved rate of only **43.8% (570/1,300)**. A frontier quartet clusters at **69%–72%**, led by `Claude Fable 5.2` (72%) and `GPT-6.1 Terra` (71%) ahead of `GPT-6 Astra` (70%) and `GPT-6.1 Sol` (69%), while still failing over a quarter of their own green patches. Open-weight models trail sharply: `Kimi-K3` (38%) and `GLM-5.3` (33%) lag the top four by 31–34 points (Holm-McNemar p <= 9.0e-5), and fast models like `Gemini 3.8 Flash` (97% Gate 1) and `DeepSeek-V4.1-Flash-1017` (96% Gate 1) resolve only 26% and 28%. Cross-file categories—API Design (36.6%) and Modularity (42.4%)—prove far harder than localized Duplication (53.1%) and Complexity (47.9%). Table 3 diagnoses four Green-Test Trap archetypes: half-finished migrations, cosmetic wrapper shells preserving old coupling, uncovered cache/edge-path omissions, and collateral over-refactoring; meanwhile static metrics confirm genuine structural cleanup yet remain gameable (`GLM-5.3` posts the steepest function-length reduction while resolving only 33%).

[arXiv:2612.07307v4](https://arxiv.org/html/2612.07307v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

GoodCodeBench brings repository-level maintainability into reproducible offline evaluation with published Docker images and full logs, yet judge threshold divergence, upstream reference noise, and single-PR scope define clear boundaries.

- **Limitations & confounders:** The three-family judge panel agrees unanimously on 66.9% of 1,172 green builds, with 233 of 388 splits driven by single-judge `GPT-6 Astra` vetoes (dropping Astra raises OpenAI models by 11–21 LOFO points). Without multi-annotator maintainer gold labels across candidate diffs, strictness cannot be decomposed cleanly into precision vs. false-negative over-rejection. Upstream human follow-up commits occasionally bundle auxiliary cleanups or implicit thread context, biasing strict judges against valid alternative designs. Repository test suites still miss concurrency bugs, C++/Rust memory-model issues, and latency regressions, and all 1,300 runs use a single scaffold (`mini-swe-agent`) with one attempt per task.
- **Remaining gap & next control:** Localized single-round PR reviews do not measure multi-quarter architectural rewrites, staged breaking API deprecations, or iterative human–agent review negotiation. Next controls should add maintainer-annotated calibration subsets for split judge votes, pair review grading with automated regression-test synthesis or differential fuzzing, and evaluate across multiple agent harnesses.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.07307v4](https://arxiv.org/html/2612.07307v4) · [GitHub](https://github.com/PeiYangLiu/GoodCodeBench) · [Docker Hub](https://hub.docker.com/r/ttv56/goodcodebench)
