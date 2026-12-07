# GeoSeek

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-02` · [Original source](https://arxiv.org/html/2612.03873v1)<br>
> **Claude Fable 5.2 — vIoP (×100): 43.6** (highest AI solver (60.1 Goal Progress, 82.2 Cause), still significantly trailing non-expert humans at 50.2 (paired gap +6.6, Holm p=0.0022)); **DeepSeek-V4.1-Flash — vIoP (×100): 24.6** (highest among 43 open-weight VLMs ($1,167 total cost, 65.3 images/case); median open model scores just 3.0, below the 4.7 no-search blind prior)<br>
> <sub>Table 4: all 1,019 dual-reviewed GeoSeek test cases (8 Earth-observation effects × 17 cause types across 5 live satellite sensor archives with coordinates, dates, place names, and sensor names masked), reporting hierarchical macro-averaged vIoP (×100) across 5 frontier models, 43 open-weight VLMs, and 5 non-expert human solvers. <em>Frontier models run single-pass at provider-default reasoning effort with wide cost spread ($33–$1,167); real historical events carry residual unexposed-reasoning recall risk, and the human baseline uses non-expert undergraduates rather than trained analysts.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](geoseek.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/geoseek.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-02` |
| **Core Focus** | Evaluates planetary-scale multimodal search agents on tracing 1,019 dual-reviewed Earth-observation effects back to their physical causes across 5 live satellite sensor archives using coordinate-masked tools and deterministic spatiotemporal localization (vIoP). |
| **Evaluation Facets** | `Reasoning-intensive retrieval` · `Iterative agentic search` · `Multimodal retrieval` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `Retrieval quality` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.03873v1) · [💻 Code](https://github.com/insait-institute/GeoSeek-interface) · [📊 Results JSON](../data/results/geoseek.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/90749c76eeaa4a37662ca5ce730a57bd81f1e8ba) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [MERRIN](merrin.en.md) · [CruxSearch](cruxsearch.en.md) · [InSite-Bench](insite-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/geoseek-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/geoseek-light.svg" />
  <img alt="GeoSeek primary-track score comparison chart (vIoP (×100))" src="../assets/charts/geoseek-light.svg" width="100%" />
</picture>

<sub>vIoP (×100) · 30 recorded entries · 10 backbone models · Best recorded: 43.6 (GeoSeek Agent / Claude Fable 5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/geoseek.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 7 sections of the primary paper (Sections 3–4 planetary-search formulation and 57-source causal-pair pipeline, Section 5 evaluation across 48 models and paired humans, Section 6 discussion and limitations), Appendix A.1 metric definitions, and Tables 1/3/4/5/6/9, and inspected the public GitHub repository (GeoSeek-interface) environment documentation. No experiment reproduction.

[arXiv:2612.03873v1](https://arxiv.org/html/2612.03873v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

GeoSeek defines **planetary search** as a new multimodal agentic retrieval object: given an Earth-observation effect detected from orbit (such as a smoke plume, oil slick, flood, forest loss, drifting iceberg, or shipping/road disruption) together with a start point and day, an agent must reason about where, when, and with which satellite sensor to query unindexed orbital archives to identify and localize the physical cause.

- **Measurement object & construction:** The authors harmonize 2.2 million candidate records from 57 agencies and scientific repositories through a five-stage pipeline into 10,239 verified cause–effect pairs across 8 effects and 17 physical cause types (where each link is either stated by an authoritative source or validated via held-out physical rules), then dual-review a sample on satellite imagery to produce **1,019 test cases** (728 agreed, 149 disagreed, 142 unsure). The live environment serves five public satellite sensors for any place and date since launch: MODIS (250 m daily optical since 2000), VIIRS (350 m daily optical since 2018), Landsat 8/9 (30 m optical since 2013), Sentinel-2 (10 m optical since 2015), and cloud-penetrating Sentinel-1 SAR radar (10 m since 2015).
- **Compared to prior benchmarks:** Unlike keyword-indexed text suites such as [BRIGHT](bright.en.md) and [BrowseComp](browsecomp.en.md) or web-media search benchmarks such as [CruxSearch](cruxsearch.en.md) and [InSite-Bench](insite-bench.en.md), GeoSeek operates over a continuous space-time-sensor archive that cannot be queried by keywords—requiring geographic reasoning, temporal backtracking, and sensor selection (optical resolution vs. cloud-penetrating radar)—and grades outputs with 100% deterministic geospatial-temporal metrics (`vIoP`, `Goal Progress`, `Cause Score`) with zero LLM-judge involvement.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

GeoSeek enforces a symmetric human-and-model backend, coordinate/date masking against memorization, and deterministic scoring across 48 models and paired non-expert human solvers.

- **Evaluation protocol & controls:** Every model and five computer-science undergraduates without remote-sensing training interact with the identical imagery backend using three tools (`catalogue` for sensor dates and cloud cover, `fetch` for one sensor-day rectangle spanning 2 m to 4,000 km up to 1,000 px wide, and `map` for daily footprint overlays) and the same search guide. To block event-name recall, coordinates, calendar dates, place names, basemaps, and sensor names are hidden; solvers operate solely in relative km and day offsets. Deterministic scoring comprises `Cause` (+1 right, 0 `cannot tell`, −1 wrong on multi-cause effects), headline `vIoP` (fraction of answered days where the predicted point lies inside the cause footprint with the correct cause type), and distance-sensitive `Goal Progress` (spatial-temporal closure from start to cause), hierarchically macro-averaged over cases, cause types, and 8 effects.
- **Cross-system comparison boundary:** The study evaluates 48 models (5 proprietary frontier models and 43 open-weight VLMs from 9 families, 1B–1T parameters) alongside a paired Holm-corrected bootstrap against humans over 885 events. However, frontier APIs run at provider-default reasoning effort, full-suite USD spend varies sharply ($17–$1,234), and each case is run once without multi-seed variance estimates.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4: all 1,019 dual-reviewed GeoSeek test cases (8 Earth-observation effects × 17 physical cause types across 5 live satellite sensor archives with coordinates, dates, place names, basemaps, and sensor names masked), showing the non-expert human reference, all 5 frontier proprietary models, and the top 5 open-weight VLMs; scores are hierarchically macro-averaged (×100), Cost is full-suite USD spend (API or H200 rental), and Images/Mpx are mean fetched images and megapixels per case.

| Solver | Cause | vIoP | Progress | Zero | Cost (USD) | Images | Mpx |
|---|---|---|---|---|---|---|---|
| Humans (Reference) | 87.3 | 50.2 | 66.7 | 0 | – | 16.8 | 9.2 |
| Claude Fable 5.2 | 82.2 | 43.6 | 60.1 | 0 | 112 | 11.7 | 9.7 |
| GPT-6 Astra | 75.7 | 42.7 | 56.0 | 0 | 187 | 14.8 | 10.4 |
| GPT-6.1 Sol | 71.9 | 42.5 | 54.4 | 0 | 50 | 17.4 | 11.4 |
| Claude Opus 5.5 | 78.8 | 36.7 | 53.3 | 1 | 37 | 11.4 | 8.8 |
| DeepSeek-V4.1-Flash | 50.0 | 24.6 | 35.2 | 1 | 1167 | 65.3 | 45.1 |
| Gemini 3.1 Pro | 63.3 | 23.1 | 34.3 | 0 | 48 | 24.0 | 12.1 |
| Qwen3.8-27B | 30.9 | 15.0 | 24.5 | 2 | 104 | 31.2 | 17.1 |
| Kimi-K2.6 | 42.2 | 11.6 | 23.8 | 4 | 873 | 26.7 | 15.7 |
| Gemma-4-31B | 27.4 | 10.6 | 20.2 | 2 | 104 | 15.2 | 9.6 |
| Muse-Glimmer-30B | 29.5 | 9.3 | 20.9 | 3 | 33 | 24.4 | 15.7 |

Across all 1,019 test cases, **every frontier model still trails non-expert undergraduates**: humans reach 50.2 `vIoP`, 66.7 `Goal Progress`, and 87.3 `Cause`, while the top model `Claude Fable 5.2` scores 43.6 `vIoP` (paired human gap +6.6, Holm p = 0.0022), followed by `GPT-6 Astra` (42.7), `GPT-6.1 Sol` (42.5), `Claude Opus 5.5` (36.7), and `Gemini 3.1 Pro` (23.1). Open-weight models lag dramatically: the strongest open model, `DeepSeek-V4.1-Flash`, achieves 24.6 `vIoP` while fetching 65.3 images/case at $1,167 total cost, and the median across all 43 open models is just 3.0 `vIoP`—below a no-search blind prior (4.7). Search-oracle and distance diagnostics show the core bottleneck is **active search and temporal backtracking** rather than image reading: humans scale viewed pixels 8× from near to distant causes versus 4× for frontier models and under 2× for open models. In Table 9, feeding human traces to an autonomous coding agent optimizing a `Qwen3.8-27B` harness lifts hidden-split `vIoP` from 17.8 to 24.2, closing only a fraction of the open-vs-human gap.

[arXiv:2612.03873v1](https://arxiv.org/html/2612.03873v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

GeoSeek opens planetary-scale multimodal archive search with deterministic verification, yet real-event memorization risk, reconstructed-footprint noise, and non-expert human baselines bound current conclusions.

- **Limitations & confounders:** Because pairs come from real documented events, a solver recognizing coastlines or terrain in imagery could recall an incident even with coordinates, dates, and place names hidden; the recall audit inspects only exposed reasoning summaries (0/1,019 for GPT-6 Astra, 4/1,019 for Claude Fable 5.2), making it a lower bound. Some target footprints are grown from point anchors or nearest-day tracks, creating target noise where valid localizations can fall outside the recorded polygon. On ambiguous cases where reviewers were unsure (142 cases, Table 5), humans retain 55% of their agreed-case `vIoP`, compared to 49% for frontier models and under 40% for open models. Finally, the human baseline uses non-expert undergraduates rather than professional Earth-observation analysts, and model runs are single-pass without matched dollar or pixel budgets.
- **Remaining gap & next control:** GeoSeek tests single-hop effect-to-cause tracing rather than forward cause-to-effect prediction or multi-hop disaster cascades. Next controls should maintain a rolling post-cutoff disaster test split, benchmark professional remote-sensing analysts for a true expert ceiling, and enforce budget-matched pixel/cost curves across adaptive search strategies.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.03873v1](https://arxiv.org/html/2612.03873v1) · [GitHub](https://github.com/insait-institute/GeoSeek-interface)
