# FineCR Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.01019v1)<br>
> **mini-swe-agent v2.4.6 + GPT-5.6 Luna — Task A Raising / Task B Resolution: 45.8% / 86.0%** (Task A 160/349 (52.2% Recall, 23.3% on test validity); Task B 300/349 (88.6% MeanRSR)); **mini-swe-agent v2.4.6 + Qwen3-Coder-30B-A3B — Task A Raising / Task B Resolution: 25.8% / 57.3%** (Qwen3.5-9B scores 26.4% / 46.4%; all three models lag heavily on raising vs. resolving)<br>
> <sub>Tables 10 & 11, paired Task A (raising) and Task B (resolving) CorrectRate (%) across 3 models on 349 review-round instances (500 verified comments). <em>Evaluates only 3 non-flagship models on Python SWE-bench PRs using single-LLM judging without Task B test execution.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](finecr.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/finecr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | A paired dual-task code review benchmark of 500 manually verified actionable comments (349 review rounds across 240 PRs in 10 SWE-bench Python repos), labeled across 14 industry criteria and traced to resolution commits to compare raising vs. resolving identical review concerns. |
| **Evaluation Facets** | `Issue resolution and patching` · `Test generation and verification` · `Architecture refactoring and review` · `Code and research workspaces` · `Answer quality` · `Execution success` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.01019v1) · [📊 Results JSON](../data/results/finecr.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/53bda151e792d1f0f944b19df716b3d2e5e779e3) |
| **Related Benchmarks** | [MergeReady-Bench](mergeready-bench.en.md) · [Codit-Bench](codit-bench.en.md) · [VeilPRBench](veilprbench.en.md) · [SWE Refactor Bench](swe-refactor-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/finecr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/finecr-light.svg" />
  <img alt="FineCR primary-track score comparison chart (Task A CorrectRate (%))" src="../assets/charts/finecr-light.svg" width="100%" />
</picture>

<sub>Task A CorrectRate (%) · 6 recorded entries · 3 backbone models · Best recorded: 45.8% (mini-swe-agent v2.4.6 / GPT-5.6 Luna) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/finecr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2612.01019v1 abstract, construction of 500 manually verified actionable review comments across 240 PRs in 10 SWE-bench Python repos grouped into 349 review-round instances traced to resolution commits, 14 fine-grained practitioner review criteria, order-debiased Task A judge and Task B RRSJ evaluator, Tables 10–12 dual-task results and failure taxonomy, and Section 7.1 threats to validity). No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2612.01019v1`): [arXiv HTML](https://arxiv.org/html/2612.01019v1) / [arXiv Abstract](https://arxiv.org/abs/2612.01019v1)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
FineCR (released 2026-12-01) is the first code-review benchmark to pair **raising review comments (Task A)** and **resolving review comments (Task B)** on the **exact same 500 manually verified, actionable review comments**. Relative to single-sided review benchmarks (SWR-Bench, CodeFuse-CR-Bench, AACR-Bench, CodeReviewQA) and security-focused [VeilPRBench](veilprbench.en.md), FineCR changes three aspects of the evaluation object:
1. **Manual actionability verification and commit-level resolution tracing**: Extracts review rounds ($\le 1,000$-line diffs) from 240 real PRs across 10 SWE-bench Python repos, using LLM-assisted screening followed by full manual verification by two authors so every one of the **500 comments** (grouped into 349 review-round instances) requests a concrete change traced to its actual resolution commit.
2. **14 fine-grained practitioner review criteria**: Grounded in Google Engineering Practices, Microsoft's ISE Playbook, and the Swimm checklist across 5 high-level categories (Design & Architecture, Correctness & Behavior, Readability/Maintainability/Standards, Testing & Verification, Risk & Non-Functional)—explicitly distinguishing *asking for tests* from *judging whether existing tests actually verify behavior*.
3. **Order-debiased semantic evaluation on both sides**: Task A aggregates comments into structured reviewer issues and runs 3× order-permuted majority judging; Task B introduces the Review-Requirement Satisfaction Judge (RRSJ), converting review comments into explicit requirement checklists voted across 3 seeds rather than exact-match diffs.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Uniform agent scaffold with a held-out judge**: Three generators (`GPT-5.6 Luna`, `Qwen3-Coder-30B-A3B`, `Qwen3.5-9B`) run inside `mini-swe-agent v2.4.6` over the repository checkout at each review round's head commit (1-hour and 250-call limits; up to 10 comments in Task A). Crucially, both judges use a stronger **non-competing model** (`GPT-6 Luna`, medium effort, shared frozen issue/checklist references) to prevent self-preference bias.
- **Qualitative failure auditing**: Samples 30 failed cases per model and task (Table 12) to classify missed issues (incorrect concern, partial match, empty review) and failed fixes (incomplete patch, incorrect change, empty patch, invented information).
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2612.01019v1](https://arxiv.org/html/2612.01019v1), Table 10 (Task A review comment generation across 349 instances), Table 11 (Task B review comment resolution across 349 instances), and Table 12 (failure taxonomy).
- Experimental conditions: Tables 10 & 11 (arXiv:2612.01019v1, 349 review-round instances / 500 manually verified actionable comments from 240 PRs across 10 SWE-bench Python repos, uniform mini-swe-agent v2.4.6, 1-hour / 250-call cap, held-out non-competing GPT-6 Luna as Task A issue-level judge and Task B RRSJ judge): paired performance across 3 models on raising review comments (Task A CorrectRate / Recall / Precision) versus resolving the exact same comments (Task B CorrectRate / MeanRSR).

| Model (mini-swe-agent v2.4.6) | Task A CorrectRate (%) | Task A Recall (%) | Task A Prec. (%) | Task B CorrectRate (%) | Task B MeanRSR (%) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `GPT-5.6 Luna` | 45.8% | 52.2% | 30.0% | 86.0% | 88.6% |
| `Qwen3.5-9B` | 26.4% | 30.3% | 13.4% | 46.4% | 53.3% |
| `Qwen3-Coder-30B-A3B` | 25.8% | 28.6% | 17.2% | 57.3% | 64.8% |

Key empirical takeaways:
1. **Raising review issues is 20–40 pp harder than resolving the exact same comments**: Every model shows a dramatic detection-vs-resolution chasm—`GPT-5.6 Luna` resolves **86.0%** of instances (300/349, MeanRSR 88.6%) yet raises every reviewer issue in only **45.8%** (160/349, 52.2% Recall, 30.0% Precision); `Qwen3-Coder-30B-A3B` scores **57.3% vs. 25.8%**; and `Qwen3.5-9B` scores **46.4% vs. 26.4%** (with 85 empty patches in Task B).
2. **Easy to ask for tests, hard to audit test validity**: Across all 14 criteria, *Ask for appropriate tests* is the easiest concern to raise (67.3% / 63.3% / 59.2%), whereas *Test validity (not just presence)* collapses to **23.3% / 20.0% / 13.3%**—the single weakest criterion for `GPT-5.6 Luna`, echoing the verification gap exposed by [TestSuiteBench](testsuitebench.en.md).
3. **Code specialization trades off readability/docs for edge-case logic**: General-purpose `GPT-5.6 Luna` raises surface maintainability concerns far more often than semantic defects (58.3% vs. 36.1%), while code-specialized `Qwen3-Coder-30B-A3B` inverts that profile (26.1% semantic, peaking at 40.0% on edge cases, vs. 19.1% surface and 13.3% documentation).
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: FineCR cleanly isolates issue-raising bottlenecks from instruction-following patch edits on identical human review rounds, yet both tasks rely solely on a single LLM judge (`GPT-6 Luna`) and Task B checks checklist satisfaction without executing repository test suites, so passing RRSJ does **not** certify regression-free execution.
- **Confounders**: (1) **Narrow 3-model baseline**—evaluates only mid/small models (`GPT-5.6 Luna`, `Qwen3-Coder-30B-A3B`, `Qwen3.5-9B`), omitting late-2026 flagships (`Claude Opus 5.5`, `GPT-6.2`, `DeepSeek-V4.1`); (2) **Python-only SWE-bench PR overlap**—all 240 PRs come from 10 historical SWE-bench Python repos ($\le 1,000$-line diffs), carrying pretraining familiarity risk and single-language scope; (3) `GPT-5.6 Luna` runs at `high` effort in Task A vs. `medium` effort in Task B; (4) v1 preprint does not yet include a public dataset/code URL.
- **Unmeasured gaps and next controls**: Future updates should release the 349-instance dataset and RRSJ harness publicly, add post-cutoff multilingual PRs and late-2026 flagship baselines, and combine RRSJ grading with executable repository test runs on Task B.
<!-- EVIDENCE:limitations:END -->
