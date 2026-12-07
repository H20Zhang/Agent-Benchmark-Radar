# KILT: making provenance part of knowledge-intensive evaluation on one snapshot

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2020-09` · [Original source](https://arxiv.org/abs/2009.02252)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](kilt.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/kilt.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🏛️ Foundation · `2020-09†` |
| **Core Focus** | Unifies knowledge-intensive tasks against one Wikipedia snapshot and evaluates downstream task quality together with provenance. |
| **Evaluation Facets** | `Relevance and recall` · `Live and evolving corpora` · `Answer quality` · `Retrieval quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2009.02252) · [💻 Code](https://github.com/facebookresearch/KILT) · [📊 Results JSON](../data/results/kilt.json) · [📚 Citations: 976](https://www.semanticscholar.org/paper/3af229f3da1bd24378fd8d76c88fd393b4464058) |
| **Related Benchmarks** | [HotpotQA](hotpotqa.en.md) · [BEIR](beir.en.md) · [BrowseComp-Plus](browsecomp-plus.en.md) · [CRAG](crag.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/kilt-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/kilt-light.svg" />
  <img alt="KILT primary-track score comparison chart (KILT-EM)" src="../assets/charts/kilt-light.svg" width="100%" />
</picture>

<sub>KILT-EM (%) · 28 recorded entries · Best recorded: 43.56% (Re2G (Retrieve, Rerank, Generate) / BART-large + DPR/BM25) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/kilt.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–9, Appendix 11 (annotation, mapping, retrieval/classifier details, interface), Tables 1–17; Table 4 visually verified.
- **Primary source:** [v1,2020-09-04](https://arxiv.org/pdf/2009.02252v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** KILT maps previously separate knowledge-intensive tasks onto a single Wikipedia snapshot rather than dataset-specific corpora.
- **Measurement shift:** Shared provenance and evidence-gated scoring make cross-task comparisons more interpretable, without equalizing training budgets or eliminating incomplete provenance labels.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

KILT makes joint answer quality and page-level provenance over one unified snapshot its core measurement object.

- **Measurement object & construction:** Eleven datasets across five task families are aligned to the 2019-08-01 Wikipedia snapshot (5.9M pages) using redirects and highest-BLEU span alignment, filtering evaluation mappings below 0.5.
- **Layered metrics:** Output quality, page retrieval, and provenance-gated KILT metrics are reported separately so provenance failures remain visible.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting KILT results requires tracking the passage index, training differences across baselines, and the strict provenance gate.

- **Evaluation protocol & controls:** DPR indexes 22,220,793 disjoint 100-word passages. The selected test sets contain 1,444 NQ and 5,569 HotpotQA questions, scored via reference answers and provenance without an LLM judge.
- **Baseline differences:** BART+DPR uses the top three passages from a fixed DPR model, whereas RAG uses five passages and updates the query encoder, changing both training and passage count.
- **Gating rule:** KILT metrics retain the answer score only when R-precision = 1 for at least one complete gold provenance set.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Answer-versus-provenance gap

Test denominators are 1,444 NQ and 5,569 HotpotQA questions; all metrics are percentages, and KILT-EM requires a correct answer plus R-precision=1 for at least one complete provenance set.

| Dataset / system | Answer_EM | R_precision | KILT_EM |
|---|---|---|---|
| NQ / BART+DPR | 41.27 | 54.29 | 30.06 |
| NQ / RAG | 44.39 | 59.49 | 32.69 |
| HotpotQA / BART+DPR | 25.18 | 25.04 | 1.96 |
| HotpotQA / RAG | 26.97 | 30.59 | 3.21 |

Source: Tables 2–4, Appendix Tables 13–14 · [Paper](https://arxiv.org/pdf/2009.02252v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Answer accuracy hides provenance failure:** A shared snapshot does not unify capabilities; RAG reaches 26.97 Answer EM on HotpotQA, but provenance-gated KILT-EM drops to 3.21.
- **Confounded baseline contrast:** Comparing RAG against fixed BART+DPR simultaneously changes query-encoder training and retrieved passage count, preventing single-factor attribution to retrieval alone.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** All tasks are designed to be answerable inside the knowledge base (no abstention test). Provenance sets can be incomplete or extended post hoc after observing system outputs, and human provenance agreement is low (κ = 0.3 on NQ, κ = 0.1 on ELI5).
- **Source discrepancy:** The appendix discusses a BERT+DPR classifier whereas one main-text sentence writes BART+DPR; retain method/table naming without inferring an undocumented variant.
- **Remaining gap & next control:** Unanswerable items and matched passage budgets remain unmeasured; the next control should match passage counts and expand equivalent provenance annotations.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [beir](beir.en.md) · [crag](crag.en.md)
