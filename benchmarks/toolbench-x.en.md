# ToolBench-X: Beyond Function Calling under Tool-Environment Unreliability

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-06-24` · [Original source](https://arxiv.org/html/2606.25819v1)<br>
> **Doubao-Seed-2.0-Lite — Overall Accuracy (0–1): 0.513** (highest on all 1,106 tasks); **GPT-5.4 — Overall Accuracy (0–1): 0.453** (second-highest on all 1,106 tasks)<br>
> <sub>Table 2 overall accuracy (0–1 scale) across 12 LLMs on all 1,106 recoverable multi-hazard tasks (4,956 deterministic Python tools, 5 hazard classes). <em>All 12 models score below 0.60 (Invocation Errors top out at 0.353); short diagnostic hints recover 60–80% of the Oracle gap whereas +10 retry rounds add only 3.5–11.5 pp.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](toolbench-x.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/toolbench-x.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-06-24` |
| **Core Focus** | Evaluates multi-step tool-using agents across 1,106 executable tasks and 4,956 deterministic Python tools spanning sequential, parallel, and mixed workflows under five recoverable tool-environment reliability hazards with exact backend-state and canonical-answer grading. |
| **Evaluation Facets** | `Function and API calling` · `Multi-step API composition` · `Tool safety and injection defense` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.25819v1) · [💻 Code](https://github.com/Foreverskyou/ToolBench-X) · [📊 Results JSON](../data/results/toolbench-x.json) · [📚 Citations: 18](https://www.semanticscholar.org/paper/b148ad26d43b02426c7a12bbb6fcfeb270ef03c5) |
| **Related Benchmarks** | [DynamicMCPBench](dynamicmcpbench.en.md) · [GraphToolBench](graphtoolbench.en.md) · [AppWorld](appworld.en.md) · [EnterpriseSim](enterprisesim.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/toolbench-x-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/toolbench-x-light.svg" />
  <img alt="ToolBench-X primary-track score comparison chart (Overall Accuracy (0–1))" src="../assets/charts/toolbench-x-light.svg" width="100%" />
</picture>

<sub>Overall Accuracy (0–1) · 24 recorded entries · 10 backbone models · Best recorded: 0.513 (Zero-shot Tool Loop / Doubao-Seed-2.0-Lite) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/toolbench-x.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper MDP formulation, five-hazard injection and human validation pipeline, Tables 1–7 (full 12-model results, tool-count stratification, and 8,130 failed-trajectory behavior counts), and the 200-task Hint/TTS/Oracle diagnosis study; verified the official GitHub repository responds online. No local re-execution.

[arXiv:2606.25819v1](https://arxiv.org/html/2606.25819v1) · [Official code and dataset](https://github.com/Foreverskyou/ToolBench-X)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

ToolBench-X shifts tool-use evaluation from clean-contract call syntax under a nominal kernel `P_0` to end-to-end task recovery under a perturbed transition kernel `P_h` where APIs drift, drop parameters, fail mid-run, serialize inconsistently, or contradict one another.

- **Five recoverable hazard families with human recoverability audit:** Spanning seven real-world topics, 1,106 executable tasks, and 4,956 deterministic Python tools across sequential, parallel, and mixed workflows, the pipeline locks each task's canonical answer in a clean environment before injecting **Specification Drift**, **Invocation Error**, **Execution Failure**, **Output Drift**, and **Cross-source Conflict**. Human review verifies every task retains at least one valid recovery path (retry, fallback, normalization, verification, or reconciliation) to the original canonical answer and filters ambiguous or leaked items.
- **Compared to prior tool benchmarks:** As Table 1 documents, BFCL v1–v3, ToolBench, τ-bench, τ²-bench, T-EVAL, and UltraTool assume trustworthy tools, while AgentNoiseBench only perturbs sequential execution and output formatting. ToolBench-X covers all five hazard classes across all three workflow topologies and pairs the main leaderboard with a 200-task Baseline/Hint/TTS/Oracle causal diagnostic protocol.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Evaluation uses fully automatic executable grading with no LLM judge: a task passes (`Accuracy` in `[0, 1]`) when the backend execution state matches ground truth or the model's final answer explicitly contains the canonical answer.

- **Full 12-model suite & tool-count stratification:** Table 2 benchmarks 12 proprietary and open-weight models on all 1,106 tasks broken down by workflow topology (Parallel, Sequential, Mixture) and all five hazard families; Table 3 stratifies performance into low (`<=3` tools, N=104), medium (`4` tools, N=829), and high (`>=5` tools, N=173) chain-length buckets.
- **Causal diagnosis & trajectory autopsy:** A 200-task stratified subset compares `Baseline`, `Hint` (concise anomaly hint after failure), `TTS` (+10 unhinted retry rounds), and `Oracle` (clean tools), complemented by call-expansion ratio `R̄` analysis (Pearson `r=0.326` with accuracy) and mutually exclusive failure-behavior classification across 8,130 failed trajectories (Table 6).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Main results on all 1,106 ToolBench-X tasks across 12 LLMs reporting Overall accuracy (0–1 scale) alongside Output Drift, Cross-Source Conflict, and Invocation Error sub-accuracies.

| System / Model | Overall Acc | Output Drift | Cross-Source | Invocation Err |
|---|---|---|---|---|
| Doubao-Seed-2.0-Lite | 0.513 | 0.750 | 0.460 | 0.353 |
| GPT-5.4 | 0.453 | 0.727 | 0.350 | 0.283 |
| DeepSeek-V4-Pro | 0.425 | 0.663 | 0.335 | 0.272 |
| GLM-5.1 | 0.420 | 0.557 | 0.373 | 0.318 |
| Qwen-3.5-35B-A3B-Thinking | 0.419 | 0.602 | 0.350 | 0.301 |
| Gemini-3.1-Flash | 0.416 | 0.572 | 0.354 | 0.301 |
| Claude-Sonnet-4.6 | 0.410 | 0.655 | 0.312 | 0.272 |
| Qwen-3.0-30B-A3B-Instruct | 0.403 | 0.617 | 0.354 | 0.243 |
| Qwen-3.5-35B-A3B | 0.372 | 0.572 | 0.319 | 0.225 |
| GPT-4o | 0.359 | 0.527 | 0.300 | 0.249 |
| MiniMax-M2.7 | 0.249 | 0.402 | 0.186 | 0.179 |
| Kimi-K2.6 | 0.212 | 0.330 | 0.137 | 0.127 |

Source: [Table 2 (Main Results on ToolBench-X) & Table 3 (Tool-Count Complexity)](https://arxiv.org/html/2606.25819v1).

- **What the comparison supports:** Every evaluated model falls well short of 0.60 under recoverable tool hazards: Doubao-Seed-2.0-Lite leads at 0.513, while GPT-5.4 (0.453), DeepSeek-V4-Pro (0.425), GLM-5.1 (0.420), and Claude-Sonnet-4.6 (0.410) all sit below 0.50. Explicit reasoning helps open models narrow the gap (Qwen-3.5-35B-A3B-Thinking reaches 0.419 vs. 0.372 non-thinking, beating GPT-4o's 0.359). Across hazard classes, a >30 pp chasm separates Output Drift (0.581 mean) from Invocation Errors (0.127–0.353), showing models cope with messy outputs far better than proactively repairing broken invocation boundaries.
- **Diagnosis bottleneck & chain-length compounding:** On the 200-task diagnostic subset, Baseline trails Oracle by 35–50 pp. Short diagnostic `Hint` signals recover +25.5 to +35.5 pp (60–80% of the lost gap; GPT-5.4-Mini reaches 0.840, Claude-Sonnet-4.6 reaches 0.775), whereas 10 extra unhinted rounds (`TTS`) yield only +3.5–11.5 pp (0.520 and 0.535). Table 3 further confirms multi-step hazard compounding from `<=3` to `>=5` tools (e.g., GLM-5.1 falls 0.490 to 0.335), and Table 6 shows Ineffective Continuation accounts for 48.6% (3,952/8,130) of all failures.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

ToolBench-X cleanly isolates recoverable fault diagnosis across five structured hazard families, yet its deterministic single-actor Python sandbox does not replace live stateful enterprise or multi-writer concurrency benchmarks.

- **Limitations & confounders:** First, all 4,956 tools are LLM-synthesized Python implementations with static hazard injection rather than live networked services with authentication drift or concurrent writes. Second, allowing either backend-state equality or explicit canonical-answer containment in final text leaves mild string-matching slack on text-answer items. Third, the paper labels the 0.416 Google entry `Gemini-3.1-Flash` in Table 2 but `Gemini-3.1-Flash-Lite` in Tables 3 and 6. Fourth, the Hint/TTS/Oracle ablation runs on a 200-task subset across five models rather than all 12.
- **Remaining gap & next control:** Future controls should port this five-hazard taxonomy into stateful MCP/SQL write sandboxes with idempotency checks and benchmark explicit anomaly-sensing diagnostic monitors across all 1,106 tasks.
<!-- EVIDENCE:limitations:END -->
