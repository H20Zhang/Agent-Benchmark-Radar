# HealthOpsBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-03` · [Original source](https://arxiv.org/html/2612.06078v1)<br>
> **Gemini 4 Neon · Antigravity CLI — Combined Completion (%): 46.7%** (top combined (0.74 partial, 91.7% claims, 38.6% PA GUI)); **Claude Opus 5.5 · Claude Code — Combined Completion (%): 42.1%** (runner-up (top 0.75 partial, 51.9% FHIR referrals)); **GPT-6.2 Astra · Codex CLI — PA EHR-GUI Completion (%): 43.9%** (leader on 19 EHR-screen PA computer-use tasks (39.6% combined))<br>
> <sub>Table 1.2: HealthOpsBench full 40 outpatient neurology tasks (3 attempts/task, equal 4-workflow weight, xhigh reasoning, 1,800s cap) across 6 frontier models in native harnesses. <em>Small 40-task difficulty-selected neurology suite with coupled native CLI harnesses; full de-identified EHR environments are not publicly downloadable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](healthopsbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/healthopsbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-12-03` |
| **Core Focus** | Real-practice outpatient neurology administrative benchmark of 40 de-identified tasks across remote-desktop EHR screens and browser payer portal (19 prior-auth tasks, 50% weight), local claims files (12), and FHIR referrals (9), paired with a controlled EHR-screens vs. API computer-use ablation. |
| **Evaluation Facets** | `Desktop OS control` · `Web action execution` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Documents and corpora` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.06078v1) · [📊 Results JSON](../data/results/healthopsbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/a331e0edccaea8cf0abd5bd0d64e47f5b5d7f4aa) |
| **Related Benchmarks** | [OS-Omni](os-omni.en.md) · [OSWorld 2.0](osworld-2.en.md) · [OS-Marathon](os-marathon.en.md) · [MyPCBench](mypcbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/healthopsbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/healthopsbench-light.svg" />
  <img alt="HealthOpsBench primary-track score comparison chart (Combined Completion Rate (%))" src="../assets/charts/healthopsbench-light.svg" width="100%" />
</picture>

<sub>Combined Completion Rate (%) · 12 recorded entries · 6 backbone models · Best recorded: 46.7% (Antigravity CLI / Gemini 4 Neon) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/healthopsbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 sections and Appendices A–B of the primary paper (covering the 40 outpatient neurology task families in Table 1.1, 6-model combined and per-environment Table 1.2, healthcare benchmark comparison Table 2.1, evidence/output tables 3.1–3.3, the 19-task EHR-screen vs. API computer-use ablation Table 7.1, four worked cases, and scope/limitations), and verified the project page at kairosagents.ai/research/healthopsbench responds online. No independent experiment reproduction.

[arXiv:2612.06078v1](https://arxiv.org/html/2612.06078v1) · [Official project page](https://kairosagents.ai/research/healthopsbench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

HealthOpsBench measures **real-world healthcare administrative operations requiring cross-record evidence reconciliation and computer-use handoffs**, shifting medical agent evaluation from clinical Q&A to practice billing, prior authorizations, and referral intake while isolating EHR GUI manipulation via a controlled screen-vs-API ablation.

- **Measurement object & 40 real-practice tasks:** Built from de-identified records of working US outpatient neurology practices (Table 1.1), the benchmark spans four equally weighted administrative workflows (25% each in Combined): (1) **Fax prior authorizations (6 tasks)** and (2) **Payer-portal prior authorizations (13 tasks)**—together 19 tasks carrying **50%** of the combined score weight, where agents must navigate a reproduced remote-desktop EHR (demographics, visit notes, appointments, document-manager scans with realistic chart-loading delays, windows, and export dialogs) alongside `RxAccess`, a browser-based payer portal, to assemble packets, claim/submit determinations, and file proof back into the chart; (3) **Claim decisions (12 tasks)** over local filesystem exports including 55,000+-line remittance batches and 17,000+ staff billing notes; and (4) **Referral intakes (9 tasks)** via a FHIR-compatible MCP server. Deterministic graders inspect the final handoff deliverables and chart writebacks rather than free-form chat answers.
- **Compared to prior benchmarks:** Table 2.1 shows prior healthcare benchmarks focus on clinical reasoning or API-only workflows, whereas general enterprise/desktop suites such as [OSWorld 2.0](osworld-2.en.md), [WindowsWorld](windowsworld.en.md), and [DeepWork](deepwork.en.md) do not test clinical-administrative reconciliation across conflicting chart records (e.g., medication lists contradicting the latest clinician plan, or practice-level enrollment denials hidden inside 55K-line remittances). Section 7's **EHR-screens vs. API ablation** on the exact same 19 PA tasks cleanly separates GUI friction from domain reasoning errors.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

HealthOpsBench evaluates six frontier models across three independent attempts per task in their native harnesses, then holds instructions, forms, payer portal, and graders fixed while swapping EHR desktop screens for an equivalent list-and-read API.

- **Evaluation protocol & compute caps:** Each model executes 3 attempts per task (120 runs/model) at `xhigh` reasoning effort with a 1,800-second limit and external browsing disabled: `Gemini 4 Neon` (`Antigravity CLI 1.5.16`), `Claude Opus 5.5` and `DeepSeek V4.1 Flash` (`Claude Code 2.1.308`), `GPT-6.2 Astra` (`Codex CLI 0.169.0`), `GPT-6 Luna` (`Codex CLI 0.163.0`), and `Grok 4.7` (`Grok Build`). PA workstations provide 2 CPUs, 2 GB RAM, desktop interaction, screenshots, PDF utilities, and export/import folders alongside shell/code tools.
- **Controlled computer-use ablation (Sec. 7):** Five models repeat all 19 PA tasks (3 attempts/task = 57 runs/model, 285 total) with chart access switched from remote-desktop EHR screens to FHIR-backed list-and-read APIs exposing only the structured fields visible on screen (no full-text search, preserving missing values and conflicting notes), isolating GUI execution loss directly.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1.2: HealthOpsBench full 40 US outpatient neurology administrative tasks (3 attempts/task = 120 runs/model, xhigh reasoning effort, 1,800s cap, four workflows equally weighted in Combined): reports Combined Completion (%) and mean partial credit (0–1), alongside 19 remote-desktop EHR/payer-portal prior-authorization computer-use tasks (PA GUI, 50% combined weight), 12 file-based claims, and 9 FHIR referrals (%).

| Model | Combined (%) | Combined Partial (0–1) | PA Computer-Use (19, %) | Claims Files (12, %) | FHIR Referrals (9, %) |
|---|---|---|---|---|---|
| Gemini 4 Neon | 46.7 | 0.74 | 38.6 | 91.7 | 29.6 |
| Claude Opus 5.5 | 42.1 | 0.75 | 24.6 | 80.6 | 51.9 |
| GPT-6.2 Astra | 39.6 | 0.70 | 43.9 | 50.0 | 44.4 |
| DeepSeek V4.1 Flash | 23.8 | 0.38 | 1.8 | 55.6 | 37.0 |
| GPT-6 Luna | 22.2 | 0.50 | 0.0 | 66.7 | 22.2 |
| Grok 4.7 | 21.3 | 0.33 | 0.0 | 44.4 | 40.7 |

Table 1.2 reveals both an unsolved frontier (<50%) and sharp cross-interface specialization: no single model leads across all environments. `Gemini 4 Neon` achieves the top combined completion rate (**46.7%**, dominating file claims at 91.7%), `Claude Opus 5.5` places second (42.1%, leading FHIR referrals at 51.9% and highest combined partial credit **0.75**), and `GPT-6.2 Astra` leads the 19 remote-desktop EHR/payer-portal computer-use tasks at **43.9%** (0.79 partial), whereas `DeepSeek V4.1 Flash` (1.8%), `GPT-6 Luna` (0.0%), and `Grok 4.7` (0.0%) nearly collapse on EHR screens. Table 7.1's computer-use ablation explains why: swapping EHR screens for the API lifts total completions across five models from 61/285 to 103/285—`GPT-6 Luna` and `Grok 4.7` jump from 0/57 to 12/57 each (partial credit 0.31→0.55 and 0.08→0.65) and `Gemini 4 Neon` rises from 22/57 to 32/57 (56.1%). Even without GUI friction, however, the best API completion rate tops out at **56.1%** (and fax PA stays at 6/90), confirming deep administrative-reasoning failures beyond screen operation.

[arXiv:2612.06078v1](https://arxiv.org/html/2612.06078v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

HealthOpsBench grounds administrative computer-use evaluation in genuine de-identified clinical-operations records and a clean screen-vs-API ablation, yet small difficulty-selected sample sizes, coupled harnesses, and private environments limit external generalization.

- **Limitations & confounders:** First, the suite contains 40 difficulty-selected outpatient neurology cases (with only 6 fax PA and 9 referral tasks), so equal workflow weighting amplifies small-sample variance and does not reflect natural clinic case mix. Second, models run in distinct native harnesses (`Antigravity CLI`, `Claude Code`, `Codex CLI` across two versions 0.169.0 vs. 0.163.0, and `Grok Build`), and the main environments confound interface type with workflow/rubric differences (only Sec. 7 isolates GUI access). Third, portal determinations and physician replies are scenario responses, so benchmark completion does not establish real payer reimbursement, staff time savings, or clinical deployment readiness. Fourth, only four worked case pages are published online; the full de-identified EHR environments and grading harness are not publicly downloadable.
- **Remaining gap & next control:** Multi-specialty coverage, multi-day asynchronous follow-ups, and HIPAA privacy/authorization safety boundaries remain unmeasured. Next controls should run all backbones under a single shared computer-use harness, expand beyond neurology to representative multi-specialty queues, and release a synthetic open-reproducible EHR sandbox for independent evaluation.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.06078v1](https://arxiv.org/html/2612.06078v1) · [Official Project Page](https://kairosagents.ai/research/healthopsbench)
