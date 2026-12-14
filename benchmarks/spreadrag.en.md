# SpreadRAG

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-09` · [Original source](https://arxiv.org/html/2612.14861v1)<br>
> **Nemotron-3-Embed-1B — High-Spread Recall@20 (0–1): 0.456** (best of 8 native dense encoders (0.953 low-spread, 0.497 drop)); **QD (7 sub-q) · Qwen3-Embedding-4B — High-Spread Recall@20 (0–1): 0.628** (Table 1 multi-query intervention best (7 full-corpus searches; non-compute-matched))<br>
> <sub>Table 3: SpreadRAG all 31,089 queries x 369,281 passages exact full-corpus scoring across 8 native single-vector dense encoders on high-spread top-two deciles Recall@20 (0–1). <em>Query synthesis, two-sided label validation, and downstream claim judging rely on Qwen3.5/3.6-27B without a human-audited slice, and multi-query QD(n) is not compute-matched.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](spreadrag.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/spreadrag.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-09` |
| **Core Focus** | Stress-tests multi-evidence RAG retrieval along geometric evidence spread—the minimum spherical-cap radius enclosing m=2–7 gold passages—across 31,089 two-sided audited Wikipedia queries over a 369,281-passage corpus. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Reliability and robustness` · `Documents and corpora` · `Answer quality` · `Retrieval quality` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.14861v1) · [📦 Data](https://huggingface.co/datasets/Sahngmin/SpreadRAG) · [📊 Results JSON](../data/results/spreadrag.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/dc35dce3cf69b22f5677c57d23d5a0b2f34ed285) |
| **Related Benchmarks** | [EnterpriseRAG-Bench](enterpriserag-bench.en.md) · [MERRIN](merrin.en.md) · [T²-RAGBench](t2-ragbench.en.md) · [MC-Search](mc-search.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/spreadrag-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/spreadrag-light.svg" />
  <img alt="SpreadRAG primary-track score comparison chart (High-Spread Recall@20)" src="../assets/charts/spreadrag-light.svg" width="100%" />
</picture>

<sub>High-Spread Recall@20 · 20 recorded entries · 3 backbone models · Best recorded: 0.456 (Nemotron-3-Embed-1B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/spreadrag.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all main sections and appendices of the primary paper covering the spherical-cap evidence-spread formulation, three-stage construction and two-sided label validation, Table 1 retrieval-interface interventions, Table 2 downstream required-claim coverage, Appendix Table 3 native dense encoder low/high Recall@20 and nDCG@20 across 8 encoders, dense-vs-sparse crossover, 20K-to-369K distractor scaling, and fine-tuning experiments, and verified the public Hugging Face dataset is accessible online. No independent experiment reproduction.

[arXiv:2612.14861v1](https://arxiv.org/html/2612.14861v1) · [Official HF dataset](https://huggingface.co/datasets/Sahngmin/SpreadRAG)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

SpreadRAG measures **geometric evidence spread as a structural difficulty axis for multi-evidence RAG retrieval**, isolating a failure mode hidden by aggregate Recall@K: when a compositional query requires passages scattered across distant regions of embedding space, a single query vector must span a wider spherical cap and becomes acutely vulnerable to distractor crowding under fixed top-K budgets.

- **Measurement object & three-stage construction:** For a query's gold passage set $\mathcal{E}_q$, **evidence spread $\rho(\mathcal{E}_q)$** is defined as the minimum angular radius of a spherical cap enclosing all $m$ unit-normalized gold embeddings (computed via minimum-norm convex-hull projection). Because existing multi-hop benchmarks scarcely populate the high-spread tail ($\rho \ge 55^\circ$), SpreadRAG builds a controlled Wikipedia stress test of **31,089 audited queries** over a canonicalized **369,281-passage corpus** (`20231101.en`), each requiring $m \in \{2,\dots,7\}$ passages from distinct articles (mean `4.24`): (1) combining uniform sampling and high-spread mining under `Qwen3-Embedding-4B` to stratify `69,459` provisional sets across `2°–64°` within every $m$ without inspecting query text or retrieval outcomes; (2) generating one coherent compositional query per fixed evidence set with `Qwen3.5-27B` while rejecting flat enumerations; and (3) applying **two-sided LLM validation** (`Qwen3.6-27B`) to screen out both unlabeled same-article valid alternatives (false negatives) and unsupported or wrong-instance labeled passages (false positives), discarding rather than repairing failures to preserve construction-time geometry.
- **Compared to prior benchmarks:** Unlike naturalistic multi-hop suites such as [HotpotQA](hotpotqa.en.md), [MultiHop-RAG](multihop-rag.en.md), MuSiQue, and FanOutQA—which leave high-spread bins sparse and confound spread with evidence count—or agentic first-stage benchmarks like [Q2D-Web](q2d-web.en.md) and reasoning-retrieval suites like [BRIGHT](bright.en.md), SpreadRAG supplies dense spread variation within every fixed $m$, separating single-vector geometric bottlenecks from generic query difficulty or evidence count alone.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

SpreadRAG evaluates 8 native dense encoders, 2 sparse retrievers, retrieval-interface interventions, fine-tuning, distractor scaling, and downstream claim coverage under exact full-corpus scoring, using cross-model leave-one-out binning to avoid circularity.

- **Evaluation protocol & controls:** All 31,089 queries are scored exactly against all 369,281 passages (zero ANN approximation error). Table 3 tests 8 native dense encoders (`Nemotron-3-Embed-1B`, `EmbeddingGemma-300M`, `LFM2.5-350M`, `Arctic-Embed-L`, `E5-Mistral-7B`, and `Qwen3-Embedding` 0.6B/4B/8B) with native pooling and formatting, reporting bottom-two vs. top-two spread deciles in each encoder's own space. To rule out construction-encoder circularity, Figure 6 bins every dense retriever by the **mean spread assigned by the other dense encoders** (and sparse BM25/SPLADE by the mean across all dense encoders), while Figure 9 verifies high cross-model Spearman agreement in spread orderings at fixed $m$.
- **Interventions & downstream attribution:** On `Qwen3-Embedding-4B`, Table 1 compares `Dense`, `Dense+Rerank` (8B cross-encoder on top-100), and max-fused sub-query decomposition `QD(3)`/`QD(7)` (explicitly noted as non-compute-matched since `QD(n)` executes $n$ full-corpus searches); fine-tuning compares LoRA (rank 16) and full multi-positive contrastive training on a spread-stratified `70/10/20` split (`21,759/3,110/6,220`); distractor scaling grows the corpus 18× (`20K -> 369K`) while holding queries and all gold passages fixed; and Table 2 measures downstream required-claim coverage for `Qwen3.6-27B` and `Gemma-4-31B-it` (top-10 retrieved vs. Closed Book vs. Gold Context, deterministic decoding, `Qwen3.6-27B` soft claim judge).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: SpreadRAG all 31,089 two-sided audited multi-hop queries over the 369,281-passage English Wikipedia corpus (m in {2,...,7} distinct-article gold passages per query), scored exactly across the full corpus (no ANN approximation) using each dense encoder's native pooling and formatting; Low and High are each model's bottom and top two evidence-spread deciles, and Drop = Low - High (0–1 scale).

| Encoder | Recall@20 Low | Recall@20 High | Recall@20 Drop | nDCG@20 Low | nDCG@20 High | nDCG@20 Drop |
|---|---|---|---|---|---|---|
| Nemotron-3-Embed-1B | 0.953 | 0.456 | 0.497 | 0.844 | 0.436 | 0.407 |
| EmbeddingGemma-300M | 0.920 | 0.240 | 0.680 | 0.790 | 0.227 | 0.563 |
| LFM2.5-350M | 0.865 | 0.238 | 0.627 | 0.697 | 0.225 | 0.472 |
| Qwen3-Embedding-4B | 0.938 | 0.236 | 0.702 | 0.803 | 0.222 | 0.581 |
| Qwen3-Embedding-8B | 0.932 | 0.235 | 0.697 | 0.797 | 0.235 | 0.562 |
| Qwen3-Embedding-0.6B | 0.904 | 0.172 | 0.732 | 0.756 | 0.170 | 0.586 |
| Arctic-Embed-L | 0.888 | 0.155 | 0.733 | 0.748 | 0.146 | 0.602 |
| E5-Mistral-7B | 0.583 | 0.067 | 0.516 | 0.443 | 0.060 | 0.383 |

Table 3 and the companion experiments establish five quantitative findings: (1) every single-vector dense encoder degrades severely from low to high spread (Recall@20 drop `0.497–0.733`), with the best encoder `Nemotron-3-Embed-1B` reaching only `0.456` high-spread Recall@20 and `Qwen3-Embedding-8B` falling to `0.235`; (2) under leave-one-out spread binning, sparse retrievers overtake all dense models at high spread (BM25 drops only `0.755 -> 0.492`, vs. `Qwen3-Embedding-8B` `0.931 -> 0.228`), with an even starker MRR@20 contrast (`0.009–0.023` sparse drop vs. `0.18–0.41` dense drop); (3) scaling distractors `20K -> 369K` raises relative Recall@10 loss from `5%` to `52%` at high spread for `Qwen3-Embedding-4B` (`1.3% -> 39.0%` for `Nemotron-3-Embed-1B`); (4) in Table 1, top-100 reranking barely helps single-vector high-spread recall (`0.236 -> 0.246`) and full fine-tuning lifts mean Recall@10 only `0.527 -> 0.560`, whereas 7-sub-query decomposition `QD(7)` jumps high-spread Recall@20 to `0.628` (cutting the low-to-high drop from `0.702` to `0.191`); and (5) in Table 2, high-spread required-claim coverage drops to `0.277–0.540` (vs. `0.895–0.918` under Gold Context), with missing source passages explaining **93%–97%** of the coverage gap.

[arXiv:2612.14861v1](https://arxiv.org/html/2612.14861v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

SpreadRAG rigorously isolates single-vector geometric dispersion and distractor amplification, yet synthetic Qwen-family construction/judging, Wikipedia-only text passages, and unmatched multi-query compute budgets limit direct deployment transfer.

- **Limitations & confounders:** Queries are synthesized by `Qwen3.5-27B` from `Qwen3-Embedding-4B`-selected passage sets, and both two-sided label validation and downstream required-claim judging rely on `Qwen3.6-27B` without an independent human audit quantifying residual label noise. The corpus is restricted to English Wikipedia paragraphs (`20231101.en`) without tables, code, live web pages, or proprietary enterprise documents. Post-validation spread still correlates moderately with evidence count (`corr(rho, m) = 0.54`), so valid cross-method claims must stratify within fixed $m$. Multi-query `QD(n)` performs $n$ full-corpus searches and is not compute- or latency-matched against single-vector or hybrid dense+sparse baselines, and multi-vector late-interaction (ColBERT) or iterative agentic retrieval loops are not yet benchmarked on the high-spread tail.
- **Remaining gap & next control:** Compute-matched comparisons among late-interaction multi-vector retrievers, sparse–dense hybrids, and iterative agentic search remain untested on SpreadRAG's high-spread regime. Next controls should benchmark ColBERT-style and hybrid retrievers under matched latency budgets, add a human-audited gold validation slice, and extend geometric spread stress-testing beyond encyclopedic text.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.14861v1](https://arxiv.org/html/2612.14861v1) · [Hugging Face](https://huggingface.co/datasets/Sahngmin/SpreadRAG)
