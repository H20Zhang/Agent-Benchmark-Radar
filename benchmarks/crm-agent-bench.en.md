# CRM-Agent-Bench: Benchmarking Tool-Using Agents in Stateful Enterprise Environments

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-10-23` · [Original source](https://arxiv.org/html/2610.32004v1)<br>
> **Gemini 3.8 Flash — Strict Accuracy (555 tasks): 83.60%** (best full-suite ($16.12; 3-round pass^3=78.20%)); **Claude Sonnet 4.6 — Policy-Constrained Strict Success (165 tasks): 75.8%** (best on 165 policy-constrained tasks)<br>
> <sub>Tables 6 & 8, 555 audited multi-turn stateful CRM tasks (9 domains, 36 capability tags), graph-routed reference scaffold, gpt-5-mini simulator, conjunctive executable-contract strict accuracy (%). <em>Top 8 models compress tightly at 80.72%–83.60% inside a fixed graph-routed reference scaffold at low effort, while policy-constrained tasks and cost (89.3x spread) diverge sharply.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](crm-agent-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/crm-agent-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-10-23` |
| **Core Focus** | Salesforce's self-contained benchmark of 555 stateful multi-turn CRM tasks across 9 business domains and 36 capability tags, grading agents via per-task conjunctive executable contracts over actions, arguments, ordering, responses, target states, and negative policy assertions. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Tool safety and injection defense` · `Conversation and long histories` · `Databases and tables` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2610.32004v1) · [💻 Code](https://github.com/salesforce-misc/crm-agent-bench) · [📊 Results JSON](../data/results/crm-agent-bench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/f56c3a3ddf04fa95d3255b1492d84279f2b2b7e9) |
| **Related Benchmarks** | [CareCall-Bench](carecall-bench.en.md) · [CoworkerBench](coworkerbench.en.md) · [τ-bench](tau-bench.en.md) · [τ-Knowledge](tau-knowledge.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crm-agent-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crm-agent-bench-light.svg" />
  <img alt="CRM-Agent-Bench primary-track score comparison chart (Strict Accuracy (%))" src="../assets/charts/crm-agent-bench-light.svg" width="100%" />
</picture>

<sub>Strict Accuracy (%) · 48 recorded entries · 16 backbone models · Best recorded: 83.6% (Graph-Routed Ref Agent / Gemini 3.8 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/crm-agent-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, six-family executable-contract definitions, experimental protocol, and Tables 1–10 (including the full 16-system leaderboard, policy-constrained split, and 3-round consistency table); verified the official Salesforce GitHub repository responds online. No experiment reproduction.

[arXiv:2610.32004v1](https://arxiv.org/html/2610.32004v1) · [Official code](https://github.com/salesforce-misc/crm-agent-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

CRM-Agent-Bench (Salesforce) addresses the gap between saying and doing in enterprise CRM evaluation, moving past answer-focused predecessors (CRMArena, CRMArena-Pro) to score delegated transactions via per-task conjunctive executable contracts.

- **555 self-contained stateful CRM tasks across 9 domains:** Running without any live vendor CRM backend, the benchmark blends five practitioner CRM apps with 22 workflow recipe families from Salesforce Developers into 555 gold-path-validated multi-turn tasks (199 easy, 208 medium, 148 hard) spanning Customer Support (125), Retail (95), Travel (93), ITSM (66), Payments, Field Service, Onboarding, Sales, and Marketing across 36 capability tags.
- **Six-family conjunctive contracts & exposure audits:** Each task declares only its applicable checks (Table 2): expected actions (529 tasks), arguments (493), explicit ordering (164), semantic response criteria (402), target states (180), and three negative policy families—forbidden actions (107), forbidden cross-party arguments (31), and protected unchanged states (45; 165 policy-constrained tasks total). Strict success requires every declared check to pass simultaneously, paired with graph-level reachability audits confirming forbidden tools were genuinely callable.
- **Compared to prior benchmarks:** Relative to BFCL, τ-bench, ToolSandbox, AppWorld, and CRMArena-Pro (Table 1), CRM-Agent-Bench uniquely enforces a hard process-and-outcome gate over both required effects and prohibited trace/state mutations while reporting cost and latency separably.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The formal first-round leaderboard (Tables 3 & 6) evaluates 16 proprietary and open-weight systems inside a shared graph-routed reference agent across all 555 audited tasks with 100% scored coverage (zero infrastructure exclusions).

- **Frozen simulator & grading parameters (Table 3):** The on-policy user simulator is pinned to `gpt-5-mini` (`T=0`, low reasoning, 30-turn / 1,200 s cap, observing only user-visible replies). Programmatic checks enforce all action, argument, ordering, target-state, and negative assertions; only semantic response criteria invoke a frozen `gpt-5-mini` judge (`semantic-communication-v6`), which cannot override programmatic failures. Tested agents run at `T=0` (where supported) and low reasoning effort.
- **Three-round stability & cache-neutral cost:** Table 9 repeats all 16 systems for three full rounds (3 × 555 tasks) to report mean ± SD and `pass^3`, while Table 6 computes cache-neutral tested-agent token costs at uniform 2026-09-25 list prices (excluding simulator/judge usage; 3 self-hosted open-weight runs listed as `n/a`).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 6, 8 & 9: Full-suite strict accuracy (%) on 555 audited tasks, 165-task policy-constrained strict success (%), 3-round pass^3 (%), and cache-neutral tested-agent cost (USD) across all 16 evaluated systems.

| System / Model | Strict Acc (%) | Policy 165 (%) | 3-Round pass^3 (%) | Cost ($) |
|---|---|---|---|---|
| Gemini 3.8 Flash | 83.60% | 72.7% | 78.20% | $16.12 |
| Claude Opus 5 | 82.70% | 73.3% | 73.47% | $191.00 |
| Claude Sonnet 4.6 | 81.98% | 75.8% | 75.14% | $71.40 |
| GPT-5.6 Terra | 81.62% | 69.7% | 72.43% | $51.59 |
| Claude Sonnet 5 | 81.26% | 69.1% | 70.45% | $72.41 |
| GPT-5.5 | 81.26% | 67.9% | 74.77% | $92.62 |
| GPT-5.6 Sol | 81.26% | 67.3% | 73.65% | $106.95 |
| GPT-5.6 Luna | 80.72% | 69.7% | 70.63% | $4.77 |
| Inkling Small NVFP4 | 79.64% | 72.1% | 68.47% | n/a |
| Gemini 3.1 Pro Preview | 79.10% | 69.1% | 73.83% | $61.50 |
| GPT-5.4 Nano | 79.10% | 65.5% | 67.57% | $5.86 |
| Muse Glimmer 30B | 78.74% | 69.7% | 67.93% | n/a |
| Claude Haiku 4.5 | 76.04% | 63.6% | 68.65% | $40.62 |
| Nemotron Super 3 120B | 65.59% | 59.4% | 50.99% | $8.60 |
| Nemotron 3.5 Lightning 30B | 64.32% | 53.9% | 54.95% | n/a |
| GPT-4.1 Nano | 64.32% | 50.3% | 52.43% | $2.14 |

Source: [Table 6; Tables 8 and 9](https://arxiv.org/html/2610.32004v1).

- **What the comparison supports:** Full-suite strict accuracy spans 64.32% to **83.60%** (`Gemini 3.8 Flash`, 464/555; 3-round mean 85.53%, `pass^3` 78.20%), with ranks 1–8 tightly bunched within 2.88 points (80.72%–83.60%, crossing the 80% saturation mark). Yet disaggregating facets transforms the ranking: tested-agent cost spans **89.3x** (`Gemini 3.8 Flash` leads at $16.12 and 24.0k mean tokens vs. #2 `Claude Opus 5` at $191.00), and on the largest, hardest Customer Support domain (125 tasks, mean 56.35%), overall #12 open-weight `Muse Glimmer 30B` wins outright at 68.00%.
- **Process gate & policy gap:** Response-only grading overestimates strict success by 10.5–11.0 pp, with action mismatches forming the top failure class for every model. On the 165 policy-constrained tasks (Table 8), systems pass negative checks on 91.2% of trials yet fulfill the full conjunctive contract on only **66.8%** (vs. 82.1% on the 390 positive-only tasks; best is `Claude Sonnet 4.6` at 75.8%), showing rule avoidance and compliant task completion diverge sharply.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores evaluate single-actor CRM contract compliance inside a fixed graph-routed reference scaffold at low reasoning effort, and do not capture unrouted tool-discovery noise or concurrent production database hazards.

- **Limitations & confounders:** First, eight frontier systems cluster tightly between 80.72% and 83.60%, indicating top-end saturation on the 555-task aggregate. Second, all reported leaderboard entries share one graph-routed reference scaffold that scopes instructions and tools per node rather than testing flat tool inventories. Third, `gpt-5-mini` is pinned as both user simulator and semantic response judge, and tested models run at low reasoning effort. Fourth, all CRM worlds are synthetic single-actor sandboxes without concurrent writers or network timeouts.
- **Remaining gap & next control:** Future iterations should expand hard Customer Support and negative-policy suites, evaluate unrouted agent harnesses and cross-family user simulators, and add multi-actor concurrency checks.
<!-- EVIDENCE:limitations:END -->
