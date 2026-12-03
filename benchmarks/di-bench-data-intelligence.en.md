# DI-Bench: generating benchmarks for rule-grounded retrieval and computation

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-04` · [Original source](https://arxiv.org/abs/2609.05776)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](di-bench-data-intelligence.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/di-bench-data-intelligence.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-09-04` |
| **Core Focus** | Tests analytical computation with retrieved business rules using executable ground truth and a graph-based benchmark-generation protocol. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.05776) · [📊 Results JSON](../data/results/di-bench-data-intelligence.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/0084cc83e9952d6943a963e780e949f90821bb3f) |
| **Related Benchmarks** | [MLE-bench](mle-bench.en.md) · [Spider](spider.en.md) · [BIRD](bird.en.md) · [MLAgentBench](mlagentbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/di-bench-data-intelligence-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/di-bench-data-intelligence-light.svg" />
  <img alt="DI-Bench (Data Intelligence) primary-track score comparison chart (Overall accuracy (%))" src="../assets/charts/di-bench-data-intelligence-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 9 recorded entries · 3 backbone models · Best recorded: 57.9% (Bedrock Converse tool-use / Claude Opus 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/di-bench-data-intelligence.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

- **Scope reviewed:** Read all 19 pages of v1, its limitations, and Appendices A–L covering rule generation, graph sampling, validation prompts, human audit, ablations, all cases, and pipeline pseudocode; visually checked Figure 2 and Tables 5, 11, and 13.

[arXiv 2609.05776v1 · 2026-09-04](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

DI-Bench serves as both a benchmark-generation pipeline and a fixed task collection measuring whether agents can retrieve business rules from a separate corpus and compile them accurately into analytical queries.

- **Dependency-graph synthesis:** A typed dependency graph links tables, metrics, rule documents, and dimensions (schema/metric edges extracted directly; rule impacts identified by DeepSeek V3.2). Metric-centered subgraphs are chosen via quality scores and Jaccard-distance MMR with rare-type augmentation; template SQL, human-verified rule edits, and post-processing yield reference answers, after which questions are back-generated and filtered programmatically plus via an eight-dimensional LLM screen.
- **Scale and synthetic boundary:** The fixed suite contains 731 tasks across nine analysis types (449 Brazilian e-commerce, 282 Czech banking). Underlying relational data are public, whereas each domain's 29 metrics and 17 rule documents are synthetic rather than real enterprise policies.

[Source](https://arxiv.org/pdf/2609.05776v1)

<!-- EDITORIAL-METHOD:START -->
- **Compared to prior benchmarks:** Compared with BIRD, which provides external hints to aid SQL, DI-Bench requires discovering calculation-altering rules from a separate document store and supplies a graph-based regeneration pipeline. Synthetic rules and the necessity-check conflict below limit direct extrapolation to real enterprise knowledge governance.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and evaluation protocol

- **Interface and decoding budget:** Agents use native Amazon Bedrock Converse tool calls for SQL and knowledge retrieval with schemas in the system prompt, capped at 20 turns per task, temperature 0, and 4,096 maximum output tokens.
- **Grading contract:** Outputs are compared against execution-grounded references under task-specific tolerances without partial reasoning credit; knowledge items match expected text or required facts, while rankings and multi-row outputs require complete matches. DeepSeek V3.2 screens task quality rather than judging main agent outputs.
- **Groups and matched ablation:** Knowledge (137), Knowledge + Analytics (419), and Knowledge + Analytics + Rule (175) groups differ structurally. The matched ablation fixes metrics, dimensions, time windows, analysis types, and answer formats across retrieved-rule, oracle-rule, and no-rule-adjustment conditions; repeated-run intervals and a complete numeric-tolerance list are not reported.

[Source](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected full-set accuracy and call counts

449 e-commerce and 282 banking tasks, totaling 731; three selected rows from the four-model experiment. Shared tool protocol, at most twenty turns, temperature zero and 4,096 maximum output tokens; call count is not latency or monetary cost.

| Model | E-commerce accuracy (%) | Banking accuracy (%) | Overall accuracy (%) | Mean model calls/task |
| --- | --- | --- | --- | --- |
| Claude Opus 4.6 | 59.2 | 55.7 | 57.9 | 5.5 |
| DeepSeek V3.2 | 56.1 | 42.6 | 50.9 | 11.5 |
| Qwen3-80B | 53.0 | 39.7 | 47.9 | 5.2 |

Source location: Table 3 and Section 4.1, p. 6 · [Source](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Matched rule ablation: supplying a rule versus removing its adjustment

Matched variants of the same 175 rule tasks, fixing metric, slice, time window, analysis type and answer format; aggregate averages four models. The no-rule condition uses the corresponding standard metric and reference, not a retrieval ablation against an unchanged target answer. Percentages are retained without inferring integer correct-task counts.

| Model or aggregate | Retrieve/apply rule (%) | Oracle rule (%) | No rule adjustment (%) |
| --- | --- | --- | --- |
| Claude Opus 4.6 | 35.0 | 37.3 | 53.6 |
| DeepSeek V3.2 | 34.0 | 31.4 | 54.3 |
| Four-model average | 32.5 | 32.7 | 52.9 |

Source location: Table 5 and Section 5, p. 7 · [Source](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Whether a paired rule actually changes the computed answer

175 rule tasks pooled across both domains; fixed task skeletons with rules re-paired and queries re-executed. Semantic and Random choose other rules. This measures pairing validity, not agent accuracy; the discrepancy with Figure 3’s strict retention claim remains unresolved.

| Pairing method | Answer-changing pairings (%) |
| --- | --- |
| Graph | 82 |
| Semantic | 29 |
| Random | 22 |

Source location: Appendix C, Table 8, pp. 11–12; contrast Figure 3, p. 19 · [Source](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

- **Limitations and confounders:** The rough 82% → 50% → 32% cross-group drop confounds task structure and does not isolate retrieval loss; in the matched ablation, four-model mean accuracy shifts from 32.5% (retrieve/apply) to 32.7% (oracle rule) versus 52.9% (no rule adjustment), pointing to bottlenecks beyond retrieval hits. Execution matching verifies agreement with specified SQL rather than guaranteed rule encoding, and shared generator/validator models can introduce bias (partially probed via generator swaps and four-judge checks). Two experts solving 13/15 tasks is a small reference, and the drop from ~420 to ~22 human hours is an author estimate rather than a timed control.
- **Internal reporting discrepancies:** Table 8 finds answer-changing rules on only 82% of the 175 rule tasks despite Figure 3 stating that every unchanged-answer rule task is rejected, leaving universal rule necessity unestablished. Figure 2 prints 33/30% for DeepSeek/Qwen versus 34.0/31.0% in Table 5 (Table 5 governs the matched ablation here); Table 11's 99% is a dimension-averaged audit on 25 tasks rather than accuracy over all 731 (with Scope = 99% unreconstructible from 25 binary counts); Case 2 suppresses fewer-than-three-seller outputs while expecting multiple HHI = 1 categories.
- **Remaining gap and next control:** Next, reconcile the 175 tasks' base/rule SQL, answer deltas, and labels against the 82% validity rate and filtering claim; then freeze tasks over authorized real business documents, independently verify rule compilation, match retrieval/SQL budgets across repeated runs, and report retrieval recall, rule-application accuracy, and final-answer accuracy separately with full tolerances.

[Source](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:limitations:END -->
