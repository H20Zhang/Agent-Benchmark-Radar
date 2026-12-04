# InSite-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.02456v1)<br>
> **Claude Code · DS-V4.1-Flash — Overall Judge Accuracy: 87.53%** (highest Judge & EM (76.43% EM, $82.10 total cost)); **Codex · GPT-6.1-Sol — Overall Judge Accuracy: 86.41%** (highest in Codex group (71.07% EM, 80.51% on Spatial & 3D))<br>
> <sub>Table 1: all 802 InSite-Bench tasks across 145 real-world websites in 4 categories inside All-in-One Sandbox (web search disabled; Bash + Web Fetch + browser-use enabled), scored by Exact Match and GPT-5.6-Terra (high) LLM judge. <em>Table 1 runs OpenAI models in Codex and other models in Claude Code (Table 4 shows up to 9.25 pp harness spread), and tasks run against live third-party websites.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](insite-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/insite-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | Decouples post-discovery multimodal evidence acquisition from web search across 802 tasks on 145 real-world websites by giving agents a starting URL and site boundary. |
| **Evaluation Facets** | `Iterative agentic search` · `Multimodal retrieval` · `Trajectory diagnosis` · `Web and live search` · `Multimodal and GUI` · `Answer quality` · `Retrieval quality` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.02456v1) · [📦 Data](https://huggingface.co/datasets/John1208/InSite-Bench) · [📊 Results JSON](../data/results/insite-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/c1d1f7388d4015c7a565899668d97491dddd189e) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [StreamDR](streamdr.en.md) · [CruxSearch](cruxsearch.en.md) · [MERRIN](merrin.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/insite-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/insite-bench-light.svg" />
  <img alt="InSite-Bench primary-track score comparison chart (Overall Judge (%))" src="../assets/charts/insite-bench-light.svg" width="100%" />
</picture>

<sub>Overall Judge (%) · 30 recorded entries · 15 backbone models · Best recorded: 87.53% (Claude Code · DS-V4.1-Flash / DeepSeek-V4.1-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/insite-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary task definition (Section 3.1), evaluation protocol (Section 4.1), main results Table 1, tool/skill/harness/judge ablations (Tables 2–5), and Tables S1–S3, and verified the Hugging Face dataset link. No experiment reproduction.

[arXiv:2612.02456v1](https://arxiv.org/html/2612.02456v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

InSite-Bench decouples post-discovery **in-site multimodal evidence acquisition** from open-web source discovery across 802 tasks spanning 145 real-world websites.

- **Measurement object & construction:** Each task gives `(q, u_0, S)`—a question, a starting URL, and a site-level source boundary—while disabling open web search and enforcing scope hooks. Tasks span four broad categories: Data & Work (188 tasks: docs, interactive tables, dashboards, slides, PDFs), Media & Games (268 tasks: audio, video, interactive games), Spatial & 3D (118 tasks: 3D viewers, maps/street views, virtual tours, simulations such as NASA Eyes), and Info & Services (228 tasks: finance, education, sports, news, healthcare).
- **Compared to prior benchmarks:** End-to-end web-search benchmarks such as BrowseComp and SearchAuditBench conflate finding the right site with acquiring evidence inside it. InSite-Bench trajectory inspection shows agents frequently reach the right URL yet fail to inspect the decisive view, media moment, or interactive state.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All tasks execute inside a standardized All-in-One Sandbox (4 vCPU, 8 GiB RAM, 3,600-second execution limit) with Bash, Web Fetch, and `browser-use` enabled and external web search disabled, complemented by systematic tool, harness, and judge ablations (Tables 2–5).

- **Evaluation protocol & controls:** Reports both normalized Exact Match (EM) and LLM-judged accuracy using GPT-5.6-Terra at high reasoning (exact matches receive automatic credit). Table 5 verifies 97.09%–99.42% cross-judge agreement across six judge settings, and Table 2 confirms DS-V4.1-Flash scores only 26.50% Judge without tools vs. 87.75% with the full tool stack.
- **Harness & cost boundary:** Table 1 pairs 12 models with Claude Code 2.1.195 and 3 OpenAI models with Codex 0.153.4. Table 4's four-harness ablation on InSite-Bench-400 (Pi, Codex, OpenCode, Claude Code) reveals large harness sensitivity—GPT-6.1-Sol reaches 85.75% in Codex vs. 76.50% in Claude Code (+9.25 pp)—while total run costs span over 100x from $22.73 (MiMo-V2.6-Flash) to $2,474.91 (GPT-5.6-Sol).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: all 802 InSite-Bench tasks across 145 real-world websites (Data & Work 188, Media & Games 268, Spatial & 3D 118, Info & Services 228) in All-in-One Sandbox with Bash + Web Fetch + browser-use and web search disabled; Exact Match receives automatic credit and non-exact answers are judged by GPT-5.6-Terra (high), alongside total inference cost (USD).

| Agent / Model | Harness | Overall EM (%) | Overall Judge (%) | Cost (USD) |
|---|---|---|---|---|
| Claude Code · DS-V4.1-Flash | Claude Code | 76.43 | 87.53 | 82.10 |
| Codex · GPT-6.1-Sol | Codex | 71.07 | 86.41 | 353.28 |
| Claude Code · Hy4 | Claude Code | 74.94 | 85.54 | 127.45 |
| Claude Code · MiniMax M3.1 Flash | Claude Code | 65.59 | 82.17 | 117.03 |
| Claude Code · GLM-5.3-FlashX | Claude Code | 69.33 | 81.30 | 191.21 |
| Claude Code · MiMo-V2.6-Pro | Claude Code | 71.82 | 81.17 | 56.38 |
| Codex · GPT-6-Astra | Codex | 67.08 | 80.30 | 1975.25 |
| Codex · GPT-5.6-Sol | Codex | 69.45 | 78.80 | 2474.91 |
| Claude Code · MiMo-V2.6-Flash | Claude Code | 64.46 | 74.81 | 22.73 |
| Claude Code · DeepSeek-V4-Pro | Claude Code | 63.09 | 74.19 | 557.08 |
| Claude Code · Qwen3.8-flash | Claude Code | 62.97 | 74.06 | 41.54 |
| Claude Code · Qwen3.8-max | Claude Code | 64.34 | 73.32 | 349.70 |
| Claude Code · Claude Sonnet 5.5 | Claude Code | 63.72 | 71.82 | 717.43 |
| Claude Code · GLM-5.3 | Claude Code | 60.60 | 70.95 | 949.24 |
| Claude Code · Claude Haiku 5.5 | Claude Code | 51.87 | 64.59 | 247.07 |

DeepSeek-V4.1-Flash in Claude Code leads both accuracy (87.53% Judge, 76.43% EM) and cost-efficiency ($82.10 total), followed by Codex · GPT-6.1-Sol (86.41% Judge, 71.07% EM, and 80.51% EM on Spatial & 3D) and open-weight Hy4 (85.54% Judge, 74.94% EM), outperforming several far costlier proprietary setups.

[arXiv:2612.02456v1](https://arxiv.org/html/2612.02456v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

InSite-Bench sharply isolates in-site multimodal evidence acquisition and exposes stark cost–accuracy trade-offs, but live external websites and pending evaluation-code release limit reproducibility.

- **Limitations & confounders:** Tasks depend on 145 live third-party websites subject to UI changes, content drift, and access blocks; Table 1 mixes Claude Code and Codex across model families while API run dates and peak pricing vary; as of arXiv v1, only the dataset is public on Hugging Face while evaluation harness code remains pending.
- **Remaining gap & next control:** Fixing the starting URL leaves upstream source discovery untested, and permitting programmatic parsing alongside browser inspection does not isolate native visual perception from script extraction. Next controls should release the sandbox harness code, archive frozen website snapshots, and evaluate all leading models under one matched harness.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.02456v1](https://arxiv.org/html/2612.02456v1) · [Hugging Face Dataset](https://huggingface.co/datasets/John1208/InSite-Bench)
