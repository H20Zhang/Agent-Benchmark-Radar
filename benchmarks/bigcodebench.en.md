# BigCodeBench: multi-library function-calling and complex-instruction coding benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-06-22` · [Original source](https://arxiv.org/html/2406.15877v5)<br>
> **GPT-4o (2024-05-13) — Full Complete Pass@1: 61.1%** (Table 6 calibrated greedy best); **GPT-4o (2024-05-13) — Full Instruct Pass@1: 51.1%** (Table 7 Instruct best)<br>
> <sub>Tables 6–7 across all 1,140 BigCodeBench tasks under calibrated greedy Pass@1 in Complete and Instruct modes across 60 LLMs. <em>Instruct scores typically trail Complete by ~10 percentage points, and import-omission calibration shifts scores by up to 8.8 pp (e.g., GPT-4-0613: 48.4% raw vs. 57.2% calibrated).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](bigcodebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/bigcodebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · ↗ Transition · `2024-06-22` |
| **Core Focus** | Evaluates practical Python code generation requiring complex instruction following and compositional tool use across 1,140 tasks spanning 139 libraries and 723 function calls in both Complete (docstring) and Instruct (NL) modes, plus a 148-task Hard subset. |
| **Evaluation Facets** | `Code generation and algorithms` · `Code and research workspaces` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2406.15877) · [💻 Code](https://github.com/bigcode-project/bigcodebench) · [📦 Data](https://huggingface.co/datasets/bigcode/bigcodebench) · [🏆 Leaderboard](https://bigcode-bench.github.io/) · [📊 Results JSON](../data/results/bigcodebench.json) · [📚 Citations: 823](https://www.semanticscholar.org/paper/f2e0b3d6a02dac33872f0a0b42affdcf454715cb) |
| **Related Benchmarks** | [LiveCodeBench](livecodebench.en.md) · [E2E-SWE](e2e-swe.en.md) · [FeatureBench](featurebench.en.md) · [KernelQuest](kernelquest.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bigcodebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bigcodebench-light.svg" />
  <img alt="BigCodeBench primary-track score comparison chart (Complete Pass@1 (%))" src="../assets/charts/bigcodebench-light.svg" width="100%" />
</picture>

<sub>Complete Pass@1 (%) · 27 recorded entries · 16 backbone models · Best recorded: 62.4% (Direct · Gemini Exp 1206) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/bigcodebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full paper (human-LLM curation pipeline, library statistics, Tables 1–10, and Appendices F/L/P) and verified the official repository and bigcode-bench.github.io results JSON; no experiment reproduction.

[arXiv:2406.15877v5](https://arxiv.org/html/2406.15877v5) · [Official code](https://github.com/bigcode-project/bigcodebench) · [Official Leaderboard](https://bigcode-bench.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

BigCodeBench bridges the gap between saturated algorithmic benchmarks (HumanEval, MBPP) and real-world developer workflows by evaluating **multi-library API tool composition** under **complex, multi-step programming instructions**.

- **Human-LLM curation & library breadth:** Over one year, 20 experienced Python developers expanded ODEX/Stack Overflow seeds via GPT-4 synthesis, refactoring, and cross-checking into 1,140 tasks (Table 1). Tasks span 7 domains, 139 libraries (77 stdlib + 62 external), and 723 unique function calls (averaging 2.8 libraries, 4.7 calls, and 5.6 `unittest` cases with 99% branch coverage), accompanied by a 148-task `BigCodeBench-Hard` subset.
- **Complete vs. Instruct duality:** `BigCodeBench-Complete` provides structured PEP-257 docstrings (averaging 1,112.5 chars) for code completion, whereas `BigCodeBench-Instruct` condenses specifications into conversational natural-language instructions (663.2 chars) to test real-world user prompting.
- **Genealogy & shift from predecessors:** Relative to HumanEval (4 stdlib modules, 7 calls) and DS-1000 (9 external data-science libraries), BigCodeBench dramatically widens tool breadth and solution complexity (426.0 vs. 180.9 chars), serving as the primary function-level transition coordinate.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Built atop EvalPlus execution infrastructure, BigCodeBench introduces several subtle evaluation controls that must be held constant for valid comparisons.

- **Calibrated Pass@1 & model laziness:** Section 4.1 discovered that instruction-tuned models frequently omit prompt-supplied `import` statements and constants on long `Complete` prompts (`GPT-4-0613` jumped from `48.4%` raw to `57.2%` calibrated); the official leaderboard therefore standardizes on **calibrated greedy Pass@1**.
- **Strict split separation:** `Full Complete` (1,140), `Full Instruct` (1,140), `Hard Complete` (148), and `Hard Instruct` (148) must never be pooled. In addition, reasoning models on `results-hard.json` (o1, o3-mini, Claude 3.7 Sonnet) run with `temperature=1` and explicit reasoning budgets rather than greedy decoding.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official bigcode-bench.github.io/results.json live leaderboard across all 1,140 Full tasks under calibrated greedy Pass@1 (%), contrasting Complete vs. Instruct modes.

| Model | Full Complete Pass@1 (%) | Full Instruct Pass@1 (%) |
|---|---|---|
| Gemini-Exp-1206 | 62.4 | 47.0 |
| DeepSeek-V3 | 62.2 | 50.0 |
| Llama-4-Maverick | 61.4 | 49.7 |
| GPT-4o (2024-05-13) | 61.1 | 51.1 |
| Gemini-2.0-Flash-Exp | 59.9 | 45.9 |
| DeepSeek-Coder-V2-Instruct | 59.7 | 48.2 |
| Claude 3.5 Haiku (2024-10-22) | 59.0 | 46.1 |
| Claude 3.5 Sonnet (2024-06-20) | 58.6 | 46.8 |
| Qwen2.5-Coder-32B-Instruct | 58.0 | 49.0 |

Source: [bigcode-bench.github.io/results.json (Full Complete & Full Instruct, n=1,140)](https://bigcode-bench.github.io/).

- **Unsaturated library composition & the ~10 pp Instruct drop:** On Full Complete (1,140 tasks), top official scores reach only `62.4%` (`Gemini-Exp-1206`), `62.2%` (`DeepSeek-V3`), `61.4%` (`Llama-4-Maverick`), and `61.1%` (`GPT-4o`)—far below their >90% HumanEval scores. Switching to `Full Instruct` drops models by **9–15 percentage points** (`GPT-4o` `61.1% -> 51.1%`; `Gemini-Exp-1206` `62.4% -> 47.0%`), exposing constraint omissions without structured docstring scaffolding.
- **Hard subset & casual-prompt fragility:** On 148-task `BigCodeBench-Hard`, Hard Complete peaks at `40.5%` (`DeepSeek-R1`, `DeepSeek-V3`, `Gemini-Exp-1206`) and Hard Instruct peaks at `33.1%` (`o3-mini medium`; `o1 high` and `Claude 3.7 Sonnet` at `32.4%`). Appendix P Table 10 further shows that casually rephrasing Instruct prompts slashes `Qwen2.5-Coder-32B-Instruct` from `27.7%` to `8.8%` (`-18.9 pp`) and `GPT-4o` from `25.0%` to `12.8%` (`-12.2 pp`).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

BigCodeBench sharply tests single-function multi-library composition and complex instruction following, yet remains stateless, single-file, and Python-only without iterative debugging or codebase navigation.

- **Limitations & confounders:** First, while Table 3 verified low initial n-gram overlap (0.18% 13-gram vs. Stack Overflow), public release since June 2024 creates ongoing static contamination risk. Second, updates on the official `bigcode-bench.github.io` JSON slowed after April 2025, leaving late-2025/2026 frontier models under-covered. Third, tasks exhibit steep sensitivity to phrasing (12–19 pp drops in Table 10) and cover Python exclusively.
- **Remaining gap & next coordinate:** Moving beyond stateless single-function synthesis leads directly to full-library generation (Commit0), multi-language iterative editing (Aider Polyglot), and interactive repository/CLI benchmarks (SWE-bench family and Terminal-Bench).
<!-- EVIDENCE:limitations:END -->
