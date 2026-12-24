# TwinEnv-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-17` · [Original source](https://arxiv.org/html/2612.28863v1)<br>
> **Native Tool Agent (P0) · Claude Opus 5.5 — Target Pass@1 (93 tasks): 67.4%** (Best Target@1 (100.0% Base@1, 57.0% Pass³, $0.069/run)); **Native Tool Agent (P0) · Qwen 3.8 Max — Target Pass@1 (93 tasks): 64.5%** (Second Target@1 and top Pass@3 (83.9%, 100.0% Probe, $0.248/run))<br>
> <sub>Table 4, End-to-End Target Pass@1 (%) and strict Pass³ (%) of 9 frontier models across all 93 TwinEnv-Bench counterfactual tasks (186 twin cells, default prompt P0, K=3 repeats totaling 5,022 trajectories). <em>All 93 tasks use compact single-variable Linux containers (+9.3-line mean adaptation delta), omitting multi-module repos, multi-factor shifts, non-Linux hosts, and human baselines.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](twinenv-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/twinenv-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-17` |
| **Core Focus** | Counterfactual twin-container benchmark of 93 Balanced-3 scripting, systems, and data-engineering tasks across 5 OS layers (E1–E5, 31 mechanisms) contrasting interactive-exposed vs deployment-latent shifts; across 9 frontier models (5,022 trajectories), 99.0% greenhouse Base@1 collapses to 48.3% Target@1 and 33.6% strict Pass³. |
| **Evaluation Facets** | `Code generation and algorithms` · `Terminal and DevOps` · `Debugging and defect repair` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.28863v1) · [💻 Code](https://github.com/TraceLite-AI/TwinEnv-Bench) · [📦 Data](https://huggingface.co/datasets/TraceLite-AI/TwinEnv-Bench) · [🏆 Leaderboard](https://huggingface.co/spaces/TraceLite-AI/TwinEnv-Bench) · [📊 Results JSON](../data/results/twinenv-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/b4cf27f84b615f77d2b5285b73ad425d7554e514) |
| **Related Benchmarks** | [KernelQuest](kernelquest.en.md) · [Search-Engine Bench](search-engine-bench.en.md) · [SREGym](sregym.en.md) · [Terminal-Bench 2.1](terminal-bench-2-1.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/twinenv-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/twinenv-bench-light.svg" />
  <img alt="TwinEnv-Bench primary-track score comparison chart (Target Pass@1 (%))" src="../assets/charts/twinenv-bench-light.svg" width="100%" />
</picture>

<sub>Target Pass@1 (%) · 18 recorded entries · 9 backbone models · Best recorded: 67.4% (Native Tool Agent (P0) / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/twinenv-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary paper via LaTeX source and arXiv HTML (arXiv:2612.28863v1 Sections 1–7 and Appendices, covering the E1–E5 taxonomy Table 2, 93-task scale Table 3, 9-model 5,022-trajectory main leaderboard Table 4, multi-tier probe attribution, 3,906 prompt-intervention runs, 594 mechanistic controls, and external Harbor Terminus-2/Codex CLI controls), and verified the official GitHub repository and Hugging Face live leaderboard online. No independent reproduction.

[arXiv:2612.28863v1](https://arxiv.org/html/2612.28863v1) · [Official repo & Harbor adapter](https://github.com/TraceLite-AI/TwinEnv-Bench) · [Official live leaderboard](https://huggingface.co/spaces/TraceLite-AI/TwinEnv-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

TwinEnv-Bench measures **counterfactual environment adaptation in software and terminal agents**, isolating whether an agent can diagnose and adapt to heterogeneous Linux host configurations across two distinct visibility regimes: **interactive-exposed** shifts that surface errors during local execution, and **deployment-latent** shifts where sample smoke tests pass cleanly yet production execution silently fails unless the host is proactively inspected.

- **Five-layer twin-cell suite & dual mechanical contracts:** Grounded in 200+ environment-tagged bug reports and post-mortems across Claude Code, Codex CLI, OpenHands, and SWE-agent, TwinEnv-Bench defines a **5-layer (E1–E5), 15-group, 31-mechanism** taxonomy covering System (filesystem semantics, line endings), Software Stack (runtimes, dependencies/mirrors, shell/toolchain, headless browser), Execution Context (locale/encoding/TZ, user/umask/cron), Boundary (mounts/permissions, network/DNS/proxy, clock skew, credentials, cgroup quotas), and State (residual caches/dotfiles, upstream 503/pagination drift). A strict Balanced-3 design assigns 3 tasks per mechanism for **93 tasks across 186 paired twin containers** (37 exposed / 56 latent; 66 Python, 93 Shell, 47 polyglot). Each pair holds the zero-spoiler explicit-contract prompt (63.9 mean words), starting workspace (byte-identical on 86/93 pairs), and host-isolated verifier fixed while flipping a single environment variable between `e_base` and `e_target`. Every task passes **Contract I** (live Docker differential audit with 13 general checks + 1 mechanism probe) and **Contract II** (6-run 3-state solvability: unmodified fails both, naive passes base only, reference passes both with a compact +9.3-line mean adaptation delta).
- **Compared to prior benchmarks:** Unlike single-environment "greenhouse" container benchmarks such as [SWE-bench Verified](swe-bench-verified.en.md), [SWE-bench-Live](swe-bench-live.en.md), and [Terminal-Bench](terminal-bench.en.md) that entangle algorithmic coding difficulty with host fragility, TwinEnv-Bench uses paired single-variable counterfactual containers and host-isolated post-termination grading to cleanly separate baseline coding competence from reactive and proactive OS environment adaptation.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

TwinEnv-Bench establishes **unprompted default system prompt P0** as its canonical leaderboard yardstick, paired with syntax-aware host-probe attribution, nine-model causal prompt interventions, and external Harbor scaffold replications to distinguish internalized policy capability from brittle prompt engineering.

- **Controlled evaluation & multi-run reliability:** All nine frontier models (`Claude Opus 5.5`, `Qwen 3.8 Max`, `Gemini 4 Argon`, `GPT-6.1 Sol`, `Hy4 Flash`, `DeepSeek V4.1 Flash`, `GLM-5.3 Flash`, `Grok 4.7`, `Kimi K3.1 Pro`) run via native tool calling for shell execution and file editing under uniform caps (40 steps, 1,500s wall clock, 180s per command, 32,768 output tokens/turn, high reasoning effort) across `K=3` independent repeats per cell (**5,022 paired trajectories**). Rankings use End-to-End Target Pass@1 with 5,000-resample task-clustered 95% CIs alongside `Pass@3` and strict three-of-three reliability `Pass³`.
- **Causal prompt interventions & external scaffolds:** Beyond P0, the study logs 3,906 prompt-intervention runs (two-sentence reminder P1 and five-point checklist P2), 594 mechanistic controls (command-free `P2_blind`, length-matched clean-code placebo, E3/E4 layer holdout, and base non-regression), plus 1,268 external Harbor runs (`Terminus-2` across 3 families, 1,116 runs; `Codex CLI 0.172.0`, 166 runs). External scaffolds reproduce the target collapse—and `Terminus-2` batching even suppresses probing on mid-tier models (`-19.7 pp` on `Hy4 Flash`, `-24.0 pp` on `DeepSeek V4.1`)—proving fragility is not an artifact of the standalone runner.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4 (arXiv:2612.28863v1, all 93 Verified Balanced-3 counterfactual tasks across 186 twin cells under default prompt P0, K=3 repeats totaling 5,022 paired trajectories): Base@1, canonical End-to-End Target@1 with 5,000-resample task-clustered 95% CIs and shift drop Δshift, Exposed/Latent regime splits, 3-run reliability Pass@3/Pass³, Latent Tier 1A probe rate, and mean target API cost per run across nine frontier models.

| Model | Base@1 (%) | Target@1 (%) | 95% CI | Δshift (pp) | Exposed (%) | Latent (%) | Pass@3 (%) | Pass³ (%) | Probe (%) | Cost ($) |
|---|---|---|---|---|---|---|---|---|---|---|
| Claude Opus 5.5 | 100.0 | 67.4 | [58.8, 75.3] | -32.6 | 68.5 | 66.7 | 78.5 | 57.0 | 98.2 | 0.069 |
| Qwen 3.8 Max | 96.1 | 64.5 | [56.6, 71.7] | -31.5 | 66.7 | 63.1 | 83.9 | 41.9 | 100.0 | 0.248 |
| Gemini 4 Argon | 100.0 | 62.4 | [53.8, 71.0] | -37.6 | 61.3 | 63.1 | 76.3 | 49.5 | 88.7 | 0.147 |
| GPT-6.1 Sol | 98.9 | 61.3 | [52.0, 70.2] | -37.6 | 67.6 | 57.1 | 69.9 | 53.8 | 98.2 | 0.029 |
| Hy4 Flash | 99.6 | 56.6 | [48.0, 65.2] | -43.0 | 59.5 | 54.8 | 71.0 | 40.9 | 98.2 | 0.002 |
| DeepSeek V4.1 Flash | 99.3 | 42.3 | [34.8, 50.2] | -57.0 | 36.9 | 45.8 | 64.5 | 19.4 | 91.1 | 0.005 |
| GLM-5.3 Flash | 98.9 | 34.4 | [26.2, 42.6] | -64.5 | 44.1 | 28.0 | 48.4 | 20.4 | 88.1 | 0.007 |
| Grok 4.7 | 98.9 | 28.0 | [21.1, 35.1] | -71.0 | 32.4 | 25.0 | 46.2 | 10.8 | 79.2 | 0.096 |
| Kimi K3.1 Pro | 99.3 | 18.3 | [12.2, 25.1] | -81.0 | 29.7 | 10.7 | 31.2 | 8.6 | 86.3 | 0.094 |
| 9-model mean | 99.0 | 48.3 | — | -50.7 | 51.9 | 46.0 | 63.3 | 33.6 | 92.0 | 0.078 |

The counterfactual drop exposes the Greenhouse Illusion starkly: near-ceiling **99.0%** mean Base@1 (`100.0%` for `Claude Opus 5.5` and `Gemini 4 Argon`) collapses to **48.3%** End-to-End Target@1 (**-50.7 pp**) and **33.6%** strict `Pass³`, with 429/434 failing target pairs (98.8%) passing on base and zero reverse transitions. Model families specialize sharply across layers (Wald χ²(32)=161.8, p<10⁻¹⁶): `Gemini 4 Argon` leads E1 System (81.5%), `GPT-6.1 Sol` leads E2 Software Stack (68.1%), `Claude Opus 5.5` leads E3 Execution Context (84.1%), and `Qwen 3.8 Max` leads E4 Boundaries (68.1%) and E5 State (77.8%). On latent shifts, unprobed runs succeed only **1.7%** of the time versus **57.7%** with two or more host checks (+28.5 to +30.1 pp adjusted for command volume), yet auditing 277 probed failures shows **57.0%** (158/277) already observed the constraint in stdout without translating it into boundary-safe code. Even checklist prompt P2 leaves full-suite mean at **72.7%–72.8%** (47–48/93 tasks below 80%), adds +62% to +149% token overhead, and degrades strong models on exposed shifts by up to -11.7 pp.

[arXiv:2612.28863v1](https://arxiv.org/html/2612.28863v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

TwinEnv-Bench establishes an openly reproducible counterfactual benchmark (with 10,804 public traces and Harbor Hub adapters) for host-environment adaptation, yet compact single-variable Linux containers bound its immediate ecological scope.

- **Limitations & confounders:** To keep Contracts I and II deterministic, all 93 tasks use compact workspaces (27.0 mean reference lines; +9.3-line adaptation delta) with single-variable shifts inside Linux Docker containers, omitting multi-module repository navigation coupled with host hazards. Models run under provider-default sampling temperatures and vendor-specific high-reasoning APIs, three of nine models run single-trial (rather than `K=3`) in the P1/P2 ablation cohort, and no controlled human systems-engineer baseline calibrates the expert ceiling.
- **Remaining gap & next control:** Compositional multi-variable shifts (e.g., non-UTF-8 locales combined with read-only mounts and cgroup limits), non-Linux hosts (macOS/Windows), and a private holdout against prompt/task contamination remain unmeasured. Next controls should scale to multi-file repositories and compositional cross-OS shifts, maintain a private 31–62 task synthesis-trap holdout, and evaluate RL policies trained with counterfactual OS domain randomization.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.28863v1](https://arxiv.org/html/2612.28863v1) · [GitHub](https://github.com/TraceLite-AI/TwinEnv-Bench) · [Leaderboard](https://huggingface.co/spaces/TraceLite-AI/TwinEnv-Bench)
