# AgentFuel: evaluating single-turn temporal-state and incident queries

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-03-12` · [Original source](https://arxiv.org/abs/2603.12483)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](agentfuel.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/agentfuel.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-03-12†` |
| **Core Focus** | Introduces customizable end-to-end functional evaluations for conversational time-series agents, emphasizing domain-specific, stateful, and incident-specific queries. |
| **Evaluation Facets** | `End-to-end analytics` · `Conversation and long histories` · `Code and research workspaces` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2603.12483) · [📦 Data](https://huggingface.co/datasets/RockfishData/TimeSeriesAgentEvals) · [📊 Results JSON](../data/results/agentfuel.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/310cc57e018fec7b41ac9ffa95ef04fe7bea432b) |
| **Related Benchmarks** | [DSAEval](dsaeval.en.md) · [Spider 2.0](spider-2.en.md) · [DAComp](dacomp.en.md) · [DataSpace](dataspace.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agentfuel-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agentfuel-light.svg" />
  <img alt="AgentFuel primary-track score comparison chart (Accuracy (%))" src="../assets/charts/agentfuel-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 3 recorded entries · Best recorded: 73% (Stateless) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/agentfuel.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated primary-paper version, method, setup, key results and limitations; no independent experiment reproduction.

- **Scope reviewed:** Main Sections 1–7 and Appendices A–D (32 pages), including query construction, main experiments, per-query outcomes, and failure code.
- **Pooling boundary:** The table reorganizes selected sourced facts; the title-level historical reference may use a different version, split, or model and must not be pooled across settings.

[arXiv:2603.12483v1](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object, method and comparison

AgentFuel starts from a domain schema or sample data to generate synthetic time series with specified events and incident windows, constructs paired reference questions and answers, and evaluates data agents end to end.

- **Measurement object:** "Stateful" here refers to event ordering or state-machine semantics within a single analysis (such as counting views while a cart is full), not memory retained from earlier user turns.
- **Interaction scope:** Section 3.1 explicitly excludes multi-turn dialogue and historical context, and Section 5.1 runs one-shot request/response evaluation.
- **Compared to prior benchmarks:** Relative to ordinary table QA benchmarks, AgentFuel adds customizable temporal ordering, state-machine logic, and incident-window conditions.

[Primary source](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol, settings and denominators

- **Domains and systems:** E-commerce, IoT, and telecom each contribute 24 questions. Six configurations are evaluated: Databricks Genie defaults, Snowflake Cortex Analyst defaults, Nao / GPT-4.1, and PandasAI paired with o4-mini-2025-04-16, Claude Sonnet 4.6, or Claude Opus 4.6.
- **Protocol and grading:** Each question and configuration is run independently three times, with manual verification against reference answers where both wrong outputs and runtime errors count as failures. Models, tools, and budgets are unmatched; a separate GEPA pilot switches to GPT-4o-mini judging and restricted output formatting and cannot be pooled with the main experiment.
- **Design counts vs. effective denominators:** The task design comprises 36 stateless, 24 non-incident stateful, and 12 incident questions—implying 648 / 432 / 216 responses across six configurations and three runs—but the paper does not disclose the exact weighting formula behind the 73 / 34 / 10 aggregates, so derived counts are not asserted as effective statistical denominators.

[Setup source](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Differences across query categories

Pooled query-category results across three domains and six configurations; three runs per question/configuration, with different category denominators rather than one model's scores.

| Query category | Accuracy (%) |
|---|---|
| Stateless | 73 |
| Stateful (no incident) | 34 |
| Incident-specific | 10 |

- **Takeaway:** The 73 → 34 → 10 drop points to temporal semantics and incident-window interpretation rather than a memory-module effect; categories are not difficulty-matched randomized interventions.

Fact source: §5.1–5.2,pp7–8;Figures6–8,p9 · [Source](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations, remaining gaps and next experiment

- **Limitations and confounders:** The synthetic generator is not fully public, so released datasets alone do not reproduce generation, and commercial systems have unmatched internal models and tools. Artifact file size reflects release-file metadata rather than an inference from the paper.
- **Remaining gap:** Only single-turn analysis is evaluated; cross-question memory, clarification dialogue, and long-lived project maintenance remain unmeasured.
- **Next control:** Next, hold models and tools fixed while separately supplying the ground-truth incident window or state machine to separate discovery failures from calculation failures.

[Primary evidence](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

Use the method, comparisons and limitations together to decide whether this benchmark fits a claim. These tables are not a cross-protocol leaderboard; structural checks do not certify factual correctness or reproduction.

Related measurements and controls: [DA-Code](da-code.en.md) · [DataSciBench](datascibench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md)

<!-- RESEARCH-DECISION:END -->
