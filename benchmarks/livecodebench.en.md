# LiveCodeBench: timestamped contamination-free competitive coding benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-03-12 (v2: 2024-06-06)` · [Original source](https://arxiv.org/html/2403.07974v2)<br>
> **GPT-4o (2024-05-13) — Code Generation Pass@1: 41.90%** (Table 3 code generation best); **GPT-4o (2024-05-13) — Self-Repair Pass@1: 49.10%** (Table 4 self-repair best)<br>
> <sub>Paper v2 Tables 3–6 across May 2023–May 2024 problems (511 total / 349 post-cutoff code generation tasks, Pass@1 over n=10 samples at T=0.2). <em>Paper v2 predated test-time reasoning models (o1/o3/R1); the live v6 leaderboard spans 1,055 problems across shifting date windows that must not be mixed with v2 scores.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](livecodebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/livecodebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🏛️ Foundation · `2024-03-12` |
| **Core Focus** | Contamination-free, continuously updated competitive-programming benchmark collecting timestamped problems from LeetCode, AtCoder, and CodeForces across code generation, self-repair, code execution, and test output prediction. |
| **Evaluation Facets** | `Code generation and algorithms` · `Debugging and defect repair` · `Test generation and verification` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2403.07974) · [💻 Code](https://github.com/LiveCodeBench/LiveCodeBench) · [📦 Data](https://huggingface.co/datasets/livecodebench/code_generation_lite) · [🏆 Leaderboard](https://livecodebench.github.io/leaderboard.html) · [📊 Results JSON](../data/results/livecodebench.json) · [📚 Citations: 2,940](https://www.semanticscholar.org/paper/afe0998d191f3ea8490c7df100a3ffc5dcc62c5e) |
| **Related Benchmarks** | [CyberPlayground](cyberplayground.en.md) · [KernelQuest](kernelquest.en.md) · [MedSWE-Bench](medswe-bench.en.md) · [PatchBench](patchbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/livecodebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/livecodebench-light.svg" />
  <img alt="LiveCodeBench primary-track score comparison chart (Pass@1 (%))" src="../assets/charts/livecodebench-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 18 recorded entries · 12 backbone models · Best recorded: 80.18% (Direct (High) / o4-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/livecodebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full paper (four holistic scenarios, contest curation, contamination analysis, Tables 1–6, and Section 7 limitations) and verified the official repository and livecodebench.github.io raw JSON (1,055 problems); no experiment reproduction.

[arXiv:2403.07974v2](https://arxiv.org/html/2403.07974v2) · [Official code](https://github.com/LiveCodeBench/LiveCodeBench) · [Official Leaderboard v6](https://livecodebench.github.io/leaderboard.html)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

LiveCodeBench addressed two structural failures of HumanEval and MBPP—severe training contamination on static sets and narrow natural-language-to-code framing—by combining **timestamped live contest collection** with **four holistic coding scenarios**.

- **Timestamped live problem stream:** Problems are continuously scraped from LeetCode, AtCoder, and CodeForces with exact contest release dates (511 tasks averaging 17.0 tests in paper v2; expanding to 1,055 tasks through Release v6 covering May 2023–Apr 2025). Slicing evaluations strictly after a model's knowledge cutoff makes contamination directly observable (Figure 1 exposed sharp post-cutoff drops for DeepSeek-Instruct after Sep 2023 and GPT-4o after Nov 2023).
- **Holistic four-scenario suite:** Beyond Code Generation, LiveCodeBench evaluates execution-feedback Self-Repair, human-solution Code Execution tracing (479 samples, with and without CoT), and Test Output Prediction (442 instances decoupling test inputs from assertion outputs).
- **Genealogy & shift from predecessors:** Relative to static HumanEval, MBPP, and APPS, LiveCodeBench institutionalized temporal decontamination in coding evaluation and directly inspired live repository suites like SWE-bench-Live.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Fair comparison on LiveCodeBench depends critically on **matching the exact problem release window** and disclosing test-time reasoning budgets.

- **Paper experimental setup:** Paper v2 evaluated 52 models (18 base, 34 instruction-tuned) with zero-shot prompts (1-shot for base models), sampling `n=10` completions (`T=0.2`, `top_p=0.95`) to estimate unbiased `Pass@1` across LeetCode functional interfaces and AtCoder/CodeForces `stdin/stdout` formats.
- **Window & compute controls on the live board:** Because models drop **7–14 percentage points** between the full 1,055-task archive and the recent Aug 2024–May 2025 v6 window (n=454)—reflecting both harder recent contests and pre-cutoff memorization—comparisons must pin an identical date slice and explicitly report reasoning effort (`High` vs. `Medium`).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official livecodebench.github.io v6 raw evaluation data comparing Pass@1 (%) on the contamination-resistant Aug 2024–May 2025 window (n=454) against the full 1,055-problem pool.

| Model | v6 Window Pass@1 (n=454, %) | All Problems Pass@1 (n=1,055, %) |
|---|---|---|
| o4-mini (High) | 80.18 | 87.30 |
| o3 (High) | 75.77 | 84.74 |
| o4-mini (Medium) | 74.23 | 84.45 |
| Gemini-2.5-Pro-06-05 | 73.57 | 84.27 |
| DeepSeek-R1-0528 | 73.06 | 84.36 |
| EXAONE-4.0-32B | 70.04 | 80.88 |
| OpenReasoning-Nemotron-32B | 69.80 | 80.96 |
| o3-mini (High) | 67.40 | 77.73 |
| Qwen3-235B-A22B | 65.86 | 80.38 |

Source: [livecodebench.github.io/performances_generation.json (Release v6: n=454 Aug 2024–May 2025 vs n=1,055 All)](https://livecodebench.github.io/leaderboard.html).

- **Reasoning models doubled the frontier:** In June 2024 paper v2 (Table 3), non-reasoning flagship `GPT-4o` scored `41.90%` (`GPT-4-Turbo` `41.10%`, `Gemini 1.5 Pro` `33.00%`, `Claude 3 Opus` `32.80%`, with Hard tasks below 5%). Under test-time reasoning, the contamination-resistant v6 window (n=454) jumped to `80.18%` for `o4-mini (High)`, `75.77%` for `o3 (High)`, `73.57%` for `Gemini-2.5-Pro-06-05`, and `73.06%` for open-weight `DeepSeek-R1-0528`, with 32B reasoning models (`EXAONE-4.0-32B` `70.04%`, `OpenReasoning-Nemotron-32B` `69.80%`) approaching 70%.
- **Window gap & holistic divergence:** Every model scores `7.1–14.5` points higher on the full 1,055-task archive than on the recent 454-task window (e.g., `Qwen3-235B-A22B`: `80.38%` vs. `65.86%`), validating temporal filtering. Paper Tables 4–6 further showed self-repair lifted `GPT-4o` from `41.90%` to `49.10%`, while CoT boosted code-execution tracing from `39.10%` to `91.00%`.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Crossing 80% on LiveCodeBench demonstrates strong single-file Python algorithmic reasoning, but does not measure library composition, multi-file engineering, or interactive debugging.

- **Limitations & confounders:** First, Section 7 notes that stricter post-cutoff filtering shrinks sample counts and adds ~`1–1.5%` bootstrap variance; moreover, public v6 problems end in April 2025, leaving late-2025 and 2026 models exposed to renewed contamination unless live ingestion continues. Second, evaluation remains Python-only without external library APIs. Third, competitive-programming puzzles under-represent software architecture, tool use, and codebase maintenance.
- **Remaining gap & next coordinate:** Extending beyond algorithmic puzzles points directly to multi-library synthesis (BigCodeBench), multilingual editing (Aider Polyglot), harder Olympiad suites (LiveCodeBench Pro), and live repository benchmarks (SWE-bench-Live).
<!-- EVIDENCE:limitations:END -->
