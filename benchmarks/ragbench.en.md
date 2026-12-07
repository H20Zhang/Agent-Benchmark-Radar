# RAGBench: benchmarking the evaluator, not only the RAG system

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2024-07` · [Original source](https://arxiv.org/abs/2407.11005)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ragbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ragbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · ↗ Transition · `2024-07†` |
| **Core Focus** | A large-scale labeled benchmark for explainable evaluation of RAG systems across industry-oriented domains. |
| **Evaluation Facets** | `Relevance and recall` · `Answer quality` · `Retrieval quality` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2407.11005) · [📦 Data](https://huggingface.co/datasets/rungalileo/ragbench) · [📊 Results JSON](../data/results/ragbench.json) · [📚 Citations: 172](https://www.semanticscholar.org/paper/1b0aba023d7aa5fb9853f9e942efb5c243dc1201) |
| **Related Benchmarks** | [BrowseComp-Plus](browsecomp-plus.en.md) · [DeepResearch Bench II](deepresearch-bench-ii.en.md) · [EnterpriseRAG-Bench](enterpriserag-bench.en.md) · [MC-Search](mc-search.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ragbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ragbench-light.svg" />
  <img alt="RAGBench primary-track score comparison chart (Mean Hallucination AUROC)" src="../assets/charts/ragbench-light.svg" width="100%" />
</picture>

<sub>Mean Hallucination AUROC · 10 recorded entries · 1 backbone model · Best recorded: 0.7917 (Fine-tuned DeBERTa-v3-Large / DeBERTa-v3-Large) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ragbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–8, Appendices 9.1–9.7 (prompts, postprocessing, training, OOD evaluation), Tables 1–4; Table 3 visually verified.
- **Primary source:** [arXiv v1 — v1; PDF header 2024-06-25; do not reinterpret as verified first-public date](https://arxiv.org/pdf/2407.11005v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to answer-only QA benchmarks, RAGBench turns document–question–response triples into evaluator training and test data while separating relevance, evidence utilization, and faithfulness.
- **Measurement shift:** It sits on the RAG-evaluator branch; fitting evaluator labels measures judge quality rather than a gain in generator capability.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

RAGBench defines fine-grained automatic RAG evaluation across relevance, utilization, and adherence as its measurement object.

- **Measurement object & construction:** Twelve data sources are normalized into documents, questions, and responses, with `GPT-4-0125-preview` annotating relevant, utilized, and supporting sentences.
- **TRACe metrics & training:** TRACe tracks context relevance, utilization, completeness, and adherence; sentence-level labels are broadcast to tokens to train a multi-head DeBERTa evaluator.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting evaluator comparisons on RAGBench requires keeping data splits, labeling models, and metric coverage intact.

- **Splits & generation:** Training, development, and test contain approximately 78,000, 12,000, and 11,000 examples split by question within each source. Responses mainly come from `GPT-3.5-0125` and Claude 3 Haiku at temperature 1 (plus some inherited responses), supervised by `GPT-4-0125-preview`.
- **Evaluation protocol & scorer:** The trained evaluator is a DeBERTa-v3-Large NLI checkpoint with three heads trained for three epochs on an A100 using a 0.5 binary threshold.
- **Metric coverage:** Hallucination detection is measured by AUROC and relevance/utilization by RMSE; Completeness is defined in the framework but lacks standalone main-table prediction results.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Retain improvements and counterexamples

Source-specific test sets; higher hallucination AUROC and lower relevance RMSE are better, both on a 0–1 scale; labels come from GPT-4 and row-specific test denominators are not given here.

| Dataset/metric | GPT3.5 | RAGAS | DeBERTa |
|---|---|---|---|
| HotpotQA/Hall_AUROC | 0.59 | 0.62 | 0.85 |
| DelucionQA/Hall_AUROC | 0.57 | 0.7 | 0.64 |
| PubMedQA/Rel_RMSE | 0.21 | 0.37 | 0.26 |

Source: Table 3, Section 5 · [Paper](https://arxiv.org/pdf/2407.11005v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Cross-domain training degradation

Hallucination AUROC on a 0–1 scale for the same source test sets; all-domain versus general-knowledge-only training, with per-source test denominators unspecified here.

| Dataset | All-domain train | General-knowledge-only train |
|---|---|---|
| FinQA | 0.81 | 0.67 |
| TechQA | 0.86 | 0.76 |

Source: Table 4, Appendix 9.7 · [Paper](https://arxiv.org/pdf/2407.11005v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Gains are selective rather than universal:** Fine-tuned DeBERTa-v3-Large improves markedly on HotpotQA hallucination AUROC, yet trails RAGAS on DelucionQA and trails GPT-3.5 on PubMedQA relevance RMSE.
- **Domain-transfer & scope limits:** Training on general-knowledge domains alone reduces FinQA and TechQA hallucination AUROC by 0.14 and 0.10, and Completeness has no standalone main-table score.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Relying on GPT-4 labels can transfer model bias into both training and test targets, and synthetic-system ranking validation does not establish per-example human validity.
- **Source discrepancies:** The abstract names RoBERTa whereas Section 5.2 and Table 3 specify DeBERTa-v3-Large; Section 6's universal-superiority phrasing conflicts with Table 3 counterexamples; and Table 1 lists five documents for TechQA while Appendix 9.2 mentions subsampling ten.
- **Remaining gap & next control:** Independent human ground truth and unseen-generator transfer remain unmeasured; next, test with independent human annotations, held-out generator families, and cost-matched judges.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [ragtruth](ragtruth.en.md) · [claimprobe](claimprobe.en.md)
