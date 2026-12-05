# ComplexFuncBench: Long-Context Multi-Step Constrained Function Calling Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-01-17` · [Original source](https://arxiv.org/html/2501.10132)<br>
> **Claude-3.5-Sonnet — Overall Success: 61.00%** (Call Acc 79.27% / Cross 57.00%); **GPT-4o — Overall Success: 60.50%** (Call Acc 80.55% / Cross 42.75%); **GLM-4-Long — Overall Success: 57.10%** (Call Acc 76.35% / Cross 40.50%)<br>
> <sub>Paper Table 2, Overall Task Success (%) across 12 128K-context models on 1,000 samples under greedy decoding (max_tokens=2048). <em>Evaluation consumes verbose live travel API payloads and uses GPT-4o for response completeness/correctness (0–2); the Llama-3.1 series suffers severe long-context function-calling collapse (0.10%–4.00%).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](complexfuncbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/complexfuncbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · ↗ Transition · `2025-01-17` |
| **Core Focus** | Benchmarks multi-step constrained function calling under 128K long contexts across 1,000 real-API samples in 5 travel-booking domains (Hotels, Flights, Car Rental, Attraction, Cross-domain), requiring parameter value reasoning, long opaque-token extraction, and ComplexEval automatic evaluation. |
| **Evaluation Facets** | `Function and API calling` · `Multi-step API composition` · `Documents and corpora` · `Web and live search` · `Answer quality` · `Execution success` · `Trajectory quality` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2501.10132) · [💻 Code](https://github.com/THUDM/ComplexFuncBench) · [📊 Results JSON](../data/results/complexfuncbench.json) · [📚 Citations: 67](https://www.semanticscholar.org/paper/3898d9cd946fd5bbc4ee50ce2a71834d9e2663fd) |
| **Related Benchmarks** | [MCP-Bench](mcp-bench.en.md) · [MCP-Atlas](mcp-atlas.en.md) · [ToolBench (ToolLLM)](toolbench.en.md) · [DynamicMCPBench](dynamicmcpbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/complexfuncbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/complexfuncbench-light.svg" />
  <img alt="ComplexFuncBench primary-track score comparison chart (Overall Success (%))" src="../assets/charts/complexfuncbench-light.svg" width="100%" />
</picture>

<sub>Overall Success (%) · 24 recorded entries · 12 backbone models · Best recorded: 61% (Native FC (greedy) / Claude 3.5 Sonnet) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/complexfuncbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper data curation, 13 complex parameter types, ComplexEval automatic pipeline, Tables 1–5, and Appendix B settings; verified the official GitHub repository responds online. No experiment reproduction.

[arXiv:2501.10132](https://arxiv.org/html/2501.10132) · [Official code](https://github.com/THUDM/ComplexFuncBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Developed by Tsinghua THUDM, ComplexFuncBench targets a production bottleneck largely missing from short synthetic suites: **128K-token verbose real API responses, implicit constraint reasoning, and exact filling of long opaque parameters across multi-step chains**.

- **Five travel domains & 1,000 curated samples:** Interacting with real travel-booking APIs across **Hotels (150), Flights (150), Car Rental (150), Attraction (150), and Cross-domain (400)** (Table 3: avg 3.26 steps, 5.07 calls), tasks require extracting long Base64 `token`, `key`, `slug`, and `id` strings, assembling multi-leg `legs` arrays, and querying filter schemas to translate natural-language constraints into opaque codes like `facility::433` (Table 4).
- **ComplexEval automatic pipeline:** Because live responses vary, ComplexEval performs dynamic golden-call updating alongside exact and LLM-assisted argument matching to report end-to-end Overall Success and step-level Call Accuracy, plus GPT-4o final-response Completeness and Correctness (0–2).
- **Compared to prior benchmarks:** ComplexFuncBench bridged static AST benchmarks (early BFCL) and modern multi-server MCP benchmarks (MCP-Universe) by demonstrating how massive JSON tool outputs degrade multi-step argument fidelity.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Table 2 evaluates 12 128K-context models (5 proprietary: `Claude-3.5-Sonnet/Haiku`, `GPT-4o`, `GPT-4-Turbo`, `GLM-4-Long`; 7 open-weight: `Qwen2.5-7B/72B`, `GLM-4-9B`, `Mistral Large 2`, `Llama-3.1-8B/70B/405B`) under uniform greedy decoding (`max_tokens=2048`, `tool_choice='auto'`).

- **Single-domain vs. cross-domain stress:** The 400 Cross-domain tasks average 3.50 steps and 6.00 calls (e.g., checking actual arrival airport before scheduling airport taxi and nearby hotel), acting as the sharpest discriminator among top models.
- **Dual-track metric separation:** End-to-end Overall Success (%) sits on the primary track while step-level Call Accuracy (%) is tracked separately so ~80% per-step accuracy does not obscure compounding chain failures.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Overall Success (%), step-level Call Acc (%), 400-sample Cross-domain Success (%), and GPT-4o response Correctness (0–2) across 12 128K-context models.

| System / Model | Overall Success (%) | Call Acc (%) | Cross Success (%) | Correctness (0–2) |
|---|---|---|---|---|
| Claude-3.5-Sonnet | 61.00 | 79.27 | 57.00 | 1.85 |
| GPT-4o | 60.50 | 80.55 | 42.75 | 1.75 |
| GLM-4-Long | 57.10 | 76.35 | 40.50 | 1.74 |
| GPT-4-Turbo | 49.50 | 71.38 | 41.75 | 1.81 |
| Claude-3.5-Haiku | 45.80 | 69.50 | 38.00 | 1.71 |
| Qwen2.5-72B | 40.10 | 58.32 | 31.50 | 1.75 |
| Mistral Large 2 | 20.10 | 48.78 | 10.50 | 1.00 |
| GLM-4-9B | 9.40 | 27.97 | 2.00 | 1.03 |
| Qwen2.5-7B | 5.00 | 18.19 | 4.50 | 1.47 |
| Llama-3.1-405B | 4.00 | 11.87 | 1.00 | 0.30 |
| Llama-3.1-70B | 2.70 | 8.17 | 1.50 | 0.36 |
| Llama-3.1-8B | 0.10 | 1.34 | 0.00 | 0.09 |

Source: [Table 2](https://arxiv.org/html/2501.10132).

- **What the comparison supports:** `Claude-3.5-Sonnet` leads Overall Success at **61.00%**, edging out `GPT-4o` (**60.50%**) and `GLM-4-Long` (**57.10%**). Sub-scores reveal a striking split: `GPT-4o` leads all single domains (e.g., Hotels 70.00%, Attraction 82.00%) and step-level Call Acc (**80.55%** vs. 79.27%), yet drops to **42.75%** on Cross-domain tasks—trailing `Claude-3.5-Sonnet` (**57.00%**) by over 14 points.
- **Open-weight long-context breakdown:** Among open models, only `Qwen2.5-72B` (**40.10%**) and `Mistral Large 2` (**20.10%**) remain competitive; sub-10B models fall below 10%, and the entire `Llama-3.1` family collapses under 128K multi-step tool calling (`405B` 4.00%, `70B` 2.70%, `8B` 0.10%).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

ComplexFuncBench sharply diagnosed long-payload multi-step function-calling failure modes, yet its single vertical and live-API reliance constrain broad generalization.

- **Limitations & confounders:** First, **single travel-booking vertical**—all 1,000 samples come from Booking-style APIs rather than diverse enterprise or code workflows. Second, **live API temporal drift**—third-party availability and endpoint changes threaten long-term exact reproducibility despite golden-call updating. Third, **GPT-4o judge dependence** for fuzzy step matching and final response scoring introduces potential self-preference. Fourth, **static Jan 2025 snapshot** without a live leaderboard for 2025–2026 reasoning models.
- **Remaining gap & next control:** Extending long-context tool grounding across heterogeneous multi-server ecosystems with execution-based evaluators is directly tackled by **MCP-Universe** and **MCP-Bench**.
<!-- EVIDENCE:limitations:END -->
