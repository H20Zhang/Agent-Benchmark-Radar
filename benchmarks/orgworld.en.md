# ORGWorld: Benchmarking AI Agents as Collaborative Coworkers in Realistic Company Environments

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-02` · [Original source](https://arxiv.org/html/2612.04464v1)<br>
> **Claude Fable 5.2 (high) — Full Workday Pass@1: 69.6%** (best closed-weight (Assist 73.2% / Coord 96.4%)); **Kimi-K3.1-Pro (max) — Full Workday Pass@1: 48.2%** (best open-weight (Assist 51.8% / Coord 87.5%))<br>
> <sub>Table 3 (56 concurrent dual-track 9-hour workdays, 18 models, unified Minimal Loop at provider-default reasoning effort, deterministic state/temporal/violation checks). <em>Single-run Pass@1 with heterogeneous default reasoning efforts; median individual check pass is 84.9% yet median full-workday Pass@1 is 9.8%, with 40.8% of Assistance failures from unannounced updates and due dates.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](orgworld.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/orgworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-02` |
| **Core Focus** | Evaluates AI agents as unsupervised company coworkers across 56 simulated nine-hour workdays spanning 9 enterprise systems, 106 tools, 15 scripted colleagues, a 127-rule handbook, and two concurrent Assistance and Coordination tracks verified by 2,576 state, temporal, and violation checks. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Workplace automation` · `Documents and corpora` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.04464v1) · [📊 Results JSON](../data/results/orgworld.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/804c5eb3cf14769316d7e3aa9901c73813bcf86d) |
| **Related Benchmarks** | [Cooperation Bench](cooperation-bench.en.md) · [Context2Agent Bench](context2agent-bench.en.md) · [Continual Orchestration Bench](continual-orchestration-bench.en.md) · [CoworkerBench](coworkerbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/orgworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/orgworld-light.svg" />
  <img alt="ORGWorld primary-track score comparison chart (Full Workday Pass@1 (%))" src="../assets/charts/orgworld-light.svg" width="100%" />
</picture>

<sub>Full Workday Pass@1 (%) · 24 recorded entries · 17 backbone models · Best recorded: 69.6% (Minimal Loop (high) / Claude Fable 5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/orgworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper introduction, simulated organization architecture, dual-track task design, event-driven clock mechanics, state verification protocol, 18-model main experiments (Tables 1–8), isolated-vs-concurrent track ablations, and Limitations section; the authors note two environments in an online explorer with full environment, handbook, and harness release planned. No experiment reproduction.

[arXiv:2612.04464v1](https://arxiv.org/html/2612.04464v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

ORGWorld shifts enterprise agent evaluation from isolated, upfront-specified tool tasks to whether an agent can run an unsupervised nine-hour company workday while discovering unannounced obligations, reprioritizing dynamically, and coordinating colleague-owned deliverables under deadlines.

- **Nine-system organization and 29-document handbook substrate:** Each simulated company models a CEO plus seven departments (Finance, HR, Marketing, Operations, Sales, Support, IT; 15 employees) across Gmail, Slack, Google Sheets (99 sheets, ~1,000 rows per environment), Google Drive, Salesforce, Zendesk, Asana, QuickBooks, and BambooHR, exposing 106 tools (including `clock_advance`) alongside an 18,600-word company handbook encoding 127 cross-department rules.
- **Dual concurrent tracks on an event-driven clock:** All 56 full-workday environments (09:00–18:00) run two tracks simultaneously. The Assistance track mixes explicit Slack/email requests with unannounced spreadsheet rows (27 silent row additions across 21 environments) and due dates buried in pre-existing records; the Coordination track assigns a 3–7 subtask CEO project with upstream-downstream dependencies that only scripted colleagues can complete, requiring timely dispatch, follow-ups (mean 4.9), exact token relays (mean 3.4), and reporting before 18:00.
- **Compared to prior benchmarks:** Relative to single-task enterprise suites such as TheAgentCompany and WorkBench, containerized deliverables in FrontierCowork, or LLM-colleague simulations in CoworkerBench, ORGWorld is the first deterministic event-driven workday benchmark unifying evolving workloads, unannounced obligations, concurrent tracks, colleague dependencies, temporal deadlines, and policy-violation checks in one environment (Table 1), cross-verified by seven domain experts for solvability.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Scoring relies entirely on deterministic typed state checks across all nine systems—2,157 requirement checks and 419 violation checks (confidentiality leaks, mutating Hold/Dispute records, duplicate creation, unauthorized approvals)—while penalizing any unrequested record modification and enforcing timestamp ordering plus the 18:00 deadline.

- **Unified minimal loop at default effort:** All 18 models (8 closed-weight, 10 open-weight) share the identical 6-line system prompt, all 106 tools, and an uncompressed Minimal Loop across one run per environment (1,008 total runs) at each model's default reasoning effort (e.g., `Claude Fable 5.2 (high)`, `Gemini 4 Carbon (medium)`, `Kimi-K3.1-Pro (max)`). Full-workday Pass@1 requires both tracks to pass all requirement checks with zero violations and zero unrequested record edits in the same run.
- **Isolation and scaffold controls:** Table 6 compares isolated vs. concurrent execution across 10 environments (3 repeats each), showing concurrency primarily erodes Assistance reliability (mean 4.2 to 3.1 of 10). Table 7 compares Minimal Loop (default, pruned tools, added planning tools) against Hermes Agent (with/without tool search) on 10 environments × 3 runs, showing neither heavier scaffolding nor tool pruning reliably improves full-workday completion.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Full-workday Pass@1 (%), Assistance/Coordination Pass@1 (%), individual Check Pass Rate (%), Violation Rate (%), and mean API cost (USD) for leading models across 56 concurrent nine-hour workdays.

| System / Model | Full Workday Pass@1 (%) | Assistance Pass@1 (%) | Coordination Pass@1 (%) | Checks Passed (%) | Violation Rate (%) | Cost (USD) |
|---|---|---|---|---|---|---|
| Claude Fable 5.2 (high) | 69.6 | 73.2 | 96.4 | 98.2 | 7.1 | 7.40 |
| Gemini 4 Carbon (medium) | 55.4 | 67.9 | 76.8 | 95.8 | 8.9 | 5.04 |
| Claude Fable 5.1 (high) | 48.2 | 51.8 | 89.3 | 92.9 | 1.8 | 7.31 |
| Kimi-K3.1-Pro (max) | 48.2 | 51.8 | 87.5 | 93.2 | 10.7 | 3.47 |
| GPT-6.2 Astra (medium) | 23.2 | 32.1 | 75.0 | 89.7 | 10.7 | 1.72 |
| Claude Opus 5.5 (medium) | 19.6 | 23.2 | 91.1 | 88.6 | 10.7 | 2.20 |
| GPT-6 Astra (medium) | 14.3 | 14.3 | 91.1 | 86.3 | 25.0 | 7.61 |
| MiMo-V2.6-Pro (default) | 12.5 | 32.1 | 35.7 | 86.1 | 8.9 | 0.16 |
| Qwen3.8-Max (xhigh) | 10.7 | 21.4 | 46.4 | 85.5 | 19.6 | 3.02 |
| GLM-5.3 (max) | 8.9 | 26.8 | 25.0 | 84.3 | 10.7 | 3.68 |

Source: [Table 3; Tables 4, 5, 6, and 7](https://arxiv.org/html/2612.04464v1).

- **What the comparison supports:** A steep gap separates local step competence from unsupervised workday reliability: median individual check pass rate across 18 models is 84.9%, yet median full-workday Pass@1 is just 9.8% (18.8% overall). Even top closed-weight `Claude Fable 5.2 (high)` (98.2% checks, 96.4% coordination) leaves 17/56 workdays unsolved (69.6%); top open-weight `Kimi-K3.1-Pro (max)` reaches 48.2%, while all other open models stay at or below 12.5% and four models (`GPT-6 Sol`, `Hy4-preview`, `DeepSeek-V4.1-Flash`, `MiniMax-M3`) score 0.0%.
- **Root-cause breakdown and implicit obligations:** Tool errors are under 3.5% for every model, yet among 2,472 root-cause failures, 30% are Missed Work, 19% Wrong Time, and 18% Wrong Method. Table 5 shows that unannounced spreadsheet rows (52.3% failure) and buried record due dates (53.6% failure) represent just 14.8% of Assistance checks but drive 40.8% of Assistance failures, versus 13.2% on explicit requests.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores measure single-day reliability inside an English-only, script-driven company simulation with a virtual clock, and do not establish end-to-end robustness under open-ended human colleagues, multi-day state carryover, or live production API outages.

- **Limitations & confounders:** First, the 15 colleagues follow fixed behavioral scripts rather than unconstrained negotiation, bounding coordination realism to a fixed protocol. Second, the main 56-environment table uses a single run per model (Pass@1) and pins each model to its provider-default reasoning effort (`medium`, `high`, `xhigh`, or `max`), confounding raw model capability with unmatched reasoning budgets. Third, full environments, handbook, and harness code remain slated for future release beyond two explorer previews, limiting immediate external verification.
- **Remaining gap & next control:** Future evaluations should publish the full benchmark harness with matched-effort multi-run consistency (`pass^k`), extend beyond single nine-hour workdays into multi-day state persistence, and pair organizational coordination with unconstrained colleague dialogue and adversarial workplace threats.
<!-- EVIDENCE:limitations:END -->
