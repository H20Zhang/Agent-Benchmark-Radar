# Mr.LHDR

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-10` · [Original source](https://arxiv.org/abs/2609.11318)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mr-lhdr.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mr-lhdr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-09-10` |
| **Core Focus** | Tests long-horizon multimodal research with final-answer accuracy and explicitly dependency-conditioned intermediate-conclusion coverage. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.11318) · [💻 Code](https://github.com/minghaoguo20/Mr-LHDR) · [📦 Data](https://huggingface.co/datasets/Henryeahhh/Mr-LHDR) · [📊 Results JSON](../data/results/mr-lhdr.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/b3756de559be1c40f7a91d5c83e63eff187e45e8) |
| **Related Benchmarks** | [LoHoSearch](lohosearch.en.md) · [BrowseComp](browsecomp.en.md) · [GISA](gisa.en.md) · [LiveBrowseComp](livebrowsecomp.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mr-lhdr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mr-lhdr-light.svg" />
  <img alt="Mr.LHDR primary-track score comparison chart (OA percent)" src="../assets/charts/mr-lhdr-light.svg" width="100%" />
</picture>

<sub>OA percent (%) · 6 recorded entries · 4 backbone models · Best recorded: 43.1% (search+image / GPT-5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mr-lhdr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–6, Node-Relation construction, metrics, main results, ablations and validity limits; appendices inspected: A–H, complete interfaces/workflow, statistics, model routes, judge prompt, all uncertainty/stratum tables, three full case studies and release statement. Not performed: No code rerun, hidden-DAG audit, human rejudgment or live-source verification

[arXiv v1, 2026-09-10](https://arxiv.org/pdf/2609.11318v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to MM-BrowseComp’s shorter checklists and MC-Search’s local evidence paths, Mr.LHDR adds prerequisite-dependency gating over intermediate conclusions on open-web tasks—measuring dependency-consistent submitted statements while still needing citations and traces to verify real research execution.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

Mr.LHDR builds 102 long-horizon multimodal open-web short-answer tasks gated by prerequisite DAGs over 1,231 intermediate conclusions.

- **Measurement object & scale:** Six graduate researchers build entity–relation graphs, expand candidates with AI, and manually prune/audit 102 tasks across eight categories (10–21 conclusions/item, mean 12.1; mean longest prerequisite chain 10.4 nodes). Every item has annotated state-changing nontext evidence (101 attach images; 1 uses nontext source URLs), while gold answers, checklists, sources, and DAGs remain hidden.
- **Four scoring tiers:** OA grades final answers only, SA requires final answers plus every checklist item, CS averages within-question checklist coverage, and DACS credits a conclusion only when it and all transitive prerequisites are stated correctly while preserving credit on independent branches.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Twenty-five systems ran through heterogeneous routes with unmatched budgets under a text-statement judge that performs no source verification.

- **Evaluation protocol & route asymmetry:** Systems ran 2026-04-30 to 05-05 via OpenRouter or DeerFlow (one request per item, no added system prompt or explicit sampling settings, internal browsing, unmatched token/tool/latency budgets): 11 image+search, 7 image-only, 4 dedicated research endpoints (receiving image URLs as text rather than inline bytes), and 3 DeerFlow configs.
- **Judge & uncertainty rules:** The main Qwen3-VL-235B-A22B-Instruct-FP8 judge inspects only question/reference/checklist/response with no provenance check, scoring failures/missing runs as zero (n=102). Uncertainty uses 10,000 item bootstraps, and 12-model rejudging lacks human-label calibration—so DACS measures submitted statement consistency rather than actual browsing or latent reasoning.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Final answers versus dependency-consistent statements

Fixed 102 items, failed runs zero. CS/DACS first average within items then across items, not micro-average 1,231 nodes. Input/tool budgets differ. GPT-5.5 OA 95% interval is[33.3,52.9], SA[25.5,44.1]; nearby ranks need caution.

| System / route | OA percent | SA percent | CS percent | DACS percent |
|---|---|---|---|---|
| GPT-5.5 / search+image | 43.1 | 34.3 | 73.6 | 70.3 |
| Gemini3.1 Pro / image-only | 34.3 | 31.4 | 73.2 | 70.1 |
| o3 Deep Research / image URL | 32.4 | 19.6 | 56.1 | 49.8 |

Source: Tables 4 and 9 · [Paper](https://arxiv.org/pdf/2609.11318v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Paired image ablation and uncertainty

Qwen3-VL-235B directly answers the same 102 tasks, not the DeerFlow arm. Same questions/judge with 10,000 paired item bootstraps. All twelve judges give positive DACS gains but only seven positive SA gains; reference artifacts stay fixed.

| Metric | Image withheld percent | Image supplied percent | Gain pp | 95% paired CI pp |
|---|---|---|---|---|
| OA | 3.9 | 7.8 | 3.9 | [0.0,8.8] |
| SA | 2.0 | 4.9 | 2.9 | [0.0,6.9] |
| DACS | 21.6 | 34.2 | 12.6 | [6.9,18.9] |

Source: Figure 5; Appendix Table 12 · [Paper](https://arxiv.org/pdf/2609.11318v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Final-answer accuracy exceeds full-checklist compliance, yet high DACS does not verify browsing and strict image gains remain fragile.

- **Answer vs. dependency gaps:** GPT-5.5 (OA 43.1 / SA 34.3) and o3 Deep Research (32.4 / 19.6) show correct final answers do not guarantee all checklist nodes, while tool-free Gemini 3.1 Pro reaching DACS 70.1 proves visual/prior-knowledge statements earn credit without provenance checks.
- **Image-ablation bounds:** Paired Qwen image input raises DACS from 21.6 to 34.2 (+12.6 pp, 95% CI [6.9, 18.9]), but SA rises only 2.9 pp and is positive under just 7 of 12 judges—preventing uniform robustness claims across all four metrics.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Small sample size, live-web drift, lenient judging, and internal disclosure inconsistencies bound conclusions.

- **Limitations & confounders:** 102 authored chains and live-web/provider drift limit generalization; SA tightens mechanically with checklist length, and trends across three models are not universal causal length effects. The main judge is relatively lenient without human validation, and failure analysis switches to Qwen3.5-Flash/Qwen3.6 Plus micro-averaged over failed steps (not directly subtractable from main CS).
- **Internal discrepancies:** Section E.1 misstates 72.7% as “more than eight in ten”; Section 5 withholds hidden paths/chains while Appendix H.1 promises releasing checklists, URLs, and verified DAGs (unverified). Judge cohorts of 2,065 vs. 2,157 responses (plus 702 balanced grid) are not fully reconciled; Table 20 grants all 12 checklist items despite omitted details (e.g., 1935, Angus Hyland), and multimodal necessity/irreducibility are annotation judgments rather than per-item proofs.
- **Remaining gap & next control:** Unify image interfaces and budgets, log traces and citations with human verification of key nodes, admit verified alternative proof paths, repeat runs, and separate service failures.
<!-- EVIDENCE:limitations:END -->
