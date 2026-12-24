# MultiHop-RAG: retrieval must compose evidence, not only rank passages

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2024-01` · [Original source](https://arxiv.org/abs/2401.15391)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](multihop-rag.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/multihop-rag.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · ↗ Transition · `2024-01†` |
| **Core Focus** | A RAG-specific benchmark requiring retrieval and reasoning over multiple pieces of supporting evidence. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Corpus state and feedback` · `Documents and corpora` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2401.15391) · [💻 Code](https://github.com/yixuantt/MultiHop-RAG) · [📊 Results JSON](../data/results/multihop-rag.json) · [📚 Citations: 396](https://www.semanticscholar.org/paper/4e71624e90960cb003e311a0fe3b8be4c2863239) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [HotpotQA](hotpotqa.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [MuDABench](mudabench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/multihop-rag-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/multihop-rag-light.svg" />
  <img alt="MultiHop-RAG primary-track score comparison chart (Paper-reported Hits@10)" src="../assets/charts/multihop-rag-light.svg" width="100%" />
</picture>

<sub>Paper-reported Hits@10 · 10 recorded entries · 4 backbone models · Best recorded: 0.7467 (voyage-02 + bge-reranker-large) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/multihop-rag.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–6 and limitations, Appendix A generation prompts, Appendix B examples, Tables 1–15; Tables 5–6 and Figure 3 visually verified.
- **Primary source:** [v1,2024-01-27](https://arxiv.org/pdf/2401.15391v1)
- **Official evaluator inspection:** [2d0ecc32da99dc32bc60d76ba991a72af5a09d4b](https://github.com/yixuantt/MultiHop-RAG/blob/2d0ecc32da99dc32bc60d76ba991a72af5a09d4b/evaluate.py#L7-L56)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to HotpotQA's Wikipedia multi-hop QA, MultiHop-RAG switches to newer news articles and explicitly separates retrieval quality from generation with supplied evidence.
- **Measurement shift:** It keeps multi-document evidence composition while adding temporal and null-answer cases; different corpora and denominators prevent direct score comparisons against predecessors.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

MultiHop-RAG sets cross-article multi-hop retrieval and evidence composition as its primary measurement object.

- **Measurement object & construction:** Facts extracted from 609 news articles are rewritten into unambiguous GPT-4 claims, bridged via shared entities or topics across 2–4 pieces of evidence into questions, and checked with UniEval and GPT-4.
- **Question mix:** The 2,556 questions span inference, comparison, temporal reasoning, and 301 null-answer cases.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 5 and 6 requires preserving the news window, chunking and reranking pipeline, and the unresolved paper-versus-code metric discrepancy.

- **Corpus & denominators:** The 609 news articles span 2023-09-26 to 2023-12-26. Of 2,556 questions, 301 are unanswerable, leaving 2,255 non-null questions for retrieval evaluation.
- **Evaluation protocol & controls:** LlamaIndex creates 256-token chunks. Ordinary retrieval takes top-K chunks; reranking takes twenty cosine candidates before `bge-reranker-large`. Generation sees the top six `voyage-02`/reranker chunks capped at 2,048 tokens, using `gpt-4-1106-preview` and Mixtral `8x7B-Instruct`.
- **Metric ambiguity:** The paper defines `Hits@k` as evidence coverage, whereas the earliest published evaluator counts query-level any-hit; which implementation produced Table 5 remains unresolved.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Matched retriever with/without reranking

2,255 non-null questions; Table 5 reported Hits@k, scale 0–1. Paper/code metric semantics remain unresolved; reranking uses top-20 candidates.

| Pipeline | Hits@10 | Hits@4 |
|---|---|---|
| voyage-02 | 0.6506 | 0.4619 |
| voyage-02+bge-reranker-large | 0.7467 | 0.6625 |

Source: Table 5 · [Paper](https://arxiv.org/pdf/2401.15391v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Answer results: unequal denominators

Answer accuracy on a 0–1 scale; retrieved evidence uses all 2,556 questions while gold evidence uses 2,255 non-null questions, so the difference is not a matched retrieval-loss estimate.

| Model | Retrieved(all 2556) | Gold(non-null 2255) |
|---|---|---|
| GPT-4 | 0.56 | 0.89 |
| Mixtral-8x7B-Instruct | 0.32 | 0.36 |

Source: Table 6, Section 4.2 · [Paper](https://arxiv.org/pdf/2401.15391v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Unequal denominators prevent pure attribution:** Both retrieval and grounded reasoning show gaps, but 0.56 to 0.89 also changes sample composition (2,556 all-query vs. 2,255 non-null) and cannot be attributed solely to retrieval loss.
- **Metric boundary:** Table 5 values remain paper-reported scores rather than verified evidence coverage or complete-chain recovery.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Questions cap at four evidence pieces with short answers and generator-assisted validation; news freshness is historical, and generation grading, decoding parameters, and complete answering prompts are insufficiently specified.
- **Protocol asymmetry & source discrepancies:** Retrieved (2,556) versus gold-evidence (2,255) evaluation is an explicit asymmetry, and Table 6 labels GPT-3.5 as ChatGPT without a dated snapshot. The earliest published [evaluator](https://github.com/yixuantt/MultiHop-RAG/blob/2d0ecc32da99dc32bc60d76ba991a72af5a09d4b/evaluate.py#L7-L56) (2024-03-15, 2d0ecc3) counts any gold-fact substring match as query success, and because the initial repo lacked it, Table 5 semantics cannot be reconstructed.
- **Remaining gap & next control:** Matched denominators and transparent grading remain unmeasured; next, run retrieval and oracle controls on identical non-null items under matched budgets.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [hotpotqa](hotpotqa.en.md) · [agenticragtracer](agenticragtracer.en.md)
