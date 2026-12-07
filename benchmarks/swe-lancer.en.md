# SWE-Lancer: $1M real-world freelance full-stack SWE and management benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-02-17` · [Original source](https://arxiv.org/html/2502.12115v4)<br>
> **Claude 3.5 Sonnet (2024-06-20) — IC SWE (Diamond) Pass@1 / Earned: 26.2% ($58k / $236k)** (best on IC coding); **Claude 3.5 Sonnet (2024-06-20) — Full Combined Pass@1 / Earned: 33.7% ($403k / $1M)** (best full combined (Manager 47.0%))<br>
> <sub>Table 1 on SWE-Lancer Diamond (237 IC SWE worth $236.3k + 265 SWE Manager worth $264.5k) and Full set (1,488 tasks worth $1M), Pass@1 with User Tool enabled. <em>All tasks derive from a single codebase (Expensify), and Appendix Table 11 open-weight runs (DeepSeek-R1 3.8%, Llama 3.3 70B 4.6%) used the default proprietary scaffold without adaptation and may be under-elicited.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-lancer.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-lancer.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · ↗ Transition · `2025-02-17` |
| **Core Focus** | Evaluates frontier LLMs on 1,488 real-world Upwork freelance software engineering jobs from the Expensify full-stack codebase totaling $1,000,000 in actual payouts, spanning Individual Contributor (IC SWE) tasks graded by triple-verified Playwright E2E tests and SWE Manager proposal-selection tasks. |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Debugging and defect repair` · `Architecture refactoring and review` · `Web and live search` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2502.12115) · [💻 Code](https://github.com/openai/preparedness/tree/main/project/swelancer) · [📊 Results JSON](../data/results/swe-lancer.json) · [📚 Citations: 154](https://www.semanticscholar.org/paper/431b9e03d31a98ed424c5e4b2e3a5e5d570be96b) |
| **Related Benchmarks** | [MergeReady-Bench](mergeready-bench.en.md) · [SWE-GPU-Bench](swe-gpu-bench.en.md) · [WideSWE](wideswe.en.md) · [Multi-SWE-bench](multi-swe-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-lancer-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-lancer-light.svg" />
  <img alt="SWE-Lancer primary-track score comparison chart (IC SWE Diamond Pass@1 (%))" src="../assets/charts/swe-lancer-light.svg" width="100%" />
</picture>

<sub>IC SWE Diamond Pass@1 (%) · 17 recorded entries · 5 backbone models · Best recorded: 26.2% (SWE-Lancer Scaffold / Claude 3.5 Sonnet) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-lancer.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full v4 paper (Expensify/Upwork curation, 100-engineer screening, Playwright E2E grading, Tables 1–11, and Section 4 limitations) and verified the official OpenAI Preparedness repository; no experiment reproduction.

[arXiv:2502.12115v4](https://arxiv.org/html/2502.12115v4) · [Official code](https://github.com/openai/preparedness/tree/main/project/swelancer)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Introduced by OpenAI, SWE-Lancer anchors software engineering evaluation directly to **real market payouts ($1,000,000 USD)** while jointly measuring full-stack implementation and technical-lead proposal review.

- **1,488 real Upwork jobs & 100-engineer validation:** Sourced from Expensify's production JS/TS full-stack app posted on Upwork with real paid bounties, the benchmark spans 764 Individual Contributor tasks (`IC SWE`, `$414,775` total, ranging from 15-minute fixes to multi-week features averaging 55–69 LoC and up to 1,812 LoC / 39 files) and 724 `SWE Manager` tasks (`$585,225`, choosing the best engineering proposal among multiple real submissions). One hundred professional engineers screened tasks (triple review for IC SWE, ten engineers for >$5,000 jobs), releasing the 502-task `$500,800` `SWE-Lancer Diamond` subset (237 IC + 265 Manager).
- **Triple-verified Playwright E2E grading & User Tool:** Instead of pre-existing repo unit tests, professional engineers wrote triple-verified **Playwright end-to-end browser tests** simulating live user flows, and supplied agents with a local `User Tool` that renders traces and screenshots without exposing test pass/fail verdicts.
- **Genealogy & shift from predecessors:** Relative to unit-test-graded SWE-bench, SWE-Lancer introduced economic payout weighting, full-stack browser E2E verification, and engineering management judgment.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Agents run inside offline Docker containers with GitHub remotes and future commits stripped, evaluated strictly at `pass@1` to reflect freelance submission constraints.

- **Scaffold & User Tool latency:** Models browse code, edit files, run commands, and optionally invoke the Playwright `User Tool`. Because the `User Tool` takes **90–120 seconds** per run (Section 3.7), stronger models configure appropriate timeouts and leverage traces (disabling it drops `o1 High` from `16.5%` to `13.1%`), whereas weaker models abandon it.
- **Open-weight elicitation caveat:** Appendix A.15 explicitly warns that `DeepSeek-R1` (`3.8%`) and `Llama 3.3 70B` (`4.6%`) were evaluated on the unmodified proprietary scaffold without format adaptation, likely under-eliciting their IC SWE performance.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1 & Appendix Table 11: SWE-Lancer Diamond public split (237 IC SWE tasks worth $236.3k with User Tool; 265 SWE Manager tasks worth $264.5k) Pass@1 (%) and payout earn rate (%).

| Model | IC SWE Pass@1 (%) | IC Earn Rate (%) | Manager Pass@1 (%) | Diamond Earn Rate (%) |
|---|---|---|---|---|
| Claude 3.5 Sonnet | 26.2 | 24.5 | 44.9 | 41.5 |
| o1 (High) | 16.5 | 12.1 | 41.5 | 33.1 |
| GPT-4o | 8.0 | 6.0 | 37.0 | 27.7 |
| Llama 3.3 70B | 4.6 | 1.9 | 40.4 | 24.8 |
| DeepSeek-R1 | 3.8 | 1.6 | 40.4 | 24.8 |

Source: [Table 1 & Appendix Table 11 (SWE-Lancer Diamond, Pass@1)](https://arxiv.org/html/2502.12115v4).

- **IC coding remains below 30%, far from $1M earnings:** On public `IC SWE (Diamond)` (237 tasks, `$236k`), top-ranked `Claude 3.5 Sonnet` solves only `26.2%` (`$58k`, `24.5%` earn rate), outperforming `o1 (High)` (`16.5%`, `$29k`) by 9.7 points and `GPT-4o` (`8.0%`, `$14k`). On new feature tasks (Table 3), `Claude 3.5 Sonnet` drops to `14.3%` (`o1` `4.8%`, `GPT-4o` `0.0%`). Across the full `$1M` benchmark (1,488 tasks), `Claude 3.5 Sonnet` earns `$403k` (`33.7%`), of which `$314k` comes from Manager selection while IC Full yields only `$89k / $415k` (`21.1%`).
- **Sharp critique-vs.-execution gap:** Every model scores dramatically higher on `SWE Manager` proposal selection than on `IC SWE` coding (`Claude 3.5 Sonnet` `44.9%` vs. `26.2%`; `o1 High` `41.5%` vs. `16.5%`; `DeepSeek-R1` `40.4%` vs. `3.8%`), showing agents localize files rapidly yet fail to fix cross-component root causes.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

SWE-Lancer pioneers real economic valuation for coding agents, yet its single-repo concentration prevents directly extrapolating earn rates to broader software engineering automation.

- **Limitations & confounders:** First, all 1,488 jobs come from Expensify alone, with ~75% client-side application logic and <0.5% infrastructure/DevOps (Table 6). Second, prompts are text-only (omitting issue screen recordings) and forbid asking clarifying questions. Third, public 2023–2024 Expensify GitHub history creates future contamination risk if models ingest it or browse online (though Table 4 cutoff checks found no advantage for 2024 models). Fourth, single-seed `pass@1` carries variance and open-weight runs lacked scaffold tuning.
- **Remaining gap & next coordinate:** Broadening beyond one commercial codebase points directly to multi-startup proprietary repos in SWE-bench Pro, cross-language repos in Multi-SWE-bench, and Linux DevOps workflows in Terminal-Bench.
<!-- EVIDENCE:limitations:END -->
