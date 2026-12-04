# StreamDR

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-11-30` · [Original source](https://arxiv.org/abs/2611.41405v1)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](streamdr.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/streamdr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Evaluates causal streaming-video deep research combining live visual streams with external web and reverse-image search across 522 videos and 1,029 trigger points, scoring correctness and response timing. |
| **Evaluation Facets** | `Iterative agentic search` · `Live and evolving corpora` · `Multimodal retrieval` · `Web and live search` · `Multimodal and GUI` · `Answer quality` · `Trajectory quality` · `Efficiency and cost` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.41405v1) · [💻 Code](https://github.com/DuowenC/StreamDR) · [📊 Results JSON](../data/results/streamdr.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/519338a1f391c9b6342386b0bacee93eb7663764) |
| **Related Benchmarks** | [CruxSearch](cruxsearch.en.md) · [InSite-Bench](insite-bench.en.md) · [MERRIN](merrin.en.md) · [MC-Search](mc-search.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/streamdr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/streamdr-light.svg" />
  <img alt="StreamDR primary-track score comparison chart (Overall Accuracy (%))" src="../assets/charts/streamdr-light.svg" width="100%" />
</picture>

<sub>Overall Accuracy (%) · 10 recorded entries · 8 backbone models · Best recorded: 50.3% (StreamDR-Live / Qwen3.8-Omni-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/streamdr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary streaming deep-research task formulation, four temporal scenarios and tool contract, main results Tables 3–5, and Appendix A statistics, and checked the official repository link. No experiment reproduction.

[arXiv:2611.41405v1](https://arxiv.org/html/2611.41405v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

StreamDR benchmarks multimodal deep research over causal streaming video across 522 manually annotated videos and 1,029 trigger points, requiring assistants to decide when to stay silent, when to invoke external search, and when to respond.

- **Measurement object & construction:** Four temporal scenarios (seven sub-tasks plus Unanswerable) partition requests by the timing between query and evidence: (1) **Backward Grounding** (ENR/APR/STG: locating past entities, actions, or overlooked regions before searching externally); (2) **Forward Triggering** (STT/CMO: responding once or continually whenever future frames match a standing instruction); (3) **Cross-Time Tracking** (DFR/CTC: researching targets once later clues suffice or tracking new targets against history); and (4) **Unanswerable** (abstaining when clues remain insufficient even with deep research).
- **Compared to prior benchmarks:** Compared to offline video deep-research suites (VideoDR, VideoDR-Bench) or in-video streaming QA (StreamingBench, OVO-Bench), StreamDR unifies causal streaming, repeated proactive triggers, live web/image search tools, and tool-timing evaluation. The companion `StreamDR-Live` observer+researcher architecture is a proposed method rather than the benchmark itself.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All models share six research tools and a frame-level output contract, but closed-source models omit inference latency while open models run under real-time constraints.

- **Evaluation protocol & controls:** Agents receive six function-calling tools (`text_search` via Google, `reverse_image_search` via Google Lens, `web_fetch`, `ocr`, `crop`, and `recall_frames`) bounded to 10 tool calls, six replies, and roughly 60 seconds per research episode. Evaluation tracks overall accuracy (combining correctness and trigger timing), deep-research rate (DR), trigger/research latencies (`L_trig`, `L_res`), and false alarms (FA).
- **Real-time latency boundary:** Closed-source rows (`GPT-6-Luna †`, `Qwen3.8-Omni-Flash †`) run without accounting for inference latency, whereas `Qwen3.8-27B` and all five native streaming models run in real time; cross-tier numbers therefore reflect different latency constraints.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Overall Accuracy (%) across all 522 streaming videos and 1,029 trigger points in StreamDR, scoring both answer correctness and response timing; † closed-source models run without accounting for inference latency, whereas open models run in real time.

| Method / Model | Group | Overall (%) | Unans. (%) |
|---|---|---|---|
| StreamDR-Live · Qwen3.8-Omni-Flash † | StreamDR-Live (latency-exempt) | 50.3 | 89.6 |
| Turn-based MLLM · GPT-6-Luna † | Turn-based MLLM (latency-exempt) | 44.6 | 93.1 |
| Turn-based MLLM · Qwen3.8-Omni-Flash † | Turn-based MLLM (latency-exempt) | 43.0 | 58.3 |
| StreamDR-Live · Qwen3.8-27B | StreamDR-Live (real-time) | 34.0 | 57.6 |
| Turn-based MLLM · Qwen3.8-27B | Turn-based MLLM (real-time) | 30.6 | 63.2 |
| Streaming · JoyAI-VL-Interaction (8B) | Streaming video model (real-time) | 11.0 | 25.0 |
| Streaming · AURA (8B) | Streaming video model (real-time) | 9.5 | 8.3 |
| Streaming · MiniCPM-o 4.5 (9B) | Streaming video model (real-time) | 9.3 | 25.0 |
| Streaming · OneStreamer-4B | Streaming video model (real-time) | 5.1 | 0.0 |
| Streaming · MMDuet2 (3B) | Streaming video model (real-time) | 4.4 | 4.2 |

Native streaming video models reach only 4.4%–11.0% overall accuracy and rarely invoke deep research at all (Table 4 DR rates of 0.0%–1.4% for four of five models). Even with the authors' asynchronous `StreamDR-Live` architecture and latency exemption, `Qwen3.8-Omni-Flash †` reaches 50.3% (34.0% real-time for `StreamDR-Live · Qwen3.8-27B`). Table 5 ablations drop `Qwen3.8-27B` to 2.9% without video input, confirming genuine joint dependence on the live stream and external search.

[arXiv:2611.41405v1](https://arxiv.org/html/2611.41405v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Live-web search drift, latency-exempt closed-model evaluation, and method–benchmark co-design constrain interpretation of current scores.

- **Limitations & confounders:** Live Google and Google Lens search responses drift over time, affecting strict reproducibility; closed models (†) ignore inference latency while open models run in real time; native streaming baselines (3B–9B) are far smaller than frontier turn-based MLLMs; and `StreamDR-Live` is co-authored with the benchmark.
- **Remaining gap & next control:** Future controls should evaluate larger native streaming models and independent asynchronous harnesses under matched real-time latency budgets and cached/snapshot retrieval backends, reporting accuracy alongside false-alarm (FA) Pareto curves.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.41405v1](https://arxiv.org/html/2611.41405v1) · [Official repository](https://github.com/DuowenC/StreamDR)
