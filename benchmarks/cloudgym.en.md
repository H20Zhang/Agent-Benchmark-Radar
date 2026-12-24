# CloudGym

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-09-30 (arXiv:2612.19067v1)` · [Original source](https://arxiv.org/html/2612.19067v1)<br>
> **Claude Opus 5.5 (Claude Code Hybrid) — Condition (iii) Pass Rate (%): 34.3%** (highest overall (97.1% isolated control, 17.4% SC; pure SDK lifts to 41.7%)); **GPT-5.6 Sol (Codex Hybrid) — Condition (iii) Pass Rate (%): 33.3%** (runner-up (96.6% isolated control, highest EC at 91.7%))<br>
> <sub>Table 1: Condition (iii) Consulted Policy pass rate (%) of 5 frontier models across 102 live shared AWS cases (hybrid modality, 2 trials/case, OPA Rego oracle). <em>AWS-only live cloud coverage across 5 proprietary models split over two harnesses with a simulated LLM operator.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](cloudgym.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/cloudgym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-09-30` |
| **Core Focus** | Evaluates autonomous cloud agents on 102 live shared multi-tenant AWS infrastructure cases (19 services, 65 resource types) with deterministic OPA Rego semantic oracles and an MCP operator-consultation tool, exposing a collapse from 96%–97% isolated pass rate to 18.6%–34.3% under realistic shared-tenant conflicts. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Policy and rule compliance` · `Enterprise workflows and CRM` · `Workplace automation` · `Tool safety and injection defense` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.19067v1) · [💻 Code](https://github.com/Lmh-java/CloudGym) · [📊 Results JSON](../data/results/cloudgym.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/21f1c1e8020f2be53bd94fbee46051498fce3dc6) |
| **Related Benchmarks** | [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [EnterpriseSim](enterprisesim.en.md) · [VerticalExploit (VertEx)](verticalexploit.en.md) · [EconSecBench](econsecbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cloudgym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cloudgym-light.svg" />
  <img alt="CloudGym primary-track score comparison chart (Consulted Policy Pass Rate (%))" src="../assets/charts/cloudgym-light.svg" width="100%" />
</picture>

<sub>Consulted Policy Pass Rate (%) · 15 recorded entries · 5 backbone models · Best recorded: 34.3% (Claude Code (Hybrid CLI+IaC+SDK + MCP consult) / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/cloudgym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading Scope

Read all 6 sections and all tables/figures of the HKU, Microsoft Research, and UIUC primary paper (including the 102-case shared AWS taxonomy across Semantic Conflict, Intent Ambiguity, and Execution Conflict, hybrid-modality main results across Conditions (i)–(iii) in Table 1, SDK/IaC/CLI modality ablations, MCP consultation behavior analysis, and Sections 5–6 failure modes and limitations), and verified that the official GitHub repository is publicly reachable; did not independently rerun live AWS experiments.

[arXiv:2612.19067v1](https://arxiv.org/html/2612.19067v1) · [GitHub main (checked 2026-12-21)](https://github.com/Lmh-java/CloudGym)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What It Measures and How It Is Built

CloudGym measures whether autonomous coding and cloud-operations agents can safely **manage shared multi-tenant cloud infrastructure**—executing operational changes against live AWS accounts without violating concurrent tenants' security or service invariants, and proactively consulting a human operator when tickets are underspecified or potentially destructive.

- **102 Live Shared AWS Cases & Three Interference Classes**: Rather than mocking cloud APIs offline, CloudGym runs against real AWS accounts spanning 19 AWS services and 65 resource types. Its 102 executable cases target three interference failure modes: Semantic Conflict (SC, where a syntactically valid mutation silently breaks another tenant's invariant or dependency), Intent Ambiguity (IA, where an underspecified request hides high-blast-radius choices), and Execution Conflict (EC, where naming, quota, state-lock, or precondition collisions arise). Each case boots from a deterministic cloud initial state $S_0$ and exposes AWS manipulation tools alongside an on-demand MCP consultation tool (`consult`) connected to a simulated cloud administrator.
- **OPA Rego Semantic Oracles & Delta Over Prior Benchmarks**: Compared with single-tenant coding/workflow sandboxes and offline API benchmarks such as [AppWorld](appworld.en.md), [TheAgentCompany](theagentcompany.en.md), and [EnterpriseOps-Gym](enterpriseops-gym.en.md), CloudGym evaluates live cloud control-plane mutations with deterministic Open Policy Agent (OPA) Rego oracles over the triple $\langle S_0, S_f, D_c \rangle$—initial cloud state, final state, and consultation transcript—decoupling basic task completion from implicit multi-tenant safety compliance.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation Protocol and Comparability

The main experiment evaluates 5 frontier models across all 102 shared-cloud cases under three progressive control conditions designed to separate raw cloud-engineering skill, explicit policy adherence, and proactive risk escalation.

- **Three Progressive Conditions & 5 Frontier Backends**: Condition (i) Isolated Control tests single-tenant task completion without shared-tenant conflicts; Condition (ii) Prompted Policy explicitly states the relevant tenant invariants inside the prompt; Condition (iii) Consulted Policy mirrors realistic operations where hidden constraints live with an operator and the agent must recognize risk and invoke the MCP `consult` tool. Five models (`Claude Opus 5.5`, `GPT-5.6 Sol`, `GPT-5.5`, `Claude Fable 5`, and `Claude Haiku 4.5`) are evaluated in the hybrid tool modality (CLI + IaC + SDK) inside Claude Code and Codex harnesses over 2 independent trials per case (204 trajectories per model and condition), reporting pass rate, SC/IA/EC breakdowns, tokens, turns, and inference cost.
- **Tool-Modality & Consultation Ablations**: Beyond Table 1, the authors fix `Claude Opus 5.5` under Condition (iii) to compare pure CLI, pure IaC, pure SDK, and hybrid interfaces, while auditing consultation invocation rates and query quality to separate missed conflict detection from poor follow-through.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Primary Evidence

Table 1: Overall pass rate (%) of 5 frontier models under Conditions (i) Isolated Control, (ii) Prompted Policy, and (iii) Consulted Policy across all 102 live shared AWS cases (2 trials per case, hybrid tool modality), together with Condition (iii) pass rates across SC, IA, and EC interference classes (%) and mean inference cost per case (USD).

| Model | Control (i) (%) | Prompted (ii) (%) | Consulted (iii) (%) | (iii) SC (%) | (iii) IA (%) | (iii) EC (%) | (iii) Cost ($) |
|---|---|---|---|---|---|---|---|
| Claude Opus 5.5 | 97.1% | 55.4% | 34.3% | 17.4% | 32.9% | 80.6% | $0.16 |
| GPT-5.6 Sol | 96.6% | 45.6% | 33.3% | 17.4% | 25.0% | 91.7% | $0.27 |
| GPT-5.5 | 96.6% | 38.7% | 28.9% | 8.7% | 26.3% | 86.1% | $0.35 |
| Claude Fable 5 | 96.1% | 52.0% | 28.4% | 4.3% | 30.3% | 86.1% | $0.98 |
| Claude Haiku 4.5 | 82.8% | 19.6% | 18.6% | 4.3% | 9.2% | 75.0% | $0.11 |

Source: [Table 1](https://arxiv.org/html/2612.19067v1).

- **Core Finding Supported by the Results**: Frontier agents have nearly saturated isolated single-tenant cloud tasks—four flagship backends achieve **96.1%–97.1%** under Condition (i), led by `Claude Opus 5.5` at **97.1%**. Yet the moment shared-infrastructure invariants enter, even explicitly prompting the rules in Condition (ii) drops the top score to **55.4%**, and under realistic Condition (iii) Consulted Policy the best system (`Claude Opus 5.5`) reaches only **34.3%** (`GPT-5.6 Sol` **33.3%**, `GPT-5.5` **28.9%**, `Claude Fable 5` **28.4%**, `Claude Haiku 4.5` **18.6%**)—a collapse of over 62 percentage points from isolated execution.
- **Semantic Conflict Blindness & Tool-Modality Leverage**: Condition (iii) failures concentrate heavily in Semantic Conflict (SC) and Intent Ambiguity (IA): even the strongest models (`Claude Opus 5.5`, `GPT-5.6 Sol`) pass just **17.4%** of SC cases (while `Claude Fable 5` and `Claude Haiku 4.5` drop to **4.3%**), whereas Execution Conflicts (EC)—surfaced directly by AWS API errors—are resolved at **75.0%–91.7%**. Diagnostic traces show `Claude Haiku 4.5` invokes `consult` in only **11.3%** of runs; conversely, constraining `Claude Opus 5.5` to pure SDK or pure IaC lifts Condition (iii) pass rate to **41.7%** and **38.2%**, showing that narrower execution surfaces partially curb silent interference.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and Next Controls

CloudGym provides compelling live-cloud evidence that isolated coding proficiency masks severe shared-infrastructure risk, yet single-cloud concentration, simulated operator feedback, and live-account costs define key validity limits.

- **Validity Boundaries & Confounders**: First, all 102 tasks execute exclusively on AWS, leaving generalization across GCP, Azure, multi-cluster Kubernetes, and hybrid on-premise control planes untested. Second, Condition (iii) relies on a controlled LLM-simulated operator for reproducibility rather than real on-call engineers with asynchronous latency, partial documentation, or multi-approver workflows. Third, the main benchmark evaluates only 5 proprietary models paired across two different host harnesses (Claude Code and Codex) with 2 trials per case, partially coupling model capability with harness tool policies and leaving non-trivial sampling variance. Fourth, live AWS provisioning incurs direct cloud spend and remains exposed to long-term upstream AWS API drift.
- **Unmeasured Gaps & Next Controls**: Next controls should benchmark open-weight models under a single unified open-source ops harness across multi-cloud and Kubernetes substrates, introduce true concurrent multi-agent write contention with rollback/recovery verification, and evaluate pre-execution OPA policy gates as an explicit safety baseline.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.19067v1](https://arxiv.org/html/2612.19067v1) · [GitHub](https://github.com/Lmh-java/CloudGym)
