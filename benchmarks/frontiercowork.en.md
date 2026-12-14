# FrontierCowork: Benchmarking LLM Agents at the Frontier of Real-World Professional Work

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2611.41685v1)<br>
> **GPT-6.2 Astra / Codex — Overall score (0–100): 58.2** (best of 10 systems (Codex harness)); **Claude Opus 5.5 / Claude Code — Overall score (0–100): 49.5** (best under Claude Code harness)<br>
> <sub>Table 2, all 120 cross-domain professional tasks (equal-weight mean across 6 domains, 0–100) for 10 frontier model-harness systems at maximum reasoning effort (1 run/task). <em>System-level scores couple Codex vs. Claude Code harness differences with single-run variance, and the 20-task Media domain relies on a single GPT-6.1 Sol reviewer.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](frontiercowork.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/frontiercowork.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Evaluates LLM cowork agents on 120 Harbor-containerized real-world professional tasks across six domains (office, communication, research, engineering, business ops, media design) targeting six temporal/spatial cowork challenges with hidden programmatic verifiers. |
| **Evaluation Facets** | `Policy and rule compliance` · `Enterprise workflows and CRM` · `Workplace automation` · `Multi-step API composition` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.41685v1) · [💻 Code](https://github.com/nf202/FrontierCowork) · [📊 Results JSON](../data/results/frontiercowork.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/9106d1380df08ba3dcebca566896089321a4e312) |
| **Related Benchmarks** | [Context2Agent Bench](context2agent-bench.en.md) · [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [MS-Eval](ms-eval.en.md) · [TheAgentCompany](theagentcompany.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/frontiercowork-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/frontiercowork-light.svg" />
  <img alt="FrontierCowork primary-track score comparison chart (Overall Score (0–100))" src="../assets/charts/frontiercowork-light.svg" width="100%" />
</picture>

<sub>Overall Score (0–100) · 10 recorded entries · 9 backbone models · Best recorded: 58.2 (Codex / GPT-6.2 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/frontiercowork.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, six cowork-challenge definitions, six construction gates, experimental setup, Tables 1–7, and case studies; verified the official GitHub repository responds online. No container reproduction or independent inspection of appendix visual artifacts.

[arXiv:2611.41685v1](https://arxiv.org/html/2611.41685v1) · [Official code](https://github.com/nf202/FrontierCowork)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

FrontierCowork shifts professional-work evaluation from clean-slate single-episode tasks to realistic cowork assignments where agents inherit half-finished artifacts, handle mid-stream requirement shifts, and hand over native deliverables that colleagues can keep using.

- **Six temporal & spatial cowork challenges:** Tasks are tagged only when removing a challenge makes the task clearly easier. Temporal challenges cover work continuation (55%), long-horizon execution (95%, up to 16 stages), and dynamic adaptation (46%, mid-run policy or budget revisions); spatial challenges cover requirement discovery from vague or conflicting materials (58%), cross-resource dependency across independent files/ERP records (97%), and multimodal grounding over screenshots, layouts, and renders (38%), averaging 3.9 challenges per task.
- **Six domains, Harbor packaging & six release gates:** The 120 tasks span Office (22), Communication (26, 5–9 rounds), Research (16), Engineering (16), Business operations (20, 3–16 stages), and Media design (20) across 21 task forms built from authentic public datasets, mailing lists, regulatory releases, and open media assets. Packaged in pinned Harbor containers with separate hidden verifiers, every task must pass six expert gates before release: authenticity, challenge presence, completeness, solvability, verifier validity (reference = 100%, null submission = 0%, corrupted variants rejected), and reproducibility.
- **Compared to prior benchmarks:** Unlike GDPval, APEX-Agents, Agents' Last Exam, Workspace-Bench, or Claw-family suites (Table 1) that omit work continuation, mid-task revisions, or validated programmatic checks, FrontierCowork combines all six cowork challenges under hidden native-format verification across six professional domains.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Ten frontier model-and-harness systems run once per task across all 120 tasks on the Harbor execution platform at each model's highest supported reasoning effort; infrastructure failures are rerun while budget exhaustion or unparseable deliverables score zero.

- **System coupling & execution budgets:** `GPT-6.2 Astra` runs inside `Codex`, while the other nine models (`Claude Opus 5.5`, `Claude Fable 5.1`, `Claude Sonnet 5.5`, `DeepSeek V4.1 Flash`, `Tencent Hy4`, `Kimi K3.1 Pro`, `GLM-5.3 Flash`, `Doubao Seed Evolving`, and `Qwen3.8 Max`) run inside `Claude Code`. Task budgets span 20–180 minutes (stage-bounded for Business), with external network restricted to the model API outside the local communication workbench.
- **Domain scoring & equal-weight aggregation:** Office (native recalculation, pass/fail), Engineering (pass/fail), Research (mostly pass/fail, final stage), and Business (stage pass/fail averaged) use hidden programmatic verifiers; Communication uses continuous row-by-row record matching that rewards leaving unknown fields blank over guessing; only Media uses an independent blind reviewer (`GPT-6.1 Sol`, high effort) over a 5-dimension 0–3 rubric. Overall score is the equal-weight mean of the six domain scores (0–100).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Main FrontierCowork scores (0–100, equal-weight mean of six domains) for ten frontier model-harness systems at maximum reasoning effort across all 120 tasks (one run per task).

| System / Model | Overall (0–100) | Office | Comm. | Research | Eng. | Business | Media |
|---|---|---|---|---|---|---|---|
| GPT-6.2 Astra (Codex) | 58.2 | 59.1 | 44.4 | 73.3 | 62.5 | 57.0 | 53.0 |
| Claude Opus 5.5 (Claude Code) | 49.5 | 54.5 | 33.0 | 67.0 | 62.5 | 49.4 | 30.3 |
| Claude Fable 5.1 (Claude Code) | 44.9 | 36.4 | 28.8 | 62.0 | 50.0 | 46.9 | 45.3 |
| Claude Sonnet 5.5 (Claude Code) | 41.8 | 36.4 | 31.6 | 61.8 | 62.5 | 33.9 | 24.3 |
| DeepSeek V4.1 Flash (Claude Code) | 39.7 | 31.8 | 24.0 | 56.2 | 56.2 | 30.4 | 39.3 |
| Tencent Hy4 (Claude Code) | 30.5 | 22.7 | 10.0 | 49.0 | 50.0 | 30.9 | 20.0 |
| Kimi K3.1 Pro (Claude Code) | 30.2 | 18.2 | 27.3 | 55.2 | 37.5 | 25.1 | 17.7 |
| GLM-5.3 Flash (Claude Code) | 27.6 | 18.2 | 21.4 | 47.4 | 25.0 | 30.9 | 22.7 |
| Doubao Seed Evolving (Claude Code) | 25.4 | 18.2 | 13.8 | 19.9 | 50.0 | 30.9 | 19.3 |
| Qwen3.8 Max (Claude Code) | 18.1 | 9.1 | 10.6 | 25.0 | 25.0 | 23.7 | 15.3 |

Source: [Table 2; Tables 6 and 7](https://arxiv.org/html/2611.41685v1).

- **What the comparison supports:** The strongest full system, `GPT-6.2 Astra (Codex)`, reaches only 58.2/100 overall and stays below 60 in four of six domains, with no system exceeding 74 in any domain. Communication is the hardest domain (10-system mean 24.5, max 44.4): in case study `cd036`, Claude Opus 5.5 and Sonnet 5.5 logged round-9 email evidence in prose notes yet failed to reopen settled structured table fields (leaving 5 and 9 stale revisions out of 37 vs. 0 for Astra and Fable).
- **Challenge splits & cost frontier:** Across the six cowork challenges (Table 6), requirement discovery creates the largest top gap (Astra 55.1 vs. Opus 40.8), while in Media 8 of 10 systems score 0 on factual fidelity because they ship compiling PDFs without visually auditing rendered pages against source layouts. Estimated list-price cost (Table 7) defines a steep frontier from `DeepSeek V4.1 Flash` (39.7 at $0.34/task) through `Sonnet 5.5` (41.8 at $2.13) and `Opus 5.5` (49.5 at $3.78) to `Astra` (58.2 at $8.58), whereas `Fable 5.1` costs $8.60/task for 13.3 fewer points.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores represent single-run system-level performance of coupled model-harness stacks and cannot isolate base-model capability from harness engineering or measure multi-run reliability.

- **Limitations & confounders:** First, harness asymmetry is a major confounder: `GPT-6.2 Astra` runs in `Codex` while the other nine models run in `Claude Code`, blending model and harness gains in the 8.7-point lead. Second, every system executes only one run per task without repeated-trial variance (`pass^k`), and smaller domains (16 tasks in Research and Engineering) shift by >6 points per task. Third, domains mix binary pass/fail, continuous record matching, and single-model LLM judging (`GPT-6.1 Sol` on Media, creating potential same-family preference for OpenAI's Astra). Fourth, cost figures exclude inconsistently reported cache-write fees.
- **Remaining gap & next control:** Future evaluations should cross-evaluate top models under matched harnesses to separate scaffold effects, add repeated-trial consistency metrics, and calibrate Media rubric judging across multiple model families and human raters.
<!-- EVIDENCE:limitations:END -->
