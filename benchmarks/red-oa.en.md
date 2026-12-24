# ReD-OA

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-11` · [Original source](https://arxiv.org/html/2612.18571v1)<br>
> **DALI (ViT-g/14 + GPT-4.1) — §103 Overall mAP@10: 30.33%** (best on §103 Overall (Claude Sonnet 4.6 29.54%; §103 Secondary 25.40%)); **DALI (ViT-g/14 + Claude Sonnet 4.6) — §102 Overall mAP@10: 37.09%** (best on §102 Novelty (+8.73 over strongest image baseline Image-Patch MaxSim))<br>
> <sub>Tables 2 & 4: ReD-OA across 329 human-audited USPTO rejection queries (§102 100 / §103 229) over an 8,133-patent time-filtered pool, reporting mAP@10 (%). <em>Scoped to 329 U.S. USPTO design-only queries with non-exhaustive examiner citations; DALI's full-pool z-score normalization scales linearly with corpus size.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](red-oa.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/red-oa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-11` |
| **Core Focus** | First examiner-citation-grounded multimodal design-patent prior-art retrieval benchmark (329 fully human-audited USPTO §102/§103 Office Actions over an 8,133-patent time-filtered pool), showing global CLIP similarity collapses (<=17.4%) and even multimodal late interaction (DALI) reaches only 29.5–30.3% §103 mAP@10. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Multimodal retrieval` · `Documents and corpora` · `Retrieval quality` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.18571v1) · [📦 Data](https://huggingface.co/datasets/red-oa/red-oa) · [📊 Results JSON](../data/results/red-oa.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d8dec92734a51885ef7d7b56026e9bc556db7398) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [MERRIN](merrin.en.md) · [MuDABench](mudabench.en.md) · [Bright-Pro](bright-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/red-oa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/red-oa-light.svg" />
  <img alt="ReD-OA primary-track score comparison chart (§103 Overall mAP@10 (%))" src="../assets/charts/red-oa-light.svg" width="100%" />
</picture>

<sub>§103 Overall mAP@10 (%) · 18 recorded entries · 4 backbone models · Best recorded: 30.33% (DALI (ViT-g/14 + attributes) / GPT-4.1) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/red-oa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendices A–N of the primary paper (covering Table 1 statistics, Tables 2–6 mAP@10/50 and Recall@10/50 results, Table 7 paired permutation tests, Table 8 construction funnel, Tables 9–10 patent-domain encoder comparisons, Tables 11–12 fusion ablations, Table 13 alternative-pool robustness, Tables 14–15 incomplete-label audit, and Tables 16–17 efficiency/cost), and verified the Hugging Face dataset is accessible online. No independent experiment reproduction.

[arXiv:2612.18571v1](https://arxiv.org/html/2612.18571v1) · [Hugging Face dataset](https://huggingface.co/datasets/red-oa/red-oa)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

ReD-OA (Rejected Design patent pairs in Office Action) measures **examiner-citation-grounded multimodal design-patent prior-art retrieval**: given a complete rejected design-patent application (up to 10 segmented multi-view drawings plus specification), systems must rank prior design patents by their likelihood of being cited in a USPTO rejection—directly exposing the misalignment of prior re-identification (Re-ID) benchmarks that optimize global visual similarity rather than fine-grained, attribute-level prior art.

- **USPTO Office Action ground truth & 100% manual audit:** Starting from 9,517 U.S. design applications via official USPTO APIs (2007–2025 Non-Final Rejections, CTNF), filtering for U.S. design citations and segmented drawings yields **329 verified queries** (Tables 1 and 8): `ReD-OA-102` (35 U.S.C. §102 novelty rejections: 100 queries, 723 query drawings, 121 targets testing overall visual sameness) and `ReD-OA-103` (35 U.S.C. §103 non-obviousness rejections: 229 queries, 1,622 query drawings, 338 targets separated into holistic **Primary** references and single-feature **Secondary** references). Two authors manually re-annotated all 329 Office Actions against source texts, confirming 100% of the 490 released labels and Primary/Secondary roles. Each query searches an **8,133-patent** Locarno-class/year-stratified candidate pool under strict time-aware filtering masking patents published after the Office Action date.
- **Compared to prior benchmarks:** Unlike same-patent/same-class proxy suites (DeepPatent, DesignCLIP, IMPACT) or text-centric multilingual utility-patent retrieval ([ChemCLIR-Bench](chemclir-bench.en.md)), ReD-OA anchors multimodal retrieval in real legal examiner citations and isolates attribute-level cross-category matching (§103 Secondary)—with Figure 4 confirming abundant hard negatives that outscore cited prior art under global CLIP cosine similarity.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

ReD-OA evaluates ten progressive retrieval baselines and the training-free multimodal late-interaction retriever `DALI` across matched queries, pinned 10-drawing patent directories, identical time masks, and shared OpenCLIP encoders (`ViT-L/14`, `ViT-g/14`, plus patent-domain `ViT-B/32` encoders `DesignCLIP`/`PatentCLIP` in Appendix G).

- **Controlled granularity ladder & DALI:** All text-using methods share structured design-attribute sentences extracted from drawings and specifications (`Claude Sonnet 4.6` default; Table 4 also ablates `Qwen3.5-35B-A3B`, `Gemini 2.5 Pro`, and `GPT-4.1`). Methods span three controlled tiers: (1) global pooling (`sim->mean`, `mean->sim`, `max->sim`); (2) whole-unit MaxSim (`Image-Level`, `Text-Level`); and (3) sub-unit MaxSim (`Image-Patch`, `Text-Token`) plus `DALI` (Design-Attribute Late Interaction), which combines query-wise z-scored `Image-Patch MaxSim` and `Text-Token MaxSim` with equal weights.
- **Statistical, pool, and incomplete-label controls:** Paired sign-flip permutation tests (20,000 resamples, Table 7) verify every main contrast; Appendix I tests four alternative pools (resampled, 2x doubled 16,099 distractors, same-class, and class-proportional); and Appendix J blindly evaluates 5,234 uncited top-10 pairs with `GPT-6.1 Sol` (calibrated against 483 cited pairs) to verify ranking stability under incomplete examiner labels.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Full ReD-OA benchmark (ReD-OA-102: 100 novelty queries / 121 targets; ReD-OA-103: 229 non-obviousness queries / 338 Primary & Secondary targets over an 8,133-patent time-filtered pool masking any patent published after each query's Office Action date), reporting mAP@10 (%, normalized by min(|R(q)|, 10), higher is better) under LAION-2B OpenCLIP (ViT-g/14 and ViT-L/14) with Claude Sonnet 4.6 design-attribute extraction, alongside two random lower bounds.

| Method | §102 Overall | §103 Overall | §103 Primary | §103 Secondary |
|---|---|---|---|---|
| DALI (ViT-g/14) | 37.09 | 29.54 | 33.01 | 25.40 |
| DALI (ViT-L/14) | 32.22 | 28.83 | 31.02 | 24.53 |
| Image-Patch MaxSim (ViT-g/14) | 28.36 | 23.89 | 29.96 | 18.67 |
| Image-Patch MaxSim (ViT-L/14) | 24.44 | 21.17 | 26.25 | 16.76 |
| Text-Token MaxSim (ViT-g/14) | 22.16 | 18.16 | 20.09 | 16.97 |
| Text-Level MaxSim (ViT-g/14) | 22.40 | 17.71 | 18.82 | 16.51 |
| Image-Level MaxSim (ViT-g/14) | 21.86 | 17.58 | 22.39 | 13.45 |
| Image (mean -> sim, ViT-g/14) | 17.44 | 13.18 | 17.95 | 10.22 |
| Image (max -> sim, ViT-g/14) | 14.04 | 10.66 | 15.10 | 7.90 |
| Image (sim -> mean, ViT-g/14) | 13.49 | 9.72 | 13.41 | 7.66 |
| Text+Img (sim -> mean, ViT-g/14) | 13.56 | 9.57 | 10.61 | 8.51 |
| Text (sim -> mean, ViT-g/14) | 15.23 | 8.55 | 8.58 | 8.66 |
| Random (same-class) | 0.41 | 0.33 | 0.41 | 0.28 |
| Random (uniform) | 0.04 | 0.05 | 0.06 | 0.05 |

Tables 2, 4, and 6–15 demonstrate that **examiner-grounded multimodal prior-art retrieval remains a deeply unsolved frontier**: global similarity baselines collapse (`ViT-g/14` best simple baseline `Image (mean->sim)` reaches only `17.44%` mAP@10 on §102 and `13.18%` on §103 Overall, with `10.22%` on §103 Secondary). Moving to sub-unit late interaction yields substantial jumps (`Image-Patch MaxSim` reaches `28.36%` / `23.89%`), and fusing both channels in `DALI` ranks first in every column (`ViT-g/14 + Claude Sonnet 4.6`: **37.09%** on §102 and **29.54%** on §103 Overall, `+8.73` and `+5.65` over `Image-Patch MaxSim`, `p<=0.0002`; Recall@10 `51.85%` / `41.38%`, Table 6). In extractor ablations (Table 4), `DALI (ViT-g/14 + GPT-4.1)` edges even higher on §103 Overall at **30.33%** (`36.46%` on §102), while open-weight `Qwen3.5-35B-A3B` still delivers `+3.38` on §103. Even so, the strongest system sits at just **25.40%** mAP@10 on §103 Secondary attribute citations, leaving most examiner-cited prior art outside the top 10—and DALI retains significant margins (`p<=0.0007`) even after adding blind LLM-judged uncited candidates as positives (Table 15).

[arXiv:2612.18571v1](https://arxiv.org/html/2612.18571v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

ReD-OA introduces the first 100% human-audited examiner-citation benchmark for multimodal design-patent retrieval, yet modest query scale, single-jurisdiction scope, incomplete citation ground truth, and linear pool-scoring cost constrain generalization.

- **Limitations & confounders:** The 329 queries (100 §102, 229 §103) span U.S. USPTO design patents only and exclude heterogeneous non-design citations (utility patents, products, non-patent literature); examiner citations are non-exhaustive, and Appendix J audits uncited top-10 pairs with an LLM judge (`GPT-6.1 Sol`) without expert precision calibration; `DALI`'s query-wise z-score normalization requires scoring every time-valid candidate (`50.6 GB` index, `1.45 s`/query on 8,133 patents), limiting direct million-scale deployment, while Appendix H shows token-level text MaxSim is not statistically confirmed over whole-attribute text MaxSim (`p>=0.067`); offline extraction incurs $302.96 in batch API cost (`Claude Sonnet 4.6`).
- **Remaining gap & next control:** ReD-OA tests independent single-shot retrieval without Primary-conditioned Secondary combination search (how examiners construct §103 rejections), trained citation-supervised encoders, or cross-jurisdiction (EUIPO/CNIPA) heterogeneous prior art. Next controls should add ANN-indexed multimodal late interaction without full-pool z-scoring and a two-stage agentic track retrieving Secondary references conditioned on a Primary design.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.18571v1](https://arxiv.org/html/2612.18571v1) · [Hugging Face](https://huggingface.co/datasets/red-oa/red-oa)
