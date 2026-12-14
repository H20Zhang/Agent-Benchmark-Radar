# T²-RAGBench: numerical QA after text-and-table retrieval

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-05-14` · [Original source](https://aclanthology.org/2026.eacl-long.8/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](t2-ragbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/t2-ragbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · ↗ Transition · `2025-05-14†` |
| **Core Focus** | Evaluates end-to-end retrieval and numerical reasoning over real financial reports containing both text and tables, using context-independent questions. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Reliability and robustness` · `Documents and corpora` · `Databases and tables` · `Answer quality` · `Retrieval quality` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.eacl-long.8/) · [💻 Code](https://github.com/uhh-hcds/g4kmu-paper) · [📦 Data](https://huggingface.co/datasets/G4KMU/t2-ragbench) · [📊 Results JSON](../data/results/t2-ragbench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/ddaa0ae18f1c2ae8f1e6633848ab883cb200f43e) |
| **Related Benchmarks** | [EnterpriseRAG-Bench](enterpriserag-bench.en.md) · [SpreadRAG](spreadrag.en.md) · [LeakDojo](leakdojo.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/t2-ragbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/t2-ragbench-light.svg" />
  <img alt="T²-RAGBench primary-track score comparison chart (Weighted average Number Match)" src="../assets/charts/t2-ragbench-light.svg" width="100%" />
</picture>

<sub>Weighted average Number Match (%) · 9 recorded entries · 4 backbone models · Best recorded: 76.8% (Structure-aware Hybrid RRF + Company/Year Boost (BM25 + modernbert-embed-base) / Claude Sonnet 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/t2-ragbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

Read all twenty-seven pages of the EACL proceedings paper, including the main text, limitations and Appendices A–K: all six examples, preprocessing, reformulation/retrieval/generation/summary prompts and error analysis; visually checked Tables 3–4 and the numerical-scoring formula.

[EACL 2026 · 2026.eacl-long.8 · 165–191](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

T²-RAGBench rewrites financial text-and-table QA into context-independent queries to measure numerical reasoning after retrieval.

- **Measurement object & construction:** The EACL proceedings release contains 23,088 question-answer-context triples (8,281 FinQA, 3,458 first-turn ConvFinQA, 11,349 TAT-DQA). Text and tables are merged into 7,318 deduplicated Markdown context units averaging ~924 tokens—not full long reports—while Llama 3.3-70B adds metadata without changing reference answers.
- **Task flow & single-gold assumption:** An illustrative rewrite turns a vague free-cash-flow question into a query naming the company, year, and definition, then retrieves the text/table unit to read rows/columns and compute the value. Each question assumes a single required gold context without exhaustive alternative-evidence annotation.
- **Compared to prior benchmarks:** Compared to its source datasets FinQA, ConvFinQA, and TAT-DQA—which supply gold contexts directly—T²-RAGBench adds entity/year/metric qualifiers so retrieval targets become identifiable and introduces a retrieval stage. Its added coordinate is the gap between locating text-table evidence and answering numerically, not raw-PDF layout parsing, cross-report synthesis, or persistent financial analysis.

[Source](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

The three subsets are indexed separately under a shared retrieve-then-read pipeline, but the main numerical metric is permissive on sign and scale.

- **Evaluation protocol & retrieval setup:** Subsets are indexed and scored separately using multilingual-e5-large-instruct and Chroma, passing the top three units to quantized Llama 3.3-70B or QwQ-32B on two H100s. Hybrid BM25 combines lexical and dense search; Summarization retrieves and reads summaries, whereas SumContext retrieves summaries but passes originals to the reader. Outputs use fixed JSON where nonnumeric responses fail; full decoding, retry, and cost budgets are unreported.
- **Metric definitions:** MRR@3 scores the first gold context’s reciprocal rank and Recall@3 measures any hit. Number Match (NM) takes absolute values, removes the nearest power-of-ten scale difference, and accepts a normalized prediction/reference ratio within 0.01 of 1 (or both absolute values below 0.01)—so it can forgive sign and order-of-magnitude errors and is not strict financial numerical accuracy.

[Source](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Retrieval and numerical results with Llama 3.3-70B fixed

Question-weighted averages over 23,088 questions across separately indexed subsets; E5 retrieval, top-three contexts and quantized Llama 3.3-70B. NM is sign-/decimal-scale-insensitive; MRR and Recall differ. Supplied-gold-context NM is 72.7%, not an actual retrieval system.

| Method | NM (%) | MRR@3 (%) | Recall@3 (%) |
| --- | --- | --- | --- |
| Base-RAG | 35.8 | 32.6 | 39.8 |
| Hybrid BM25 | 40.9 | 35.2 | 49.4 |
| Summarization | 22.2 | 36.9 | 46.4 |
| SumContext | 39.5 | 37.0 | 46.3 |

Source location: Table 3, proceedings p. 171 (PDF p. 7); Sections 3 and 5 · [Source](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Overall leadership does not imply every-subset leadership

Same Llama 3.3-70B setup; denominators 8,281, 3,458 and 11,349 questions, with 2,789, 1,806 and 2,723 context units respectively. These are numeric-match scores, not verification of every calculation step.

| Method | FinQA NM (%) | ConvFinQA NM (%) | TAT-DQA NM (%) |
| --- | --- | --- | --- |
| Hybrid BM25 | 41.7 | 50.3 | 37.4 |
| SumContext | 47.2 | 55.5 | 29.1 |

Source location: Tables 2–3, proceedings pp. 168,171 (PDF pp. 4,7) · [Source](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

Better retrieval ranking does not guarantee better numerical answers, and subset splits plus internal prose-table discrepancies bound conclusions.

- **Limitations & confounders:** Hybrid BM25 leads overall NM while SumContext leads FinQA/ConvFinQA separately, so no method wins every subset; summaries can lift MRR while stripping values needed for calculation. One model family participates in both rewriting and answering with only sampled question validation, and low closed-book scores do not rule out contamination. The 1,583-error manual audit covers gold-context Llama failures rather than retrieval errors, and overall scores are question-weighted rather than equal subset averages.
- **Internal paper discrepancies:** Context-independence rates differ between the abstract (91.3%) and Section 4.2/Figure 3 (93%). SumContext prose reports 37.4/36.7 versus Table 3’s 39.5/38.3 (used here), and Table 4’s E5/OpenAI numbers also diverge from adjacent prose. MRR@3 below 50% is not Recall@3; this proceedings release has 23,088 questions from three sources and does not verify the earlier 32,908-item version or removal history.
- **Remaining gap & next control:** Freeze this proceedings set and cross original/summary indexing against original/summary reading, reporting original NM alongside sign-/unit-sensitive numerical checks and evidence localization. Audit multi-context answers and metric-shifting rewrites, then validate on independent companies/years and real PDF parsing pipelines.

[Source](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:limitations:END -->
