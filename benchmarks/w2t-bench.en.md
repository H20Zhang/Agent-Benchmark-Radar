# W2T-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-02` · [Original source](https://arxiv.org/html/2612.03623v1)<br>
> **P3 Adaptive RAG · GPT-6.1-Sol — Mean Cell Accuracy: 89.9%** (highest Round-1 unfilled mean cell accuracy across 3 datasets; 56.0% fully-correct rows with 41% fewer searches than P1); **P1 Value-Wise RAG · GPT-6.1-Sol — Mean Cell Accuracy: 85.1%** (best static pipeline vs. P2 Record-Wise at 70.4%, at $7.88/dataset)<br>
> <sub>Table 4: W2T-Bench Round-1 unfilled-table evaluation across 3 domains (Athlete, City, Product; 150 entities × 8 attributes = 1,200 cells) sharing GPT-6.1-Sol, Exa top-5 search (excluding Wikipedia/Wikidata and reference sites), and deterministic rule-based scoring across 3 web RAG pipelines. <em>Evaluated on a single backbone LLM (GPT-6.1-Sol) and one search API (Exa) over the live web without a parametric-knowledge ablation.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](w2t-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/w2t-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-02` |
| **Core Focus** | Evaluates web-based RAG pipelines on schema-constrained table completion across 3 domains (150 entities × 8 attributes = 1,200 cells) with reference-domain exclusion, post-cutoff 2026 Winter Olympics facts, and judge-free deterministic stage diagnostics. |
| **Evaluation Facets** | `Reasoning-intensive retrieval` · `Iterative agentic search` · `Live and evolving corpora` · `Web and live search` · `Databases and tables` · `Answer quality` · `Retrieval quality` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.03623v1) · [💻 Code](https://github.com/wbsg-uni-mannheim/web-to-table) · [📦 Data](https://github.com/wbsg-uni-mannheim/web-to-table/tree/main/data) · [📊 Results JSON](../data/results/w2t-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/57d83f569d47b56805769c0ed22cc1e24da1e0b7) |
| **Related Benchmarks** | [GISA](gisa.en.md) · [MERRIN](merrin.en.md) · [EvoBrowseComp](evobrowsecomp.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/w2t-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/w2t-bench-light.svg" />
  <img alt="W2T-Bench primary-track score comparison chart (Mean Cell Accuracy (%))" src="../assets/charts/w2t-bench-light.svg" width="100%" />
</picture>

<sub>Mean Cell Accuracy (%) · 9 recorded entries · 1 backbone model · Best recorded: 89.9% (P3 Adaptive RAG / GPT-6.1 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/w2t-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections of the primary paper covering benchmark construction, coverage-by-difficulty stratification, reference-domain exclusion, main Table 4, 3-round live stability Table 5, hard multi-hop Table 7, and 4-stage error attribution Table 9, and inspected the public Apache-2.0 GitHub repo containing schemas, ground truth, and unfilled/partially filled inputs. No experiment reproduction.

[arXiv:2612.03623v1](https://arxiv.org/html/2612.03623v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

W2T-Bench (Web-to-Table) measures **open-web RAG for schema-constrained structured table completion**, diagnosing how retrieval orchestration handles multi-hop comparisons, post-cutoff temporal facts, entity disambiguation, and verified nulls.

- **Measurement object & construction:** The benchmark spans three domains—Product (smartphones), City (demographics and comparative indicators), and Athlete (2026 Milano-Cortina Winter Olympics athletes, explicitly post-cutoff)—each with 50 entities × 8 schema attributes (1,200 total cells including 24 verified null-reference cells) under both Unfilled (1,200 open cells) and stratified 50% Partially-filled (600 open cells) inputs. Every domain stratifies coverage (20 head, 20 mid, 10 tail entities plus namesake ambiguities) across attribute difficulty (3 easy single-fact lookups, 3 medium ambiguous/computed fields, and 2 hard cross-entity comparison or bridge-comparison attributes).
- **Compared to prior benchmarks:** Unlike static document/table QA suites such as [T²-RAGBench](t2-ragbench.en.md) or free-text short-answer web suites such as [LiveBrowseComp](livebrowsecomp.en.md), W2T-Bench explicitly excludes ground-truth reference domains during live retrieval (`wikipedia.org`, `wikidata.org`, `wikimedia.org`, `gsmarena.com`, `imf.org`, `worldpopulationreview.com`, `olympics.com`) and provides fully deterministic, judge-free scoring alongside 4-stage failure attribution (Retrieval → Matching → Extraction → PyDI Fusion).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The paper's three reference pipelines hold the backbone model, search engine, entity-matching prompt, evidence-only extractor, and fusion rules constant while separating Unfilled, 50% Partially-filled, and Fully-Correct Row Rate onto distinct tracks.

- **Evaluation protocol & controls:** All pipelines run `GPT-6.1-Sol` with the Exa search API (top-5 pages per query, reference domains excluded), shared entity matching, evidence-only extraction, PyDI deterministic voting/median fusion, and code-based evaluation (exact/numeric-tolerance/set matching) tracking cell accuracy, output density, fully-correct row rate, null precision/recall, search count, tokens, and USD cost. Only query scheduling varies: P1 (Value-Wise) issues 1 fixed query per open cell (400 searches/dataset unfilled); P2 (Record-Wise) issues 1 omnibus query per entity (50 searches/dataset); P3 (Adaptive) iterates per entity with gap-aware planning (capped at B=6 searches/entity, up to 2 queries/turn, with early stopping).
- **Cross-system comparison boundary:** Within each round, all three pipelines query the same-day live web (and Table 5 verifies that P3 wins all 27 dataset × round × metric cells across 3 fresh-web rounds). However, search volume and cost differ sharply across pipelines (50 vs. 235 vs. 400 searches and $1.61 vs. $5.82 vs. $7.88 per dataset), and no cross-LLM or multi-search-provider comparison is reported.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4: W2T-Bench Round-1 unweighted means across 3 domains (Athlete, City, Product; 150 entities / 1,200 unfilled cells and 600 open partially-filled cells) sharing GPT-6.1-Sol, Exa top-5 search (reference domains excluded), and deterministic rule-based scoring (Output Density, Fully-Correct Rate, Searches, Cost, and Cost/Cell reflect the unfilled-table setting).

| Pipeline | Unfilled Acc (%) | Partial Acc (%) | Output Density (%) | Fully-Correct (%) | Searches | Cost (USD) | Cost/Cell (ct) |
|---|---|---|---|---|---|---|---|
| P3 Adaptive RAG | 89.9 | 91.0 | 92.1 | 56.0 | 235 | 5.82 | 1.59 |
| P1 Value-Wise RAG | 85.1 | 84.6 | 87.9 | 36.0 | 400 | 7.88 | 2.24 |
| P2 Record-Wise RAG | 70.4 | 70.9 | 71.7 | 7.3 | 50 | 1.61 | 0.57 |

P3 Adaptive RAG achieves the highest accuracy on every dataset and both input types (89.9% unfilled, 91.0% partially filled), outperforming the strongest static baseline P1 by +20.0 pp on strict entity-level Fully-Correct Row Rate (56.0% vs. 36.0%; P2 trails at 7.3%) while cutting web searches by 41% (235 vs. 400) and per-dataset cost from $7.88 to $5.82 ($17.46 vs. $23.65 total; 1.59 vs. 2.24 ct/filled cell). Table 7 shows the decisive margin lies on hard multi-hop comparison attributes, where P3 scores 75.0% versus 60.1% for P1 and 25.5% for P2.

[arXiv:2612.03623v1](https://arxiv.org/html/2612.03623v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

W2T-Bench provides a clean, reusable, judge-free diagnostic for web-to-table RAG, yet single-backbone evaluation, live-web volatility, and narrow domain diversity bound external validity.

- **Limitations & confounders:** Results cover only one proprietary LLM (`GPT-6.1-Sol`) and one search API (Exa), leaving cross-model generalization unverified. Live web drift strongly affects scores—an athlete cache captured 10 weeks earlier dropped P1's Athlete accuracy from 96.4% to 87.8%. The three domains represent well-documented public entities, null handling remains brittle across only 24 null-reference cells (P3 partially-filled City null recall drops to 0%), and while prompts forbid memory reliance, parametric leakage on pre-cutoff attributes is not isolated via a no-retrieval control.
- **Remaining gap & next control:** P3 does not carry extracted passages across search turns, and low-coverage enterprise or scientific tables remain untested. Next controls should benchmark diverse open and closed LLM backbones, archive frozen webpage snapshots for zero-drift reruns, add a closed-book parametric-memory ablation, and test cross-turn evidence retention.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.03623v1](https://arxiv.org/html/2612.03623v1) · [GitHub](https://github.com/wbsg-uni-mannheim/web-to-table) · [Dataset](https://github.com/wbsg-uni-mannheim/web-to-table/tree/main/data)
