# WorkArena: enterprise SaaS web-agent benchmark & BrowserGym

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-03-12` · [Original source](https://arxiv.org/html/2403.07718)<br>
> **BrowserGym GenericAgent / GPT-4o — WorkArena L1 SR: 42.7% (±1.5)** (best AXTree-only); **BrowserGym GenericAgent / GPT-4o-V — WorkArena L1 SR: 41.8% (±1.7)** (multimodal screenshot + AXTree)<br>
> <sub>Table 2, WorkArena L1 across all 33 task templates x 10 seeds (330 episodes, 15-step cap, BrowserGym `bid` action space with stratified bootstrap SE). <em>Later BrowserGym highs of 79.1% (GPT-5) and 90.3% (IpaziaHPA / Gemini 3 Flash) relaxed max_steps from 15 to 30 (`followed_evaluation_protocol=No`) and must be separated from strict 15-step runs.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](workarena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/workarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · ↗ Transition · `2024-03-12` |
| **Core Focus** | Enterprise SaaS web-agent benchmark on live ServiceNow instances comprising 33 atomic knowledge-work task templates (~19,912 instances) across forms, list filtering/sorting, dashboards, knowledge bases, and service catalogs, introduced alongside BrowserGym. |
| **Evaluation Facets** | `Web action execution` · `Environment state verification` · `Web and live search` · `Multimodal and GUI` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2403.07718) · [💻 Code](https://github.com/ServiceNow/WorkArena) · [🌐 Project](https://servicenow.github.io/WorkArena/) · [🏆 Leaderboard](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard) · [📊 Results JSON](../data/results/workarena.json) · [📚 Citations: 499](https://www.semanticscholar.org/paper/fa96417f8766568ba570088513940bbf14e3b356) |
| **Related Benchmarks** | [WorkArena++](workarena-plus-plus.en.md) · [WebArena](webarena.en.md) · [VisualWebArena](visualwebarena.en.md) · [DeepWork](deepwork.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/workarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/workarena-light.svg" />
  <img alt="WorkArena primary-track score comparison chart (Success Rate (%))" src="../assets/charts/workarena-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 12 recorded entries · 11 backbone models · Best recorded: 63.3% (GenericAgent / Claude Sonnet 4) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/workarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the ICML 2024 paper ServiceNow task design, BrowserGym framework, Tables 1–6, and Appendices A–B; verified the official GitHub repo and HuggingFace BrowserGym live leaderboard (2026-12-05). No experiment reproduction.

[arXiv:2403.07718v5](https://arxiv.org/html/2403.07718) · [Official code](https://github.com/ServiceNow/WorkArena) · [BrowserGym Leaderboard (2026-12-05)](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

WorkArena (Drouin et al., ICML 2024) brings web-agent benchmarking into live enterprise SaaS software via **33 atomic knowledge-work tasks** on ServiceNow Personal Developer Instances—12 list filtering/sorting, 5 form creation, 9 service catalog ordering, 4 dashboard chart reading, 2 menu/impersonation, and 1 knowledge-base QA task—instantiating **19,912 parameterized episodes** with Playwright oracles and programmatic backend checks.

- **Enterprise UI density & BrowserGym:** Unlike consumer web apps, enterprise SaaS exposes sprawling accessibility trees, nested tabs, autocomplete widgets, date pickers, and multi-clause filter builders. Simultaneously, **BrowserGym** unified MiniWoB++, WebArena, VisualWebArena, and WorkArena under one Gymnasium observation/action/chat API.
- **Compared to prior benchmarks:** Extending WebArena into white-collar enterprise software, WorkArena made complex SaaS manipulation measurable while its explicit single-task (L1) instructions directly motivated the compositional planning successor **WorkArena++ (L2/L3)**.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Step budget is the single most consequential protocol boundary on WorkArena L1.

- **Strict 15-step protocol:** Each of the 33 tasks runs across 10 seeds (330 episodes) with 1,000-sample stratified bootstrap standard errors and a **15-step episode cap**. Because Table 6 shows human-coded Playwright oracles already require 16–47 actions on several FilterList and Form tasks, single-action 15-step budgets tightly bottleneck multi-field enterprise tasks.
- **Mandatory track separation on BrowserGym:** The official BrowserGym Leaderboard flags `followed_evaluation_protocol=Yes` vs. `No`: under strict 15 steps, `GenericAgent / Claude 4 Sonnet` leads at **63.3%** (±2.7), followed by `GPT-5-mini` (60.6%) and `o1-mini` (56.7%); doubling `max_steps` from 15 to 30 (`No`) jumps `GenericAgent / GPT-5` to **79.1%** and `IpaziaHPA / Gemini 3 Flash` to **90.3%**—requiring strict separation across result tracks.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Success rate (%) on WorkArena (L1) across 33 atomic tasks x 10 seeds (15-step cap, unified BrowserGym `bid` action space), broken down across 7 enterprise UI categories.

| Task Category (# tasks) | GPT-4o (%) | GPT-4o-V (%) | GPT-3.5 (%) | Llama3 (%) |
|---|---|---|---|---|
| WorkArena Overall (33) | 42.7 | 41.8 | 6.1 | 17.9 |
| Dashboard (4) | 62.5 | 72.5 | 20.0 | 37.5 |
| Form (5) | 40.0 | 34.0 | 2.0 | 32.0 |
| Knowledge (1) | 80.0 | 70.0 | 0.0 | 30.0 |
| List-filter (6) | 0.0 | 0.0 | 0.0 | 0.0 |
| List-sort (6) | 10.0 | 13.3 | 8.3 | 1.7 |
| Menu (2) | 60.0 | 90.0 | 5.0 | 0.0 |
| Service catalog (9) | 77.8 | 65.6 | 5.6 | 26.7 |

Source: [Table 2 (Section 5.3)](https://arxiv.org/html/2403.07718).

- **Category bottlenecks at launch:** Table 2 shows `GPT-4o` handling Knowledge (80.0%) and Service catalog (77.8%) reasonably well yet scoring **0.0%** across all 6 **List-filter** tasks and only 10.0%–13.3% on List-sort, pulling overall SR to **42.7%**. Adding vision (`GPT-4o-V`) boosted visual Dashboard (72.5% vs. 62.5%) and Menu (90.0% vs. 60.0%) tasks while slightly trailing on Forms (34.0% vs. 40.0%).
- **2025–2026 BrowserGym trajectory:** Under strict 15 steps, scores climbed to **63.3%** (`Claude 4 Sonnet`), **60.6%** (`GPT-5-mini`), **51.5%** (fine-tuned `A3-Qwen3.5-9B`), and **50.9%** (`GPT-oss-120b`). Under 30 steps, `IpaziaHPA / Gemini 3 Flash` reached **90.3%**, signaling that atomic SaaS UI manipulation is largely solved when step budgets match task length.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

WorkArena L1 effectively tests atomic enterprise UI manipulation, but leaves multi-step planning, quantitative reasoning, and cross-application workflows unmeasured.

- **Limitations & confounders:** First, explicit self-contained prompts supply every field value upfront, omitting retrieval-grounded decision-making and implicit company procedures. Second, evaluation depends on cloud ServiceNow PDIs subject to latency and platform updates. Third, the 15-step cap is shorter than several Playwright oracles (16–47 steps), confounding single-action step efficiency with UI competence. Fourth, tasks stay inside one SaaS product without safety/adversarial tests.
- **Remaining gap & next coordinate:** Advance to **WorkArena++ (L2/L3)** for compositional enterprise planning and protocol reasoning, and to **OSWorld-Verified** / **WindowsAgentArena** for cross-application desktop workflows.
<!-- EVIDENCE:limitations:END -->
