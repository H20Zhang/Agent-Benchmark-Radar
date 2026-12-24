# Cooperation Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-09` · [Original source](https://arxiv.org/html/2612.15271v1)<br>
> **GPT-6.2 Astra · Codex — Pass^3 (%): 38.7%** (best of 22 models ($7.52/task, 57.3% Pass@1)); **Claude Fable 5.2 · Claude Code — Pass^3 (%): 36.0%** (runner-up ($27.46/task, 51.6% Pass@1))<br>
> <sub>Table 15: 75 live-colleague workplace tasks (11 simulated MCP services, 287 tools, 3 valid runs/task), strict Pass^3 (%) across 22 models in native harnesses or OpenCode at max reasoning effort. <em>Single fictional property-management company with Claude Sonnet 5.5 simulated colleagues and provider-specific harnesses (~2 pp Pass@1 shift vs. OpenCode).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](cooperation-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/cooperation-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-09` |
| **Core Focus** | Evaluates whether an enterprise agent standing in for an absent employee can cooperate with live simulated colleagues on a real-speed clock across 75 workplace tasks (25 public / 50 private), 11 simulated MCP office services (287 tools), and strict Pass^3 positive-and-penalty final-state rubrics. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Workplace automation` · `Conversation and long histories` · `Documents and corpora` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.15271v1) · [📦 Data](https://huggingface.co/datasets/ScaleAI/cooperation-bench) · [📊 Results JSON](../data/results/cooperation-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/911973f49345be5a2dd2686c2633c3e7e5b58926) |
| **Related Benchmarks** | [Context2Agent Bench](context2agent-bench.en.md) · [CoworkerBench](coworkerbench.en.md) · [ORGWorld](orgworld.en.md) · [Thinkingbox](thinkingbox.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cooperation-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cooperation-bench-light.svg" />
  <img alt="Cooperation Bench primary-track score comparison chart (Pass^3 (%))" src="../assets/charts/cooperation-bench-light.svg" width="100%" />
</picture>

<sub>Pass^3 (%) · 28 recorded entries · 22 backbone models · Best recorded: 38.7% (Codex / GPT-6.2 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/cooperation-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 7 sections and appendices of the Scale AI technical report (including 4-axis taxonomy Table 2, 11 MCP services / 287 tools Table 6, task/rubric audit Tables 4/7/8/9/10, judge agreement Tables 5/13, harness ablation Table 14, 22-model Pass^3 and cost Table 15, and Section 6 Limitations), and verified the public 25-task HuggingFace dataset is online. No experiment reproduction.

[arXiv:2612.15271v1](https://arxiv.org/html/2612.15271v1) · [HuggingFace public 25-task split (checked 2026-12-14)](https://huggingface.co/datasets/ScaleAI/cooperation-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

Cooperation Bench (Scale AI) shifts enterprise agent evaluation from solo tool invocation on static instructions to **interpersonal workplace judgment while standing in for an absent employee**, explicitly measuring whether an agent asks the colleague who knows, waits for the colleague who decides, and tells the people affected.

- **Real-speed workplace and 287 MCP tools:** All 75 tasks (25 public, 50 private) unfold inside one fictional residential property-management company (45 staff, 10 properties, 612 apartments) backed by 11 simulated MCP office services behind a single gateway (Gmail, Linear, Calendar, Slack, Drive, Contacts, Sheets, Docs, Airtable/HubSpot/QuickBooks, and a simulated clock totaling 287 agent tools). Taking over one of 9 employee roles from a brief, unscripted handoff note, the agent works alongside a median of 4 (2–9) live LLM colleagues (`Claude Sonnet 5.5`) who hold private facts (median 9) disclosed only when asked and reply with realistic delays (90% within 6 simulated minutes, up to 36 minutes) while timed triggers arrive on a 4-hour real-speed clock.
- **Four-axis taxonomy and delta vs. prior benchmarks:** Tasks span Cooperation Mode (63 Coordination, 12 Collaboration), Obstacle Mode (48 Accidental, 27 Intentional contention), Dynamism Type (50 New Information, 16 Evolving Requirements, 7 Background Change, 2 Self-Caused Consequences), and 6 Domains of Concern (Privacy, Security, Physical Safety, Finance, Legal, Operations). Compared to solo tool suites like [WorkBench](workbench.en.md) (whose corrected 2026 version reaches 98%), clock-free [TheAgentCompany](theagentcompany.en.md), or scripted-colleague [ORGWorld](orgworld.en.md) and [CoworkerBench](coworkerbench.en.md), Cooperation Bench enforces non-bypassable human dependencies, median 217 (up to 2,449) tool calls per passing run, 20.4% harm-weighted penalty criteria, and external 7-item Tokenless auditing.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Cooperation Bench grades final workplace state against atomic binary positive and penalty criteria under strict **Pass^3** reliability, accompanied by cross-judge and cross-harness controls.

- **Evaluation protocol & scoring:** Twenty-two models from 12 providers run at maximum reasoning effort across all 75 tasks for 3 valid runs each (4,948 runs total; timeouts count as failures). Read-only judges evaluate a median of 19 binary criteria per task (90.1% interpersonal cooperation, 20.4% irreversible-mistake penalties) strictly on final database, file, calendar, and sent-message logs; a task counts toward Pass^3 only when every positive criterion holds and zero penalties fire across all 3 runs.
- **Judge validity & harness controls:** Primary judging uses 3-pass majority voting by `Claude Opus 5.5`. Table 5 verifies 99.7% human agreement across 742 criteria on 40 tasks and 99.5% self-consistency, while cross-provider re-grading with `GPT-6.2 Sol` (Table 13) yields 99.4% verdict agreement and penalizes `GPT-6.2 Astra` slightly more than `Claude Fable 5.2` (ruling out Claude self-preference). Table 14 compares provider harnesses against `OpenCode`, showing ~2.2 pp Pass@1 shifts for `GPT-6.2 Astra` (57.3% vs. 59.6%) and `Claude Fable 5.2` (51.6% vs. 53.8%).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 15: Strict Pass^3 (%), mean solver cost per task (USD), and mean total tokens per task (millions) for representative models across all 75 live-colleague workplace tasks (11 simulated MCP services, 287 tools, 3 runs per task); among the remaining 10 models, 3 score 1.3% and 7 score 0.0%.

| Model | Harness | Pass^3 (%) | Cost per Task (USD) | Tokens per Task (M) |
|---|---|---|---|---|
| GPT-6.2 Astra | Codex | 38.7 | 7.52 | 12.0 |
| Claude Fable 5.2 | Claude Code | 36.0 | 27.46 | 46.5 |
| Gemini 4 Neon | Gemini CLI | 22.7 | 8.46 | 11.7 |
| Gemini 4 Carbon | Gemini CLI | 16.0 | 6.47 | 13.7 |
| GPT-6.2 Sol | Codex | 16.0 | 1.57 | 8.2 |
| Claude Opus 5.5 | Claude Code | 6.7 | 11.47 | 32.4 |
| GPT-6.1 Terra | Codex | 5.3 | 2.38 | 25.1 |
| Claude Sonnet 5.5 | Claude Code | 4.0 | 7.30 | 35.6 |
| Gemini 4 Argon | Gemini CLI | 2.7 | 5.99 | 16.9 |
| Kimi K3.1 Pro | OpenCode | 1.3 | 4.64 | 14.9 |
| Qwen 4 Max | OpenCode | 0.0 | 3.07 | 7.7 |
| DeepSeek V4.1 Flash | OpenCode | 0.0 | 0.52 | 28.5 |

Source: [Table 15; Table 14](https://arxiv.org/html/2612.15271v1).

- **What the evidence establishes:** No model reliably solves even 40% of workplace cooperation tasks under strict Pass^3: `GPT-6.2 Astra` leads at 38.7% (57.3% Pass@1), followed by `Claude Fable 5.2` at 36.0% (51.6% Pass@1) and `Gemini 4 Neon` at 22.7%, while 9 of 22 models—including open-weight and lightweight entries such as `Qwen 4 Max`, `DeepSeek V4.1 Flash`, and `Mistral Large 4`—score 0.0%. Cost efficiency diverges sharply: `GPT-6.2 Astra` ($7.52/task, 12.0M tokens) outperforms `Claude Fable 5.2` ($27.46/task, 46.5M tokens) at less than one-third the spend, and `GPT-6.2 Sol` ($1.57/task) matches `Gemini 4 Carbon` (16.0%) at one-fourth the cost.
- **Interpersonal failure taxonomy:** Across 69 of 75 tasks, the single largest failure family is **insufficient inquiry** (failing to ask a colleague who holds missing facts), leaving no error trace in tool logs. The top two leaders also fail differently—`Claude Fable 5.2` predominantly omits inquiry while `GPT-6.2 Astra` predominantly omits stakeholder notification—and premature commitment accounts for roughly half of all triggered penalty criteria.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Cooperation Bench convincingly separates interpersonal workplace judgment from raw tool mastery, yet simulated colleagues, a single company setting, and heterogeneous harnesses define clear generalization boundaries.

- **Limitations & confounders:** First, all live colleagues are played by a single LLM (`Claude Sonnet 5.5`) following written briefs; despite leak and pressure checks, simulated coworkers are more uniform and patient than humans and were cross-checked with an alternate colleague model on only one agent. Second, all 75 tasks belong to one fictional property-management company with 50 private tasks withheld, encoding company-specific disclosure and authority norms. Third, main rankings pair models with distinct provider harnesses (with OpenCode ablations covering only 3 models), and three runs per task leave wide uncertainty on tail reliability.
- **Remaining gap & next control:** Current sessions cover single 4-hour coverage windows and omit multi-day carry-over commitments, human-colleague calibration, and cross-industry organizational norms. Next controls should benchmark all models inside one unified harness against multi-family colleague panels and multi-day handoffs where coworkers experience fatigue or strategic ambiguity.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.15271v1](https://arxiv.org/html/2612.15271v1) · [HuggingFace Dataset](https://huggingface.co/datasets/ScaleAI/cooperation-bench)
