# CruxSearch

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.02042v2)<br>
> **Claude-Opus-5.5 — Overall Accuracy: 62.78%** (best overall across 19 models (140/223, 32.7 mean turns)); **Kimi-k3 — Overall Accuracy: 51.12%** (best open-weight model (69.81% on Reduction))<br>
> <sub>Table 2: all 223 CruxSearch tasks (C=59, R=53, U=94, X=17) under a shared 50-turn 5-tool ReAct interface judged by DeepSeek-v4.1-Flash at temperature 0 across 19 closed and open models. <em>Depends on live web and reverse-image search backends and a single DeepSeek-v4.1-Flash judge; X-View Closure has only 17 tasks and default thinking budgets vary across models.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](cruxsearch.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/cruxsearch.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | Evaluates Reasoning-in-the-Loop multimodal agentic web search across 223 expert-verified tasks in four reasoning-driven families (Correction, Reduction, Clue Unification, X-View Closure). |
| **Evaluation Facets** | `Reasoning-intensive retrieval` · `Iterative agentic search` · `Multimodal retrieval` · `Web and live search` · `Multimodal and GUI` · `Answer quality` · `Trajectory quality` · `Efficiency and cost` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.02042v2) · [💻 Code](https://github.com/cruxsearch/CruxSearch) · [📦 Data](https://huggingface.co/datasets/sunminhao/CruxSearch) · [📊 Results JSON](../data/results/cruxsearch.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/e38fad829b5b7870c7bf92bb497bc812c9b7e6bc) |
| **Related Benchmarks** | [StreamDR](streamdr.en.md) · [MC-Search](mc-search.en.md) · [InSite-Bench](insite-bench.en.md) · [MERRIN](merrin.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cruxsearch-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cruxsearch-light.svg" />
  <img alt="CruxSearch primary-track score comparison chart (Overall Accuracy (%))" src="../assets/charts/cruxsearch-light.svg" width="100%" />
</picture>

<sub>Overall Accuracy (%) · 19 recorded entries · 19 backbone models · Best recorded: 62.78% (ReAct Multimodal Search / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/cruxsearch.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary four-family task formulation, human-verification pipeline, Section 5.1 setup, main results Table 2, thinking-budget Table 4, and Tables S1–S4, and verified the official GitHub and Hugging Face links. No experiment reproduction.

[arXiv:2612.02042v2](https://arxiv.org/html/2612.02042v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

CruxSearch targets **Reasoning-in-the-Loop multimodal agentic search**, introducing 223 expert-verified open-web tasks across 8 domain groups where visual evidence must actively drive compositional inference rather than one-shot image lookup.

- **Measurement object & construction:** Tasks span four families built around intermediate reasoning cruxes: (1) **Correction (C, 59 tasks)**—detecting and fixing factual edits in an image via web verification into a four-part tuple; (2) **Reduction (R, 53 tasks)**—narrowing candidate sets via visual constraints; (3) **Clue Unification (U, 94 tasks)**—linking two separate images through shared entities or events; and (4) **X-View Closure (X, 17 tasks)**—aligning complementary visual viewpoints.
- **Compared to prior benchmarks:** Relative to MMSearch-Plus, BrowseComp-V3, and VisBrowse-Bench under the exact same tool interface, CruxSearch exhibits far steeper thinking-budget sensitivity (Table 4: Qwen3.8-Max gains +15.70 pp from 4k to 256k thinking tokens on CruxSearch vs. +0.32 pp on MMSearch-Plus and +3.00 pp on BrowseComp-V3), confirming that intermediate reasoning governs success.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All 19 closed-source and open-source models share one 50-turn ReAct multimodal search interface, enabling controlled architectural comparison while still varying in default thinking budgets and turn count.

- **Evaluation protocol & controls:** Five shared tools—web search, webpage fetch/summarization, text-to-image search, reverse image search, and image cropping (at most 10 images per tool call, 1,024-px max side, 262,144-token context cap, up to 3 retries). Answers are scored over all 223 tasks by DeepSeek-v4.1-Flash at temperature 0 (tuple verification for C; semantic equivalence for R, U, X).
- **Cross-system comparison boundary:** Mean turns range more than 3x from GPT-5.6-sol (13.7 turns) to Claude-Haiku-5.5 (47.4 turns), and Table 4 shows within-model reasoning-effort sweeps shift accuracy by 6.28–15.70 pp. Table 2 therefore reflects default frontier configurations rather than equal-token-budget rankings.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: all 223 CruxSearch tasks (Correction 59, Reduction 53, Clue Unification 94, X-View Closure 17) under a shared 50-turn ReAct multimodal interface (web search, webpage fetch/summarize, text-to-image, reverse image search, image cropping; 262,144-token context limit), scored by DeepSeek-v4.1-Flash (temperature 0); reports Overall Acc (%) and mean Turns.

| Model | Group | Overall Acc (%) | Turn | Correction (%) | Reduction (%) | Unification (%) | X-View (%) |
|---|---|---|---|---|---|---|---|
| Claude-Opus-5.5 | Closed | 62.78 | 32.7 | 52.54 | 66.04 | 67.02 | 64.71 |
| GPT-6.1-sol | Closed | 61.88 | 19.7 | 47.46 | 62.26 | 71.28 | 58.82 |
| GPT-6-sol | Closed | 52.91 | 17.7 | 32.20 | 52.83 | 69.15 | 35.29 |
| Kimi-k3 | Open | 51.12 | 22.5 | 30.51 | 69.81 | 53.19 | 52.94 |
| Gemini-3.8-Flash | Closed | 50.22 | 37.2 | 33.90 | 62.26 | 53.19 | 52.94 |
| Claude-Sonnet-5.5 | Closed | 49.33 | 45.5 | 45.76 | 56.60 | 48.94 | 41.18 |
| Gemini-3.5-Flash | Closed | 48.43 | 36.7 | 42.37 | 52.83 | 51.06 | 41.18 |
| GPT-5.6-sol | Closed | 47.09 | 13.7 | 20.34 | 60.38 | 57.45 | 41.18 |
| Qwen3.8-Max | Closed | 47.09 | 19.5 | 28.81 | 58.49 | 54.26 | 35.29 |
| DeepSeek-v4.1-Flash-1017 | Open | 45.74 | 39.4 | 25.42 | 50.94 | 56.38 | 41.18 |
| Qwen3.8-Flash | Closed | 41.70 | 27.1 | 37.29 | 54.72 | 37.23 | 41.18 |
| Claude-Haiku-5.5 | Closed | 41.26 | 47.4 | 20.34 | 56.60 | 46.81 | 35.29 |
| MiniMax-M3.1-Flash | Open | 38.57 | 35.3 | 10.17 | 58.49 | 46.81 | 29.41 |
| Gemini-3.1-Pro | Closed | 38.12 | 26.2 | 23.73 | 45.28 | 43.62 | 35.29 |
| GLM-5.3-Flash | Open | 36.77 | 31.7 | 16.95 | 54.72 | 39.36 | 35.29 |
| Qwen3.8-27B | Open | 36.32 | 18.7 | 13.56 | 52.83 | 38.30 | 52.94 |
| Qwen3.7-Plus | Closed | 27.35 | 20.8 | 6.78 | 41.51 | 30.85 | 35.29 |
| Qwen3.5-397B-A17B | Open | 23.77 | 19.6 | 11.86 | 37.74 | 23.40 | 23.53 |
| Qwen3.5-27B | Open | 19.28 | 23.6 | 8.47 | 30.19 | 21.28 | 11.76 |

Even the top model, Claude-Opus-5.5, reaches only 62.78% overall accuracy (140/223), followed closely by GPT-6.1-sol at 61.88% in far fewer turns (19.7 vs. 32.7). Kimi-k3 leads open-weight models at 51.12% and tops the Reduction family at 69.81%, whereas every evaluated system remains below 53% on factual image-edit Correction.

[arXiv:2612.02042v2](https://arxiv.org/html/2612.02042v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

CruxSearch strongly separates reasoning-driven multimodal search agents, yet live-web volatility and single-judge scoring bound cross-time score stability.

- **Limitations & confounders:** Live web and reverse-image search APIs drift as pages move or indices change; scoring relies solely on DeepSeek-v4.1-Flash—which also appears as an evaluated model in Table 2—raising potential self-preference risk; X-View Closure contains only 17 tasks (~5.9% per item), producing wide family variance.
- **Remaining gap & next control:** CruxSearch lacks a frozen offline web/image corpus track and does not audit source attribution faithfulness alongside answer accuracy. Next controls should add cross-family judge ensembles, expand X-View Closure sample size, and pair live runs with matched reasoning-token cost budgets.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.02042v2](https://arxiv.org/html/2612.02042v2) · [GitHub](https://github.com/cruxsearch/CruxSearch) · [Hugging Face Dataset](https://huggingface.co/datasets/sunminhao/CruxSearch)
