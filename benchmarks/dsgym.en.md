# DSGym: shared execution environments and no-data shortcut filtering

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-01-22` · [Original source](https://arxiv.org/abs/2601.16344)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dsgym.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dsgym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-01-22†` |
| **Core Focus** | Provides a standardized, extensible execution framework and shortcut-filtered suite for evaluating and training data-science agents across analysis, prediction, and domain-specialized tasks. |
| **Evaluation Facets** | `End-to-end analytics` · `ML engineering` · `Business semantics and delivery` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2601.16344) · [💻 Code](https://github.com/fannie1208/DSGym) · [📦 Data](https://huggingface.co/DSGym) · [📊 Results JSON](../data/results/dsgym.json) · [📚 Citations: 18](https://www.semanticscholar.org/paper/0ec6429df3255e645bfadb7169a2a6baff6865df) |
| **Related Benchmarks** | [TML-Bench](tml-bench.en.md) · [FDABench2](fdabench2.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) · [DA-Code](da-code.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dsgym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dsgym-light.svg" />
  <img alt="DSGym primary-track score comparison chart (Accuracy (%))" src="../assets/charts/dsgym-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 4 recorded entries · 3 backbone models · Best recorded: 43.33% (CodeAct / Kimi-K2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dsgym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

Read all substantive text of the 37-page v1 and Appendices A–E, including refinement, full competition inventory, all cases, failure definitions, training settings and complete prompts. Tables 3–5 and Figure 5 were visually checked.

[arXiv 2601.16344v1 · 2026-01-22](https://arxiv.org/pdf/2601.16344v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What the method measures

DSGym standardizes stateful Docker/Jupyter execution, filters out tasks answered without data by at least three of five models, and applies SFT on 2,000 synthetic query–trajectory pairs screened for execution validity and semantic diversity.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** The platform provides persistent code execution for analysis (computing answers from files) and prediction (training models and emitting scorable outputs), following a notebook loop of inspecting columns/distributions, cleaning/computing, debugging via execution feedback, and submitting.
- **Shortcut filtering & synthesis:** No-data filtering removes questions solved without inspecting files, and execution/diversity filters select synthetic trajectories for supervised training—controlling one shortcut class without ruling out others in retained tasks.
- **Compared to prior benchmarks:** Compared with wiring suites such as DABStep to disparate executors, DSGym emphasizes a shared environment and no-data shortcut auditing; relative to DataSciBench’s task-level checks, it adds synthetic trajectory training, though environment, filtering, and training effects require separate attribution.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

Evaluation runs CodeAct at temperature 0, while key runtime limits and repeat counts remain unreported.

- **Evaluation protocol & controls:** The harness uses CodeAct at temperature 0 with no auxiliary tools and exact matching under numeric tolerance; SFT runs for 6 epochs at learning rate 2e-5.
- **Budget boundary:** Concrete action, time, hardware, tolerance, and repeat-count limits are unspecified.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V1 shared scaffold. Analysis accuracy divides by evaluated tasks; DSBio has 90 tasks, while DABStep-hard’s evaluated count is not explicitly stated in the paper.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Kimi K2 Instruct · DSBio | DSBio; 90 tasks | Accuracy (%) | 43.33% | Kimi-K2-Instruct-0905; T=0 | Table 3, p. 10 |
| Qwen3-4B-DSGym-SFT-2k · DSBio | DSBio; 90 tasks | Accuracy (%) | 21.11% | General-analysis SFT; T=0 | Table 5, p. 13 |
| Qwen3-4B-DSGym-SFT-2k · DABStep-hard | DABStep-hard; count unspecified | Accuracy (%) | 33.07% | Seed tasks include DABStep; T=0 | Table 5, p. 13 |
| GPT-4o · DABStep-hard | DABStep-hard; count unspecified | Accuracy (%) | 7.41% | gpt-4o-2024-08-06; T=0 | Table 5, p. 13 |

Fact source: [Table 3, p. 10; Table 5, p. 13](https://arxiv.org/pdf/2601.16344v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

The trained small model’s advantage is restricted to specific subsets, while denominator, budget, and seed-isolation details remain incomplete.

- **Limitations & confounders:** The trained 4B model beats GPT-4o only on DABStep easy/hard rather than all analysis tracks; no-data filtering does not prove absence of contamination; DSPredict’s percentage denominators do not clearly map to corpus counts, runtime budgets remain unknown, and same-domain seed/test independence is incompletely specified.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap & next control:** Next, audit shortcuts with models excluded from filtering and split synthesis seeds from test tasks across domains; under matched CodeAct budgets, compare no training, random-trajectory training, and filtered-trajectory training on both original and filtered suites.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
