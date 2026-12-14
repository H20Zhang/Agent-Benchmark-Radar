# TestSuiteBench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-10-09` · [Original source](https://arxiv.org/html/2610.13065v1)<br>
> **Claude Opus 5 (vendor harness) — Mutation Score M (165 apps): 55.5%** (Validity V 96.1%, Impl Ref Pass R 91.8%, $10.56/task); **GPT-6 Astra (vendor harness) — Mutation Score M (165 apps): 50.1%** (Validity V 94.3%, Impl Ref Pass R 92.7%, $2.18/task (4.8x cheaper))<br>
> <sub>Table 2, targeted Mutation Score M (%) and paired Implementation Reference Pass R (%) across 165 compiled CLI applications. <em>Uses vendor-recommended harnesses with >300x cost dispersion and covers 6 models on CLI binaries only.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](testsuitebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/testsuitebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-10-09` |
| **Core Focus** | ETH Zurich SRI's repository-scale spec-to-test-suite benchmark across 165 compiled Rust/Go/C/C++ CLI apps (median 5,635-word spec, 67 targeted single-requirement mutants), exposing the 36–49 pp gap between building software (92% ref pass) and verifying it (55.5% mutation score). |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Multi-language engineering` · `Test generation and verification` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2610.13065v1) · [💻 Code](https://github.com/eth-sri/testsuitebench) · [🌐 Project](https://testsuitebench.com/) · [📊 Results JSON](../data/results/testsuitebench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/e74c822b27bbf5768e04009150ca159c2a9e99a0) |
| **Related Benchmarks** | [MedSWE-Bench](medswe-bench.en.md) · [SWE Refactor Bench](swe-refactor-bench.en.md) · [Spec2Repo](spec2repo.en.md) · [MergeReady-Bench](mergeready-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/testsuitebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/testsuitebench-light.svg" />
  <img alt="TestSuiteBench primary-track score comparison chart (Mutation Score M (%))" src="../assets/charts/testsuitebench-light.svg" width="100%" />
</picture>

<sub>Mutation Score M (%) · 12 recorded entries · 6 backbone models · Best recorded: 55.5% (Vendor harness / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/testsuitebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2610.13065v1 abstract, ETH Zurich SRI curation of 165 compiled Rust/Go/C/C++ CLI apps with refined natural-language specs and single-requirement targeted mutants, Table 2 Mutation Score M / Validity V / Implementation Reference Pass R / cost and time across 6 frontier models, reference-executable ablation, Table 4 execution behavior analysis, and limitations) and verified the official GitHub repo, HuggingFace collection, and project portal online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2610.13065v1`): [arXiv HTML](https://arxiv.org/html/2610.13065v1) / [arXiv Abstract](https://arxiv.org/abs/2610.13065v1)
  - Official code & mutation harness (`Official code`): [GitHub eth-sri/testsuitebench](https://github.com/eth-sri/testsuitebench)
  - Official dataset collection (`Official dataset`): [HuggingFace eth-sri/testsuitebench](https://huggingface.co/collections/eth-sri/testsuitebench)
  - Official project page (`Project page`): [testsuitebench.com](https://testsuitebench.com/)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
TestSuiteBench (ETH Zurich SRI) exposes a fundamental bottleneck for autonomous software engineering: **frontier coding agents can build software they cannot verify**. Relative to patch-level or single-file test generation precursors (SWT-Bench, TestGenEval, SWE-Mutation), TestSuiteBench evaluates **repository-scale specification-to-test-suite synthesis**: given only a refined natural-language specification `S` (no source code), an agent must construct a comprehensive executable black-box test suite for an entire application.

The corpus spans **165 real compiled open-source CLI applications** (Rust, Go, C, C++) with a median **5,635-word spec, 679 reference tests, and 67 targeted single-requirement mutants** (avg 74 mutants/app; 73% killed by exactly one reference test). Three orthogonal metrics separate spec comprehension from verification rigor: (1) **Validity `V` (%)** (tests passing the true reference binary); (2) **Mutation Score `M` (%)** (fraction of targeted single-requirement mutants killed); and (3) **Implementation Reference Pass `R` (%)** (when the same agent implements the app from the exact same spec `S`).
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Offline containers and vendor harnesses**: All 165 applications run inside network-isolated Docker containers (CLI search tools disabled, 6-hour timeout) using default reasoning effort and vendor-recommended harnesses.
- **Paired build-vs-verify control**: Running the same 6 frontier models (`Claude Opus 5`, `GPT-6 Astra`, `Gemini 3.8 Flash`, `GPT-5.6 Sol`, `DeepSeek V4 Flash`, `GPT-5.6 Luna`) on both test generation and app implementation from the identical spec `S` rules out specification misunderstanding as the root cause.
- **Track separation**: `data/results/testsuitebench.json` puts `Mutation Score M (%)` on the primary track and preserves paired `Implementation Reference Pass R (%)` on a separate secondary track to highlight the 36–49 pp build-vs-verify gap.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2610.13065v1](https://arxiv.org/html/2610.13065v1), Table 2 (paired test generation & implementation across 6 frontier models) and Table 4 (agent execution/mutant behavior).
- Experimental conditions: Table 2 (arXiv:2610.13065v1, 165 compiled Rust/Go/C/C++ CLI apps, median 5,635-word spec / 679 ref tests / 67 targeted mutants, offline Docker containers, vendor-recommended harnesses, 6h timeout): test-suite Mutation Score M (%), Validity Score V (%), paired Implementation Reference Pass R (%), cost ($), and time (min) across 6 frontier models.

| Model (Vendor Harness) | Mutation M (%) | Validity V (%) | Impl Ref Pass R (%) | Cost ($) | Time (min) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `Claude Opus 5` | 55.5% | 96.1% | 91.8% | $10.56 | 37.0 |
| `GPT-6 Astra` | 50.1% | 94.3% | 92.7% | $2.18 | 12.4 |
| `Gemini 3.8 Flash` | 37.9% | 88.2% | 86.2% | $1.63 | 9.3 |
| `GPT-5.6 Sol` | 37.7% | 94.4% | 86.9% | $0.89 | 8.2 |
| `DeepSeek V4 Flash` | 28.6% | 78.1% | 66.8% | $0.14 | 19.0 |
| `GPT-5.6 Luna` | 19.3% | 74.1% | 65.4% | $0.03 | 4.0 |

Key empirical takeaways:
1. **36–49 pp gap between building software and verifying it**: `Claude Opus 5` and `GPT-6 Astra` build implementations passing **91.8%** and **92.7%** of hidden reference tests (`R`) and produce valid tests (`V` = **96.1%** and **94.3%**), yet their test suites kill only **55.5%** ($10.56/task, 37 min) and **50.1%** ($2.18/task, 12.4 min) of targeted mutants (`M`). All four other models fall below 40% (`Gemini 3.8 Flash` 37.9%, `GPT-5.6 Sol` 37.7%, `DeepSeek V4 Flash` 28.6%, `GPT-5.6 Luna` 19.3%).
2. **Even granting the reference binary does not close the gap**: Giving agents access to execute the reference binary directly still leaves large mutation headroom, pointing to weak systematic boundary enumeration rather than spec ambiguity.
3. **Self-testing discipline drives mutation strength (Table 4)**: `Claude Opus 5` executes tests in 149 apps and authors self-mutants in 33 apps, whereas `GPT-5.6 Sol` executes in only 4 apps and authors 0 self-mutants—explaining the 17.8 pp mutation gap despite nearly identical validity (`V` = 96.1% vs. 94.4%).
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: TestSuiteBench cleanly measures black-box spec-to-test adversarial coverage for compiled CLI tools; it does **not** test white-box code coverage given source code, stateful networked services, or pre-merge security vulnerability review (see [SecPRBench](secprbench.md)).
- **Confounders**: (1) **Vendor-harness coupling**—cost and wall-clock effort vary >300× across default harnesses (`Opus 5` $10.56 / 37 min vs. `GPT-5.6 Sol` $0.89 / 8.2 min); (2) covers only 6 models, omitting open-weight leaders (`Kimi K3`, `Qwen 3.8 Max`, `GLM 5.3`); (3) restricted to stdin/stdout CLI binaries; (4) underlying open-source CLIs may have pretraining exposure, though targeted single-requirement mutants resist verbatim recall.
- **Unmeasured gaps and next controls**: Next studies should run budget- and scaffold-matched comparisons including open-weight models and `Claude Opus 5.5` / `GPT-6.2`, expand beyond CLI binaries to stateful APIs, and close the loop with greenfield synthesis benchmarks like [E2E-SWE](e2e-swe.md).
<!-- EVIDENCE:limitations:END -->
