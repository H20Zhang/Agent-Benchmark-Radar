# Terminal-Bench: containerized Linux CLI and DevOps agent benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Historical paper result (not the initial version)** · `Initial launch: 2025-05-15 (v2.0 paper: 2026-01-17)` · [Original source](https://arxiv.org/html/2601.11868v1)<br>
> **Codex CLI / GPT-5.2 — Terminal-Bench 2.0 Resolution Rate: 62.9% ± 3.0%** (v2.0 paper Table 2 best); **Terminus 2 / Claude Opus 4.5 — Terminal-Bench 2.0 Resolution Rate: 57.8% ± 2.5%** (v2.0 neutral Terminus 2 best)<br>
> <sub>arXiv:2601.11868v1 Table 2 on Terminal-Bench 2.0 (89 triple-verified tasks across 6 agents x 16 models, 32,155 trials, >=5 runs per cell with 95% CIs). <em>Terminal-Bench originally launched May 15, 2025 with 80 Core-v0 tasks; arXiv:2601.11868v1 evaluates curated v2.0 (89 tasks), while live tbench.ai now tracks Terminal-Bench 4.1—versions must never be mixed.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](terminal-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/terminal-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2025-05-15` |
| **Core Focus** | Outcome-verified CLI and DevOps agent benchmark testing autonomous execution in containerized Linux terminals across system administration, kernel/compiler builds, security, scientific computing, and debugging, spanning Terminal-Bench 1.0/2.0 (89 triple-verified tasks) through live Terminal-Bench 4.1 on tbench.ai. |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Terminal and DevOps` · `Debugging and defect repair` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2601.11868) · [💻 Code](https://github.com/harbor-framework/terminal-bench) · [🌐 Project](https://www.tbench.ai/news/announcement) · [🏆 Leaderboard](https://www.tbench.ai/leaderboard/terminal-bench/2.0) · [📊 Results JSON](../data/results/terminal-bench.json) · [📚 Citations: 846](https://www.semanticscholar.org/paper/ef0fcf2f99c74918ceed21f529c1b99f782ac33e) |
| **Related Benchmarks** | [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.en.md) · [SREGym](sregym.en.md) · [SWE-Lancer](swe-lancer.en.md) · [Terminal-Bench 2.1](terminal-bench-2-1.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/terminal-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/terminal-bench-light.svg" />
  <img alt="Terminal-Bench primary-track score comparison chart (Resolution Rate (%))" src="../assets/charts/terminal-bench-light.svg" width="100%" />
</picture>

<sub>Resolution Rate (%) · 20 recorded entries · 18 backbone models · Best recorded: 71.21% (GitHub Copilot / Copilot Fusion) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/terminal-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the May 15, 2025 launch announcement (tbench.ai/news/announcement) and full formal paper (arXiv:2601.11868v1: 89-task curation, Harbor/Terminus 2, Tables 1–6, ABC audit, and limitations), and verified live tbench.ai 4.1 leaderboard data; no experiment reproduction.

[arXiv:2601.11868v1](https://arxiv.org/html/2601.11868v1) · [Launch Announcement (2025-05-15)](https://www.tbench.ai/news/announcement) · [Official tbench.ai Live Leaderboard (v4.1)](https://www.tbench.ai/leaderboard/terminal-bench/2.0)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Initiated by Stanford and the Laude Institute (launching May 15, 2025 with 80 `Terminal-Bench-Core-v0` tasks, formalized in Jan 2026 as 89 triple-verified `Terminal-Bench 2.0` tasks, and continuously updated through live `Terminal-Bench 4.1` on `tbench.ai`), Terminal-Bench expands coding-agent evaluation beyond git-diff patching into **open-ended, outcome-verified Linux CLI and DevOps execution**.

- **Outcome-driven container grading & Harbor framework:** Each task bundles a Dockerfile, natural-language instruction, human-written oracle `solution.sh`, time limit, and container-state verification tests. Grading checks only final environment state rather than exact command sequences, allowing `Claude Code`, `Codex CLI`, `Antigravity CLI`, `OpenHands`, `Mini-SWE-Agent`, and the neutral `Terminus 2` harness to run side by side inside `Harbor` (which also adapts 26 external benchmarks).
- **Hard real-world domain breadth:** Tasks span system administration (compiling CompCert 3.13.1 from source, configuring a git-to-HTTP sync server), low-level debugging (fixing OCaml GC or C++ release-only heap crashes, SQLite WAL recovery), scientific computing (R adaptive rejection sampler, PCR primers), cybersecurity, and ML engineering (building Caffe 1.0). In v2.0, three human reviewers plus adversarial exploit checks curated 89 tasks from 229 crowd-sourced submissions (Table 1: >51% require 1 hour to 1 week for expert engineers).
- **Genealogy & shift from predecessors:** Whereas SWE-bench scopes interaction to single-repo patch generation, Terminal-Bench tests general Unix command-line mastery across compilers, daemons, networking, packages, and multi-hour troubleshooting.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Terminal-Bench emphasizes **multi-trial 95% confidence intervals** and **neutral harness controls (`Terminus 2`)**, while requiring strict separation across benchmark versions:

- **Strict version boundaries:** May 2025 launched `Core-v0` (80 tasks); Jan 2026 `arXiv:2601.11868v1` evaluated curated `Terminal-Bench 2.0` (89 tasks, 6 agents x 16 models, 32,155 trials, >=5 runs/cell); live `tbench.ai` now serves `Terminal-Bench 4.1` (~330 trials/entry). Scores across versions are non-comparable.
- **Model vs. agent harness variance:** Section 4 shows model upgrades dominate (e.g., +52 pp on Codex CLI from `GPT-5-Nano` to `GPT-5.2`), yet harness choice still shifts a fixed model by 9–17 points (`GPT-5.2`: `Codex CLI` 62.9% vs. `Terminus 2` 54.0%; `Gemini 2.5 Pro`: `Terminus 2` 32.6% vs. `OpenHands` 15.7%).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official tbench.ai Terminal-Bench 4.1 live leaderboard (Sep–Nov 2026, multi-trial mean resolution rate and 95% CI half-width across agent + model pairs); formal paper Table 2 (Terminal-Bench 2.0, 89 tasks, 32,155 trials) is contrasted in prose.

| Agent / Model | v4.1 Accuracy (%) | 95% CI (±%) | Date |
|---|---|---|---|
| GitHub Copilot / Copilot Fusion | 71.21 | 2.9 | 2026-11-17 |
| Claude Code / Claude Opus 5.5 | 65.76 | 3.1 | 2026-09-22 |
| Claude Code / Claude Fable 5.2 | 65.76 | 2.8 | 2026-11-09 |
| Antigravity CLI / Gemini 4 Carbon | 64.55 | 3.2 | 2026-10-28 |
| Claude Code / Claude Sonnet 5.5 | 63.94 | 3.0 | 2026-09-28 |
| Codex / GPT-6.2 Astra | 62.12 | 2.3 | 2026-11-17 |
| Codex / GPT-6.2 Sol | 61.52 | 2.8 | 2026-11-17 |
| Antigravity CLI / Gemini 4 Neon | 61.21 | 2.8 | 2026-11-18 |
| Codex / GPT-6.1 Sol | 60.91 | 3.0 | 2026-09-29 |
| Claude Code / Kimi K3.1 Pro | 59.70 | 4.2 | 2026-10-24 |

Source: [tbench.ai Terminal-Bench 4.1 Live Leaderboard (Nov 2026) & Paper Table 2 (v2.0)](https://www.tbench.ai/leaderboard/terminal-bench/2.0).

- **Live v4.1 leaderboard & v2.0 paper baseline:** On live `tbench.ai` `Terminal-Bench 4.1`, `GitHub Copilot / Copilot Fusion` leads at **`71.21%`** (±2.9%, 2026-11-17), ahead of `Claude Code / Opus 5.5` and `Claude Code / Fable 5.2` tied at `65.76%`, `Antigravity CLI / Gemini 4 Carbon` (`64.55%`), `Claude Code / Sonnet 5.5` (`63.94%`), `Codex / GPT-6.2 Astra` (`62.12%`), and `Claude Code / Kimi K3.1 Pro` (`59.70%`), leaving ~30%–40% unsolved headroom.
- **v2.0 formal study & failure taxonomy:** In Jan 2026 paper Table 2 (`Terminal-Bench 2.0`, 89 tasks), `Codex CLI / GPT-5.2` led at `62.9% ± 3.0%`, while neutral `Terminus 2` put `Claude Opus 4.5` (`57.8%`) and `Gemini 3 Pro` (`56.9%`) ahead of `GPT-5.2` (`54.0%`), with open-weight models trailing far behind (`Kimi K2 Thinking` `35.7%`, `MiniMax M2` `30.0%`, `GLM 4.6` `24.5%`, `Qwen3-Coder-480B` `23.9%`). Appendix G found higher token verbosity and turn counts do not improve success; errors stem from specification violations, repetition loops, and weak verification.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Terminal-Bench sets the bar for outcome-verified CLI evaluation and statistical reporting (95% CIs, ABC self-audit), yet live internet access and public task hosting impose important validity boundaries.

- **Limitations & confounders:** First, permitting internet access for package installation introduces upstream registry drift and theoretical lookup risk (Section 5). Second, the authors' own Agentic Benchmark Checklist audit (Appendix B.5) flags the absence of a private held-out test split (all tasks sit on public GitHub protected only by a canary string) and residual hardware/network flakiness. Third, token budgets vary by >60x across agents (e.g., `Claude Code` 256.9M vs. `Terminus 2` 3.9M input tokens in Table 2).
- **Remaining gap & next coordinate:** Next-generation terminal suites should add private held-out splits and offline package mirrors while pairing CLI DevOps mastery with multi-repo software engineering (SWE-bench Pro) and GUI OS control (OSWorld).
<!-- EVIDENCE:limitations:END -->
