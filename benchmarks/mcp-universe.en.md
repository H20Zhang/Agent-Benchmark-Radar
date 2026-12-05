# MCP-Universe: Real-World Multi-Server MCP Execution-Verified Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-08-20` · [Original source](https://arxiv.org/html/2508.14704)<br>
> **GPT-5 (ReAct) — Overall Success Rate: 43.72%** (Avg Eval 60.23% / Financial 67.50%); **Grok-4 (ReAct) — Overall Success Rate: 33.33%** (Avg Eval 49.01% / Browser 41.03%); **Claude-4.0-Sonnet (ReAct) — Overall Success Rate: 29.44%** (Avg Eval 50.61% / Financial 55.00%)<br>
> <sub>Paper Table 3 (unified ReAct agent pipeline across 231 execution-verified tasks and 11 live MCP servers), Overall Success Rate (%) across 14+ launch models. <em>Freezes the Aug 2025 paper Table 3 ReAct baseline; subsequent live leaderboard tracks including Function Calls (Gemini-3-Pro-Preview 44.59%) and ReAct updates (GPT-5-High 44.16%) are tracked separately in data/results/mcp-universe.json.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mcp-universe.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mcp-universe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2025-08-20` |
| **Core Focus** | Benchmarks LLM agents across 231 hard, execution-verified tasks spanning 6 domains (Location Navigation, Repository Management, Financial Analysis, 3D Designing, Browser Automation, Web Searching) connected to 11 real-world MCP servers, with live leaderboards separated into Function Calls, ReAct, and Agent Framework tracks. |
| **Evaluation Facets** | `Function and API calling` · `MCP and multi-tool orchestration` · `Workplace automation` · `Multi-step API composition` · `Web and live search` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2508.14704) · [💻 Code](https://github.com/SalesforceAIResearch/MCP-Universe) · [🏆 Leaderboard](https://mcp-universe.github.io/) · [📊 Results JSON](../data/results/mcp-universe.json) · [📚 Citations: 133](https://www.semanticscholar.org/paper/6935b713ca7e42dfa2ec93b0adacc16b291edc1d) |
| **Related Benchmarks** | [MCP-Bench](mcp-bench.en.md) · [MCP-Atlas](mcp-atlas.en.md) · [AppWorld](appworld.en.md) · [DynamicMCPBench](dynamicmcpbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mcp-universe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mcp-universe-light.svg" />
  <img alt="MCP-Universe primary-track score comparison chart (Overall Success Rate (%))" src="../assets/charts/mcp-universe-light.svg" width="100%" />
</picture>

<sub>Overall Success Rate (%) · 42 recorded entries · 23 backbone models · Best recorded: 44.59% (Native Function Calls / Gemini 3 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mcp-universe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper 11-server MCP architecture, execution-evaluator code, Tables 1–6, and long-context/unknown-tool diagnostics, and pulled all three live leaderboard tables (Function Calls, ReAct, Agent Framework) directly from mcp-universe.github.io. No experiment reproduction.

[arXiv:2508.14704](https://arxiv.org/html/2508.14704) · [Official Live Leaderboard (2026-12-05)](https://mcp-universe.github.io/) · [Official code](https://github.com/SalesforceAIResearch/MCP-Universe)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Salesforce AI Research's MCP-Universe is a flagship frontier benchmark for the Model Context Protocol (MCP) era, wiring LLM agents directly into **11 real-world MCP servers** and grading outcomes via **code-level execution evaluators** rather than subjective LLM judges.

- **6 real-world domains × 11 MCP servers × 231 hard tasks:** Coverage spans **Location Navigation** (Google Maps), **Repository Management** (GitHub MCP), **Financial Analysis** (Yahoo Finance, Calculator, Date), **3D Designing** (Blender MCP), **Browser Automation** (Playwright MCP), and **Web Searching** (Google Search, Fetch, Notion, Weather). Any candidate solvable without MCP or consistently solved within 5 retries was discarded.
- **Three-tier execution evaluators:** Each task combines deterministic **Format**, **Static**, and **Dynamic** evaluators that invoke live MCP servers at evaluation time (e.g., verifying live GitHub branches or historical stock returns in Table 13), resisting static memorization.
- **Compared to prior benchmarks:** MCP-Universe shifts tool evaluation from closed synthetic functions (BFCL) into open-protocol live ecosystems combining 3D scene construction, real GitHub mutations, live Playwright browsing, and temporal financial data.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Paper Table 3 initially evaluated 14+ models under a unified ReAct pipeline; the official live leaderboard (`https://mcp-universe.github.io/`) expanded into three distinct tracks: **LLM (w/ Function Calls)** (21 models), **LLM (w/ ReAct)** (28 models), and **Enterprise Agent Frameworks** (8 setups including OpenAI Agent SDK, Cursor Agent 1.4.5, and HarmonyReAct).

- **Three-track isolation:** Because modern tool agents primarily consume MCP schemas via native tool calling, we track **LLM (w/ Function Calls)** as primary while isolating **LLM (w/ ReAct)** (containing paper launch leader `GPT-5-Medium` at 43.72%) and **Enterprise Agent Frameworks** onto separate tracks.
- **Stress diagnostics (Sections 4.3–4.5):** Scaling connected MCP servers rapidly bloats tool-output contexts and exposes severe drops on unfamiliar tool APIs such as Blender shaders and multi-branch GitHub automation.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official Live Leaderboard LLM (w/ Function Calls) track (231 tasks): top 12 models showing Overall Success Rate (%), Average Evaluator Score (%), Financial Analysis (%), and Repository Management (%).

| System / Model | Overall SR (%) | Avg Eval (%) | Finance (%) | Repo Mgmt (%) |
|---|---|---|---|---|
| Gemini-3-Pro-Preview | 44.59 | 61.67 | 82.50 | 18.18 |
| GPT-5-Medium | 41.99 | 59.29 | 60.00 | 30.30 |
| Grok-4.1-Fast | 40.69 | 60.58 | 85.00 | 15.15 |
| Claude-4.5-Sonnet | 35.06 | 54.38 | 80.00 | 12.12 |
| Claude-4.0-Sonnet | 32.90 | 52.61 | 77.50 | 6.06 |
| Grok-4-Fast | 32.47 | 52.20 | 80.00 | 6.06 |
| Claude-4.0-Sonnet-Thinking | 31.60 | 50.83 | 72.50 | 6.06 |
| Kimi-K2-Thinking | 26.41 | 45.23 | 60.00 | 12.12 |
| Claude-4.5-Haiku | 26.41 | 44.63 | 60.00 | 12.12 |
| GPT-OSS-120B | 25.54 | 39.78 | 42.50 | 15.15 |
| Grok-Code-Fast-1 | 24.68 | 43.89 | 57.50 | 12.12 |
| GLM-4.6 | 20.78 | 35.87 | 47.50 | 12.12 |

Source: [Official Live Leaderboard · Table 2 (Function Calls, checked 2026-12-05)](https://mcp-universe.github.io/).

- **What the comparison supports:** As verified on 2026-12-05, **no model breaks 45% Overall Success Rate** on either track. On Function Calls, `Gemini-3-Pro-Preview` leads at **44.59%** (Avg Eval 61.67%), ahead of `GPT-5-Medium` (**41.99%**), `Grok-4.1-Fast` (**40.69%**), and `Claude-4.5-Sonnet` (**35.06%**), while top open-weight models reach **26.41%** (`Kimi-K2-Thinking`) and **25.54%** (`GPT-OSS-120B`). On ReAct, `GPT-5-High` reaches **44.16%** and `GPT-5-Medium` **43.72%**, followed by `Grok-4` (33.33%).
- **Domain skew & harness transferability:** Leaders score 80%–85% on Financial Analysis (`Grok-4.1-Fast` 85.00%, `Gemini-3-Pro-Preview` 82.50%) yet fall to **6%–18% on Repository Management** (except `GPT-5-Medium` at 30.30%). Among enterprise harnesses (Table 5), `OpenAI Agent SDK` boosts `o3` from 26.41% (ReAct) to **31.60%**, whereas `Cursor Agent 1.4.5` drops to 26.41% overall (and 7.27% on Web Searching), showing coding harnesses do not automatically transfer to general MCP tasks.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MCP-Universe delivers unmatched real-world MCP execution fidelity, yet live external dependencies create practical reproducibility constraints.

- **Limitations & confounders:** First, **external API drift & rate limits**—reliance on live Google Maps, GitHub, Yahoo Finance, and public websites exposes long-term runs to API quotas, site redesigns, and anti-bot friction. Second, **FC vs. ReAct ranking inversions** (`GPT-5-Medium` scores higher under ReAct, while `Claude-4.0-Sonnet` scores higher under native FC) confound single-scaffold conclusions. Third, **mostly single-domain server usage**—cross-server multi-domain chaining is explored more densely in companion benchmark MCP-Bench.
- **Remaining gap & next control:** Combining MCP-Universe's execution-verified grading with deterministic replay proxies and multi-server fuzzy orchestration (MCP-Bench) is the natural next step.
<!-- EVIDENCE:limitations:END -->
