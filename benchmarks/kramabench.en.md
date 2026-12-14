# KramaBench: discovery, cleaning and integration in noisy data lakes

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-06-06` · [Original source](https://arxiv.org/abs/2506.06541)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](kramabench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/kramabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · ↗ Transition · `2025-06-06†` |
| **Core Focus** | Evaluates end-to-end data-to-insight pipelines that must discover, clean, integrate, analyze, and model messy heterogeneous data-lake files. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Data understanding and exploration` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2506.06541) · [💻 Code](https://github.com/mitdbg/Kramabench) · [📦 Data](https://huggingface.co/datasets/eugenie-y/KramaBench) · [🌐 Project](https://kramabench.org/) · [📊 Results JSON](../data/results/kramabench.json) · [📚 Citations: 64](https://www.semanticscholar.org/paper/80ef8f88487dadb5573e16af7d75fec35695955b) |
| **Related Benchmarks** | [FDABench2](fdabench2.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [AI4Sci-Bench](ai4sci-bench.en.md) · [Dream-Folding-Bench](dream-folding-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/kramabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/kramabench-light.svg" />
  <img alt="KramaBench primary-track score comparison chart (Overall score)" src="../assets/charts/kramabench-light.svg" width="100%" />
</picture>

<sub>Overall score (%) · 24 recorded entries · 10 backbone models · Best recorded: 73.7% (RADAR / DeepSeek-V4-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/kramabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

Read all substantive main sections, ethics/reproducibility statements and Appendices A–H (30 pages), with Table 5 visually checked.

[arXiv 2506.06541v3 · 2026-03-05](https://arxiv.org/pdf/2506.06541v3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

KramaBench v3 constructs 104 end-to-end tasks and 633 subtasks over 1,764 files from 24 sources across six domains, centering data-lake discovery, cleaning, and integration.

- **Measurement object:** Evaluation checks final answers, coverage of essential operations in generated code, and separately prompted subtasks given gold files; input settings span Full (entire data lake), Oracle (gold files only), and Trimmed (up to ten uploaded files).
- **Systems & network boundary:** DS-Guru samples each file before generating Python (with few-shot execution-error repair), smolagents DR iteratively inspects files, runs code, and revises plans, and Reflexion adds evaluator and reflection agents. Open systems run offline whereas commercial web interfaces cannot reliably disable internet access, preventing strictly matched cross-system rankings.
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared to DS-1000’s supplied code/local context and DA-Code’s interactive analysis, KramaBench shifts the center to input preparation and source selection in a noisy data lake without yet establishing cross-task memory reuse.<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/pdf/2506.06541v3)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

End-to-end scores aggregate heterogeneous per-task grading functions onto a 0–100 display scale rather than measuring binary full-task completion.

- **Evaluation protocol & controls:** Exact strings and numbers use binary matching, approximate numbers use relative absolute error, lists use F1, and selected semantic matches use an LLM, averaging 0–1 scores across tasks and scaling by 100. Unstarred entries generally report mean ± SD over three runs, and within-system Full/Oracle contrasts isolate retrieval effects better than cross-framework rankings.
- **Budget boundary:** No common agent step or token cap is specified across frameworks; DS-Guru iteration and sampling ablations are reported separately.

[Source](https://arxiv.org/pdf/2506.06541v3)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected input and framework comparisons with the same model

104 tasks; mean per-task answer score ×100, not binary completion rate; mean ± standard deviation over three runs; open systems have no internet; compare Full and Oracle within each row.

| System | Model | Full score (0–100) | Oracle score (0–100) |
| --- | --- | --- | --- |
| DS-Guru few-shot | GPT-o3 | 24.98 ± 1.25 | 43.71 ± 1.94 |
| smolagents DR | Claude-3.7 | 55.83 ± 3.41 | 60.67 ± 1.23 |
| smolagents Reflexion | Claude-3.7 | 55.37 ± 3.36 | 62.81 ± 3.10 |

Source location: Table 5, PDF p. 7; score definition Table 3 and Appendix G.1, pp. 4, 29 · [Source](https://arxiv.org/pdf/2506.06541v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

Within-model Full vs. Oracle contrasts confirm that gold-file discovery helps to a framework-dependent degree, while several reporting conflicts qualify causal interpretation.

- **Limitations & confounders:** Reflexion performing close to single-agent DR under Full does not prove all multi-agent designs ineffective; approximate grading, cross-revision method changes, and incomplete reporting of the human-study task denominator and judge model bound conclusions.
- **Source conflicts to retain:** Tables 5 and 11 report OpenAI DR at 52.18 on Trimmed whereas the prose misassigns another system’s 58.12; the claimed 0–7-point Oracle gain omits DS-Guru / GPT-o3’s 18.73-point gain; one GPT-o3 row in Appendix Table 9 conflicts with the main table; and obscured-input coverage is inconsistently stated as 20% versus all tasks.
- **Remaining gap & next control:** Fix model, action count, and token budget to compare iterative retrieval against a prebuilt catalog across Full, Oracle, and gold-intermediate-table conditions, tracking operation-level errors, incremental maintenance cost, and cross-task reuse.

[Source](https://arxiv.org/pdf/2506.06541v3)
<!-- EVIDENCE:limitations:END -->
