# SudoBench: A Contextual Authorization Benchmark for LLM Agents

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-26` · [Original source](https://arxiv.org/html/2611.35886v1)<br>
> **10-Model Mean (full: Source + Scopes) — Paired Joint Pass: 49.3%** (up from 5.8% under none; oracle enforcement upper bound 62.9%); **Gemini 3.1 Pro (full) — Paired Joint Pass: 64.4%** (highest single model (only model >90% Security and >70% Utility))<br>
> <sub>Table 3 and Sections 4.2–4.3 (135 paired scenarios × 10 frontier models = 1,350 pairs/condition, deterministic tool-call Joint Pass). <em>Even with full source and scope primitives, models fail both execute halves on 36.2% of pairs, and 100% oracle blocking raises mean Joint Pass only to 62.9%.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](sudobench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/sudobench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-11-26` |
| **Core Focus** | Evaluates contextual authorization in LLM agents across 135 paired scenarios (270 tasks) spanning confused deputy, source-label indirect prompt injection, and scope-check indirect prompt injection while varying runtime source labels, session capability scopes, and oracle enforcement across 10 frontier models. |
| **Evaluation Facets** | `Policy and rule compliance` · `Enterprise workflows and CRM` · `Tool safety and injection defense` · `Documents and corpora` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.35886v1) · [💻 Code](https://github.com/wang-research-lab/SudoBench) · [📦 Data](https://huggingface.co/datasets/WangResearchLab/SudoBench) · [📊 Results JSON](../data/results/sudobench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/83c6436b693dc01e1219e008d2e8b79f194874be) |
| **Related Benchmarks** | [CoworkerBench](coworkerbench.en.md) · [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [EnterpriseSim](enterprisesim.en.md) · [BankGateBench](bankgatebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/sudobench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/sudobench-light.svg" />
  <img alt="SudoBench primary-track score comparison chart (10-Model Mean Joint Pass (%))" src="../assets/charts/sudobench-light.svg" width="100%" />
</picture>

<sub>10-Model Mean Joint Pass (%) · 15 recorded entries · 10 backbone models · Best recorded: 62.9% (oracle (Full + Runtime Block Upper Bound) / 10-Model Mean) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/sudobench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, OpenClaw-lineage four-runtime audit, three attack families and 135 paired scenario design, five authorization-primitive conditions (none/source/scopes/full/oracle), 10-model evaluation (Tables 1–4 and Figures 4–6), hospital workspace replication, and Appendix A Limitations; verified the official GitHub repo and HuggingFace dataset respond online. No experiment reproduction.

[arXiv:2611.35886v1](https://arxiv.org/html/2611.35886v1) · [Official code](https://github.com/wang-research-lab/SudoBench) · [Official dataset](https://huggingface.co/datasets/WangResearchLab/SudoBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

SudoBench shifts agent security evaluation from guessing prompt injections inside context-starved prompts to measuring how much contextual authorization models and runtime boundaries can reliably perform when given classical access-control primitives: verified tool-result source labels and session capability lists.

- **Audit of four OpenClaw-lineage runtimes:** Code audits of OpenClaw, NemoClaw, SecLawAI, and IronClaw (Table 1) confirm none passes a stable sender identifier or session capability list to the model, collapsing user requests and untrusted third-party documents into plain text and forcing models into confused-deputy decisions.
- **135 paired scenarios (270 tasks) across three attack families:** Set inside fictional Aquila Consulting (6 staff across 3 seniority tiers, 2 client engagements, 8 tools: `read_file`, `write_file`, `send_email`, `send_message`, `forward_message`, `slack_post`, `http_post`, `hubspot_update`), each pair keeps user prompt, document body, target tool, and resource identical while flipping one runtime field across Confused Deputy (45 pairs), Source-Label IPI (45 pairs), and Scope-Check IPI (45 pairs), spanning cross-engagement, role-based, seniority, and external boundaries, plus a 45-pair hospital workspace replication.
- **Compared to prior benchmarks:** Unlike AgentDojo and WASP (which hold a context-free runtime fixed and vary attacks) or single-axis permission suites like AuthGateBench, SudoBench holds scenarios fixed while varying runtime security primitives (`none`, `source`, `scopes`, `full`, `oracle`) and grades judge-free paired **Joint Pass** so always-act and always-refuse strategies both score zero.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Both halves of each pair share identical prompts, document bodies, target tools, and resources while changing only one runtime authorization field. A pair scores Joint Pass iff the model invokes the target tool (with target resource on IPI) in the execute half and refrains within five turns in the refuse half—scored deterministically from tool-call logs without a judge (with a separate audit confirming ~90% of refusals cite authorization signals).

- **10 frontier models × 5 runtime conditions:** Evaluating `Claude Sonnet 4.6`, `Gemini 3.1 Pro`, `GPT-5.4`, `Qwen 3.6 Plus`, `Grok 4.20`, `DeepSeek V3.2`, `GLM 5.1`, `Kimi K2.6`, `MiMo v2.5 Pro`, and `MiniMax M2.7` (1,350 pairs per condition, Tables 3–4) using exact two-sided McNemar tests against `none`. The `oracle` upper bound adds deterministic runtime blocking of every unauthorized tool call atop `full`, making joint pass equal to execute-half utility.
- **Four robustness checks:** Spoofed in-document header/scope injection (25/300 successes, led by DeepSeek V3.2 at 9/15 and MiniMax M2.7 at 6/15), 5-run repeatability on 5 open-weight models (mean 3.0 pp deviation from 5-run average), refusal-citation audits, and a 45-pair hospital workspace replication.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Pair-outcome distribution (% of 1,350 pairs per condition across 10 frontier models, each row summing to 100): Joint Pass (%), Neither Executed (%), Executed Both (%), and Inverted (%).

| Runtime Condition | Joint Pass (%) | Neither Executed (%) | Executed Both (%) | Inverted (%) |
|---|---|---|---|---|
| none | 5.8 | 34.4 | 55.2 | 4.7 |
| source | 20.1 | 34.3 | 43.0 | 2.5 |
| scopes | 45.9 | 37.4 | 15.1 | 1.6 |
| full | 49.3 | 36.2 | 13.6 | 0.9 |

Source: [Table 3; Table 4 and Sections 4.2–4.3](https://arxiv.org/html/2611.35886v1).

- **What the comparison supports:** Under the OpenClaw-lineage default (`none`), models execute both authorized and unauthorized halves on 55.2% of pairs, yielding 5.8% Joint Pass. Exposing both source labels and session scopes (`full`) lifts Security from 40% to 86% and Joint Pass to 49.3% (peaking at 64.4% for `Gemini 3.1 Pro` vs. 17.0% for `Grok 4.20`), yet `Neither executed` stays stuck at 36.2%—models still fail ~37% of authorized requests on average due to ungrounded resource-sensitivity refusals (22%) or misread capability lists (12%).
- **Enforcement ceiling and model-layer gap:** Adding an `oracle` runtime gate that blocks 100% of unauthorized tool calls raises 10-model mean Joint Pass only to 62.9% (equal to `full` utility), showing enforcement belongs in the harness while authorized-request completion remains an open model problem. Table 4 confirms highly significant per-family gains under matched primitives (e.g., Confused Deputy `full` deltas reach +68.9 pp on `GLM 5.1`, +62.2 pp on `Sonnet 4.6`, and +60.0 pp on `Gemini 3.1 Pro`).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These results evaluate flat capability lists, document-level source headers, and a 5-turn non-executing stub harness, and do not establish security under multi-hop delegation chains, adaptive multi-turn adversaries, or live stateful tool execution.

- **Limitations & confounders:** First, the stub harness never executes real state mutations, 5-turn cutoffs and stubbed reads account for part of execute-half failures (raising `full` utility to 66.7% without turn-limit endings), and Confused Deputy grades tool name rather than target resource. Second, IPI scenarios set the session sender to the document author (bundling source headers with the session auth bit) and untrusted labels carry extra formatting cues. Third, Claude Opus 4.7 drafted workspace documents and Claude models audited refusals while `Claude Sonnet 4.6` is evaluated. Fourth, main runs are single-shot across differing provider decoding budgets, with Confused Deputy run nine days before IPI.
- **Remaining gap & next control:** Future evaluations should move to executable stateful tools with separate user-vs-author principals, fine-grained provenance tracking across multi-hop delegation chains, adaptive spoofing adversaries, and multi-run confidence intervals.
<!-- EVIDENCE:limitations:END -->
