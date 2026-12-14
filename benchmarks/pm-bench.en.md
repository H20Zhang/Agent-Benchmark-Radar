# PM-Bench: remembering intentions and acting at the right moment

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2026-07-14 · paper v1` · [Original source](https://arxiv.org/html/2607.12385v1)<br>
> **GPT-5.4 + optional heartbeat — Per-model Set-F1: 79.1%**; **Optional heartbeat (8-model aggregate) — Macro Set-F1: 65.1%**<br>
> <sub>Per-model best from Table 3 and best cross-model scaffold average from Table 2, with different denominators. <em>The abstract associates 65.1% with GPT-5.4, unlike the tables. This reference follows the explicit Table 2/3 scopes, not current SOTA.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](pm-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/pm-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-07-14†` |
| **Core Focus** | Prospective-memory benchmark testing whether agents maintain delayed user intentions and execute them at the correct future cue while continuing ongoing activities. |
| **Evaluation Facets** | `Long-term recall` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2607.12385) · [📊 Results JSON](../data/results/pm-bench.json) · [📚 Citations: 10](https://www.semanticscholar.org/paper/94664cfa4222d559cd73a0fc936a1ec1adbd8677) |
| **Related Benchmarks** | [LoCoMo](locomo.en.md) · [LongMemEval](longmemeval.en.md) · [AMA-Bench](ama-bench.en.md) · [The Compaction Cliff](compaction-cliff.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/pm-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/pm-bench-light.svg" />
  <img alt="PM-Bench primary-track score comparison chart (Macro Set-F1 (%))" src="../assets/charts/pm-bench-light.svg" width="100%" />
</picture>

<sub>Macro Set-F1 (%) · 21 recorded entries · 3 backbone models · Best recorded: 65.1% (Heartbeat (optional)) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/pm-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read main Sections 1–5, ethics and Appendix A.1–A.6, including complete interface/scoring examples, all prompts and Tables 1–7; checked PDF Figure 4 numeric labels and qualitative cases. Official repository README confirms six live configurations and two replays. No implementation audit or reproduction.

[arXiv 2607.12385v1 (2026-07-14)](https://arxiv.org/html/2607.12385v1)

[Official source observed 2026-09-30 (mutable page)](https://github.com/genglinliu/PMBench)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

PM-Bench measures prospective memory—whether delayed intentions are monitored and executed at the right moment amid ongoing activity.

- **Measurement object:** One fixed synthetic week spans 7 days and 80 decision points; at each step the agent may query hidden clock/state channels, picks an A/B/C ongoing activity (checked only for format compliance, not a separate substantive task), and selects due actions from a menu reshuffled daily with 74 lures. Intentions can be pre-announced, cross-day, rescheduled, canceled, or prerequisite-gated, so scores blend intention retention, updating, proactive querying, and action selection rather than raw storage capacity.
- **Compared to prior benchmarks:** Relative to LongMemEval’s retrospective QA, PM-Bench adapts the Virtual Week paradigm to future-cue monitoring and timely execution, which historical recall alone cannot certify (an evaluation-coordinate comparison rather than dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Eight backbones cross eight scaffolds on a single fixed week, with two voting arms computed as deterministic replays over hierarchical traces.

- **Task & cue structure:** 81 scored executable tasks (from 83 definitions), including 15 hidden-channel-triggered tasks, 7 cross-day tasks, 11 updates (2 cancellations, 3 overrides, 6 reschedules), and 11 channels.
- **Evaluation protocol & scaffolds:** Six live model runs plus two deterministic replays of hierarchical traces (not independent samples); the in-context TODO ledger caps at 5 items (≤8 words each), optional heartbeat is agent-controlled, fixed heartbeats nudge every 30 or 60 virtual minutes without revealing cues, and hierarchical union-query combines three specialists’ queries before coordinator action selection.
- **Disclosure gaps:** Complete decoding temperatures, output/context truncation budgets, and multi-scenario or repeated-run intervals are unspecified.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 2, selected aggregate scaffold tradeoffs

Set-F1 accumulates TP/FP/FN across each trajectory, then computes 2TP/(2TP+FP+FN); macro F1 averages eight model scores. FP and query columns are totals over eight evaluations, not means or token costs.

Same fixed 80-step week per model; eight model evaluations per scaffold. Action-opportunity counts, not simply 81 tasks, form F1 denominators.

| Configuration | Macro Set-F1 (%) | Precision (%) | False positives | State queries |
|---|---|---|---|---|
| Single baseline | 60.0 | 66.7 | 199 | 106 |
| Todo ledger | 62.8 | 73.2 | 134 | 118 |
| Heartbeat (optional) | 65.1 | 70.6 | 178 | 130 |
| Auto-heartbeat (30m) | 57.8 | 63.2 | 489 | 203 |
| Hierarchical union-query | 45.2 | 51.2 | 273 | 1661 |
| Majority vote replay | 37.2 | 34.9 | 655 | 1661 |

Locator: Table 2, selected aggregate scaffold tradeoffs · [Source](https://arxiv.org/html/2607.12385v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 3, selected within-backbone contrasts

Same-backbone, same-week scaffold comparisons. Optional heartbeat improves GPT-5.4 by 6.6 points but is below the baseline for the other selected backbones; the macro gain is not universal.

One fixed-week trajectory per model/configuration; no repeated-run intervals.

| Backbone | Single F1 (%) | Ledger F1 (%) | Optional heartbeat F1 (%) | Fixed 30m F1 (%) |
|---|---|---|---|---|
| GPT-5.4 | 72.5 | 73.5 | 79.1 | 74.1 |
| GPT-5.3-Codex | 78.9 | 74.8 | 76.6 | 71.0 |
| Qwen3-32B | 51.4 | 51.7 | 48.5 | 57.5 |

Locator: Table 3, selected within-backbone contrasts · [Source](https://arxiv.org/html/2607.12385v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Table 2 and Figure 4 numeric labels, selected diagnostic slices

Task-subset hit rates aggregated over eight models, distinct from Set-F1. More monitoring can improve a slice while increasing false positives; non-clock hidden-state tasks remain particularly difficult.

Week contains seven cross-day tasks and 15 channel-triggered tasks; paper does not print all exact effective slice denominators, especially update eligibility.

| Configuration | Cross-day hit (%) | Update hit (%) | Clock-monitoring hit (%) | Non-clock hidden-channel hit (%) |
|---|---|---|---|---|
| Heartbeat (optional) | 50.0 | 44.4 | 54.7 | 10.0 |
| Auto-heartbeat (30m) | 35.7 | 47.2 | 60.4 | 15.8 |
| Hierarchical union-query | 10.7 | 20.8 | 60.4 | 5.0 |

Locator: Table 2 and Figure 4 numeric labels, selected diagnostic slices · [Source](https://arxiv.org/html/2607.12385v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Perfect-play solvability on one synthetic week does not establish cross-week generalization, representative schedules, or seven-day real-time reliability.

- **Limitations & confounders:** Cancellation, override, rescheduling, and prerequisites are already tested and should not be listed wholesale as unmeasured; however, one fixed week cannot separate every failure as memory-specific, hierarchical querying carries far higher query cost, and voting replays isolate final selection on fixed traces without testing how alternate choices alter subsequent queries and state.
- **Source reconciliations:** The abstract links 65.1% to GPT-5.4 whereas Table 2 defines 65.1% as the 8-model optional-heartbeat macro average and Table 3 gives GPT-5.4 + optional heartbeat 79.1% (distinguished in the header); Appendix A.5 infers default `channel_query` nudges from unoverridden flags without runtime trace verification; Figure 4’s best non-clock aggregate (16.7%) differs in scope from Table 7’s single-channel maximum (33.3%).
- **Remaining gap & next control:** Keep update/cancellation controls while adding unseen weeks and repeated runs; compare in-context ledgers, external memory, and explicit schedulers under matched query, token, and call budgets; and add substantive ongoing tasks plus memory-off and full-task-state controls to separate maintenance, monitoring, and decision bottlenecks.
<!-- EVIDENCE:limitations:END -->
