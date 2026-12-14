# τ²-Bench: Dual-Control Dec-POMDP Conversational Tool-Use Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-06-09` · [Original source](https://arxiv.org/html/2506.07982)<br>
> **Claude-3.7-Sonnet — 3-Domain Avg pass^1: 61.77%** (Retail 72.1% / Airline 64.2% / Telecom 49.0%); **o4-mini — Telecom Dual-Control pass^1: 50.2%** (best launch Telecom (3-domain avg 56.87%)); **GPT-4.1 — 3-Domain Avg pass^1: 54.67%** (Retail 74.0% / Airline 56.0% / Telecom 34.0%)<br>
> <sub>Paper Section 4.2 & Figure 3 (v0.1.3, gpt-4.1-2025-04-14 user simulator, 4 trials), 3-domain avg and dual-control Telecom pass^1 (%) across the 4 launch models. <em>Freezes the June 2025 launch baseline; subsequent live taubench.com v1.0.1 Standard runs (gpt-5.2 user sim) reach 87.91% 3-domain avg (Qwen3.5-397B-A17B) and 55.15% on the 2026 Banking Knowledge (AllTools) track, tracked in data/results/tau2-bench.json.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](tau2-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/tau2-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2025-06-09` |
| **Core Focus** | Generalizes τ-bench to dual-control Dec-POMDP environments where both agent and user execute tools over shared state (Telecom: 114 tasks sampled from 2,285 compositional tasks, 13 agent + 30 user tools), pairs audited Retail (115) & Airline (50) domains, and tracks live 2026 Standard 3-domain plus Banking Knowledge leaderboards. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Multi-step API composition` · `Conversation and long histories` · `Documents and corpora` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2506.07982) · [💻 Code](https://github.com/sierra-research/tau2-bench) · [🏆 Leaderboard](https://taubench.com/) · [📊 Results JSON](../data/results/tau2-bench.json) · [📚 Citations: 889](https://www.semanticscholar.org/paper/91c12fc38719eae97e812c6d59a37de5de288c75) |
| **Related Benchmarks** | [τ-Knowledge](tau-knowledge.en.md) · [Context2Agent Bench](context2agent-bench.en.md) · [τ-bench](tau-bench.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tau2-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tau2-bench-light.svg" />
  <img alt="τ²-Bench primary-track score comparison chart (3-Domain Avg pass^1 (%))" src="../assets/charts/tau2-bench-light.svg" width="100%" />
</picture>

<sub>3-Domain Avg pass^1 (%) · 45 recorded entries · 35 backbone models · Best recorded: 87.91% (Standard (thinking) / Qwen3.5-397B-A17B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/tau2-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper Dec-POMDP formalization, Telecom compositional task generator, Appendix B v1 audit, and Sections 4.2–4.3, and pulled all 46 live submissions from Sierra's official S3 leaderboard (taubench.com) covering 2026 Standard v1.0.1 3-domain and Banking Knowledge tracks. No experiment reproduction.

[arXiv:2506.07982](https://arxiv.org/html/2506.07982) · [Official Live Leaderboard v1.0.1 (2026-12-05)](https://taubench.com/) · [Official code](https://github.com/sierra-research/tau2-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Sierra Research's τ²-Bench represents a generational leap over τ-bench by generalizing conversational tool evaluation into a **Dual-Control Dec-POMDP**, where both the AI agent and the simulated human user actively invoke tools that mutate shared world state.

- **Dual-control Telecom domain & compositional generator:** The new technical-support domain covers 3 user intents (`service_issue`, `mobile_data_issue`, `mms_issue`) across 114 tasks sampled from a 2,285-task programmatic generator. Agents operate 13 backend CRM tools (6 write, 7 read), while the simulated user operates **30 mock smartphone tools** (15 write, 15 read—airplane mode, APN reset, SIM/signal inspection), forcing agents to diagnose hidden device states and coach users step by step.
- **Audited v1 domains & tool-coupled user simulator:** Appendix B audits and patches specification and implementation bugs in v1 Retail (115 tasks) and Airline (50 tasks); coupling the user simulator to grounded phone tools sharply reduces free-form simulator hallucinations (Appendix E.3 finds all 8 annotated Telecom simulator errors were premature `###TRANSFER###` emissions).
- **Compared to τ-bench & 2026 v1.0.1 live evolution:** Relative to single-control τ-bench, Sierra standardized the official `taubench.com` leaderboard around a fixed `gpt-5.2` low-reasoning user simulator and introduced the high-difficulty **`banking_knowledge`** expansion (`AllTools` retrieval, re-graded 2026-07-15 under `v1.0.1`).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The June 2025 paper evaluated 4 launch models (`GPT-4.1`, `GPT-4.1-mini`, `o4-mini`, `Claude-3.7-Sonnet`) using `gpt-4.1-2025-04-14` as user simulator (4 trials, temperature 0); the live official leaderboard (`https://taubench.com/`) now hosts 46 submissions spanning `v0.1.3` and `v1.0.1`.

- **Strict four-track protocol isolation:** Because legacy `v0.1.3` entries mixed `gpt-4.1`, `gpt-5`, self-model simulators, and custom prompt addenda, we isolate them in a Legacy archive track. The primary track contains strictly the 8 complete 2026 Standard `v1.0.1` 3-domain runs (`gpt-5.2` low-reasoning user sim, 4 trials, Seed 300, unmodified prompts), while 2026 `banking_knowledge` (`AllTools`) and original June 2025 Telecom baselines each occupy dedicated tracks.
- **Coordination bottleneck ablation:** Contrasting dual-control mode against a no-user oracle mode (handing user tools directly to the agent) proves that communication and user-guidance coordination alone accounts for >20 points of accuracy loss.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official taubench.com 2026 Standard v1.0.1 track (unified gpt-5.2 low-reasoning user simulator, 4 trials, Seed 300): Retail, Airline, Telecom, and 3-Domain Avg pass^1 (%) across all 8 complete runs.

| System / Model | Retail pass^1 (%) | Airline pass^1 (%) | Telecom pass^1 (%) | 3-Domain Avg (%) |
|---|---|---|---|---|
| Qwen3.5-397B-A17B | 84.43 | 81.50 | 97.81 | 87.91 |
| Claude Opus 4.5 | 79.61 | 84.00 | 92.32 | 85.31 |
| GPT-5.2 (reasoning) | 81.58 | 83.00 | 89.69 | 84.76 |
| Gemini 3 Flash | 76.75 | 82.50 | 91.23 | 83.49 |
| Gemini 3 Pro | 75.88 | 80.50 | 91.01 | 82.46 |
| GLM-5 | 73.68 | 82.50 | 86.84 | 81.01 |
| Claude Sonnet 4.5 | 72.37 | 72.00 | 84.87 | 76.41 |
| GPT-5.2 (no reasoning) | 75.00 | 52.50 | 57.24 | 61.58 |

Source: [Official Live Leaderboard v1.0.1 Standard (checked 2026-12-05)](https://taubench.com/).

- **What the comparison supports:** At launch (June 2025), dual-control Telecom sharply exposed agent limits—`o4-mini` reached **50.2%**, `Claude-3.7-Sonnet` **49.0%**, and `GPT-4.1` plunged to **34.0%** (half its 74.0% Retail score). By early 2026 under the standardized `v1.0.1` 3-domain protocol, reasoning models pushed averages into 81%–88% saturation: **`Qwen3.5-397B-A17B` (thinking) leads at 87.91%** (Telecom **97.81%**, Retail 84.43%, Airline 81.50%), followed by `Claude Opus 4.5` (**85.31%**), `GPT-5.2` (**84.76%**), `Gemini 3 Flash` (**83.49%**), `Gemini 3 Pro` (**82.46%**), and `GLM-5` (**81.01%**). Disabling reasoning drops `GPT-5.2` by 23.2 points to **61.58%**.
- **Where headroom remains (`pass^4` & 2026 Banking Knowledge):** Multi-trial consistency remains fragile—even leader `Qwen3.5-397B-A17B` drops to **59.65% Retail `pass^4`** (`Claude Opus 4.5` and `GPT-5.2`: **51.75%**). Moreover, on Sierra's 2026 `banking_knowledge` (`AllTools`) expansion, frontier models remain squarely in the 40%–55% regime: **`Qwen 3.8 Max` 55.15%** (`pass^4` 35.05%), `Claude Opus 5` **48.71%**, `Grok 4.5` **47.94%**, `GPT-5.6-sol` **46.91%**, and `GPT-5.5` **44.59%** (custom-retrieval scaffold `PrincipledMachines Cortex 0.1` reaches 73.20% on 2026-10-20 under a non-standard retriever).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

τ²-Bench sets the methodological bar for collaborative conversational tool agents, yet protocol evolution and core-domain saturation require careful interpretation.

- **Limitations & confounders:** First, **3-domain `pass^1` saturation**—frontier reasoning models now hit 90%–98% on Telecom, shifting discriminative signal onto `pass^4` consistency and the 2026 `banking_knowledge` track. Second, **cross-version incompatibility**—legacy `v0.1.3` vendor self-reports altered prompts or user simulators and cannot be merged with `v1.0.1` Standard runs. Third, **dual-control scope** (Section 5)—user-side tools are implemented only in Telecom, leaving Retail and Airline single-control.
- **Remaining gap & next control:** Extending dual-control user tools to high-stakes regulated workflows while separating retrieval-scaffold engineering from base-model competence on `banking_knowledge` remains the critical next frontier.
<!-- EVIDENCE:limitations:END -->
