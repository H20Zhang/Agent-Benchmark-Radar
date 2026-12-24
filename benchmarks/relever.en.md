# RELEVER

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-12` · [Original source](https://arxiv.org/html/2612.19826v1)<br>
> **ColBERTv2 (110M, late-interaction) — Precision@R: 0.245** (best first-stage retriever (nDCG@10 0.375; best dense Qwen3-Emb-8B 0.203)); **Qwen3-Reranker-8B + instr. — Mean Precision@R (top-500): 0.292** (best mean reranker over 18 retrievers' top-500 (best single pipeline 0.355))<br>
> <sub>Table 2: RELEVER across 1,029 queries with R_q>0 and 1.08M Wikipedia paragraphs (exact P@R over 1,007 converged queries), spanning 18 open-weight retrievers and 10 rerankers. <em>Queries are GPT-5.4-synthesized and pool-relative labels come from one GPT-5.2 judge (95% held-out human agreement, kappa=0.889), scoped to single English Wikipedia paragraphs and current/completed relations.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](relever.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/relever.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-12` |
| **Core Focus** | Benchmarks large-scale relation evidence retrieval across 1,100 queries, 1.08M English Wikipedia paragraphs, and 2.24M human-validated pooled judgments, showing top retrievers plateau at 0.245 Precision@R and general MTEB/RTEB rankings fail to transfer. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Reliability and robustness` · `Documents and corpora` · `Retrieval quality` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.19826v1) · [💻 Code](https://github.com/airbagdeer/Relever) · [📦 Data](https://huggingface.co/datasets/deer2222/RELEVER) · [📊 Results JSON](../data/results/relever.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/1bcd5a12d6062d586597cd463408fca781d2855c) |
| **Related Benchmarks** | [EnterpriseRAG-Bench](enterpriserag-bench.en.md) · [SpreadRAG](spreadrag.en.md) · [MERRIN](merrin.en.md) · [T²-RAGBench](t2-ragbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/relever-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/relever-light.svg" />
  <img alt="RELEVER primary-track score comparison chart (Precision@R)" src="../assets/charts/relever-light.svg" width="100%" />
</picture>

<sub>Precision@R · 44 recorded entries · Best recorded: 0.245 (ColBERTv2 (late, 0.11B) / ColBERTv2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/relever.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 7 sections, Limitations, and Appendices A–O of the primary paper (covering Table 1 statistics, Table 2 main results across 18 retrievers, Table 3 false-positive error taxonomy, Tables 4 and 17 reranker panels, Table 5 query naturalness, Table 8 RTEB correlations, Tables 9–10 judge human validation, and Table 14 recall sweeps), and verified the official GitHub repository and Hugging Face dataset are accessible online. No independent experiment reproduction.

[arXiv:2612.19826v1](https://arxiv.org/html/2612.19826v1) · [Official code](https://github.com/airbagdeer/Relever) · [Hugging Face dataset](https://huggingface.co/datasets/deer2222/RELEVER)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

RELEVER (RELation EVidence Retrieval) sets **exhaustive, exact-relation textual evidence retrieval** as its measurement object, requiring systems to retrieve every paragraph in a million-passage corpus that explicitly asserts a directional factual relation `r(x, e)` between a concrete instance `x` of an open dynamic entity type `t` and an anchor entity `e`, while rejecting topically similar distractors that merely co-mention the entities or express adjacent relations.

- **Query formulation & five strict NLI criteria:** Systems receive only a concise natural-language sentence (e.g., "Technology companies partnered with NVIDIA.") backed by an open-vocabulary triple `(t, r, e)`. `GPT-5.4` synthesizes queries across 30 domains followed by two-stage deduplication and zero-evidence filtering, yielding 1,100 queries spanning 619 unique relations, 777 dynamic entity types, and 893 anchor entities (a 200-query human naturalness study rates 60.4% as realistic needs and attributes 22% to machines, on par with human-written MoNaCo at 20%). Relevance is formalized as self-contained paragraph NLI requiring all five criteria simultaneously (Table 18): Type Instantiation, Anchor Grounding, Relational Entailment, Directionality, and Epistemic Factuality (excluding planned, hypothetical, negated, or terminated relations).
- **Compared to prior benchmarks:** Unlike topical zero-shot suites such as [BEIR](beir.en.md) and MTEB/RTEB, single-answer provenance benchmarks like [KILT](kilt.en.md), or reasoning-intensive suites like [BRIGHT](bright.en.md) and [SpreadRAG](spreadrag.en.md), RELEVER pairs open-vocabulary dynamic-type instantiation with exhaustive relational precision (`Precision@R`) at 1.08M-paragraph scale—and demonstrates that general leaderboard standings (MTEB `rho=+0.07`, RTEB `rho=+0.14`) fail to predict relation-evidence retrieval accuracy.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

RELEVER combines dual-formulation corpus mining, exhaustive top-500 pooling across 18 open-weight models, human-calibrated LLM judging, and a controlled 10-reranker second-stage evaluation.

- **Corpus & complete-pool protocol:** Starting from an English Wikipedia paragraph snapshot, BM25 and SPLADE mine candidates using both natural-language queries and instantiated seed sentences to form a shared 1,080,071-paragraph corpus (BM25 and SPLADE are excluded from main comparisons to avoid selection bias; Appendix L notes reference nDCG@10 of 0.218 and 0.335). Evaluated systems comprise the top-10 open-weight models from the 3 June 2026 MTEB and RTEB English leaderboards (16 distinct dense encoders, 0.6B–14B) plus 2 late-interaction models (`ColBERTv2` 0.11B and `jina-v4` late-interaction mode 3.9B), all performing exact full-corpus search from the query sentence alone. Pooling all 18 systems' top-500 lists (2,180,641 pairs) plus iterative extended pooling for high-positive queries (58,878 pairs) produces 2,239,519 judged pairs and 144,514 positives (6.5%), ensuring zero unjudged top-500 results and exact `P@R` on 1,007 of 1,029 queries with `R_q > 0`.
- **Judge validation & error forensics:** After comparing 11 judge setups against 100 tuning gold pairs, the frozen `GPT-5.2 (medium)` judge achieves 95.0% agreement (`Cohen's kappa=0.889`) on 100 held-out human gold pairs and matches inter-human agreement (`kappa=0.71` vs. `0.73`). Auditing 17,310 unique top-10 false positives from `ColBERTv2` and `ICT-Querit-v1` (Table 3) shows 70–80% lack at least one required `(t, r, e)` component, while 29.8% of `ColBERTv2`'s top false positives contain all three components yet suffer from **semantic argument misbinding** (e.g., asserting a partnership with IBM in the same paragraph that mentions NVIDIA hardware).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: RELEVER full evaluation set (1,029 queries with R_q>0 over 1,080,071 English Wikipedia paragraphs and 2,239,519 pooled GPT-5.2 judgments validated at kappa=0.889 held-out human agreement; exact P@R over 1,007 converged queries), reporting macro-averaged nDCG@10, P@10, P@R, MRR, and R@500 (0–1 scale, higher is better) for 18 open-weight retrievers (16 top MTEB/RTEB dense models and 2 late-interaction models) under exact full-corpus search.

| Model | nDCG@10 | P@10 | P@R | MRR | R@500 |
|---|---|---|---|---|---|
| ColBERTv2 | 0.375 | 0.345 | 0.245 | 0.547 | 0.687 |
| jina-v4 (late) | 0.346 | 0.322 | 0.242 | 0.519 | 0.716 |
| ICT-Querit-v1 | 0.316 | 0.294 | 0.197 | 0.479 | 0.577 |
| Qwen3-Emb-8B | 0.304 | 0.286 | 0.203 | 0.458 | 0.582 |
| Qwen3-Emb-4B | 0.298 | 0.280 | 0.192 | 0.448 | 0.534 |
| jina-v5-omni-small | 0.288 | 0.267 | 0.183 | 0.447 | 0.539 |
| MoD-Embedding | 0.280 | 0.260 | 0.184 | 0.439 | 0.539 |
| Octen-4B | 0.271 | 0.252 | 0.181 | 0.432 | 0.550 |
| jasper-en-vl-v1 | 0.271 | 0.248 | 0.186 | 0.442 | 0.577 |
| Jasper-TC-600M | 0.253 | 0.233 | 0.162 | 0.416 | 0.500 |
| Octen-8B | 0.251 | 0.234 | 0.173 | 0.412 | 0.549 |
| Octen-0.6B | 0.247 | 0.225 | 0.159 | 0.410 | 0.481 |
| F2LLM-v2-8B | 0.227 | 0.204 | 0.141 | 0.397 | 0.444 |
| F2LLM-v2-4B | 0.218 | 0.196 | 0.136 | 0.383 | 0.429 |
| F2LLM-v2-14B | 0.217 | 0.196 | 0.143 | 0.384 | 0.454 |
| QZhou-Embedding | 0.205 | 0.192 | 0.122 | 0.354 | 0.369 |
| LGAI-Emb-Preview | 0.187 | 0.177 | 0.146 | 0.324 | 0.492 |
| jina-v5-text-small | 0.109 | 0.103 | 0.073 | 0.207 | 0.265 |

Every evaluated retriever hits a severe frontier ceiling: the 110M-parameter late-interaction model `ColBERTv2` leads the entire benchmark at just **0.245** `P@R` (**0.375** `nDCG@10`, **0.687** `R@500`), joined in the top two by `jina-v4 (late)` (`0.242` `P@R`, `0.346` `nDCG@10`, `0.716` `R@500`)—statistically outperforming all 16 dense models up to 14B parameters (`p<=0.002`). Controlling backbone and training run, `jina-v4`'s late-interaction mode beats its single-vector dense readout (`0.229`) by `+0.117 nDCG@10` (`p<10^-41`). Scaling dense parameter counts yields no monotonic gain (`F2LLM-v2-14B` degrades significantly below `8B`, `Octen-8B` trails `Octen-4B` and drops from RTEB rank #1 to RELEVER rank #11). Second-stage reranking across 10 open-weight rerankers over every retriever's top-500 (Table 4) lifts mean `P@R` from `0.170` to at most **0.292** (`Qwen3-Reranker-8B + instr.`, best single pipeline `0.355`; mean `nDCG@10` `0.259 -> 0.514`), recovering only a quarter of the gap to first-stage `R@500` ceilings (`0.687–0.716`), while 33M `ms-marco-MiniLM` (`0.232`) matches 2.5B `bge-v2-gemma` (`0.232`).

[arXiv:2612.19826v1](https://arxiv.org/html/2612.19826v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

RELEVER turns fine-grained relation-evidence retrieval into a million-passage, human-validated benchmark, yet synthetic queries, pool-relative scoring, single-paragraph English Wikipedia scope, and strict current/completed factuality constrain generalization.

- **Limitations & confounders:** Queries are LLM-synthesized (`GPT-5.4`) and explicitly exclude deterministic one-to-one relations (e.g., `authored by`, `born in`) as well as multi-relation or temporally qualified analyst queries; relevance labels come from one closed-weight judge (`GPT-5.2 medium`) whose 124 human-negative validation sample leaves a 0.4%–5.7% FPR interval at 6.5% positive prevalence (estimated positive precision ~0.80); evaluation is pool-relative, so unpooled future retrievers can be penalized unless judged, and 22 non-convergent high-`R_q` queries (`R_q` up to 3,176) are excluded from `P@R` aggregates; single-paragraph Wikipedia segmentation treats cross-paragraph coreference and ended/refuted relations as negatives.
- **Remaining gap & next control:** RELEVER does not yet cover multi-turn agentic query rewriting, cross-paragraph relational synthesis, status-qualified relations (such as terminated partnerships or refuting claims), or non-Wikipedia enterprise/news corpora. Next controls should train explicit argument-binding late-interaction encoders and evaluate iterative search agents against task-instructed rerankers at matched latency budgets.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.19826v1](https://arxiv.org/html/2612.19826v1) · [GitHub](https://github.com/airbagdeer/Relever) · [Hugging Face](https://huggingface.co/datasets/deer2222/RELEVER)
