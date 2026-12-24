# DRM-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-02` · [Original source](https://arxiv.org/html/2612.03740v1)<br>
> **DUNE · Qwen-Flash — DerivedUpdate Accuracy (%): 73.6%** (best DerivedUpdate (84.8% SourceUpdate; 69.2% Avg J)); **A-MEM · Qwen-Flash — DerivedUpdate Accuracy (%): 61.4%** (best prior memory system on DerivedUpdate (highest Avg J at 74.5%))<br>
> <sub>Table 3: DRM-Bench 3,200 scenarios (unweighted SE/EP/Tool macro-average) across 9 systems sharing Qwen-Flash, top-10 retrieval, and GLM-5.3 judge. <em>No public code or dataset URL in arXiv v1; evaluated on a single backbone (Qwen-Flash) and judge (GLM-5.3) over synthetic two-session scenarios.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](drm-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/drm-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-02` |
| **Core Focus** | Evaluates derived memory maintenance across 3,200 two-session scenarios spanning semantic (2,400), episodic (400), and procedural tool-use (400) tracks, testing whether updating a source fact invalidates and revises previously written-back downstream conclusions. |
| **Evaluation Facets** | `State update` · `Structured memory` · `Lifecycle integrity` · `Conversation and long histories` · `Documents and corpora` · `Offline execution traces` · `Answer quality` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.03740v1) · [📊 Results JSON](../data/results/drm-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/a81033447e0f3847e6312791f720aa0b9a2a7be7) |
| **Related Benchmarks** | [CoMem](comem.en.md) · [Revision-Ready Memory](revision-ready-memory.en.md) · [Beyond Recall](beyond-recall.en.md) · [HEAMS](heams.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/drm-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/drm-bench-light.svg" />
  <img alt="DRM-Bench primary-track score comparison chart (DerivedUpdate Accuracy (%))" src="../assets/charts/drm-bench-light.svg" width="100%" />
</picture>

<sub>DerivedUpdate Accuracy (%) · 27 recorded entries · 1 backbone model · Best recorded: 73.6% (DUNE / Qwen-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/drm-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections of the primary paper covering derived-memory maintenance formulation, DRM-Bench 3-track construction and canonical audit (Table 1), graph annotation agreement (Table 2), main Table 3, and follow-up Tables 4–6; no public code or dataset URL is linked in arXiv v1. No experiment reproduction.

[arXiv:2612.03740v1](https://arxiv.org/html/2612.03740v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

DRM-Bench (Derived Memory Maintenance Benchmark, introduced in *DUNE: Keeping Derived Memories Consistent with Changing Facts*) measures **derived memory maintenance (DMM)**—analogous to incremental materialized-view maintenance in databases—testing whether updating one stored source fact propagates to revise downstream conclusions, answers, or plans previously derived from it and written back into memory.

- **Measurement object & construction:** DRM-Bench comprises 3,200 two-session scenarios (6,400 probe QAs per round) spanning three long-term memory forms: **Semantic memory (DRM-SE)** with 2,400 3-hop scenarios grounded in NQ, TriviaQA, SQuAD, HotpotQA, and RACE; **Episodic memory (DRM-EP)** with 400 3-hop scenarios grounded in EpBench's default, world-news, and science-fiction corpora; and **Procedural memory (DRM-Tool)** with 400 2-hop scenarios modifying ToolBench tool-use plans. Scenarios are synthesized via `GPT-5.6-sol` with manual review (Table 1 reports 93.00%–99.75% unique questions). Each scenario enforces a strict five-step write-back loop: ingest Session 1 → answer source and derived probes → **write the model's own Round 1 answers back into memory** → append Session 2 updating the source fact without resetting the store → re-evaluate Round 2 source (`SourceUpdate`) and derived (`DerivedUpdate`) probes.
- **Compared to prior benchmarks:** Unlike direct fact-override or staleness benchmarks such as [MemoryAgentBench](memoryagentbench.en.md) (Selective Forgetting) and [membench (staleness)](membench-staleness.en.md), DRM-Bench explicitly isolates write-back self-pollution—cases where a memoryless model recomputes correctly from the updated source fact, whereas memory systems retrieve and repeat their own stale Round 1 derived answer.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The main evaluation holds the generation/extraction model, retrieval cutoff, and independent judge constant across three RAG baselines, five general-purpose memory systems, and the authors' graph-propagation method `DUNE`, separating source updates from derived updates.

- **Evaluation protocol & controls:** The 9 compared systems include Hash RAG, Dense RAG, BM25 RAG, Mem0, A-MEM, LangMem, LightMem, PowerMem (PowerContext implementation), and `DUNE`. Every method uses `Qwen-Flash` for answer generation and internal memory extraction/updating, top-10 retrieval where applicable, and independent `GLM-5.3` judging over frozen answers. Table 3 reports token F1, overall Judge accuracy (J), Round-2 `SourceUpdate` (Src.), and Round-2 `DerivedUpdate` (Der.) per track and macro-averaged across SE, EP, and Tool.
- **Metric decomposition & comparison boundary:** Table 3 exposes a revealing divergence between pooled Judge score (J) and Round-2 propagation: `A-MEM` scores higher on overall J (74.5% vs. `DUNE`'s 69.2%) yet trails `DUNE` by 12.2 pp on `DerivedUpdate` (61.4% vs. 73.6%), showing why aggregate QA accuracy obscures stale derived memories. Supplementary rebuttal tables (Table 4 on 200 SE scenarios; Table 5 `belief_r` accuracy: DUNE 56.77% vs. 29.53%–37.04% for baselines) further confirm propagation's role in belief consistency.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Macro-averaged results (%) across all 3,200 two-session DRM-Bench scenarios (DRM-SE 2,400, DRM-EP 400, DRM-Tool 400; 6,400 QAs/round); all methods share Qwen-Flash for answer generation and memory extraction/update, top-10 retrieval, and independent GLM-5.3 judging.

| Method | Avg F1 (%) | Avg J (%) | Avg Src. (%) | Avg Der. (%) | SE Der. (%) | EP Der. (%) | Tool Der. (%) |
|---|---|---|---|---|---|---|---|
| DUNE | 52.0 | 69.2 | 84.8 | 73.6 | 66.3 | 89.3 | 65.3 |
| A-MEM | 50.0 | 74.5 | 84.5 | 61.4 | 58.5 | 65.5 | 60.2 |
| Hash RAG | 47.7 | 66.4 | 70.1 | 60.7 | 41.7 | 79.8 | 60.5 |
| Dense RAG | 47.4 | 64.4 | 70.7 | 58.0 | 37.1 | 78.0 | 59.0 |
| BM25 RAG | 47.3 | 64.6 | 69.1 | 58.0 | 35.6 | 78.0 | 60.5 |
| LangMem | 37.4 | 58.3 | 61.4 | 55.3 | 60.4 | 55.2 | 50.2 |
| PowerMem | 40.7 | 51.2 | 50.8 | 51.6 | 32.8 | 75.0 | 47.0 |
| LightMem | 29.2 | 37.8 | 38.8 | 36.9 | 40.3 | 30.5 | 40.0 |
| Mem0 | 39.5 | 18.4 | 55.7 | 27.0 | 29.5 | 38.0 | 13.5 |

Across all three memory modalities, systems suffer a 10–30 pp drop from direct `SourceUpdate` to downstream `DerivedUpdate`: even the strongest existing memory system `A-MEM` falls from 84.5% Src. to 61.4% Der., while `Mem0` (27.0% Der.) and `LightMem` (36.9% Der.) largely fail to invalidate stale derived conclusions. By maintaining a networked evidence graph and propagating validity/currentness before retrieval, `DUNE` raises macro-average `DerivedUpdate` to 73.6% (89.3% EP, 66.3% SE, 65.3% Tool), though more than 33 pp of headroom remains on 3-hop semantic and procedural tool chains.

[arXiv:2612.03740v1](https://arxiv.org/html/2612.03740v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

DRM-Bench cleanly separates direct fact replacement from cascading derived-memory maintenance across 3,200 scenarios, yet missing public artifact links in v1, single-backbone evaluation, and a two-session horizon bound external validity.

- **Limitations & confounders:** First, arXiv v1 does not yet link a public dataset or code repository for independent reruns, and Table 1 notes 24.69% assistant-text duplication in DRM-SE. Second, all 9 methods run on a single LLM backbone (`Qwen-Flash`) judged solely by `GLM-5.3`, without cross-family model or human-agreement audits. Third, all scenarios are synthetically generated over just two sessions, omitting multi-wave cascading edits and retractions across long histories. Fourth, Table 2 reveals that dependency extraction itself remains noisy (mean F1 56.16% on nodes and 37.38% on edges), making graph-based maintenance sensitive to extraction errors.
- **Remaining gap & next control:** Public benchmark release, multi-session (>2 round) cascading updates, closed-book/full-context controls, and executable tool verification remain unmeasured. Next controls should publish the canonical DRM-Bench corpus and harness, benchmark multiple open and proprietary backbones with human-validated judging, and extend scenarios to multi-round interleaved retractions.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.03740v1](https://arxiv.org/html/2612.03740v1)
