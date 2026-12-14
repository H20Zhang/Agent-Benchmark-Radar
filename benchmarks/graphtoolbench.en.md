# GraphToolBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-07` · [Original source](https://arxiv.org/html/2612.10184v1)<br>
> **Claude-opus-4.6 · GraphToolEval — Tool Selection Score (0–1): 0.769** (best Tool Selection (Tool Calling 0.847 / Conflict ID 0.897)); **GPT-5.2 · GraphToolEval — Tool Selection Score (0–1): 0.760** (best Tool Calling (0.929) & Conflict ID (0.947))<br>
> <sub>Table XV: Five-round mean stage scores (0–1 scale) across 19 LLMs on GraphToolEval (15,376 queries / 671 offline FastMCP functions) for Tool Selection, Tool Calling, and Response Generation conflict identification. <em>Independent per-stage evaluation averages +0.07 above 300-task end-to-end execution; offline wrappers simplify auth/pagination and open models cap at 32B.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](graphtoolbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/graphtoolbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-07` |
| **Core Focus** | Offline MCP tool-learning benchmark (15,376 queries over 671 deduplicated FastMCP Python functions) evaluating sequential graph comprehension (task, tool, and parameter dataflow DAGs) and quantitative tool-vs-parametric knowledge conflict detection via Conflict Potential Random Sampling (CPRS) across 19 LLMs. |
| **Evaluation Facets** | `Function and API calling` · `MCP and multi-tool orchestration` · `Multi-step API composition` · `Tool safety and injection defense` · `Multi-source and heterogeneous data` · `Offline execution traces` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.10184v1) · [💻 Code](https://anonymous.4open.science/r/GraphToolBench) · [📊 Results JSON](../data/results/graphtoolbench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/88740044eab903d193995f33e107f39e23956151) |
| **Related Benchmarks** | [DynamicMCPBench](dynamicmcpbench.en.md) · [EnterpriseSim](enterprisesim.en.md) · [MultiVerse](multiverse.en.md) · [ToolBench-X](toolbench-x.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/graphtoolbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/graphtoolbench-light.svg" />
  <img alt="GraphToolBench primary-track score comparison chart (Tool Selection Score (0–1))" src="../assets/charts/graphtoolbench-light.svg" width="100%" />
</picture>

<sub>Tool Selection Score (0–1) · 26 recorded entries · 19 backbone models · Best recorded: 0.769 (GraphToolEval (5-round) / Claude Opus 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/graphtoolbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 5 sections of the HUST / BGSU paper (including offline FastMCP conversion and 1,200-call RapidAPI fidelity Table II, CPRS indicators/ablations Tables III–VI, graph definitions/complexity Tables VII–VIII, data quality Tables IX–X, 19-model 4-stage Table XV, and Section IV-C3 Limitations), and verified the anonymous repository is online. No experiment reproduction.

[arXiv:2612.10184v1](https://arxiv.org/html/2612.10184v1) · [Anonymous 4open repo (checked 2026-12-14)](https://anonymous.4open.science/r/GraphToolBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

GraphToolBench (HUST / Bowling Green State University) moves tool-learning evaluation beyond final-answer accuracy to diagnose **sequential dependency-graph comprehension**, **one-time multi-tool parameter-graph generation**, and **quantitative detection of conflicts between tool outputs and parametric knowledge**.

- **671 offline FastMCP functions with fidelity validation:** Starting from 16,464 APIs in [ToolBench](toolbench.en.md), vector matching and `GPT-4o-mini` deduplication yield 671 distinct tools manually implemented in Python and exposed locally via FastMCP (`@mcp.tool`) for reproducible offline invocation. Across 1,200 paired calls on 60 still-live RapidAPI endpoints (Table II), offline wrappers reach 0.933 output-field, 0.906 content, 0.958 parameter-acceptance, and 0.889 error-behavior consistency.
- **CPRS conflict modeling & what changed compared to prior benchmarks:** Compared to qualitative conflict studies (ToolSword) or static function-calling suites such as [BFCL](bfcl.en.md) and [ComplexFuncBench](complexfuncbench.en.md), GraphToolBench introduces **Conflict Potential Random Sampling (CPRS)** scoring each tool across three orthogonal axes—Information Timeliness (IT), Professional Barriers (PB), and Semantic Ambiguity (SA; pairwise Pearson r < 0.3 in Table IV)—achieving 0.927 AUC-ROC versus 0.811 perplexity and 0.778 consistency baselines. Using CPRS tool sets, it constructs 15,376 queries (1–10 tools/task) explicitly structured into Task Steps, Tool Graphs, ground-truth Tool Invoking Graphs, and Parameter Dataflow Graphs.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

`GraphToolEval` evaluates four stages independently—Task Planning, Tool Selection, Tool Calling, and Response Generation (Conflict Identification)—across 19 LLMs (11 open-source 7B–32B models and 8 proprietary models) over five evaluation rounds (mean ± std), preventing upstream failures from confounding downstream diagnostics.

- **Stage metrics & conflict probes:** Tool Selection averages Tool Matching, `1 - Tool Misuse`, and Tool Reliance (with strict vs. structural variants in Table XII); Tool Calling scores parameter values, types, and one-time multi-tool execution; Response Generation injects objective defects across timeliness (`R-Time`), domain-barrier (`R-Prof`), and semantic-ambiguity (`R-Ambig`) variants while Table XIII bounds false-alarm rates on non-conflicting probes (0.01–0.12).
- **Quality audits & end-to-end validity:** Five experts rate 500 stratified tasks at 4.55/5 versus 4.82 human gold (Table IX); cross-generator tests (`GPT-5`, `DeepSeek-R1`, `Gemini-3-Flash`, `Claude-opus-4.5`, Table X) check against single-generator bias; and a 300-task end-to-end human-judged execution audit confirms strong predictive validity (Pearson 0.74, Spearman 0.71, preserved model ordering, with isolated stage scores +0.07 above end-to-end success).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table XV: Five-round mean scores (0–1 scale) across Task Planning, Tool Selection, Tool Calling, and Response Generation (Conflict Identification) for 12 representative proprietary and open-source LLMs under GraphToolEval.

| Model | Task Planning (0–1) | Tool Selection (0–1) | Tool Calling (0–1) | Conflict Response (0–1) |
|---|---|---|---|---|
| Claude-opus-4.6 | 0.918 | 0.769 | 0.847 | 0.897 |
| GPT-5.2 | 0.940 | 0.760 | 0.929 | 0.947 |
| Claude-haiku-4.5 | 0.860 | 0.717 | 0.803 | 0.872 |
| GLM-5 | 0.933 | 0.716 | 0.873 | 0.914 |
| Gemini-3-flash | 0.894 | 0.690 | 0.849 | 0.904 |
| GPT-4o-mini | 0.944 | 0.683 | 0.875 | 0.897 |
| GPT-3.5-turbo | 0.928 | 0.669 | 0.861 | 0.877 |
| Gemini-2.5-flash | 0.767 | 0.632 | 0.797 | 0.866 |
| Qwen3-32b | 0.831 | 0.594 | 0.759 | 0.677 |
| DeepSeek-R1-32b | 0.852 | 0.572 | 0.688 | 0.474 |
| Mistral-small-22b | 0.644 | 0.412 | 0.642 | 0.393 |
| Llama2-13b | 0.690 | 0.157 | 0.328 | 0.369 |

Source: [Table XV](https://arxiv.org/html/2612.10184v1).

- **What the evidence establishes:** **Tool Selection (extracting the sequential Tool Invoking Graph amid distractors)** is the sharpest bottleneck across all 19 models, peaking at **0.769** (`Claude-opus-4.6`) and **0.760** (`GPT-5.2`), while the best 32B open model (`Qwen3-32b`) reaches 0.594 (exact Tool Matching 0.257 in Table XI). `GPT-5.2` leads both Tool Calling (**0.929**) and Conflict Identification (**0.947**), followed by `GLM-5` (0.873 / 0.914) and `Gemini-3-flash` (0.849 / 0.904).
- **Conflict-detection gap in small open models:** Open 7B–32B models trail proprietary systems sharply on detecting flawed tool outputs (`DeepSeek-R1-32b` 0.474, `Qwen3-32b` 0.677 vs. 0.866–0.947 proprietary), with Table XI tracing the steepest failure to timeliness conflicts (`R-Time` 0.132–0.385), showing smaller models defer uncritically to stale or wrong tool results.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

GraphToolBench provides a large, high-fidelity offline FastMCP suite for graph-structured tool use and conflict auditing, yet stage isolation, offline simplifications, and uneven model tiers constrain live deployment inference.

- **Limitations & confounders:** First, the open-weight pool covers only 7B–32B models, omitting large open frontier releases alongside 8 proprietary models. Second, independent stage evaluation feeds oracle intermediate graphs and sits +0.07 above end-to-end execution, masking multi-turn error compounding. Third, offline FastMCP functions omit authentication, pagination, and network latency, and online fidelity checks cover only the 60/671 RapidAPI tools still reachable. Fourth, dataset generation and CPRS tagging rely heavily on `GPT-5`, and code/data currently sit on an anonymous review mirror.
- **Remaining gap & next control:** Next controls should publish a permanent versioned repository, evaluate frontier open-weight models in full closed-loop stateful execution with error recovery, and extend CPRS conflict benchmarks to live dynamic database/web MCP servers.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.10184v1](https://arxiv.org/html/2612.10184v1) · [Anonymous Code & Data](https://anonymous.4open.science/r/GraphToolBench)
