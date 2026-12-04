# DDR-Bench: entity-driven exploration and discovery coverage

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-11-30` · [Original source](https://arxiv.org/abs/2602.02039)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ddr-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ddr-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2025-11-30†` |
| **Core Focus** | Evaluates investigatory intelligence by giving an agent only an entity and database metadata, then requiring autonomous goal setting, exploration, and verifiable insight discovery. |
| **Evaluation Facets** | `Text-to-SQL` · `Data code generation` · `Data understanding and exploration` · `Business semantics and delivery` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Answer quality` · `Trajectory quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.02039) · [💻 Code](https://github.com/thinkwee/DDR_Bench) · [📦 Data](https://huggingface.co/collections/thinkwee/ddrbench) · [📊 Results JSON](../data/results/ddr-bench.json) · [📚 Citations: 6](https://www.semanticscholar.org/paper/20866ffa5645166cb9b7a1d9688ca816d6d15f51) |
| **Related Benchmarks** | [DA-Code](da-code.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [Spider 2.0](spider-2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ddr-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ddr-bench-light.svg" />
  <img alt="DDR-Bench primary-track score comparison chart (Message-wise (%))" src="../assets/charts/ddr-bench-light.svg" width="100%" />
</picture>

<sub>Message-wise (%) · 7 recorded entries · 3 backbone models · Best recorded: 77.27% (ReAct / Claude Sonnet 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ddr-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read the complete 37-page v2 and Appendices A–I, including every checklist example, framework ablation, interaction/insight/time plot, checker prompt, and provided trajectory excerpt.
- **Version note:** This reflects the May revision (v2) rather than the initial February release.

[arXiv 2602.02039v2 · 2026-05-15](https://arxiv.org/pdf/2602.02039v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

DDR starts from an entity and database without exposing checklist questions during exploration, then uses GPT-5-mini to verify whether collected insights support hidden facts. Per-turn insights are extracted by separate same-model calls outside the agent trace, while final reports summarize the complete trajectory.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Agents receive only an entity and database, decide what to query, and accumulate discoveries before hidden factual checklists score coverage. In an illustrative workflow, an agent inspects a company's financial records, proposes a trend or anomaly, queries and refines it, and records evidence-backed insights without being told the target questions.
- **Coupled scoring pipeline:** Because separate same-model calls extract per-round insights and a final report summarizes the trace, reported scores jointly reflect exploration, insight extraction, and judge checking.
- **Compared to prior benchmarks:** Relative to InsightBench, which also targets proactive insight discovery, DDR more explicitly pairs entity-started free exploration with hidden-fact coverage and per-round analysis. It shifts evaluation from answering supplied questions to choosing worthwhile investigations, though a finite checklist cannot exhaust all valid discoveries.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Benchmark scale:** Covers 291 entities and 2,058 checklist items across MIMIC, GLOBEM, and 10-K.
- **Protocol and controls:** ReAct runs use SQL/Python interfaces with full trajectory history. Models normally self-terminate, whereas looping runs are forcibly stopped at 100 rounds and omitted from plots.
- **Unspecified parameters:** Sampling settings and context caps are not explicitly stated.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V2; selected 10-K results use item-averaged checklist support over 849 items from 100 companies. Message-wise and final-report outputs are scored separately; the reactive control is given explicit questions.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Claude 4.5 Sonnet · ReAct | 10-K; 100 entities / 849 items | Message-wise / final-report support (%) | 77.27% / 61.25% | Entity-only start; GPT-5-mini checker | Table 2, p. 6 |
| DeepSeek-V3.2 · ReAct | 10-K; 100 entities / 849 items | Message-wise / final-report support (%) | 60.66% / 38.16% | Entity-only start; GPT-5-mini checker | Table 2, p. 6 |
| Qwen3-Next-80B-A3B · proactive | 10-K; 100 entities / 849 items | Message-wise / final-report support (%) | 45.58% / 31.10% | No explicit checklist questions | Table 5, p. 11 |
| Qwen3-Next-80B-A3B · reactive | 10-K; 100 entities / 849 items | Explicit-query support (%) | 70.55% | Each checklist item becomes a user query | Table 5, p. 11 |

Fact source: [Table 2, p. 6; Table 5, p. 11](https://arxiv.org/pdf/2602.02039v2)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** Checklist coverage does not measure all unsupported claims or exhaust valid discoveries. Explicit-query controls alter the task itself, and cross-generation comparisons remain confounded.
- **Audit scope and discrepancies:** The hallucination audit measures factually correct but unfaithful claims rather than all factual errors; its table contains rates above 5%, contradicting the prose summary, and contamination cannot be ruled out.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, compare free exploration, full checklists, and partial checklists on identical entities, data, and budgets. Vary insight extraction and judging independently, have domain experts audit novel off-checklist findings and unsupported claims, and retain forcibly stopped runs instead of analyzing only voluntarily terminated trajectories.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
