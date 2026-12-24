# AscendInfraBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-02` · [Original source](https://arxiv.org/html/2612.03065v1)<br>
> **Codex + GPT-6 Astra (max) — Task GM Speedup / Valid (24 tasks): 1.63× (24/24)** (Only 24/24 valid agent (3.74× RL Training, 2.38× Open Build, 1.24× Common-9 GM)); **Codex + GPT-5.6 Sol (max) — Task GM Speedup / Valid (24 tasks): 1.39× (23/24)** (Leads Pre-Training stage (1.45×; Claude Fable 5.1 hits 1.37× at 22/24 valid))<br>
> <sub>Table 2 & official results archive, Valid delivery counts (/24) and Task Geometric-Mean Speedup (×) of 9 coding agents across 24 Ascend 910B NPU tasks (2h budget, 3-gate independent verification). <em>Task GM averages over each agent's own valid subset (must be read alongside Valid/24 and Common-9 GM); hardware is pinned to 1–4 Ascend 910B NPUs and evaluator code is pending open-source review.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ascendinfrabench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ascendinfrabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-02` |
| **Core Focus** | Evaluates coding agents on full-lifecycle LLM infrastructure engineering across 24 Ascend 910B NPU tasks spanning Pre-Training (6), RL Training (5), and Serving (13) across 4 scopes (Implementation Optimization, Joint Optimization, Model Adaptation, Open Build), verified via numerical/state checks, 4× paired hardware timing, and anonymized source review. |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Terminal and DevOps` · `Debugging and defect repair` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.03065v1) · [🌐 Project](https://ascendinfrabench.github.io/) · [📊 Results JSON](../data/results/ascendinfrabench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/5c9b9ffe42dda630f0ae2b11b810d8efe3ae5fbf) |
| **Related Benchmarks** | [Search-Engine Bench](search-engine-bench.en.md) · [RepoClean](repoclean.en.md) · [SWE-Lancer](swe-lancer.en.md) · [GoodCodeBench](goodcodebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ascendinfrabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ascendinfrabench-light.svg" />
  <img alt="AscendInfraBench primary-track score comparison chart (Task GM Speedup (×))" src="../assets/charts/ascendinfrabench-light.svg" width="100%" />
</picture>

<sub>Task GM Speedup (×) · 18 recorded entries · 9 backbone models · Best recorded: 1.63 × (Codex / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ascendinfrabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary arXiv HTML full text (arXiv:2612.03065v1 Sections 1–5, Limitations, Reproducibility Statement, and Appendix A task catalog, covering peer matrix Table 1, 9-agent / 216-run Table 2, random config search Table 3, PPO profiling Table 4, and 54-attempt repeatability study) and verified exact Table 2 numbers and trajectory archives on ascendinfrabench.github.io. No independent reproduction.

[arXiv:2612.03065v1](https://arxiv.org/html/2612.03065v1) · [Official site & 216-run archive](https://ascendinfrabench.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

AscendInfraBench measures **full-lifecycle LLM infrastructure engineering by coding agents on real Ascend 910B NPUs**, evaluating whether agents can optimize production frameworks, integrate unsupported model architectures, and build complete training or serving infrastructure from an empty directory.

- **Measurement object & 3×4 lifecycle matrix:** Using a capability-oriented contract methodology, each task fixes the model workload, deterministic math, state-continuity rules, and speedup objective while leaving parallel layout, communication, operator/graph capture, and checkpoint design open. The 24 tasks (on 1, 2, or 4 Ascend 910B NPUs using MindSpeed-LLM, verl, SGLang, and vLLM-Ascend) span three lifecycle stages—**Pre-Training (6)**, **RL Training (5)**, and **Serving (13)**—and four engineering scopes: **Implementation Optimization (13)**, **Joint Optimization (5)**, **Model Adaptation (3, integrating hybrid attention–convolution LFM2.5-1.2B across all three stages)**, and **Open Build (3, from-scratch full systems)**.
- **Compared to prior benchmarks:** Unlike isolated GPU kernel suites ([SWE-GPU-Bench](swe-gpu-bench.en.md), [KernelQuest](kernelquest.en.md)) or inference-only benchmarks such as ISO-Bench, InferenceBench, and VibeServe (Table 1), AscendInfraBench covers all 3 stages × 4 scopes end-to-end, uniquely surfacing cross-stage state and weight-transfer integration failures in RL Training.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

AscendInfraBench evaluates submissions in a clean rebuilt environment through three independent gates—Correctness, Measurement, and Source Review—separating genuine systems speedups from silent numerical drift or reward hacking.

- **3-gate verification protocol:** Nine coding agents (paired with their native CLI harnesses at max/high reasoning effort, 2-hour budget per task = 216 runs, plus 45 additional runs for a 54-attempt repeatability study on 9 tasks with `GPT-6 Astra` and `GPT-6.1 Sol`) are rebuilt against SHA-pinned vendor images (`quay.io/ascend`) and must pass: **(1) Correctness**—loss and pre-clipping gradient-norm matching, packed-document boundary checks, and fresh-process checkpoint resume for Pre-Training; trajectory-level reward/advantage/loss replay, logprob verification, and policy-refresh checks for RL Training; Transformers reference token/logprob and concurrency/cache-isolation checks for Serving; **(2) Measurement**—4 alternating baseline/candidate pairs on identical physical NPUs; and **(3) Anonymized Source Review**—blind inspection of actual compute/optimizer/checkpoint paths with manual author audits of all rejections and ~50% of acceptances.
- **Configuration-search control:** On all 5 Joint Optimization tasks, a 2-hour random configuration search baseline (Table 3) separates parameter tuning from true code-level architectural redesign.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (arXiv:2612.03065v1 & ascendinfrabench.github.io, 24 Ascend 910B NPU full-lifecycle tasks: 6 Pre-Training, 5 RL Training, 13 Serving; 2-hour budget verified via Correctness, 4× paired hardware timing, and anonymized source review): Valid counts (/24), Task GM speedup (×), per-stage speedups, and Stage Overall GM across 9 coding agents.

| Configuration / Model | Valid (/24) | Task GM (×) | Pre-Training (×) | RL Training (×) | Serving (×) | Stage Overall (×) |
|---|---|---|---|---|---|---|
| Codex + GPT-6 Astra (max) | 24/24 | 1.63× | 1.36× | 3.74× | 1.28× | 1.87× |
| Codex + GPT-5.6 Sol (max) | 23/24 | 1.39× | 1.45× | 2.36× | 1.15× | 1.58× |
| Claude Code + Claude Fable 5.1 (max) | 22/24 | 1.37× | 1.38× | 2.28× | 1.16× | 1.54× |
| Claude Code + GLM-5.3 (max) | 19/24 | 1.34× | 1.14× | 2.74× | 1.18× | 1.54× |
| Kimi Code + Kimi K3 (max) | 20/24 | 1.31× | 1.30× | 2.33× | 1.13× | 1.51× |
| Claude Code + Claude Opus 5 (max) | 21/24 | 1.22× | 1.37× | 1.23× | 1.15× | 1.25× |
| DeepSeek + DeepSeek-V4-Pro (max) | 20/24 | 1.21× | 1.19× | 1.24× | 1.21× | 1.22× |
| Antigravity + Gemini 3.7 Flash (high) | 14/24 | 1.13× | 1.05× | 1.47× | 1.13× | 1.21× |
| Claude Code + MiniMax M3 (max) | 15/24 | 1.12× | 1.02× | 1.21× | 1.15× | 1.12× |

Across 216 runs, agents deliver 178 valid systems—48/54 in Pre-Training and 103/117 in Serving, dropping to **27/45 in RL Training**. `Codex + GPT-6 Astra` is the sole agent valid on all **24/24** tasks, achieving **1.63× Task GM** (**3.74×** in RL Training, **2.38×** in Open Build, and leading Common-9 GM at 1.24×), followed by `Codex + GPT-5.6 Sol` (23/24, 1.39×, Pre-Training leader at 1.45×) and `Claude Code + Claude Fable 5.1` (22/24, 1.37×). Among open-weight models, `GLM-5.3` (19/24, 1.34×, 2.74× RL) and `Kimi K3` (20/24, 1.31×, 3/3 Open Build at 1.84×) stand out. Disaggregating by scope exposes sharp gaps hidden by optimization pass rates: `GPT-5.6 Sol`, `Claude Opus 5`, and `DeepSeek-V4-Pro` tie at 17/18 on Optimization yet diverge to 3/3, 2/3, and 1/3 on Open Build. Most strikingly, **5 of 8 agents that pass LFM2.5-1.2B adaptation in both Pre-Training (T05) and Serving (S12) fail RL Training (R04)** due to short-convolution state leaking across packed document boundaries or broken actor-to-rollout weight mapping. Against 2-hour random configuration search (Table 3: 0.75× on R02 GRPO, 1.03× on R03 PPO), code-level agent redesigns reach **5.99×** and **16.43×** real hardware speedups.

[arXiv:2612.03065v1](https://arxiv.org/html/2612.03065v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

AscendInfraBench delivers rigorous 3-gate real-hardware evaluation across full-lifecycle LLM infrastructure, yet valid-subset aggregation, hardware binding, and pending harness open-sourcing define key caveats.

- **Limitations & confounders:** Primary `Task GM` averages only over each agent's valid subset (e.g., `GLM-5.3` achieves 1.34× across 19/24 valid tasks while scoring 0/3 on Open Build), so speedup must always be read alongside `Valid/24` and Common-9 GM. Main-table entries reflect single 2-hour runs per task (repeatability covers 9 tasks × 2 Codex models = 54 runs), environments are pinned to 1–4 Ascend 910B NPUs and four fixed vendor images, and while all 216 de-identified trajectories and artifacts are live on `ascendinfrabench.github.io`, the benchmark evaluation code itself is still undergoing internal open-source review.
- **Remaining gap & next control:** Multi-device scope caps at 4 NPUs, omitting >100-device production clusters, sustained multi-week maintenance, and cross-accelerator portability (CUDA/ROCm). Next controls should complete public harness release, report failure-penalized full-24 speedups alongside valid-subset GM, and scale to multi-node cluster workloads.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.03065v1](https://arxiv.org/html/2612.03065v1) · [Project](https://ascendinfrabench.github.io/)
