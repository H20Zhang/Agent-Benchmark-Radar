# HumanEval: functional-correctness precursor for standalone Python synthesis

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2021-07-07` · [Original source](https://arxiv.org/html/2107.03374v2)<br>
> **Codex-12B — Pass@1: 28.81%** (Table 1 zero-shot best); **Codex-12B — Pass@100: 72.31%** (Table 1 k=100 best)<br>
> <sub>Table 1 and Figure 1 across 164 hand-written Python problems using unbiased pass@k (nucleus sampling top-p=0.95; T*=0.2 for pass@1, T*=0.8 for pass@100). <em>Supervised fine-tuned Codex-S-12B reached 37.7% Pass@1 in Figure 1; default suites average only 7.7 tests per task, allowing weak-test false positives exposed later by EvalPlus.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](humaneval.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/humaneval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🧩 Precursor · `2021-07-07` |
| **Core Focus** | Evaluates functional correctness of standalone Python function synthesis from docstrings across 164 hand-written problems using sandboxed unit-test execution and the unbiased pass@k estimator. |
| **Evaluation Facets** | `Code generation and algorithms` · `Code and research workspaces` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2107.03374) · [💻 Code](https://github.com/openai/human-eval) · [🏆 Leaderboard](https://evalplus.github.io/leaderboard.html) · [📊 Results JSON](../data/results/humaneval.json) · [📚 Citations: 13,251](https://www.semanticscholar.org/paper/acbdbf49f9bc3f151b93d9ca9a06009f4f6eb269) |
| **Related Benchmarks** | [MBPP](mbpp.en.md) · [LiveCodeBench](livecodebench.en.md) · [E2E-SWE](e2e-swe.en.md) · [FeatureBench](featurebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/humaneval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/humaneval-light.svg" />
  <img alt="HumanEval primary-track score comparison chart (Pass@1 (%))" src="../assets/charts/humaneval-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 22 recorded entries · 14 backbone models · Best recorded: 96.3% (Direct · o1-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/humaneval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full Codex paper (evaluation framework, unbiased pass@k derivation, Tables 1–3, and Section 6 limitations) and verified the official GitHub repository and EvalPlus leaderboard JSON; no experiment reproduction.

[arXiv:2107.03374v2](https://arxiv.org/html/2107.03374v2) · [Official code](https://github.com/openai/human-eval) · [EvalPlus Leaderboard](https://evalplus.github.io/leaderboard.html)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

HumanEval shifted code-model evaluation away from surface token similarity (such as BLEU or exact match) toward **executable functional correctness**, establishing the foundational measurement paradigm inherited by modern coding and SWE benchmarks.

- **Hand-written task design & scale:** Motivated by training-corpus overlap with public GitHub and competitive-programming archives (such as APPS), the OpenAI Codex paper introduced 164 hand-written standalone Python problems. Each problem supplies a header, function signature, natural-language docstring, canonical body, and unit tests (averaging 7.7 tests per problem) covering language comprehension, algorithms, and simple mathematics.
- **Unbiased `pass@k` estimator & sandboxed execution:** To eliminate high variance from naive sampling, the paper introduced the unbiased estimator $1 - \binom{n-c}{k}/\binom{n}{k}$ computed over $n \ge k$ generated samples executed inside an isolated sandbox.
- **Genealogy & shift from predecessors:** Relative to match-based suites like CodeXGLUE and competition scrapes like APPS, HumanEval established a clean, reproducible execution harness for docstring-to-code synthesis, directly motivating MBPP, EvalPlus (HumanEval+), BigCodeBench, and LiveCodeBench.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Fair comparison on HumanEval requires keeping decoding settings, stop-sequence sanitization, and test-suite versions matched, as the 2021 paper protocol and modern leaderboards differ materially.

- **Original 2021 sampling protocol:** The Codex paper prompted models with header, signature, and docstring under nucleus sampling (top-p=0.95), truncating at top-level stop tokens (`\nclass`, `\ndef`, `\n#`, `\nif`, `\nprint`), and tuned temperature per $k$ ($T^*=0.2$ for `pass@1`, $T^*=0.8$ for `pass@100`; $T^*=0$ and $1$ for supervised fine-tuned Codex-S).
- **Modern standardized protocol (EvalPlus):** Contemporary evaluations report greedy `Pass@1` with standardized markdown/code extraction and sandboxed execution via EvalPlus, paired with the 80x-amplified `HumanEval+` suite to expose brittle solutions that only pass the sparse 7.7-test default checks.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

EvalPlus standardized greedy Pass@1 evaluation across all 164 original HumanEval base tests and 80x-amplified HumanEval+ tests; 2021 Codex Table 1 baselines (T=0.2) are contrasted separately in prose.

| Model | HumanEval Base Pass@1 (%) | HumanEval+ Pass@1 (%) |
|---|---|---|
| o1-preview | 96.3 | 89.0 |
| o1-mini | 96.3 | 89.0 |
| GPT-4o (2024-08) | 92.7 | 87.2 |
| Qwen2.5-Coder-32B-Instruct | 92.1 | 87.2 |
| DeepSeek-V3 | 91.5 | 86.6 |
| GPT-4-Turbo (2024-04) | 90.2 | 86.6 |
| DeepSeek-V2.5 | 90.2 | 83.5 |
| Gemini 1.5 Pro (002) | 89.0 | 79.3 |

Source: [EvalPlus standardized HumanEval & HumanEval+ leaderboard (results.json) + Codex Table 1](https://evalplus.github.io/leaderboard.html).

- **Saturation trajectory from 2021 to modern models:** In original Table 1 (2021), `Codex-12B` scored `28.81%` Pass@1 (`46.81%` Pass@10, `72.31%` Pass@100; supervised `Codex-S-12B` reached `37.7%`, versus `11.62%` for `GPT-J 6B` and `6.41%` for `GPT-Neo 2.7B`). On the standardized EvalPlus board, `o1-preview` and `o1-mini` reach `96.3%` Base Pass@1 while `GPT-4o` (`92.7%`), `Qwen2.5-Coder-32B-Instruct` (`92.1%`), and `DeepSeek-V3` (`91.5%`) all cluster above 90%, leaving only single-problem separation across 164 tasks.
- **Weak-test inflation & alternative explanations:** Moving from `HumanEval Base` to 80x-amplified `HumanEval+` drops scores by 3.6–9.7 percentage points across the board (`96.3%` to `89.0%` for `o1-preview`; `89.0%` to `79.3%` for `Gemini 1.5 Pro`), showing that 7.7 default unit tests miss edge-case bugs while years of public availability create severe contamination confounding.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

High HumanEval scores only confirm competence on short, self-contained Python functions with no external dependencies, and cannot establish frontier ranking or real-world software engineering readiness.

- **Limitations & confounders:** First, with only 164 problems (`0.61%` per item), narrow leaderboard gaps fall inside single-task noise. Second, public availability since July 2021 introduces severe pre-training and post-training contamination risk. Third, tasks exclude third-party libraries, multi-file repositories, iterative debugging, and long specifications (Section 6's synthetic chaining analysis already showed exponential pass-rate decay as docstring components grew).
- **Remaining gap & next coordinate:** HumanEval's gaps directly motivate timestamped contamination-free algorithmic evaluation (LiveCodeBench), multi-library API synthesis (BigCodeBench), multi-language code editing (Aider Polyglot), and executable repository/CLI agent suites (SWE-bench family and Terminal-Bench).
<!-- EVIDENCE:limitations:END -->
