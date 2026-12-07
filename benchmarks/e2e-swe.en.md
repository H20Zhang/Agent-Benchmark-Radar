# E2E-SWE Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-09-29` · [Original source](https://arxiv.org/html/2609.38335v1)<br>
> **Simple ReAct + Claude Opus 5 (xhigh) — Pass@1 (186 tasks, 4 runs): 67.7%** (25 tasks >50% 12-gram containment; Fable 5 at 65.3% (30 tasks)); **Simple ReAct + GPT-5.6 Sol (max) — Pass@1 (186 tasks, 4 runs): 61.2%** (0 tasks >50% 12-gram containment using only 92.6k output tokens)<br>
> <sub>Table 2, 4-run Pass@1 (%) across 186 from-scratch whole-repository tasks in 11 languages under uniform minimal ReAct. <em>Table 3 12-gram audit shows 24–30 tasks with >50% overlap for Claude 4.8/Fable 5/Opus 5 versus 0 for OpenAI/Meta/Google/Zhipu.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](e2e-swe.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/e2e-swe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-09-29` |
| **Core Focus** | Meta FAIR's 186-task greenfield benchmark across 11 languages and 13 categories requiring agents to build complete repositories from scratch (median 7,360 LoC, 46 files, 38 hidden tests) in offline Harbor containers, paired with a 12-gram contamination audit. |
| **Evaluation Facets** | `Code generation and algorithms` · `Repo-scale engineering and features` · `Multi-language engineering` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.38335v1) · [💻 Code](https://github.com/facebookresearch/E2E-SWE) · [📊 Results JSON](../data/results/e2e-swe.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/bd9f959eeb018277b91227f79f00bd0b3a0cca44) |
| **Related Benchmarks** | [NL2Repo-Pro](nl2repo-pro.en.md) · [LSCBench](lscbench.en.md) · [SWE-bench Pro](swe-bench-pro.en.md) · [SWE Refactor Bench](swe-refactor-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/e2e-swe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/e2e-swe-light.svg" />
  <img alt="E2E-SWE primary-track score comparison chart (Pass@1 (%))" src="../assets/charts/e2e-swe-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 26 recorded entries · 13 backbone models · Best recorded: 67.7% (Simple ReAct (xhigh) / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/e2e-swe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2609.38335v1 abstract, Meta FAIR's 186 whole-repository-from-scratch tasks across 11 languages and 13 categories in Harbor offline clean-container grading, static+rollout audit leaving only 2.2% outcome-flipping defects, Table 2 4-run Pass@1 for 13 frontier models, Table 3 12-gram containment contamination audit, Table 4 104-task NL2Repo-Bench comparison, and limitations) and verified the official GitHub repository online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2609.38335v1`): [arXiv HTML](https://arxiv.org/html/2609.38335v1) / [arXiv Abstract](https://arxiv.org/abs/2609.38335v1)
  - Official benchmark & Harbor harness (`Official code`): [GitHub facebookresearch/E2E-SWE](https://github.com/facebookresearch/E2E-SWE)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
E2E-SWE (Meta FAIR) evaluates **greenfield whole-repository construction from scratch**: given only an empty offline workspace and a natural-language specification (median **16.9K characters**), agents must architect, implement, and make installable an entire multi-file codebase that passes a hidden behavioral test suite. Relative to patch-centric benchmarks like [SWE-Bench Pro V2](swe-bench-pro-v2.md) or single-feature excision ([FeatureBench](featurebench.md)), E2E-SWE spans **186 real repositories across 11 languages and 13 functional categories** with a median reference size of **7,360 LoC, 46 files, and 38 hidden tests**.

Meta FAIR also raises the bar for evaluation hygiene: (1) static and rollout audits drive outcome-flipping benchmark defects down to **2.2%**; (2) Harbor runs offline with fresh-container `setup.sh` re-grading; and (3) **Table 3 publishes a full 12-gram code-containment contamination audit**, revealing dramatic verbatim recall asymmetries across frontier model families.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Uniform minimal ReAct harness**: All 13 late-2026 models run inside the exact same minimal ReAct terminal agent with a 4-hour offline budget, aggregated over **4 independent runs** for `Pass@1 (%)` (`Claude Fable 5` runs `high` because `xhigh` hits its 128K output limit).
- **Cross-benchmark calibration (Table 4)**: Evaluates the same 13 models and minimal harness on the 104-task `NL2Repo-Bench` corpus, confirming consistent rankings while showing E2E-SWE's sharper dynamic range (11.7%–67.7% vs. 7.7%–22.1%).
- **Track separation**: `data/results/e2e-swe.json` places 4-run E2E-SWE (186 tasks) `Pass@1 (%)` on the primary track and keeps the paper's paired 1-run `NL2Repo-Bench (104 tasks)` comparison on a clearly labeled secondary track.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2609.38335v1](https://arxiv.org/html/2609.38335v1), Table 2 (E2E-SWE 186 tasks), Table 3 (reasoning distribution & 12-gram containment), and Table 4 (NL2Repo-Bench).
- Experimental conditions: Tables 2 & 3 (arXiv:2609.38335v1, 186 from-scratch whole-repository tasks across 11 languages, median 7,360 LoC / 46 files / 38 hidden tests / 16.9K-char spec, uniform simple ReAct agent, 4h offline empty-workspace budget, 4 runs): Pass@1 (%), mean turns, output tokens (k), and tasks exceeding 50% 12-gram code containment.

| Model (Effort) | Pass@1 (%) | Agent Turns | Output Tokens (k) | 12-gram >50% Tasks |
| --- | ---: | ---: | ---: | ---: |
| `Claude Opus 5 (xhigh)` | 67.7% | 120.2 | 263.2 | 25 |
| `Claude Fable 5 (high)` | 65.3% | 56.3 | 175.1 | 30 |
| `GPT-5.6 Sol (max)` | 61.2% | 67.7 | 92.6 | 0 |
| `Claude Opus 4.8 (xhigh)` | 51.9% | 87.6 | 208.5 | 24 |
| `GPT-5.6 Terra (max)` | 51.8% | 71.9 | 116.7 | 0 |
| `GPT-5.5 (xhigh)` | 46.1% | 59.5 | 117.9 | 0 |
| `Muse Spark 1.3 (max)` | 45.2% | 98.1 | 157.0 | 0 |
| `Claude Sonnet 5 (xhigh)` | 43.1% | 176.6 | 231.0 | 2 |
| `Kimi K3 (high)` | 42.3% | 94.9 | 170.6 | 4 |
| `Gemini 3.8 Flash (high)` | 36.7% | 141.2 | 165.8 | 0 |
| `Claude Opus 4.6 (high)` | 22.6% | 219.6 | 120.4 | 0 |
| `GLM-5.2 (high)` | 22.2% | 137.7 | 191.4 | 0 |
| `Gemini 3.6 Flash (high)` | 11.7% | 85.1 | 114.5 | 0 |

Key empirical takeaways and contamination audit:
1. **Climbing frontier on greenfield full-repo coding (67.7% peak)**: `Claude Opus 5 (xhigh)` leads at **67.7%** Pass@1, ahead of `Claude Fable 5 (high)` (**65.3%**) and token-efficient `GPT-5.6 Sol (max)` (**61.2%** using just 92.6k output tokens). `Claude Opus 4.8` (51.9%), `GPT-5.6 Terra` (51.8%), `GPT-5.5` (46.1%), `Muse Spark 1.3` (45.2%), `Claude Sonnet 5` (43.1%), and top open-weight `Kimi K3` (**42.3%**) span the middle tier—a 56 pp generational spread over `Gemini 3.6 Flash` (11.7%).
2. **Asymmetric 12-gram verbatim contamination (Table 3)**: Across the 186 tasks, **`Claude Fable 5` triggers >50% 12-gram reference containment on 30 tasks (13 >75%), `Claude Opus 5` on 25 (10 >75%), and `Claude Opus 4.8` on 24 (8 >75%)**—peaking at 97.8%–98.5% verbatim overlap—and `Kimi K3` on 4 tasks. By contrast, **`GPT-5.6 Sol`, `GPT-5.6 Terra`, `GPT-5.5`, `Muse Spark 1.3`, `Gemini 3.8 Flash`, and `GLM-5.2` record zero tasks above 50%**. Top-3 margins (67.7% / 65.3% vs. 61.2%) must therefore be read alongside memorization exposure.
3. **Front-loaded planning vs. lean reasoning**: `Fable 5` and `Kimi K3` concentrate 52%–56% of reasoning tokens into a single early turn (turns 2–3), whereas `GPT-5.6 Sol` achieves 61.2% with 47.9k total reasoning tokens—less than one-third of `Opus 5`'s 180.1k.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: E2E-SWE cleanly measures specification-to-repository implementation across 11 languages under an apples-to-apples minimal agent, but does **not** test ambiguous product discovery—nor can raw Pass@1 be interpreted as contamination-free generalization without adjusting for Table 3's 12-gram overlap.
- **Confounders**: (1) **Asymmetric pretraining containment**—24–30 tasks with >50% 12-gram overlap for Claude 4.8/Fable 5/Opus 5 vs. 0 for OpenAI/Meta/Google/Zhipu directly confounds raw leaderboard ordering; (2) `Fable 5` ran at `high` rather than `xhigh` due to 128K output limits; (3) reverse-engineered 16.9K-char specs are more explicit than typical greenfield briefs; (4) residual 2.2% outcome-flipping defect rate.
- **Unmeasured gaps and next controls**: Future releases should report clean-subset scores excluding high-containment tasks, add private original repositories, and pair implementation grading with specification-to-test verification ([TestSuiteBench](testsuitebench.md)).
<!-- EVIDENCE:limitations:END -->
