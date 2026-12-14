# MI-MMSearch

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-10` · [Original source](https://arxiv.org/html/2612.17347v1)<br>
> **ReAct 6-tool agent · Gemini-3-Flash-Preview — Overall Accuracy (%): 72.27%** (best of 15 models (67.01% on 3-image; human ref 83.19%)); **ReAct 6-tool agent · Claude-4.7-Opus — Overall Accuracy (%): 69.61%** (runner-up proprietary model (63.91% on 3-image; best open agent Vision-DeepResearch-8B 14.74%))<br>
> <sub>Table 2: MI-MMSearch full 339 questions (98 1-image, 144 2-image, 97 3-image) under the unified 6-tool ReAct harness (50 turns, SQLite cache, gpt-4o-1120 semantic judge). <em>Depends on commercial Serper/Jina endpoints and a single gpt-4o-1120 judge over English Wikipedia/Wikidata seeds, with no unauthenticated public dataset mirror open as of 2026-12-14.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mi-mmsearch.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mi-mmsearch.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-10` |
| **Core Focus** | Evaluates multimodal agentic search across 339 human-verified questions spanning 1-, 2-, and 3-image settings that require cross-image visual grounding, distributed evidence aggregation, and interleaved image-text web tool use. |
| **Evaluation Facets** | `Reasoning-intensive retrieval` · `Iterative agentic search` · `Multimodal retrieval` · `Web and live search` · `Multi-source and heterogeneous data` · `Answer quality` · `Retrieval quality` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.17347v1) · [📊 Results JSON](../data/results/mi-mmsearch.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/0c663cd932df58df3c0e703a267124720f05f7e6) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [MERRIN](merrin.en.md) · [CruxSearch](cruxsearch.en.md) · [GeoSeek](geoseek.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mi-mmsearch-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mi-mmsearch-light.svg" />
  <img alt="MI-MMSearch primary-track score comparison chart (Overall Accuracy (%))" src="../assets/charts/mi-mmsearch-light.svg" width="100%" />
</picture>

<sub>Overall Accuracy (%) · 30 recorded entries · 9 backbone models · Best recorded: 72.27% (ReAct 6-tool agent / Gemini 3 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mi-mmsearch.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 4 main sections and Appendices A–G of the primary paper covering the three-stage MasterGraph pipeline, visual-first rewriting and four-stage leakage validation, main Table 2 direct vs. agent inference results, Figure 3 image-cardinality odds ratios and failure breakdown, Table 3 leave-one-image-out ablations, tool-interleaving control, Appendix B statistics, Appendix D harness/cache protocol, and Table E.1 human baseline; verified that no unauthenticated public dataset mirror is open as of 2026-12-14. No independent experiment reproduction.

[arXiv:2612.17347v1](https://arxiv.org/html/2612.17347v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

MI-MMSearch measures **multi-image vision-centric multimodal agentic search**, testing whether multimodal large language models (MLLMs) can ground multiple distinct, non-redundant real-world images, interleave reverse-image and web-text retrieval calls, and synthesize distributed cross-image evidence into multi-hop answers.

- **Measurement object & three-stage construction:** The benchmark comprises **339** human-verified questions stratified by input image cardinality into **1-image (98, 28.9%)**, **2-image (144, 42.5%)**, and **3-image (97, 28.6%)** splits—so **71.1%** require multi-image inputs—spanning 5 knowledge domains and 14 subtopics (geography & places 36.9%, culture & reference works 24.8%, government & civic history 21.5%, natural history & science 9.7%, sports 7.1%). Generation runs offline over local Wikidata and Wikipedia snapshots in three stages: (1) scoring candidate seeds for graph richness and visual grounding while penalizing overly popular entities; (2) building a **topology-enriched MasterGraph** combining Wikidata relations, Wikipedia hyperlinks, and LLM-inferred edges, then sampling chain, star/hub, and convergent triangle subgraphs; and (3) applying a ReAct **visual-first rewrite** that strips entity hints, enforces distinct mandatory visual entities, and extends answers 1–2 web hops beyond the last image entity, followed by rule-based name leakage filtering, LLM implicit-leakage auditing, answer-uniqueness verification, closed-book non-triviality/verifiability checks, and human verification.
- **Compared to prior benchmarks:** Unlike single-image multimodal search benchmarks (InfoSeek, E-VQA, MMSearch, BrowseComp-VL, VDR-Bench) where one initial image lookup collapses the trajectory into text-only search, or datasets where multi-image queries are a minority without joint constraints (MMSearch-Plus 28.6%, MM-BrowseComp 3.6%), and complementing satellite-imagery search ([GeoSeek](geoseek.en.md)) and webpage visual acquisition ([InSite-Bench](insite-bench.en.md)), MI-MMSearch explicitly scales distinct visual entities from 1 to 3 and verifies via paired ablations that both every image and interleaved image–text tool use are load-bearing.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

MI-MMSearch evaluates 15 proprietary MLLMs, open-weight Qwen3-VL models, and specialized multimodal deep-search agents under one shared 6-tool ReAct harness, fixed prompt, and SQLite retrieval cache, pairing direct vs. agent inference with controlled cardinality, leave-one-image-out, and tool-ordering ablations.

- **Evaluation protocol & controls:** Every model runs under **Direct Inference** (no tools, parametric knowledge only) and **Agent Inference** inside a unified ReAct loop with native function calling (up to `T=50` turns, `temperature=0.6`, 16,384-token completion cap, and duplicate/no-op loop recovery). Agents access 6 tools: `text_search` (Serper Google Search, 1–3 queries, top-10 snippets), `image_search` (Serper Lens top-5 matches scraped and goal-summarized), `crop_and_search`, `image_zoom_in` (normalized `[0,1000]` boxes rejecting full-image no-ops), `web_visit` (Serper Scrape with Jina AI fallback and goal-conditioned summarization), and a restricted `python_code` sandbox. Tool responses are cached in SQLite to reduce live-web variance within comparative runs. Free-form predictions (mean 2,263 chars after stripping `<think>` blocks) are scored for semantic equivalence by `gpt-4o-1120` (`temperature=0`, binary `[CORRECT]`).
- **Controlled mechanism checks:** Question-cluster-bootstrapped logistic regression adjusting for closed-book difficulty and model fixed effects yields an odds ratio of **OR = 0.53** (95% CI `0.38–0.78`) for 3-image vs. 1-image queries, confirming a 47% drop in odds driven by image cardinality itself. Table 3 leave-one-image-out inference on Claude-4.6-Sonnet drops 3-image accuracy by **29.21–35.21** points and 2-image accuracy by **36.13–39.43** points (exact McNemar `p <= 3.2e-4`). Blocking image tools after the first web call cuts `Qwen3-VL-30B-A3B-Instruct` accuracy from `14.45%` to `9.97%` (`-4.48` pts, `p = 0.015`, and `+8.6` pts gap on the 128 interleaved items).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 & Table E.1: MI-MMSearch full 339 human-verified questions (98 1-image, 144 2-image, 97 3-image); all 15 MLLMs and multimodal search agents share one ReAct harness (6 tools: text_search, image_search, crop_and_search, image_zoom_in, web_visit, python_code; 50-turn cap, temperature=0.6, SQLite retrieval cache) scored for semantic equivalence by gpt-4o-1120 (temperature=0) in accuracy (%); Table E.1 human baseline (2,135 tool calls) is listed as reference.

| Model / Agent | Agent Overall (%) | 1-Image (98) | 2-Image (144) | 3-Image (97) | Direct Overall (%) |
|---|---|---|---|---|---|
| Gemini-3-Flash-Preview | 72.27 | 75.51 | 73.61 | 67.01 | 29.49 |
| Claude-4.7-Opus | 69.61 | 74.48 | 70.13 | 63.91 | 19.46 |
| Claude-4.6-Sonnet | 69.02 | 72.44 | 70.13 | 63.91 | 10.61 |
| gpt-5.2 | 57.52 | 57.14 | 61.11 | 52.57 | 6.19 |
| Gemini-2.5-Pro | 56.63 | 62.24 | 59.72 | 46.39 | 23.59 |
| Gemini-2.5-Flash | 46.31 | 52.04 | 48.61 | 37.11 | 13.56 |
| gpt-4o | 28.31 | 32.65 | 27.08 | 25.77 | 12.68 |
| Vision-DeepResearch-8B | 14.74 | 30.61 | 10.41 | 5.15 | — |
| Qwen3-VL-30B-A3B-Instruct | 14.45 | 20.40 | 13.88 | 9.27 | 3.83 |
| WebWatcher-7B | 14.15 | 24.48 | 11.80 | 7.21 | — |
| Qwen3-VL-30B-A3B-Thinking | 12.38 | 22.44 | 8.33 | 8.24 | 4.12 |
| Qwen3-VL-8B-Thinking | 8.84 | 13.26 | 5.55 | 9.27 | 8.55 |
| Qwen3-VL-8B-Instruct | 8.25 | 10.20 | 9.72 | 4.12 | 1.76 |
| MMSearch-R1-7B | 4.71 | 10.20 | 2.08 | 3.09 | — |
| DeepEyes-V2-7B | 3.83 | 6.12 | 3.47 | 2.06 | — |
| Human (reference) | 83.19 | 89.80 | 83.33 | 76.29 | — |

Table 2 establishes three sharp patterns: (1) Direct Inference stays low (`1.76%–29.49%`), whereas agentic multimodal search lifts frontier models by 40–58 points (`Gemini-3-Flash-Preview` `29.49% -> 72.27%`, `Claude-4.6-Sonnet` `10.61% -> 69.02%`), confirming external visual-web retrieval dependence; (2) a >50-point chasm separates proprietary models from open-weight and single-image-trained deep-search agents, with `Vision-DeepResearch-8B` collapsing from `30.61%` (1-image) to `5.15%` (3-image) and `WebWatcher-7B` falling from `24.48%` to `7.21%`, while even the top agent (`72.27%`) trails the Table E.1 human baseline (`83.19%`, `76.29%` on 3-image); and (3) Figure 3(b) error diagnostics separate early grounding omission in open agents (`84%/88%` of incorrect 2/3-image `Qwen3-VL-30B-A3B-Instruct` runs and `93%/96%` of `Vision-DeepResearch-8B` runs leave at least one image unsearched) from downstream synthesis failure in `gpt-5.2` (the gold answer already appears in retrieved tool outputs in `19%–23%` of incorrect runs).

[arXiv:2612.17347v1](https://arxiv.org/html/2612.17347v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

MI-MMSearch cleanly exposes multi-image grounding omission and cross-image synthesis failure across controlled image counts, yet sample size, live-search infrastructure, and public artifact availability bound external generalization.

- **Limitations & confounders:** With **339** total questions (97–144 per cardinality slice), per-split confidence intervals remain wide; all seeds originate from English Wikidata and Wikipedia, skewing toward encyclopedic entities; human verification notes that roughly **5%–10%** of questions permit partial-constraint shortcuts; agent execution depends on commercial Serper Google/Lens and Jina AI endpoints plus goal-conditioned LLM page summarizers, so cross-time reproducibility cannot be guaranteed solely by local run caching; final scoring relies on a single `gpt-4o-1120` LLM judge without reported cross-judge agreement or human false-accept/reject rates; and as of 2026-12-14, no public code repository link appears in the paper and the author's Hugging Face dataset is not publicly accessible without authorization.
- **Remaining gap & next control:** Static encyclopedic short-answer puzzles do not cover time-sensitive multimodal news, conflicting or misleading visual evidence, or citation-audited long-form research reports. Next controls should publish a frozen public dataset and retrieval snapshot, add deterministic or multi-judge audited scoring, and report accuracy–cost Pareto curves under matched image/web tool budgets.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.17347v1](https://arxiv.org/html/2612.17347v1) · [Abstract](https://arxiv.org/abs/2612.17347v1)
