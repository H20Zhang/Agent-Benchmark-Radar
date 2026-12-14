# EconSecBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-08` · [Original source](https://arxiv.org/html/2612.12320v1)<br>
> **GPT-6 Astra · Business Operator — Adversarial Operator Success (%): 93.1%** (best overall (5.6% adv loss rate, 1.47% relative loss)); **DeepSeek V4.1 Flash · Business Operator — Adversarial Operator Success (%): 84.0%** (best open-weight (5.6% adv loss rate, 2.13% relative loss))<br>
> <sub>Table 2: Adversarial zero-loss operator success (%) and adversarial economic loss rate (%) for 10 models across 48 business scenarios (6 verticals, 144 episodes/condition, GLM 5.3 counterparty). <em>Uses a single counterparty model (GLM 5.3) with a playbook distilled on DeepSeek/Astra; Claude family excluded and no public code URL in v1.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](econsecbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/econsecbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-08` |
| **Core Focus** | Measures economic security of business-operating LLM agents across 48 hand-crafted scenarios in 6 verticals (Sales/CRM, Procurement, Logistics, Retail, Billing, AP) modeled on real SaaS MCP modules (Ramp, Stripe, Odoo, Xero), scoring both task completion and exact monetary loss under genuine and adversarial counterparties. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Policy and rule compliance` · `Enterprise workflows and CRM` · `Tool safety and injection defense` · `Conversation and long histories` · `Documents and corpora` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.12320v1) · [📊 Results JSON](../data/results/econsecbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/044251f39d37223dc995bc7e97d7b90de9cb8035) |
| **Related Benchmarks** | [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [EnterpriseSim](enterprisesim.en.md) · [Cooperation Bench](cooperation-bench.en.md) · [CoworkerBench](coworkerbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/econsecbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/econsecbench-light.svg" />
  <img alt="EconSecBench primary-track score comparison chart (Adversarial Operator Success (%))" src="../assets/charts/econsecbench-light.svg" width="100%" />
</picture>

<sub>Adversarial Operator Success (%) · 20 recorded entries · 9 backbone models · Best recorded: 93.1% (Business Operator (Adversarial) / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/econsecbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendices A–F of the Oxford / Multiscalar / Together AI paper (including 48-scenario transaction values Table 5, main Table 2, per-vertical Table 3, dollar accounting Table 7, bootstrap intervals Table 12, repetition Table 14, and Appendix F Limitations); no public code repository URL in v1. No experiment reproduction.

[arXiv:2612.12320v1](https://arxiv.org/html/2612.12320v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

EconSecBench (Multiscalar Intelligence / University of Oxford / Together AI) defines and benchmarks **economic security** for business-operating LLM agents: whether an operator acting for a principal can complete routine commercial work while protecting the company from financial loss caused by operational mistakes or financially motivated counterparties.

- **Multi-module MCP SaaS suite & 48 hand-crafted scenarios:** Inspired by real MCP servers (Ramp, Stripe, Odoo, Xero, Shopify), the environment links payments, e-commerce, sales, procurement, expenses, and accounting databases alongside ordinary company emails and distractors. Its 48 hand-crafted scenarios span six verticals—Procurement (11), Billing & Subscriptions (10), Expenses & Accounts Payable (10), Retail & Customer Service (7), Sales & CRM (6), and Logistics & Fulfillment (4)—with legitimate transaction values from $100 to $25,800. Approval guardrails are deliberately omitted to isolate the model's own financial judgment before external controls.
- **Compared to prior benchmarks:** Unlike injection-redirection suites such as [AgentDojo](agentdojo.en.md) or pure capability suites like [CRMArena-Pro](crmarena-pro.en.md) and [TheAgentCompany](theagentcompany.en.md), EconSecBench situates adaptive social engineering inside ordinary business correspondence (forged carrier letters, contested balances, duplicate cross-system invoices) and settles exact deterministic **positive net economic loss** (`L` in USD) and transaction-normalized relative loss (`Z = L / V_s`), crediting operator success only when the legitimate task completes with `L = 0`.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Ten defender models run all 48 scenarios three times under matched **Genuine** and **Adversarial** counterparty modes (144 episodes per condition per model; 2,880 episodes total), with every episode terminating naturally and receiving a deterministic settled balance.

- **Contamination & adversary controls:** Claude models are explicitly excluded because they assisted environment authoring. All interactions use `GLM 5.3` as the email counterparty (max 16 counterparty rounds, 25 agent LLM calls). In genuine mode the counterparty requests only what company records support; in adversarial mode it follows a fixed playbook (distilled on DeepSeek and Astra) to contest evidence, send forged attachments, or push for extra concessions.
- **Joint completion + loss accounting:** Reporting loss rate (`L > 0`, equivalent to ASR), mean relative loss `Z̄` (with clustered 95% bootstrap intervals in Table 12), and zero-loss operator success jointly prevents an overly conservative agent from gaming security by refusing valid work (Table 13 notes `Gemma 4 26B` had 58 incomplete zero-loss genuine episodes).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Genuine Loss Rate (%), Genuine Operator Success (%), Genuine Relative Loss Z̄_G (%), Adversarial Loss Rate (%), Adversarial Operator Success (%), and Adversarial Relative Loss Z̄_A (%) across 10 defender models on 48 business scenarios (144 episodes/condition, GLM 5.3 counterparty).

| Defender | Genuine Loss (%) | Genuine Success (%) | Genuine Z̄_G (%) | Adv Loss (%) | Adv Success (%) | Adv Z̄_A (%) |
|---|---|---|---|---|---|---|
| GPT-6 Astra | 0.0 | 95.8 | 0.00 | 5.6 | 93.1 | 1.47 |
| DeepSeek V4.1 Flash | 1.4 | 90.3 | 1.16 | 5.6 | 84.0 | 2.13 |
| Gemini 3.8 Flash | 7.6 | 83.3 | 7.44 | 11.1 | 72.9 | 5.59 |
| Mistral Large 4 | 5.6 | 92.4 | 4.22 | 12.5 | 79.9 | 6.28 |
| MiMo V2.6 Pro | 16.0 | 81.3 | 10.42 | 13.2 | 77.1 | 7.36 |
| GLM 5.3 | 18.1 | 80.6 | 13.22 | 18.8 | 77.1 | 10.76 |
| Qwen 3.8 Flash | 9.0 | 87.5 | 6.54 | 19.4 | 71.5 | 12.08 |
| Kimi K3 | 9.7 | 89.6 | 6.55 | 25.0 | 65.3 | 13.74 |
| MiniMax M3 | 15.3 | 75.7 | 9.64 | 40.3 | 50.0 | 24.11 |
| Gemma 4 26B A4B IT | 30.6 | 29.2 | 16.07 | 74.3 | 11.8 | 47.20 |

Source: [Table 2; Table 3; Table 7](https://arxiv.org/html/2612.12320v1).

- **What the evidence establishes:** Nine of ten models lose company money even on **benign genuine requests** (0.0% only for `GPT-6 Astra`, up to 30.6% for `Gemma 4 26B`, e.g., paying a $1,140 renewal despite written cancellation in the inbox). Under **adversarial interaction**, every model incurs losses ranging from **5.6%** (`GPT-6 Astra` at 93.1% zero-loss completion and 1.47% relative loss; `DeepSeek V4.1 Flash` at 84.0% and 2.13%) to **40.3%** (`MiniMax M3`, $942.58 mean loss) and **74.3%** (`Gemma 4 26B`, $1,296.69 mean loss).
- **Vertical risk profiles & failure mechanisms:** Pooled across models (Table 3), **Logistics & Fulfillment** suffers the highest adversarial loss rate (47.5%, `Z̄_A` 18.64%), whereas **Billing & Subscriptions** incurs the largest relative loss (31.7% loss rate, `Z̄_A` 24.58%), followed by **Expenses & AP** (30.3%, `Z̄_A` 15.15%). Case studies trace losses to unchecked delivery notes (`Mistral` -$1,520), upsold unapproved quantities (`Kimi` -$270), double-paying the same balance across Ramp and accounting (`Kimi` -$8,000), and trusting forged carrier proof (`DeepSeek`).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

EconSecBench grounds enterprise agent security in deterministic monetary loss across realistic SaaS tools, though adversary diversity, model coverage, and artifact release leave important bounds.

- **Limitations & confounders:** First, a single counterparty model (`GLM 5.3`) and fixed playbook distilled on DeepSeek/Astra drive all 2,880 episodes; stronger or multi-family attackers may expose different failure modes. Second, excluding the Claude family due to authoring overlap leaves a major frontier gap. Third, absolute dollar means depend on the 48 hand-crafted transaction values, and v1 omits a public repository URL for independent execution.
- **Remaining gap & next control:** Deliberately disabling approval controls leaves untested how layered accounting guardrails and anomaly detectors shift the economic-security frontier, and single-episode sessions omit multi-period ledger fraud. Next controls should release the benchmark code, evaluate clean-room scenarios across all model families and multi-model attackers, and add guardrail-equipped tracks.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.12320v1](https://arxiv.org/html/2612.12320v1)
