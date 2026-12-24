# Spider 2.0: interactive enterprise-database workflows

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release result (historical reference; not a best claim)** · `2024-11-12 · paper v1` · [Original source](https://arxiv.org/abs/2411.07763v1)<br>
> **o1-preview + paper code-agent framework — Task success: 17.0%**<br>
> <sub>Code-agent result in the initial abstract on the original task collection; not later Lite, Snow, or revised sets. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](spider-2.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/spider-2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · ↗ Transition · `2024-11†` |
| **Core Focus** | Evaluates language models on realistic enterprise text-to-SQL workflows involving huge schemas, multiple SQL dialects, metadata, codebases, and cloud databases. |
| **Evaluation Facets** | `Text-to-SQL` · `End-to-end analytics` · `Data understanding and exploration` · `Business semantics and delivery` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2411.07763) · [📊 Results JSON](../data/results/spider-2.json) · [📚 Citations: 451](https://www.semanticscholar.org/paper/ab649ecce8e85a7ac00e1cce9c1e4b605c1d8d0a) |
| **Related Benchmarks** | [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [Spider](spider.en.md) · [FDABench2](fdabench2.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/spider-2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/spider-2-light.svg" />
  <img alt="Spider 2.0 primary-track score comparison chart (Official Score)" src="../assets/charts/spider-2-light.svg" width="100%" />
</picture>

<sub>Official Score (%) · 56 recorded entries · 26 backbone models · Best recorded: 96.7% (Genloop's Sentinel Agent v2 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/spider-2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

Read the complete 45-page v1, including evaluation, annotation, databases, documentation, harnesses, costs, cases and prompts in Appendices A, B.1–B.8 and C.1–C.6.

[arXiv 2411.07763v1 · 2024-11-12](https://arxiv.org/pdf/2411.07763v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What the method measures

Spider 2.0 evaluates enterprise database workflows using code, documentation, and execution feedback, whereas Lite is a separate SQL-output track; focused judges check task-designated outputs rather than universal whole-table equality.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Tasks place natural-language requests inside workspaces containing databases, documentation, and project files; an agent must discover schemas and dialect conventions, inspect values, edit SQL or project code, iterate on errors, and submit the required artifact (while Lite asks only for SQL).
- **Workflow & scoring boundary:** An illustrative workflow reads a metric definition, locates join keys, resolves a dialect error, and emits the result file. Reference workflows separate generating one query from discovering needed workspace context, though focused output checks can leave side effects or extraneous content unexamined.
- **Compared to prior benchmarks:** Compared to the static question-plus-schema setting of Spider and BIRD, Spider 2.0 adds document use, project navigation, and execution feedback; separate tracks and older benchmarks do not form a matched model-difficulty curve, making the shift in workflow requirements the more informative comparison.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The original agent track reports 632 tasks and Lite includes 547 tasks under distinct interaction and context limits.

- **Evaluation protocol & controls:** The agent receives a heuristic 30-step prompt and stops after three repeated results or any single action exceeding 120 seconds.
- **Lite track setup:** Lite runs at temperature 0 with a 128K context window and omits BigQuery value linking.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V1; within-track comparisons only. SR is focused-output task success; Lite EX is focused execution agreement. Reference plans are privileged inputs.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Spider-Agent + o1-preview | Original track; 632 reported tasks | SR (%; inconsistent count denominator) | 17.01% | Code/docs/tools; temperature conflict | Table 4, p. 7; C.1, p. 35 |
| Spider-Agent + GPT-4o | Original track; 632 reported tasks | SR (%) | 10.13% | Same named scaffold | Table 4, p. 7 |
| DAIL-SQL + GPT-4o | Spider2.0-lite; 547 tasks | EX (%) | 5.68% | T=0; sampled values/docs; no reference plan | Tables 5/10, pp. 7/9 |
| DAIL-SQL + GPT-4o + reference plan | Spider2.0-lite; 547 tasks | EX (%) | 8.78% | T=0; human reference plan | Table 10, p. 9 |

Fact source: [Table 4, p. 7; C.1, p. 35; Table 4, p. 7; Tables 5/10, pp. 7/9; Table 10, p. 9](https://arxiv.org/pdf/2411.07763v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Cross-benchmark comparisons and internal reporting in v1 contain unresolved discrepancies that must be preserved rather than smoothed over.

- **Limitations & confounders:** The 91.2 / 73.0 / 17.0 comparison mixes earlier GPT-4 methods with Spider-Agent + o1-preview rather than forming a matched transfer experiment; Table 4’s 17.01% conflicts with the conclusion’s 18.8% and cannot yield a consistent integer numerator over 632 tasks; main-text temperature 0 also conflicts with agent Appendix C.1’s temperature 1.0 and top-p 0.9.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap & next control:** Next, fix model and budget within the agent track, separately supply gold files, relevant documentation, or a reference plan, and classify discovery, execution, and artifact failures; a plan’s gain may reflect privileged decomposition rather than transferable planning ability.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
