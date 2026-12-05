# SecPRBench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-10-24 (verified against arXiv v2)` · [Original source](https://arxiv.org/html/2610.33509v2)<br>
> **Claude Code + Grok 4.6 — Direct Review Recall (265 commits): 78.1%** (207/265, $3.20/scan; GPT-6 sol 76.2% ($0.60), GLM 5.3 74.7%); **Anthropic Defending Code + Opus 5.5 — 260-Task Paired Subset Recall: 81.5%** (+7.7 pp over Direct Opus 5.5 (73.8%) at 10.4x cost ($3.65))<br>
> <sub>Table 2, direct security review Target Recall (%) across 265 real bug-introducing commits in 9 C/C++/Rust systems. <em>Fixed companions still trigger non-empty alerts on 54%–97% of scans, and competing model Opus 5.5 acts as primary judge.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](secprbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/secprbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-10-24` |
| **Core Focus** | A pre-merge agentic security code review benchmark of 265 real bug-introducing commits paired with 265 fixed companions across 9 critical C/C++/Rust systems (FFmpeg, V8, SQLite, OpenSSL, Firefox, curl, Redis, FreeType, Wasmtime). |
| **Evaluation Facets** | `Debugging and defect repair` · `Multi-language engineering` · `Test generation and verification` · `Architecture refactoring and review` · `Code and research workspaces` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2610.33509v2) · [💻 Code](https://github.com/secprbench/secprbench) · [🌐 Project](https://secprbench.github.io/) · [📊 Results JSON](../data/results/secprbench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/655a1d9ab0303d2c7a25d3bdf116d2a9951bf2dc) |
| **Related Benchmarks** | [SWE Refactor Bench](swe-refactor-bench.en.md) · [PatchBench](patchbench.en.md) · [MergeReady-Bench](mergeready-bench.en.md) · [TestSuiteBench](testsuitebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/secprbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/secprbench-light.svg" />
  <img alt="SecPRBench primary-track score comparison chart (Target Recall (%))" src="../assets/charts/secprbench-light.svg" width="100%" />
</picture>

<sub>Target Recall (%) · 11 recorded entries · 8 backbone models · Best recorded: 78.1% (Claude Code / Grok 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/secprbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2610.33509v2 abstract, 265 real bug-introducing commits + 265 fixed companions across 9 critical C/C++/Rust systems, 217 mechanically PoC-validated + 48 human-adjudicated ground truths, criteria-first Claude Opus 5.5 judge with 96.9% Sonnet 4.6 agreement, Table 2 all 9 direct-review agents, Table 9 miss anatomy, Table 10 fixed-companion noise rates, Table 11 paired 260-task Anthropic Defending Code harness arm, and limitations) and verified the official GitHub repo and project page online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2610.33509v2`): [arXiv HTML v2](https://arxiv.org/html/2610.33509v2) / [arXiv v2](https://arxiv.org/abs/2610.33509v2) / [arXiv v1](https://arxiv.org/abs/2610.33509v1)
  - Official code & evaluation harness (`Official code`): [GitHub secprbench/secprbench](https://github.com/secprbench/secprbench)
  - Official project page (`Project page`): [secprbench.github.io](https://secprbench.github.io/)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
SecPRBench evaluates **pre-merge agentic security code review**: given only a real commit diff and its full repository context—with no crash trace and no exploit PoC—can a coding agent detect a real security vulnerability and diagnose its exact mechanism before merge? Relative to post-hoc patching benchmarks ([PatchBench](patchbench.md)) or synthetic single-function vulnerability classifiers, SecPRBench tests **265 real bug-introducing commits** paired with **265 fixed companion commits** across **9 critical C/C++/Rust systems**: FFmpeg (61), V8 (44), SQLite (33), OpenSSL (29), Firefox (27), curl (26), Redis (16), FreeType (15), and Wasmtime (14).

Ground truth is mechanically PoC-validated on 217 commits and human-adjudicated on 48, while grading uses a criteria-first `Claude Opus 5.5 (high)` judge cross-checked at **96.9% agreement** with `Sonnet 4.6`.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Uniform direct-review matrix (Table 2)**: Evaluates 9 configurations across `Claude Code` (`Grok 4.6`, `GLM 5.3`, `Claude Opus 5.5`, `Claude Sonnet 5`, `MiniMax M3`) and `Codex CLI` / `Codex Security` (`GPT-6 sol`, `GPT-5.6 sol`, `GPT-6 luna`), reporting target `Recall (%)`, `Hit@1` range, fixed-companion finding load (Table 10), cost, and runtime.
- **Strict subset isolation for specialized harnesses (Table 11)**: Because Anthropic's specialized `Defending Code` harness ran on a 260-task subset rather than all 265 tasks, `data/results/secprbench.json` strictly keeps all 9 full-265 direct-review agents on the primary track and isolates the paired 260-task `Defending Code` vs. `Direct Opus 5.5` comparison on a separate secondary track.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2610.33509v2](https://arxiv.org/html/2610.33509v2), Table 2 (265-task direct review), Table 9 (miss anatomy), Table 10 (fixed-companion noise), and Table 11 (260-task Defending Code arm).
- Experimental conditions: Table 2 (arXiv:2610.33509v2, 265 real bug-introducing commits + 265 fixed companions across 9 critical C/C++/Rust systems, criteria-first Opus 5.5 judge): Target Recall (%), Found (/265), Hit@1 range (%), estimated cost ($), and time (min) across 9 direct-review configurations.

| Agent + Model | Recall (%) | Found (/265) | Hit@1 Range (%) | Cost ($) | Time (min) |
| --- | ---: | ---: | :---: | ---: | ---: |
| `Claude Code + Grok 4.6` | 78.1% | 207 | 46.4–55.5 | $3.20 | 12.6 |
| `Codex CLI + GPT-6 sol` | 76.2% | 202 | 44.9–57.0 | $0.60 | 3.3 |
| `Claude Code + GLM 5.3` | 74.7% | 198 | 49.8–58.1 | $4.99 | 20.8 |
| `Claude Code + Claude Opus 5.5` | 74.0% | 196 | 47.2–55.1 | $0.44 | 1.4 |
| `Claude Code + Claude Sonnet 5` | 59.2% | 157 | 41.1–47.9 | $0.83 | 5.5 |
| `Codex CLI + GPT-5.6 sol` | 55.8% | 148 | 43.8–46.4 | $0.74 | 2.7 |
| `Codex CLI + GPT-6 luna` | 55.5% | 147 | 42.6–46.4 | $0.02 | 2.7 |
| `Codex Security + GPT-5.6 sol` | 47.5% | 126 | 38.5–41.9 | $3.74 | 7.3 |
| `Claude Code + MiniMax M3` | 32.5% | 86 | 20.4–26.8 | $3.33 | 11.5 |

Key empirical takeaways:
1. **Direct review climbs to 78.1% with an 11× cost spread**: `Claude Code + Grok 4.6` leads direct review at **78.1%** (207/265, $3.20), narrowly ahead of `Codex CLI + GPT-6 sol` (**76.2%**, 202/265, **$0.60**), open-weight `Claude Code + GLM 5.3` (**74.7%**, 198/265, $4.99), and ultra-fast `Claude Code + Claude Opus 5.5` (**74.0%**, 196/265, **$0.44**, 1.4 min). Ultra-cheap `GPT-6 luna` detects 55.5% for **$0.02/scan**, and the 9-agent oracle union reaches **91.3%** (242/265).
2. **67.5% of misses occur inside the right root-cause file (Table 9)**: Across 779 direct-review misses, only 1.5% failed to open the target file; **67.5%** (`GLM 5.3` 92.5%, `Opus 5.5` 84.1%) inspected the vulnerable file yet misdiagnosed the mechanism—proving deep semantic reasoning, not navigation, is the bottleneck.
3. **Alert noise (Table 10) and harness cost trade-off (Table 11)**: On fixed companion commits, 54.3%–97.4% of scans still emit non-empty findings (`GLM 5.3` 97.4%, `Grok 4.6` 92.5%, averaging 2.2–3.4 findings/scan). On the 260-task subset, Anthropic's `Defending Code` harness lifts `Opus 5.5` from 73.8% to **81.5%** at **10.4× higher cost** ($3.65 vs. $0.35) and 3.4× finding volume (8.4 vs. 2.5 findings/scan).
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: SecPRBench provides realistic commit-level vulnerability detection on critical C/C++/Rust systems, but high `Recall` must be co-interpreted with fixed-companion alert volume (54%–97% non-empty scans) and does **not** alone establish low-noise CI deployability.
- **Confounders**: (1) **Competing-model judge**—`Claude Opus 5.5 (high)` serves as the primary judge (albeit criteria-first with 96.9% `Sonnet 4.6` agreement) while also being evaluated; (2) historical public commits from marquee repos (FFmpeg, V8, OpenSSL) carry residual CVE memorization exposure; (3) non-empty findings on fixed companions may include genuine non-target issues rather than pure false positives; (4) `Defending Code` covers 260/265 tasks.
- **Unmeasured gaps and next controls**: Next work should audit fixed-companion findings for strict Precision/F1 curves, add rolling post-cutoff private PRs, and extend commit-level security review to web/managed-language ecosystems alongside [LSCBench](lscbench.md) and [MergeReady-Bench](mergeready-bench.md).
<!-- EVIDENCE:limitations:END -->
