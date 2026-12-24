# SWE-Bench Mobile Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-02-10` · [Original source](https://arxiv.org/html/2602.09540v1)<br>
> **Cursor + Claude Opus 4.5 — Task Success Rate (50 tasks): 12.0%** (28.1% Test Pass, $3.50/task; tied best with Cursor+Sonnet 4.5 and Codex+GLM-4.6); **Codex + GLM-4.6 — Task Success Rate (50 tasks): 12.0%** (19.6% Test Pass, $1.30/task (best cost-efficiency))<br>
> <sub>Table 5, Task Success Rate (%) across 22 agent-model configurations on 50 industrial multimodal iOS tasks (449 assertions). <em>Grades unified diffs statically without Xcode compilation or simulator execution, and each task shifts scores by 2.0 pp on the 50-task set.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-bench-mobile.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-bench-mobile.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-02-10` |
| **Core Focus** | A hosted industrial mobile software engineering benchmark of 50 real tasks from XiaoHongShu's ~5GB Swift/Objective-C iOS codebase pairing PRDs and Figma/reference visuals with 449 diff-based intent assertions. |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Multi-language engineering` · `Architecture refactoring and review` · `Code and research workspaces` · `Multimodal and GUI` · `Execution success` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.09540v1) · [🌐 Project](https://swebenchmobile.com/) · [📊 Results JSON](../data/results/swe-bench-mobile.json) · [📚 Citations: 15](https://www.semanticscholar.org/paper/0bc543b5df20a19ab3820f91df9b0ed96129770f) |
| **Related Benchmarks** | [SpaghettiCodeBench](spaghetticodebench.en.md) · [Spec2Repo](spec2repo.en.md) · [GoodCodeBench](goodcodebench.en.md) · [NL2Repo-Pro](nl2repo-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-mobile-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-mobile-light.svg" />
  <img alt="SWE-Bench Mobile primary-track score comparison chart (Task Success Rate (%))" src="../assets/charts/swe-bench-mobile-light.svg" width="100%" />
</picture>

<sub>Task Success Rate (%) · 44 recorded entries · 8 backbone models · Best recorded: 12% (Codex / GLM-4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-bench-mobile.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (abstract, XiaoHongShu production iOS task curation, multimodal PRD/Figma inputs, unified-diff static intent pytest evaluation pipeline, Figures 4–8 and Tables 3–5 covering all 22 agent-model configurations, cost/time trade-offs, 12-prompt ablation, case studies, and limitations) and verified the official hosted portal online (omitted the paper's broken github.com/realtmxi/mobile-bench URL which returns HTTP 404). No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2602.09540v1`): [arXiv HTML](https://arxiv.org/html/2602.09540v1) / [arXiv Abstract](https://arxiv.org/abs/2602.09540v1)
  - Official hosted leaderboard portal (`Official portal`): [swebenchmobile.com](https://swebenchmobile.com/)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
SWE-Bench Mobile measures whether coding agents can implement **industrial-scale multimodal mobile feature tasks** inside a massive production codebase. Relative to single-modality Python precursors such as SWE-bench, SWE-Bench Mobile draws 50 real tasks from XiaoHongShu's ~5GB mixed Swift/Objective-C iOS production repository, coupling three industrial pressures rarely tested together: (1) **multimodal product specs** averaging 450-word PRDs with Figma designs on 70% of tasks and reference screenshots on 92%; (2) **cross-module architectural changes** averaging 4.2 modified files with Objective-C `@objc` bridging and MVVM/Provider conventions; and (3) **hosted private evaluation** to reduce training contamination.

Critically, however, SWE-Bench Mobile does **not** compile the iOS app or execute an iOS Simulator. Instead, its evaluator grades each agent's unified `git diff` via 449 author-written static pytest structural and intent assertions (9.1 tests per task). Thus, the benchmark directly measures large-codebase multimodal navigation, scope completeness, and architectural pattern compliance rather than runtime compilation or visual UI correctness.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Scale and composition**: 50 real production iOS tasks and 449 pytest intent assertions (avg 9.1/task) covering data management, architecture refactoring, configuration updates, gestures/interactions, and media features.
- **Agent-by-model grid**: 22 configurations spanning three commercial coding agents (`Cursor`, `Codex`, `Claude Code`) and one open-source terminal agent (`OpenCode`), paired with Claude Opus 4.5, Claude Sonnet 4.5, Claude Haiku, GLM-4.6, GLM-4.7, GPT-5, GPT-5.1, GPT-5.2, and Gemini 3 Pro.
- **Metrics and ablations**: Reports `Task Success Rate (%)` (all assertions pass per task) alongside granular `Test Pass Rate (%)`, API cost ($/task), and execution time (min), plus a 12-prompt ablation on `Claude Code + GLM-4.6` (Table 4).
- **Track separation**: `data/results/swe-bench-mobile.json` records all 22 configurations' `Task Success Rate (%)` on the primary track and preserves their paired `Test Pass Rate (%)` on a separate secondary track.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2602.09540v1](https://arxiv.org/html/2602.09540v1), Table 5 (all 22 configurations), Table 3 (cost/time), and Table 4 (prompt ablation).
- Experimental conditions: Table 5 (arXiv:2602.09540v1, 50 production iOS Swift/Obj-C feature tasks and 449 intent-assertion tests on XiaoHongShu's ~5GB codebase): Task Success (%), Test Pass (%), cost ($/task), and execution time (min) for leading configurations out of 22 evaluated pairs.

| Agent + Model | Task Success (%) | Test Pass (%) | Cost ($/task) | Time (min) |
| --- | ---: | ---: | ---: | ---: |
| `Cursor + Claude Opus 4.5` | 12.0% | 28.1% | $3.50 | 15.0 |
| `Cursor + Claude Sonnet 4.5` | 12.0% | 26.7% | $2.00 | 14.2 |
| `Codex + GLM-4.6` | 12.0% | 19.6% | $1.30 | 13.3 |
| `Codex + Claude Sonnet 4.5` | 10.0% | 28.1% | $2.50 | 12.5 |
| `Claude Code + GLM-4.6` | 10.0% | 26.7% | $1.30 | 11.7 |
| `Claude Code + Claude Sonnet 4.5` | 10.0% | 24.7% | $2.00 | 13.3 |
| `Codex + GPT-5` | 10.0% | 21.4% | $1.50 | 10.0 |
| `Cursor + GPT-5.2` | 8.0% | 27.4% | $1.80 | 20.0 |
| `Claude Code + Claude Opus 4.5` | 8.0% | 21.8% | $4.00 | 15.0 |
| `OpenCode + GLM-4.6` | 8.0% | 17.8% | $0.13 | 32.5 |
| `OpenCode + Claude Opus 4.5` | 2.0% | 12.0% | $9.33 | 8.2 |

Key empirical takeaways:
1. **Severe headroom on industrial mobile engineering (12.0% ceiling)**: The highest Task Success Rate across all 22 pairs is only **12.0%** (6/50), tied among `Cursor + Claude Opus 4.5`, `Cursor + Claude Sonnet 4.5`, and `Codex + GLM-4.6`—with `Codex + GLM-4.6` costing $1.30/task versus $3.50/task for `Cursor + Opus 4.5`.
2. **Up to 6× scaffold gap on the same model**: `Claude Opus 4.5` drops from **12.0%** in `Cursor` to 8.0% in `Claude Code`, 4.0% in `Codex`, and **2.0%** in `OpenCode` (a 6× gap while spending $9.33/task), proving that repo navigation and context scaffolding rival raw model quality.
3. **Complexity cliff and concise prompts**: Success falls from 18% on 1–2 file tasks to 2% on 7+ file tasks (Figure 5), and simple "Defensive Programming" prompting lifts test pass rate by +7.4 pp over baseline (26.7% vs. 19.3%, Table 4), beating lengthy multi-step checklists.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and crucial validity caveat**: Because grading inspects unified-diff text statically rather than compiling Swift/Obj-C or executing UI tests, it cannot catch compiler syntax typos (indeed, the paper's own case study shows an agent writing `defalut:` while passing 4/5 static tests), type errors, or runtime crashes. Scores therefore measure **patch structural intent coverage**, and do **not** establish shippable compiled mobile builds.
- **Confounders**: (1) With only 50 tasks, each task equals 2.0 pp, making the 12.0% vs. 10.0% gap a single-task difference with wide confidence intervals; (2) the single-company private XiaoHongShu iOS codebase precludes independent local verification of test assertions; (3) the GitHub toolkit link listed in the paper returns HTTP 404, leaving evaluation dependent on the hosted portal; (4) `Claude Haiku` in Table 5 omits an explicit minor version.
- **Unmeasured gaps and next controls**: Future iterations need real Xcode compilation and simulator/emulator UI verification, expansion to 200+ tasks plus Android/Kotlin coverage, and evaluations of 2026 frontier coding models (compare cross-file engineering ceilings on [FeatureBench](featurebench.md) and [E2E-SWE](e2e-swe.md)).
<!-- EVIDENCE:limitations:END -->
