# MyPCBench: Personally Intelligent Desktop Computer-Use Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-06-15` · [Original source](https://arxiv.org/html/2606.16748v1)<br>
> **Claude Opus 4.6 (computer+bash) — Perfect task rate: 55.4%** (sole model above 50% (81.8% rubric, 3.61 eff.)); **GPT-5.5 (computer+bash) — Perfect task rate: 29.3%** (best non-Claude (54.1% rubric)); **Qwen 3.5 35B-A3B (computer+bash) — Perfect task rate: 7.6%** (best open-weight (10.3% cua-only))<br>
> <sub>Table 2, MyPCBench 184 personalized desktop tasks (computer+bash, 100-turn cap, Gemini 3.1 Flash-Lite rubric judge) across 6 closed and open-weight models. <em>Single fictional persona (Michael Scott) risks parametric canon priors, Claude uniquely exposes str_replace_based_edit_tool, and scoring relies on a single Gemini rubric judge.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mypcbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mypcbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-06-15` |
| **Core Focus** | Tests computer-use agents as personal assistants inside a reproducible Ubuntu desktop populated with 17 pre-logged-in Next.js consumer web clones and ~42,000 cross-app consistent persona records across 184 OpenClaw-derived tasks with rubric and Trajectory Efficiency grading. |
| **Evaluation Facets** | `Desktop OS control` · `Web action execution` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Web and live search` · `Databases and tables` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.16748v1) · [💻 Code](https://github.com/ljang0/MyPCBench) · [📦 Data](https://huggingface.co/datasets/ljang0/mypcbench-qemu-baseline) · [🌐 Project](https://mypcbench.com) · [📊 Results JSON](../data/results/mypcbench.json) · [📚 Citations: 14](https://www.semanticscholar.org/paper/c7319bf318f09a0e7a429e98045856e240b25bc5) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [OS-Omni](os-omni.en.md) · [OS-Marathon](os-marathon.en.md) · [HealthOpsBench](healthopsbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mypcbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mypcbench-light.svg" />
  <img alt="MyPCBench primary-track score comparison chart (Perfect Task Rate (%))" src="../assets/charts/mypcbench-light.svg" width="100%" />
</picture>

<sub>Perfect Task Rate (%) · 10 recorded entries · 5 backbone models · Best recorded: 55.4% (CUA + Bash / Claude Opus 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mypcbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper 17-app cross-consistent seeding pipeline, 184-task author QA, computer+bash vs cua-only ablations, Tables 1–10, and failure taxonomy; verified the official site, GitHub repo, and HuggingFace VM image respond online. No experiment reproduction.

[arXiv:2606.16748v1](https://arxiv.org/html/2606.16748v1) · [Official code](https://github.com/ljang0/MyPCBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with impersonal blank-slate desktop VMs such as OSWorld, MyPCBench shifts desktop agent evaluation to a lived-in personal computer filled with logged-in consumer accounts and consistent cross-app life history, testing personal intelligence where context lives inside the OS rather than in a pre-injected prompt profile.

- **17 full-stack web clones & ~42K cross-consistent records:** Packaged as a resettable Ubuntu 24.04 QEMU/KVM Docker image, MyPCBench hosts 17 Next.js consumer clones (Gringotts/Chase, HooliMail/Gmail, HooliCalendar, HooliChat/WhatsApp, HooliWork/Slack, HangryDash/DoorDash, eTaxi/Uber, TableFind/OpenTable, HooliShop/Amazon, Dinoco/Delta, SpeedTax, BatBucks, OddsMarket, etc.), LibreOffice, and Firefox with 10,746 page-history entries and 35 bookmarks. Across 226 SQLite tables (~42,000 rows including 1,812 bank transactions, 2,398 emails, 2,526 chats, and 679 calendar events), every event for canonical persona Michael Scott is cross-app consistent and dynamically linked at runtime.
- **184 community-grounded tasks across six behavioral types:** Curated from 2,749 real OpenClaw Discord requests and verified end-to-end by at least two authors on the live VM, the 184 tasks (68% multi-app, 40% spanning ≥2 SimilarWeb categories) probe bounded action (35%), multi-step orchestration (26%), cross-source reconciliation (14%), aggregation & reporting (12%), personal lookup (7%), and implicit pattern inference (6%).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Each model runs via its provider's CUA harness over an OSWorld-compatible HTTP control API (port 5000) from a clean QEMU snapshot per task, capped at 100 LLM turns in a single canonical run.

- **Dual-tool surface & ablation:** Table 2 enables `computer + bash` across six closed- and open-weight models (note Claude natively exposes `str_replace_based_edit_tool` and `triple_click`); Appendix Table 5 ablates `cua-only` vs `cua+bash` for OpenAI and Qwen models.
- **Rubric scoring & Trajectory Efficiency:** Graded by `gemini-3.1-flash-lite-preview` over author-audited step-level visual rubrics (Odysseys schema), reporting strict `Perfect` completion (all rubrics passed), partial `Rubric score`, and `Traj. Eff.` (rubric points per step).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (MyPCBench full 184 tasks, computer + bash surface, 100-turn LLM budget, gemini-3.1-flash-lite-preview rubric judge, single canonical run per task).

| Model | Perfect (%) | Rubric Score (%) | Avg Steps | Traj. Eff. (%) |
|---|---|---|---|---|
| Claude Opus 4.6 | 55.4 | 81.8 | 46.5 | 3.61 |
| Claude Sonnet 4.6 | 39.1 | 65.4 | 45.8 | 3.03 |
| GPT-5.5 | 29.3 | 54.1 | 45.8 | 1.45 |
| GPT-5.4 mini | 19.0 | 48.8 | 43.7 | 1.65 |
| Qwen 3.5 35B-A3B | 7.6 | 42.5 | 66.0 | 1.41 |
| Qwen 3.5 9B | 2.7 | 7.0 | 69.2 | 0.65 |

Source: [Table 2, Table 5, Table 7, and Table 8](https://arxiv.org/html/2606.16748v1).

- **What the comparison supports:** `Claude Opus 4.6` is the only model above 50% Perfect (55.4% Perfect, 81.8% Rubric, 3.61 Traj. Eff.), outpacing `Claude Sonnet 4.6` (39.1%) by 1.4× and nearly doubling `GPT-5.5` (29.3%). Open-weight models lag sharply (`Qwen 3.5 35B-A3B` 7.6%; `9B` 2.7%). Scaling from 1 app to 7+ apps (Table 7) drops Opus from 66% to 36% Perfect, while GPT-5.5 plunges to 4.5% and GPT-5.4 mini and both Qwen models drop to 0%.
- **Tool surface & failure modes:** Table 5 shows `bash` lifts GPT-5.5 Perfect rate by +5.4 points (23.9% → 29.3%) yet causes `Qwen 3.5 9B` to collapse from 20.2% to 7.0% rubric score under dual-tool formatting. Across trajectories (Table 8), premature `DONE` (354 hits) and skipped required apps (323 hits) dominate failures, with GPT-5.5 relying on bash for 51.9% of actions yet often halting before visible UI side effects finalize.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MyPCBench introduces a highly realistic personalized desktop testbed, though persona choice, asymmetric provider tools, and judge dependence bound generalization.

- **Limitations & confounders:** First, grounding the entire VM in a famous sitcom character (Michael Scott from *The Office*) risks parametric canon priors aiding social-network or preference lookups. Second, action surfaces are provider-native (`str_replace_based_edit_tool` is Claude-only), making comparisons system-level. Third, single-run rollouts rely solely on one VLM rubric judge (`gemini-3.1-flash-lite-preview`) over screenshots rather than leveraging deterministic checks against the underlying 226 SQLite tables.
- **Remaining gap & next control:** Future releases should instantiate novel non-fictional personas via the deterministic generator, pair screenshot rubrics with deterministic SQLite/filesystem state assertions and multi-judge panels, and add privacy-boundary and multi-day continual-state personal workflows.
<!-- EVIDENCE:limitations:END -->
