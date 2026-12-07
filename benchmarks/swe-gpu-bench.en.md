# SWE-GPU-Bench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2611.41278v1)<br>
> **Codex CLI + GPT-6 Astra — Agent Test Pass@1: 58.3%** (100.0% Patch, 100.0% Compile (GPT-6.1 Sol 58.0%, GPT-5.6 Sol 56.7%)); **OpenCode + DeepSeek-V4.1-Flash — Agent Test Pass@1: 55.3%** (Top open-weight model (100.0% Compile, +31.0 pp jump over 24.3% Oracle))<br>
> <sub>Table 2, Patch / Compile / Test (%) resolution rates of 13 Agent configurations across 30 real GPU repositories (single A100/H100 pre-configured containers, pass@1). <em>GPT and open-weight models use different harnesses (Codex CLI vs. OpenCode), earlier deprecated endpoints report on retained subsets, and Claude/Gemini are omitted from the Agent track.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-gpu-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-gpu-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | A repository-level GPU software engineering benchmark of 417 merged PR tasks (378 general + 39 Perf-Replay speedup) across 30 real GPU repositories (CUTLASS, CCCL, FlashInfer, Triton, TensorFlow) compiled and verified on NVIDIA A100/H100 GPUs. |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Debugging and defect repair` · `Multi-language engineering` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.41278v1) · [💻 Code](https://github.com/chenfengshijie/SWE-GPU-Bench) · [📦 Data](https://huggingface.co/datasets/Froze/SWE-GPU-Bench) · [📊 Results JSON](../data/results/swe-gpu-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/f0d44ea21c5e71bf0393a653f9f800a15263da55) |
| **Related Benchmarks** | [Multi-SWE-bench](multi-swe-bench.en.md) · [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [GameSWE](gameswe.en.md) · [SWE-bench-Live](swe-bench-live.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-gpu-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-gpu-bench-light.svg" />
  <img alt="SWE-GPU-Bench primary-track score comparison chart (Test (%))" src="../assets/charts/swe-gpu-bench-light.svg" width="100%" />
</picture>

<sub>Test (%) · 23 recorded entries · 16 backbone models · Best recorded: 58.3% (Codex CLI / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-gpu-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2611.41278v1 abstract, 417 real GPU repository tasks across 30 OSS repos comprising 378 general-set and 39 Perf-Replay tasks, 5-stage synthesis and clean-container validation pipeline, Table 2 main results across 18 models in Agent and Oracle settings, Table 3 Perf-Replay speedup evaluation, Table 9 runtime/token costs, Table 10 breakdowns by task type/files/languages, and Section 6 & Appendix B.1 limitations) and verified the official GitHub repo and HuggingFace dataset online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2611.41278v1`): [arXiv HTML](https://arxiv.org/html/2611.41278v1) / [arXiv Abstract](https://arxiv.org/abs/2611.41278v1)
  - Official code & container pipeline (`Official code`): [GitHub chenfengshijie/SWE-GPU-Bench](https://github.com/chenfengshijie/SWE-GPU-Bench)
  - Official dataset (`Official dataset`): [HuggingFace Froze/SWE-GPU-Bench](https://huggingface.co/datasets/Froze/SWE-GPU-Bench)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
SWE-GPU-Bench (released 2026-11-30) brings real-world GPU infrastructure engineering into repository-level SWE evaluation. Relative to isolated kernel/operator GPU benchmarks (KernelBench, TritonBench, FlashInfer-Bench) and CPU-bound repo benchmarks ([SWE-bench](swe-bench.en.md), [SWE-bench-Live](swe-bench-live.en.md), GSO) that bypass GPU toolchains and hardware execution, real GPU maintenance spans CUDA kernels, C++ host launch logic, Python bindings, CMake/Bazel builds, and hardware-specific tests simultaneously. SWE-GPU-Bench introduces three key shifts:
1. **417 merged PR tasks across 30 real GPU repositories**: Covers CUTLASS, CCCL, FlashInfer, Triton, TVM, and TensorFlow across **378 general-set tasks** and **39 Perf-Replay speedup tasks** (399 unique PRs, 18 shared). Over 25% of tasks modify >4 files (mean 3.7 files, 178.6 lines) and over half span $\ge 2$ languages.
2. **Real GPU compilation and 3-stage gating (`Patch` $	o$ `Compile` $	o$ `Test`)**: Executes native builds and PR tests on NVIDIA A100/H100 GPUs, adding correctness-gated runtime speedup verification on `Perf-Replay`.
3. **Matched Oracle vs. Agent comparison**: Contrasts single-pass editing with gold target files provided (`Oracle`) against interactive repository exploration and compilation feedback (`Agent`).
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Five-stage curation and clean replay**: Deterministic filters (requiring both test edits and CUDA/C++/GPU-build edits) $	o$ LLM triage (`gpt-5.2`) $	o$ agentic setup/test command synthesis $	o$ clean agent-free container fail-to-pass replay $	o$ manual audit. Subsequent git history is stripped and candidate test edits are reverted before hidden grading.
- **Dual-setting execution and compute profile**: In the `Oracle` setting, models receive the problem statement, README, and exact gold-modified non-test files for single-pass edits. In the `Agent` setting, models run single-pass (`pass@1`) inside pre-configured GPU containers (`Codex CLI` for GPT models; `OpenCode` for open-weight models). Agent runs average 20.81 min/task (~4.3 min grading) and 3.02M tokens—**~64×** the Oracle token footprint (46.9K).
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2611.41278v1](https://arxiv.org/html/2611.41278v1), Table 2 (main Agent and Oracle results across 18 models), Table 3 (39-task Perf-Replay speedup study), Table 9 (runtime/token footprint), and Table 10 (task-type/files/language slices).
- Experimental conditions: Table 2 (arXiv:2611.41278v1, Agent setting pass@1 on single NVIDIA A100/H100 pre-configured containers across 30 real GPU repos; GPT models in Codex CLI and open-weight models in OpenCode; per Appendix B.1 recent frontier models run on the full revised general set while deprecated earlier endpoints report over retained valid subsets): Patch (%), Compile (%), and Test resolution rate (%) across 13 agent configurations.

| Agent + Model | Patch (%) | Compile (%) | Test (%) |
| --- | ---: | ---: | ---: |
| `Codex CLI + GPT-6 Astra` | 100.0% | 100.0% | 58.3% |
| `Codex CLI + GPT-6.1 Sol` | 100.0% | 100.0% | 58.0% |
| `Codex CLI + GPT-5.6 Sol` | 98.0% | 98.0% | 56.7% |
| `OpenCode + DeepSeek-V4.1-Flash` | 100.0% | 100.0% | 55.3% |
| `Codex CLI + GPT-5.5` | 100.0% | 95.2% | 48.9% |
| `OpenCode + DeepSeek-V4-Pro` | 94.0% | 94.0% | 43.3% |
| `Codex CLI + GPT-5-Codex` | 85.0% | 47.0% | 33.0% |
| `Codex CLI + GPT-5.1-Codex` | 74.7% | 57.8% | 33.0% |
| `Codex CLI + GPT-5 mini` | 87.8% | 56.7% | 30.0% |
| `OpenCode + DeepSeek-V3.1` | 85.1% | 58.5% | 29.0% |
| `OpenCode + Kimi K2.5` | 85.0% | 53.0% | 27.0% |
| `OpenCode + DeepSeek-V3.2` | 86.7% | 56.1% | 26.5% |
| `OpenCode + DeepSeek-V4-Flash` | 88.2% | 88.2% | 26.3% |

Key empirical takeaways:
1. **GPU compilation is now ~100% solved by late-2026 models, leaving functional verification at a 58.3% ceiling**: While earlier models stalled on CUDA/C++/CMake compilation (47.0%–58.5% Compile), `GPT-6 Astra`, `GPT-6.1 Sol`, and `DeepSeek-V4.1-Flash` all hit **100.0% Patch and 100.0% Compile**—yet peak Test resolution reaches **58.3% (`GPT-6 Astra`)**, **58.0% (`GPT-6.1 Sol`)**, **56.7% (`GPT-5.6 Sol`)**, and **55.3% (`DeepSeek-V4.1-Flash`, within 3 pp of #1)**.
2. **Interactive build/test feedback more than doubles open-weight resolution**: Even though the Oracle receives the exact gold target files, iterative Agent execution beats Oracle for every model—lifting `DeepSeek-V4.1-Flash` from **24.3% to 55.3%** (+31.0 pp), `DeepSeek-V4-Pro` from **21.4% to 43.3%**, and `GPT-6 Astra` from **49.2% to 58.3%**.
3. **Correctness-gated GPU speedup on Perf-Replay remains nearly unsolved**: Across 39 performance PRs (Table 3, gold mean gain 6.4%), tested models pass correctness on only **1–3/39 tasks** (`GPT-5.1-Codex` 3/39 at +3.3%, `Kimi K2.5` 2/39 at +3.3%), often introducing hidden device-to-host syncs or unaligned atomics even when tests pass.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: Because setup commands $S$ run before the agent begins, SWE-GPU-Bench measures GPU code maintenance inside pre-configured containers and does **not** test autonomous CUDA toolchain provisioning; likewise, heterogeneous metrics on the small 39-task Perf-Replay split do not establish a unified speedup ranking.
- **Confounders**: (1) **Denominator mismatch across model generations** (disclosed in Appendix B.1)—`GPT-5.6-Sol` and newer frontier models ran on the full revised general set, whereas deprecated earlier endpoints report over retained valid subsets from prior runs; (2) **Harness asymmetry and missing peers**—GPT models use `Codex CLI` while non-GPT models use `OpenCode`, and Anthropic (`Claude Opus 5 / 5.5`) and `Gemini 3/4` are absent from the Agent track; (3) validated strictly on NVIDIA A100/H100 (no Blackwell/ROCm); (4) historical merged PRs carry pretraining exposure risk and single-run `pass@1` lacks variance bounds.
- **Unmeasured gaps and next controls**: Next updates should run `Claude Opus 5.5`, `GPT-6.2`, `Gemini 4`, and `GLM-5.3` under a uniform harness on the exact frozen denominator, add post-cutoff GPU PRs and broader Perf-Replay coverage, and test autonomous GPU environment provisioning.
<!-- EVIDENCE:limitations:END -->
