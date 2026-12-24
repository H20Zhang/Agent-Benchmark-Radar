# RetailBridge

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-10-18` · [Original source](https://arxiv.org/abs/2610.25096v1)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](retailbridge.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/retailbridge.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-10-18` |
| **Core Focus** | Tests source routing and evidence chaining across simulated retail tables and text, separating reasoning depth, source multiplicity and evidence modality. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2610.25096v1) · [💻 Code](https://github.com/DISL-Lab/RetailBridge) · [📦 Data](https://github.com/DISL-Lab/RetailBridge/tree/main/data/benchmark) · [📊 Results JSON](../data/results/retailbridge.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/c1a84cd1dc87dc9562f54b8033f51a58e67c02ab) |
| **Related Benchmarks** | [BEIR](beir.en.md) · [KILT](kilt.en.md) · [RGB](rgb.en.md) · [BRIGHT](bright.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/retailbridge-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/retailbridge-light.svg" />
  <img alt="RetailBridge primary-track score comparison chart (Containment accuracy)" src="../assets/charts/retailbridge-light.svg" width="100%" />
</picture>

<sub>Containment accuracy · 22 recorded entries · 8 backbone models · Best recorded: 0.349 (RetailRAG / Qwen3.6-Plus) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/retailbridge.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary construction method, evaluation, baseline setup and judge-audit sections; checked the official repository README and artifact inventory. No benchmark reproduction or independent figure-pixel inspection.

[arXiv:2610.25096v1](https://arxiv.org/html/2610.25096v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

RetailBridge builds 1,680 compositional queries over a persona-driven retail simulation requiring agents to link structured tables with text collections.

- **Measurement object & construction:** The simulation generates five relational tables and three text collections, composing atomic questions via shared entities or intermediate answers (e.g., finding a buyer’s largest order before locating the matching review explanation) while logging backing SQL or retrieval chains. Three generation models contribute equal shares across 1,680 items labeled by depth, source, and modality.
- **Compared to prior benchmarks:** Compared to single-document retrieval QA, RetailBridge targets cross-source evidence orchestration spanning tables and text; RetailRAG (schema briefing followed by source-routed planning and local repair) is the companion method rather than the benchmark name.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The main harness contrast fixes shared backbone, embedder, and semantic judge while retaining each baseline’s native control flow.

- **Evaluation protocol & controls:** GPT-oss-120B (backbone), Qwen3-Embedding-8B (embedder), and Qwen3.6-Plus (semantic judge) stay fixed, with SQLite for tables, dense indexing for text, and shared top-10 retrieval. The official repository exposes data, RetailRAG, scripts, and `evaluate.py` (availability does not imply this review ran them).
- **Dual-metric boundary:** Containment accuracy checks substring inclusion whereas the judge scores semantic equivalence—distinct metrics that are not interchangeable estimates of exact correctness.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: shared GPT-oss-120B backbone, all 1,680 questions; average string-containment accuracy, semantic-judge accuracy and API calls per query.

| Setting | Containment accuracy | Judge accuracy | API calls/query |
|---|---|---|---|
| RetailRAG | 0.298 | 0.429 | 7.45 |
| HetaRAG | 0.149 | 0.293 | 25.21 |

This comparison supports better outcomes for the tested integrated framework, not a universal ranking of retrieval policies. Higher judge scores cannot replace containment accuracy, and fewer API calls do not imply proportional cost savings because prompt sizes, generated tokens, caching, and latency can differ sharply per call.

[arXiv:2610.25096v1](https://arxiv.org/html/2610.25096v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Simulated distributions and co-designed benchmark/method choices make this an early signal for heterogeneous orchestration rather than a definitive production claim.

- **Limitations & confounders:** Simulated personas and compositional templates form a controlled distribution rather than observed production demand; because the authors also design RetailRAG, benchmark and method choices require separate testing. Judge-agreement audits do not independently prove cited evidence supports every claim, and provenance chains must not leak to evaluated agents.
- **Remaining gap & next control:** Fix tools, schema exposure, and total resources while keeping both answer metrics and testing human-authored questions on unseen schemas—avoiding claims that scaling alone cannot solve enterprise retrieval.
<!-- EVIDENCE:limitations:END -->

[arXiv:2610.25096v1](https://arxiv.org/html/2610.25096v1) · [Official repository](https://github.com/DISL-Lab/RetailBridge)
