# CrossModalQA

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-31` · [Original source](https://arxiv.org/abs/2609.05518)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](crossmodalqa.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/crossmodalqa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-31` |
| **Core Focus** | Tests text-question answering that requires multi-hop transitions between textual and visual evidence, with retrieval and answer metrics. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.05518) · [📊 Results JSON](../data/results/crossmodalqa.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d6291c51fdc7df3438da4484359fca7779b5157a) |
| **Related Benchmarks** | [HotpotQA](hotpotqa.en.md) · [AgenticRAGTracer](agenticragtracer.en.md) · [BEIR](beir.en.md) · [KILT](kilt.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crossmodalqa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crossmodalqa-light.svg" />
  <img alt="CrossModalQA primary-track score comparison chart (Overall atom EM percent)" src="../assets/charts/crossmodalqa-light.svg" width="100%" />
</picture>

<sub>Overall atom EM percent (%) · 7 recorded entries · 1 backbone model · Best recorded: 66.1% (gold text and images / GPT-4o) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/crossmodalqa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–5, construction, path/hop definitions, retrieval/generation metrics and all comparisons; appendices inspected: A–D, sampling algorithm, implementation, micro-aggregation, hop analyses, mini oracle and every generation prompt. Not performed: No implementation audit, human validation or model rerun; generator/judge exact settings incomplete

[arXiv 2609.05518v1 — arXiv 2609.05518v1; PDF margin dated 2026-08-31](https://arxiv.org/pdf/2609.05518v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to MultiModalQA’s candidate-context setup and MC-Search’s multimodal paths, CrossModalQA standardizes on text-only queries and adds multi-image intersection and image-set tasks—turning textual visual cues into retrieval targets before relation composition, though corpus scale and oracle shortcuts constrain open-search transfer.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

CrossModalQA poses 1,863 text-only questions requiring retrieval and multi-hop composition over both text and image evidence.

- **Measurement object & five modes:** V/T denotes traversed evidence modalities rather than query inputs: 366 vision-to-text, 383 text-to-vision, 411 vision-to-text-to-vision, 391 multi-image intersection, and 312 image-set items.
- **Subgraph construction & hop definition:** Visually rich August 2025 FineWiki articles supply GPT-5.1 facts, Wikidata-linked images, and visual checks, from which GPT-5.4 generates and filters QA over connected subgraphs; the final corpus keeps only 4,987 referenced articles and 4,431 images. Hop count measures maximum shortest-path distance (including image–entity edges) to the answer—mean 3.50 is not tool-call count.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Baselines share a GPT-4o generator, yet incomplete disclosures on checkpoints, decoding, and context budgets limit all-factor comparability.

- **Evaluation protocol & retrieval denominators:** M2RAG and adapted mKG-RAG share GPT-4o (without input images, mKG-RAG runs text-to-image or text-to-text variants). Retrieval Recall measures gold recovery within each modality universe while Hit requires one item (image-only and multimodal denominators differ); oracles supply gold text, images, or both directly, risking premature disclosure of target entities.
- **Atomic scoring & disclosure gaps:** Answers are atomized and graded for TP/FP/FN by an unnamed judge; EM demands exact atom sets while F1 micro-aggregates atoms rather than averaging per question. Dated checkpoints, decoding, length caps, main retriever configs, and context budgets are incompletely specified.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Retrieval systems and oracle evidence

All 1,863 questions; EM averages questions and F1 pools atom TP/FP/FN. Oracle supplies gold evidence directly. Retrieval context budgets are incompletely disclosed, preventing equal-information/resource interpretation.

| Setting | Overall atom EM percent | Overall micro atom F1 percent |
|---|---|---|
| GPT-4o closed-book | 24.3 | 27.6 |
| M2RAG + GPT-4o | 14.2 | 27.5 |
| mKG-RAG T2I + GPT-4o | 19.0 | 20.1 |
| GPT-4o + gold text and images | 66.1 | 70.3 |

Source: Tables 2–3 · [Paper](https://arxiv.org/pdf/2609.05518v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Visual-oracle shortcuts and set-level difficulty

Same GPT-4o; percentage of questions with exact atom sets. Oracle modalities differ in information and advance target-entity disclosure. These are not image-versus-multimodal retriever scores.

| Question mode | Questions | Gold images EM percent | Gold text and images EM percent |
|---|---|---|---|
| Text-to-vision | 383 | 66.6 | 64.2 |
| Vision-to-text-to-vision | 411 | 74.7 | 70.1 |
| Image-set | 312 | 29.2 | 29.2 |

Source: Table 2 · [Paper](https://arxiv.org/pdf/2609.05518v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Retrieval systems trail closed-book while oracles jump sharply, and image-only oracles beating joint evidence expose shortcuts alongside set-level reasoning limits.

- **Retrieval headroom & non-monotonicity:** GPT-4o closed-book EM (24.3%) beats M2RAG (14.2%) and mKG variants (19.0%/19.2%) yet trails joint oracle (66.1%), signaling retrieval/context headroom rather than universal retrieval harm. Image-only oracles exceed joint evidence on text-to-vision (66.6% vs. 64.2%) and vision-to-text-to-vision (74.7% vs. 70.1%), showing extra evidence is not monotonically helpful.
- **Residual set bottleneck:** Image-set EM stays at 29.2% even with complete oracle evidence, exposing set-level visual reasoning limits beyond retrieval.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Question-conditioned sub-10K corpus scale, visual-necessity shortcuts, and minor pointer/metric mismatches constrain open-domain generalization.

- **Limitations & confounders:** Keeping fewer than 10,000 items conditioned on retained questions is not web-scale open-domain search; model construction/filtering lacks human agreement, and nonzero closed-book scores show text clues or parametric priors can bypass visual grounding. Because image oracles leak target entities, comparing retrieval gains against model scaling alters both information and reasoning demands without matched resources.
- **Internal discrepancies & metric notes:** Figure 2 contains 1.4% one-hop items (qualifying blanket “multi-hop” prose), and graph paths are not proven minimal cognitive steps; Appendix A.1’s “61M+ English FineWiki” figure is unverified and unnecessary, and main prose points hop stats to Table 2 instead of Figure 2. Image-only Recall (46.6) and multimodal Recall (38.4) use different universes, and micro-F1 can sit below mean EM due to differing weights.
- **Remaining gap & next control:** Disclose judge/context configs, run human audits with image deletion and entity anonymization, add independent distractor pools and token-matched retrieval controls, and report complete required-hop coverage.
<!-- EVIDENCE:limitations:END -->
