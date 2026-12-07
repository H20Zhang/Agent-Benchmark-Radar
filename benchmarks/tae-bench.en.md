# TAE-Bench: Beyond Task Success — A Tool-Use Agent Efficiency Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-28` · [Original source](https://arxiv.org/html/2611.38972v1)<br>
> **GPT-6 Astra / Kimi-K3.1-Pro — Strategy Reasoning Acc (43 tasks): 65.1%** (tied best (52.4% vs. 33.9% EIR; 934K vs. 4.85M tok)); **GPT-6.1 Sol — Strategy Reasoning EIR: 60.6%** (best Strategy EIR (51.2% Strategy / 93.2% Routine Acc))<br>
> <sub>Table 1 (all 191 tasks across 27 models under unified OpenCode + 27-tool MCP harness, deterministic checkers + 11,846-node evidence-graph attribution). <em>Top models converge at 93.2% on the 148 Routine tasks while diverging sharply on the 43 Strategic tasks and EIR efficiency; logged token definitions vary across providers.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](tae-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/tae-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-11-28` |
| **Core Focus** | Evaluates both final correctness and evidence-acquisition efficiency (Effective Interaction Rate, EIR) across 191 multimodal long-horizon tool-use tasks (148 routine, 43 strategic) equipped with 11,846-node human-constructed evidence graphs under a unified OpenCode + 27-tool MCP harness. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Workplace automation` · `Multi-step API composition` · `Documents and corpora` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.38972v1) · [💻 Code](https://github.com/SeerRay-Lab/TAE-Bench) · [📦 Data](https://huggingface.co/datasets/SeerRay-Lab/TAE-Bench) · [🌐 Project](https://huggingface.co/spaces/SeerRay-Lab/TAE-Bench) · [🏆 Leaderboard](https://seerray-lab.github.io/TAE-Bench/) · [📊 Results JSON](../data/results/tae-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/34707f942aad53c6f0e85e138da68f2ca0bc7044) |
| **Related Benchmarks** | [MCP-Bench](mcp-bench.en.md) · [MS-Eval](ms-eval.en.md) · [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [MCP-Universe](mcp-universe.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tae-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tae-bench-light.svg" />
  <img alt="TAE-Bench primary-track score comparison chart (Strategy Reasoning Acc (%))" src="../assets/charts/tae-bench-light.svg" width="100%" />
</picture>

<sub>Strategy Reasoning Acc (%) · 41 recorded entries · 27 backbone models · Best recorded: 65.1% (OpenCode + 27 MCP Tools / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/tae-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, unified OpenCode + 27-tool MCP harness, 191 multimodal long-horizon tasks and human-constructed evidence graphs (11,846 nodes / 25,738 support edges), Effective Interaction Rate (EIR) attribution algorithm, full 27-model evaluation (Tables 1–7, Sections 11–13), and release provenance; verified the official GitHub repo, HuggingFace dataset/Space, and live leaderboard respond online. No experiment reproduction.

[arXiv:2611.38972v1](https://arxiv.org/html/2611.38972v1) · [Official code](https://github.com/SeerRay-Lab/TAE-Bench) · [Official leaderboard](https://seerray-lab.github.io/TAE-Bench/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

TAE-Bench shifts long-horizon multimodal tool-use evaluation from final-answer accuracy or raw call counts alone to process-level evidence attribution: using human-constructed evidence graphs to measure which external tool calls acquire or prepare task-relevant evidence versus redundant, repeated, or failed work across alternative valid strategies.

- **Unified OpenCode + 27 general-purpose MCP tools:** All 27 models run inside a pinned `opencode 1.18.31` harness with native tools disabled so every action passes through one 27-tool MCP catalog covering files, documents/spreadsheets, image inspection, OCR (RapidOCR), object detection (Grounding DINO), chart extraction (DePlot), speech transcription (Whisper large-v3-turbo), audio beat analysis, local retrieval (BGE-M3), and Python/shell execution.
- **191 long-horizon tasks and 11,846-node evidence graphs:** Spanning finance, science, engineering, software, transport, media, and forensics (85 augmented existing tasks + 106 newly authored tasks, ~$12,000 construction cost), the suite separates **Long-horizon Routine Execution (148 tasks)** from **Long-horizon Strategy Reasoning (43 tasks)**. Independent human end-to-end solutions populate reviewed evidence graphs (11,846 nodes, 25,738 support edges) whose executable predicates credit both direct first-time evidence acquisition and causal preparatory calls across valid alternative routes.
- **Compared to prior benchmarks:** Unlike final-outcome suites such as GAIA, MCP-Bench, and MCP-Universe or single-trajectory step matchers, TAE-Bench pairs deterministic deliverable checkers with multi-path evidence-graph attribution (`EIR = U / T`, Steps, calls-per-round `C/T`, and logged Tokens) across 27 frontier models.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The main benchmark evaluates 27 frontier models (16 closed-weight, 11 open-weight families) on all 191 tasks (148 routine, 43 strategic), totaling 5,157 fixed-rule selected runs (194,357 non-submit calls and 165,033 generation rounds) without cherry-picking best attempts.

- **Two-regime five-metric reporting plus shared-success pairing:** Table 1 separates Strategy Reasoning (43 tasks) and Routine Execution (148 tasks), reporting binary zero-partial-credit Accuracy (Acc), Effective Interaction Rate on solved runs (EIR), mean Steps, calls-per-round (`C/T`), and five-component logged Tokens across all runs. Tables 2 and 5 control for task-difficulty selection bias by comparing call counts and EIR strictly on jointly solved task intersections (`P_M`).
- **Round-driven token scaling and accounting transparency:** Leave-one-out fits (Section 11.4) show generation rounds predict logged token usage far better than raw call counts (median `R^2 = 0.935` vs. `0.790`), while failed runs take 2.08× as many median rounds as successes; provider-specific token accounting is logged transparently without conflating it with physical FLOPs or dollar price.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: Leading models among all 27 evaluated systems on Long-horizon Strategy Reasoning (43 tasks) and Long-horizon Routine Execution (148 tasks): Accuracy (%), Effective Interaction Rate (EIR %), mean Steps, across the unified OpenCode + 27-tool MCP harness.

| System / Model | Strategy Acc (%) | Strategy EIR (%) | Strategy Steps | Routine Acc (%) | Routine EIR (%) | Routine Steps |
|---|---|---|---|---|---|---|
| GPT-6 Astra | 65.1 | 52.4 | 26.2 | 93.2 | 81.8 | 14.7 |
| Kimi-K3.1-Pro | 65.1 | 33.9 | 62.4 | 90.5 | 50.7 | 32.9 |
| GPT-6.1 Terra | 60.5 | 50.2 | 24.8 | 93.2 | 72.1 | 18.6 |
| Claude Opus 5.5 | 60.5 | 46.2 | 34.2 | 87.8 | 75.6 | 17.8 |
| Claude Opus 5 | 53.5 | 36.9 | 51.6 | 87.2 | 64.6 | 23.8 |
| GPT-6.1 Sol | 51.2 | 60.6 | 23.9 | 93.2 | 79.9 | 14.9 |
| Qwen4-Max | 46.5 | 44.6 | 57.1 | 87.8 | 57.2 | 29.4 |
| Claude Sonnet 5.5 | 41.9 | 54.6 | 22.6 | 66.9 | 74.1 | 15.7 |
| DeepSeek-V4.1-Flash | 41.9 | 22.3 | 92.7 | 81.1 | 37.1 | 50.8 |
| Qwen3.8-Max | 41.9 | 36.1 | 64.3 | 79.7 | 53.8 | 30.5 |
| Gemini-4-Argon | 39.5 | 54.9 | 21.2 | 83.8 | 66.1 | 21.1 |
| Hunyuan hy4 | 39.5 | 30.6 | 59.8 | 80.4 | 44.5 | 40.8 |

Source: [Table 1; Tables 2, 5, and 6](https://arxiv.org/html/2611.38972v1).

- **What the comparison supports:** Strategy reasoning cleanly separates models that already converge on routine execution: `GPT-6 Astra`, `GPT-6.1 Terra`, and `GPT-6.1 Sol` all tie at 93.2% (138/148) Routine Acc yet split from 65.1% down to 51.2% on Strategy Acc. Crucially, open-weight leader `Kimi-K3.1-Pro` matches `GPT-6 Astra` at 65.1% Strategy Acc while expending 62.4 steps and 4.85M tokens (33.9% EIR) versus Astra's 26.2 steps and 934K tokens (52.4% EIR).
- **Efficiency divergence and call organization:** `GPT-6.1 Sol` (60.6%) and `Gemini-4-Argon` (54.9%) achieve the highest Strategy EIR, whereas open-weight families span just 22.3%–39.6% (e.g., `DeepSeek-V4.1-Flash` consumes 92.7 steps and 12.58M tokens at 22.3% EIR). Within-family upgrades cut unmatched calls on shared successes (Table 2: `Gemini-4-Argon` saves 19.52 calls and adds +28.91 pp EIR over `Gemini-3.8-Flash` across 105 shared tasks), and 25/27 models shift toward sequential single-call rounds on strategy tasks (median C/T 1.31 to 1.04).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These results capture operational interaction efficiency inside one fixed harness with finite human-authored evidence graphs, and do not prove causal evidence comprehension or generalize directly to live networked APIs with concurrent state drift.

- **Limitations & confounders:** First, finite evidence graphs can leave genuinely useful exploratory calls uncredited, and predicate matching is operational rather than causal (agents can retrieve valid evidence yet misbind it, Figure 17). Second, the Strategy Reasoning split has 43 tasks with one selected run per model, leaving non-trivial task-sampling variance. Third, logged five-component token totals reflect provider-specific cache/reasoning accounting rather than normalized physical compute or cost, and `C/T` measures emitted call density rather than true wall-clock concurrency.
- **Remaining gap & next control:** Future work should expand the strategic split with multi-run uncertainty intervals, run causal within-model interventions varying material grouping and per-round call limits, and extend evidence-graph attribution to stateful write-heavy workflows.
<!-- EVIDENCE:limitations:END -->
