# AssistantBench: Realistic & Time-Consuming Open-Web Assistant Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-07-22` · [Original source](https://arxiv.org/html/2407.15711)<br>
> **SPA → CB / Claude 3.5 Sonnet — Test Accuracy: 26.4%** (Table 7 best ensemble (pure SPA 12.9%)); **SPA → CB / GPT-4 Turbo — Test Accuracy: 25.2%** (Table 1 best ensemble (pure SPA 11.1%)); **SeeAct / GPT-4 Turbo — Test Accuracy: 4.1%** (baseline web agent)<br>
> <sub>Paper Tables 1 and 7, Accuracy (%) on the 181-task hidden Test split across closed-book LMs, retrieval-augmented LMs, web agents (SeeAct, SPA), and closed-book fallback ensembles. <em>Princeton HAL leaderboard scores (o3 Medium 38.81%) evaluate only the 33-task public Validation split and must never be pooled with the 181-task private Test split.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](assistantbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/assistantbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · ↗ Transition · `2024-07-22` |
| **Core Focus** | Evaluates web and search-tool agents on 214 realistic, time-consuming open-web tasks (33 public validation + 181 hidden-answer test) spanning 258+ websites and 525+ pages with structured string/number/JSON automatic scoring. |
| **Evaluation Facets** | `Function and API calling` · `Workplace automation` · `Web and live search` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2407.15711) · [💻 Code](https://github.com/oriyor/assistantbench) · [📦 Data](https://huggingface.co/datasets/AssistantBench/AssistantBench) · [🌐 Project](https://assistantbench.github.io/) · [🏆 Leaderboard](https://huggingface.co/spaces/AssistantBench/leaderboard) · [📊 Results JSON](../data/results/assistantbench.json) · [📚 Citations: 206](https://www.semanticscholar.org/paper/2026c795a2c0ea07d860bc01843c01f02ed16faf) |
| **Related Benchmarks** | [GAIA](gaia.en.md) · [MCP-Universe](mcp-universe.en.md) · [MCP-Bench](mcp-bench.en.md) · [AppWorld](appworld.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/assistantbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/assistantbench-light.svg" />
  <img alt="AssistantBench primary-track score comparison chart (Test Accuracy (%))" src="../assets/charts/assistantbench-light.svg" width="100%" />
</picture>

<sub>Test Accuracy (%) · 20 recorded entries · 10 backbone models · Best recorded: 26.4% (SPA → Closed-book / Claude 3.5 Sonnet) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/assistantbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, task collection and typed automatic scoring design, Tables 1–12, and Section 9 Limitations; verified the official site, HuggingFace leaderboard, and Princeton HAL third-party validation audit (15 models). No experiment reproduction.

[arXiv:2407.15711](https://arxiv.org/html/2407.15711) · [Official project site](https://assistantbench.github.io/) · [Princeton HAL Validation Audit (verified 2026-12-05)](https://hal.cs.princeton.edu/assistantbench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

AssistantBench (Tel Aviv University, UPenn, AI2, UW, and Princeton) targets **realistic, time-consuming open-web research tasks** that take humans several minutes across multiple commercial websites, forming an essential transition benchmark toward real-world assistant workflows.

- **214 multi-site verifiable tasks:** The dataset comprises **33** public Validation tasks and **181** hidden-answer Test tasks (9 Easy, 56 Medium, 116 Hard) spanning 525+ web pages across 258+ real domains (real-estate listings, local maps/hours, streaming ratings, shipping rates, ETF returns), filtered for temporal stability and paired with verification URLs.
- **Typed judge-free scorer & precision decoupling:** An automated evaluator handles strings (word F1 + list alignment), numbers (order-of-magnitude partial credit), and JSON dictionaries without LLM judges, reporting Accuracy alongside Answer Rate, Precision, and Exact Match (EM) to expose closed-book guessing.
- **Compared to prior benchmarks:** Moving beyond single-site or self-hosted web benchmarks (Mind2Web, WebArena) and trivia-like fact lookups, AssistantBench highlights the severe navigation, grounding, and monetary cost bottlenecks ($2.472/task for SPA vs. $0.007 for closed-book) of realistic open-web synthesis.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Experiments on the 181-task hidden Test split evaluate four paradigms—closed-book LMs (CB-Inst/1S), search retrieval-augmented LMs (RALM), interactive web agents (SeeAct and the authors' See-Plan-Act agent SPA), and web-agent-with-closed-book fallback ensembles (→CB)—across both `GPT-4 Turbo` (Table 1) and `Claude 3.5 Sonnet` (Table 7).

- **Strict separation of 181-task Test vs. 33-task HAL Validation:** Because the official HF leaderboard submission dataset is private while Princeton HAL (`hal.cs.princeton.edu/assistantbench`) reproduces 15 modern reasoning models under `Browser-Use` specifically on the **33-task public Validation split**, we keep the 181-task Test split as the primary track and isolate HAL's 33-task Validation audit onto a dedicated secondary track.
- **Error breakdown protocol:** Table 4 attributes web-agent failures primarily to navigation errors (36.7% SPA / 63.6% SeeAct), UI grounding (23.3% / 18.2%), and technical/bot-blocking issues (16.7% / 9.1%), while 80% of RALM errors stem from retrieval failures (38.5% requiring interactive web tools like maps).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Paper Table 1 (GPT-4 Turbo) and Table 7 (Claude 3.5 Sonnet): Accuracy, Answer Rate (%), Precision, and Exact Match (EM) on the 181-task hidden AssistantBench Test split.

| System / Model | Accuracy (%) | Answer Rate (%) | Precision (%) | EM (%) |
|---|---|---|---|---|
| SPA → CB (Claude 3.5 Sonnet) | 26.4 | 81.8 | 32.2 | 13.8 |
| SPA → CB (GPT-4 Turbo) | 25.2 | 91.7 | 27.5 | 9.9 |
| SeeAct → CB (GPT-4 Turbo) | 23.4 | 89.5 | 26.1 | 9.4 |
| RALM-Inst → CB (Claude 3.5 Sonnet) | 22.5 | 79.6 | 28.3 | 8.3 |
| Closed-book 1-shot (GPT-4 Turbo) | 22.2 | 89.5 | 24.8 | 8.3 |
| Closed-book 1-shot (Claude 3.5 Sonnet) | 21.9 | 76.2 | 28.8 | 6.6 |
| SPA web agent (Claude 3.5 Sonnet) | 12.9 | 34.3 | 37.7 | 8.8 |
| SPA web agent (GPT-4 Turbo) | 11.1 | 35.9 | 30.9 | 5.5 |
| SeeAct web agent (GPT-4 Turbo) | 4.1 | 15.5 | 26.3 | 2.2 |
| SeeAct web agent (Claude 3.5 Sonnet) | 2.2 | 13.8 | 15.8 | 1.7 |

Source: [Table 1 (GPT-4 Turbo) & Table 7 (Claude 3.5 Sonnet)](https://arxiv.org/html/2407.15711).

- **What the Test comparison supports:** Across the 181 hidden Test tasks, no 2024 baseline exceeded **26.4%** Accuracy. Pure web agents lagged far behind even 1-shot closed-book LMs (`SeeAct` 4.1% / 2.2% and `SPA` 11.1% / 12.9% vs. `CB-1S` 22.2% / 21.9%), although `SPA` achieved higher precision when answering (37.7% vs. 28.8%). Combining web execution with closed-book fallback (`SPA → CB`) reached **26.4%** on `Claude 3.5 Sonnet` (13.8% EM) and **25.2%** on `GPT-4 Turbo` (only 12.4% on the 116 Hard tasks).
- **2025 frontier Browser-Use audit on HAL Validation (33 tasks):** On Princeton HAL's separate 33-task Validation track, `Browser-Use + o3 Medium` leads at **38.81%** ($15.15 total cost), followed by `GPT-5 Medium` at **35.23%** ($41.69) and `o4-mini Low` at **28.05%** ($9.22), whereas `Claude Opus 4.1 High` spent **$779.72** for just 13.75%—confirming AssistantBench remains a tough, unsolved Frontier (<50%) benchmark.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

AssistantBench exposes enduring open-web navigation bottlenecks, yet its live-web dependency and tiny public validation split require strict temporal and split hygiene.

- **Limitations & confounders:** First, **live-site bot blocking & web drift**—commercial websites tighten CAPTCHAs and alter layouts over time, injecting technical failures (already 16.7% for SPA) that confound cross-date model comparisons. Second, **small 33-task public validation split**—HAL third-party results carry >3 pp per-task variance and public ground-truth exposure. Third, **read-only static scope**—Section 9 notes that volatile real-time queries and transactional write actions were excluded to preserve automated verifiability.
- **Remaining gap & next control:** Future open-web evaluations need reproducible archived-web mirrors or continuously refreshed dynamic ground truth paired with tool/MCP orchestration (MCP-Universe) and stateful write-action verification.
<!-- EVIDENCE:limitations:END -->
