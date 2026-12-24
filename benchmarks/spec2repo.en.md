# Spec2Repo

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-08` · [Original source](https://arxiv.org/html/2612.13254v2)<br>
> **mini-swe-agent + Claude Opus 5 — FCR (150 tasks, 1,962 capabilities): 73.2%** (Best of 12 configs (resolves only 13/150 = 8.7% despite 91.9% raw test pass rate)); **Claude Code + Kimi K3 — FCR (150 tasks, open-weight best): 62.0%** (Best open-weight configuration (7/150 resolved; 54.3% under mini-swe-agent))<br>
> <sub>Table 3, Functional Completion Rate FCR (%) and resolved task counts across 6 frontier models under mini-swe-agent v2.4.6 and production CLI agents (Claude Code / Codex) on 150 five-language tasks. <em>Single run per config and v2 paper does not yet list a public task repository URL; 5.2% of 1,000 sampled failures stem from spec ambiguity or non-code issues.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](spec2repo.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/spec2repo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-08` |
| **Core Focus** | Evaluates from-scratch repository generation across 150 multi-component tasks in 5 languages (Python, TypeScript, Rust, Java, Go) from EARS behavioral specifications alone, graded exclusively through declared public interfaces via 16,597 hidden tests grouped into 1,962 capabilities (FCR). |
| **Evaluation Facets** | `Code generation and algorithms` · `Repo-scale engineering and features` · `Multi-language engineering` · `Test generation and verification` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.13254v2) · [📊 Results JSON](../data/results/spec2repo.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/4124ce2c4e62555e1b507d9140f084213e97b1c6) |
| **Related Benchmarks** | [SpaghettiCodeBench](spaghetticodebench.en.md) · [SWE-OpenHarmony](swe-openharmony.en.md) · [NL2Repo-Pro](nl2repo-pro.en.md) · [NL2FullStack](nl2fullstack.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/spec2repo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/spec2repo-light.svg" />
  <img alt="Spec2Repo primary-track score comparison chart (FCR (%))" src="../assets/charts/spec2repo-light.svg" width="100%" />
</picture>

<sub>FCR (%) · 24 recorded entries · 6 backbone models · Best recorded: 73.2% (mini-swe-agent / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/spec2repo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary arXiv HTML full text (arXiv:2612.13254v2 Sections 1–5 and Appendices A–I, covering the 5-stage public-interface construction pipeline, upstream-departure anti-memorization edits, dataset Tables 1–2, main Table 3, trajectory/cost Tables 4 & 12, peer comparison Table 5, bootstrap CI Table 9, per-language Table 10, and zero-score/failure audit Tables 11, 13, 14). No external GitHub/HF repository link is published in v2; no independent reproduction.

[arXiv:2612.13254v2](https://arxiv.org/html/2612.13254v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

Spec2Repo measures **from-scratch repository generation governed solely by behavioral specifications**, testing whether a coding agent given only a user-facing specification and an empty workspace—with full autonomy over module layout, internal abstractions, and helpers—can deliver a genuinely working multi-component library.

- **Measurement object & 5-stage construction:** The suite spans 150 multi-component, multi-view software libraries across five languages—Python (67), TypeScript (28), Rust (24), Java (17), and Go (14)—totalling 700,921 specification words, 1,962 capabilities, and 16,597 hidden tests (per-task medians: 3,796 words, 97 tests, 12.5 capabilities, and 8 cross-view invariants, balancing 45.5 atomic against 43.0 integration tests). Specifications follow EARS syntax and declare only public interfaces, state contracts, error conditions, and cross-view invariants while excluding internal layouts and private symbols. Test suites combine Track A (rewriting upstream tests to invoke only declared public symbols) and Track B (synthesizing black-box tests whose expectations derive strictly from stated requirements), gated by three checks: 100% pass on the reference implementation (solvability), 100% failure on an interface-only stub (non-triviality), and human audit across all 150 tasks. For well-known repositories, selected EARS rules deliberately depart from upstream behavior so memorized upstream code fails mutated tests.
- **Compared to prior benchmarks:** Unlike [Commit0](commit0.en.md) (which supplies code skeletons and visible tests), [FeatureBench](featurebench.en.md) (feature additions inside existing codebases), [E2E-SWE](e2e-swe.en.md) (public standards vulnerable to recall), and [NL2Repo-Pro](nl2repo-pro.en.md) (which grades against unmodified upstream tests), Spec2Repo enforces strict black-box public-interface grading derived from the specification alone, scoring **Functional Completion Rate (FCR)**—all-or-nothing per capability—rather than raw test pass rate.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Spec2Repo uses Harbor container orchestration to decouple agent development from offline verification while comparing a minimal bash-only scaffold against production CLI harnesses at matched reasoning effort.

- **Evaluation protocol & controls:** Six frontier models (`Claude Opus 5`, `GPT-5.6-Sol`, `Qwen3.8-Max`, `Kimi K3`, `DeepSeek-V4-Pro`, `GLM-5.3`) run at `high` reasoning effort under both `mini-swe-agent v2.4.6` (bash only) and production CLI harnesses (`Claude Code 2.1.259`, or `Codex CLI 0.154.0` for `GPT-5.6-Sol`), totalling 1,800 fresh Docker runs. Agents receive an 8-hour wall-clock budget with no step or spend cap and network access restricted to the model API and package mirrors (forbidding downloading or wrapping upstream targets); submissions are then rebuilt and graded offline in a separate container holding the hidden test suite.
- **Metrics & statistical checks:** Alongside primary capability-level FCR, the paper reports raw test pass rate, full-repository `Resolved` rate, almost-resolved counts (<=1 missed capability), 10,000-resample task bootstrap 95% CIs (Appendix Table 9), and paired permutation tests. Trajectory audits across all 1,800 runs and a 1,000-failure line-level attribution sample (Appendix Tables 13–14) diagnose root failure mechanisms.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 (arXiv:2612.13254v2): 150 from-scratch repository tasks across 5 languages (67 Python, 17 Java, 24 Rust, 28 TypeScript, 14 Go; 16,597 public-interface tests, 1,962 capabilities); 6 high-effort models run once under mini-swe-agent v2.4.6 and a production CLI agent (Claude Code, or Codex for GPT 5.6 Sol) with an 8-hour budget, reporting per-language FCR (%), almost-resolved/resolved counts, and overall FCR (%).

| Configuration / Model | Python FCR (%) | Java FCR (%) | Rust FCR (%) | TS FCR (%) | Go FCR (%) | (Alm.) / Res. | Overall FCR (%) |
|---|---|---|---|---|---|---|---|
| mini-swe-agent + Claude Opus 5 | 80.4 | 70.9 | 72.5 | 61.1 | 66.8 | (41) / 13 | 73.2 |
| Claude Code + Claude Opus 5 | 78.9 | 69.2 | 64.2 | 67.7 | 64.5 | (35) / 13 | 72.0 |
| mini-swe-agent + GPT-5.6-Sol | 71.9 | 69.0 | 62.2 | 61.6 | 56.4 | (25) / 11 | 66.6 |
| Codex + GPT-5.6-Sol | 70.5 | 73.1 | 60.6 | 63.5 | 49.8 | (25) / 12 | 66.0 |
| Claude Code + Kimi K3 | 64.3 | 63.7 | 57.9 | 63.9 | 52.5 | (17) / 7 | 62.0 |
| mini-swe-agent + Qwen3.8-Max | 63.8 | 54.6 | 58.8 | 57.3 | 52.9 | (12) / 6 | 59.7 |
| Claude Code + Qwen3.8-Max | 58.2 | 55.8 | 64.0 | 49.1 | 46.8 | (14) / 6 | 56.1 |
| mini-swe-agent + Kimi K3 | 56.1 | 53.8 | 51.3 | 53.1 | 54.0 | (14) / 4 | 54.3 |
| Claude Code + GLM-5.3 | 52.1 | 56.0 | 56.9 | 49.6 | 41.4 | (9) / 4 | 51.8 |
| mini-swe-agent + DeepSeek-V4-Pro | 54.0 | 46.6 | 40.7 | 50.2 | 43.8 | (10) / 5 | 49.4 |
| mini-swe-agent + GLM-5.3 | 50.2 | 53.8 | 42.5 | 40.8 | 41.5 | (9) / 6 | 46.8 |
| Claude Code + DeepSeek-V4-Pro | 45.0 | 49.0 | 45.8 | 49.1 | 41.5 | (8) / 5 | 46.0 |

Across all 12 configurations, `mini-swe-agent + Claude Opus 5` leads at **73.2% FCR** (95% CI 69.5–76.8), yet despite passing **91.9%** of individual hidden tests it fully resolves only **8.7% (13/150)** of repositories, leaving **118 of 150 tasks (78.7%) unsolved by every configuration**. `Claude Code + Kimi K3` leads open-weight models at **62.0% FCR** (7/150 resolved). Across every language, FCR lags raw test pass rate by 22–31 points (Appendix Table 10): Rust and Java account for 59 of 91 zero-score runs due to public-interface signature mismatches blocking test compilation, while Go compiles reliably but posts the lowest mean FCR (51.0%) on runtime semantics. Trajectory and failure audits pinpoint two root mechanisms: (1) **component hand-off failures**—71.5% of 948 attributable failures contain code that exists but computes wrong values/state/errors, and 60.0% of labeled integration failures occur even when all constituent atomic tests pass; (2) **correlated self-testing blind spots**—79.2% of runs pass 100% of their own agent-written tests before submitting, yet those tests encode the same initial spec reading (only 31.5% touch the failing requirement, and two-thirds of those assert the same buggy output), explaining why extra steps or spending rarely raises FCR (`GPT-5.6-Sol` achieves 66.6% FCR at $1.08 median cost vs. `Qwen3.8-Max` at 59.7% for $13.02).

[arXiv:2612.13254v2](https://arxiv.org/html/2612.13254v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Spec2Repo cleanly decouples from-scratch repository grading from reference-implementation internals, yet artifact release status, single-run variance, and residual spec noise bound current generalization.

- **Limitations & confounders:** Although v2 details Harbor packaging and release hygiene, it does not yet expose a public GitHub or Hugging Face repository URL for independent task reproduction. Each configuration executes once per task due to 8-hour wall budgets and inference cost, leaving run-to-run variance unmeasured. In the 1,000-failure audit, 52 cases (5.2%) stem from specification ambiguity (21) or non-code test reproducibility issues (31), introducing modest ceiling noise. Strict compilation against declared public symbols also zeros out Rust/Java submissions with minor export/signature mismatches despite otherwise working internals.
- **Remaining gap & next control:** Tasks evaluate one-shot greenfield delivery only, omitting runtime performance, security invariants, and iterative requirement evolution, and do not yet test verifier agents decoupled from the implementer's spec reading. Next controls should publish the full Harbor dataset publicly, add multi-seed trials, and introduce multi-turn specification-evolution tracks.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.13254v2](https://arxiv.org/html/2612.13254v2)
