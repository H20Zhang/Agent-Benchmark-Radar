# ToolBench (ToolLLM): Large-Scale Real-World REST API Tool-Use Precursor

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2023-07-31` · [Original source](https://arxiv.org/html/2307.16789)<br>
> **GPT-4 / DFSDT — Avg Pass Rate: 71.1%** (Table 4 proprietary best); **ToolLLaMA / DFSDT-Retriever — Avg Pass Rate: 67.3%** (Table 4 open-weight fine-tuned best); **ChatGPT / ReACT — Avg Pass Rate: 40.2%** (reference baseline)<br>
> <sub>Table 4, average Pass Rate and Win Rate vs. ChatGPT-ReACT across 6 generalization splits (I1-Inst/Tool/Cat, I2-Inst/Cat, I3-Inst) graded by ChatGPT-based ToolEval. <em>Depends on live third-party RapidAPI availability and a ChatGPT automatic judge; subsequent API rot causes temporal drift and prevents direct cross-era comparison with deterministic sandboxes.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](toolbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/toolbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🧩 Precursor · `2023-07-31` |
| **Core Focus** | Evaluates multi-step real-world REST API tool selection, retrieval, and execution across 16,464 RapidAPI endpoints in 49 categories using ChatGPT-based ToolEval Pass Rate and Win Rate. |
| **Evaluation Facets** | `Function and API calling` · `Multi-step API composition` · `Web and live search` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Trajectory quality` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2307.16789) · [💻 Code](https://github.com/OpenBMB/ToolBench) · [📊 Results JSON](../data/results/toolbench.json) · [📚 Citations: 2,758](https://www.semanticscholar.org/paper/0bfc804e31eecfd77f45e4ee7f4d629fffdcd628) |
| **Related Benchmarks** | [MCP-Atlas](mcp-atlas.en.md) · [ComplexFuncBench](complexfuncbench.en.md) · [MCP-Bench](mcp-bench.en.md) · [DynamicMCPBench](dynamicmcpbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/toolbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/toolbench-light.svg" />
  <img alt="ToolBench (ToolLLM) primary-track score comparison chart (Average Pass Rate (%))" src="../assets/charts/toolbench-light.svg" width="100%" />
</picture>

<sub>Average Pass Rate (%) · 19 recorded entries · 5 backbone models · Best recorded: 71.1% (DFSDT / GPT-4) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/toolbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, RapidAPI collection and DFSDT solution-path annotation, experimental setup, Tables 1–6, and Appendices A.1–A.8; verified the official GitHub repository responds online. No experiment reproduction or live probing of RapidAPI endpoints.

[arXiv:2307.16789](https://arxiv.org/html/2307.16789) · [Official code](https://github.com/OpenBMB/ToolBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

ToolBench (ToolLLM) is the foundational precursor for large-scale real-world tool-use benchmarking, shifting the evaluation object from small mocked API sets to multi-step retrieval, planning, and execution over more than 16,000 live RESTful endpoints.

- **Massive real API catalog & three-tier instructions:** The authors curated **16,464** real-world RESTful APIs across 3,451 tools and 49 categories from RapidAPI Hub, synthesized ~200k instruction–API pairs spanning single-tool (I1: 87,413), intra-category multi-tool (I2: 84,815), and cross-category intra-collection (I3: 25,251) settings, and used a Depth-First Search-based Decision Tree (DFSDT) over real API calls to annotate **126,486** solution trajectories (469,585 real calls, avg. 4.0 reasoning steps).
- **Generalization matrix & neural retrieval:** Evaluation spans six test splits measuring unseen instructions (I1-Inst, I2-Inst, I3-Inst), unseen tools (I1-Tool), and unseen categories (I1-Cat, I2-Cat), paired with a dense API retriever achieving 84.9 average NDCG@5 vs. 17.0 for BM25 and 45.4 for text-embedding-ada-002.
- **Evolutionary delta vs. prior benchmarks:** Compared with APIBench (3 ML hubs without real execution), API-Bank (53 APIs), and ToolAlpaca (simulated APIs), ToolBench showed that fine-tuning an open 7B model (ToolLLaMA-2-7B, context-extended to 8,192 tokens) with DFSDT could approach proprietary GPT-4 tool use—while exposing live-API rot and LLM-judge instability that motivated StableToolBench, BFCL, and AppWorld.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Main experiments evaluate proprietary LLMs (GPT-4, ChatGPT, Text-Davinci-003, Claude-2) alongside open-weight models (Vicuna, Alpaca, and ToolLLaMA fine-tuned from LLaMA-2-7B) under both single-path ReACT and tree-search DFSDT execution.

- **Candidate API supply & OOD check:** Every Table 4 row except `ToolLLaMA + DFSDT-Retriever` receives the oracle relevant API subset for each instruction, isolating multi-step execution from retrieval errors; Table 5 additionally tests zero-shot out-of-distribution generalization on APIBench (HuggingFace, TorchHub, TensorHub).
- **ToolEval automated grading protocol:** Because RapidAPI outputs vary over time and multiple valid call sequences exist, the authors rely on ChatGPT-based ToolEval with two metrics: **Pass Rate** (assessing task solvability and whether the agent finishes within budget) and **Win Rate** (pairwise trajectory preference vs. `ChatGPT-ReACT`). On a 300-instruction human audit, ToolEval achieved 87.1% agreement on Pass Rate and 80.3% agreement on Win Rate.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4: Average Pass Rate (%) and Win Rate (%) vs. ChatGPT-ReACT across 6 generalization splits (I1-Inst/Tool/Cat, I2-Inst/Cat, I3-Inst) via ChatGPT ToolEval; oracle candidate APIs are provided for all rows except DFSDT-Retriever.

| System / Model | I1-Inst Pass (%) | I2-Inst Pass (%) | I3-Inst Pass (%) | Avg Pass (%) | Avg Win (%) |
|---|---|---|---|---|---|
| GPT-4 + DFSDT | 60.0 | 79.5 | 71.0 | 71.1 | 70.4 |
| ToolLLaMA + DFSDT-Retriever | 64.0 | 81.5 | 65.0 | 67.3 | 63.1 |
| ToolLLaMA + DFSDT | 57.0 | 77.0 | 66.0 | 66.7 | 60.0 |
| ChatGPT + DFSDT | 54.5 | 75.0 | 62.0 | 64.8 | 64.3 |
| GPT-4 + ReACT | 53.5 | 67.0 | 47.0 | 57.2 | 64.4 |
| Text-Davinci-003 + DFSDT | 43.5 | 37.0 | 46.0 | 43.1 | 46.3 |
| ChatGPT + ReACT | 41.5 | 42.5 | 22.0 | 40.2 | — |
| ToolLLaMA + ReACT | 25.0 | 30.5 | 25.0 | 29.0 | 47.0 |
| Claude-2 + DFSDT | 20.5 | 17.0 | 28.0 | 22.6 | 43.5 |
| Vicuna / Alpaca (ReACT & DFSDT) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

Source: [Table 4](https://arxiv.org/html/2307.16789).

- **What the comparison supports:** Tree search yields massive gains across every backbone: switching from ReACT to DFSDT lifts ChatGPT average Pass Rate from 40.2% to 64.8% (+24.6 pp) and GPT-4 from 57.2% to 71.1% (+13.9 pp), with ChatGPT jumping from 22.0% to 62.0% on the hardest cross-category split (I3-Inst). Dialogue-tuned Vicuna and Alpaca score 0.0% across all splits, whereas `ToolLLaMA + DFSDT` reaches 66.7% and `DFSDT-Retriever` reaches 67.3% (outperforming oracle APIs on I1-Inst 64.0% and I2-Inst 81.5% by retrieving working alternative endpoints).
- **Alternative explanations & judge confounding:** Despite `ToolLLaMA + DFSDT` beating `ChatGPT + DFSDT` on Pass Rate (66.7% vs. 64.8%), it trails on Win Rate (60.0% vs. 64.3%), reflecting ChatGPT judge stylistic self-preference alongside the much larger API-call budget required by DFSDT branching.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

ToolBench's scores reflect multi-API query resolution against a transient 2023 RapidAPI snapshot under a ChatGPT judge and cannot serve as a temporally stable or stateful execution leaderboard.

- **Core limitations & confounders:** First, **external API rot**—live RapidAPI services go offline, throttle, or alter schemas over time, undermining cross-year reproducibility (directly prompting cached/simulated StableToolBench). Second, **single-model LLM judge bias**—ChatGPT both synthesized the training trajectories and grades outputs, introducing self-preference and solvability-labeling noise. Third, **stateless single-turn scope**—tasks are read-only queries with no persistent database mutations, side-effect checks, policy constraints, or multi-turn user interaction.
- **Remaining gap & next control:** Subsequent evaluation requires deterministic self-contained environments, AST or programmatic end-state verification, and stateful multi-turn user-tool loops—the exact gaps later addressed by BFCL, WorkBench, τ-bench, and AppWorld.
<!-- EVIDENCE:limitations:END -->
