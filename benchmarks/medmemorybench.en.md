# MedMemoryBench: checkpoint QA over simulated longitudinal healthcare histories

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-05-12` · [Original source](https://arxiv.org/abs/2605.11814)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](medmemorybench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/medmemorybench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-05-12†` |
| **Core Focus** | Evaluates streaming accumulation, clinical-state tracking, and memory saturation over long synthetic patient-assistant histories. |
| **Evaluation Facets** | `State update` · `Conversation and long histories` · `Answer quality` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.11814) · [💻 Code](https://github.com/AQ-MedAI/MedMemoryBench) · [📦 Data](https://huggingface.co/datasets/Cyan27/MedMemoryBench) · [📊 Results JSON](../data/results/medmemorybench.json) · [📚 Citations: 6](https://www.semanticscholar.org/paper/96cb8f53fbe9c1a06e107998c686d84ed7d2fe82) |
| **Related Benchmarks** | [GroupMemBench](groupmembench.en.md) · [OmniMemBench](omnimembench.en.md) · [LongMemEval](longmemeval.en.md) · [MEMLENS](memlens.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/medmemorybench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/medmemorybench-light.svg" />
  <img alt="MedMemoryBench primary-track score comparison chart (Reported Avg. (%), Efficient)" src="../assets/charts/medmemorybench-light.svg" width="100%" />
</picture>

<sub>Reported Avg. (%), Efficient · 10 recorded entries · 1 backbone model · Best recorded: 51.58% (Long-Context / GPT-5.1) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/medmemorybench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 27 pages, main §§1–7 and Appendices A–G, including annotation qualifications, supplementary backbone/judge results, complete answering/judging prompts, baseline adaptations and research-only restrictions. Visually checked the main table and budget/cost figures.

[arXiv v1 / 2026-05-12](https://arxiv.org/pdf/2605.11814v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

MedMemoryBench runs chronological checkpoint QA over simulated one-year healthcare dialogues to probe priority-sensitive clinical recall under auxiliary conversational noise.

- **Measurement object & construction:** Twenty de-identified case-derived profiles expand into synthetic one-year event graphs simulated by patient/physician agents guided by running summaries; high-priority facts (allergies, contraindications) seed memory-dependent queries, with post-QA human revision for earlier inconsistencies (§4). Evaluation ingests sessions chronologically and asks eligible questions every ten sessions while excluding future evidence (§5).
- **Illustrative item:** In the sleep-apnea case, device usage and sleep indices evolve across visits so later questions must link the right historical measurement to the current stage rather than copy the latest match (Figure 3; benchmark scenario, not clinical guidance).

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with LoCoMo’s noise-injection test and updating/streaming benchmarks (LongMemEval, MemoryAgentBench), MedMemoryBench brings these challenges into medically structured histories with heterogeneous fact priority.
- **Boundary:** Its contribution is this domain-priority combination rather than claiming prior memory benchmarks were static or noise-free.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies corpus volume, six task categories, and shared model controls:

- **Scale & modes:** 2,020 sessions, 15,988 turns, and 1,939 questions; Mixed adds ~200 auxiliary sessions per profile (general health and family-proxy dialogue).
- **Six tasks & thresholds:** Entity Exact Match (EEM), Temporal Location Accuracy (TLA), State Update Accuracy (SUA), Multiple Choice (MQ), Inference Generation (IG), and Multi-hop Clinical Deduction (MCD), scored by exact match or binary judging; MCD requires node/causal coverage ≥ 0.75, chain completeness ≥ 0.7, and the correct conclusion.
- **Evaluation protocol & models:** Main systems share GPT-5.1, BGE-small-v1.5, default top-5, 4,096-token chunks, `T=0.3`, and a 10,240-token output cap (raw-history control uses 128K); repetitions, confidence intervals, and exact checkpoint weighting are omitted.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected Table 2 comparisons, preserving reported values. Efficient and Mixed share clinical questions but differ in auxiliary history and potentially checkpoint placement. Default top-5 does not equal identical token exposure when memory units and persistent core memory differ.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Long-Context | 1,939 queries; six task-type accuracies averaged | Reported Avg. (%), Efficient / Mixed | 51.58 / 38.75 | Raw history; 128K context window; GPT-5.1; Claude-4-Sonnet judge where needed | Table 2, p.7 |
| Letta | 1,939 queries; six task-type accuracies averaged | Reported Avg. (%), Efficient / Mixed | 51.21 / 41.55 | Core memory plus retrieved memory; GPT-5.1; Claude-4-Sonnet judge where needed | Table 2, p.7 |
| A-Mem | 1,939 queries; six task-type accuracies averaged | Reported Avg. (%), Efficient / Mixed | 44.84 / 29.27 | Stored memory entries; GPT-5.1; Claude-4-Sonnet judge where needed | Table 2, p.7 |
| Embedding | 1,939 queries; six task-type accuracies averaged | Reported Avg. (%), Efficient / Mixed | 42.15 / 40.78 | Dense retrieval; BGE-small-v1.5; GPT-5.1; Claude-4-Sonnet judge where needed | Table 2, p.7 |
| A-Mem / MCD | 191 multi-hop clinical deduction questions | Accuracy (%), Efficient / Mixed | 31.93 / 10.80 | GPT-5.1; top-5 default; three judge thresholds plus correct conclusion | Table 2, p.7; Appendix D.2, p.25 |

Source: [Table 2, p.7; Appendix D.2, p.25](https://arxiv.org/pdf/2605.11814v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Aggregation conventions, substantial baseline adaptations, and non-clinical annotator credentials restrict clinical efficacy or deployment-safety claims.

- **Aggregation & adaptation caveats:** Table 2 Avg. reproduces an unweighted mean of six task accuracies rather than pooled accuracy over 1,939 items; Letta trails raw history slightly in Efficient while some Mixed cells rise, ruling out universal degradation; Appendix E buffers HippoRAG-v2 until a final-session index call (leaving checkpoint behavior unresolved), and MIRIX / ReMem receive major adaptations.
- **Validation & clinical boundary:** Annotators are medical-division engineers without explicit clinician credentials, with 87.5% human agreement on 200 outputs (weaker on inference generation); hallucination measures non-refusal among incorrect answers rather than harm per encounter.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & checkpoint audit:** Audit checkpoint traces to verify each method indexes only currently visible history and aligns Mixed/Efficient queries at identical clinical states.
- **Factor isolation & clustering:** Hold query evidence fixed while varying noise separately from length, add oracle retrieval per checkpoint, and report patient-clustered uncertainty separating stale state, proxy confusion, missing evidence, and medically plausible alternatives.
<!-- EVIDENCE:next:END -->
