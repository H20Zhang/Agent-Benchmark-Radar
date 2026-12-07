# DataSpace: verifiable analysis in heterogeneous workspaces

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2026-08 · paper v1` · [Original source](https://arxiv.org/html/2608.03451v1)<br>
> **Grok 4.5 / DataSpace-Agent — Task accuracy (272/410): 66.34%**<br>
> <sub>Best of six backbones with DataSpace-Agent fixed in Table 3, on 410 tasks; not a maximum over arbitrary model/harness combinations. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dataspace.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dataspace.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-08†` |
| **Core Focus** | Evaluates verifiable analytics over heterogeneous workspaces where evidence spans databases, files, documents, and multimedia. |
| **Evaluation Facets** | `Text-to-SQL` · `End-to-end analytics` · `Data understanding and exploration` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.03451) · [📊 Results JSON](../data/results/dataspace.json) · [📚 Citations: 5](https://www.semanticscholar.org/paper/9dc03f271a472e95ebd42d29e414e859a7235cb0) |
| **Related Benchmarks** | [DSAgentBench](dsagentbench.en.md) · [DataClawBench](dataclawbench.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [FDABench](fdabench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dataspace-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dataspace-light.svg" />
  <img alt="DataSpace primary-track score comparison chart (Task accuracy (%))" src="../assets/charts/dataspace-light.svg" width="100%" />
</picture>

<sub>Task accuracy (%) · 6 recorded entries · 3 backbone models · Best recorded: 66.34% (DataSpace-Agent / Grok 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dataspace.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

Read Sections 1–7 and Appendices A.1–A.8 and B (24 pages), covering construction, review, scoring, runtime configurations, subgroups and failure analysis; visually checked Tables 3, 11 and 12.

[arXiv 2608.03451v1 · 2026-08-04](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

DataSpace derives multi-format workspaces from executable BULL and EHRSQL queries, requiring agents given only a question and directory to submit a programmatically verifiable complete CSV table.

- **Measurement object:** Questions and databases are jointly translated, sampled under relational constraints, and rendered into CSV, JSON, SQLite, Markdown, PDF, or video, with at least two experts independently solving each task before checking references and grading configs. Across 410 tasks, 265 are cross-language and 134 require multiple modalities (video presence in a workspace does not imply video is required).
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared to Spider and BIRD’s relational-query focus, DataSpace expands to multi-source, cross-language, and potentially multimodal workspaces while retaining structured-output verification; because not every task uses every modality, aggregate scores do not isolate vision or cross-language contributions.<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Official evaluation avoids an LLM final-answer judge, pairing strict binary complete-table verification with fixed offline sandbox budgets.

- **Evaluation protocol & controls:** Headers and column order may vary provided a one-to-one column mapping exists; numbers are normalized under fixed precision and units, duplicate multiplicities are preserved, and order-sensitive tasks check row order—so shape, type, unit, or value mismatches fail the entire task.
- **Fixed harness & resource caps:** Fixed-harness DataSpace-Agent comparisons allow 60 model turns, 50 tool actions, 1,800 seconds, 4 CPUs, and 16 GiB RAM with 180 seconds per shell command and no network; each model call caps output at 32,768 tokens under provider-default reasoning settings.

[Source](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected accuracy/resource comparison with DataSpace-Agent fixed

July 2026 endpoints, all 410 tasks; binary complete-table scoring; token and cost values are per-task means, with historical evaluation-time pricing; 32,768 output tokens per call; 60 model turns, 50 actions and 1,800 seconds; no seed variance reported.

| Model | Correct tasks / 410 | Task accuracy (%) | Tokens per task (thousands) | API cost per task (USD) |
| --- | --- | --- | --- | --- |
| Grok 4.5 | 272/410 | 66.34 | 301.9 | 0.169 |
| GPT-5.6 Sol | 265/410 | 64.63 | 77.8 | 0.200 |
| MiMo-V2.5 | 161/410 | 39.27 | 237.9 | 0.011 |

Source location: Table 3, p. 7; Table 11, p. 23; Appendix A.7, pp. 21–22 · [Source](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

Cross-harness comparisons and failure breakdowns are constrained by unmatched native policies, withheld test references, and missing repeat variance.

- **Limitations & confounders:** With MiMo-V2.5 fixed, Grok Build reaches 190/410 (46.34%) versus Smolagents at 127/410 (30.98%), but only the 1,800-second deadline is shared while native action and context policies differ, preventing single-component attribution; GPT-5.6 Sol’s human-verified root-cause audit of Grok’s 136 failures (71 materialization, 31 task intent) reflects one system rather than general industry failure rates.
- **Release & leaderboard boundary:** All 410 inputs are public, yet only 60 references and grading configs are released while 350 remain withheld for official evaluation; competition A/B leaderboards follow challenge-specific rules distinct from the finalized paper protocol, and repeated-run uncertainty is unreported.
- **Remaining gap & next control:** Fix model and action budget, separate target-result specification, evidence extraction, relational computation, and CSV materialization, and individually add typed intermediate tables and output-contract checks—reporting complete-table accuracy and recovery cost with within-task modality swaps to control difficulty.

[Source](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:limitations:END -->
