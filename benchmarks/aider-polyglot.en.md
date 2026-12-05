# Aider Polyglot: six-language code-editing and diff-format benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-12-21` · [Original source](https://aider.chat/2024/12/21/polyglot.html)<br>
> **o1-2024-12-17 (high, diff) — 2-Try Pass Rate: 61.7%** (initial release best (91.5% format compliance)); **Claude 3.5 Sonnet (2024-10-22, diff) — 2-Try Pass Rate: 45.3%** (initial release runner-up (100.0% format compliance))<br>
> <sub>Aider launch post across 225 hardest Exercism problems in 6 languages (2-attempt pass rate across 10 coding models). <em>Models use their preferred edit format (diff / diff-fenced / whole), and later leaderboard entries include two-model architect pairs that should be separated from single-model comparisons.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](aider-polyglot.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/aider-polyglot.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · ↗ Transition · `2024-12-21` |
| **Core Focus** | Multilingual code-editing benchmark of the 225 hardest Exercism exercises across C++, Go, Java, JavaScript, Python, and Rust, measuring both two-attempt test pass rate and adherence to structured file-editing formats (diff/whole) plus API cost. |
| **Evaluation Facets** | `Code generation and algorithms` · `Debugging and defect repair` · `Multi-language engineering` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://aider.chat/2024/12/21/polyglot.html) · [💻 Code](https://github.com/Aider-AI/polyglot-benchmark) · [🏆 Leaderboard](https://aider.chat/docs/leaderboards/) · [📊 Results JSON](../data/results/aider-polyglot.json) |
| **Related Benchmarks** | [Multi-SWE-bench](multi-swe-bench.en.md) · [LiveCodeBench](livecodebench.en.md) · [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [E2E-SWE](e2e-swe.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/aider-polyglot-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/aider-polyglot-light.svg" />
  <img alt="Aider Polyglot primary-track score comparison chart (Pass Rate 2 (%))" src="../assets/charts/aider-polyglot-light.svg" width="100%" />
</picture>

<sub>Pass Rate 2 (%) · 16 recorded entries · 15 backbone models · Best recorded: 88% (Aider (diff) + (high) / GPT-5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/aider-polyglot.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full Aider Polyglot launch post (697->225 difficulty filtering, 6-language distribution, and initial 10-model table) and verified all 69 live records in official polyglot_leaderboard.yml; no experiment reproduction.

[Official Launch Post (2024-12-21)](https://aider.chat/2024/12/21/polyglot.html) · [Official Aider Leaderboard](https://aider.chat/docs/leaderboards/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Created when Aider's original 133-problem Python editing suite saturated past 84%, Aider Polyglot combines **six-language coverage**, **empirical difficulty filtering**, and **practical file-editing format adherence**.

- **Empirical difficulty filtering (697 -> 225 tasks):** Running seven late-2024 coding LLMs (Claude 3.5 Sonnet, Haiku, o1-mini, DeepSeek, GPT-4o, Qwen2.5-Coder-32B, GPT-4o-mini) across all 697 Exercism exercises in C++, Go, Java, JavaScript, Python, and Rust, the author discarded 258 trivial tasks solved by all seven models and retained only the 225 hardest problems solved by <=3 models (including 66 solved by none; split into JS 49, Java 47, Go 39, Python 34, Rust 30, C++ 26).
- **Edit-format conformance & two-try repair:** Rather than extracting raw functions, models must edit repository files inside the Aider CLI using structured protocols (`diff`, `diff-fenced`, or `whole`). Failures on attempt 1 receive test/compiler error output for a second attempt (`pass_rate_2`), alongside full dollar-cost accounting.
- **Genealogy & shift from predecessors:** Positioned between function-only suites (HumanEval, LiveCodeBench) and heavyweight Docker SWE benchmarks, Aider Polyglot directly measures multilingual patch formatting, fast error recovery, and cost efficiency for coding assistants.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

While Aider Polyglot is lightweight and reproducible, fair leaderboard interpretation depends on three explicit experimental controls:

- **Pass 1 vs. Pass 2 separation:** Every run measures zero-feedback attempt 1 (`Pass 1`) followed by error-feedback attempt 2 (`Pass 2`). Models differ dramatically in second-try recovery (e.g., `o4-mini high` jumps +52.4 pp from `19.6%` to `72.0%`).
- **Edit format & single-model isolation:** Models run with their best-suited edit format (`diff`, `diff-fenced`, or `whole`), and the official YAML also includes two-model `architect` pairings (`o3 (high) + gpt-4.1` at `78.2%`), which we exclude from the primary single-model track.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official polyglot_leaderboard.yml single-model runs across 225 hard 6-language Exercism tasks, reporting first-try Pass 1 (%), post-feedback second-try Pass 2 (%), and total API cost ($).

| Model (Edit Format) | Pass 1 (%) | Pass 2 (%) | Total Cost ($) |
|---|---|---|---|
| GPT-5 (high, diff) | 52.0 | 88.0 | 29.08 |
| GPT-5 (medium, diff) | 49.8 | 86.7 | 17.69 |
| o3-pro (high, diff) | 43.6 | 84.9 | 146.32 |
| Gemini 2.5 Pro 06-05 (32k think, diff-fenced) | 44.9 | 83.1 | 49.88 |
| o3 (high, diff) | 40.0 | 81.3 | 21.23 |
| Grok-4 (high, diff) | 40.9 | 79.6 | 59.62 |
| DeepSeek-V3.2-Exp (Reasoner, diff) | 39.6 | 74.2 | 1.30 |
| o4-mini (high, diff) | 19.6 | 72.0 | 19.64 |
| Claude Opus 4 (32k think, diff) | 37.3 | 72.0 | 65.75 |

Source: [Aider-AI/aider polyglot_leaderboard.yml (225 tasks, single-model runs)](https://aider.chat/docs/leaderboards/).

- **Rapid saturation from 61.7% to 88.0% in nine months:** At Dec 2024 launch, `o1 (high)` led at `61.7%` over `Claude 3.5 Sonnet` (`45.3%`), `GPT-4o` (`15.1%`), and `Qwen2.5-Coder-32B-Instruct` (`8.0%`, 71.6% format compliance). By late 2025, `GPT-5 (high)` reached `88.0%` Pass 2 (`52.0%` Pass 1, `$29.08`), `GPT-5 (medium)` hit `86.7%` (`$17.69`), `o3-pro (high)` `84.9%` (`$146.32`), `Gemini 2.5 Pro 06-05` `83.1%` (`$49.88`), and `o3 (high)` `81.3%`, leaving only 27 unsolved exercises.
- **100x cost-efficiency divergence:** Cost accounting reveals massive dispersion: open-weight `DeepSeek-V3.2-Exp (Reasoner)` scored `74.2%` for just **`$1.30`**, outperforming both `Claude Opus 4 (32k think)` (`72.0%` at `$65.75`) and `o4-mini (high)` (`72.0%` at `$19.64`).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Aider Polyglot cleanly measures multilingual file editing and quick error repair, yet 88% saturation on self-contained exercises does not translate into large-codebase engineering mastery.

- **Limitations & confounders:** First, all 225 exercises originate from public Exercism repositories widely present in web training corpora, creating substantial contamination risk. Second, tasks remain isolated single-exercise coding problems lacking cross-file repository navigation, build-system debugging, or external service integration. Third, models run with varying edit formats and reasoning budgets, and leaderboard updates slowed after Oct 2025.
- **Remaining gap & next coordinate:** Extending multilingual coding evaluation into authentic repositories leads directly to Multi-SWE-bench, SWE-bench Multilingual, and enterprise SWE-bench Pro.
<!-- EVIDENCE:limitations:END -->
