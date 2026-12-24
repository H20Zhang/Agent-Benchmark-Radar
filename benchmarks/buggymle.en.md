# BuggyMLE (BuggyMLEBench-Lite): Scaling Machine Learning Engineering Difficulty with Bug Injection

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-18` · [Original source](https://arxiv.org/html/2611.25088v1)<br>
> **BuggyMLE Harness (Claude Code CLI) / Claude Sonnet 5.5 — 10-Bug Full Repair: 31.8%** (Recovery 86.4%, uniform 80-turn cap; 9/14 models at 0.0%); **BuggyMLE Harness (Claude Code CLI) / Claude Opus 5.5 — 1-Bug / 50-Bug Full Repair: 95.5% / 9.1%** (5-Bug 31.8%, 10-Bug 13.6% (Recovery 92.2%))<br>
> <sub>Table 2 & Appendix Table 22, Full Repair (%) and Recovery (%) across 14 models on 88 oracle-verified BuggyMLEBench-Lite tasks (22 MLE-Bench Lite repos × 1/5/10/50 bug tiers). <em>No public code or dataset release in v1; single rollout per task (n=22/tier), omits OpenAI models, uses same-family Claude Haiku 5.5 for per-bug oracle grading, and varies context/harness settings across 4 baselines.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](buggymle.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/buggymle.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-18` |
| **Core Focus** | A difficulty-graded, repository-level ML engineering debugging benchmark (BuggyMLEBench-Lite) spanning 88 oracle-verified tasks across 22 MLE-Bench Lite repositories and four controlled bug-injection tiers (1, 5, 10, and 50 bugs), paired with the Code Complexity Index (CCI) and a 6,674-variant bug-injection pipeline. |
| **Evaluation Facets** | `Data code generation` · `ML engineering` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.25088v1) · [📊 Results JSON](../data/results/buggymle.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/670553a0a7bb1a0aa84a39a9b37599a290ba4703) |
| **Related Benchmarks** | [FantasticML](fantasticml.en.md) · [RSI-Exam 1.0](rsi-exam.en.md) · [AutoResearch Arena](autoresearch-arena.en.md) · [DeltaScience](deltascience.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/buggymle-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/buggymle-light.svg" />
  <img alt="BuggyMLE (BuggyMLEBench-Lite) primary-track score comparison chart (Full Repair (%))" src="../assets/charts/buggymle-light.svg" width="100%" />
</picture>

<sub>Full Repair (%) · 70 recorded entries · 10 backbone models · Best recorded: 31.8% (BuggyMLE Harness (Claude Code CLI) / Claude Sonnet 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/buggymle.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary HTML and PDF (abstract, CCI complexity modeling, four-stage bug injection and two-pass causal oracle ablation, BuggyMLEBench-Lite 88-task construction, Table 2 and Appendix Table 22 full metrics, out-of-domain transfer, and limitations) and checked GitHub/HuggingFace to confirm no public code or dataset is released in v1. No experiment reproduction.

[arXiv:2611.25088v1](https://arxiv.org/html/2611.25088v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

BuggyMLE shifts ML engineering (MLE) evaluation from writing greenfield competition scripts judged solely by final leaderboard scores to **difficulty-graded, multi-file ML repository debugging and causal repair of silent defects**, formalizing codebase complexity and bug-interaction density as controllable measurement axes.

- **Code Complexity Index (CCI) and causal bug-injection pipeline:** Using 10 structural and patch-level features, CCI predicts average solve rates across eight public coding benchmarks ($R^2 = 0.951$), identifying patch scale and code complexity as primary drivers of difficulty. Guided by CCI, BuggyMLE runs a four-stage injection pipeline with two-pass causal oracle ablation (individually reverting each bug to confirm it measurably degrades validation metrics or breaks execution), synthesizing 6,674 bug-injected variants (~260K lines) across 222 source ML repositories (200 for curriculum training; 22 MLE-Bench Lite repos held out for evaluation).
- **BuggyMLEBench-Lite four-tier ladder and triple grading:** Across 22 held-out MLE-Bench Lite repos, four difficulty tiers inject 1, 5, 10, and 50 (23–60 across ~2x expanded repos) bugs to form 88 oracle-verified tasks. Rather than accepting metric hacking, **Full Repair** requires passing all three checks simultaneously: (1) metric recovery $\ge 0.99$, (2) preserved pipeline routing integrity without bypassing components, and (3) per-bug fix verification against the ground-truth defect manifest using a Claude Haiku 5.5 oracle judge.
- **Compared to prior benchmarks:** Relative to `MLE-Bench`, `MLE-Dojo`, and `DeltaML-Bench`—which emphasize end-to-end feature engineering and modeling—BuggyMLE isolates deep multi-file ML debugging, silent-defect localization, and scaling collapse under interacting bugs while blocking trivial rewrite shortcuts.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All 14 evaluated models (5 frontier, 5 budget/open baselines, and 4 Qwen3.5-9B curriculum SFT/RL variants) run in an unrestricted GPU Docker shell for 1 rollout per task (22 tasks × 4 tiers = 88 episodes/model; 1,232 episodes total), with a uniform 80-turn cap on 1/5/10 Bugs and a 150-turn cap on 50 Bugs.

- **Primary track selection and strict separation:** This radar tracks `10-bugs-full-repair` as the primary track because all 14 models share the exact 80-turn budget while avoiding 1-Bug ceiling saturation (95.5%) and 50-Bug floor collapse (12/14 models at 0.0%). The 1/5/50-Bug Full Repair tiers and 10-Bug Recovery are kept on separate non-pooled tracks.
- **Execution asymmetries:** Anthropic models run via Claude Code CLI while Gemini models run via Vertex AI; most models use a 98k context limit, whereas `Claude Haiku 4.5` (150k) and `Claude Sonnet 4.6`, `Gemini 3.8 Flash`, and `Gemini 3.5 Flash-Lite` (262k) receive larger windows, and `Qwen3.8-27B` is evaluated with thinking disabled.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (BuggyMLEBench-Lite across four difficulty tiers, n=22 MLE-Bench Lite repo tasks per tier, single rollout; 80-turn cap on 1/5/10 Bugs and 150-turn cap on 50 Bugs): Full Repair (%) across tiers and 10-Bug Recovery (%) for key frontier, budget, and 9B curriculum models.

| Model | 1 Bug Full Repair (%) | 5 Bugs Full Repair (%) | 10 Bugs Full Repair (%) | 10 Bugs Recovery (%) | 50 Bugs Full Repair (%) |
|---|---|---|---|---|---|
| Claude Opus 5.5 | 95.5 | 31.8 | 13.6 | 92.2 | 9.1 |
| Claude Sonnet 5.5 | 90.9 | 27.3 | 31.8 | 86.4 | 0.0 |
| Qwen3.5-9B (All Difficulties SFT+RL) | 72.7 | 22.7 | 18.2 | 81.1 | 0.0 |
| Claude Haiku 5.5 | 77.3 | 18.2 | 0.0 | 71.1 | 0.0 |
| Gemini 3.8 Flash | 27.3 | 13.6 | 13.6 | 18.5 | 4.5 |
| Qwen3.5-9B (Hard Only SFT+RL) | 22.7 | 18.2 | 9.1 | 59.6 | 0.0 |
| Qwen3.8-27B (no thinking) | 40.9 | 4.5 | 0.0 | 53.1 | 0.0 |
| Qwen3.5-9B (Base) | 13.6 | 0.0 | 0.0 | 48.8 | 0.0 |

Source: [Table 2 & Appendix Table 22](https://arxiv.org/html/2611.25088v1).

- **What the comparison supports:** (1) **Steep multi-bug scaling collapse:** Top Full Repair drops from 95.5% on 1 Bug (`Claude Opus 5.5`) to 31.8% on 5 Bugs, 31.8% on 10 Bugs (`Claude Sonnet 5.5`, with 9 of 14 models at 0.0%), and 9.1% on 50 Bugs (`Claude Opus 5.5`, with only `Gemini 3.8 Flash` non-zero at 4.5%). (2) **Sharp divergence between metric recovery and complete repair:** On 10 Bugs, `Claude Opus 5.5` achieves 92.2% Recovery yet only 13.6% Full Repair, revealing that strong models often recover downstream metrics via compensating tweaks while leaving silent bugs unfixed. (3) **Curriculum RL gains transfer beyond ML:** Full-curriculum SFT+RL over 200 training repos lifts `Qwen3.5-9B` on 10 Bugs from 0.0% to 18.2% Full Repair (Recovery 48.8%→81.1%), outperforming Easy Only (0.0%) and Hard Only (9.1%), while lifting SWE-bench Lite (24%→33%) and LiveCodeBench v6 (69%→71%).
- **Strongest alternative explanations:** `Claude Sonnet 5.5` outscoring `Claude Opus 5.5` on 10-Bug Full Repair (31.8% vs. 13.6%, i.e., 7/22 vs. 3/22) despite slightly lower Recovery (86.4% vs. 92.2%) may reflect high single-rollout variance on $n=22$ tasks and per-bug oracle sensitivity rather than a stable capability inversion.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

BuggyMLE provides the clearest repository-level ML debugging ladder to date, yet missing public artifacts, judge-family coupling, and uneven baseline coverage constrain external comparability.

- **Limitations & confounders:** First, the v1 preprint releases no public GitHub repo, task containers, or grading scripts (nor a release commitment), blocking independent verification and third-party submissions. Second, per-bug oracle grading uses `Claude Haiku 5.5`—the same model family as the top-scoring Anthropic baselines—introducing potential same-family grading bias. Third, OpenAI GPT/Codex models are omitted entirely, four baselines receive expanded 150k/262k context limits vs. 98k, `Qwen3.8-27B` runs without thinking mode, and single-rollout grading on $n=22$ tasks per tier leaves wide binomial uncertainty.
- **Remaining gap & next control:** The next coordinate requires publicly releasing the BuggyMLEBench-Lite tasks, Docker harness, and grading prompts, evaluating OpenAI and other frontier families under matched harnesses/context windows with multi-seed rollouts, and auditing per-bug oracle judgments with cross-family judges and human spot-checks.
<!-- EVIDENCE:limitations:END -->
