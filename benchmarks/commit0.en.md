# Commit0: from-scratch full-library generation benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-12-02` · [Original source](https://arxiv.org/html/2412.01769v1)<br>
> **SDE-I (Stage 3) / Claude 3.5 Sonnet — Commit0-Lite Unit Test Pass Rate: 29.30%** (Table 1 controlled SDE-I best ($99.39)); **OpenHands (deep integration) — Commit0-Lite / All Pass Rate: 42.95% / 15.25%** (Section 5 standalone agent best)<br>
> <sub>Table 1 and Section 5 measuring unit-test pass rate on Commit0-Lite (16 libraries) and Commit0-All (54 libraries) for 3-stage SDE-I and deeply integrated OpenHands. <em>o1-preview skipped Stage 2 static analysis due to $913.35 API cost; OpenHands received deeper integration with unit-test IDs and commands and must be tracked separately from SDE-I.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](commit0.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/commit0.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · ↗ Transition · `2024-12-02` |
| **Core Focus** | Evaluates agents on generating 54 complete Python libraries from scratch ('commit 0') given stripped API skeletons, multi-hundred-page PDF specifications, and interactive unit-test, lint, and coverage feedback. |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Test generation and verification` · `Architecture refactoring and review` · `Documents and corpora` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2412.01769) · [💻 Code](https://github.com/commit-0/commit0) · [🌐 Project](https://commit-0.github.io/) · [📊 Results JSON](../data/results/commit0.json) · [📚 Citations: 71](https://www.semanticscholar.org/paper/f93b19c880c8e98fb8f49556fb65f6d0c7aa8d72) |
| **Related Benchmarks** | [MergeReady-Bench](mergeready-bench.en.md) · [SWE Refactor Bench](swe-refactor-bench.en.md) · [SWE-Lancer](swe-lancer.en.md) · [TestSuiteBench](testsuitebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/commit0-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/commit0-light.svg" />
  <img alt="Commit0 primary-track score comparison chart (Unit Test Pass Rate (%))" src="../assets/charts/commit0-light.svg" width="100%" />
</picture>

<sub>Unit Test Pass Rate (%) · 11 recorded entries · 8 backbone models · Best recorded: 29.3% (SDE-I (Stage 3) / Claude 3.5 Sonnet) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/commit0.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full paper (AST-stripped library construction, 3-stage SDE-I agent, Tables 1–7, OpenHands evaluation, and Limitations section) and verified the official GitHub repo and site; no experiment reproduction.

[arXiv:2412.01769v1](https://arxiv.org/html/2412.01769v1) · [Official code](https://github.com/commit-0/commit0)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Commit0 moves beyond localized bug patching (SWE-bench) to evaluate **greenfield, full-library generation from commit 0**—a task beyond a single human engineer's quick effort yet fully verifiable through existing unit-test suites.

- **AST-stripped skeletons & long specifications:** Across 54 Python libraries spanning ML, networking, databases, and visualization (plus the 16-library `Commit0-Lite` subset), the authors parsed each repository's AST to replace every documented public function body with `pass` and delete all private helpers, pairing the stripped starter repo with recursively crawled PDF documentation (10K to 300K tokens, including figures).
- **Interactive multi-signal environment:** Inside reproducible Docker containers (blocking access to original GitHub repos), agents iteratively develop against three feedback channels—unit-test traces (`pytest`), static analysis/linting, and code coverage—before committing for clean-room grading by test pass rate.
- **Genealogy & shift from predecessors:** Relative to function synthesis (HumanEval, BigCodeBench) and patch benchmarks (SWE-bench), Commit0 introduces inter-module dependency ordering, ultra-long spec comprehension, and whole-repo architecture synthesis.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Commit0 evaluates both a controlled three-stage baseline (`SDE-I`) and a deeply integrated interactive agent (`OpenHands`), requiring clear separation between the two protocols.

- **Controlled SDE-I pipeline (Tables 1 & 3):** Stage 1 drafts module-level implementations (Table 7 confirms module-level drafting at 17.80% beats function-by-function `pass` filling at 12.42%); Stage 2 revises using static-analysis/lint warnings; Stage 3 debugs from unit-test execution failures, tracking API cost per stage (`$1.99` to `$913.35`).
- **OpenHands deep integration (Section 5):** Providing OpenHands with explicit unit-test IDs, lint commands, and test commands tests a stronger exploratory loop (`42.95%` Lite / `15.25%` All) and must not be pooled with controlled SDE-I rows.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: Commit0-Lite (16 Python libraries) unit-test pass rate (%) and API cost (USD) across SDE-I Stage 1 (draft), Stage 2 (static analysis), and Stage 3 (unit-test feedback); o1-preview skipped Stage 2 due to cost.

| Model (SDE-I Agent) | Stage 1 Pass (%) | Stage 2 Pass (%) | Stage 3 Pass (%) | Stage 3 Cost ($) |
|---|---|---|---|---|
| Claude 3.5 Sonnet | 17.80 | 18.79 | 29.30 | 99.39 |
| DeepSeek-V2.5 | 16.55 | 11.61 | 25.43 | 26.41 |
| OpenAI o1-preview | 17.34 | — | 21.46 | 913.35 |
| Codestral | 6.34 | 6.34 | 7.41 | 1.99 |
| Llama-3.1-405B-Instruct | 8.08 | 1.76 | 4.95 | 29.10 |
| Llama-3.1-70B-Instruct | 7.10 | 1.83 | 2.49 | 24.82 |
| Llama-3.1-8B-Instruct | 6.03 | 0.23 | 0.37 | 2.77 |

Source: [Table 1 (SDE-I Stages 1–3 on Commit0-Lite, 16 libraries)](https://arxiv.org/html/2412.01769v1).

- **Extreme difficulty & counter-intuitive Stage 2 regression:** On `Commit0-Lite` (Table 1), `Claude 3.5 Sonnet` leads controlled `SDE-I` at `29.30%` (`$99.39`), followed by `DeepSeek-V2.5` at `25.43%` (`$26.41`) and `o1-preview` at `21.46%` (`$913.35`, skipping Stage 2). Strikingly, open-weight models regressed severely after Stage 2 static analysis (`Llama-3.1-405B`: `8.08% -> 1.76%`; `DeepSeek-V2.5`: `16.55% -> 11.61%`), as Table 4 illustrates models breaking runtime semantics (e.g., turning `yield` into `yield None`) while trying to silence type-annotation linter warnings.
- **Commit0-All collapse & stark per-library skew:** Across all 54 libraries (Table 3), `SDE-I` reaches only `4.24%–6.12%`, and even deeply integrated `OpenHands` passes `15.25%` (`42.95%` on Lite, lifting `TinyDB` from 64 to 174 passed tests). Table 2 shows `Claude 3.5 Sonnet` passes many tests on compact packages (`cachetools` 179/215, `deprecated` 151/171) while scoring zero on complex libraries (`babel` 0/5,663, `jinja` 0/851, `minitorch` 0/230, `voluptuous` 0/149).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Commit0 exposes genuine bottlenecks in whole-library synthesis, yet its TDD idealization and well-known public library roster limit direct extrapolation to real greenfield engineering.

- **Limitations & confounders:** First, all 54 repositories are well-known public Python libraries (`jinja`, `pyjwt`, `marshmallow`), creating strong pre-training memorization confounding alongside zero scores on less familiar/larger libraries. Second, providing complete frozen PDF specifications and exhaustive unit-test suites reflects an idealized TDD setting rarely available in real greenfield projects. Third, unit-test pass rate does not measure code readability, architecture maintainability, or security, and published results stop at late-2024 models.
- **Remaining gap & next coordinate:** Addressing these limits leads toward contamination-resistant enterprise repositories (SWE-bench Pro), multi-language real issues (Multi-SWE-bench), and full-stack feature/product workflows (SWE-Lancer).
<!-- EVIDENCE:limitations:END -->
