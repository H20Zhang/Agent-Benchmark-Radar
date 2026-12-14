# τ-bench: Tool-Agent-User Policy Interaction & pass^k Reliability Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-06-17` · [Original source](https://arxiv.org/html/2406.12045)<br>
> **GPT-4o (FC) — Domain-Avg pass^1: 48.2%** (retail 61.2% / airline 35.2%); **GPT-4-Turbo (FC) — Domain-Avg pass^1: 45.1%** (retail 57.7% / airline 32.4%); **Claude 3 Opus (FC) — Domain-Avg pass^1: 39.5%** (retail 44.2% / airline 34.7%)<br>
> <sub>Paper Table 2, domain-averaged pass^1 (%) across 12 models on τ-retail (115 tasks) and τ-airline (50 tasks) via native function calling (text-ReAct for Llama-3-70B). <em>Overall average weights the two domains equally rather than by task count; subsequent scores after Sierra patched retail/airline task bugs and upgraded user simulators belong strictly to τ²-Bench.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](tau-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/tau-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🏛️ Foundation · `2024-06-17` |
| **Core Focus** | Evaluates conversational tool-using agents interacting with LLM-simulated users under strict retail (115 tasks) and airline (50 tasks) business policies, graded via final database state comparison and multi-trial pass^k consistency. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Conversation and long histories` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2406.12045) · [💻 Code](https://github.com/sierra-research/tau-bench) · [📊 Results JSON](../data/results/tau-bench.json) · [📚 Citations: 2,059](https://www.semanticscholar.org/paper/70aa016c1f68fd5c0261f26ad20017b8307650af) |
| **Related Benchmarks** | [CRM-Agent-Bench](crm-agent-bench.en.md) · [τ²-Bench](tau2-bench.en.md) · [τ-Knowledge](tau-knowledge.en.md) · [Context2Agent Bench](context2agent-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tau-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tau-bench-light.svg" />
  <img alt="τ-bench primary-track score comparison chart (Domain-Averaged pass^1 (%))" src="../assets/charts/tau-bench-light.svg" width="100%" />
</picture>

<sub>Domain-Averaged pass^1 (%) · 22 recorded entries · 12 backbone models · Best recorded: 48.2% (Function Calling / GPT-4o) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/tau-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, retail/airline database and policy construction, pass^k definition, Tables 1–4, and Section 6 discussion; verified the official GitHub repository responds online. No experiment reproduction.

[arXiv:2406.12045](https://arxiv.org/html/2406.12045) · [Official code](https://github.com/sierra-research/tau-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Introduced by Sierra Research, τ-bench (Tool-Agent-User benchmark) is a foundational pillar for enterprise conversational agents, unifying **LLM-simulated multi-turn users, strict domain policy documents, deterministic database end-state verification, and multi-trial consistency (`pass^k`)**.

- **Two stateful policy-heavy domains:** The suite spans **τ-retail** (115 tasks; 500 users, 50 products, 1,000 orders; 7 write + 8 non-write APIs) and **τ-airline** (50 tasks; 500 users, 300 flights, 2,000 reservations; 6 write + 7 non-write APIs). Agents must authenticate users, elicit hidden constraints across dynamic turns, obey dense policy rules (cancellation windows, fare classes, baggage allowances), and obtain explicit user confirmation before any write API call.
- **Deterministic state hashing & `pass^k` reliability:** Rather than LLM judging, evaluation hashes the final database state against the annotated goal state alongside required user-facing disclosures. Crucially, the **`pass^k`** metric demands that all $k$ independent trials succeed—measuring production consistency rather than best-of-$k$ luck.
- **Compared to prior benchmarks:** Going beyond single-turn static function suites (ToolBench, early BFCL) and single-turn sandboxes without users (WorkBench), τ-bench turned multi-turn human-agent policy compliance into a programmable benchmark inherited by τ²-Bench and CRMArena-Pro.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Table 2 evaluates 12 proprietary and open-weight models (OpenAI GPT-4o/4-Turbo/4-32k/3.5-Turbo, Anthropic Claude-3 Opus/Sonnet/Haiku, Google Gemini-1.5 Pro/Flash, Mistral Large, Mixtral-8x22B, and Meta Llama-3-70B) using native function calling (text-ReAct for Llama-3-70B) against an LLM user simulator.

- **Domain separation & policy ablation:** Because τ-retail (115 tasks) and τ-airline (50 tasks) differ sharply in size and policy complexity, we keep the unweighted 2-domain average on the primary track while isolating retail and airline onto separate tracks. Table 3 confirms causal policy dependence: stripping the policy prompt drops `gpt-4o` airline `pass^1` from 33.2% to 10.8% (and retail from 61.2% to 56.8%).
- **Version boundary:** Sierra later audited and patched retail/airline task bugs and upgraded user simulators (`gpt-4.1` and `gpt-5.2`) in τ²-Bench; to avoid protocol mixing, this record freezes original v1 Table 2 while tracking patched live results under `tau2-bench`.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: pass^1 (%) across 12 models on τ-retail (115 tasks), τ-airline (50 tasks), and their unweighted domain average; native function calling except text-ReAct for meta-llama-3-70B.

| System / Model | τ-retail pass^1 (%) | τ-airline pass^1 (%) | Domain Avg (%) |
|---|---|---|---|
| gpt-4o | 61.2 | 35.2 | 48.2 |
| gpt-4-turbo | 57.7 | 32.4 | 45.1 |
| gpt-4-32k | 56.5 | 33.0 | 44.8 |
| claude-3-opus | 44.2 | 34.7 | 39.5 |
| claude-3-sonnet | 26.3 | 27.6 | 27.0 |
| mistral-large | 30.7 | 22.4 | 26.6 |
| mixtral-8x22b | 17.7 | 31.6 | 24.7 |
| gemini-1.5-flash | 17.4 | 26.0 | 21.7 |
| gemini-1.5-pro | 21.7 | 14.0 | 17.9 |
| claude-3-haiku | 19.0 | 14.4 | 16.7 |
| gpt-3.5-turbo | 20.0 | 10.8 | 15.4 |
| meta-llama-3-70B | 14.8 | 14.4 | 14.6 |

Source: [Table 2](https://arxiv.org/html/2406.12045).

- **What the comparison supports:** Even the strongest 2024 model (`gpt-4o`) achieves only **48.2%** domain-averaged `pass^1` (61.2% retail, 35.2% airline), ahead of `gpt-4-turbo` (45.1%) and `claude-3-opus` (39.5%), while most other models score 15%–27% and `meta-llama-3-70B` reaches 14.6%. Worse, multi-trial reliability collapses sharply: `gpt-4o` falls below **25% on `pass^8`** in retail, exposing high behavioral variance unsuitable for unattended enterprise deployment.
- **Failure modes & confounders:** Errors concentrate in missed policy edge cases (basic-economy change bans, certificate rules), multi-item arithmetic, and premature database writes before confirmation—partially compounded by occasional user-simulator instruction drift.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

τ-bench v1 set the standard for policy-bound conversational tool agents, but its scores are tightly coupled to single-control assumptions, v1 task bugs, and the choice of user simulator.

- **Limitations & confounders:** First, **single-control interaction**—only the agent executes tools while the user passively supplies text, omitting collaborative troubleshooting where users must also inspect or mutate state. Second, **v1 task defects & simulator sensitivity**—subsequent audits in τ²-Bench identified task-specification bugs in v1 airline/retail, and swapping user-simulator models shifts agent pass rates substantially. Third, **narrow 2-domain scope**—165 consumer-service tasks are small enough for targeted overfitting.
- **Remaining gap & next control:** Moving forward requires audited dual-control Dec-POMDP environments where users hold tools (τ²-Bench) plus broader multi-role enterprise CRM, confidentiality, and workplace suites (CRMArena-Pro, TheAgentCompany).
<!-- EVIDENCE:limitations:END -->
