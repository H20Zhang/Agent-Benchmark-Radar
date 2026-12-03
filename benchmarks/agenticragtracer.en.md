# AgenticRAGTracer: locating failure along the retrieval-reasoning chain

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-02` · [Original source](https://arxiv.org/abs/2602.19127)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](agenticragtracer.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/agenticragtracer.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-02†` |
| **Core Focus** | Diagnoses multi-step agentic RAG by providing hop-aware intermediate validation rather than only final questions and answers. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Iterative agentic search` · `Trajectory diagnosis` · `Answer quality` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.19127) · [💻 Code](https://github.com/YqjMartin/AgenticRAGTracer) · [📊 Results JSON](../data/results/agenticragtracer.json) · [📚 Citations: 11](https://www.semanticscholar.org/paper/7ed984c9a29d00ef01dc8311601c7df7b0055949) |
| **Related Benchmarks** | [SearchAuditBench](searchauditbench.en.md) · [VAKRA](vakra.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [MC-Search](mc-search.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agenticragtracer-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agenticragtracer-light.svg" />
  <img alt="AgenticRAGTracer primary-track score comparison chart (EM percent)" src="../assets/charts/agenticragtracer-light.svg" width="100%" />
</picture>

<sub>EM percent (%) · 6 recorded entries · 2 backbone models · Best recorded: 76.2% (Comparison 2-hop) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/agenticragtracer.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–5 and Appendices A–E (examples, prior-benchmark critiques, construction/evaluation prompts, error traces, and human review); Figure 2 count labels checked on rendered page 4.
- **Primary source:** [arXiv v1, 2026-02-22](https://arxiv.org/pdf/2602.19127v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to MultiHop-RAG's endpoint retrieval and generation scores, AgenticRAGTracer adds path-topology and step-level diagnostics along multi-hop chains.
- **Measurement shift:** It aims to localize where reasoning breaks down, while planned depth, executed steps, and final answer accuracy remain separate quantities.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

AgenticRAGTracer makes failure localization across multi-hop retrieval-and-reasoning chains its primary measurement object.

- **Measurement object & construction:** Documents sampled from the FlashRAG Wikipedia corpus are deduplicated by title against existing multi-hop benchmarks; GPT-4o-mini writes atomic QAs (pruning no-evidence-solvable and oracle-unsolvable items) and composes 2–4 hop sequential-inference and comparison questions.
- **Necessity & human review:** Multi-stage checks reject intermediate-answer leakage, invalid entity links, and questions solvable after dropping a supporting document; three annotators decide retain/discard (Fleiss κ = 0.65).
- **Lower-hop anchors:** Corresponding lower-hop questions and evidence are kept so failures can be compared against shorter sub-questions and realized search steps.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 1 and 2 requires retaining per-hop denominators, the step-enforced agent prompt, and several under-specified retrieval/budget parameters.

- **Subsets & topology:** The 1,305 items split into comparison 2/3/4-hop subsets (471 / 182 / 64) and inference 2/3/4-hop subsets (393 / 111 / 84).
- **Evaluation protocol & controls:** Thirteen models run under Qwen-Agent/ReAct, first emitting a full plan and then executing one prompted search step at a time while choosing top-k themselves.
- **Scoring & reporting gaps:** Answers are scored by EM, F1, and a temperature-0 GPT-4o-mini judge (whose raw 0/1/2-to-percentage conversion is unclear). Exact retriever/index parameters, dated snapshots, and unified token/step caps are not fully specified, so a shared harness does not imply matched evidence or compute.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Answer success by topology and depth

Each EM denominator is the row’s question count and the unit is percent. The Qwen-Agent framework is shared, but model-selected top-k does not guarantee equal retrieved volume.

| GPT-5 subset | Question count | EM percent |
|---|---|---|
| Comparison 2-hop | 471 | 76.2 |
| Comparison 4-hop | 64 | 26.6 |
| Inference 2-hop | 393 | 48.4 |
| Inference 4-hop | 84 | 22.6 |

Source: Table 1; Figure 2 · [Paper](https://arxiv.org/pdf/2602.19127v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Failures can be too long or too short

Eighty-four four-hop inference questions, with mean steps conditioned separately on final success and failure. Column denominators differ, and exact diagnostic group counts are not supplied alongside the table.

| Model | Correct mean steps | Incorrect mean steps |
|---|---|---|
| GPT-5 | 4.48 | 8.25 |
| DeepSeek-R1 | 4.17 | 2.76 |

Source: Table 2, four-hop inference · [Paper](https://arxiv.org/pdf/2602.19127v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Topology and hop depth interact:** GPT-5 inference EM drops from 48.4% (2-hop) to 22.6% (4-hop), while comparison drops from 76.2% to 26.6%, requiring disaggregated reporting.
- **Opposite failure-length patterns:** On 4-hop inference, GPT-5 fails with longer traces (8.25 vs. 4.48 steps) whereas DeepSeek-R1 fails shorter (2.76 vs. 4.17), illustrating both over-searching and premature stopping; outcome-conditioned means alone do not establish causal step-policy effects.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Title deduplication does not rule out semantic overlap or pretraining recall; document-removal checks depend on the filtering model, and plan-first prompts plus self-selected top-k shape trajectories and vary evidence budgets.
- **Source discrepancies:** Section 4.5 states failed traces take more steps despite DeepSeek-R1's 2.76 vs. 4.17 reversal in Table 2; Table 2 three-hop comparison and inference `Steps-I` cells repeat identically across all 13 models; `MaxD` definitions conflict with reported mean ranges; judge validation lacks a confusion matrix, CI, and 0/1/2 normalization; and prompt examples misidentify Luigi Nono as a painter.
- **Remaining gap & next control:** Replanning prompts and human-annotated evidence chains remain unmeasured; next, fix retrieval, visible evidence, and compute, compare replanning-enabled prompts, annotate actual chains, and release the `MaxD` formula and per-item traces.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [multihop-rag](multihop-rag.en.md) · [searchauditbench](searchauditbench.en.md)
