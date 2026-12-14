# CRMArena: Realistic Enterprise Salesforce CRM Multi-Persona Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-11-04` · [Original source](https://arxiv.org/html/2411.02305)<br>
> **o1 (prompt FC) — Function Calling ALL: 64.3%** (9-task average (ReAct 57.7%)); **gpt-4o (FC) — Function Calling ALL: 54.4%** (9-task average (ReAct 38.2% / Act 29.4%)); **llama3.1-405b (prompt FC) — Function Calling ALL: 51.3%** (9-task average (ReAct 33.8% / Act 22.2%))<br>
> <sub>Paper Table 2, ALL average (%) across 9 customer-service tasks (1,170 answerable queries) on the Function Calling track across 9 models; ReAct and Act separated onto dedicated tracks. <em>In Table 2, o1, Llama-3.1, and DeepSeek-R1 use prompted Function Calling because native FC underperformed or was unavailable (DeepSeek-R1 collapses to 9.0% in prompt FC vs. 35.1% in ReAct); do not mix with CRMArena-Pro.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](crmarena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/crmarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · ↗ Transition · `2024-11-04` |
| **Core Focus** | Evaluates LLM agents inside a live synthetic Salesforce CRM organization spanning 16 interconnected business objects, 9 expert-designed tasks across 3 customer-service personas (Agent, Analyst, Manager), and 1,170 answerable queries plus non-answerable controls under Act, ReAct, and Function Calling. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Enterprise workflows and CRM` · `Workplace automation` · `Documents and corpora` · `Databases and tables` · `Answer quality` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2411.02305) · [💻 Code](https://github.com/SalesforceAIResearch/CRMArena) · [📦 Data](https://huggingface.co/datasets/Salesforce/CRMArena) · [📊 Results JSON](../data/results/crmarena.json) · [📚 Citations: 109](https://www.semanticscholar.org/paper/0d73f0f5cfa58b96c023dd0dc1940faf3451c0ce) |
| **Related Benchmarks** | [FrontierCowork](frontiercowork.en.md) · [CRMArena-Pro](crmarena-pro.en.md) · [Context2Agent Bench](context2agent-bench.en.md) · [ORGWorld](orgworld.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crmarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crmarena-light.svg" />
  <img alt="CRMArena primary-track score comparison chart (Function Calling ALL (%))" src="../assets/charts/crmarena-light.svg" width="100%" />
</picture>

<sub>Function Calling ALL (%) · 25 recorded entries · 8 backbone models · Best recorded: 64.3% (Function Calling (prompt) / o1) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/crmarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper sandbox design, 9 CRM persona tasks, expert realism study, Tables 1–5, and Section 7 limitations; verified official GitHub and HuggingFace dataset links respond online. No experiment reproduction.

[arXiv:2411.02305](https://arxiv.org/html/2411.02305) · [Official code](https://github.com/SalesforceAIResearch/CRMArena) · [HuggingFace dataset](https://huggingface.co/datasets/Salesforce/CRMArena)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Salesforce AI Research's CRMArena brings enterprise SaaS workflow benchmarking into a **live synthetic Salesforce organization** populated with 16 interconnected business objects (Account, Contact, Case, Order, Knowledge__kav, Product2, etc.), bridging toy tool suites and real corporate operations.

- **Three customer-service personas & nine tasks:** Co-designed with CRM domain experts, the benchmark spans Service Agent, Analyst, and Manager roles across 9 tasks—Case Routing (NCR), Handle/Transfer Time analytics (HTU/TCU), Named Entity Disambiguation (NED), Policy Violation Identification (PVI), Knowledge QA (KQA), Top Issue/Monthly Trend Analysis (TII/MTA), and Best Region Identification (BRI)—totalling 1,170 answerable queries (130 per task) plus non-answerable controls (Table 5).
- **Controlled action-space comparison:** Every task is executable either via raw SOQL/SOSL database queries (**Act** and **ReAct**) or via encapsulated domain functions (**Function Calling**), cleanly separating query-language mastery from business-policy reasoning.
- **Expert realism study & evolutionary role:** Practitioner evaluations (Table 14) validate organizational realism, establishing CRMArena as the precursor to multi-turn enterprise CRM suites like CRMArena-Pro.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Table 2 evaluates 9 proprietary and open-weight models (`o1`, `gpt-4o`, `gpt-4o-mini`, `claude-3.5-sonnet`, `claude-3-sonnet`, `llama3.1-405b/70b/8b`, and `deepseek-r1`) over all 1,170 answerable queries using F1 for KQA and exact object-ID match for the remaining 8 tasks, averaged unweighted into ALL (%).

- **Strict scaffold separation:** Because high-level domain tools (Function Calling) remove substantial SOQL syntax friction relative to ReAct/Act, our results store separates Function Calling (primary track), ReAct, and Act into distinct tracks. Section 3.1 notes that `Llama-3.1`, `o1`, and `deepseek-r1` use prompted FC rather than native tool APIs.
- **Non-answerable & cost diagnostics:** Table 5 tests refusal on unanswerable queries across 5 tasks, while Table 3 shows `gpt-4o` (FC) is the most cost-effective non-reasoning configuration.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: 9-task ALL average (%) across 1,170 answerable enterprise CRM queries for 9 models under Function Calling (prompted FC for o1/Llama-3.1/DeepSeek-R1), ReAct, and Act.

| System / Model | Function Calling ALL (%) | ReAct ALL (%) | Act ALL (%) |
|---|---|---|---|
| o1 | 64.3 | 57.7 | — |
| gpt-4o | 54.4 | 38.2 | 29.4 |
| llama3.1-405b | 51.3 | 33.8 | 22.2 |
| claude-3.5-sonnet | 41.8 | 34.3 | 37.4 |
| llama3.1-70b | 41.1 | 27.8 | 18.6 |
| gpt-4o-mini | 19.5 | 28.3 | 16.7 |
| claude-3-sonnet | 15.1 | 17.3 | 16.6 |
| deepseek-r1 | 9.0 | 35.1 | — |
| llama3.1-8b | 0.0 | 3.1 | 2.5 |

Source: [Table 2](https://arxiv.org/html/2411.02305).

- **What the comparison supports:** On Function Calling, reasoning model `o1 (prompt)` reaches **64.3%** ALL (dominating TII 99.2%, MTA 84.6%, BRI 74.8%), ahead of `gpt-4o` (**54.4%**), `llama3.1-405b (prompt)` (**51.3%**), and `claude-3.5-sonnet` (**41.8%**). Dropping to raw SOQL/SOSL under ReAct costs 15–20 points (`o1` 57.7%, `gpt-4o` 38.2%, `deepseek-r1` 35.1%), and removing intermediate thought under Act lowers scores further (`claude-3.5-sonnet` 37.4%, `gpt-4o` 29.4%).
- **Scaffold-format fragility:** `deepseek-r1` scores **35.1%** under ReAct yet collapses to **9.0%** under prompted FC (`llama3.1-8b` hits 0.0%), while `claude-3.5-sonnet` falls from 62.9% (ReAct) to 4.6% (FC) on NCR routing—highlighting acute sensitivity to tool-calling format and prompt adherence.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

CRMArena anchored agent evaluation in real Salesforce schemas, yet its initial release leaves major operational realism gaps.

- **Limitations & confounders:** First, **single-turn static queries**—all 1,170 tasks provide full context upfront with no interactive customer clarification. Second, **service-only role coverage** (Section 7)—Sales and CPQ workflows are excluded. Third, **no confidentiality evaluation and synthetic sparsity**—expert raters noted empty peripheral fields, and privacy/leakage compliance is untested. Fourth, **prompted vs. native FC asymmetry** introduces format-compliance variance across model families.
- **Remaining gap & next control:** These gaps directly motivated **CRMArena-Pro** (19 B2B/B2C tasks, multi-turn persona simulation, and confidentiality awareness) alongside multi-platform workplace benchmarks like **TheAgentCompany**.
<!-- EVIDENCE:limitations:END -->
