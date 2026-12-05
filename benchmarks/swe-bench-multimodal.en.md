# SWE-bench Multimodal: visual frontend JavaScript software engineering benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-10-04` · [Original source](https://arxiv.org/html/2410.03859v1)<br>
> **SWE-agent M + GPT-4o — % Resolved (Test 517): 12.2%** (Table 3 tied best ($2.94/task)); **SWE-agent Base + Claude 3.5 Sonnet — % Resolved (Test 517): 12.2%** (Table 3 tied best ($1.52/task))<br>
> <sub>Table 3 across 517 SWE-bench Multimodal test instances comparing SWE-agent (Base/JS/M), Agentless JS, and RAG with GPT-4o and Claude 3.5 Sonnet. <em>At launch, adding browser screenshot tools in SWE-agent M did not beat SWE-agent Base (12.2% vs. 12.2%); specialized multimodal repair agents later tripled scores to 35.98%.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-bench-multimodal.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-bench-multimodal.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · ↗ Transition · `2024-10-04` |
| **Core Focus** | Evaluates multimodal software engineering agents on 619 real GitHub issues (517 test, 100 dev) containing visual assets across 17 user-facing JavaScript/TypeScript/HTML/CSS repositories spanning UI design, visualization, and web tooling. |
| **Evaluation Facets** | `Issue resolution and patching` · `Debugging and defect repair` · `Multi-language engineering` · `Code and research workspaces` · `Multimodal and GUI` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2410.03859) · [💻 Code](https://github.com/SWE-bench/SWE-bench) · [📦 Data](https://huggingface.co/datasets/SWE-bench/SWE-bench_Multimodal) · [🏆 Leaderboard](https://www.swebench.com/) · [📊 Results JSON](../data/results/swe-bench-multimodal.json) · [📚 Citations: 284](https://www.semanticscholar.org/paper/1d59c7a29723aa56271ff0252b79fb378655cf21) |
| **Related Benchmarks** | [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [PatchBench](patchbench.en.md) · [SWE-bench-Live](swe-bench-live.en.md) · [SWE-Bench Pro V2](swe-bench-pro-v2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-multimodal-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-multimodal-light.svg" />
  <img alt="SWE-bench Multimodal primary-track score comparison chart (% Resolved)" src="../assets/charts/swe-bench-multimodal-light.svg" width="100%" />
</picture>

<sub>% Resolved · 15 recorded entries · 7 backbone models · Best recorded: 35.98% (Codefuse_Pycfuse_SVR / o3) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-bench-multimodal.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full paper (17-repo JS curation pipeline, human image-necessity audit, Tables 1–16, and Appendix E limitations) and verified the official swebench.com Multimodal leaderboard JSON; no experiment reproduction.

[arXiv:2410.03859v1](https://arxiv.org/html/2410.03859v1) · [Official code](https://github.com/SWE-bench/SWE-bench) · [Official Multimodal Leaderboard](https://www.swebench.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

SWE-bench Multimodal (SWE-bench M) directly challenges the Python-only, text-only assumptions of original SWE-bench by evaluating agents on **visual frontend JavaScript/TypeScript repositories** spanning UI systems, mapping, charting, and web tooling.

- **17 frontend repositories & multimodal curation:** Crawling 134,866 PRs across 17 user-facing repositories (IBM Carbon, Google Lighthouse, OpenLayers, Chart.js, p5.js, Prettier, Highlight.js, Quarto, Scratch GUI, WP Calypso, etc.), the authors applied execution validation, inconsistency filtering, and manual review to yield 619 image-bearing instances (517 test across 12 repos; 100 dev across 5 repos). Crucially, 28% of reference patches span two or more file types (JS, TS, JSX, SCSS, HTML, CSS) and include multilingual natural-language issues.
- **Visual necessity audit & browser tooling:** Three annotators audited difficulty and image necessity on 100 sampled tasks (Fleiss' kappa = 0.78), and the authors extended SWE-agent with Chrome rendering and screenshot commands (`open_webpage`, `screenshot`, `open_image`, Table 14).
- **Genealogy & shift from predecessors:** Section 3.1 exposed how top Python SWE scaffolds (Agentless, AutoCodeRover, Moatless) relied on hardcoded Python AST pipelines and broke immediately on JS repos—forcing the field toward language-agnostic, multimodal engineering agents.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Evaluating SWE-bench Multimodal couples visual issue comprehension with diverse JavaScript test harnesses, making multimodal tooling a primary experimental variable.

- **Paper baselines & visual ablations:** Table 3 benchmarked `SWE-agent` (Base, JS, and M with Chrome screenshots), `Agentless JS`, and `RAG` on `GPT-4o (2024-08-06)` and `Claude 3.5 Sonnet (2024-06-20)`, tracking `% Resolved` alongside average API cost (`$0.15–$3.11`/task). Tables 4–6 ablated image visibility on the dev split to measure visual dependence.
- **Live leaderboard protocol:** The official `swebench.com` Multimodal board evaluates all 517 test instances at single attempt (`Attempts = 1`), with most leading entries independently verified (`checked = True`), though agent harnesses differ in live browser rendering tools (e.g., GUIRepair, OpenHands-Versa).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official swebench.com Multimodal leaderboard across 517 test instances from 12 JavaScript frontend repositories (single attempt); original Paper Table 3 (12.2% baseline) and with/without image ablations (Tables 4–6) are analyzed in prose.

| System / Model | Test % Resolved | Verified Run | Date |
|---|---|---|---|
| GUIRepair + o3 | 35.98 | Yes | 2025-07-01 |
| Codefuse_Pycfuse_SVR + o3 | 35.98 | Yes | 2025-11-17 |
| Refact.ai Agent + Claude 4 Sonnet | 35.59 | — | 2025-06-11 |
| OpenHands-Versa + Claude 4 Sonnet | 34.43 | Yes | 2025-05-28 |
| GUIRepair + o4-mini | 33.85 | Yes | 2025-05-31 |
| OpenHands-Versa + Claude 3.7 Sonnet | 31.33 | Yes | 2025-05-09 |
| GUIRepair + GPT-4.1 | 31.14 | Yes | 2025-05-31 |
| GUIRepair + GPT-4o | 30.37 | Yes | 2025-05-31 |
| Agentless Lite + Claude 3.5 Sonnet | 25.34 | Yes | 2025-02-26 |
| SWE-agent Multimodal + GPT-4o | 12.19 | Yes | 2024-10-06 |

Source: [swebench.com Multimodal Leaderboard (leaderboards.json, n=517 test tasks)](https://www.swebench.com/).

- **Tripled from 12.2% to 35.98%, yet firmly unsolved (<50%):** Paper Table 3 peaked at just `12.2%` (`SWE-agent M + GPT-4o` at `$2.94`/task and `SWE-agent Base + Claude 3.5 Sonnet` at `$1.52`/task), while non-interactive `Agentless JS` (`3.1%–6.2%`) and `RAG` (`5.0%–6.0%`) collapsed. On the live board, `GUIRepair + o3` and `Codefuse_Pycfuse_SVR + o3` tie at `35.98%`, followed by `Refact.ai + Claude 4 Sonnet` (`35.59%`) and `OpenHands-Versa + Claude 4 Sonnet` (`34.43%`). Notably, holding `GPT-4o` constant, `GUIRepair` (`30.37%`) gains `+18.18 pp` over launch `SWE-agent M` (`12.19%`), proving multimodal frontend scaffolding is decisive.
- **Causal visual lift & distraction tradeoff:** Paper Tables 4–6 showed providing issue images lifted `SWE-agent JS + Claude 3.5 Sonnet` from `13.0%` to `16.0%` overall and doubled performance on human-labeled image-necessary tasks (`8.8% -> 17.6%`), yet hurt image-unnecessary tasks (`22.2% -> 11.1%`), revealing visual distraction effects.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

SWE-bench Multimodal demonstrates that visual frontend engineering remains far from solved (35.98% top score), while retaining key scope limits around JavaScript and unit-test verification.

- **Limitations & confounders:** First, all 17 repositories are JavaScript/web libraries, leaving mobile, native desktop, and non-JS visual domains untested (Appendix E). Second, grading relies exclusively on pre-existing repository unit tests rather than rendered DOM/pixel inspection, omitting purely visual regressions. Third, live leaderboard submissions largely stop at mid/late-2025 models (o3, Claude 4 Sonnet) and have not yet benchmarked 2026 multimodal flagships.
- **Remaining gap & next coordinate:** Bridging this gap points toward broader multilingual repos (SWE-bench Multilingual, Multi-SWE-bench) and end-to-end browser verification (SWE-Lancer Playwright tests and GUI-agent suites).
<!-- EVIDENCE:limitations:END -->
