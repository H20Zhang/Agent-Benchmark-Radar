# NL2Repo-Pro Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-25 (v2: 2026-12-01)` · [Original source](https://arxiv.org/html/2611.38050v2)<br>
> **Claude Code + Claude Opus 5.5 — FAR / Test pass (150 libraries): 61.7% / 87.2%** (7/150 all features accepted, 56.8% FAR on 44 2026 repos, median 192.1M in / 2.8M out tokens); **Codex CLI + GPT-6.1 Sol — FAR / Test pass (150 libraries): 47.1% / 81.8%** (0/150 all features accepted, 49.5% FAR on 2026 repos (DeepSeek-V4.1-Flash 37.7%, Grok 4.7 22.5%))<br>
> <sub>Tables 3 & 5, Feature Acceptance Rate FAR (%), Test pass rate (%), and 2026-repo FAR (%) across 4 late-2026 frontier systems on 150 production libraries (10-hour offline xhigh). <em>Claude Code (20 concurrent subagents) vs. Codex CLI (3) introduces harness asymmetry, and 59 pre-2021 repos show elevated line overlap for Opus 5.5.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](nl2repo-pro.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/nl2repo-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-11-25` |
| **Core Focus** | TokenWave AI's 150-task production-scale library-from-scratch benchmark (median 74K LoC across Python, Go, Rust, Java, and JS, including 44 repos created in 2026), grading 10-hour offline multi-agent builds feature by feature via Feature Acceptance Rate (FAR). |
| **Evaluation Facets** | `Code generation and algorithms` · `Repo-scale engineering and features` · `Multi-language engineering` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.38050v2) · [💻 Code](https://github.com/TokenWave-AI/NL2Repo-Pro) · [📦 Data](https://huggingface.co/datasets/Tokenwave-AI/NL2Repo-Pro) · [🏆 Leaderboard](https://tokenwave-ai.github.io/NL2Repo-Pro/) · [📊 Results JSON](../data/results/nl2repo-pro.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/ade07d552f362d1754661e18a4ea85312059fd73) |
| **Related Benchmarks** | [Spec2Repo](spec2repo.en.md) · [E2E-SWE](e2e-swe.en.md) · [GoodCodeBench](goodcodebench.en.md) · [Search-Engine Bench](search-engine-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/nl2repo-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/nl2repo-pro-light.svg" />
  <img alt="NL2Repo-Pro primary-track score comparison chart (FAR (%))" src="../assets/charts/nl2repo-pro-light.svg" width="100%" />
</picture>

<sub>FAR (%) · 20 recorded entries · 8 backbone models · Best recorded: 61.7% (Claude Code / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/nl2repo-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2611.38050v2 abstract, 150 production-scale library-from-scratch tasks median 74K LoC across 5 languages and 14 project types, dependency-layered feature specs and Feature Acceptance Rate FAR grading, Table 2 scale stats, Table 3 main results over 600 10-hour offline runs across 4 late-2026 frontier systems, Table 4 agent behavior/tokens, Table 5 repo-age anti-contamination audit including 44 repos created in 2026, and Appendices 8–12 review gates and attribution audits) and verified the official GitHub repo, HuggingFace dataset, and live leaderboard site online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2611.38050v2`): [arXiv HTML](https://arxiv.org/html/2611.38050v2) / [arXiv Abstract](https://arxiv.org/abs/2611.38050v2)
  - Official code & evaluation harness (`Official code`): [GitHub TokenWave-AI/NL2Repo-Pro](https://github.com/TokenWave-AI/NL2Repo-Pro)
  - Official dataset (`Official dataset`): [HuggingFace Tokenwave-AI/NL2Repo-Pro](https://huggingface.co/datasets/Tokenwave-AI/NL2Repo-Pro)
  - Official leaderboard (`Official leaderboard`): [NL2Repo-Pro Leaderboard](https://tokenwave-ai.github.io/NL2Repo-Pro/)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
NL2Repo-Pro (TokenWave AI, initial release 2026-11-25, v2 2026-12-01) scales greenfield library construction from natural-language specifications to **production library size (median 74K LoC)** while replacing brittle scoring metrics. Relative to prior from-scratch suites ([Commit0](commit0.en.md), [E2E-SWE](e2e-swe.en.md), NL2Repo-Bench) that largely target <10K lines and face a dilemma—binary whole-repo verdicts collapse to ~0%, while raw test pass rates get inflated by heavily tested trivial modules—NL2Repo-Pro introduces three frontier shifts:
1. **150 multilingual production libraries with dependency-layered specifications**: Spans Python (70), Go (20, median 131K LoC), Rust (20, 105K LoC), Java (20, 39K LoC), and JavaScript (20, 30K LoC) across 14 project types. Each task delivers a median **180K-token specification bundle** (`instruction.md` + 9 dependency layers × 51 per-feature specs containing 1,042 functional requirements, 490 acceptance criteria, and binding interface stubs), letting agents choose build order without stage gates.
2. **Feature Acceptance Rate (FAR)**: Execution traces attribute every hidden original test (median 750 graded tests/repo; mean 2.32 features/test, 92.2% quote-audit agreement) directly to the features it invokes. A feature is accepted **only when every test calling it passes**—exposing the huge gulf between passing 87% of tests and shipping working features.
3. **Repository-age anti-contamination auditing**: Includes **44 libraries created in 2026** and audits formatted line overlap, token 5-gram overlap, hidden test-name matches, and reasoning-trace recall statements by repo creation year.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **10-hour offline multi-agent budget**: Four late-2026 systems (`Claude Code 2.1.311 + Claude Opus 5.5` [1M context], `Codex CLI 0.164.0 + GPT-6.1 Sol` [1.05M], `Claude Code + DeepSeek-V4.1-Flash` [1M], `Claude Code + Grok 4.7` [490K]) run at `xhigh` effort with 4 CPUs, 32 GB RAM, 64 GB disk, no network, and explicit encouragement to spawn subagents (1 run × 150 tasks = 600 runs; up to 6.5h external container grading).
- **Age-stratified contamination controls (Table 5)**: Stratifies FAR, formatted line overlap, and hidden test-name leakage across four creation cohorts ($\le 2020$, 2021–2023, 2024–2025, 2026) plus within-task feature-overlap controls.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2611.38050v2](https://arxiv.org/html/2611.38050v2), Table 3 (main FAR, test pass rate, language breakdown, and token medians), Table 4 (orchestration/subagent telemetry), and Table 5 (repo-age anti-contamination audit).
- Experimental conditions: Tables 3 & 5 (arXiv:2611.38050v2, 150 production-scale library-from-scratch tasks: 70 Python, 20 Go, 20 Rust, 20 Java, 20 JS; median 74K LoC, 51 features, 9 dependency layers, 750 hidden original tests; 4 CPU / 32 GB RAM, 10-hour offline budget, xhigh reasoning effort, subagents encouraged): Feature Acceptance Rate FAR (%), Test pass rate (%), all-features-passed count (/150), 2026-repo FAR (%, n=44), and median cumulative input/output tokens across 4 frontier systems.

| Agent + Model | FAR (%) | Test pass (%) | All features (/150) | 2026 repos FAR (%) | Med. In Tok. | Med. Out Tok. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Claude Code + Claude Opus 5.5` | 61.7% | 87.2% | 7/150 | 56.8% | 192.1M | 2.8M |
| `Codex CLI + GPT-6.1 Sol` | 47.1% | 81.8% | 0/150 | 49.5% | 65.1M | 308K |
| `Claude Code + DeepSeek-V4.1-Flash` | 37.7% | 73.5% | 0/150 | 43.6% | 518.7M | 2.1M |
| `Claude Code + Grok 4.7` | 22.5% | 51.4% | 0/150 | 28.5% | 85.1M | 634K |

Key empirical takeaways:
1. **Frontier agents build most of a production library yet almost never finish one (7/600 complete)**: `Claude Code + Claude Opus 5.5` leads at **61.7% FAR** (95% CI [57.5, 65.9]), beating `Codex CLI + GPT-6.1 Sol` (**47.1%**, +14.6 pp), `DeepSeek-V4.1-Flash` (**37.7%**), and `Grok 4.7` (**22.5%**) across all 5 languages and 13/14 project types. Yet only **7 of 600 runs** achieve 100% feature acceptance (all from `Opus 5.5`; **0/150** for the other three).
2. **Test pass rates overstate delivery by 25.5–35.8 pp**: `Opus 5.5` passes **87.2%** of tests while landing at **61.7% FAR**. Across the 32 libraries where both `Opus 5.5` and `GPT-6.1 Sol` pass $\ge 95\%$ of tests, their test pass rates differ by only **1.7 pp**, whereas FAR separates them by **16.2 pp**.
3. **Rankings hold on 44 post-cutoff 2026 repos despite real recall lift on older repos**: On the **44 repositories created in 2026**, 0 systems write $\ge 1\%$ of hidden test names and rankings persist (`Opus 5.5` **56.8%** > `GPT-6.1 Sol` **49.5%** > `DeepSeek-V4.1-Flash` **43.6%** > `Grok 4.7` **28.5%**)—though `Opus 5.5`'s formatted line overlap jumps from **15.1%** on 2026 repos to **50.4%** on $\le 2020$ repos (with 20 old repos leaking hidden test names).
4. **Sharp orchestration divergence**: `Claude Opus 5.5` spawns a median **25 subagents**, maintains a shared plan in 93% of runs, executes **130 test commands**, and writes **50.4K LoC**; `GPT-6.1 Sol` spawns only 3 subagents, writes code directly in 100% of runs with 8 test commands and 13.7K LoC, yet achieves #2 at one-third the cumulative input tokens (65.1M vs. 192.1M).
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: NL2Repo-Pro convincingly measures partial functional delivery at production scale, yet because each test maps to 2.32 features on average and harnesses differ in concurrency caps, the 14.6-pp gap between `Opus 5.5` and `GPT-6.1 Sol` is a **full-system (model + harness)** result, not a pure weights comparison.
- **Confounders**: (1) **Legacy repo recall**—only 44/150 repos were created in 2026 while 59 date to $\le 2020$ (`Opus 5.5` FAR drops ~9.5 pp from 66.3% on $\le 2020$ to 56.8% on 2026 repos); (2) **Harness concurrency asymmetry**—`Claude Code` allows up to 20 concurrent subagents vs. 3 in `Codex CLI`; (3) **Small 4-system single-run sweep**—10-hour compute cost limits evaluation to 4 systems and 1 run/task (excluding `GPT-6.2`, `Gemini 4`, `GLM-5.3`, `Kimi K3.1`); (4) 16 tasks retain minor build/macro starter files and 109 inject verifier-placed auxiliary files at grading.
- **Unmeasured gaps and next controls**: Future refreshes should promote and expand the **2026 post-cutoff split** as the contamination-free primary track, evaluate `GPT-6.2` and `Claude Opus 5.5` under matched subagent concurrency caps, and add multi-release evolution and security/performance gates.
<!-- EVIDENCE:limitations:END -->
