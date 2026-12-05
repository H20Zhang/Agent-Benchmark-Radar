# EvoMemBench: separating update schedules from task capabilities

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-05-18` · [Original source](https://arxiv.org/abs/2605.18421)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](evomembench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/evomembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-05-18†` |
| **Core Focus** | Standardizes memory-system comparison across in-episode and cross-episode scope and across knowledge-oriented and execution-oriented content. |
| **Evaluation Facets** | `Memory-driven action` · `Documents and corpora` · `Web and live search` · `Answer quality` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.18421) · [💻 Code](https://github.com/DSAIL-Memory/EvoMemBench) · [📊 Results JSON](../data/results/evomembench.json) · [📚 Citations: 23](https://www.semanticscholar.org/paper/7fd669266b5a08fcfbf2a5838c68e14590ac9eb0) |
| **Related Benchmarks** | [CompAct-Bench](compact-bench.en.md) · [DC-Bench](dc-bench.en.md) · [MemoryArena](memoryarena.en.md) · [AstroMemBench](astromembench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/evomembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/evomembench-light.svg" />
  <img alt="EvoMemBench primary-track score comparison chart (EventQA accuracy %)" src="../assets/charts/evomembench-light.svg" width="100%" />
</picture>

<sub>EventQA accuracy % · 18 recorded entries · 1 backbone model · Best recorded: 91.2% (A-MEM / DeepSeek-V3.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/evomembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read main Sections 1–6 and Appendices A–C, including construction prompts, metrics, baseline applicability and all supplementary result tables. Inspected PDF Figure 3–4 heatmap labels and the official repository overview. No implementation audit, reconstructed-data count audit or independent execution.

[arXiv 2605.18421v2 (2026-06-15)](https://arxiv.org/html/2605.18421v2)

[Auxiliary material (checked 2026-09-30)](https://github.com/DSAIL-Memory/EvoMemBench)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

EvoMemBench organizes six knowledge and execution suites along a unified memory-update schedule to separate within-episode retention/revision from cross-episode experience accumulation.

- **Measurement object:** Crosses within-episode versus cross-episode scope with knowledge versus execution demands across six suites; “self-evolution” refers to updating external memory from observations rather than training model parameters. Within episodes, updates follow each block or turn; across episodes, tasks sharing a background run sequentially with experience write-back and reset on independent contexts; transfer freezes source-environment memory on a target environment.
- **Compared to prior benchmarks:** Retention and revision directly reuse MemoryAgentBench retrieval and selective-forgetting tasks, tool tasks reconstruct BFCL, cross-episode knowledge derives from CL-Bench, and xbench, WebWalkerQA, and ALFWorld are also reused. The contribution is a unified update schedule across inherited tasks—for example, referring to a newly created directory implicitly while preserving gold action order—rather than a new memory algorithm.
- **Attribution caveat:** Planning, tool use, and evaluators remain coupled to task outcomes, so failures cannot all be attributed to memory.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The six suites span knowledge QA and multi-step execution under one primary backbone, while realized unit lengths, compute, and method coverage remain unmatched.

- **Pool sizes:** Six reported pools total 5,754 samples: InEp-Know 2,800, InEp-Exec 800, CrossEp-Know 884, CrossEp-Tool 800, CrossEp-Web 270, and CrossEp-Emb 200.
- **Evaluation protocol & models:** Fifteen memory methods share DeepSeek-V3.2; Gemini-3-Flash and GPT-5-mini serve only as different-backbone long-context references rather than memory-isolating controls, and each setting evaluates only applicable methods rather than a full 15×6 matrix.
- **Retrieval & context windows:** Default embeddings use text-embedding-v4, retrieving 10 units for knowledge and 3 for execution without matching unit length or compute; InEp-Exec tests 16K/32K/64K/128K windows, retaining current input and memory while truncating earlier history.
- **Scoring & cost:** Knowledge uses answer accuracy, execution uses final-goal success, and Progress separately averages passed checkpoints per task before averaging across tasks; token usage counts all input and output calls of both agent and memory module.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 3, selected retention and revision results

Same DeepSeek-V3.2 backbone. Revision columns are FactConsolidation categories, not physical-deletion checks. Better retrieval-task scores do not guarantee better conflicting-fact revision.

InEp-Know pools: 2000 accurate-retrieval and 800 selective-forgetting samples; these columns are different subsets, not four measurements on one common denominator.

| Method | EventQA accuracy % | LongMemEval S* accuracy % | Multi-hop revision accuracy % | Single-hop revision accuracy % |
|---|---|---|---|---|
| DeepSeek-V3.2 | 83 | 32.33 | 10 | 65 |
| BM25 | 88.8 | 50.33 | 7 | 54 |
| Mem0 | 79.2 | 52 | 7 | 49 |
| A-MEM | 91.2 | 51 | 5 | 35 |

Locator: Table 3, selected retention and revision results · [Source](https://arxiv.org/html/2605.18421v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 4, selected InEp-Exec context-budget results

Reported Overall success with the same backbone. Windows contain current input, memory and retained history; increasing them does not monotonically improve every method.

Table 2 reports 800 InEp-Exec samples, 200 per domain. Exact completed per-cell counts and repeated-run uncertainty are not printed; do not infer counts from rounded rates.

| Method | 16K success % | 32K success % | 64K success % | 128K success % |
|---|---|---|---|---|
| DeepSeek-V3.2 | 28.5 | 35.5 | 45.3 | 39.5 |
| BM25 | 36.5 | 44.5 | 47.2 | 40.5 |
| ReasoningBank | 43 | 49.5 | 47.1 | 48 |
| AWM | 31.5 | 43 | 53.1 | 35 |

Locator: Table 4, selected InEp-Exec context-budget results · [Source](https://arxiv.org/html/2605.18421v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Table 5, selected CrossEp-Know difficulty results

Sequential write-back within shared contexts; difficulty groups are tertiles of the DeepSeek-V3.2 baseline score. Overall values correspond to equal means across four domains, not pooled accuracy over 884 items. The zero Hard baseline is conditioned on that grouping.

120 contexts, 884 samples: domain knowledge 294, rules 257, procedures 306, empirical discovery 27. Exact per-domain difficulty-cell counts are not given.

| Method | Easy accuracy % | Medium accuracy % | Hard accuracy % |
|---|---|---|---|
| DeepSeek-V3.2 | 52.1 | 12.6 | 0 |
| BM25 | 47.2 | 13.8 | 10.1 |
| A-MEM | 43.8 | 10 | 6.7 |
| ACE | 44.8 | 16.5 | 13 |

Locator: Table 5, selected CrossEp-Know difficulty results · [Source](https://arxiv.org/html/2605.18421v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Tables 6 and 9, selected embodied performance-cost contrasts

Cross-episode experience on ALFWorld. Success columns are two categories; token usage is the sample-weighted mean across all six categories, not the cost of just those two subsets.

Clean & Place 37 tasks; Pick Two & Place 45; six-category token mean over the reported 200-task pool.

| Method | Clean & Place success % | Pick Two & Place success % | Mean total tokens |
|---|---|---|---|
| DeepSeek-V3.2 | 56.8 | 57.8 | 37175 |
| A-MEM | 81.1 | 84.4 | 57338 |
| ReasoningBank | 81.1 | 73.3 | 43609 |

Locator: Tables 6 and 9, selected embodied performance-cost contrasts · [Source](https://arxiv.org/html/2605.18421v2)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:result-5:START -->
## Tables 4, 14, 15 and 16, selected 16K performance-cost controls

Same-backbone InEp-Exec at 16K. Progress credits partial completion while success requires the final goal. Steps/tokens include unsuccessful runs and are not cost per successful task.

Reported 800-task pool; per-cell completed counts and confidence intervals are unspecified.

| Method | Final success % | Progress % | Mean steps | Mean total tokens |
|---|---|---|---|---|
| DeepSeek-V3.2 | 28.5 | 50.9 | 12.59 | 74630 |
| BM25 | 36.5 | 57 | 13.58 | 109255 |
| ReasoningBank | 43 | 58.9 | 15.47 | 151345 |

Locator: Tables 4, 14, 15 and 16, selected 16K performance-cost controls · [Source](https://arxiv.org/html/2605.18421v2)
<!-- EVIDENCE:result-5:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Results support task-, budget-, and representation-specific choices rather than a single winning system or composite memory score.

- **Limitations & confounders:** Procedural methods, retrieval, and compression jointly alter content, prompting, and computation without component-level causal isolation; transfer heatmaps show both positive and negative shifts, yet “alignment with the target decision process” remains an interpretation rather than a manipulated mechanism.
- **Statistical & ceiling gaps:** Repeated seeds, confidence intervals, and full temperature/output caps are absent, so small differences cannot establish stable rankings; there is no common human or oracle-memory ceiling, and different-model long-context references are not ceilings either.
- **Sample & provenance caveats:** Reported totals describe pools rather than independently verified completed runs; tool-use percentages often move in two-point steps, which alone neither proves a 50-task denominator nor refutes 200 per domain. Table 5 Overall numerically matches an unweighted four-domain mean despite unequal domain sizes, and README filenames cite `BFCL_v4_multi_turn_ours` while Appendix A describes `BFCL-V3-MultiTurn`—a provenance detail needing implementation reconciliation rather than retroactive re-labeling of paper scores.
- **Remaining gap & next control:** Pair with MemoryAgentBench holding tasks, backbone, prompts, and visible tokens fixed to compare no update, raw-history retrieval, and experience write-back; rerun on difficulty groups pre-defined by another backbone with common samples, seeds, and costs; and include no-memory, frozen source-memory, and target-domain learning controls in transfer studies.
<!-- EVIDENCE:limitations:END -->
