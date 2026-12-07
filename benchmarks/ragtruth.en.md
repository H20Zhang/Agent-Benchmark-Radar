# RAGTruth: moving RAG hallucination evaluation from answer-level to word-level

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2024-01` · [Original source](https://arxiv.org/abs/2401.00396)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ragtruth.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ragtruth.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · ↗ Transition · `2024-01†` |
| **Core Focus** | Provides fine-grained manual annotations of hallucinations in naturally generated RAG responses for evaluating grounding and hallucination detection. |
| **Evaluation Facets** | `Documents and corpora` · `Code and research workspaces` · `Answer quality` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2401.00396) · [📊 Results JSON](../data/results/ragtruth.json) · [📚 Citations: 552](https://www.semanticscholar.org/paper/cfce709a65f90312d2bdc1a6cf0380c19becf694) |
| **Related Benchmarks** | [BrowseComp-Plus](browsecomp-plus.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [DAS-Bench / DAS-Eval](das-bench.en.md) · [DeepResearch Bench](deepresearch-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ragtruth-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ragtruth-light.svg" />
  <img alt="RAGTruth primary-track score comparison chart (Overall F1)" src="../assets/charts/ragtruth-light.svg" width="100%" />
</picture>

<sub>Overall F1 (%) · 15 recorded entries · 5 backbone models · Best recorded: 84.8% (SOPO-4B (Socratic Guided Policy Optimization) / Qwen3-4B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ragtruth.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–7, Appendices A–C (examples, generation/detection prompts), Tables 1–10; Tables 5–6 visually verified.
- **Primary source:** [arXiv v1 — v1, PDF header 2023-12-31](https://arxiv.org/pdf/2401.00396v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to RGB's controlled context stress tests, RAGTruth uses human annotations to localize unsupported spans inside natural model responses.
- **Measurement shift:** Evaluation moves from whole-question accuracy to span-level hallucination localization and detector quality; candidate response selection remains distinct from active retrieval repair.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

RAGTruth defines fine-grained hallucination detection and character-span localization in natural RAG outputs as its core measurement object.

- **Measurement object & construction:** Across 2,973 inputs, six models generate 17,838 natural responses; human annotators mark four hallucination types spanning evident/subtle conflicts and unsupported additions.
- **Edge-case controls:** Incorrect refusals and JSON null-as-false errors receive separate annotations so they can be included or excluded cleanly.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 5–7 requires separating source-instance counts from response counts and preserving character-overlap scoring rules.

- **Denominator & detector training:** The test split contains 450 source instances (150 per task) with six model responses each, rather than 450 responses total. The fine-tuned detector is a Llama2-13B LoRA trained for three epochs on four A100 GPUs at learning rate `3e-4`.
- **Evaluation protocol & metrics:** Response F1 scores presence of any hallucination; span F1 measures character-level overlap rather than token or exact-span match.
- **Baseline note:** The SelfCheck baseline compares against outputs from the other five models rather than repeated samples from the same model.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Detection versus localization

The test has 450 source instances, 150 per task, with multiple model responses per instance; F1 is in percent, at response level for hallucination presence and span level for character overlap.

| Method | Response_F1 | Char_span_F1 |
|---|---|---|
| GPT-4-turbo prompt | 68.3 | 32.7 |
| Finetuned Llama2-13B | 80.7 | 54.8 |

Source: Tables 5–6 · [Paper](https://arxiv.org/pdf/2401.00396v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Selection reduces hallucination with coverage loss

Paired Llama 2-7B and Mistral 7B candidates for 450 source instances; returned count is in responses, and hallucination rate is a percentage of responses actually returned in each row.

| Selection | Returned_count | Hallucination_rate |
|---|---|---|
| Random | 450 | 55.1 |
| Fewest detected spans | 450 | 43.1 |
| No detected spans | 326 | 23.9 |

Source: Table 7, Section 6.3 · [Paper](https://arxiv.org/pdf/2401.00396v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Localization lags binary detection:** Both prompted GPT-4-turbo (68.3 vs. 32.7) and fine-tuned Llama2-13B (80.7 vs. 54.8) score far lower on character-span F1 than on response-level detection.
- **Filtering trades coverage for faithfulness:** Candidate selection is not active search or revision; retaining only zero-detected-span outputs drops returned coverage to 326/450, so hallucination reduction (to 23.9%) must be read alongside coverage.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Paper v1 lacks quantified inter-annotator agreement, and the three tasks plus six generators bound the evaluation distribution.
- **Source discrepancies:** Fine-tuned span F1 is 54.8 in Table 6 versus 48.4 in Section 6.2 prose (table attribution retained); in Table 7 group 2, moving from 10.4 to 5.3 is described as a 41.0% reduction whereas the rounded values imply roughly 49%, remaining unresolved.
- **Remaining gap & next control:** Held-out generator transfer and completeness-preserving repair remain unmeasured; next, evaluate on held-out generators and domains while scoring post-repair completeness instead of simple deletion.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [ragbench](ragbench.en.md) · [claimprobe](claimprobe.en.md)
