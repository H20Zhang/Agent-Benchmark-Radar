# MCPEvol-Bench: Benchmarking LLM Agent Performance Across Dynamic Evolutions of MCP Servers

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-07-16` · [Original source](https://arxiv.org/html/2607.14642v1)<br>
> **Claude-Opus-4-6 — Evolutionary Competency Score (ECS, 0–10): 6.09** (highest ECS across 12 models (Late TF 6.77)); **Claude-Sonnet-4-6 — Evolutionary Competency Score (ECS, 0–10): 5.22** (second-highest ECS (Late TF 6.18))<br>
> <sub>Table 3 across 12 LLMs on 201 cross-server tasks over 123 multi-version MCP servers (Early/Middle/Late stages, DeepSeek-Chat 1–10 rubric) reporting ECS (0–10) and Late-stage Task Fulfillment. <em>Scored by a DeepSeek-Chat 1–10 rubric judge; GPT-5.4 and Claude-Sonnet-4-6 lose 13.7% and 14.4% Task Fulfillment after 5 evolution rounds.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mcpevol-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mcpevol-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-07-16` |
| **Core Focus** | Grounded in a longitudinal study of 1,869 remote MCP endpoints and 515 NPM repositories (9,273 versions), MCPEvol-Bench applies 11 AST-anchored source-code mutation operators across 123 MCP servers (1,272 tools, 201 cross-server tasks) over Early, Middle, and Late evolution stages and scores 12 models via Evolutionary Competency Score (ECS). |
| **Evaluation Facets** | `Function and API calling` · `MCP and multi-tool orchestration` · `Multi-step API composition` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Executable verification` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2607.14642v1) · [💻 Code](https://github.com/Octobrist/MCPEvol-Bench) · [📊 Results JSON](../data/results/mcpevol-bench.json) · [📚 Citations: 5](https://www.semanticscholar.org/paper/c137925d1721ea02176f9de716fe67e16d239d78) |
| **Related Benchmarks** | [DynamicMCPBench](dynamicmcpbench.en.md) · [MCP-Atlas](mcp-atlas.en.md) · [MultiVerse](multiverse.en.md) · [GraphToolBench](graphtoolbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mcpevol-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mcpevol-bench-light.svg" />
  <img alt="MCPEvol-Bench primary-track score comparison chart (Evolutionary Competency Score (ECS, 0–10))" src="../assets/charts/mcpevol-bench-light.svg" width="100%" />
</picture>

<sub>Evolutionary Competency Score (ECS, 0–10) · 24 recorded entries · 12 backbone models · Best recorded: 6.09 (Multi-turn MCP Loop / Claude Opus 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mcpevol-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper empirical MCP evolution study (1,869 endpoints, 515 repos / 9,273 versions), 11 AST-anchored mutation operators, 201-task synthesis, Tables 1–11 (12-model 3-stage Table 3, cognitive-module Table 4, real historical Table 5, human-judge correlation Table 8); verified the official GitHub repository responds online. No local re-run.

[arXiv:2607.14642v1](https://arxiv.org/html/2607.14642v1) · [Official code and benchmark](https://github.com/Octobrist/MCPEvol-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

MCPEvol-Bench targets a pervasive blind spot in static MCP evaluations—continuous version drift of MCP server interfaces—by pairing a large-scale longitudinal empirical study with executable source-level server mutations.

- **Empirical evolution study & 11 AST-anchored mutation operators:** Monitoring 1,869 remote Smithery endpoints for 12 weeks (availability fell from 72.7% to 52.0%) and 9,273 NPM versions across 515 MCP repositories (54.6% of original tools modified or deprecated), the authors distill 11 mutation operators spanning **TOOL** (addition, replacement, removal, integration), **PARAM** (flexible expansion, constraint mutation, parameter pruning, interface refactoring), and **DESC** (tool, parameter, and joint description updates). To avoid broken legacy dependencies, AST anchoring isolates `server.tool` blocks, Claude-Opus-4-5 applies backward-compatible source mutations, and DeepSeek-Chat executes multi-case functional integrity tests to build runnable Early (0 rounds), Middle (3 rounds), and Late (5 rounds) NPM packages.
- **Compared to prior MCP benchmarks & Evolutionary Competency Score (ECS):** Relative to static MCP suites (MCP-Bench, MCPEval, MCP-Flow) that evaluate fixed tool schemas, sampling 2–5 servers from 123 key-free MCP servers (1,272 tools across 9 domains) yields 201 validated cross-server tasks (mean 25.90 tools in context, 3.76 servers, 4.37 calls; Solvability >=9.0/10, Utility >=6.0/10). Alongside per-stage scores, `ECS = μ_TF × (1 - σ/μ)` jointly rewards high Task Fulfillment and cross-version stability while penalizing flat low-performing models.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Each of the 201 tasks executes across Early (original), Middle (3 rounds), and Late (5 rounds) server versions using fixed candidate servers (deliberately bypassing retrieval to isolate evolution impact). Following MCP-Bench, DeepSeek-Chat grades observable trajectories and outputs on a 1–10 rubric for **Task Fulfillment** and **Planning Effectiveness**.

- **12-model comparison & judge calibration:** Table 3 benchmarks six commercial models (GPT-5.4, GPT-5.1, GPT-4o, Claude-Opus-4-6, Claude-Sonnet-4-6, Gemini-2.5-Pro), two reasoning models (o3, Claude-Sonnet-4-5-thinking), and four open-weight models (Gemma-4-31B-it, Qwen3.5-27B, Llama-3.3-70B, Qwen3.5-9B), with stage variances in Table 7; Table 8 verifies judge-to-human rank correlation `ρ̄ = 0.73–0.85` across DeepSeek-Chat, Gemini-2.5-Pro, and GPT-4o-mini.
- **Historical validation & agent-module ablations:** Table 5 validates simulated drops against 50 deployable real-world historical MCP server versions (86 tasks) on three frontier models, while Table 4 augments Late-stage GPT-5.4 with Reflection, Plan, and Memory modules.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Performance of 12 LLMs on 201 MCPEvol-Bench cross-server tasks across Early (0 rounds), Middle (3 rounds), and Late (5 rounds) MCP evolution stages reporting Task Fulfillment (1–10, DeepSeek-Chat judge) and Evolutionary Competency Score (ECS, 0–10).

| System / Model | Early TF | Middle TF | Late TF | ECS (0–10) |
|---|---|---|---|---|
| Claude-Opus-4-6 | 7.15 | 6.93 | 6.77 | 6.09 |
| Claude-Sonnet-4-6 | 7.22 | 6.61 | 6.18 | 5.22 |
| GPT-5.4 | 7.23 | 6.74 | 6.24 | 5.20 |
| Claude-Sonnet-4-5-thinking | 6.40 | 6.13 | 5.72 | 4.52 |
| Gemma-4-31B-it | 5.05 | 5.19 | 5.16 | 4.45 |
| GPT-5.1 | 6.28 | 5.94 | 5.32 | 4.32 |
| o3 | 5.79 | 5.23 | 5.07 | 4.24 |
| Gemini-2.5-pro | 5.73 | 5.20 | 4.96 | 3.84 |
| GPT-4o | 5.24 | 5.03 | 4.43 | 3.80 |
| Qwen3.5-27B | 4.46 | 4.55 | 4.13 | 3.78 |
| Llama-3.3-70B | 3.84 | 3.88 | 3.93 | 3.56 |
| Qwen3.5-9B | 3.38 | 3.21 | 3.41 | 3.20 |

Source: [Table 3 (Performance across Three Evolution Stages) & Tables 4–5](https://arxiv.org/html/2607.14642v1).

- **What the comparison supports:** On original Early servers, GPT-5.4 (7.23), Claude-Sonnet-4-6 (7.22), and Claude-Opus-4-6 (7.15) are virtually tied, but five backward-compatible evolution rounds separate adaptability sharply: GPT-5.4 drops **13.7%** to 6.24 (Planning Effectiveness plunges 5.71 to 3.87) and Claude-Sonnet-4-6 drops **14.4%** to 6.18, whereas Claude-Opus-4-6 retains 6.77 and leads **ECS at 6.09**—nearly 0.9 points ahead of the field. Open-weight Gemma-4-31B-it starts lower (5.05) yet stays flat across stages (5.16 Late), overtaking GPT-5.1 (4.32) and o3 (4.24) in ECS (4.45).
- **Failure mechanisms & real-version corroboration:** Evolution barely increases syntax violations or tool misalignment; instead, **planning errors surge +34.1% and reasoning errors surge +35.6%**. Nine of 11 operators hurt performance, led by additive/rewriting edits (O1 Tool Addition -0.96, O4 Tool Integration -0.90, O9 Description Update -0.81), whereas subtractive pruning is neutral-to-positive (O7 +0.08, O2 +0.10). Table 5 confirms parallel drops on 50 real historical MCP versions (GPT-5.4 -12.3%, Claude-Sonnet-4-6 -11.7%, Claude-Opus-4-6 -4.1%), and Table 4 shows adding a Memory module lifts Late-stage GPT-5.4 Planning Effectiveness from 3.87 to 5.04 (TF 6.24 to 6.71).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MCPEvol-Bench demonstrates that even backward-compatible interface growth destabilizes frontier planning, yet its headline numbers rely on a single LLM judge and bypass tool retrieval.

- **Limitations & confounders:** First, all 12 models are scored on a 1–10 rubric by DeepSeek-Chat rather than deterministic state assertions (though Table 8 reports `ρ̄ = 0.73–0.85` human rank correlation). Second, source mutations are generated by Claude-Opus-4-5, introducing a potential generator-family affinity with Claude-Opus-4-6 (partially mitigated by Table 5, where Opus-4-6 also degrades least on real historical versions). Third, fixed candidate servers isolate evolution but omit retrieval/routing degradation when tool catalogs mutate. Fourth, real historical validation covers only three models over 86 tasks.
- **Remaining gap & next control:** Future controls should combine multi-version MCP mutations with deterministic effect checkers, expand historical-version testing to all evaluated models, and evaluate retrieval-coupled agents under interface drift.
<!-- EVIDENCE:limitations:END -->
