# SWE-kernel-bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-14` · [Original source](https://arxiv.org/html/2612.21630v1)<br>
> **Claude Code · Claude Opus 5 (gpu-tools) — H100 Gold-Parity %Pass (160 tasks): 58%** (Best on H100 (92% correct, 1.13× gold-relative, $0.67/task; 38% oneshot)); **Codex · GPT-5.6 Sol (gpu-tools) — H100 Gold-Parity %Pass (160 tasks): 44%** (Second on H100 (90% correct, 0.88×); reverses to #1 on A100 106 tasks (63% vs 48%))<br>
> <sub>Table 8, H100 gold-parity %Pass (correct and >=1.0× gold speedup) across all 160 PR-mined GPU kernel tasks under the 8-call gpu-tools budget across 8 agentic systems. <em>Main leaderboard mixes harnesses (Claude Code / Codex / mini-SWE-agent, shifting %Pass by up to 15.6 pp), and tasks are LLM-extracted standalone wrappers.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-kernel-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-kernel-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-14` |
| **Core Focus** | IBM Research live GPU kernel optimization benchmark mined automatically from 55,210 merged PRs across 10 production libraries (160 initial CUDA/Triton/CuTe tasks; 1.77× median gold speedup); on H100 with GPU/NCU tools, leading Claude Opus 5 reaches 92% correctness yet matches shipped gold performance on only 58% of tasks, and A100 vs H100 flips the #1/#2 ranking. |
| **Evaluation Facets** | `Code generation and algorithms` · `Repo-scale engineering and features` · `Debugging and defect repair` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.21630v1) · [💻 Code](https://github.com/IBM/swe-kernel-bench) · [📊 Results JSON](../data/results/swe-kernel-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/78c52be6162538da5e9c6f2c7deb2e9fc8020af4) |
| **Related Benchmarks** | [Search-Engine Bench](search-engine-bench.en.md) · [SpaghettiCodeBench](spaghetticodebench.en.md) · [Spec2Repo](spec2repo.en.md) · [TwinEnv-Bench](twinenv-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-kernel-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-kernel-bench-light.svg" />
  <img alt="SWE-kernel-bench primary-track score comparison chart (Gold-Parity %Pass (%))" src="../assets/charts/swe-kernel-bench-light.svg" width="100%" />
</picture>

<sub>Gold-Parity %Pass (%) · 16 recorded entries · 8 backbone models · Best recorded: 58% (Claude Code (gpu-tools) / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-kernel-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary paper HTML full text (arXiv:2612.21630v1 Sections 1–7 and Appendices A–D, covering the 10-repo 160-task corpus Table 1, 30-task external expert fidelity audit Table 3, 55,210-PR mining funnel Table 4, gold speedup distribution Table 6, overlap checks vs KernelBench/TritonBench Table 7, H100 main leaderboard Table 8, threshold sensitivity Table 9, harness ablation Table 12, and A100/H100 reversal Table 14), and verified the official GitHub repository online. No independent reproduction.

[arXiv:2612.21630v1](https://arxiv.org/html/2612.21630v1) · [Official benchmark & driver](https://github.com/IBM/swe-kernel-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

SWE-kernel-bench (IBM Research) measures **production-grade GPU kernel optimization by coding agents**, testing whether an agent given only an unoptimized reference implementation (`source.py`) can synthesize a numerically correct CUDA, Triton, or CuTe kernel that matches or exceeds the runtime performance of the maintainer-reviewed, shipped `gold` implementation merged in real open-source repositories.

- **Automated PR-mining funnel & standalone task extraction:** To avoid saturating static operator suites disconnected from modern ML infrastructure, the pipeline scans **55,210 merged PRs** across 23 GPU repositories (Table 4), applies rule filters, classifies PRs across 11 kernel-change categories via `gpt-oss-120b`, vets candidates with `Claude Opus 5`, and extracts each `kernel-generate` or `kernel-optimize` PR into a standalone triple (`source`, shipped `gold`, and seeded `workload` harness) gated by live GPU correctness and speedup verification. The initial release contains **160 tasks** from **10 production libraries** (vLLM 56, SGLang 25, FlashInfer 24, TensorRT-LLM 14, TransformerEngine 13, Liger-Kernel 12, pytorch/ao 10, plus CuPy/JAX/cuML 6) spanning attention, MoE routing, KV caching, quantization, and speculative decoding (88 CUDA, 71 Triton, 1 CuTe; median gold speedup **1.77×**, geometric mean **3.19×**). Four external kernel engineers auditing 30 sampled tasks rated extraction fidelity at **4.42/5** overall (gold fidelity 4.80/5); dual independent matching agents found **98.1%** of tasks unmatched in KernelBench and **70.6%** unmatched in TritonBench.
- **Compared to prior benchmarks:** Unlike top-down closed operator benchmarks such as [KernelQuest](kernelquest.en.md), KernelBench, and TritonBench or repo-coupled GPU suites like [SWE-GPU-Bench](swe-gpu-bench.en.md) and [AscendInfraBench](ascendinfrabench.en.md), SWE-kernel-bench applies a fully automated [SWE-rebench v2](swe-rebench-v2.en.md)-style live mining funnel directly to merged GPU optimization PRs, grading candidates against shipped production gold targets under immutable versioned snapshots.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

SWE-kernel-bench evaluates complete model–agent systems through a shared standalone benchmarking driver across two hardware-feedback modes while explicitly auditing harness coupling, authorship bias, and cross-GPU ranking transfer.

- **Interaction modes & hardware tool budget:** Agents receive only `source.py` (both `gold` and full evaluation workloads are withheld) and run on NVIDIA H100 in two regimes: **oneshot** (no GPU execution) versus **gpu-tools** (a shared budget of 8 GPU calls across `compile`, `check` numerical error inspection, `time` median latency/speedup vs source, and `NCU` NVIDIA Nsight Compute profiling for throughput, occupancy, registers, and roofline stalls). The shared driver tests 10 sampled inputs per workload and times only candidates passing every workload, defining primary `%Pass` as correctness plus geometric-mean gold-relative speedup `>= 1.0×`.
- **Evaluated systems & controls:** Eight systems run once per task on all 160 tasks: `Claude Opus 5` in Claude Code, `GPT-5.6 Sol` in Codex, and six models (`Gemini 3.1 Pro`, `Qwen3.5-397B-A17B-FP8`, `DeepSeek-V4-Pro`, `Kimi-K2.5`, `gpt-oss-120b`, `MiniMax-M2.5`) in `mini-SWE-agent`. Supplementary controls test threshold sensitivity from 0.90× to 1.10× (Table 9), harness swaps (Table 12 shows `mini-SWE-agent` raises `Claude Opus 5` `gpu-tools` `%Pass` by +10.0 pp over Claude Code), 13 Claude-assisted PRs for authorship bias (Table 11), and 106 A100-compatible tasks across A100 vs H100 (Table 14).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 8 (arXiv:2612.21630v1, all 160 initial CUDA/Triton/CuTe GPU kernel tasks evaluated single-run on NVIDIA H100 comparing oneshot vs gpu-tools 8-call hardware feedback): correctness rate %Cor, gold-parity pass rate %Pass (correct and >=1.0× gold-relative speedup), geometric-mean gold-relative speedup on correct tasks, mean API cost ($), tokens, and turns across eight contemporary agentic systems.

| System | %Cor | %Pass | Gold-relative speedup | Cost ($) | Tok. | Turns |
|---|---|---|---|---|---|---|
| Claude Opus 5 (gpu-tools) | 92% | 58% | 1.13 | $0.67 | 285k | 15.4 |
| Claude Opus 5 (oneshot) | 80% | 38% | 0.90 | $0.71 | 310k | 13.7 |
| GPT-5.6 Sol (gpu-tools) | 90% | 44% | 0.88 | $0.43 | 367k | 12.5 |
| GPT-5.6 Sol (oneshot) | 81% | 34% | 0.84 | $0.19 | 54k | 4.5 |
| Gemini 3.1 Pro (gpu-tools) | 86% | 39% | 0.79 | $0.46 | 193k | 14.0 |
| Gemini 3.1 Pro (oneshot) | 78% | 26% | 0.71 | $0.53 | 230k | 11.1 |
| Kimi-K2.5 (gpu-tools) | 67% | 13% | 0.44 | $0.07 | 195k | 17.2 |
| Kimi-K2.5 (oneshot) | 39% | 8% | 0.54 | $0.05 | 90k | 7.3 |
| DeepSeek-V4-Pro (gpu-tools) | 62% | 12% | 0.52 | $0.40 | 403k | 24.2 |
| DeepSeek-V4-Pro (oneshot) | 41% | 8% | 0.50 | $0.36 | 391k | 14.7 |
| Qwen3.5 (gpu-tools) | 65% | 11% | 0.37 | $0.20 | 372k | 24.6 |
| Qwen3.5 (oneshot) | 45% | 9% | 0.42 | $0.09 | 138k | 9.1 |
| MiniMax-M2.5 (gpu-tools) | 64% | 6% | 0.33 | $0.12 | 363k | 26.1 |
| MiniMax-M2.5 (oneshot) | 36% | 2% | 0.30 | $0.06 | 157k | 11.5 |
| gpt-oss-120b (gpu-tools) | 78% | 3% | 0.26 | $0.05 | 339k | 24.8 |
| gpt-oss-120b (oneshot) | 63% | 2% | 0.19 | $0.01 | 52k | 8.3 |

The leaderboard exposes a wide chasm between functionally correct kernels and production-grade performance: in H100 `gpu-tools` mode, leading `Claude Opus 5` reaches **92%** correctness yet matches or beats maintainer gold performance on only **58%** of tasks (1.13× geomean gold-relative speedup), while `GPT-5.6 Sol` (90% correct, **44%** pass) and `Gemini 3.1 Pro` (86% correct, **39%** pass) trail further behind. All five open-weight models reach 62%–78% correctness yet stall at **3%–13%** `%Pass` (0.26×–0.52× gold-relative). Hardware feedback drives large gains (+10 to +20 pp `%Pass` on proprietary leaders). Strikingly, Table 14 reveals **cross-GPU ranking reversal** on 106 A100-compatible tasks: `Claude Opus 5` leads `GPT-5.6 Sol` **58% to 39%** on H100, whereas `GPT-5.6 Sol` reverses the lead to **63% vs 48%** when optimizing for and tested on A100.

[arXiv:2612.21630v1](https://arxiv.org/html/2612.21630v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

SWE-kernel-bench brings live PR-mined production baselines and hardware-aware evaluation to GPU kernel generation, yet LLM-extracted standalone wrappers, mismatched harnesses, and single-architecture full evaluation constrain interpretation.

- **Limitations & confounders:** Every task's standalone `source`, `gold`, and workload harness is model-extracted from upstream PRs; external kernel engineers flagged workload grounding and coverage as the weakest dimension (4.23/5, Table 3), and isolating kernels into standalone drivers drops repository-level integration, stream synchronization, and allocator overheads. The main leaderboard confounds model and harness (`Claude Code` for Opus 5, `Codex` for GPT-5.6 Sol, `mini-SWE-agent` for the remaining six—and Table 12 shows harness choice shifts `%Pass` by up to +10.0 to +15.6 pp). Evaluations are single-attempt per task on PRs merged up to July 2026, leaving early-PR pretraining exposure possible.
- **Remaining gap & next control:** Release v1 covers only `kernel-generate` and `kernel-optimize` PRs and runs its full board solely on single-GPU H100, omitting kernel fusion, quantization, distributed collectives, multi-GPU/B200/MI300X/Ascend hardware, and newer `Opus 5.5`/`GPT-6` models. Next controls should benchmark under a matched harness across multiple accelerators, expand into the remaining nine PR categories, and enforce post-cutoff temporal splits on live refreshes.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.21630v1](https://arxiv.org/html/2612.21630v1) · [GitHub](https://github.com/IBM/swe-kernel-bench)
