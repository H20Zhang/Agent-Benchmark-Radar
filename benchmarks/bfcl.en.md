# BFCL: Berkeley Function Calling Leaderboard (v1–v4)

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Historical paper result (not the initial version)** · `Initial V1 launch: 2024-02-26 (ICML 2025 consolidated paper Table 1)` · [Original source](https://proceedings.mlr.press/v267/patil25a.html)<br>
> **GPT-4o-2024-11-20 (Prompt) — ICML 2025 Overall Acc: 66.4%** (paper Table 1 best); **GPT-4o-2024-11-20 (FC) — ICML 2025 Overall Acc: 65.8%** (paper Table 1 native FC best); **Qwen2.5-72B-Instruct (Prompt) — ICML 2025 Overall Acc: 57.0%** (paper Table 1 open-weight best)<br>
> <sub>ICML 2025 paper Table 1 Overall Accuracy (%) across 5,551 entries (Single-Turn, Crowd-Sourced, Multi-Turn, Agentic); the original 2024-02-26 V1 table was superseded as the live board evolved through V4. <em>ICML 2025 Table 1 (including SQL and single-backend Memory) uses a different category mix and weighting than live BFCL V4 (3-backend Memory + Format Sensitivity) and is tracked separately.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](bfcl.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/bfcl.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🏛️ Foundation · `2024-02-26` |
| **Core Focus** | Evaluates LLM function calling across v1–v4—spanning multi-language AST single-turn, crowd-sourced multilingual live queries, stateful multi-turn execution, and agentic web search, memory, and format sensitivity. |
| **Evaluation Facets** | `Function and API calling` · `Multi-turn user collaboration` · `Multi-step API composition` · `Conversation and long histories` · `Web and live search` · `Databases and tables` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://proceedings.mlr.press/v267/patil25a.html) · [💻 Code](https://github.com/ShishirPatil/gorilla) · [📦 Data](https://huggingface.co/datasets/gorilla-llm/Berkeley-Function-Calling-Leaderboard) · [🌐 Project](https://gorilla.cs.berkeley.edu/blogs/8_berkeley_function_calling_leaderboard.html) · [🏆 Leaderboard](https://gorilla.cs.berkeley.edu/leaderboard.html) · [📊 Results JSON](../data/results/bfcl.json) · [📚 Citations: 935](https://openalex.org/W7238670041) |
| **Related Benchmarks** | [MultiVerse](multiverse.en.md) · [τ-Knowledge](tau-knowledge.en.md) · [τ²-Bench](tau2-bench.en.md) · [Context2Agent Bench](context2agent-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bfcl-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bfcl-light.svg" />
  <img alt="BFCL (Berkeley Function Calling Leaderboard) primary-track score comparison chart (BFCL V4 Overall Acc (%))" src="../assets/charts/bfcl-light.svg" width="100%" />
</picture>

<sub>BFCL V4 Overall Acc (%) · 30 recorded entries · 20 backbone models · Best recorded: 77.47% (FC / Claude Opus 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/bfcl.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full ICML 2025 paper (PMLR 267:48371–48392, Tables 1–3, Appendices A–J) and official V1/V3/V4 release documentation, and directly pulled the live BFCL V4 leaderboard CSV (data_overall.csv, 109 models). No experiment reproduction.

[ICML 2025 (PMLR 267)](https://proceedings.mlr.press/v267/patil25a.html) · [Live BFCL V4 Leaderboard (verified 2026-12-05)](https://gorilla.cs.berkeley.edu/leaderboard.html) · [Official code](https://github.com/ShishirPatil/gorilla)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Developed by UC Berkeley's Gorilla team from its February 26, 2024 V1 debut through its ICML 2025 paper and live V4 board, the Berkeley Function Calling Leaderboard (BFCL) has become the de facto industry standard for deterministic function-calling evaluation.

- **Four evolutionary generations:** **V1 (2024-02-26)** introduced multi-language (Python, Java, JavaScript, REST) single-turn Simple/Multiple/Parallel/Parallel-Multiple calls plus Irrelevance abstention, pioneering scalable **Abstract Syntax Tree (AST) substring matching** as a high-correlation proxy for execution. **V2 Live (2024-08-14)** curated 2,251 real user queries (from 64,517 logs across 15+ languages) to audit static overfitting. **V3 Multi-Turn (2024-09-19)** added 800 stateful multi-turn tasks across 8 custom API suites (200 each of Base, Missing Function, Missing Parameter, Long Context) checked by both final state and minimal viable execution path. **V4 Agentic (2025-07-17)** expanded into multi-hop DuckDuckGo Web Search, three-backend Memory (KV, Vector, Recursive Summarization), and Format Sensitivity.
- **Empirical contamination audit:** ICML 2025 Tables 2–3 compare perplexity and character-level NLL between static single-turn and crowd-sourced queries, catching specialized fine-tunes such as `Salesforce xLAM-7B` degrading from 0.340 to 0.427 Char-NLL on live user data.
- **Compared to prior benchmarks:** Replacing ToolBench's brittle live RapidAPI endpoints and ChatGPT judge with deterministic AST and state/response verification, BFCL bridges single-turn syntax fidelity and multi-turn stateful agentic execution.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The official BFCL harness evaluates models under both native **Function Calling (FC) mode** (`tools` API parameter) and **Prompt mode** (system-prompted Python call formatting), logging dollar cost and mean/P95 latency alongside accuracy.

- **Strict version separation:** Because ICML 2025 Table 1 (5,551 entries including SQL) differs in category mix and weighting from the live BFCL V4 CSV (109 models with 3-backend Memory and Format Sensitivity), we strictly separate live BFCL V4 Overall Acc (primary track), live V3 Multi-Turn Acc (800 tasks), and ICML 2025 Table 1 onto distinct tracks.
- **FC vs. Prompt trade-off:** Section 5.1 documents that Prompt mode incurs over 3x more parsing errors than FC mode (412.93 vs. 182.5 across 4,251 entries), yet FC structural constraints cause more call-count mistakes on complex multi-function calls (77.5 vs. 21), explaining why `Gemini-3-Pro-Preview` scores higher in Prompt mode (72.51%) than FC mode (68.14%) on live V4.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official live BFCL V4 leaderboard (data_overall.csv, 109 models, verified 2026-12-05), reporting Overall Acc alongside Non-Live AST, Live, Multi-Turn, Web Search, and Memory sub-scores (%).

| System / Model | Overall (%) | Non-Live (%) | Live (%) | Multi-Turn (%) | Web Search (%) | Memory (%) |
|---|---|---|---|---|---|---|
| Claude-Opus-4-5-20251101 (FC) | 77.47 | 88.58 | 79.79 | 68.38 | 84.50 | 73.76 |
| Claude-Sonnet-4-5-20250929 (FC) | 73.24 | 88.65 | 81.13 | 61.37 | 81.00 | 64.95 |
| Gemini-3-Pro-Preview (Prompt) | 72.51 | 90.65 | 83.12 | 60.75 | 80.00 | 61.72 |
| GLM-4.6 (FC thinking) | 72.38 | 87.56 | 80.90 | 68.00 | 77.50 | 55.70 |
| Grok-4-1-fast-reasoning (FC) | 69.57 | 88.27 | 78.46 | 58.87 | 82.50 | 53.98 |
| Claude-Haiku-4-5-20251001 (FC) | 68.70 | 86.50 | 78.68 | 53.62 | 83.50 | 54.41 |
| Gemini-3-Pro-Preview (FC) | 68.14 | 85.75 | 81.72 | 63.12 | 68.50 | 54.84 |
| o3-2025-04-16 (Prompt) | 63.05 | 81.94 | 73.21 | 62.25 | 50.50 | 51.83 |
| GPT-5.2-2025-12-11 (FC) | 55.87 | 81.85 | 70.39 | 28.12 | 75.50 | 45.81 |
| xLAM-2-32b-fc-r (FC) | 54.66 | 89.60 | 75.50 | 69.50 | 25.50 | 20.86 |

Source: [data_overall.csv (BFCL V4 Live Leaderboard, verified 2026-12-05)](https://gorilla.cs.berkeley.edu/leaderboard.html).

- **What the live comparison supports:** As of 2026-12-05, `Claude-Opus-4-5-20251101 (FC)` leads live BFCL V4 at **77.47%**, ahead of `Claude-Sonnet-4-5` (73.24%), `Gemini-3-Pro-Preview (Prompt)` (72.51%), and open-weight leader `GLM-4.6 (FC thinking)` (72.38%). Sub-category breakdowns reveal a stark capability cliff: top models already reach 87%–90% on Non-Live AST and 78%–83% on Live queries, yet fall to 53%–68% on stateful Multi-Turn (with `GPT-5.2 (FC)` dropping to 28.12%) and 45%–73% on Memory (e.g., `o3` 51.83%, `GPT-5.2` 45.81%).
- **Specialization gap between V3 and V4:** On the isolated V3 Multi-Turn track (800 tasks), Salesforce's function-calling specialist `xLAM-2-70b-fc-r` tops all models at **77.38%** (`xLAM-2-32b-fc-r` 69.50%), outscoring `Claude-Opus-4-5` (68.38%). Yet on full V4 Overall, `xLAM-2-32b` drops to 54.66% due to weak Web Search (25.50%) and Memory (20.86%), proving that narrow function-calling SFT does not generalize automatically to agentic workflows.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

BFCL V4 remains the gold-standard deterministic function-calling benchmark, yet its scores measure standardized single-agent API invocation rather than open-ended enterprise compliance or adversarial security.

- **Limitations & confounders:** First, **cross-version apples-to-oranges reporting**—vendor model cards frequently cite legacy V2/V3 totals or single-turn AST subsets, obscuring V4 multi-turn and memory weaknesses. Second, **mode and format sensitivity**—switching FC vs. Prompt mode or perturbing tool-schema formatting shifts scores by 4–10 pp. Third, **scripted mock environments**—V3 multi-turn relies on fixed turn scripts rather than dynamic user simulators, omitting conversational policy negotiation, real multi-server MCP orchestration, and untrusted-input attacks. Fourth, V4 Web Search depends on live search results subject to temporal drift.
- **Remaining gap & next control:** Comprehensive tool-use evaluation must pair BFCL with policy-constrained user dialogues (τ-bench / τ²-Bench), code-intensive multi-app worlds (AppWorld), live MCP orchestration (MCP-Universe / MCP-Bench), and prompt-injection stress tests (AgentDojo).
<!-- EVIDENCE:limitations:END -->
