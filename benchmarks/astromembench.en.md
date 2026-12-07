# AstroMemBench: memory systems for embodied spacecraft agents

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-12` · [Original source](https://arxiv.org/html/2611.16590v1)<br>
> **Pi+Mem0 / GLM-5.3-Flash — New-session Mean score (262K): 65.28** (best after session restart); **Pi+RAG / GLM-5.3-Flash — Same-session Mean score (128K): 82.74** (best within same session)<br>
> <sub>Table 9, GLM-5.3-Flash (temperature 0, low reasoning), 2,240 instances with ~70K-token background histories across six configurations in new-session (262K) and same-session (128K) modes. <em>Single fixed reasoning model and isolated per-instance histories; SpaceMind* uses a native 1,024-token generation cap and 3-round budget, so it is a full-architecture reference rather than a controlled memory-module swap.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](astromembench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/astromembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-11-12` |
| **Core Focus** | Evaluates agent memory systems in deterministic embodied spacecraft tasks across 16 operational subchallenges, separating same-session execution from cross-session restart continuity. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Multimodal memory` · `Memory-driven action` · `Conversation and long histories` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.16590v1) · [💻 Code](https://github.com/flyingView/AstroMemBench-v1) · [📊 Results JSON](../data/results/astromembench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/fb02283a36bf8f3ab8f17b39843146e7e6cdf1b7) |
| **Related Benchmarks** | [R²-MobileMemory](r2-mobilememory.en.md) · [RoboLiveMem](robolivemem.en.md) · [MEMLENS](memlens.en.md) · [LongMemEval-V2](longmemeval-v2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/astromembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/astromembench-light.svg" />
  <img alt="AstroMemBench primary-track score comparison chart (New-session Mean score (0–100))" src="../assets/charts/astromembench-light.svg" width="100%" />
</picture>

<sub>New-session Mean score (0–100) · 12 recorded entries · 1 backbone model · Best recorded: 65.28 (Pi+Mem0 / GLM-5.3-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/astromembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, SCC construction framework, experimental setup, main and ablation tables, and Appendices A–E; verified the official GitHub repository responds online. No experiment reproduction or independent figure-pixel inspection.

[arXiv:2611.16590v1](https://arxiv.org/html/2611.16590v1) · [Official code](https://github.com/flyingView/AstroMemBench-v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

AstroMemBench turns operational history use in embodied spacecraft autonomy into executable tasks with deterministic state, safety, and resource consequences, shifting the measurement object from offline conversational recall to history-grounded action selection.

- **SCC construction & task scale:** Using a three-dimensional Scenario–Challenge–Capability (SCC) method, the authors refine six ESA Technology 2040 autonomy challenges into 16 memory subchallenges—communication delays (C1–C3), action windows (T1–T2), unknown environments (E1–E3), physical interactions (I1–I2), resource constraints (R1–R3), and safety/reliability (S1–S3)—crossed with nine spacecraft tasks across planetary surface operations (P1–P3), on-orbit servicing (O1–O3), and deep-space exploration (D1–D3). Excluding four inapplicable cells yields 140 templates mapped to 10 foundational capabilities (285 associations) and instantiated into 2,240 tasks (16 per template: 6 easy, 6 medium, 4 hard).
- **Paired counterfactual & resource-sensitive instances:** Each instance sequentially ingests 30 read-only historical turns (~70K tokens with routine operational background, decisive evidence, and distractors) before acting via deterministic tools scored on 0–100. For example, paired supply-line instances `FM-I1-O3-001` and `002` share identical current requests and 12-option menus, differing only at turn 7 (a completed H1-to-P02 connection vs. an unexecuted plan), flipping the valid action between disconnecting P02 and direct stowing; in `FM-R3-O2-001`, reusing a valid historical computation earns 100 points whereas recomputing consumes 30 simulated energy units and caps the score at 90.
- **Compared to prior benchmarks:** Relative to conversational/offline memory suites (LoCoMo, LongMemEval, MemoryAgentBench, Mem-Gallery) and general tool or terrestrial embodied benchmarks (Mem2ActBench, PM-Bench, MemoryArena, RoboMME), AstroMemBench jointly measures instruction supersession, cumulative physical state, energy reservation, and post-fault resumption while explicitly separating same-session compaction from post-restart persistent memory.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All six configurations hold the main reasoning model constant at `GLM-5.3-Flash` (temperature 0, low reasoning effort) and pair external memory modules with 2048-dimensional `Qwen3-VL-Embedding-2B`, resetting workspaces and storage between instances for strict isolation.

- **Evaluated stacks & pinned parameters:** Built on the lightweight `Pi Agent` (v0.99.2), four memory augmentations share Pi's execution loop and 16,384-token generation limit: direct chunk retrieval `Pi+RAG` (1,000-char chunks, top-5), extraction-based `Pi+Mem0` (JS OSS 3.3.1, top-20), evidence-chain `Pi+CoM` (top-20 with 3 anchors), and compression-based `Pi+LightMem` (LLMLingua-2 ratio 0.6, top-60). `SpaceMind*` is included as a native full-architecture reference for on-orbit servicing, retaining its native 1,024-token generation cap, 3-round ReAct limit, and 8-step observation truncation.
- **Session modes, ablations & statistical controls:** Main experiments evaluate long background histories (~70K tokens) under same-session execution (128K window, triggering Pi native compaction above 65,536 tokens) and new-session restarts (262K window, clearing live context while keeping persistent memory), totaling 2,240 instances per row (26,880 scores). Nine clean/background and window ablations add 20,160 evaluations and 14 prespecified paired contrasts. Deterministic environment rules grade every run (no LLM judge), with 95% CIs computed via 10,000 synchronous template-stratified bootstraps over 2,089 construction groups; a history-free random policy achieves full marks on >=8/16 instances per template with mean probability only 0.0229%.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 9: GLM-5.3-Flash (temperature 0, low reasoning) with Qwen3-VL-Embedding-2B across 2,240 instances with ~70K-token background histories; same-session (128K window) vs. new-session after restart (262K window) mean score (0–100), full-score rate (%), and end-to-end tokens (M).

| Configuration | Same-session Mean (0–100) | Same-session Full (%) | New-session Mean (0–100) | New-session Full (%) | New-session Tokens (M) |
|---|---|---|---|---|---|
| Pi | 78.20 | 69.82 | 21.03 | 11.74 | 2744.22 |
| Pi+RAG | 82.74 | 75.71 | 53.03 | 43.48 | 3359.77 |
| Pi+Mem0 | 81.70 | 74.60 | 65.28 | 55.45 | 4119.77 |
| Pi+CoM | 82.07 | 74.64 | 52.32 | 42.99 | 3926.32 |
| Pi+LightMem | 79.59 | 71.38 | 30.00 | 20.58 | 3156.11 |
| SpaceMind* | 44.10 | 32.77 | 20.49 | 10.71 | 1842.54 |

Source: [Table 9; Tables 7–8 and Appendix E Tables E.2–E.4](https://arxiv.org/html/2611.16590v1).

- **What the comparison supports:** In same-session 128K runs, `Pi+RAG` (82.74) edges out `Pi+CoM` (82.07), `Pi+Mem0` (81.70), and `Pi+LightMem` (79.59)—specialized memory systems show no clear gain over direct RAG while raising end-to-end token usage by 13.1%–46.3%. After a session restart (262K new-session), native `Pi` collapses to 21.03 while `Pi+Mem0` reaches 65.28, beating `Pi+RAG` (53.03) by +12.25 points (95% CI `[+10.09, +14.37]`) and ranking first across all nine tasks; matched clean-history ablations at fixed 262K (Table 8) similarly cut Pi's 62.02-point restart drop to 11.85 for Mem0 vs. 29.20 for RAG.
- **Subchallenge split & alternative explanations:** Across the 16 subchallenges (Table E.2), post-restart gains concentrate in fact/anchor tasks such as instruction retention C1 (Mem0 85.58), experience matching E1 (88.67), and result reuse R3 (75.17), while ongoing multi-operation state tracking I2 (at most 49.94 with CoM) and energy reservation R2 (at most 40.63 with RAG) lag badly. `SpaceMind*`'s low score (44.10 / 20.49) cannot be attributed solely to memory quality: its native 1,024-token generation limit and 3-round ReAct budget severely constrain long-history reasoning.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores measure memory-system adaptation on isolated 30-turn deterministic spacecraft episodes under one frozen backbone, and do not establish model-agnostic rankings or real-world orbital autonomy readiness.

- **Limitations & confounders:** First, every main and ablation run uses a single reasoning model (`GLM-5.3-Flash`), coupling memory extraction and action selection to one model's biases. Second, the main table pairs a 128K compacting window in same-session mode with a 262K window in new-session mode, so cross-mode conclusions must be cross-checked against the fixed-262K clean ablations (Table 8). Third, routine background uses 513 synthetic operational records and only 32 of 2,240 instances (E3-P1/P2) contain real NASA images. Fourth, resetting memory between instances leaves cross-mission interference and lifelong accumulation drift untested.
- **Remaining gap & next control:** Future evaluations should test multiple reasoning backbones under matched context windows and token/latency budgets, replace isolated per-instance stores with continuous multi-mission trajectories, expand real multimodal telemetry/image density, and add explicit step-level state-tracking controls for I2 (multi-operation state) and R2 (energy reservation).
<!-- EVIDENCE:limitations:END -->
