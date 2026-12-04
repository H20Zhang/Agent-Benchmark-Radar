# UniCoRn

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-25` · [Original source](https://arxiv.org/html/2611.35302v1)<br>
> **Comp-H (τ=0.2, 74.6% comp.) — Integration Mean Judge: 0.63** (best joint hard compressor (68.9% Evi.Recall, 79.3 N@5)); **Semantic HL (τ=0.1, 77.3% comp.) — Integration Mean Judge: 0.57** (best public baseline (followed by OpenProvence at 0.56))<br>
> <sub>Table 18: UniCoRn Integration Test across 17 datasets / 10 domains / 5 languages (12,775 queries, fixed top-50 candidate pool reranked to top-5, ~75% target compression; Qwen3.5-9B reader, Qwen3.5-35B-A3B judge) reporting mean Judge accuracy (0–1). <em>Fixed-rate soft compressors (Comp-S, OSCAR) operate at ~93.6% compression rather than ~75%, and compressors without native reranking scores rely on external BGE-M3 reranking.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](unicorn.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/unicorn.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-11-25` |
| **Core Focus** | Three-tier benchmark (unit, 17-dataset integration, and dynamic agentic system testing) jointly evaluating RAG context compression, reranking alignment, and answer-critical evidence preservation. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Reliability and robustness` · `Documents and corpora` · `Multi-source and heterogeneous data` · `Answer quality` · `Retrieval quality` · `Efficiency and cost` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.35302v1) · [💻 Code](https://github.com/byunsj/unicorn-benchmark) · [📊 Results JSON](../data/results/unicorn.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/76ef5a64d5674151657a1af6722058bec37bcbf7) |
| **Related Benchmarks** | [Agent Retrieval Bench](agent-retrieval-bench.en.md) · [MExAS](mexas.en.md) · [EnterpriseRAG-Bench](enterpriserag-bench.en.md) · [MERRIN](merrin.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/unicorn-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/unicorn-light.svg" />
  <img alt="UniCoRn primary-track score comparison chart (Mean Judge (0–1))" src="../assets/charts/unicorn-light.svg" width="100%" />
</picture>

<sub>Mean Judge (0–1) · 23 recorded entries · 2 backbone models · Best recorded: 0.63 (Comp-H (t=0.2) / Qwen3.5-9B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/unicorn.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary three-tier evaluation architecture (Tables 1–3), reranking–compression alignment diagnostics (Table 11), Unit/Integration/System results (Tables 4–6, 15, 18–19), and Limitations section, and verified the official GitHub repository. No experiment reproduction.

[arXiv:2611.35302v1](https://arxiv.org/html/2611.35302v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

UniCoRn makes the **joint interaction of context compression and reranking** an explicit evaluation object, linking isolated pruning failures, fixed-pool multilingual generalization, and closed-loop search-agent robustness across three tiers.

- **Measurement object & construction:** (1) **Unit Test (100 retrieval-free queries)** isolates 10 mechanistic failure modes (multi-hop long docs, numerical tables, scattered evidence, adversarial distractors, cross-lingual); (2) **Integration Test (12,775 queries, fixed top-50 pools)** spans 17 datasets, 10 domains, and 5 languages (EN/FR/JA/KO/DE) with 30,368 gold pairs annotated for evidence spans; (3) **System Test (1,076 dynamic queries)** embeds compressors inside live BrowseComp-Plus and OfficeQA agents where compressed context steers subsequent search calls.
- **Compared to prior benchmarks:** BEIR and BRIGHT evaluate ranking without pruning, while compression papers typically report clean QA accuracy alone. UniCoRn introduces three **reranking–compression alignment diagnostics** (Table 11: Top-1 emptied rate M1, Spearman rank-vs-kept alignment M2, downstream drop when rank-1 is emptied M3) plus gold-span Evidence Recall, and trains matched hard (`Comp-H`) and soft (`Comp-S`) compressors for direct paradigm comparison.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Each tier fixes the reader LLM, judge model, and candidate pools, comparing 11 public compression baselines and two trained models at matched ~75% (Table 18) and ~93.6% (Table 19) compression operating points.

- **Evaluation protocol & controls:** Unit and Integration tiers fix Qwen3.5-9B (temperature 0, 256-token max) as reader and Qwen3.5-35B-A3B (temperature 0, yes/no probability) as judge (cross-checked against GLM-5.2 in Table 16); System Test uses `gpt-oss-120B` (medium effort, 10,000-token cap).
- **Cross-method comparison boundary:** Methods lacking native document-level reranking scores (Semantic HL, Sentinel, RECOMP, LLMLingua-2, Comp-S, OSCAR) rely on external BGE-M3 reranking. Fixed-rate soft compressors (Comp-S, OSCAR) compress at ~93.6% rather than ~75%, so Table 18 cannot be read as an equal-compression comparison against hard pruning without also consulting Table 19.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 18: UniCoRn Integration Test across 17 datasets (10 domains, 5 languages, 12,775 queries), fixed top-50 pool reranked to top-5, Qwen3.5-9B reader (temperature 0), Qwen3.5-35B-A3B judge; each method at threshold closest to 75% compression (soft compressors Comp-S/OSCAR fixed at 93.6%), reporting Ratio (%), Judge (0–1), Evi.Recall (%), and N@5 (%).

| Method | Type | Ratio (%) | Judge (0–1) | Evi.Recall (%) | N@5 (%) |
|---|---|---|---|---|---|
| Comp-H (t=0.2) | Hard | 74.6 | 0.63 | 68.9 | 79.3 |
| Semantic HL (t=0.1) | Hard | 77.3 | 0.57 | 57.2 | 73.0 |
| OpenProvence (t=0.2) | Hard | 74.4 | 0.56 | 57.0 | 73.3 |
| DSLR-Zerank (t=0.5) | Hard | 75.1 | 0.51 | 46.4 | 70.2 |
| Provence (t=0.1) | Hard | 73.6 | 0.51 | 43.8 | 64.7 |
| Sentinel (t=0.1) | Hard | 77.2 | 0.46 | 40.2 | 73.0 |
| RECOMP (t=0.6) | Hard | 70.0 | 0.42 | 35.5 | 73.0 |
| XProvence (t=0.3) | Hard | 77.4 | 0.37 | 27.6 | 65.0 |
| Comp-S (fixed) | Soft | 93.6 | 0.36 | — | 73.0 |
| OSCAR (fixed) | Soft | 93.6 | 0.27 | — | 73.0 |
| LLMLingua-2 (t=0.2) | Token | 76.8 | 0.25 | 1.8 | 73.0 |
| Keyword Snippet | Rule | 80.5 | 0.23 | 16.9 | 52.1 |
| LongLLMLingua (t=0.1) | Token | 63.6 | 0.19 | 11.6 | 64.3 |

At ~75% compression, the jointly trained hard compressor Comp-H leads across every metric (0.63 Judge, 68.9% Evi.Recall, 79.3 N@5) and lifts dynamic BrowseComp-Plus agent accuracy in Table 6 to 64.1% (vs. 45.9% rerank-only) while cutting total tokens by 38.4%. Among public baselines, sentence-level Semantic HL (0.57) and OpenProvence (0.56) far outperform token-level LLMLingua-2 (0.25; 1.8% evidence recall).

[arXiv:2611.35302v1](https://arxiv.org/html/2611.35302v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

UniCoRn bridges mechanistic compression tests and live agent search, yet inherited dataset noise, reader lock-in, and asymmetric soft-compression diagnostics remain key limits.

- **Limitations & confounders:** Repurposing public datasets leaves residual text-unanswerable queries (filtering them keeps rankings nearly unchanged at Spearman ρ=0.993) and skews toward English and high-resource languages; span-level Evidence Recall cannot directly audit latent soft compressors; trained models report single-seed runs and Integration Test fixes a single 9B reader.
- **Remaining gap & next control:** Multimodal visual-token compression and sensitivity across stronger frontier readers (e.g., GPT-6 / Claude Opus 5) remain unmeasured. Next controls should trace full rate–accuracy Pareto frontiers across multiple reader families and seeds.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.35302v1](https://arxiv.org/html/2611.35302v1) · [Official repository](https://github.com/byunsj/unicorn-benchmark)
