# MC-Search: multimodal agentic RAG needs planning, modality choice, and hop-level evidence evaluation

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-02-22` · [Original source](https://arxiv.org/abs/2603.00873)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mc-search.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mc-search.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-02-22†` |
| **Core Focus** | Benchmarks multimodal agentic RAG with long, stepwise search chains annotated for subquestions, retrieval modality, supporting evidence, and intermediate answers. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Iterative agentic search` · `Multimodal retrieval` · `Trajectory diagnosis` · `Corpus state and feedback` · `Documents and corpora` · `Code and research workspaces` · `Multimodal and GUI` · `Answer quality` · `Retrieval quality` · `Trajectory quality` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2603.00873) · [💻 Code](https://github.com/YennNing/MC-Search) · [📦 Data](https://huggingface.co/datasets/YennNing/MC-Search) · [📊 Results JSON](../data/results/mc-search.json) · [📚 Citations: 18](https://www.semanticscholar.org/paper/45bce40ccf1997b960f08fc1f03d276ff3128c34) |
| **Related Benchmarks** | [MERRIN](merrin.en.md) · [VisDocAgentBench](visdocagentbench.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [InSite-Bench](insite-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mc-search-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mc-search-light.svg" />
  <img alt="MC-Search primary-track score comparison chart (Answer F1)" src="../assets/charts/mc-search-light.svg" width="100%" />
</picture>

<sub>Answer F1 · 4 recorded entries · 2 backbone models · Best recorded: 45.7 F1 (Search-Align / Qwen2.5-VL-7B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mc-search.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–6, ethics/reproducibility statements, and Appendices A–P (examples, fixed-step baselines, verification, judge studies, training, soft HPS, top-k runs, topology proof, and prompts); Equation 5 RD and Table 4 counts visually checked on pages 5 and 9.
- **Primary source:** [arXiv 2603.00873v1 — arXiv v1, 2026-03-01; PDF marked ICLR 2026](https://arxiv.org/pdf/2603.00873v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to text-only multi-hop QA, MC-Search spans text and images across five explicit path topologies.
- **Measurement shift:** Modality routing and hop-level evidence recovery become explicit scored targets beyond final answers, though reported training gains still need split and path-equivalence verification.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

MC-Search defines multimodal retrieval planning, modality routing, and hop-level evidence recovery as its core measurement object.

- **Measurement object & construction:** Roughly 21,000 questions are generated from Wikipedia text/image clusters across five topologies (text-only, image-initiated, text-initiated, parallel image–text forks, and multi-image forks).
- **HAVE filtering & pruning:** HAVE removes each evidence step to check answer-F1 drops—retaining navigational steps whose entities feed downstream sub-questions—and `Qwen2.5-VL-7B`, Gemini-Pro, and Gemini-Flash filtering yields 3,333 items averaging 3.79 hops.
- **Agent loop & supervision:** Each turn selects text-to-text, text-to-image, or image-to-image local retrieval, emits a sub-answer, and decides whether to stop; `Search-Align` converts verified chains into conversational process supervision for open models.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Table 3 and Appendix Table 13 requires keeping corpus scale, topology counts, and under-specified train/validation split details explicit.

- **Corpus & topologies:** The knowledge base holds 389,750 images and 784,473 texts; topology splits are 945 text-only, 1,306 image-initiated, 169 text-initiated, 680 parallel image–text, and 233 multi-image.
- **Evaluation protocol & metrics:** Main runs use top-1 retrieval and shared prompts (exact max iterations and decoding parameters are not fully listed; proprietary thinking budgets remain default). Answer F1 is token overlap × 100; `HPS` is deduplicated gold-step evidence recovery × 100; `RD` is absolute predicted-minus-gold step difference (not signed `ΔStep`); and `Gemini-2.5-Pro` rates accuracy, entities, coherence, and alignment on 0–5 scales.
- **Training & split gap:** `Search-Align` trains via LlamaFactory on four A100s (InternVL 1 epoch at `1e-5`, Qwen 2 epochs at `1e-4`), mentioning a validation split without disclosing exact train/eval counts or leakage controls.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Process supervision on image-initiated chains

The image-initiated category contains 1,306 questions, but exact train/validation denominators are unspecified. Retrieval is top one; F1/HPS use 0–100 scales and RD is mean absolute step-count difference. These are reported results without independently verified leakage control.

| Qwen2.5-VL-7B | Answer F1 | HPS | RD |
|---|---|---|---|
| Base | 26.3 | 16.51 | 4.04 |
| Search-Align | 45.7 | 33.59 | 0.7 |

Source: Table 3; Appendix I · [Paper](https://arxiv.org/pdf/2603.00873v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Exact evidence identity versus semantic matching

The text-only category has 945 questions; the precise evaluated subset size is not restated in the table. HPS is gold-step evidence recovery×100. Relaxing the similarity threshold raises the metric without creating new retrieval capability.

| Gemini-2.5-Pro text-only criterion | HPS |
|---|---|
| Exact match | 21.59 |
| Similarity at least 0.85 | 41.26 |

Source: Appendix J Table 13 · [Paper](https://arxiv.org/pdf/2603.00873v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Process-supervision gains remain split-contingent:** On image-initiated chains, `Search-Align` raises `Qwen2.5-VL-7B` Answer F1 (26.3 to 45.7) and HPS (16.51 to 33.59) while cutting RD (4.04 to 0.7), subject to undisclosed train/eval split isolation; fine-tuning also does not improve every process metric (InternVL text-only HPS drops from 21.81 to 20.54 despite higher F1).
- **HPS is sensitive to exact-ID matching:** Relaxing `Gemini-2.5-Pro` text-only HPS from exact match (21.59) to similarity ≥ 0.85 (41.26) nearly doubles scores, indicating substantial sensitivity to gold-evidence identity rather than pure factual failure.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Filtering relies on a few model families and removes same-cluster alternatives to enforce unique chains (penalizing valid equivalent paths); HAVE thresholds, split isolation, and full retrieval parameters need code verification; and human plus cross-judge audits cover only 100 Gemini-Pro predictions.
- **Source discrepancies:** Table 4 InternVL image numerators sum to `977 + 7 = 984` vs. overall 861 with mismatched percentages; Qwen aligned multi-image top-1 HPS is 38.01 in Table 3 vs. 41.20 in Table 14; Gemini-Flash strict HPS conflicts between Table 13 and Table 3; Golden F1 is an oracle condition rather than a mathematical upper bound; the five-topology proof assumes linear or single-fork graphs; and Table 5/6 contain counterexamples to claims that fixed two-hop uniformly beats single-hop.
- **Remaining gap & next control:** Explicit splits, alternative valid paths, and real compute costs remain unmeasured; next, publish train/eval splits and alternative evidence sets, evaluate cross-domain transfer under matched budgets, and add token, latency, and human sufficiency audits.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [merrin](merrin.en.md) · [visdocagentbench](visdocagentbench.en.md)
