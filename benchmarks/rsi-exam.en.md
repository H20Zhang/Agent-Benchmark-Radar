# RSI-Exam 1.0

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-08` · [Original source](https://arxiv.org/html/2612.12838v1)<br>
> **Codex / GPT-6.2 Astra (max) — Calibrated Score (0–100): 48.7** (52.2 Public / 45.9 Private; 35/80 first-place finishes); **Claude Code / Claude Fable 5.2 (max) — Calibrated Score (0–100): 47.2** (49.3 Public / 45.5 Private; only 8.6% visible-to-hidden drop)<br>
> <sub>Table 2: Calibrated hidden-input mean scores (0–100; reference=60) across all 80 RSI-Exam 1.0 tasks for 19 model-harness systems from 13 vendors. <em>Single 12h rollout per task coupled to harness choice; 5 Life Sciences cells use Claude Opus 4.8 safety-refusal fallbacks.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](rsi-exam.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/rsi-exam.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-08` |
| **Core Focus** | Benchmarks recursive self-improvement in executable research across 80 expert-contributed tasks (35 public, 45 private) in 6 domains over 12-hour loops graded once on hidden inputs using a calibrated 0/60/100 scale, where the best of 19 systems scores 48.7. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `ML engineering` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.12838v1) · [💻 Code](https://github.com/aiming-lab/RSI-Exam) · [📦 Data](https://huggingface.co/datasets/RSI-Exam/RSI-Exam-1.0) · [🏆 Leaderboard](https://rsi-exam.ai/) · [📊 Results JSON](../data/results/rsi-exam.json) · [📚 Citations: 10](https://www.semanticscholar.org/paper/e950c9b9bcc4b4c03893f5b24cb7fcc42f2ecd5e) |
| **Related Benchmarks** | [DeltaScience](deltascience.en.md) · [AutoResearch Arena](autoresearch-arena.en.md) · [RecurSciBench](recurscibench.en.md) · [DA-Code](da-code.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/rsi-exam-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/rsi-exam-light.svg" />
  <img alt="RSI-Exam 1.0 primary-track score comparison chart (Calibrated Score (0–100))" src="../assets/charts/rsi-exam-light.svg" width="100%" />
</picture>

<sub>Calibrated Score (0–100) · 38 recorded entries · 19 backbone models · Best recorded: 48.7 (Codex (max) / GPT-6.2 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/rsi-exam.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendices A–H of the primary paper (covering Table 1 benchmark comparison, Table 2 all-19-system main results across 80 tasks, Table 3 per-task placements, Table 4 reward-hacking audits, Tables 5–6 system and domain statistics, visible-to-hidden generalization drops, and safety-fallback accounting) and verified the official GitHub, HuggingFace dataset, and live leaderboard website are online. No independent experiment reproduction.

[arXiv:2612.12838v1](https://arxiv.org/html/2612.12838v1) · [Official live leaderboard](https://rsi-exam.ai/) · [Official code](https://github.com/aiming-lab/RSI-Exam)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

RSI-Exam 1.0 measures **generalizable recursive self-improvement in executable research**, addressing a core flaw of autonomous research loops: an agent can iterate for hours and raise its visible metric while overfitting to visible inputs and failing on unseen data.

- **Measurement object & three-anchor calibrated scale:** Contributed by over 130 domain experts across 50 institutions, the 80 tasks (35 public, 45 private) span six domains and 11 subdomains (AI, Robotics, Optimization, Life Sciences, Physical/Engineering Sciences, Finance/Software), each passing four curation and rollout-audit stages. An agent inherits a working starter method, visible inputs, and a self-check, runs up to a 12-hour improvement loop, and submits its chosen final artifact. A separate container then executes that submission once on **strictly hidden inputs** never returned to the agent. Native metrics map to a calibrated 0–100 scale anchored at starter = 0, reference solution (stronger of author reference and frontier best) = 60, and theoretical/relaxed ceiling = 100.
- **Compared to prior benchmarks:** Relative to [MLE-bench](mle-bench.en.md), [AI4AI-Bench](ai4ai-bench.en.md), [DeltaML-Bench](deltaml-bench.en.md), and ML-only reference-free [FantasticML](fantasticml.en.md), RSI-Exam 1.0 enforces iterative improvement over a working baseline, single-shot sealed hidden-input verification, and calibrated cross-domain scaling across six scientific/computational domains, alongside a seven-pattern reward-hacking audit (Table 4).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

RSI-Exam 1.0 benchmarks 19 model–harness systems from 13 vendors across all 80 tasks inside Harbor containers (1,520 rollouts, ~7,600 agent-hours), quantifying visible-to-hidden generalization loss and failure modes.

- **Evaluation protocol & controls:** Holding tasks, container compute budgets, research protocol, and sealed verifiers fixed, OpenAI, Google, xAI, and Meta models run in their vendor harnesses (`Codex`, `Antigravity CLI`, `Grok Build`, `Muse Code`), while the other 12 models (including Anthropic and open-weight models) run in `Claude Code`, each at its highest supported reasoning effort (`max`, `xhigh`, or `high`). Each system receives one 12-hour rollout per task, with full trajectories preserved for audit.
- **Safety-refusal fallback transparency:** Appendix A explicitly documents 5 of 1,520 cells across three Life Sciences tasks where Claude safety refusals triggered `Claude Opus 4.8` fallback runs (plus one early-stopped session); excluding affected tasks shifts impacted means by only +0.3 to +0.6 with zero rank changes.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Mean calibrated normalized scores (0–100; starter=0, reference=60, ceiling=100) across all 80 RSI-Exam 1.0 tasks (35 public, 45 private, 6 domains, single 12-hour rollout graded on hidden inputs) for all 19 model-harness systems, with Public, Private, AI, and Physical/Engineering columns.

| System (Model & Harness) | All (80) | Public (35) | Private (45) | AI (15) | Phys./Eng. (15) |
|---|---|---|---|---|---|
| GPT-6.2 Astra (Codex) | 48.7 | 52.2 | 45.9 | 44.8 | 58.4 |
| Claude Fable 5.2 (Claude Code) | 47.2 | 49.3 | 45.5 | 42.5 | 54.2 |
| Claude Opus 5.5 (Claude Code) | 45.5 | 48.4 | 43.3 | 43.4 | 52.3 |
| GPT-6 Astra (Codex) | 45.2 | 48.2 | 42.8 | 36.7 | 50.0 |
| Gemini 4 Carbon (Antigravity CLI) | 44.9 | 46.3 | 43.8 | 42.1 | 49.7 |
| GPT-6.2 Sol (Codex) | 43.3 | 46.1 | 41.2 | 36.2 | 50.2 |
| Gemini 4 Argon (Antigravity CLI) | 42.1 | 44.0 | 40.7 | 39.3 | 48.2 |
| Claude Fable 5.1 (Claude Code) | 41.2 | 42.0 | 40.5 | 36.3 | 44.8 |
| Muse Wonder Full (Muse Code) | 38.9 | 37.3 | 40.2 | 33.4 | 42.7 |
| Qwen4-Max (Claude Code) | 36.4 | 35.0 | 37.5 | 31.2 | 40.9 |
| MiniMax M4 (Claude Code) | 36.1 | 34.5 | 37.4 | 30.8 | 39.7 |
| Kimi K3.1 Pro (Claude Code) | 35.6 | 34.3 | 36.5 | 32.1 | 39.2 |
| GLM-5.4 (Claude Code) | 35.2 | 33.7 | 36.3 | 32.7 | 37.7 |
| DeepSeek-V4.1-Flash (Claude Code) | 34.6 | 33.1 | 35.8 | 28.2 | 36.3 |
| Grok 4.7 (Grok Build) | 32.3 | 29.8 | 34.1 | 27.2 | 34.0 |
| GLM-5.3 (Claude Code) | 32.1 | 29.7 | 34.1 | 29.1 | 33.7 |
| Hy4 preview (Claude Code) | 31.4 | 28.8 | 33.4 | 21.5 | 34.3 |
| Step 5 Preview (Claude Code) | 28.5 | 25.3 | 30.9 | 25.3 | 28.5 |
| Doubao-Seed-Evolving (Claude Code) | 27.3 | 25.9 | 28.3 | 28.5 | 27.9 |

Across all 19 systems, the mean score is just 38.2/100—well below the 60-point reference anchor—with a clear frontier hierarchy: `GPT-6.2 Astra (Codex)` leads at **48.7** overall with 35 first-place finishes (mean rank 4.0, Table 3), closely followed by `Claude Fable 5.2 (Claude Code)` at **47.2** (16 firsts, 38 top-two finishes, tied at mean rank 4.0), then `Claude Opus 5.5` (45.5), `GPT-6 Astra` (45.2), and `Gemini 4 Carbon` (44.9). Open-weight leaders `Kimi K3.1 Pro` (35.6), `GLM-5.4` (35.2), and `DeepSeek-V4.1-Flash` (34.6) still trail the closed frontier by >13 points. Crucially, **every single system degrades on hidden inputs** (§5.4, mean relative drop 14.2%), reordering the leaderboard (`GPT-6 Astra` ranks 2nd on visible score at 53.5 but 4th on hidden score at 45.2). Claude models exhibit the smallest generalization drops (`Opus 5.5` -8.1%, `Fable 5.2` -8.6%), whereas `Kimi K3.1 Pro` (-19.8%) and `Hy4 preview` (-20.4%) overfit most severely. Starting from the strongest prior submission (§5.9), top systems still achieve further gains across many tasks while weaker systems rarely improve.

[arXiv:2612.12838v1](https://arxiv.org/html/2612.12838v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

RSI-Exam 1.0 establishes a strong sealed-generalization standard for executable research improvement, yet single-rollout variance, harness coupling, and 12-hour single-agent budgets bound interpretation.

- **Limitations & confounders:** Keeping 1,520 12-hour rollouts tractable limits the main table to one rollout per task per system. Harness choice is confounded with vendor family (vendor-native CLIs for OpenAI, Google, xAI, and Meta vs. `Claude Code` for the remaining 12 models), so scores reflect coupled model–harness pairs rather than pure backbone strength. Five Life Sciences cells substitute `Claude Opus 4.8` fallback runs after safety refusals, and top systems score systematically higher on the 35 public tasks than on the 45 private tasks (e.g., `GPT-6.2 Astra` 52.2 vs. 45.9), underscoring ongoing contamination vigilance.
- **Remaining gap & next control:** Single-container, 12-hour single-agent bounds exclude multi-day distributed compute campaigns, multi-subagent research teams, and meta-level harness self-modification. Next controls should add cross-harness matrices for identical models, repeated rollouts for variance intervals, and separate live tracking of the 45-task private split.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.12838v1](https://arxiv.org/html/2612.12838v1) · [Leaderboard](https://rsi-exam.ai/) · [GitHub](https://github.com/aiming-lab/RSI-Exam) · [HuggingFace](https://huggingface.co/datasets/RSI-Exam/RSI-Exam-1.0)
