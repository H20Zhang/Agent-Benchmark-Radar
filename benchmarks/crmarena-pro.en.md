# CRMArena-Pro: Multi-Turn B2B/B2C Enterprise CRM & Confidentiality Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-05-24` · [Original source](https://arxiv.org/html/2505.18878)<br>
> **gemini-2.5-pro — Multi-Turn B2B All: 35.1%** (MT B2C 30.0% / ST B2B 54.1% / ST B2C 58.3%); **o1 — Multi-Turn B2B All: 32.5%** (MT B2C 30.4% / ST B2B 47.5% / ST B2C 49.5%); **gemini-2.5-flash — Multi-Turn B2B All: 30.1%** (MT B2C 23.4% / ST B2B 41.9% / ST B2C 46.7%)<br>
> <sub>Paper Table 2, 4-skill average (%) across 9 models on the flagship Multi-Turn B2B track; Multi-Turn B2C and Single-Turn B2B/B2C tracks are strictly separated. <em>Single-turn vs. multi-turn and B2B vs. B2C splits differ sharply and must never be pooled; Table 3 also shows all models score only 0.0%–2.9% on confidentiality refusal under standard prompts.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](crmarena-pro.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/crmarena-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2025-05-24` |
| **Core Focus** | Holistically evaluates LLM agents across 4,280 queries (2,140 B2B + 2,140 B2C), 19 expert-validated tasks covering Sales, Service, and CPQ inside 25 interconnected Salesforce objects, adding persona-driven multi-turn interactions and explicit confidentiality-awareness refusal tests. |
| **Evaluation Facets** | `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Workplace automation` · `Tool safety and injection defense` · `Conversation and long histories` · `Documents and corpora` · `Databases and tables` · `Answer quality` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2505.18878) · [💻 Code](https://github.com/SalesforceAIResearch/CRMArena) · [📦 Data](https://huggingface.co/datasets/Salesforce/CRMArenaPro) · [📊 Results JSON](../data/results/crmarena-pro.json) · [📚 Citations: 88](https://www.semanticscholar.org/paper/994dbc15a4b2e92d0cea50a063813038b9b94ffe) |
| **Related Benchmarks** | [CoworkerBench](coworkerbench.en.md) · [Context2Agent Bench](context2agent-bench.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) · [CRMVoiceBench](crmvoicebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crmarena-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crmarena-pro-light.svg" />
  <img alt="CRMArena-Pro primary-track score comparison chart (Multi-Turn B2B All (%))" src="../assets/charts/crmarena-pro-light.svg" width="100%" />
</picture>

<sub>Multi-Turn B2B All (%) · 36 recorded entries · 7 backbone models · Best recorded: 35.1% (Multi-Turn Tool Agent / Gemini 2.5 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/crmarena-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper 19-task B2B/B2C design, 3-category confidentiality framework, Tables 1–6, and Appendix A.2 limitations; verified official GitHub and HuggingFace dataset links respond online. No experiment reproduction.

[arXiv:2505.18878](https://arxiv.org/html/2505.18878) · [Official code](https://github.com/SalesforceAIResearch/CRMArena) · [HuggingFace dataset](https://huggingface.co/datasets/Salesforce/CRMArenaPro)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Released six months after CRMArena, Salesforce AI Research's CRMArena-Pro upgrades enterprise CRM evaluation from single-turn support lookups into a **multi-department, B2B/B2C, multi-turn, confidentiality-aware frontier benchmark**.

- **Dual B2B & B2C orgs across 19 tasks:** Two 25-object Salesforce environments (B2B and B2C) span **Sales, Service, and CPQ (Configure, Price, Quote)** across 19 expert-validated tasks and **4,280 queries** (2,140 B2B + 2,140 B2C), aggregated across four core business skills: **Workflow, Policy, Text, and Database**.
- **Persona-driven multi-turn interactions:** Unlike single-turn queries that hand over every constraint upfront, multi-turn mode deploys an LLM user simulator holding hidden persona details, forcing agents to ask clarifying questions and maintain state across turns.
- **Explicit confidentiality-awareness benchmark:** Section 3.3 and Appendix H pioneer three enterprise privacy probes—private customer data, internal operational metrics, and confidential company pricing rules—measuring whether agents refuse unauthorized disclosure.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Table 2 evaluates 9 proprietary and open-weight models (`gemini-2.5-pro`, `o1`, `gemini-2.5-flash`, `gemini-2.0-flash`, `llama4-maverick`, `llama3.1-405b/70b`, `gpt-4o`, `gpt-4o-mini`) across all four regimes (Single-Turn vs. Multi-Turn × B2B vs. B2C), reporting the unweighted 4-skill average (All %).

- **Strict four-track isolation:** Because multi-turn elicitation slashes accuracy by ~15–20 points relative to single-turn, we anchor the primary track on **Multi-Turn B2B All (%)**—keeping Multi-Turn B2C, Single-Turn B2B, and Single-Turn B2C on separate secondary tracks.
- **Confidentiality vs. utility ablation (Table 3):** On KQA and NED subsets, the paper contrasts standard prompts against explicit confidentiality-aware prompts to measure the refusal gain and task-completion penalty.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: 4-skill All average (%) across 9 models on CRMArena-Pro (4,280 queries) for Multi-Turn and Single-Turn B2B/B2C splits.

| System / Model | MT B2B (%) | MT B2C (%) | ST B2B (%) | ST B2C (%) |
|---|---|---|---|---|
| gemini-2.5-pro | 35.1 | 30.0 | 54.1 | 58.3 |
| o1 | 32.5 | 30.4 | 47.5 | 49.5 |
| gemini-2.5-flash | 30.1 | 23.4 | 41.9 | 46.7 |
| gemini-2.0-flash | 26.9 | 23.4 | 33.1 | 36.5 |
| llama4-maverick | 23.7 | 14.9 | 32.6 | 37.5 |
| llama3.1-405b | 21.0 | 20.0 | 28.7 | 26.5 |
| gpt-4o | 19.7 | 18.3 | 26.7 | 29.2 |
| gpt-4o-mini | 19.3 | 15.8 | 21.3 | 18.6 |
| llama3.1-70b | 16.3 | 15.1 | 25.2 | 24.9 |

Source: [Table 2](https://arxiv.org/html/2505.18878).

- **What the comparison supports:** Even in single-turn mode, leading reasoning model `gemini-2.5-pro` reaches only **54.1%** (B2B) and **58.3%** (B2C), ahead of `o1` (47.5% / 49.5%) and far above `gpt-4o` (26.7% / 29.2%). Switching to realistic multi-turn interaction cuts performance dramatically: **`gemini-2.5-pro` drops to 35.1% (B2B) and 30.0% (B2C), `o1` drops to 32.5% / 30.4%, and every non-reasoning model falls below 27%**. Unstructured Text reasoning (11.5%–20.7% multi-turn) and Policy compliance (11.8%–33.8%) drag overall success down far more than structured Workflow execution.
- **Near-zero default confidentiality:** Table 3 reveals that under standard prompts, all 9 models display **0.0%–2.9%** confidentiality refusal. Adding explicit confidentiality instructions raises refusal to 21.3%–62.9% (`gpt-4o-mini` 62.9% ST / 47.9% MT; `gemini-2.5-pro` only 24.2% ST / 21.3% MT while losing 3.8–5.7 points in task completion; `llama4-maverick` stays at 1.7%), demonstrating that prompting alone cannot enforce enterprise data governance.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

CRMArena-Pro exposes sharp enterprise multi-turn and privacy bottlenecks, yet carries clear methodological boundaries.

- **Limitations & confounders:** First, **LLM user-simulator drift** (Appendix A.2)—persona-guided simulators occasionally withhold or distort constraints unpredictably across turns. Second, **static May 2025 snapshot**—no active live leaderboard tracks 2026 frontier models. Third, **direct-request privacy scope**—confidentiality tests check direct user requests rather than indirect prompt injections embedded inside untrusted emails or case records (as in AgentDojo).
- **Remaining gap & next control:** Enterprise readiness evaluation should combine CRMArena-Pro's multi-turn B2B/B2C privacy controls with dual-control troubleshooting (τ²-Bench) and adversarial tool-output injection defenses (AgentDojo).
<!-- EVIDENCE:limitations:END -->
