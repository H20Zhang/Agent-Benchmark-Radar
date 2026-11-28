# BEAM: memory evaluation across long synthetic conversations

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2025-10 · paper v1` · [Original source](https://arxiv.org/html/2510.27246v1)<br>
> **LIGHT / Llama-4-Maverick — Average @500K: 0.359**; **LIGHT / Llama-4-Maverick — Average @10M: 0.266**<br>
> <sub>Best ten-ability averages at the selected lengths in Table 1; 500K and 10M are different settings. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](beam.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/beam.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · ↗ Transition · `2025-10†` |
| **Core Focus** | Tests long-term memory on coherent conversations extending from million-token to multi-million-token horizons. |
| **Evaluation Facets** | `Long-term recall` · `Conversation and long histories` · `Answer quality` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2510.27246) · [📊 Results JSON](../data/results/beam.json) · [📚 Citations: 46](https://www.semanticscholar.org/paper/de7d68cf4796d23ffa562bcde4c4cbc903e16923) |
| **Related Benchmarks** | [LoCoMo](locomo.en.md) · [LongMemEval](longmemeval.en.md) · [SCALE-QA](scale-qa.en.md) · [AMA-Bench](ama-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/beam-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/beam-light.svg" />
  <img alt="BEAM primary-track score comparison chart (Reported mixed-metric average (unitless))" src="../assets/charts/beam-light.svg" width="100%" />
</picture>

<sub>Reported mixed-metric average (unitless) · 6 recorded entries · 2 backbone models · Best recorded: 0.359 (LIGHT · 500K / Llama 4 Maverick) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/beam.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 80 pages: §§1–6 and Appendices A–G, including generation algorithms, all 44 prompt listings, complete provided task and scratchpad examples, and ablation/retrieval tables. Visually checked Tables 1 and 8. A later v2 exists; these results remain tied to v1.

[arXiv v1 / 2025-10-31](https://arxiv.org/pdf/2510.27246v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

BEAM expands planned narratives into very long synthetic dialogues and scores ten memory abilities with a mixed rubric/correlation metric.

- **Measurement object & construction:** Narrative plans are expanded into user–assistant conversations with human-validated probes and atomic answer criteria (two probes per ability per conversation). Nine abilities use 0/0.5/1 criterion satisfaction and event ordering uses LLM-aligned Kendall tau-b, so the reported average is not binary accuracy (§2).
- **Illustrative items:** Contradiction probes expect the answer to cite both incompatible claims and request clarification; event ordering tracks when topics were mentioned rather than real-world dates (Appendices B.6, D; Listings 6, 16).

### Measurement genealogy

- **Compared to prior benchmarks:** Relative to conversational-memory suites such as LoCoMo and LongMemEval, BEAM adds longer planned narratives, broader domains, and a ten-ability profile, while LIGHT combines an episodic index, recent-turn working memory, and a compressed scratchpad.
- **Remaining gap:** Whether identical supported questions survive longer histories under matched ingestion and answer-time cost remains unverified.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies conversation scale, retrieval/LIGHT components, and unpinned controls (§§3–4):

- **Scale & decoding:** 100 conversations and 2,000 probes evaluated at inference temperature 0.
- **Evaluation protocol & LIGHT pipeline:** RAG retrieves five dialogue pairs with BGE-small-en-v1.5 / FAISS; LIGHT adds Qwen2.5-32B-AWQ for indexing/filtering and GPT-4.1-nano to compress scratchpads from a 30K threshold toward 15K tokens.
- **Context windows & unpinned controls:** Qwen uses 128K for vanilla and 32K for RAG / LIGHT, and at 10M vanilla sees only the recent window; judge identity, working-memory length, repeated runs, and per-bucket sample counts are not pinned.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected factual rows from v1. The denominator of Average is ten ability scores; nine aggregate rubric nuggets and one uses event-order correlation. Each chat contributes twenty probes, but counts by length bucket are not reported. The judge model is unspecified.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Llama-4-Maverick-fp8 / LIGHT / 500K | BEAM v1 500K bucket; mean over 10 abilities; bucket question count unstated | Reported mixed-metric average (unitless) | 0.359 | Key–value index, filtered scratchpad, recent turns | Table 1, p.8 |
| Llama-4-Maverick-fp8 / RAG / 500K | BEAM v1 500K bucket; mean over 10 abilities; bucket question count unstated | Reported mixed-metric average (unitless) | 0.330 | Top-5 raw dialogue pairs; same BGE embedder | Table 1, p.8 |
| Llama-4-Maverick-fp8 / LIGHT / 10M | BEAM v1 10M bucket; mean over 10 abilities; bucket question count unstated | Reported mixed-metric average (unitless) | 0.266 | Key–value index, filtered scratchpad, recent turns | Table 1, p.8 |
| Llama-4-Maverick-fp8 / RAG / 10M | BEAM v1 10M bucket; mean over 10 abilities; bucket question count unstated | Reported mixed-metric average (unitless) | 0.249 | Top-5 raw dialogue pairs; same BGE embedder | Table 1, p.8 |
| Gemini-2.0-flash / LIGHT / 10M | BEAM v1 10M bucket; mean over 10 abilities; bucket question count unstated | Reported mixed-metric average (unitless) | 0.192 | Key–value index, filtered scratchpad, recent turns | Table 1, p.8 |
| Gemini-2.0-flash / RAG / 10M | BEAM v1 10M bucket; mean over 10 abilities; bucket question count unstated | Reported mixed-metric average (unitless) | 0.216 | Top-5 raw dialogue pairs; same BGE embedder | Table 1, p.8 |

Source: [Table 1, p.8](https://arxiv.org/pdf/2510.27246v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Cross-model reversals, ablation-table discrepancies, and non-identical questions across length buckets block universal-advantage or pure length-effect claims.

- **Boundary on architecture claims:** Selected Gemini rows refute a universal LIGHT advantage, and Table 8 shows gains from removing working memory at some shorter lengths, contradicting the claim that every component always helps.
- **Table & design confounders:** Table 8’s first two base averages differ from Table 1’s Qwen rows with an unidentified ablation backbone; early-evidence-biased generation and distinct questions across length buckets preclude estimating a pure length effect.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & budget matching:** Evaluate identical probes and evidence across history lengths with matched retrieved plus scratchpad tokens, publishing ingestion calls and cost.
- **Scoring & uncertainty controls:** Pin the judge and event-alignment procedure, validate a blinded human subset, and report each ability separately with conversation-clustered uncertainty.
<!-- EVIDENCE:next:END -->
