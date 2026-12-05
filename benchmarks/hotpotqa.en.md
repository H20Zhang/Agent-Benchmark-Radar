# HotpotQA: making multi-hop evidence composition an explicit evaluation target

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2018-10` · [Original source](https://aclanthology.org/D18-1259/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](hotpotqa.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/hotpotqa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🧩 Precursor · `2018-10†` |
| **Core Focus** | A foundational multi-hop QA benchmark requiring evidence retrieval and reasoning across multiple supporting documents. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Documents and corpora` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/D18-1259/) · [📊 Results JSON](../data/results/hotpotqa.json) · [📚 Citations: 6,312](https://www.semanticscholar.org/paper/22655979df781d222eaf812b0d325fa9adf11594) |
| **Related Benchmarks** | [MultiHop-RAG](multihop-rag.en.md) · [BEIR](beir.en.md) · [KILT](kilt.en.md) · [MC-Search](mc-search.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/hotpotqa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/hotpotqa-light.svg" />
  <img alt="HotpotQA primary-track score comparison chart (Joint F1)" src="../assets/charts/hotpotqa-light.svg" width="100%" />
</picture>

<sub>Joint F1 (%) · 8 recorded entries · Best recorded: 72% (AISO (single model) / ELECTRA-large) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/hotpotqa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–7, Appendices A–C, Tables 1–9; Tables 4–7 verified via PDF rendering.
- **Primary source:** [EMNLP 2018 — EMNLP 2018 camera-ready](https://aclanthology.org/D18-1259.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to earlier single-passage or single-hop QA, HotpotQA requires cross-paragraph composition alongside explicit supporting-sentence annotation.
- **Measurement shift:** The evaluation target moves from answer-only correctness to joint answer-and-evidence correctness, while stopping short of autonomous open-web research.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

HotpotQA defines multi-hop evidence composition and sentence-level provenance as its joint measurement object.

- **Measurement object & construction:** Hyperlink-connected paragraphs supply bridge entities and comparable-entity lists supply comparison pairs; crowdworkers write questions, answers, and supporting sentences.
- **Filtering & baseline:** Three-fold model filtering separates medium and hard items so development and test splits retain hard questions; the baseline jointly predicts answers and supporting facts.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Reproducing or interpreting these scores requires keeping the corpus snapshot, retrieval setting, and joint scoring protocol intact.

- **Corpus & splits:** First paragraphs from English Wikipedia dated 2017-10-01, with 90,564 training and 7,405 development questions; the two test settings use separate sets of 7,405 questions each.
- **Evaluation protocol & controls:** Distractor supplies two gold and eight tf-idf distractor paragraphs. Fullwiki retrieves at most 5,000 inverted-index candidates from roughly five million pages and selects the top ten via bigram tf-idf.
- **Model & joint scoring:** The baseline RNN reader uses character representations, self-attention, and bidirectional attention to jointly predict supporting sentences and yes/no/span answers. Joint scoring multiplies answer and support precision/recall before computing per-example F1 and averaging.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Two evidence settings on development

The same 7,405 development questions, in percent; answer, supporting-fact and joint metrics are computed per example and averaged. Distractor supplies two gold and eight distractor paragraphs; Fullwiki retrieves from the corpus.

| Setting | Answer_EM | Answer_F1 | Support_F1 | Joint_F1 |
|---|---|---|---|---|
| Distractor dev | 44.44 | 58.28 | 66.66 | 40.86 |
| Fullwiki dev | 24.68 | 34.36 | 40.98 | 17.73 |

Source: Table 4, Section 5.2 · [Paper](https://aclanthology.org/D18-1259.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Support supervision and supplied evidence

Mean answer F1 in percent on 7,405 distractor development questions; removing support supervision differs from supplying gold evidence.

| Condition | Answer_F1 |
|---|---|
| Baseline | 58.28 |
| No support supervision | 56.19 |
| Gold paragraphs only | 63.58 |
| Gold supporting sentences only | 66.98 |

Source: Table 7 · [Paper](https://aclanthology.org/D18-1259.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Answer and evidence correctness diverge:** On distractor development, answer F1 reaches 58.28 whereas joint F1 drops to 40.86, showing that correct answers frequently lack complete supporting chains.
- **Comparison boundary:** Because the two test settings use separate samples, their difference cannot be treated as a paired per-item intervention; the shared development split gives the cleaner comparison.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Model-based difficulty filtering, first-paragraph-only corpora, and a 100-example manual analysis (finding 6% single-hop and 2% unanswerable items) limit external generalization.
- **Source & metric note:** No substantive numeric inconsistency was found in the selected rows; however, Appendix C truncates missing paragraph ranks at candidate-count + 1, making mean rank an optimistic bound rather than an unrestricted corpus rank.
- **Remaining gap & next control:** The protocol does not evaluate autonomous iterative search; the next control should fix the reader and candidate budget while comparing iterative multi-hop retrieval strategies.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [multihop-rag](multihop-rag.en.md) · [browsecomp-plus](browsecomp-plus.en.md)
