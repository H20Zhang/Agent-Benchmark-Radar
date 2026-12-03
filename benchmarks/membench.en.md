# MemBench: memory accuracy, latency and history-length stress tests

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2025-06 · paper v1` · [Original source](https://arxiv.org/html/2506.21605v1)<br>
> **RetrievalMemory / Qwen2.5-7B — Factual participation @100K accuracy: 83.3%**; **RetrievalMemory / Qwen2.5-7B — Factual observation @100K accuracy: 93.3%**<br>
> <sub>Separate best 100K factual-memory settings in Table 3 with Qwen2.5-7B fixed; no synthetic overall score including reflective memory. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](membench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/membench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · ↗ Transition · `2025-06†` |
| **Core Focus** | Broadens memory evaluation across factual and reflective memory, participation and observation scenarios, and effectiveness, efficiency, and capacity. |
| **Evaluation Facets** | `Memory-driven action` · `Answer quality` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2506.21605) · [💻 Code](https://github.com/import-myself/Membench) · [📊 Results JSON](../data/results/membench.json) · [📚 Citations: 106](https://www.semanticscholar.org/paper/ccdd3d4ba73aa28c538960f8ac91deba61cd670f) |
| **Related Benchmarks** | [MemoryAgentBench](memoryagentbench.en.md) · [StructMemEval](structmemeval.en.md) · [EvoMemBench](evomembench.en.md) · [LongMemEval](longmemeval.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/membench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/membench-light.svg" />
  <img alt="MemBench primary-track score comparison chart (Choice accuracy (0–1))" src="../assets/charts/membench-light.svg" width="100%" />
</picture>

<sub>Choice accuracy (0–1) · 6 recorded entries · 1 backbone model · Best recorded: 0.833 (RetrievalMemory · participation / Qwen2.5-7B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/membench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 17 pages, including §§1–5, limitations and Appendices A–D: profiles, factual/reflective examples, statistics, generation prompts and detailed results. Visually checked Tables 3–4 and 10–12.

[arXiv v1 / 2025-06-20](https://arxiv.org/pdf/2506.21605v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

MemBench constructs chronological synthetic streams from user–entity graphs to separate participation versus observation and factual recall versus reflective inference.

- **Measurement object & construction:** Attributes become evidence-bearing conversations or observed messages padded with unrelated news-derived material before chronological ingestion; participation replays predefined assistant replies rather than measuring freely chosen agent actions (§§3–4).
- **Illustrative items:** When an event duration is corrected from four days to one, later multiple-choice questions require the updated value; repeated preferences across sweet-and-salty dishes support a higher-level taste judgment (Figure 3; Appendix A.4).
- **Scoring & latency targets:** Multiple-choice answers are scored directly against labels; Recall@10 measures evidence retrieval, while latency measures individual memory operations.

### Measurement genealogy

- **Compared to prior benchmarks:** Building on MemSim’s graph simulation, MemBench separates participation versus observation and factual versus reflective memory beyond long-history QA in LoCoMo and LongMemEval, adding operation time and history-length stress.
- **Remaining gap:** The next coordinate is whether stored or inferred memories improve subsequent actions under matched costs.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies the memory engine, sample counts, and unreported controls:

- **Evaluation protocol & models:** Main runs use MemEngine, Qwen2.5-7B, and multilingual-e5-small, with news-derived noise lengthening histories.
- **Sample counts:** Ordinary samples contain 360/280 factual and 120/60 reflective items for participation/observation; enlarged samples contain 90/84 and 30/15.
- **Unreported controls:** Exact memory caps, sampling settings, timing hardware, and repetition counts are not specified.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected reported values, not a composite ranking. Accuracy is correct choices divided by evaluated questions; the paper reports sampled item counts but does not fully reconcile effective denominators. Timing is seconds per memory operation, not complete answer latency.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| RetrievalMemory / Qwen2.5-7B / participation | Factual, nominal 100K; 90 sampled items | Choice accuracy (0–1) | 0.833 | MemEngine; multilingual-e5-small; noisy history | Table 3, p.7 |
| FullMemory / Qwen2.5-7B / participation | Factual, nominal 100K; 90 sampled items | Choice accuracy (0–1) | 0.489 | Same factual sample; window cap unspecified | Table 3, p.7 |
| RetrievalMemory / Qwen2.5-7B / observation | Factual, table labels 100K; 84 sampled items; effective denominator unresolved | Choice accuracy (0–1) | 0.933 | MemEngine; multilingual-e5-small | Table 3, p.7 |
| GenerativeAgent / Qwen2.5-7B / write | Factual participation; per operation; timing sample size unspecified | Write latency (seconds / operation) | 6.116 | Memory write only; hardware unspecified | Table 3, p.7 |
| GenerativeAgent / Qwen2.5-7B / preference | Ordinary reflective participation; per-slice denominator unspecified | Choice accuracy (0–1) | 0.742 | Preference slice; predefined dialogue | Table 10, p.17 |
| GenerativeAgent / Qwen2.5-7B / emotion | Ordinary reflective participation; per-slice denominator unspecified | Choice accuracy (0–1) | 0.412 | Emotion slice; predefined dialogue | Table 10, p.17 |

Source: [Table 3, p.7; Table 10, p.17](https://arxiv.org/pdf/2506.21605v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Duplicated table entries, slice alignment, and denominator mismatches prevent capacity curves from identifying an architecture-only storage limit.

- **Duplicated entries & slice alignment:** Table 4 repeats all RetrievalMemory accuracy cells from Table 3 (retain as reported, not independent confirmation), and its ordinary reflective scores match Table 10 preference columns while emotion is reported separately.
- **Denominator & length conflicts:** Observation lengths conflict between §4.1 and table headings, and 0.933 cannot be reconstructed from 84 single binary trials.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & audit:** Release an item-level scoring ledger, reconcile duplicated cells and length labels, and rerun with fixed answerer and context caps.
- **Cost–noise control:** Hold questions fixed as noise grows, plotting factual, preference, and emotion accuracy against ingestion and query cost.
<!-- EVIDENCE:next:END -->
