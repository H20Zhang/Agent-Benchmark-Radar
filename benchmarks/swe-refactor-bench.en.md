# SWE Refactor Bench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-08-24` · [Original source](https://arxiv.org/html/2608.23564v1)<br>
> **Claude Code + Claude Opus 5 (xhigh) — Composite Score (0–100): 47.0** (5/20 accepted across 3 stages, 92.8% behavioural pass, $74.9/task); **Codex + GPT-5.6 Sol (max) — Composite Score (0–100): 28.5** (4/20 accepted, 84.1% behavioural pass, $143.5/task)<br>
> <sub>Table 3, best reasoning-effort 3-stage composite Score (0–100) across 20 whole-repo migrations (867K LoC). <em>Only 5.4% of 520 runs pass all 3 stages (13/20 tasks at 0%), and competing model GPT-5.6-Sol executes Stage I Migration Audits.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-refactor-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-refactor-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-08-24` |
| **Core Focus** | A whole-repository stack migration benchmark of 20 OSS codebases (867,062 LoC across language, framework, platform, and build-toolchain migrations) evaluated via a 3-stage anti-blindness pipeline combining audit vetoes, 130,118 behavioural tests, and 6-agent adversarial verification. |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Multi-language engineering` · `Test generation and verification` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.23564v1) · [🌐 Project](https://lab.einsia.ai/swe-refactor-bench) · [📊 Results JSON](../data/results/swe-refactor-bench.json) · [📚 Citations: 11](https://www.semanticscholar.org/paper/d2bd15589f8cc086da44aa7b977bd35d5b8733f5) |
| **Related Benchmarks** | [MergeReady-Bench](mergeready-bench.en.md) · [MedSWE-Bench](medswe-bench.en.md) · [SecPRBench](secprbench.en.md) · [TestSuiteBench](testsuitebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-refactor-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-refactor-bench-light.svg" />
  <img alt="SWE Refactor Bench primary-track score comparison chart (Migration Score (0–100))" src="../assets/charts/swe-refactor-bench-light.svg" width="100%" />
</picture>

<sub>Migration Score (0–100) · 34 recorded entries · 8 backbone models · Best recorded: 47 (Claude Code (xhigh) / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-refactor-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2608.23564v1 abstract, 20 whole-repo stack migrations totaling 867,062 LoC across 4 classes, three-stage anti-blindness protocol—Stage I Migration Audit kappa=0.795, Stage II 130,118 fixed Behavioural Tests, Stage III 6-agent adversarial executable counterexample verification—Table 3 all 26 model-effort configurations and costs, failure anatomy, and limitations) and verified the official project page online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2608.23564v1`): [arXiv HTML](https://arxiv.org/html/2608.23564v1) / [arXiv Abstract](https://arxiv.org/abs/2608.23564v1)
  - Official project page (`Project page`): [lab.einsia.ai/swe-refactor-bench](https://lab.einsia.ai/swe-refactor-bench)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
SWE Refactor Bench targets **whole-repository stack migrations and architectural refactoring** rather than localized bug patches. Its 20 real open-source repositories total **867,062 lines of code** across four migration classes—**7 language migrations** (e.g., C→Rust, Go→Zig), **7 framework migrations** (e.g., Flask→Starlette, Vue→React), **3 platform migrations** (e.g., SQLite POSIX→wasm32-wasi), and **3 build-toolchain migrations** (e.g., Autotools→CMake, Maven→Gradle)—with **6–30 hour execution budgets** per task.

Relative to unit-test-only coding benchmarks, its core methodological innovation directly confronts **verification blindness** (where agents pass 90%+ of existing tests via legacy wrappers or partial hacks) through a **three-stage veto pipeline**:
1. **Stage I Migration Audit**: 136 task-specific compliance criteria voted 3× by `GPT-5.6-Sol` (`κ = 0.795` vs. human engineers) to veto fake or incomplete migrations;
2. **Stage II Fixed Behavioural Tests**: **130,118 fixed behavioural tests** requiring strict 100% pass;
3. **Stage III Agentic Verification**: 6 independent coding agents (1 hour each) actively hunt for executable counterexamples exposing regressions or unmigrated remnants.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Evaluation scale**: 20 whole-repo migrations × 26 model-and-effort configurations (sweeping reasoning effort for `Claude Opus 5`, `GPT-5.6 Sol`, `Claude Sonnet 5`, and `GPT-5.6 Luna`, plus `max` effort for `Kimi K3`, `Qwen 3.8 Max`, `DeepSeek V4 Flash`, and `GLM 5.2`), totaling **520 long-horizon migration runs**.
- **Scoring rigor**: Across all 520 runs, only **28 (5.4%)** pass all three stages, and **13 of 20 tasks have zero accepted runs**; Table 3 reports a 0–100 composite `Score` (Eq. 4), fixed `Behavioural pass (%)`, and mean API cost (`USD/task`).
- **Track separation**: `data/results/swe-refactor-bench.json` records each model's best configuration (8 models) on the primary track and preserves all 26 model-by-effort sweep entries on a separate secondary track.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2608.23564v1](https://arxiv.org/html/2608.23564v1), Table 3 (26 model-effort configurations and costs).
- Experimental conditions: Table 3 (arXiv:2608.23564v1, 20 whole-repo stack migrations totaling 867,062 LoC, 6–30h budgets, 3-stage verification protocol): best reasoning-effort configuration per model across composite Score (out of 100, Eq. 4), fixed Behavioural pass (%), and mean API cost (USD/task).

| Agent + Model (Best Effort) | Score (/100) | Behavioural pass (%) | Cost (USD/task) |
| --- | ---: | ---: | ---: |
| `Claude Code + Claude Opus 5 (xhigh)` | 47.0 | 92.8% | $74.9 |
| `Codex + GPT-5.6 Sol (max)` | 28.5 | 84.1% | $143.5 |
| `Claude Code + Kimi K3 (max)` | 19.5 | 93.9% | $28.9 |
| `Claude Code + Claude Sonnet 5 (medium)` | 15.0 | 73.9% | $11.9 |
| `Codex + GPT-5.6 Luna (max)` | 10.5 | 89.1% | $2.8 |
| `Claude Code + Qwen 3.8 Max (max)` | 10.0 | 74.7% | $14.5 |
| `Claude Code + DeepSeek V4 Flash (max)` | 7.0 | 90.7% | $4.3 |
| `Claude Code + GLM 5.2 (max)` | 6.5 | 85.2% | $17.5 |

Key empirical takeaways:
1. **Stark gap between static test pass and real migration validity**: `Kimi K3 (max)` reaches the highest fixed behavioural pass rate (**93.9%**) and `DeepSeek V4 Flash (max)` hits **90.7%**, yet Stage I audit vetoes and Stage III adversarial counterexamples slash their final scores to **19.5** and **7.0** (0/20 accepted for V4 Flash), quantifying verification blindness directly.
2. **Clear frontier hierarchy with wide headroom (<50/100)**: `Claude Code + Claude Opus 5 (xhigh)` leads decisively at **47.0 / 100** (5/20 accepted, $74.9/task), ahead of `Codex + GPT-5.6 Sol (max)` at **28.5** (4/20 accepted, $143.5/task) and `Claude Code + Kimi K3 (max)` at **19.5** (2/20, $28.9/task).
3. **Non-monotonic reasoning-effort scaling**: `Claude Opus 5` peaks at `xhigh` (47.0) before dropping at `max` (31.0), and `Claude Sonnet 5` peaks at `medium` (15.0) over `high`/`xhigh`/`max` (6.0–9.0), showing that excessive reasoning budgets can induce over-engineering or constraint drift.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: SWE Refactor Bench exposes authentic whole-repo migration failure modes, but its 0–100 score is a composite rubric (pure 3-stage acceptance peaks at 25% = 5/20) over just 20 repositories, so small 3–5 point differences among lower-scoring models do **not** establish reliable ranking separation.
- **Confounders**: (1) **Same-model Stage I auditor**—`GPT-5.6-Sol` conducts the 3-vote Migration Audit while also being a primary evaluated competitor (despite κ=0.795 human calibration); (2) **costly non-deterministic Stage III adversarial agents**—6 one-hour verifier agents make exact external reproduction expensive ($75–$143.5/task for top runs); (3) **harness coupling**—models run in provider-native CLIs (`Claude Code` vs. `Codex`) without cross-harness controls; (4) 13 of 20 tasks currently sit at a 0% acceptance floor.
- **Unmeasured gaps and next controls**: Future work should pin open verifier snapshots, cross-check Stage I audits with non-competing judges, run matched-harness ablations, and expand beyond 20 repositories (contextualized alongside [E2E-SWE](e2e-swe.md), [WideSWE](wideswe.md), and [FeatureBench](featurebench.md)).
<!-- EVIDENCE:limitations:END -->
