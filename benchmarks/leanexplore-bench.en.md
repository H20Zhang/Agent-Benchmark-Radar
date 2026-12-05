# LeanExplore Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2612.00494v1)<br>
> **Lean Finder — Test MRR@10: 83.4%** (best of 4 pooled hosted engines (±1.2, 92.6% Success@10)); **LeanSearch — Test MRR@10: 73.6%** (second among hosted engines (±1.4); unreleased dev-tuned Lumen scores 92.5% on a separate reference arm)<br>
> <sub>Table 6: all 2,560 LeanExplore Bench test queries (equal mean of four 640-query buckets) constrained to Jan-2026 Mathlib declarations with Claude Opus 5.5 pooled multi-answer relevance grading and 95% bootstrap intervals across 4 hosted engines plus 2 separate reference arms. <em>All pooled extra answers are graded by a single LLM (Claude Opus 5.5) with no human review yet, hosted engines index different Mathlib versions, and unreleased dev-tuned Lumen must not be ranked with hosted engines.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](leanexplore-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/leanexplore-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Evaluates Lean 4 Mathlib declaration retrieval across 3,200 queries (640 dev / 2,560 test) spanning 4 buckets (9 query forms: names/keywords, natural language, formal statements/proof states, and real Zulip questions) via an engine-agnostic CLI and pooled multi-answer relevance keys. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Documents and corpora` · `Code and research workspaces` · `Retrieval quality` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.00494v1) · [💻 Code](https://github.com/lean-explore/lean-explore-bench) · [📦 Data](https://huggingface.co/datasets/project-numina/lean-explore-bench) · [🏆 Leaderboard](https://www.leanexplore.com/research/benchmark) · [📊 Results JSON](../data/results/leanexplore-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/bed09d9171f2ce6761b366a090360ab533650cf8) |
| **Related Benchmarks** | [Bright-Pro](bright-pro.en.md) · [MC-Search](mc-search.en.md) · [EnterpriseRAG-Bench](enterpriserag-bench.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/leanexplore-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/leanexplore-bench-light.svg" />
  <img alt="LeanExplore Bench primary-track score comparison chart (Test MRR@10 (%))" src="../assets/charts/leanexplore-bench-light.svg" width="100%" />
</picture>

<sub>Test MRR@10 (%) · 11 recorded entries · Best recorded: 83.4% (Lean Finder) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/leanexplore-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all sections of the primary paper covering the 4-bucket / 9-form query taxonomy, Jan-2026 Mathlib existence constraint, blinded Claude Opus 5.5 pooling protocol, main Table 6 test results, Figure 1 Success@k curves, and Section 5 bias analysis, and verified the Apache-2.0 CLI repo, CC BY 4.0 Hugging Face dataset, and official benchmark webpage. No experiment reproduction.

[arXiv:2612.00494v1](https://arxiv.org/html/2612.00494v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

LeanExplore Bench measures **heterogeneous formal-mathematics declaration retrieval over Lean 4 Mathlib**, testing how well retrieval systems locate reusable lemmas for theorem-proving agents and working mathematicians.

- **Measurement object & construction:** The benchmark comprises 3,200 queries (640 dev for system tuning; 2,560 held-out test) split evenly into four 800-query buckets (640 test each) across 9 realistic query forms: (1) **Names and keywords** (partial/misremembered names and fragments); (2) **Natural language** (informal mathematical descriptions); (3) **Formal** (Lean type signatures and intermediate proof states); and (4) **Real questions** (extracted and cleaned from actual Lean Zulip threads, averaging 2.4 acceptable declarations per query). Every benchmark target is constrained to declarations that existed in Mathlib by Jan 2026 so older indices are not unfairly penalized.
- **Compared to prior benchmarks:** Unlike general reasoning-retrieval suites such as [BRIGHT](bright.en.md) or domain patent retrieval such as [ChemCLIR-Bench](chemclir-bench.en.md), LeanExplore Bench is the first public Lean 4 retrieval benchmark spanning all nine formal/informal query forms with IR-style pooled multi-answer relevance keys. Blinded pooling across five engines added 2,026 valid answers across 1,253 test queries, demonstrating that single-answer keys understate hosted search engines by 8–12 MRR@10 points.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The Apache-2.0 CLI (`leb score`, `leb-build pool`) accepts engine-agnostic JSONL top-10 prediction files from any local retriever or hosted service, while **strictly separating the 4 public hosted engines from the two non-comparable reference arms**.

- **Evaluation protocol & controls:** The primary metric is unweighted **Test MRR@10 (%)** across the four 640-query buckets (crediting the first grade-2 or grade-3 declaration in top-10 as `1/n`), reported with 10,000-resample 95% bootstrap intervals alongside Success@1 and Success@10. Top-10 predictions from the 4 public hosted engines (queried Nov 11–28, 2026) and the development system Lumen were anonymized and pooled for blinded multi-answer relevance grading by Claude Opus 5.5.
- **Cross-system comparison boundary:** **Lumen** is the authors' unreleased dev-tuned multi-stage pipeline (`Qwen3-Embedding-8B` + BM25 + LightGBM + `Qwen3-Reranker-4B` + proprietary `Jev 1.14.0`) that indexes the exact LeanExplore declaration descriptions seen by the query writer on the 3 written buckets (giving it lexical overlap absent on Real Questions); **BM25** was not graded for extra pooled answers and therefore represents a strict lower bound. Our structured primary track consequently contains only the 4 pooled public hosted engines, isolating Lumen and BM25 on a secondary reference track.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 6: LeanExplore Bench test split (2,560 queries, unweighted mean of four 640-query buckets) reporting MRR@10 (%) with 95% bootstrap half-widths (10,000 resamples); the 4 hosted engines and dev-tuned Lumen participated in blinded Claude Opus 5.5 pooling, while unpooled BM25 is a lower-bound reference.

| System | Group | Names & Keywords (%) | Natural Language (%) | Formal (%) | Real Questions (%) | Benchmark Score (%) |
|---|---|---|---|---|---|---|
| Lean Finder | Hosted | 83.0 ± 2.5 | 92.7 ± 1.6 | 92.1 ± 1.8 | 66.0 ± 3.3 | 83.4 ± 1.2 |
| LeanSearch | Hosted | 74.6 ± 2.8 | 82.5 ± 2.3 | 79.5 ± 2.5 | 57.7 ± 3.3 | 73.6 ± 1.4 |
| Octo Search | Hosted | 70.3 ± 2.9 | 75.2 ± 2.7 | 70.9 ± 2.8 | 51.7 ± 3.4 | 67.0 ± 1.5 |
| LeanExplore | Hosted | 66.6 ± 2.9 | 63.2 ± 3.0 | 27.6 ± 2.7 | 36.2 ± 3.3 | 48.4 ± 1.5 |
| Lumen | Dev ref | 94.0 ± 1.5 | 97.5 ± 1.0 | 97.3 ± 1.1 | 81.2 ± 2.7 | 92.5 ± 0.9 |
| BM25 | Lower bound | 42.6 ± 3.3 | 21.8 ± 2.6 | 46.4 ± 3.0 | 14.8 ± 2.4 | 31.4 ± 1.4 |

Across all four buckets, the 4 hosted engines preserve an identical strict ordering separated beyond 95% bootstrap CIs: Lean Finder leads at 83.4 ± 1.2% (77.8% Success@1, 92.6% Success@10), followed by LeanSearch (73.6 ± 1.4%; 62.8% Success@1, 91.3% Success@10) and Octo Search (67.0 ± 1.5%), whereas LeanExplore's description-only index collapses to 27.6% on Formal queries—below lexical BM25 (46.4%). Real Zulip Questions remain the hardest regime across the board (64/640 queries missed in top-10 by all four hosted engines), pulling even unreleased Lumen down to 81.2%.

[arXiv:2612.00494v1](https://arxiv.org/html/2612.00494v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

LeanExplore Bench establishes a rigorous, multi-answer IR protocol for Lean 4 theorem retrieval, yet single-LLM pooling, mismatched hosted indices, and description-overlap bias bound interpretation.

- **Limitations & confounders:** All 2,026 pooled extra answers were graded solely by Claude Opus 5.5 with zero human mathematician review so far, introducing judge error and pooling-incompleteness penalties for new engines outside the original pool. Written-bucket query generation exposed LeanExplore descriptions, favoring Lumen on the first three buckets, while older Zulip threads in Real Questions may overlap with Lean Finder's unreleased training data. Hosted services also index different Mathlib versions (7.4% of Octo Search, 7.0% of LeanSearch, and 3.9% of Lean Finder predictions fall outside the July 2026 corpus), Lumen's final reranker (`Jev 1.14.0`) is proprietary, and the benchmark contains no unanswerable queries.
- **Remaining gap & next control:** Static declaration MRR@10 does not yet measure downstream proof-completion lift inside interactive theorem-proving agents. Next controls should audit a human-verified subset of pooled labels, provide standardized incremental pooling for new open retrievers on a single frozen Mathlib snapshot, add unanswerable abstention queries, and link retrieval rankings to end-to-end ATP pass rates.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.00494v1](https://arxiv.org/html/2612.00494v1) · [GitHub](https://github.com/lean-explore/lean-explore-bench) · [Hugging Face Dataset](https://huggingface.co/datasets/project-numina/lean-explore-bench) · [Leaderboard](https://www.leanexplore.com/research/benchmark)
