# ChemCLIR-Bench: diagnosing language-pair and ranking-depth failures in patent retrieval

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-19` · [Original source](https://arxiv.org/abs/2609.23231)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](chemclir-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/chemclir-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-09-19` |
| **Core Focus** | Tests chemical-patent retrieval across query and document languages, with language-pair, query-origin, ranking-depth, and recoverability diagnostics. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.23231) · [💻 Code](https://github.com/MohammadKhodadad/Multi-Lingual-QAC) · [📦 Data](https://huggingface.co/datasets/MehdiAstaraki/multilingual_GP) · [📊 Results JSON](../data/results/chemclir-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/9effcd489f6077088846a56dd3d6621e5585c70a) |
| **Related Benchmarks** | [BEIR](beir.en.md) · [KILT](kilt.en.md) · [RGB](rgb.en.md) · [BRIGHT](bright.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/chemclir-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/chemclir-bench-light.svg" />
  <img alt="ChemCLIR-Bench primary-track score comparison chart (Google cross R@10)" src="../assets/charts/chemclir-bench-light.svg" width="100%" />
</picture>

<sub>Google cross R@10 · 9 recorded entries · Best recorded: 0.54 R@10 (EmbeddingGemma) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/chemclir-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Complete official HTML Sections 1–5, metrics, uncertainty and limitations, checked with same-version PDF; appendices inspected: A.1–A.4 and all supplemental figures/prompts; HTML omitted prompt bodies S.5–S.9, fully read from recovered PDF; visual checks: PDF Figures 2–3 inspected on rendered pages 6–7. Not performed: No model rerun or independent patent-family equivalence audit

[arXiv v1, 2026-09-19](https://arxiv.org/pdf/2609.23231v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to language-local MIRACL and English-domain ChemTEB, ChemCLIR-Bench fixes target identity via parallel patent language variants to isolate cross-language routes and ranking depth—diagnosing parallel-document retrieval rather than full prior-art search or scientific QA.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

ChemCLIR-Bench treats parallel language versions of each chemical patent as gold targets to separate same-language from cross-language recall.

- **Measurement object & corpora:** Google Patents supplies 23,787 title/abstract versions and 524 queries (adding 400 GPT-5.5 Chinese translations); EPO supplies 11,315 title/abstract/first-claim versions and 198 queries across English, German, and French only.
- **Query generation & gold scope:** GPT-5-mini generates three candidates per document and Sonnet 4.6 selects by faithfulness and technical/conceptual quality across existing-language, missing-language, and all-language modes (creating dual-gold and no-home queries). Labels capture source-patent versions rather than every topically relevant patent.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Eight sub-billion embedders are scored via route-specific language macro-averages and dual-gold depth quantiles, though several model parameters remain undisclosed.

- **Evaluation protocol & route denominators:** Exact checkpoints, prefixes, truncation lengths, and ANN index settings are incompletely specified. Recall is language-macro-averaged over eligible routes (Google’s 261 same-gold vs. 524 cross-gold queries are not fully paired), while paired analyses combine 261 Google + 198 EPO dual-gold queries (459 total).
- **Depth diagnostics:** Over the 459 paired queries, depth tracks 80th percentiles of first same, first foreign, and max paired rank (right-censored beyond 1,000; ± denotes 2,000-draw bootstrap standard error, not 95% CI). XRC compares depths at equal coverage, RRC measures foreign any-hit rate, and ARI partitions top-K shortfalls by what remains missing at 1,000.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Same-language strength need not transfer

Language-macro recall on eligible routes; Google 261 same/524 cross queries, EPO 198 dual-gold queries. Source-patent versions define relevance; different denominators prevent a direct paired interpretation.

| Model | Google same R@10 | Google cross R@10 | EPO same R@10 | EPO cross R@10 |
|---|---|---|---|---|
| embeddinggemma | 0.74 | 0.54 | 0.7 | 0.52 |
| bge-m3 | 0.64 | 0.47 | 0.71 | 0.47 |
| e5-large-instruct | 0.73 | 0.09 | 0.63 | 0.12 |

Source: Table 2 · [Paper](https://arxiv.org/pdf/2609.23231v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Strong same-language scores do not predict cross-language retrieval, yet the 7% top-1,000 miss rate bounds fixed-pool reranking rather than proving an alignment-only cause.

- **Cross-language drop:** Embeddinggemma leads foreign recall (Google 0.54 / EPO 0.52), while e5-large-instruct pairs near-top same-language recall (0.73 / 0.63) with weak cross-language scores (0.09 / 0.12).
- **Residual-miss caveat:** The 7% beyond top-1,000 is unrecoverable only within that fixed pool—deeper first-stage search, query translation, hybrid retrieval, or version-equivalence audits could shift it without establishing alignment as the sole causal barrier.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Unverified patent-version equivalence, small single-rater audits, and internal cohort discrepancies bound interpretation.

- **Limitations & confounders:** Patent variants need not be claim-equivalent and language tags do not verify native authorship (only 34/40 audited Chinese translations passed). Near-ceiling single-rater quality scores (96.9% agreement, AC1=0.97) do not certify poor-query detection; rank depth is not measured latency, tokens, or cost, and no real reranker is run.
- **Internal discrepancies:** Human quality audits report 106/mean 8.40 in prose, 106/mean 8.33 in Figure S.2, and 97 in agreement/limitations without reconciliation. “Five-language average” does not fit EPO (72 English, 58 German, 68 French); EPO prose mixes 11,315 granted triples with Table 1’s 11,315 single-language docs (do not multiply by 3); e5’s cross-recall <0.10 exclusion conflicts with EPO 0.12 under unclear aggregation, and the “alignment-only floor” is operationally a top-1,000 miss rate.
- **Remaining gap & next control:** Disclose exact model/index configs and family/route denominators, audit parallel claim equivalence, pair content-matched queries, and test translation, lexical/hybrid retrieval, and deeper pools.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [beir](beir.en.md) · [ontologybench](ontologybench.en.md) · [commercial-tax](commercial-tax.en.md)
