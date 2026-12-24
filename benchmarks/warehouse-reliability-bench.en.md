# WarehouseReliabilityBench: answerability, abstention and correction in warehouses

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-10` · [Original source](https://arxiv.org/abs/2608.09254)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](warehouse-reliability-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/warehouse-reliability-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-08-10†` |
| **Core Focus** | Evaluates whether analytics agents return business-correct answers and appropriately clarify, abstain, or refuse under semantic ambiguity, unanswerability, schema drift, and adversarial prompts. |
| **Evaluation Facets** | `Text-to-SQL` · `End-to-end analytics` · `Data understanding and exploration` · `Data engineering and warehouses` · `Business semantics and delivery` · `Databases and tables` · `Multimodal and GUI` · `Answer quality` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.09254) · [💻 Code](https://github.com/k-w-lee/query_proof) · [📊 Results JSON](../data/results/warehouse-reliability-bench.json) · [📚 Citations: 5](https://www.semanticscholar.org/paper/8fa93945e0db5cce9a187f6a902f98708833ad7a) |
| **Related Benchmarks** | [Spider 2.0](spider-2.en.md) · [DataSpace](dataspace.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) · [Spider](spider.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/warehouse-reliability-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/warehouse-reliability-bench-light.svg" />
  <img alt="WarehouseReliabilityBench primary-track score comparison chart (BTR (0–1))" src="../assets/charts/warehouse-reliability-bench-light.svg" width="100%" />
</picture>

<sub>BTR (0–1) · 5 recorded entries · 2 backbone models · Best recorded: 0.562 (QueryProof (unrouted) / Qwen2.5-Coder-7B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/warehouse-reliability-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

- **Scope reviewed:** Read all 20 pages and Appendices A–E covering construction, prior test exposure, the state machine, all results, six scorer corrections, replay protocol, training gate, and metric denominators; visually verified the main result tables.

[arXiv 2608.09254v1 · 2026-08-10](https://arxiv.org/pdf/2608.09254v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

WarehouseReliabilityBench v0.2.0 evaluates answerability judgment, clarification, abstention, and refusal across 400 frozen synthetic tasks built over e-commerce and SaaS DuckDB warehouses.

- **Task splits and actions:** The 400 tasks are partitioned by template family into 240 development, 80 validation, and 80 test instances, where required responses span answering, clarifying, abstaining, or refusing.
- **QueryProof reference system:** Combines a semantic layer and physical catalog to select actions, uses Qwen2.5-Coder-7B to propose meanings and SQL, and enforces static and post-execution checks. Its routed variant can escalate to a larger model under the same validation checks.

[Source](https://arxiv.org/pdf/2608.09254v1)

<!-- EDITORIAL-METHOD:START -->
- **Compared to prior benchmarks:** Relative to Spider and BIRD, which generally treat every prompt as SQL-answerable, WarehouseReliabilityBench makes clarification, abstention, and refusal valid outcomes. It shifts evaluation from executable SQL to whether answering is justified given available semantics and evidence, pairing coverage with false-answer risk; however, small synthetic warehouses do not establish enterprise governance reliability.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and evaluation protocol

- **Execution setup:** All six evaluated systems use locally quantized Qwen2.5-Coder models at temperature 0, with one pass per system on the 80 test tasks.
- **Metric definitions:** Business Truth Rate (BTR) averages over all tasks and credits correct clarification, abstention, and refusal. False Success Rate (FSR) is the share of ANSWER outputs that are wrong or should not have been answered; coverage covers answerable tasks only; CPCA divides variable cost on answerable tasks by correct returned answers.
- **Cost-model boundary:** Costs are estimated from an amortized hardware model at roughly USD 0.50 per hardware hour rather than market API rates, and exclude development overhead.

[Source](https://arxiv.org/pdf/2608.09254v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected system results on 80 frozen test tasks

One test pass per system; BTR denominator 80 tasks; FSR denominators 37, 41 and 65 ANSWER outputs respectively; CPCA is cost on answerable tasks divided by correct answers, not average cost per task; 32B has unmatched scaffolding.

| System | BTR (0–1) | FSR (0–1) | CPCA (USD/correct answer) |
| --- | --- | --- | --- |
| QueryProof routed | 0.537 | 0.351 | 0.0017 |
| QueryProof base | 0.562 | 0.366 | 0.0012 |
| 32B direct | 0.300 | 0.754 | 0.0058 |

Source location: Table 2 p. 9; Table 7 and Appendix E pp. 18–19 · [Source](https://arxiv.org/pdf/2608.09254v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## QueryProof minus 32B BTR by bootstrap unit

Same 80-task outcomes; preregistered task-level and exploratory family-level bootstrap; 2,000 resamples; only ten families, making the cluster interval itself unstable rather than a precise effect estimate.

| Resampling unit | Difference | 95% CI lower | 95% CI upper |
| --- | --- | --- | --- |
| Task (80) | 0.237 | 0.112 | 0.375 |
| Template family (10) | 0.237 | -0.125 | 0.562 |

Source location: Table 8 p. 19; Section 6.3 · [Source](https://arxiv.org/pdf/2608.09254v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

- **Limitations and confounders:** Routed QueryProof makes zero numeric errors across 24 answers returned on answerable tasks, yet still emits 13 answers where clarification or abstention was required (FSR 13/37). Its BTR (0.537) trails unrouted QueryProof (0.562), providing no evidence that routing helps on this test; single-author co-design of data, rules, and labels plus only ten test families restrict conclusions to this frozen experiment.
- **Exposure and reporting caveats:** Retain the author's disclosure that test content was seen during development—deleting five test-only phrases does not restore a clean holdout—and that the 0.920 agreement reflects a blind retest by the same author rather than independent inter-annotator agreement. Section 6.1's shorthand baseline summary (coverage 1.000 / answer accuracy 0.350) does not match the 32B row in Table 2 (0.900 / 0.444), so per-system table values govern here.
- **Remaining gap and next control:** Next, collect genuinely unseen template families and real warehouses, evaluate 7B and 32B under identical scaffolding, and ablate semantic layers, post-execution checks, and routing separately, reporting family-clustered intervals alongside coverage and false-answer risk.

[Source](https://arxiv.org/pdf/2608.09254v1)
<!-- EVIDENCE:limitations:END -->
