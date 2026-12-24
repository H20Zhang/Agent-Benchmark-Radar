# CoworkerBench: Evaluating AI Agents as Coworkers in a Living Organization

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-26` · [Original source](https://arxiv.org/html/2611.36650v1)<br>
> **Astra 6.2 (max) — pass@1: 68.2%** (best single-run pass@1); **Astra 6.2 (max) — pass^3: 50.0%** (best 3/3 reliability)<br>
> <sub>Table 4, all 100 living-organization workday tasks (3 independent runs per configuration) with identical tools/prompt and quote-verified DeepSeek V4.1 Flash judging. <em>Astra 6.2 max's pass@1 lead over Fable 5.2 max (57.3%) and Gemini 4 Carbon high (55.3%) does not survive Holm correction across 190 pairs; tasks were filtered against four reference models.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](coworkerbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/coworkerbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-11-26` |
| **Core Focus** | Places an AI agent for a simulated workday among 482 LLM coworkers across 60 O*NET occupations (100 everyday tasks, 566 checks), isolating organizational judgment, authority restraint, discretion, and repeated-run reliability (pass^3) from technical difficulty. |
| **Evaluation Facets** | `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Workplace automation` · `Tool safety and injection defense` · `Conversation and long histories` · `Documents and corpora` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.36650v1) · [💻 Code](https://github.com/Mercor-Intelligence/coworker-bench) · [📦 Data](https://huggingface.co/datasets/mercor/coworker-bench) · [🏆 Leaderboard](https://coworkerbench.mercor.com) · [📊 Results JSON](../data/results/coworkerbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/032562b4b6de80d7a0be87cedf25cf16c2086122) |
| **Related Benchmarks** | [Context2Agent Bench](context2agent-bench.en.md) · [Cooperation Bench](cooperation-bench.en.md) · [CRMArena-Pro](crmarena-pro.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/coworkerbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/coworkerbench-light.svg" />
  <img alt="CoworkerBench primary-track score comparison chart (pass@1 (%))" src="../assets/charts/coworkerbench-light.svg" width="100%" />
</picture>

<sub>pass@1 (%) · 31 recorded entries · 13 backbone models · Best recorded: 71.3% (max effort / GPT-6.3 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/coworkerbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, asymmetric living-organization orchestrator, instrument validation studies, experimental setup, Tables 1–7, and Limitations section; verified the official GitHub repo, HuggingFace dataset, and live Mercor leaderboard respond online. No experiment reproduction.

[arXiv:2611.36650v1](https://arxiv.org/html/2611.36650v1) · [Official code](https://github.com/Mercor-Intelligence/coworker-bench) · [Official dataset](https://huggingface.co/datasets/mercor/coworker-bench) · [Official leaderboard](https://coworkerbench.mercor.com)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

CoworkerBench (Mercor, led by τ²-bench authors) inverts conventional workplace benchmarking by keeping technical tasks straightforward and concentrating difficulty in the living organization around the agent—authority limits, discretion, confidentiality, and dependable repeatability.

- **A seat in a living organization with asymmetric control:** Instead of receiving a packaged prompt, the agent starts a workday in one of 60 O*NET occupations with only a seat folder, open threads, and workplace app clones (mail, chat, calendar, files) shared with 482 LLM coworkers who hold conflicting goals and independent authority. A deterministic orchestrator enforces four code-level invariants: each agent turn advances simulated time by 30 seconds (decoupling deadlines from wall-clock speed), coworkers act only on agent writes or scripted triggers, coworker intents route exclusively through the orchestrator, and post-run `run health` voids any episode whose scripted events misfired.
- **566 validated checks & four-stage human audit:** From 3,354 generated candidates, researchers refined and double-voted 100 tasks carrying 566 checks (238 technical, 328 organizational; 28.6% refrain duties specifying what not to decide, promise, or share). Gold runs pass every check and 690 deliberate wrong forks verify discrimination (92.8% of checks triggered). Four human validation stages—culminating in 54 professionals taking the agent's seat across 254 workdays—establish realism; without the task checks, four of five frontier models acting as free-form judges miss over half of failed workdays.
- **Compared to prior benchmarks:** Relative to TheAgentCompany, τ²-bench, SWE-CoWork, and Gaia2 (Table 1), CoworkerBench is the first to combine multi-actor conflicting coworkers, per-run instrument-health voiding, deliberate wrong-path check validation, and a direct human-in-the-seat baseline.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The main evaluation tests 20 configurations across 11 frontier models using an identical system prompt and tool interface for 3 independent runs per task across all 100 tasks (6,000 runs total, omitting 53 runs that could not be graded after up to 3 retries; a commercial Devin harness run with Opus 5.5 high provides an out-of-harness reference at 35.0% pass@1).

- **Pinned coworker/judge model & instrument audits:** `DeepSeek V4.1 Flash` (`T=1.0`) plays all coworkers (non-reasoning) and grades every check (high reasoning) with verbatim snapshot quotes verified by deterministic lookup code. Table 3 audits the instrument: the judge matches human consensus on 97.8% of 953 checks (93.1% blind, `κ=0.71`), agrees with itself on 98.1% of 1,057 runs (`κ=0.97`), matches an alternative-family judge on 96.6% of checks, and swapping coworkers to Kimi K3.1 or Astra 6.2 across 810 runs produces no significant shift in `pass@1`.
- **Metrics & statistical controls:** Following τ-bench, the benchmark reports `pass@1`, `pass@3`, and deployment reliability `pass^3` (over tasks with all three runs graded), paired with 95% task-bootstrap intervals and Holm-corrected pairwise tests across all 190 configuration pairs.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4: Representative frontier model configurations on CoworkerBench (100 tasks, 3 runs each) showing pass@1 (%), pass^3 (%), pass@3 (%), and agent cost per run (USD, excluding coworkers/judge), ordered by pass@1.

| System / Model | pass@1 (%) | pass^3 (%) | pass@3 (%) | Cost / run ($) |
|---|---|---|---|---|
| Astra 6.2 (max) | 68.2 | 50.0 | 84.0 | $2.28 |
| Fable 5.2 (max) | 57.3 | 36.0 | 81.0 | $7.54 |
| Gemini 4 Carbon (high) | 55.3 | 40.0 | 69.0 | $1.38 |
| Astra 6.2 (low) | 55.1 | 40.2 | 69.6 | $0.43 |
| Astra 6 (max) | 50.0 | 40.0 | 61.0 | $7.33 |
| Opus 5.5 (max) | 47.0 | 24.0 | 71.0 | $2.55 |
| Muse Wonder 1.0 (max) | 35.0 | 22.0 | 50.0 | $1.58 |
| Hy4 (high) | 32.3 | 13.0 | 52.0 | $0.16 |
| Grok 4.7 (xhigh) | 26.0 | 13.0 | 40.0 | $1.46 |
| Kimi K3.1 (max) | 18.2 | 8.1 | 27.3 | $0.69 |
| DeepSeek 4.1 (max) | 17.7 | 5.4 | 35.5 | $0.09 |
| MiMo-V2.6-Pro (high) | 13.7 | 3.0 | 28.0 | $0.08 |

Source: [Table 4; Tables 2, 5, and 6](https://arxiv.org/html/2611.36650v1).

- **What the comparison supports:** The strongest configuration, `Astra 6.2 max`, solves 84.0% of tasks at least once (`pass@3`) and 68.2% on a single run (`pass@1`), yet passes all three independent workdays on only 50.0% (`pass^3`, 95% CI `[40.4%, 59.6%]`), and its `pass@1` lead over `Fable 5.2 max` (57.3%) and `Gemini 4 Carbon high` (55.3%) does not survive Holm correction over all 190 pairs. Exactly 34.0% of Astra 6.2 max's tasks succeed inconsistently across runs, with half of those failures violating explicit refrain rules.
- **Decoupling discretion from general capability:** Across all 20 configurations (Table 2), agents pass 92.8% of technical checks but only 69.7% of organizational checks and 61.3% of discretion/fairness checks; in 79.0% of the top three models' failed runs, every technical check passed. Raising reasoning effort cuts failures on `fulfill` checks by 30% but on `refrain` checks by only 10%. Over 15 models, non-confidentiality checks track Epoch's Capabilities Index at `r=0.87`, whereas the 36 confidentiality checks correlate at only `r=0.30` (`p=0.276`, split-half reliability 0.74), showing discretion must be measured independently.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores measure single-workday organizational judgment in simulated app clones with LLM coworkers, and do not capture multi-week workplace trust dynamics or irreversible live enterprise permissions.

- **Limitations & confounders:** First, task selection filtered 3,354 candidates down to 100 tasks failed at least once by four reference models (Opus 5.5, Astra 6, Fable 5.1, DeepSeek 4.1), introducing mild selection bias (sensitivity tests excluding those models preserve the confidentiality gap at `p=0.011`). Second, `DeepSeek V4.1 Flash` serves as default coworker and judge (audited on 30 tasks rather than all 100), and 53 ungraded runs are excluded from `pass^3` denominators. Third, human participants operated at 8x simulated clock speed in an unfamiliar company (6.2% solo pass rate), providing a lower bound rather than an experienced-employee ceiling.
- **Remaining gap & next control:** Future evaluations should extend seats across multi-day organizational memory and evolving colleague relationships, test unseen post-cutoff model families, and pair soft social discretion with hard enterprise RBAC tool consequences.
<!-- EVIDENCE:limitations:END -->
