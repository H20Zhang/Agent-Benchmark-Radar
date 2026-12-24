# CMO-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-14 (v3: 2026-12-16)` · [Original source](https://arxiv.org/html/2612.22656v3)<br>
> **Gemini-4-Carbon (Antigravity) — Overall Judgment Score (0-1): 0.2257** (rank 1 of 13 systems (leads 4/6 domains, $552 spend vs. 0.9913 Oracle)); **Qwen4-Max (Pi) — Overall Judgment Score (0-1): 0.1792** (top cost-efficiency contender ($69 full spend; behind Gemini-4-Neon 0.1959 and Claude-Opus-5.5 0.1892))<br>
> <sub>Tables 4 & 8: Overall commercial judgment score (0–1, higher is better, 3,352 binary criteria) for 13 model-harness systems across 160 offline Harbor marketing workflow tasks. <em>Systems pair models with 4 distinct harnesses without a same-harness matrix, and all 3,352 binary criteria use a single DeepSeek-V4.1-flash judge.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](cmo-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/cmo-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-14` |
| **Core Focus** | Full-campaign-lifecycle marketing workflow benchmark comprising 160 practitioner-authored tasks across 6 domains, 2,106 sanitized enterprise files (14 formats), and 3,352 binary criteria in offline Harbor containers, exposing a stark 99.4% delivery-gate vs. 0.1272–0.2257 commercial judgment gap across 13 frontier agent systems. |
| **Evaluation Facets** | `Enterprise workflows and CRM` · `Workplace automation` · `Documents and corpora` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.22656v3) · [💻 Code](https://github.com/Noumena-Marketing-AI/noumena-evaluation) · [📦 Data](https://huggingface.co/datasets/Noumena-AI/CMO-Bench) · [📊 Results JSON](../data/results/cmo-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/eb4c27c4ce87bcaf77f7215c1c68f3ce562bf638) |
| **Related Benchmarks** | [FrontierCowork](frontiercowork.en.md) · [Context2Agent Bench](context2agent-bench.en.md) · [TheAgentCompany](theagentcompany.en.md) · [CoworkerBench](coworkerbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cmo-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cmo-bench-light.svg" />
  <img alt="CMO-Bench primary-track score comparison chart (Overall Judgment Score (0-1))" src="../assets/charts/cmo-bench-light.svg" width="100%" />
</picture>

<sub>Overall Judgment Score (0-1) · 13 recorded entries · 13 backbone models · Best recorded: 0.2257 (Antigravity v1.5.15 / Gemini 4 Carbon) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/cmo-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading Scope

Read all 7 sections and all experimental tables of the Noumena AI, NUAA, SJTU, Tsinghua University, and HKUST primary paper (v3)—covering the 6 marketing work domains and 18 lifecycle scenarios (Tables 2 and 5), 4 offline agent harnesses and 13 evaluated systems (Table 3), 160-task overall and domain leaderboard (Table 4), full-suite API cost, delivery-gate pass rate, and workspace-size sensitivity (Table 8), five-class failure taxonomy over 36,402 failed criteria, expert Oracle baseline, and reliability diagnostics—and verified that the official GitHub repo, HuggingFace dataset, and website are live; did not independently rerun container executions.

[arXiv:2612.22656v3](https://arxiv.org/html/2612.22656v3) · [GitHub main (checked 2026-12-21)](https://github.com/Noumena-Marketing-AI/noumena-evaluation) · [HuggingFace main (checked 2026-12-21)](https://huggingface.co/datasets/Noumena-AI/CMO-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What It Measures and How It Is Built

CMO-Bench (Chief Marketing Officer Benchmark) measures **end-to-end commercial judgment and multi-format deliverable generation across the full marketing campaign lifecycle**, testing whether file-workspace agents can transform heterogeneous enterprise spreadsheets, campaign logs, and brand briefs into quantitatively reconciled, strategically sound marketing plans and post-campaign reviews.

- **160 Practitioner Tasks, 2,106 Sanitized Files & 3,352 Binary Criteria**: Authored by senior marketing practitioners around realistic business triggers, the suite spans 6 functional domains and 18 scenarios across campaign stages (94 Pre-campaign, 31 In-campaign, 35 Post-campaign) and platform markets (80 China tasks on rednote/Douyin, 50 International tasks across YouTube, Meta, X, Shopee, TikTok, LinkedIn, etc., and 30 Cross-Platform tasks). Workspaces package 2,106 sanitized enterprise files spanning 14 formats (`.xlsx`, `.csv`, `.pptx`, `.pdf`, `.docx`, images, etc.) evaluated against 3,352 binary rubric criteria (combining hard deliverable gates with substantive commercial checks; Cronbach $\alpha = 0.945$, median item-rest $r = 0.352$).
- **Delta Over Prior Benchmarks**: Compared with general workplace, office-task, or software-workflow benchmarks such as [TheAgentCompany](theagentcompany.en.md), [WorkBench](workbench.en.md), and [CoWorkerBench](coworkerbench.en.md), CMO-Bench targets executive-grade marketing judgment—numerical tie-outs, channel pacing math, operational compliance, and brand positioning—separating surface-level deliverable production (99.4% gate pass) from genuine commercial correctness (0.1272–0.2257 scores).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation Protocol and Comparability

The benchmark runs 13 model-harness systems across all 160 tasks in offline Harbor containers (2,080 pass@1 runs total) under fixed compute budgets, timeout ceilings, and unified binary rubric verification.

- **4 Agent Harnesses & 13 Frontier Systems**: Models run inside their native or primary coding/workflow harnesses: `Antigravity v1.5.15` (`Gemini-4-Carbon`, `Gemini-4-Neon`), `Claude Code v2.1.330` (`Claude-Opus-5.5`, `Claude-Sonnet-5.5`), `Codex v0.171.0` (`GPT-6.1-sol`, `GPT-6.2-Astra`, `GPT-6.2-sol`), and `Pi v0.73.1` (`Qwen4-Max`, `MiniMax-M4`, `GLM-5.4`, `Kimi-K3.1-pro`, `DeepSeek-V4.1-flash`, `Grok-4.7`). Each run executes inside an isolated, no-network Harbor sandbox (4 vCPU, 8 GiB RAM, timeout up to 14,400 s).
- **Binary Rubric Judging & Expert Oracle**: Outputs must first clear strict delivery gates (otherwise receiving zero) before `DeepSeek-V4.1-flash` (max effort) evaluates all 3,352 binary criteria to compute the unweighted task macro-average (0–1 scale). The paper anchors results against a human practitioner Oracle (**0.9913**), reports full-suite API list-price costs (Table 8), and stratifies performance by workspace size ($<15$ vs. $\ge 15$ files).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Primary Evidence

Tables 4 and 8: Overall commercial judgment score (0–1, unweighted macro-average over 3,352 binary criteria, higher is better), six work-domain means, and estimated full-suite API cost (USD) for all 13 model-harness systems across the 160 anchored CMO-Bench tasks (offline Harbor containers, pass@1).

| System | Overall (0–1) | Insight & Strategies | Media Planning | Influencer Marketing | Content Creation | Media Operations | Measurement & Review | Full Cost ($) |
|---|---|---|---|---|---|---|---|---|
| Gemini-4-Carbon (Antigravity) | 0.2257 | 0.216 | 0.193 | 0.235 | 0.225 | 0.227 | 0.259 | $552 |
| Gemini-4-Neon (Antigravity) | 0.1959 | 0.174 | 0.167 | 0.240 | 0.175 | 0.180 | 0.238 | $332 |
| Claude-Opus-5.5 (Claude Code) | 0.1892 | 0.174 | 0.204 | 0.159 | 0.175 | 0.167 | 0.239 | $294 |
| Qwen4-Max (Pi) | 0.1792 | 0.202 | 0.154 | 0.169 | 0.162 | 0.166 | 0.200 | $69 |
| GPT-6.1-sol (Codex) | 0.1651 | 0.159 | 0.148 | 0.203 | 0.124 | 0.193 | 0.172 | $53 |
| GPT-6.2-Astra (Codex) | 0.1605 | 0.134 | 0.152 | 0.203 | 0.142 | 0.188 | 0.166 | $111 |
| Claude-Sonnet-5.5 (Claude Code) | 0.1551 | 0.145 | 0.141 | 0.162 | 0.142 | 0.132 | 0.196 | $272 |
| GPT-6.2-sol (Codex) | 0.1530 | 0.132 | 0.119 | 0.185 | 0.150 | 0.197 | 0.162 | $48 |
| MiniMax-M4 (Pi) | 0.1527 | 0.155 | 0.132 | 0.174 | 0.158 | 0.141 | 0.155 | $170 |
| GLM-5.4 (Pi) | 0.1484 | 0.131 | 0.130 | 0.166 | 0.164 | 0.148 | 0.162 | $161 |
| Kimi-K3.1-pro (Pi) | 0.1479 | 0.132 | 0.143 | 0.167 | 0.135 | 0.159 | 0.161 | $160 |
| DeepSeek-V4.1-flash (Pi) | 0.1384 | 0.117 | 0.126 | 0.155 | 0.153 | 0.138 | 0.152 | $155 |
| Grok-4.7 (Pi) | 0.1272 | 0.120 | 0.114 | 0.151 | 0.122 | 0.114 | 0.141 | $303 |

Source: [Table 4; Table 8](https://arxiv.org/html/2612.22656v3).

- **Core Finding Supported by the Results**: Every frontier agent system remains more than 0.76 points below the practitioner Oracle (**0.9913**) on end-to-end marketing judgment: `Gemini-4-Carbon (Antigravity)` ranks first at just **0.2257** (leading 4 of 6 domains at **$552** full-suite spend), followed by `Gemini-4-Neon (Antigravity)` (**0.1959**, top Influencer Marketing at **0.240**), `Claude-Opus-5.5 (Claude Code)` (**0.1892**, top Media Planning at **0.204**), and cost-efficient `Qwen4-Max (Pi)` (**0.1792** at **$69**), down to `Grok-4.7 (Pi)` (**0.1272**).
- **Fluent Delivery vs. Commercial Breakdown**: Although systems pass basic delivery gates **99.4%** of the time, **90.9%** of all 36,402 missed criteria stem from commercial judgment failures—split across quantitative tie-out errors (**34.0%**), operational execution gaps (**33.3%**), and strategic omissions (**23.7%**). Multi-file scale further degrades accuracy (13-system mean falls from **0.170** on $<15$-file tasks to **0.150** on $\ge 15$-file tasks), while `Claude Code` suffers 32–34 gated zero-score runs despite high per-task competence, illustrating harness sensitivity.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and Next Controls

CMO-Bench exposes a stark commercial-judgment deficit in realistic multi-file enterprise workflows, but harness coupling, single-judge scoring, and offline snapshot isolation constrain causal conclusions.

- **Validity Boundaries & Confounders**: First, the 13 evaluated systems span 4 distinct agent harnesses (Antigravity, Pi, Codex, Claude Code) without a full-factorial same-harness matrix; Table 4 therefore measures composite model-plus-harness performance rather than pure base-model capability (notably, Claude Code's 32–34 gated-zero runs directly depress Claude averages). Second, all 3,352 binary checks are graded by a single LLM judge (`DeepSeek-V4.1-flash`, which also appears as a benchmarked contender at rank 12 / 0.1384), leaving potential single-judge rubric phrasing sensitivity. Third, no-network Harbor containers cannot capture live ad-auction feedback, real-time A/B creative iteration, or stakeholder negotiations. Fourth, half the suite (80/160 tasks) centers on China social platforms (rednote/Douyin), which may favor models with stronger Chinese commercial priors.
- **Unmeasured Gaps & Next Controls**: Next controls should run a controlled single-harness ablation across all frontier models to isolate base-model skill from harness engineering, validate rubric scoring via multi-family judge ensembles plus blind CMO audits, and extend toward closed-loop multi-period campaign optimization with simulated ad-platform feedback.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.22656v3](https://arxiv.org/html/2612.22656v3) · [GitHub](https://github.com/Noumena-Marketing-AI/noumena-evaluation) · [HuggingFace Dataset](https://huggingface.co/datasets/Noumena-AI/CMO-Bench) · [Website](https://marketinglastexam.ai/)
