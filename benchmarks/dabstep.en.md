# DABstep: multi-step financial analysis and final-answer scoring

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2025-06-30 · paper v1` · [Original source](https://arxiv.org/html/2506.23719v1)<br>
> **o4-mini — Hard accuracy: 14.55%**; **GPT-4.1 — Easy accuracy: 80.56%**<br>
> <sub>Hidden test set, Table 1. Hard and Easy have different best models; these are not one model’s combined result. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dabstep.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dabstep.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · ↗ Transition · `2025-06-30†` |
| **Core Focus** | Evaluates realistic multi-step financial-data analysis that combines code-based processing with contextual reasoning over transaction data and heterogeneous documentation. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Documents and corpora` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2506.23719) · [📦 Data](https://huggingface.co/datasets/adyen/DABstep) · [🏆 Leaderboard](https://huggingface.co/spaces/adyen/DABstep) · [📊 Results JSON](../data/results/dabstep.json) · [📚 Citations: 59](https://www.semanticscholar.org/paper/7706de6db48c21e19895fb2907359aeb2c450476) |
| **Related Benchmarks** | [Spider 2.0](spider-2.en.md) · [DataSciBench](datascibench.en.md) · [KramaBench](kramabench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dabstep-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dabstep-light.svg" />
  <img alt="DABstep primary-track score comparison chart (Hard accuracy)" src="../assets/charts/dabstep-light.svg" width="100%" />
</picture>

<sub>Hard accuracy (%) · 54 recorded entries · 24 backbone models · Best recorded: 89.95% (NVIDIA KGMON (NeMo Agent Toolkit) Data Explorer / Claude Haiku 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dabstep.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

This review read the complete extracted Sections 1–5 and Appendices A.1–A.4, Table 1 and scoring pseudocode, and checked official task files and baseline code. The ten execution-trace figures were not newly visually inspected; the earlier 2026-09-30 figure-reading record is not claimed as new visual verification.

[arXiv 2506.23719v1 · 2025-06-30](https://arxiv.org/pdf/2506.23719v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

DABstep v1 compiles 450 multi-step financial analysis tasks (72 Easy, 378 Hard) from anonymized Adyen queries, asking agents to combine tables, JSON files, and a rule manual inside isolated Python to produce a short final answer.

- **Measurement object:** The 450 tasks expand from 95 core questions (with Hard instances parameterized from 23 core questions) over payment tables, fee and merchant JSON, category/country mappings, and documentation; a lightweight tool wrapper uses ReAct prompting for standard models and a reasoning prompt for o4-mini, o3-mini, o1, R1, and Gemini 2.5 Pro, with a 10-step cap in Table 1 and no common token, time, or repeat budget.
- **Compared to prior benchmarks:** <!-- EDITORIAL-METHOD:START -->Compared to WikiSQL and Spider’s single-query outputs, DABstep requires multi-step financial analysis over business data and rules; compared with DA-Code’s heterogeneous artifact scoring, it keeps a more explicit final-answer target, though final-answer correctness does not certify every intermediate reasoning step.<!-- EDITORIAL-METHOD:END -->

[Source](https://arxiv.org/pdf/2506.23719v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Official evaluation uses deterministic binary final-answer accuracy on the hidden test set, scored separately for Easy and Hard.

- **Evaluation protocol & controls:** A deterministic, type-aware scorer normalizes numbers, lists, and strings without an LLM judge; because numeric tolerance differs between prose and pseudocode, reproduction must pin the scorer code revision.
- **Scorer validation boundary:** Across 75 model answers reviewed by two annotators, the automated scorer agreed with every final human label, which validates scorer consistency on a small sample rather than measuring agent task accuracy.

[Source](https://arxiv.org/pdf/2506.23719v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected baseline results from the release paper

Table 1 hidden test, with Hard and Easy scored separately; the released task file contains 378 Hard and 72 Easy tasks, but per-model evaluated and excluded counts were not independently verified. Binary final-answer scoring; maximum ten steps; prompt families differ; no across-seed variance reported.

| Model | Hard accuracy (%) | Easy accuracy (%) | Prompt type |
| --- | --- | --- | --- |
| o4-mini | 14.55 | 76.39 | Reasoning prompt |
| Claude 3.7 Sonnet | 13.76 | 75.00 | ReAct prompt |
| GPT 4.1 | 12.43 | 80.56 | ReAct prompt |

Source location: Table 1, PDF p. 3; sections 3.1–4.1, pp. 5–7; Appendix A.2, pp. 13–14 · [Source](https://arxiv.org/pdf/2506.23719v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

Different models lead Hard and Easy, while parameterized task families and omitted business rules constrain direct generalization claims.

- **Limitations & confounders:** o4-mini leads Hard while GPT 4.1 leads Easy, so their best scores cannot be combined into one system result; 450 parameterized instances are not 450 independent workflows (making core-question splits a stronger generalization test); an appendix trace of Claude 3.7 Sonnet reads the manual, fixes JSON errors, and formats a valid list yet omits monthly fraud statistics for fee filtering—illustrating executable code vs. rule completeness without providing quantitative causal attribution.
- **Tolerance & cost boundaries:** Numeric tolerance is illustrated as 1e-4 in prose versus 1e-2 in Algorithm 1 (requiring pinned scorer code), and inconsistent historical cost timestamps are not treated as current pricing.
- **Remaining gap & next control:** Split by core question, hold prompts and the 10-step budget fixed, compare raw manuals against explicit structured rules and gold intermediate statistics, and separately report omitted rules, data-processing errors, formatting errors, and execution cost.

[Source](https://arxiv.org/pdf/2506.23719v1)
<!-- EVIDENCE:limitations:END -->
