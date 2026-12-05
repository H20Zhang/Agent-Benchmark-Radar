# MCP-Atlas: A Large-Scale Benchmark for Tool-Use Competency with Real MCP Servers

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-01-31` · [Original source](https://arxiv.org/html/2602.00933v1)<br>
> **Claude Opus 4.5 — Pass Rate (v1): 62.3%** (best at launch (78.5% mean coverage)); **Gemini 3 Pro — Pass Rate (v1): 54.1%** (second at launch (73.2% mean coverage))<br>
> <sub>Table 3 (Jan 2026 v1 protocol), 1,000 tasks across 36 real MCP servers, Gemini 2.5 Pro claims judge (coverage >= 75% pass threshold), 20-turn cap. <em>Scale upgraded the live leaderboard in April 2026 (new judge, transient retries, 100 tool-call budget), where scores now reach 90.7% under a non-comparable protocol.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mcp-atlas.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mcp-atlas.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-01-31` |
| **Core Focus** | Scale AI's 1,000-task real-server MCP benchmark (36 production MCP servers, 220 tools; 500 public + 500 private held-out) evaluating tool discovery and 3–6 step cross-server orchestration under distractor tools using an atomic claims-coverage rubric. |
| **Evaluation Facets** | `Function and API calling` · `MCP and multi-tool orchestration` · `Multi-step API composition` · `Web and live search` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.00933v1) · [💻 Code](https://github.com/scaleapi/mcp-atlas) · [📦 Data](https://huggingface.co/datasets/ScaleAI/MCP-Atlas) · [🏆 Leaderboard](https://scale.com/leaderboard/mcp_atlas) · [📊 Results JSON](../data/results/mcp-atlas.json) · [📚 Citations: 70](https://www.semanticscholar.org/paper/ca23c337b804f33f8a11f50edda785b8d6b860fa) |
| **Related Benchmarks** | [DynamicMCPBench](dynamicmcpbench.en.md) · [MCP-Bench](mcp-bench.en.md) · [MCP-Universe](mcp-universe.en.md) · [MCPEvol-Bench](mcpevol-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mcp-atlas-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mcp-atlas-light.svg" />
  <img alt="MCP-Atlas primary-track score comparison chart (Pass Rate (%, v2 live))" src="../assets/charts/mcp-atlas-light.svg" width="100%" />
</picture>

<sub>Pass Rate (%, v2 live) · 28 recorded entries · 27 backbone models · Best recorded: 90.7% (MCP-Atlas v2 Harness / Gemini 4 Argon) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mcp-atlas.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, 36-server distractor design, claim-coverage protocol, Tables 1–11, and Limitations section; verified the official GitHub repo, HuggingFace 500-task public dataset, and live Scale leaderboard (including the April 2026 protocol update note). No experiment reproduction.

[arXiv:2602.00933v1](https://arxiv.org/html/2602.00933v1) · [Official code](https://github.com/scaleapi/mcp-atlas) · [Official public 500-task dataset](https://huggingface.co/datasets/ScaleAI/MCP-Atlas) · [Scale live leaderboard (2026-12-05)](https://scale.com/leaderboard/mcp_atlas)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

MCP-Atlas (Scale AI) resolves the tension between small programmatic MCP suites (<250 tasks) and noisy auto-generated or holistic-judge benchmarks by establishing the flagship 1,000-task real-server MCP evaluation of 2026.

- **1,000 tasks across 36 real MCP servers & distractor surfaces:** The suite spans 1,000 human-reviewed tasks (500 released publicly on HuggingFace, 500 private held-out) running against 36 version-pinned real MCP server containers (220 tools, zero mocks) across Basic, Analytics, Productivity, Financial, and Coding buckets. Each task exposes a controlled subset of 10–25 tools (3–7 required tools across >=2 servers plus 5–10 plausible distractors) under a single natural-language prompt that never names tools or servers, eliciting 3–6 calls and conditional branching in ~1/3 of tasks.
- **Claims-based partial credit & failure taxonomy:** Rather than grading exact tool sequences or holistic prose style, each task specifies atomic factual claims grounded in tool outputs scored as fulfilled (1), partial (0.5), or unfulfilled (0), passing at >=0.75 coverage (Spearman `>= 0.98` across thresholds 0.65–0.85, Table 10). Internal diagnostics attribute every failure to Tool Usage (56.7% avg, led by 36.0% "no tools called"), Task Understanding (30.3%), Response Quality (8.5%), and Logical Errors (4.5%).
- **Compared to prior benchmarks:** Compared to smaller suites like MCP-Universe (231 tasks), MCP-Bench (104), Toolathlon (108), and MCPMark (127) or partially synthetic sets like MCPEval and MCP-RADAR (Table 1), MCP-Atlas combines 1,000 manually reviewed real-server tasks, systematic distractors, and a maintained half-private leaderboard.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All models run through one lightweight MCP client wrapper inside version-pinned containers with allow-listed egress and verbatim schema enforcement. Strict protocol separation is required between the launch paper and the live leaderboard:

- **January 2026 paper protocol (v1, Table 3):** Evaluates 13 models under a 20-turn limit without transient tool-error retries, using `Gemini 2.5 Pro` for both claim verification and failure attribution (78% agreement with 3-annotator human majority across 100 audited tasks).
- **April 2026 live leaderboard protocol (v2, `scale.com/leaderboard/mcp_atlas`):** Scale upgraded the scoring judge, added retry handling for transient tool errors, and replaced the 20-turn cap with a 100-tool-call budget per task (lifting `Claude Opus 4.5` from 62.3% in v1 to 69.8% high in v2). We record v2 live standings and v1 Table 3 on strictly separate tracks.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Paper Table 3 (v1 launch protocol, 2026-01-31): All 1,000 tasks, Gemini 2.5 Pro claims judge, 20-turn cap, Pass Rate (%, coverage >= 75%) and Mean Coverage (%). (Note: Scale's post-April 2026 v2 live leaderboard is tracked separately in the structured JSON primary track, where Gemini 4 Argon reaches 90.7%.)

| System / Model | v1 Pass Rate (%) | v1 Mean Coverage (%) |
|---|---|---|
| Claude Opus 4.5 | 62.3 | 78.5 |
| Gemini 3 Pro | 54.1 | 73.2 |
| GPT-5 | 44.5 | 61.7 |
| Claude Sonnet 4.5 | 43.8 | 62.1 |
| o3 Pro (high) | 43.6 | 66.9 |
| Claude Opus 4.1 | 40.9 | 64.9 |
| Claude Sonnet 4 | 35.6 | 57.3 |
| GLM-4.5 Air | 34.0 | 60.5 |
| Kimi K2 Instruct | 23.9 | 50.4 |
| Qwen3-235B-A22B | 12.0 | 29.0 |
| Gemini 2.5 Pro | 8.8 | 30.7 |
| GPT-4o | 7.2 | 28.5 |
| Gemini 2.5 Flash | 3.4 | 17.8 |

Source: [Table 3; Table 6 and Scale live leaderboard (v2, 2026-12-05)](https://arxiv.org/html/2602.00933v1).

- **What the comparison supports:** Under the January 2026 v1 protocol, `Claude Opus 4.5` led at 62.3% pass rate (78.5% mean coverage), ahead of `Gemini 3 Pro` (54.1%) and `GPT-5` (44.5%), with Coding (55.8%) and Financial (58.2%) lagging Analytics (71.5%, Table 6) and Tool Usage accounting for 56.7% of failures. By December 2026 on Scale's live v2 leaderboard, frontier models have crossed the 80% saturation threshold: `Gemini 4 Argon` reaches 90.7%, `Muse Spark 1.1` 88.1%, `Claude Fable 5.1` 87.2%, `Claude Opus 5 (xhigh)` 85.8%, `Qwen3.8-2.4T-A95B (xhigh)` 84.5%, and `GLM 5.3` 84.2%.
- **Protocol-shift caution:** The jump from 62.3% (v1) to 90.7% (v2) blends genuine 2026 model gains with Scale's April 2026 harness upgrade—`Claude Opus 4.5` alone rose +7.5 pp (62.3% to 69.8% high) under the upgraded judge, retries, and 100-call budget. Together, these tracks show single-turn read-heavy MCP orchestration saturating by late 2026 as frontier difficulty shifts to stateful writes, live drift, and repeated reliability.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores measure single-turn cross-server MCP discovery and factual synthesis, and do not verify stateful backend mutations, collateral side effects, or multi-turn user coordination.

- **Limitations & confounders:** First, Scale's April 2026 protocol change (upgraded judge, transient retry, 100-call cap) breaks direct comparison between v1 paper scores and v2 live leaderboard entries. Second, grading inspects only final-answer claims via an LLM judge (78% majority human agreement in v1, plus potential same-family affinity when Gemini judges Gemini). Third, only 500 of 1,000 tasks are public and internal diagnostic scripts remain private, limiting independent audit of the held-out half. Fourth, live external MCP APIs remain susceptible to rate limits and upstream data drift.
- **Remaining gap & next control:** Next-generation MCP benchmarks should combine real servers with deterministic backend side-effect checks, repeated-trial `pass^k` stability, and transparent versioned protocol logs whenever judges or retry budgets change.
<!-- EVIDENCE:limitations:END -->
