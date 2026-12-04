# CESS: auditing evidence selection in deep research

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-30` · [Original source](https://arxiv.org/abs/2609.39026v1)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](cess-evidence-selection.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/cess-evidence-selection.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-09-30` |
| **Core Focus** | Audits whether adaptively selected evidence represents a fixed document pool, separating pool-direction estimation from paired search-policy effects. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.39026v1) · [📊 Results JSON](../data/results/cess-evidence-selection.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/527d415968a102ee2b3f2061b62f4d9618f10f96) |
| **Related Benchmarks** | [BEIR](beir.en.md) · [KILT](kilt.en.md) · [RGB](rgb.en.md) · [BRIGHT](bright.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cess-evidence-selection-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cess-evidence-selection-light.svg" />
  <img alt="CESS / Evidence-selection audit primary-track score comparison chart (MAE)" src="../assets/charts/cess-evidence-selection-light.svg" width="100%" />
</picture>

<sub>MAE ↓ · 4 recorded entries · 1 backbone model · Best recorded: 0.2287 MAE (CESS / Qwen2.5-32B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/cess-evidence-selection.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and release status

Full text and key results reviewed; no independent experimental reproduction.

Review on 2026-10-02 (Asia/Shanghai) covered arXiv:2609.39026v1 Sections 1–6 and Appendices A–G, with key results checked against the PDF. Public access to the authors' implementation, exact fixtures and trajectory logs remains unverified. This entry accepts a paper-defined diagnostic protocol, not a confirmed runnable package. [Paper](https://arxiv.org/html/2609.39026v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What becomes measurable

Even with accurate citations, an agent can encounter supporting material first and stop searching before reaching counterevidence, skewing its opened sample away from the full pool.

- **Measurement object & estimator:** CESS fixes a candidate pool and evidence-direction scores: before search it averages predicted directions across all candidates, then adjusts that anchor using observed prediction errors weighted by logged selection and continuation probabilities, with shrinkage to damp short-trajectory variance.
- **Statistical & causal bounds:** Raw unbiasedness demands accurate probabilities and positive support—practical clipping and shrinkage do not automatically retain it, and unreachable items require interval bounds. The target is the pool’s encoded average evidence direction (not report accuracy or objective truth); estimating search-policy effects requires a separate paired intervention crossing uniform/agent selection with fixed/adaptive stopping rather than subtracting corrected estimates. [Sections 2–3, Equations 1–10; Appendix B](https://arxiv.org/html/2609.39026v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Labels, sampling and controls

Public-agent runs substitute a fixed document pool for live search and specify exact clipping, shrinkage, and direction thresholds.

- **Evaluation protocol & labels:** MS2 provides outcome directions and PERSPECTRUM provides support/undermine labels, aggregated equally across documents (neither equals evidence quality or effect size). The public run pairs Qwen2.5-32B-Instruct with Open Deep Research on a fixed pool: ranking branches share initial state, first query, and sampling seeds, later queries may diverge, and response caching fixes repeated inputs. Every trajectory runs four searches (so early-stopping correction is untested here); valid comparisons must pin pools, labels, probability logging, clipping/shrinkage order, and question-level dependence. [Appendices A.1–A.2, D and F](https://arxiv.org/html/2609.39026v1)
- **Shrinkage & threshold rules:** Both result tables anchor CESS to the full-pool prediction mean with λ=0.5—clipping raw sequential estimates to [-1, 1] before shrinking—and classify directions at ±0.05. The 10-round ordinary-shrinkage baseline shrinks toward the tuning-set mean with α=0.75 chosen on separate 5-round runs over 267 tuning questions and held fixed at evaluation.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Pool estimation after two selections

36 PERSPECTRUM tasks, two rankings and three paired seeds yield 216 four-search trajectories; this table evaluates their first two selections. MAE and sensitivity are dimensionless; direction error is a fraction. Lower is better for all columns.

| Method | MAE | Ranking sensitivity | Direction error |
|---|---:|---:|---:|
| Opened Mean | 0.5727 | 0.5849 | 0.4907 |
| CESS | 0.2287 | 0.0746 | 0.3102 |

These are controlled pool-estimation gains, not report-accuracy improvements. [Table 3; Appendix D](https://arxiv.org/html/2609.39026v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## A stronger baseline exposes the error–stability trade-off

A separate PERSPECTRUM experiment allows up to ten rounds: 267 tuning questions and 36 evaluation questions, aggregated across the paper's models, controllers and stopping conditions. Sensitivity S averages repetitions before contrasting rankings and cannot be compared directly with the preceding table. Lower is better for every column.

| Method | MAE | Ranking sensitivity S | Direction disagreement |
|---|---:|---:|---:|
| Opened Mean shrunk to Tuning Mean | 0.2427 | 0.2393 | 0.3893 |
| CESS | 0.3103 | 0.1608 | 0.5208 |

Ordinary shrinkage has lower error; CESS has lower sensitivity. Across Table 11's 28 matched-sensitivity settings, CESS has lower error in 3, no detected difference in 15 and higher error in 10. Correlated settings and unadjusted intervals prevent treating these as independent wins/losses. [Appendix F, Table 8 and Equation 16; Appendix G, Table 11](https://arxiv.org/html/2609.39026v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Genealogy, reproduction gaps and next test

CESS adds an upstream representativeness diagnostic for deep research, yet unverified release artifacts and error–stability trade-offs limit practical adoption.

- **Compared to prior benchmarks:** Compared to DeepResearch Bench’s report scoring, CESS adds an upstream check on fixed-pool representativeness and complements ClaimProbe’s writer-faithfulness audit without implying direct derivation; `map_delta=early_signal`, as a single study does not revise a durable defining chain.
- **Limitations & reproduction gaps:** The method depends on known pools, valid probabilities, and labels while predictor, shrinkage, and clipping all shift estimates. Appendix A.2 defers split/tuning details to code, yet implementation, exact fixtures, prompts, predictor fits, logs, and token/latency/retry data remain unverified—confirming the formula diagnostic but not an exactly runnable package.
- **Remaining gap & next control:** Publish fixed pools, labels, and per-round probability logs; match prediction and tuning budgets; validate pool-estimation error separately from selection/stopping interventions on identical questions while reporting zero-probability coverage; and avoid equating stable estimates with correct reports. [Section 3; Appendices A.2, D and F–G](https://arxiv.org/html/2609.39026v1)
<!-- EVIDENCE:limitations:END -->
