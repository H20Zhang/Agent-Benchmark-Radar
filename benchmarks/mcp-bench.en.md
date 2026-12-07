# MCP-Bench: 28-Server Cross-Domain Fuzzy MCP Orchestration Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-08-28` · [Original source](https://arxiv.org/html/2508.20453)<br>
> **gpt-5 — Overall Score (0–1): 0.749** (Single 0.749 / Multi 0.750 / Task Fulfillment 0.677); **o3 — Overall Score (0–1): 0.715** (Single 0.720 / Multi 0.710 / Task Fulfillment 0.641); **gpt-oss-120b — Overall Score (0–1): 0.692** (Best open-weight (Single 0.706 / Multi 0.675))<br>
> <sub>Paper Table 3, composite Overall Score (0–1) across 20 proprietary and open-weight models over 104 tasks (56 single-server + 48 multi-server); single-server (Table 4) and multi-server (Table 5) splits stored on separate tracks. <em>The composite 0–1 score blends near-saturated rule checks (95%–100% tool/schema validity) with lower rubric scores (Task Fulfillment max 0.677), and using OpenAI o4-mini as judge introduces potential family bias.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mcp-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mcp-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2025-08-28` |
| **Core Focus** | Evaluates 20 LLMs across 104 complex fuzzy-instruction tasks (56 single-server and 48 multi-server spanning 2–3 servers) connected to 28 live open-source MCP servers and 250 tools, combining rule-based schema/execution checks with prompt-shuffled o4-mini rubric judging. |
| **Evaluation Facets** | `Function and API calling` · `MCP and multi-tool orchestration` · `Workplace automation` · `Multi-step API composition` · `Documents and corpora` · `Web and live search` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2508.20453) · [💻 Code](https://github.com/Accenture/mcp-bench) · [📊 Results JSON](../data/results/mcp-bench.json) · [📚 Citations: 154](https://www.semanticscholar.org/paper/59fc74abfc134648270e1317d53ad7eb5f8205ba) |
| **Related Benchmarks** | [MCP-Universe](mcp-universe.en.md) · [DynamicMCPBench](dynamicmcpbench.en.md) · [MCP-Atlas](mcp-atlas.en.md) · [MS-Eval](ms-eval.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mcp-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mcp-bench-light.svg" />
  <img alt="MCP-Bench primary-track score comparison chart (Overall Score (0–1))" src="../assets/charts/mcp-bench-light.svg" width="100%" />
</picture>

<sub>Overall Score (0–1) · 40 recorded entries · 17 backbone models · Best recorded: 0.749 (MCP Agent Loop / GPT-5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mcp-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper 28-server catalog, fuzzy task synthesis, hybrid rule+LLM evaluation, Tables 1–9, and Section 6.4 judge ablations; verified the official Accenture GitHub repository responds online. No experiment reproduction.

[arXiv:2508.20453](https://arxiv.org/html/2508.20453) · [Official code](https://github.com/Accenture/mcp-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Published by Accenture one week after MCP-Universe, MCP-Bench complements it by scaling **ecosystem breadth (28 live open-source MCP servers, 250 complementary tools)** and testing whether agents can map **fuzzy, multi-goal user requests**—with no explicit tool names—into cross-server, dependency-aware, parallel execution plans.

- **28 heterogeneous live MCP servers & cross-server tasks:** Servers span BioMCP (14 tools), Medical Calculator (22), DEX Paprika (11), OSINT, Scientific Computing, National Parks, Google Maps, Hugging Face, Metropolitan Museum, and Paper Search across **104 complex tasks** (56 single-server + 30 two-server + 18 three-server), such as fusing Google Maps, Weather, and National Parks into a 7-day elevation-aware itinerary or synthesizing BioMCP trials and FDA adverse events for BRAF V600E.
- **Hybrid rule checks + prompt-shuffled LLM rubric:** Deterministic rules score Valid Tool Name Rate, Schema Compliance, and Execution Success, while an `o4-mini` rubric judge grades 6 dimensions (Task Fulfillment, Information Grounding, Tool Appropriateness, Parameter Accuracy, Dependency Awareness, Parallelism & Efficiency) with prompt shuffling and averaging—cutting inter-model CV from 16.8% to 15.1% and raising human agreement from 1.24 to 1.43/2 (Table 7).
- **Compared to prior benchmarks:** Relative to closed-API benchmarks (ToolBench, BFCL) and single-domain MCP suites, MCP-Bench exposes that syntactic tool-call validity is largely solved while multi-server planning, grounding, and parallelism remain wide open.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Tables 3–6 benchmark **20 proprietary and open-weight models** from 8 providers (`gpt-5`, `o3`, `gpt-oss-120b/20b`, `gpt-4o/mini`, `claude-sonnet-4`, `gemini-2.5-pro/flash-lite`, `gemma-3-27b`, `qwen3-235b/30b`, `glm-4.5`, `kimi-k2`, `llama-3.1/3.2/3.3`, `mistral-small-2503`, `nova-micro-v1`) under one unified MCP agent loop.

- **Single- vs. multi-server separation:** Table 3 combined Overall Score (0–1) anchors our primary track, while Table 5 Multi-Server (48 tasks) and Table 4 Single-Server (56 tasks) are stored separately to expose cross-server degradation.
- **Tool-call efficiency diagnostics (Table 6):** Average rounds and tool calls diverge starkly—from `qwen3-235b` (4.0 rounds / 16.4 calls) and `kimi-k2` (3.9 / 20.6) to `llama-3-1-8b` thrashing at 17.3 rounds and **155.6 tool calls** per task.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Top 12 representative models (of 20 evaluated) over 104 MCP tasks showing composite Overall Score (0–1), Task Fulfillment (TF), Information Grounding (IG), and Parallelism & Efficiency (PE).

| System / Model | Overall (0–1) | Task Fulf. (TF) | Info Ground. (IG) | Parallelism (PE) |
|---|---|---|---|---|
| gpt-5 | 0.749 | 0.677 | 0.828 | 0.339 |
| o3 | 0.715 | 0.641 | 0.706 | 0.359 |
| gpt-oss-120b | 0.692 | 0.636 | 0.705 | 0.329 |
| gemini-2.5-pro | 0.690 | 0.562 | 0.725 | 0.329 |
| claude-sonnet-4 | 0.681 | 0.554 | 0.676 | 0.328 |
| qwen3-235b-a22b-2507 | 0.678 | 0.549 | 0.625 | 0.355 |
| glm-4.5 | 0.668 | 0.525 | 0.682 | 0.297 |
| gpt-oss-20b | 0.654 | 0.547 | 0.623 | 0.309 |
| kimi-k2 | 0.629 | 0.502 | 0.577 | 0.307 |
| qwen3-30b-a3b-instruct-2507 | 0.627 | 0.481 | 0.530 | 0.303 |
| gpt-4o | 0.595 | 0.394 | 0.542 | 0.272 |
| llama-3-3-70b-instruct | 0.558 | 0.349 | 0.493 | 0.262 |

Source: [Table 3](https://arxiv.org/html/2508.20453).

- **What the comparison supports:** `gpt-5` leads at **0.749** Overall Score (uniquely holding steady from 0.749 single-server to 0.750 multi-server, with **0.828** Information Grounding), followed by `o3` (**0.715**). Open-weight models are highly competitive: `gpt-oss-120b` (**0.692**) edges out `gemini-2.5-pro` (**0.690**) and `claude-sonnet-4` (**0.681**), closely trailed by `qwen3-235b-a22b-2507` (**0.678**) and `glm-4.5` (**0.668**), whereas `gpt-4o` falls to 12th (0.595).
- **Syntax solved, orchestration unsolved:** Nearly all mid-to-top models exceed 97% valid tool names and schema compliance, yet **Task Fulfillment peaks at 0.677** and **Parallelism & Efficiency peaks at just 0.359 (`o3`) / 0.355 (`qwen3-235b`) / 0.339 (`gpt-5`)**, showing weak parallel decomposition of independent tool calls.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MCP-Bench provides rich 6-axis visibility into 28-server MCP orchestration, yet its composite metric and judge design require careful reading.

- **Limitations & confounders:** First, **composite score compression**—blending >95% rule-based schema checks with 0.3–0.6 rubric scores makes headline 0.70+ numbers look more saturated than true end-to-end fulfillment. Second, **single-family judge bias**—using OpenAI `o4-mini` to grade all trajectories while OpenAI models (`gpt-5`, `o3`, `gpt-oss-120b`) sweep the top 3 raises unmitigated self-preference risk without cross-family judge ensembling. Third, **modest scale & live-server drift**—104 tasks over 28 live community MCP servers remain vulnerable to upstream API changes, and no live leaderboard tracks 2026 models.
- **Remaining gap & next control:** Pairing MCP-Bench's multi-server breadth with MCP-Universe's execution-verified evaluators and multi-family judging will yield cleaner orchestration benchmarks.
<!-- EVIDENCE:limitations:END -->
