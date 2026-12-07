# CAT-BIRD & CAT-Spider: Context-Bank Consistency Repair and Distance-Controlled Text-to-SQL Generalization

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-19` · [Original source](https://arxiv.org/html/2611.26775v1)<br>
> **Top-3 Retrieved (Word Overlap) / Gemini-3.8-Flash — CAT-BIRD d2 Execution Accuracy: 87.0%** (+10.5 pp over no context; d0 99.0%, d1 90.0%, d3 79.0%, dmax 77.0%); **Top-3 Retrieved (Word Overlap) / Claude-Sonnet-5 — CAT-BIRD d2 Execution Accuracy: 86.0%** (+7.5 pp over no context; d0 96.7%, d1 90.0%, d3 77.0%, dmax 76.0%)<br>
> <sub>Table 4, Execution Accuracy (%) on CAT-BIRD's 1,097 distance-controlled SQL probes (d0=397, d1=200, d2=200, d3=100, dmax=200) across retrieval and bank-SFT regimes. <em>Reproducibility statement commits to release but no public URL is live in v1; Gemini-3.8-Flash and Claude-Sonnet-5 act as both probe generators/validators and evaluated models, and word-overlap retrieval confounds recall with generalization.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](cat-bird-spider.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/cat-bird-spider.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-19` |
| **Core Focus** | A context-bank hygiene audit (Bank Health Index, semantic-unit ACN scorer, two-track cleaning) paired with Context-Aware Testing (CAT-BIRD: 1,097 probes; CAT-Spider: 953 probes), a distance-controlled Text-to-SQL generalization ladder (d0 to dmax) that separates lookup memorization from compositional convention transfer. |
| **Evaluation Facets** | `Text-to-SQL` · `Business semantics and delivery` · `Databases and tables` · `Retrieval quality` · `Execution success` · `Robustness and safety` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.26775v1) · [📊 Results JSON](../data/results/cat-bird-spider.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/92a551022d0dfe3fb174420cf525ca7b4d8957ac) |
| **Related Benchmarks** | [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.en.md) · [BIRD-Persona](bird-persona.en.md) · [LOCuST](locust.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cat-bird-spider-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cat-bird-spider-light.svg" />
  <img alt="CAT-BIRD &amp; CAT-Spider primary-track score comparison chart (Execution Accuracy (%))" src="../assets/charts/cat-bird-spider-light.svg" width="100%" />
</picture>

<sub>Execution Accuracy (%) · 52 recorded entries · 4 backbone models · Best recorded: 87% (Top-3 Retrieved (Word Overlap) / Gemini 3.8 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/cat-bird-spider.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary HTML and PDF (abstract, semantic-unit ACN formulation, 20,568-pair distilled scorer, BHI audit and two-track cleaning protocol, in-context contrast study, CAT distance-controlled probe pipeline, Tables 1–4, and Appendices A–G) and verified that the Reproducibility Statement commits to open release though no public URL is live in v1. No experiment reproduction.

[arXiv:2611.26775v1](https://arxiv.org/html/2611.26775v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

CAT-BIRD and CAT-Spider introduce two previously unmeasured dimensions in enterprise context-aware Text-to-SQL: **(1) cross-entry convention inconsistency ('context bank rot')** and **(2) a distance-controlled generalization ladder (CAT)** that separates lookup memorization from compositional business-logic transfer.

- **Semantic-unit ACN scorer and Bank Health Index (BHI):** Queries and SQL are decomposed into atomic semantic units, and a LoRA-distilled Qwen3.6-27B pairwise scorer trained on 20,568 pairs (208 databases) predicts Align ($\hat{\alpha}$), Conflict ($\hat{\beta}$), and Novel ($\hat{\omega}$) profiles (held-out BIRD-dev: $\hat{\alpha}$ Spearman 0.970, $\hat{\beta}$ AUC 0.982; real pairs: 0.855 / 0.872). Scanning full banks yields BHI scores of 86.8 (BIRD-train), 88.6 (BIRD-dev), 87.4 (Spider-train), and just 66.1 on LiveSQLBench. A two-track cleaning protocol aligns with independent BIRD-Platinum expert audits on 92.4% of BIRD-train removals (+2.6 pp avg SFT gain), while consistent vs. opposite in-context conventions swing accuracy by +13.3 pp on paired probes and +29.8 pp on outside probes.
- **Distance-controlled CAT ladder (CAT-BIRD & CAT-Spider):** Probes are stratified by nearest-bank semantic overlap $\hat{\alpha}$ into five buckets—$d_0$ (rephrases, $\hat{\alpha}\ge 0.70$), $d_1$ ($[0.55, 0.85)$), $d_2$ (~50% novel logic, $[0.35, 0.55)$), $d_3$ ($[0.15, 0.35)$), and $d_{\max}$ (real questions on unseen databases)—with post-hoc difficulty matching holding CAT-BIRD's no-context baseline flat (74.0%–78.0%) so gains above no-context cleanly track convention transfer.
- **Compared to prior benchmarks:** Relative to `BIRD`, `Spider`, `BIRD-Persona` (user phrasing personas), and `BIRD-Fanout-GrainTraps` (join fan-out traps), CAT directly measures context-bank hygiene and diagnoses whether retrieval or fine-tuning genuinely generalizes beyond memorized query templates.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

CAT-BIRD comprises 1,097 probes ($d_0=397, d_1=200, d_2=200, d_3=100, d_{\max}=200$) over a cleaned 1,501-entry / 14-database bank; CAT-Spider comprises 953 probes ($d_0=314, d_1=200, d_2=149, d_3=90, d_{\max}=200$) over a cleaned 1,833-entry / 42-database bank. All outputs are scored deterministically by SQL Execution Accuracy (EX%) on SQLite/PostgreSQL.

- **Primary track and strict separation:** This radar adopts `cat-bird-d2-accuracy` ($n=200$, ~50% novel logic) as the primary track because $d_0$ saturates near 98%–99% via pure memorization whereas $d_2$ maximizes contrast between retrieval transfer and SFT overfitting regression; $d_0/d_1/d_3/d_{\max}$ and CAT-Spider $d_2$ remain on separate non-pooled tracks.
- **Retrieval vs. fine-tuning controls:** Frontier models (`Gemini-3.8-Flash`, `Claude-Sonnet-5`) compare schema-only No Context against word-overlap Top-3 retrieval; open-weight models (`Gemma-4-12B`, `Qwen2.5-7B`) compare Base against 20-epoch LoRA Bank SFT (evaluated without retrieved context), with `Qwen2.5-7B` adding a size- and distribution-matched No-Bank Control SFT arm.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4 (CAT-BIRD, 1,097 probes over a cleaned 1,501-entry / 14-DB context bank; d0=397, d1=200, d2=200, d3=100, dmax=200 with difficulty-matched no-context baseline; fine-tuned rows at epoch 20 with no retrieved context): Execution Accuracy (%) across distance tiers.

| Model & System | d0 (%) | d1 (%) | d2 (%) | d3 (%) | dmax (%) |
|---|---|---|---|---|---|
| Gemini-3.8-Flash (Top-3 retrieved) | 99.0 | 90.0 | 87.0 | 79.0 | 77.0 |
| Gemini-3.8-Flash (No context) | 76.8 | 78.0 | 76.5 | 76.0 | 74.0 |
| Claude-Sonnet-5 (Top-3 retrieved) | 96.7 | 90.0 | 86.0 | 77.0 | 76.0 |
| Claude-Sonnet-5 (No context) | 75.8 | 76.5 | 78.5 | 78.0 | 71.0 |
| Gemma-4-12B (Base) | 71.8 | 67.5 | 73.0 | 65.0 | 69.0 |
| Gemma-4-12B (Bank SFT) | 98.0 | 75.0 | 58.0 | 62.0 | 57.0 |
| Qwen2.5-7B (Bank SFT) | 92.4 | 55.0 | 45.5 | 41.0 | 48.0 |
| Qwen2.5-7B (No-bank control SFT) | 54.4 | 39.5 | 36.5 | 40.0 | 46.0 |
| Qwen2.5-7B (Base) | 48.4 | 35.5 | 40.0 | 37.0 | 33.5 |

Source: [Table 4 (CAT-BIRD); Section 6 & Appendix F (CAT-Spider)](https://arxiv.org/html/2611.26775v1).

- **What the comparison supports:** (1) **Retrieval gains decay sharply with semantic distance:** Against flat no-context baselines, Top-3 retrieval boosts `Gemini-3.8-Flash` and `Claude-Sonnet-5` by +22.2 and +20.9 pp at $d_0$ (99.0% / 96.7%) and retains +10.5 and +7.5 pp at $d_2$ (87.0% / 86.0%), but drops to +3.0 and -1.0 pp at $d_3$. (2) **Bank SFT induces severe memorization regression on strong bases:** 20-epoch Bank SFT lifts `Gemma-4-12B` to 98.0% (+26.2 pp) at $d_0$ yet degrades $d_2$ by -15.0 pp (73.0%→58.0%) and $d_{\max}$ by -12.0 pp (69.0%→57.0%), proving that unstratified benchmarks can reward destructive overfitting. (3) **Weaker bases still gain from bank SFT:** `Qwen2.5-7B` Bank SFT beats No-Bank Control SFT by +9.0 pp at $d_2$ (45.5% vs. 36.5%), replicating on CAT-Spider $d_2$ (51.0% vs. 42.3%).
- **Strongest alternative explanations:** Word-overlap Top-3 retrieval confounds retriever recall failure with reasoning-transfer failure at $d_3$; moreover, `Gemma-4-12B` lacks a matched No-Bank Control SFT arm and 20 epochs explicitly probes the high-memorization regime.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

CAT-BIRD and CAT-Spider sharply expose context-bank rot and the memorization illusion at $d_0$, but pending artifact release, generator-evaluator coupling, and retriever confounders bound current conclusions.

- **Limitations & confounders:** First, while the Reproducibility Statement commits to releasing the CAT pipeline, CAT-BIRD/CAT-Spider benchmarks, distilled scorer weights, and cleaning ledgers, no public repository or dataset URL is live in v1. Second, `Gemini-3.8-Flash` and `Claude-Sonnet-5` serve simultaneously as probe generators/validators and as the evaluated retrieval models, without an independent human gold audit of synthetic probes. Third, flat no-context baselines rely on post-hoc probe selection and are not achieved on CAT-Spider $d_2/d_3$. Fourth, $d_3$ is small ($n=100$, ~±8 pp binomial CI) and runs use a single seed.
- **Remaining gap & next control:** Next steps require publishing the promised datasets, scorer weights, and cleaning ledgers, evaluating disjoint model families never used in probe generation, pairing oracle-context and dense-retriever ablations to decouple recall from generalization, and adding early-stopped SFT checkpoints plus human gold audits.
<!-- EVIDENCE:limitations:END -->
