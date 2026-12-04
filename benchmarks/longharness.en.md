# LongHarness Bench: selective retrieval and verification under resource constraints

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-29` · [Original source](https://arxiv.org/abs/2609.38137v1)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](longharness.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/longharness.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-09-29` |
| **Core Focus** | Tests adaptive evidence search, verification and computation reuse across four long-context tasks, reporting exact answers alongside harness resource use. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.38137v1) · [💻 Code](https://github.com/StringNLPLAB/longharness) · [📦 Data](https://huggingface.co/datasets/StringNLP/longharness) · [📊 Results JSON](../data/results/longharness.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/9f896b998660b0962d4f14b671dbe3959fff4911) |
| **Related Benchmarks** | [BEIR](beir.en.md) · [KILT](kilt.en.md) · [RGB](rgb.en.md) · [BRIGHT](bright.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/longharness-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/longharness-light.svg" />
  <img alt="LongHarness Bench primary-track score comparison chart (Macro accuracy (%))" src="../assets/charts/longharness-light.svg" width="100%" />
</picture>

<sub>Macro accuracy (%) · 6 recorded entries · 1 backbone model · Best recorded: 68% (mini-swe-agent / GPT-5.6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/longharness.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full main text and Appendices A–C; checked the official dataset card, release metadata and scorer. No benchmark reproduction or independent figure-pixel inspection.

[arXiv:2609.38137v1](https://arxiv.org/html/2609.38137v1) · [scorer commit 6e3da81](https://github.com/StringNLPLAB/longharness/blob/6e3da81caa79a0fa53c150aa458b7e4e0c074e87/score.py)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

LongHarness Bench tests selective retrieval, intermediate verification, and accuracy–cost trade-offs across four synthetic long-horizon suites.

- **Measurement object & four suites:** 200 instances split equally across four tasks—finding 5 qualifying people among 160; locating 15 inconsistent memos among 700; tracing 8 dependent operations across 320 stored computation cells; and matching 5 pairs among 200 Python programs—where search order, verification, and reuse govern total work.
- **Compared to prior benchmarks:** Compared to LongBench-v2 and OOLONG-Synth (alongside BRIGHT and BrowseComp as retrieval ancestors), this benchmark targets retrieval steered by intermediate findings and harness accuracy–cost trade-offs; it is an early diagnostic signal rather than proof of a durable field trend or cross-session memory learning.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparisons

Main scoring requires exact-set matches, while harness tools and nominal token-budget enforcement remain mismatched across baselines.

- **Scoring & release package:** Each of the four suites has 50 items with no primary partial credit; program tracing uses format-tolerant rescoring (checking final value and unique supporting-ID set, ignoring citation order), and program equivalence rests on tests/probes rather than formal proof. GitHub hosts 8 examples; all 200 items sit on Hugging Face.
- **Harnesses & budget conflict:** GPT-5.6-sol runs at high reasoning effort and ReAct uses BAAI/bge-m3, while Direct, file/shell agents, RLM, and ReAct expose different tools. The stated 3M cumulative input/output cap conflicts with Appendix A (e.g., Kimi/OpenCode averages 5.83M tracing input tokens), costs reflect reported API/cache rates (API-equivalent for self-hosted Qwen), and public artifacts do not establish complete runners, raw traces, or repeat-trial uncertainty.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 and Appendix A; GPT-5.6-sol, high reasoning, four 50-instance suites; reported exact accuracy (%) and mean estimated USD per instance. Nominal budget enforcement unresolved.

| Harness | Constraint accuracy (%) | Memo accuracy (%) | Macro accuracy (%) | Macro USD/instance |
|---|---|---|---|---|
| Direct | 58 | 44 | 60.0 | 0.822 |
| mini-swe-agent | 42 | 100 | 68.0 | 0.816 |
| RLM | 44 | 92 | 53.5 | 4.30 |

[Table 2; Appendix A](https://arxiv.org/html/2609.38137v1). The macro improvement hides a constraint-task regression, so Figure 4’s task-dependent gains support system-specific trade-offs rather than universal harness superiority, and 68% is not a ceiling. No normalized comparable track is published while budget and runner provenance remain unresolved.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Synthetic environments and unresolved accounting leave key external-validity gaps open.

- **Limitations & confounders:** Synthetic worlds, public keys, and exact-set scoring leave real workloads, leakage, and partial success untested; the LongBench-v2 contrast samples 42 hard and 8 easy cases rather than the full distribution, cross-benchmark percentages are not normalized difficulty, and repo commit dates alone do not establish first public release.
- **Remaining gap & next control:** Publish raw resource accounting, pin runners and extraction rules, then test matched budgets, partial-credit diagnostics, and unseen dynamic corpora.
<!-- EVIDENCE:limitations:END -->
