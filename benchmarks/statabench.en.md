# StatABench: statistical judgment, tools and reports

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-06-22` · [Original source](https://arxiv.org/abs/2606.22977)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](statabench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/statabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-06-22†` |
| **Core Focus** | Evaluates statistical knowledge, tool-grounded practical analysis, and end-to-end open statistical modeling and reporting in one suite. |
| **Evaluation Facets** | `End-to-end analytics` · `Statistics and causality` · `Business semantics and delivery` · `Documents and corpora` · `Answer quality` · `Trajectory quality` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.22977) · [💻 Code](https://github.com/youxin01/StatABench) · [📊 Results JSON](../data/results/statabench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/237728a651e017c40279683f250603ee1329c8cd) |
| **Related Benchmarks** | [CausalDS](causalds.en.md) · [DSArena](dsarena.en.md) · [FDABench2](fdabench2.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/statabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/statabench-light.svg" />
  <img alt="StatABench primary-track score comparison chart (Accuracy (%))" src="../assets/charts/statabench-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 8 recorded entries · 3 backbone models · Best recorded: 68.6% (LangChain MCP / GPT-5.1) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/statabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read the complete 28-page PDF including main text, Appendices A–I, all prompts, toolkit functions, and both embedded generated reports (text extraction contains an extra page-break character; physical length is 28 pages).

[arXiv 2606.22977v1 · 2026-06-22](https://arxiv.org/pdf/2606.22977v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

StatABench pairs closed questions (Stat-Closed, 404 items including a 198-question practical subset using a 35-function toolkit) with open modeling reports (Stat-Open, 30 tasks). Closed grading mixes exact checks and semantic judgments, while open reports receive rubric points rather than execution-success labels.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Closed tasks separate conceptual judgment from practical statistical-tool execution, whereas open tasks require model selection, data analysis, and report writing—for instance, checking assumptions for two sample groups, choosing an appropriate test, interpreting effects and uncertainty, and justifying methodology.
- **Diagnostic trade-off:** Splitting tracks exposes gaps between conceptual knowledge and tool execution, while introducing report-judge preferences on the open track.
- **Compared to prior benchmarks:** Relative to DS-1000's functional code checks, StatABench spans conceptual choice, statistical tools, and open reports, whereas StatFormBench isolates pre-execution problem formulation. Its added coordinate is statistical judgment rather than merely runnable analysis code.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Decoding and tool limits:** Evaluation runs at temperature 0 with Qwen3-8B thinking disabled; each interaction turn allows up to five tool calls, while no clear overall runtime cap is stated.
- **Open-track protocol:** Both open-task agent frameworks share DeepSeek-V3 as backbone and Gemini 3 Pro as automatic judge.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V1 Tables 3–5, printed pp. 7–8. Closed values are question accuracy; open values are judge/human rubric points. Do not pool these metrics.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| GPT-5.1 + LangChain MCP | Stat-Closed; 404 questions | Accuracy (%) | 68.6% | T=0; SAToolKit | Table 3, p. 7 |
| DeepSeek-V3 + LangChain MCP | Practical subset; 198 questions | Accuracy (%) | 53.54% | T=0; shared toolkit | Table 4, p. 7 |
| DeepSeek-V3 + CrewAI | Practical subset; 198 questions | Accuracy (%) | 85.35% | T=0; changed scaffold | Table 4, p. 7 |
| DeepSeek-V3 + MathModelAgent | Stat-Open; 30-task suite; human subset count unclear | Mean judge / human rubric score (0–100) | 61.86 / 61.17 | Gemini 3 Pro; seven criteria | Table 5, p. 8 |
| DeepSeek-V3 + LLM-MM-Agent | Stat-Open; 30-task suite; human subset count unclear | Mean judge / human rubric score (0–100) | 54.29 / 52.62 | Gemini 3 Pro; seven criteria | Table 5, p. 8 |

Fact source: [Table 3, p. 7; Table 4, p. 7; Table 5, p. 8](https://arxiv.org/pdf/2606.22977v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** The gap between practical and fundamental subsets compares different questions rather than isolating a tool-use ablation; Table 5 averages seven displayed criteria rather than weighting the four high-level rubric dimensions equally.
- **Audit and contamination caveats:** Human subset size and rater counts are unclear, MathModelAgent's Practical Science agreement is only κ = 0.092, and perturbation-based filtering does not establish decontamination.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, pose identical statistical problems in conceptual-QA, tool-execution, and open-report formats under matched backbones and budgets, with independent statisticians blind-reviewing assumptions, effect interpretation, and error control to separate knowledge, interface, and report-scoring failures.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
