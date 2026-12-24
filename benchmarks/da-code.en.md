# DA-Code: interactive data science, execution feedback and artifact scoring

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2024-10-09 · paper v1` · [Original source](https://arxiv.org/html/2410.07331v1)<br>
> **DA-Agent / GPT-4 — Total score: 30.5**<br>
> <sub>Best total score in v1 Table 3; distinct from 76.8% executable code and 99.4% within-budget completion. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](da-code.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/da-code.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · ↗ Transition · `2024-10†` |
| **Core Focus** | Evaluates grounded executable data-analysis code over diverse real data, spanning wrangling, exploratory analysis, and machine learning. |
| **Evaluation Facets** | `Text-to-SQL` · `Data code generation` · `End-to-end analytics` · `ML engineering` · `Databases and tables` · `Code and research workspaces` · `Answer quality` · `Execution success` · `Trajectory quality` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2024.emnlp-main.748/) · [💻 Code](https://github.com/yiyihum/dabench) · [📊 Results JSON](../data/results/da-code.json) · [📚 Citations: 85](https://www.semanticscholar.org/paper/0e28243cc36df0dfa857770e5a0a560275b225bf) |
| **Related Benchmarks** | [AutoResearch Arena](autoresearch-arena.en.md) · [RSI4S-Bench](rsi4s-bench.en.md) · [RecurSciBench](recurscibench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/da-code-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/da-code-light.svg" />
  <img alt="DA-Code primary-track score comparison chart (Mixed Total score)" src="../assets/charts/da-code-light.svg" width="100%" />
</picture>

<sub>Mixed Total score · 19 recorded entries · 9 backbone models · Best recorded: 52.9 (RADAR / DeepSeek-V4-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/da-code.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated primary-paper version, method, setup, key results and limitations; no independent experiment reproduction.

Main Sections 1–7 and limitations, plus Appendices A–E, including an eleven-step debugging/artifact trajectory.

[arXiv:2410.07331v1](https://arxiv.org/html/2410.07331v1)

The tables reorganize selected sourced facts. The title-level historical reference may use a different version, split or model; do not pool scores across those settings.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement, method and comparison

DA-Code evaluates interactive data-science workflows, execution-feedback debugging, and checkable final artifacts rather than one-shot code generation.

- **Measurement object:** DA-Agent observes files in Docker, acts through Bash, Python, and SQL, reads results or error traces, adjusts subsequent actions, and emits checkable tables, charts, or ML artifacts.
- **Metric separation:** Intermediate inspection and iterative repair sit inside the evaluation target; executable code, producing an output within the step cap, and output quality are distinct measurements.

[Primary source](https://arxiv.org/html/2410.07331v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and denominators

The 500 tasks comprise 100 wrangling, 100 ML, and 300 exploratory-analysis tasks scored under a mixed aggregation protocol with distinct metric denominators.

- **Evaluation protocol & controls:** Greedy generation permits up to 20 steps, up to 15 history steps, and 300 seconds per action; exact model snapshots and package versions are not fully specified in the inspected setup.
- **Mixed score & denominators:** Tables and charts use task-specific matching while ML metrics are normalized using Appendix C task-specific baseline/best-reference bounds and clipped to `[0, 1]` before aggregation—so 30.5 is a 0–100 mixed Total score rather than a uniform binary pass rate across 500 tasks; completion uses tasks as its denominator whereas executable-code rate uses generated code.
- **Scoring & reporting limits:** Table checks target specified columns, chart matching extracts values/parameters under allowed sorting/scaling transforms rather than full visual quality, and Appendix A excludes deep-learning tasks; Table 3 (97.7%) and Table 4 (99.5% on a 100-task subset) print completion rates that cannot directly imply integer task counts without rerun/aggregation details, so new tracks record Table 3 mixed Total only.

[Table 3 / Appendix C](https://arxiv.org/html/2410.07331v1) · [JSON](../data/results/da-code.json)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Models under the same framework

Full 500 tasks with DA-Agent; 20-step cap, 15-step history and 300 seconds/action. Completion and executable-code rates have different denominators.

| Model / framework | Mixed Total score (0–100) | Completion (%) | Executable code (%) |
|---|---|---|---|
| GPT-4 / DA-Agent | 30.5 | 99.4 | 76.8 |
| GPT-4o / DA-Agent | 29.1 | 97.4 | 77.7 |
| Qwen2.5-72B / DA-Agent | 22.6 | 93.8 | 72.2 |

GPT-4's 99.4% completion does not mean 99.4% correct tasks: producing a result and its 30.5 mixed quality score are different.

Fact source: §3.4; §5.1; Table 3, PDF p. 7 · [Source](https://arxiv.org/html/2410.07331v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Reference plans on a separate subset

Random DA-Code-100 subset with GPT-4. A reference plan supplies additional task guidance; these scores are not pooled with full-500 results.

| Framework / condition | Mixed Total score (0–100) | Completion (%) |
|---|---|---|
| OpenDevin | 26.2 | 96.0 |
| DA-Agent (paper Table 4: DA-Code) | 31.5 | 99.5 |
| DA-Agent + Reference Plan | 39.7 | 97.7 |

Reference plans accompany a 31.5→39.7 score change rather than an independent certification of general planning ability; Table 4 names its own-framework row DA-Code while the text calls the agent DA-Agent, and that mapping is retained.

Fact source: §5.2–5.3; Table 4, PDF p. 7 · [Source](https://arxiv.org/html/2410.07331v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations, remaining gaps and next experiment

Interaction, feedback-driven repair, and artifact validation are already tested; the main bounds concern unestablished long-horizon transfer, count discrepancies, and controlled ablations.

- **Limitations & confounders:** Difficulty counts 105 / 292 / 103 disagree with their printed percentages (no reconciliation is invented here; only explicit totals and experimental tables are used), while interaction, feedback repair, and artifact checks must not be mislabeled as absent.
- **Compared to prior benchmarks:** Compared with static code problems, DA-Code adds data-grounded planning and execution, yet long-lived project maintenance, enterprise governance, and multi-application transfer remain unestablished.
- **Remaining gap & next control:** Next, fix budgets and separately supply correct data summaries or reference plans, then retest on independent tasks.

[Primary evidence](https://arxiv.org/html/2410.07331v1)
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

Use the method, comparisons and limitations together to decide whether this benchmark fits a claim. These tables are not a cross-protocol leaderboard; structural checks do not certify factual correctness or reproduction.

Related measurements and controls: [DS-1000](ds-1000.en.md) · [DataSciBench](datascibench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md)

<!-- RESEARCH-DECISION:END -->
