# MoL-SQL: a controlled benchmark for mixture-of-language Text-to-SQL

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-17` · [Original source](https://arxiv.org/html/2611.22333v1)<br>
> **DeepEye-L+DFS / Qwen3.6-35B-A3B — MoL-Cube EX: 55.4%** (best DB-grounded pipeline (Δ_V +1.0)); **FS / Gemini 3.1 Pro — MoL-Cube EX: 49.1%** (best Few-Shot LLM (Δ_V +10.4))<br>
> <sub>Tables IV & V, MoL-Cube factorial split (480 logical tasks × 8 language cells = 3,840 realizations) Execution Accuracy EX (%): 8 LLMs under matched Few-Shot and DB-grounded pipelines. <em>Covers English–Chinese and SQLite only, and MoL-Cube diagnostically enriches value-bearing items (69% vs. 21% in MoL-Full) rather than reflecting deployment prevalence.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mol-sql.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mol-sql.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-17` |
| **Core Focus** | A controlled factorial benchmark for Mixture-of-Language Text-to-SQL that independently varies question, schema, and stored-value languages across execution-verified English–Chinese database realizations. |
| **Evaluation Facets** | `Text-to-SQL` · `Data understanding and exploration` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.22333v1) · [💻 Code](https://github.com/MoL-SQL/MoL-SQL) · [📊 Results JSON](../data/results/mol-sql.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/18bcb8e27c8ce23a57cbdc8e461b8befa203df72) |
| **Related Benchmarks** | [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [BIRD](bird.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mol-sql-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mol-sql-light.svg" />
  <img alt="MoL-SQL primary-track score comparison chart (Execution Accuracy EX (%))" src="../assets/charts/mol-sql-light.svg" width="100%" />
</picture>

<sub>Execution Accuracy EX (%) · 22 recorded entries · 8 backbone models · Best recorded: 55.4% (DeepEye-L+DFS / Qwen3.6-35B-A3B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mol-sql.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary problem formulation, MoL-Migration pipeline, human quality evaluation, model and method experiments, and limitations; verified the official GitHub repository responds online. No experiment reproduction or independent figure-pixel inspection.

[arXiv:2611.22333v1](https://arxiv.org/html/2611.22333v1) · [Official code](https://github.com/MoL-SQL/MoL-SQL)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

MoL-SQL reframes multilingual Text-to-SQL from question-only translation into a controlled factorial design `L = (ℓ_Q, ℓ_S, ℓ_V)` that independently switches question (Q), schema identifier (S), and stored-value (V) languages while holding each logical task, database semantics, and gold result fixed.

- **MoL-Migration & four-level entity mapping:** The framework migrates held-out splits from five complementary benchmarks—Spider, KaggleDBQA, BIRD mini-dev, answerable EHRSQL, and natively Chinese BULL (44 logical SQLite databases, 176 language materializations). Column dependency graphs (explicit foreign keys plus >=30%-overlap implicit edges) group entity clusters so `Qwen3-Plus` builds one shared entity map `M = M_S ∪ M_V` (200 tables, 1,600 columns, 11,929 values, and 312 fixed code/ID literals). Schemas, stored values, CHECK constraints, views, and scope-qualified AST gold queries migrate in lockstep under mandatory execution-equivalence checks (`Exec(Y', D') ≅ M(Exec(Y, D))`), after which target questions are regenerated from verified `(D', Y')`. Every cross-lingual entity mapping is graded into four difficulty levels (Table I): Level 0 invariant (dates/IDs), Level 1 dictionary gloss, Level 2 external convention (transliterations, official names such as `JetBlue Airways` ↔ `捷蓝航空`, medical terms like `HGB`), and Level 3 database-specific codes/conventions (e.g., `Admission = '+'`).
- **Dual splits & human audit:** `MoL-Full` provides 16,892 realizations (4,223 logical tasks × 4 coupled Q×DB cells), while `MoL-Cube` draws 96 tasks per source (480 logical tasks × all 8 `2×2×2` cells = 3,840 realizations, enriched to 69% value-bearing with 117 schema-only controls). Three bilingual SQL annotators evaluating 100 sampled realizations (1–5 scale) score 4.57 for semantic fidelity, 4.60 for naturalness, and 4.27 for entity grounding.
- **Compared to prior benchmarks:** Unlike CSpider (where untranslated DB values leave nearly one-fifth of gold queries returning empty results), MultiSpider (which keeps English entities in Chinese questions), or disjoint-workload corpora like FinSQL and TACO, MoL-SQL eliminates translation breakage and isolates `Δ_Q`, `Δ_S`, and `Δ_V` on paired realizations of identical tasks.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Model comparisons run all eight LLMs under the identical five-shot English Spider prompt (`FS`) on `MoL-Cube` (3,840 realizations) to isolate backbone capability, while method comparisons use two small-active-parameter open-weight backbones (`Qwen3.6-35B-A3B` and `DeepSeek-V4-Flash`) for reproducible cross-family evaluation.

- **Four method families & metrics:** (1) Generation-only: zero-shot (`ZS`), five-shot (`FS`), `ZS-CoT`, and retrieved-demo `DFS-CoT`; (2) Language alignment: `QTrans` (in-call question translation into DB language); (3) Value access: `DFS-CoT+VR` (adding DeepEye-SQL target-database cell retrieval); and (4) DB-grounded pipeline: `DeepEye-L` and `DeepEye-L+DFS` (schema linking, value retrieval, three generators, revision, selection—run on `Qwen3.6-35B-A3B` only due to compute budget). Execution Accuracy (`EX %`) is primary, paired with component main effects (`Δ_Q`, `Δ_S`, `Δ_V`), directional bridging cost `B^c_{d,t}`, and literal grounding accuracy (`LGA`, lower bound).
- **Zero-bridging sanity control:** On paired cells requiring no cross-lingual value bridging and on the 117 schema-only controls, `Δ_V` remains between `-1.6` and `+3.1` points across all 20 runs and near zero overall, confirming observed gaps come from cross-lingual entity bridging rather than migration artifacts.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table IV (MoL-Cube, 480 logical tasks × 8 Q/S/V language cells = 3,840 realizations): 8 LLMs evaluated under the identical 5-shot English Spider prompt (FS), reporting Execution Accuracy EX (%) and main language gaps Δ_Q, Δ_S, and Δ_V (percentage points; positive means English is easier).

| Model | EX (%) | Δ_Q (pp) | Δ_S (pp) | Δ_V (pp) |
|---|---|---|---|---|
| Gemini 3.1 Pro | 49.1 | +0.4 | +2.2 | +10.4 |
| Claude Sonnet 4.6 | 44.4 | +0.2 | +4.2 | +7.1 |
| GPT-5.5 | 44.1 | +1.8 | +1.4 | +7.0 |
| DeepSeek-V4-Pro | 42.7 | +1.9 | +4.5 | +6.5 |
| Qwen3.6-27B | 42.4 | -0.4 | +2.4 | +6.1 |
| Qwen3.5-397B-A17B | 41.5 | +1.2 | +3.0 | +5.4 |
| DeepSeek-V4-Flash | 40.4 | +0.1 | +4.8 | +6.0 |
| Qwen3.6-35B-A3B | 39.8 | +0.9 | +1.8 | +4.5 |

Source: [Table IV; Tables V–VI and Sections V-B through V-G](https://arxiv.org/html/2611.22333v1).

- **What the comparison supports:** (1) Stronger models widen the value gap—across all eight models, EX and `Δ_V` correlate at Spearman `ρ = 0.98` (`0.85` without code-switched items) because scaling boosts `V_en` cells by +12 points vs. only +6 on `V_zh`; (2) the schema gap `Δ_S` is question-language invariant (every model scores higher on English schemas even for Chinese questions), whereas the value gap is sharply directional (matching English mentions to Chinese stored values loses 10.1–23.3 points vs. only -1.6 to +4.5 in reverse); (3) database value access beats model scale and question translation (Table V): `QTrans` (39.0% / 41.4%) fails to lift EX over `FS` and `DFS-CoT` (45.6% / 46.4%) leaves `Δ_V` unreduced, whereas `DFS-CoT+VR` reaches 51.2% on `DeepSeek-V4-Flash` (surpassing `Gemini 3.1 Pro` FS at 49.1%) and `DeepEye-L+DFS` reaches 55.4% on `Qwen3.6-35B-A3B` while cutting `Δ_V` to `+1.0` and wrong-language literals from 33%–34% to 7%.
- **Strongest alternative explanations:** 52 code-switched Chinese questions retaining verbatim English brand names (e.g., "JetBlue Airways") strongly amplify pooled `Δ_V` (`+23.6` to `+54.3` points on that slice; without them pooled `Δ_V` drops to `+1.8` to `+5.1`); additionally, `MoL-Cube` enriches value-bearing tasks (69% vs. 21% in `MoL-Full`), so its absolute EX is diagnostic rather than a deployment average (e.g., `DFS-CoT` scores 52.3% on `MoL-Full` vs. 45.6%–46.4% on `MoL-Cube`).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MoL-SQL cleanly isolates English–Chinese schema and stored-value gaps on SQLite, but its magnitudes do not directly generalize to other language pairs, enterprise SQL dialects, or unseen private schemas.

- **Limitations & confounders:** First, evaluation is restricted to English–Chinese and SQLite, and execution equivalence is verified only on one static database state rather than universally across states. Second, all 44 databases derive from public benchmarks (Spider, BIRD, KaggleDBQA, EHRSQL, BULL) likely seen in pretraining, which may inflate English-cell accuracy and widen `Δ_V`. Third, `Qwen3-Plus` generated the entity maps, regenerated questions, and pre-labeled difficulties (mitigated by execution checks and human review), and `DeepEye-L` was tested on only one backbone (`Qwen3.6-35B-A3B`) without module-level ablation. Fourth, English-to-Chinese Level-3 value mappings total only 32 instances, too small for reliable estimation.
- **Remaining gap & next control:** Future work should extend independent `Q/S/V` factorization to additional language pairs and non-SQLite DBMSs on uncontaminated private databases, expand Level-3 database-convention value coverage, and run component-wise ablations of schema linking, cross-lingual value retrieval, and SQL revision across multiple backbones.
<!-- EVIDENCE:limitations:END -->
