# MBPP: crowd-sourced entry-level Python synthesis precursor

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2021-08-16` · [Original source](https://arxiv.org/html/2108.07732v1)<br>
> **Google 137B LM (2-shot) — Problems Solved (pass@80): 59.0%** (Table 1 few-shot best); **Google 137B LM (Edited 100) — Problems Solved (pass@80): 79%** (Table 2 manually edited vs 63% original)<br>
> <sub>Table 1 and Section 4 on the 500-problem MBPP test set for Google's 137B dense LM generating 80 samples at T=0.5 (fraction of problems solved by any sample: 59.0% 2-shot, 58.4% 3-shot, 59.6% best few-shot prompt). <em>The original paper reports 80-sample solve rate (only 15.14%–16.77% per-sample pass rate), not greedy Pass@1; do not mix raw 500-task pass@80 with modern Sanitized MBPP greedy Pass@1.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mbpp.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mbpp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🧩 Precursor · `2021-08-16` |
| **Core Focus** | Crowd-sourced benchmark of 974 entry-level Python programming tasks pairing short natural-language descriptions with three assertion test cases, evaluating few-shot and fine-tuned program synthesis alongside interactive refinement. |
| **Evaluation Facets** | `Code generation and algorithms` · `Code and research workspaces` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2108.07732) · [💻 Code](https://github.com/google-research/google-research/tree/master/mbpp) · [🏆 Leaderboard](https://evalplus.github.io/leaderboard.html) · [📊 Results JSON](../data/results/mbpp.json) · [📚 Citations: 5,277](https://www.semanticscholar.org/paper/a38e0f993e4805ba8a9beae4c275c91ffcec01df) |
| **Related Benchmarks** | [HumanEval](humaneval.en.md) · [LiveCodeBench](livecodebench.en.md) · [E2E-SWE](e2e-swe.en.md) · [FeatureBench](featurebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mbpp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mbpp-light.svg" />
  <img alt="MBPP primary-track score comparison chart (Pass@1 (%))" src="../assets/charts/mbpp-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 16 recorded entries · 8 backbone models · Best recorded: 95.5% (Direct · o1-preview) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mbpp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full paper (dataset construction, 244M–137B scaling study, Tables 1–6, and Section 9 risks/limitations) and verified the official repository and EvalPlus leaderboard JSON; no experiment reproduction.

[arXiv:2108.07732v1](https://arxiv.org/html/2108.07732v1) · [Official code](https://github.com/google-research/google-research/tree/master/mbpp) · [EvalPlus Leaderboard](https://evalplus.github.io/leaderboard.html)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Released by Google Research one month after HumanEval, MBPP (Mostly Basic Programming Problems) evaluated general-purpose web-pretrained language models across executable Python synthesis, program-execution simulation, and multi-turn human-in-the-loop repair.

- **Crowd-sourced scale & explicit splits:** MBPP comprises 974 entry-level Python tasks split into 500 test, 374 fine-tuning, 90 validation, and 10 few-shot prompt examples, each pairing a short task prompt and reference function with three `assert` test statements (complemented by 23,914 MathQA-Python tasks).
- **Interactive refinement & execution probing:** Beyond one-shot synthesis, Section 5 showed that up to four natural-language human feedback turns raise single-sample solve rate from 30% to over 65%, while Section 6 probed whether the 137B model could predict execution outputs directly, finding poor semantic tracing (15.6%–28.8% in Table 5) despite strong synthesis.
- **Genealogy & shift from predecessors:** Relative to HumanEval (164 expert-authored tasks without a train split), MBPP scaled task count nearly 6x with an explicit train/test split and empirically confirmed that BLEU correlates poorly with functional correctness (Section 4.7), co-anchoring first-generation code evaluation.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Interpreting MBPP scores requires separating two major protocol forks: dataset version (raw 500-problem test split vs. hand-verified Sanitized MBPP) and sampling/testing rigor.

- **Original 2021 protocol:** Dense general-purpose Transformers (244M–137B) were evaluated few-shot (0–3 examples) or fine-tuned on the 374-problem training split (100 steps), drawing **80 samples per task at T=0.5** and measuring both fraction of problems solved by any sample and per-sample pass rate.
- **Sanitized & EvalPlus protocol:** Because raw crowd-sourced prompts contained widespread ambiguity, authors released a hand-verified Sanitized subset, on which EvalPlus standardizes 378 tasks under greedy `Pass@1` and pairs base assertions with 35x-amplified `MBPP+` tests to expose assertion overfitting.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

EvalPlus standardized greedy Pass@1 on 378 Sanitized MBPP base-assertion tasks and 35x-amplified MBPP+ tests; original 2021 137B 80-sample solve rates from Tables 1–2 are analyzed separately.

| Model | MBPP Base Pass@1 (%) | MBPP+ Pass@1 (%) |
|---|---|---|
| o1-preview | 95.5 | 80.2 |
| o1-mini | 93.1 | 78.8 |
| Qwen2.5-Coder-32B-Instruct | 90.5 | 77.0 |
| Gemini 1.5 Pro (002) | 89.7 | 74.6 |
| DeepSeek-Coder-V2-Instruct | 89.4 | 75.1 |
| Claude 3.5 Sonnet (2024-06) | 89.4 | 74.3 |
| Claude 3 Opus | 89.4 | 73.3 |
| DeepSeek-V2.5 | 87.6 | 74.1 |

Source: [EvalPlus standardized Sanitized MBPP & MBPP+ leaderboard (results.json) + Austin et al. Tables 1–2](https://evalplus.github.io/leaderboard.html).

- **Base saturation vs. dramatic MBPP+ drop:** On EvalPlus Sanitized MBPP Base, `o1-preview` (`95.5%`), `o1-mini` (`93.1%`), and `Qwen2.5-Coder-32B-Instruct` (`90.5%`) all exceed 90%. However, under 35x-amplified `MBPP+`, every model plunges by **13.5–16.1 percentage points** (`o1-preview` `95.5%` -> `80.2%`; `Claude 3 Opus` `89.4%` -> `73.3%`), a far steeper drop than on HumanEval+, quantifying how severely three assertions permit false passes.
- **Original paper scaling & prompt-noise evidence:** In Austin et al. Table 1, the 137B model solved `59.0%` (2-shot) and `58.4%` (3-shot) of 500 test tasks within 80 samples (`43.2%` 0-shot), yet only `15.14%–16.77%` per sample. Table 2 further proved that cleaning ambiguous prompts on 100 paired tasks boosted 137B solve rate from `63%` to `79%` (`48%` -> `61%` at 68B; `35%` -> `45%` at 8B), highlighting severe specification noise in raw MBPP.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MBPP scores only establish competence on short, entry-level Python functions and cannot support claims about library orchestration, multi-file engineering, or agentic software development.

- **Limitations & confounders:** First, having only three default `assert` statements per task invites assertion overfitting (flagged in Section 4.5 and quantified by the 13.5–16.1 pp drop under MBPP+). Second, raw crowd-sourced wording is frequently underspecified, and studies inconsistently report raw 500-task, Sanitized 427-task, or EvalPlus 378-task splits. Third, over five years of public exposure make training contamination unavoidable.
- **Remaining gap & next coordinate:** Closing MBPP's gap led along two trajectories: richer multi-library and timestamped algorithmic suites (BigCodeBench, LiveCodeBench) and full-repository issue-resolution benchmarks (the SWE-bench lineage).
<!-- EVIDENCE:limitations:END -->
