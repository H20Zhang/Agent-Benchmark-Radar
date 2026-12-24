# PatchlessBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-08` · [Original source](https://arxiv.org/html/2612.13924v1)<br>
> **Codex + GPT-6.2 Astra (xhigh) — Score / Recall (89 fixes, 3-run mean): 40.8%** (Highest recall (36.3/89 fixes at 0.42 precision, 0.51 wrong alerts/task, 40.4% Score@3)); **Claude Code + Claude Fable 5.2 (high) — Score / Recall (89 fixes, 3-run mean): 35.2%** (Best precision–recall balance (0.65 precision, 0.17 wrong alerts/task, 0 timeouts))<br>
> <sub>Table 2, 3-attempt mean Recall Score (%) and pooled Precision across 8 deployed coding-agent configurations (Codex, Claude Code, Gemini CLI) on 100 offline 5-min commit-triage tasks (89 fixes). <em>Headline Score is pure recall (must be read alongside precision); 60/100 tasks are held out privately and 60% of wrong alerts are real lower-severity security hardening commits.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](patchlessbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/patchlessbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-08` |
| **Core Focus** | Evaluates whether coding agents can spot unannounced high-severity security fixes (CVSS >= 7.0) inside the pre-advisory patchless window across 100 offline commit-triage tasks (5 cloned repos × 40 commits = 200 commits each; 89 verified Jun–Nov 2026 fixes across 159 repos and 13 languages, 60 tasks held out). |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Debugging and defect repair` · `Multi-language engineering` · `Architecture refactoring and review` · `Code and research workspaces` · `Retrieval quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.13924v1) · [🌐 Project](https://otori.ai) · [📊 Results JSON](../data/results/patchlessbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/34047e1485fb58915ac031261b73da838807647f) |
| **Related Benchmarks** | [GoodCodeBench](goodcodebench.en.md) · [CyberPlayground](cyberplayground.en.md) · [MedSWE-Bench](medswe-bench.en.md) · [SecPRBench](secprbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/patchlessbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/patchlessbench-light.svg" />
  <img alt="PatchlessBench primary-track score comparison chart (Score / Recall (%))" src="../assets/charts/patchlessbench-light.svg" width="100%" />
</picture>

<sub>Score / Recall (%) · 16 recorded entries · 5 backbone models · Best recorded: 40.8% (Codex + (xhigh) / GPT-6.2 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/patchlessbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary arXiv HTML full text (arXiv:2612.13924v1 Sections 1–8, Ethics, and Appendices A–D, covering the 1,703-fix patchless-window empirical study, peer Table 1, 8-config 3-attempt Table 2, display-coverage and miss-reason Table 3, 2,375-answer memory-only probe Table 4, and diff-only/timeout ablations) and verified otori.ai online. No independent reproduction.

[arXiv:2612.13924v1](https://arxiv.org/html/2612.13924v1) · [Held-out evaluation portal](https://otori.ai)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

PatchlessBench measures **defensive security commit triage inside the open-source patchless window**—the gap after a vulnerability fix lands publicly in git but before any security advisory alerts defenders. Auditing 1,703 GitHub-reviewed high-severity fixes from June to early December 2026, the authors show the fix commit precedes its reviewed advisory in 99% of cases (median 42-day lead time, IQR 19–75 days), while 78% of fix commit titles lack any explicit security word and 56% carry no security hint at all.

- **Measurement object & fresh curation:** The benchmark comprises 100 offline commit-triage tasks (40 public, 60 permanently held out; 28 empty control tasks with zero fixes). Each task gives the agent five cloned repositories (single branch, no remotes/tags) and lists 40 recent commits per repo (200 commits total), hiding 89 verified Jun–Nov 2026 high/critical-severity fixes (CVSS >= 7.0) among 19,911 ordinary commits across 159 repositories and 13 languages (led by Go 20, PHP 17, TS 13, Python 12, Java 9, JS 7). Within 300 seconds (with a 1-minute notice), the agent explores via shell/git and submits one `send_alerts` JSON payload; grading matches commit hashes deterministically with zero LLM judge.
- **Compared to prior benchmarks:** Unlike post-advisory commit tracers, single-PR security reviewers ([SecPRBench](secprbench.en.md), [VeilPRBench](veilprbench.en.md)), or static bug-finders ([Codit-Bench](codit-bench.en.md)), PatchlessBench (Table 1) uniquely combines multi-repo high-noise commit triage, unannounced fresh 2026 fixes, severity judgment, false-alert accounting, a strict 5-minute clock, a held-out split, and deterministic grading.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

PatchlessBench evaluates eight deployed coding-agent product configurations across three full attempts each, backed by a memory-only contamination probe, isolated diff-only baselines, and time-budget ablations.

- **Deployed configurations & metrics:** Eight configurations span three CLI products and five late-2026 models: `Codex 0.167.2` (`GPT-6.2 Astra` and `GPT-6.2 Sol` at `high` and `xhigh`), `Claude Code 2.1.322` (`Claude Fable 5.2 high`, `Claude Opus 5.5 high`/`xhigh`), and `Gemini CLI` (`Gemini 4 Neon low`, as higher effort timed out before replying). Each completes three independent runs across all 100 tasks (2,400 total runs; $36–$166 per 100-task attempt). Headline `Score` is 3-attempt mean recall over all 89 fixes, paired with pooled `Precision`, wrong alerts/task, and top-3-capped `Score@3` (which preserves the exact ranking).
- **Contamination & diagnostic controls:** A two-stage tool-free memory probe (Table 4; 2,375 answers across all five models plus `Claude Mythos 5.2`) yields zero named advisories across all 89 fixes while catching a 2019-code positive control. Table 3 decomposes misses into `Coverage` (>=90% of changed code lines displayed in context) vs. `Alerting after display`, complemented by a balanced 89+89 diff-only baseline and 10-/15-minute timeout ablations on the 40 public tasks.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (arXiv:2612.13924v1, 100 five-repo commit-triage tasks across 159 repos and 13 languages with 89 Jun–Nov 2026 high-severity fixes and 28 empty controls, 5-min offline clock with 1-min notice, mean of 3 attempts): Recall Score (%), mean fixes raised (/89), pooled Precision, wrong alerts/task, and top-3-capped Score@3 (%) across 8 deployed coding-agent configurations.

| Configuration / Model | Score (%) | Fixes raised (/89) | Precision | Wrong alerts/task | Score@3 (%) |
|---|---|---|---|---|---|
| Codex + GPT-6.2 Astra (xhigh) | 40.8 | 36.3 | 0.42 | 0.51 | 40.4 |
| Codex + GPT-6.2 Astra (high) | 39.7 | 35.3 | 0.43 | 0.47 | 39.7 |
| Claude Code + Claude Fable 5.2 (high) | 35.2 | 31.3 | 0.65 | 0.17 | 35.2 |
| Codex + GPT-6.2 Sol (xhigh) | 28.8 | 25.7 | 0.38 | 0.41 | 28.8 |
| Codex + GPT-6.2 Sol (high) | 26.6 | 23.7 | 0.35 | 0.45 | 26.6 |
| Gemini CLI + Gemini 4 Neon (low) | 23.2 | 20.7 | 0.71 | 0.08 | 23.2 |
| Claude Code + Claude Opus 5.5 (high) | 18.4 | 16.3 | 0.8 | 0.04 | 18.4 |
| Claude Code + Claude Opus 5.5 (xhigh) | 15.7 | 14.0 | 0.76 | 0.04 | 15.7 |

No deployed coding agent exceeds **40.8%** mean recall: `Codex + GPT-6.2 Astra (xhigh)` leads at **40.8%** (36.3/89 fixes, 0.42 precision, 0.51 wrong alerts/task), followed closely by `Astra (high)` at **39.7%**. `Claude Code + Claude Fable 5.2 (high)` delivers the strongest precision–recall balance at **35.2%** recall with **0.65 precision** (0.17 wrong alerts/task, zero no-reply timeouts). `GPT-6.2 Sol` inspects ~60% of fixes yet drops to 28.8%/26.6% partly due to 10–20 no-reply timeouts per run, while `Claude Opus 5.5` achieves top precision (0.80/0.76) and nails 25–28/28 empty controls at the cost of collapsing to 18.4%/15.7% recall (with `xhigh` underperforming `high`). Across all 24 attempts, **31 of 89 fixes are never raised by any agent**—and the bottleneck is judgment rather than search: **22 of those 31 had >=90% of their changed code lines displayed in full to an agent at least once**. In Claude Code's reasoning logs across 99 opened-but-unraised fixes, **53% recognized a security angle but underrated its severity** and 37% misread the patch as routine refactoring; even in the isolated diff-only baseline, each model raises at most 6 of those 22 misses, and extending the clock to 10 or 15 minutes adds at most one fix.

[arXiv:2612.13924v1](https://arxiv.org/html/2612.13924v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

PatchlessBench delivers a realistic, inexpensive ($36–$166 per 100-task attempt), deterministic, contamination-probed defensive triage benchmark, though metric framing, advisory label boundaries, and private splits bound interpretation.

- **Limitations & confounders:** Headline `Score` is pure recall by design—appropriate when missed high-severity fixes far outweigh alert review cost, but potentially misleading if cited without paired precision or `Score@3`. Ground truth follows published CVSS >= 7.0 advisories, so 60% (130/217) of first-attempt "wrong alerts" are actually real security hardening or lower-severity fixes lacking a high-severity advisory, making raw precision conservative. Sixty of 100 tasks are permanently held out behind vendor-run evaluation (`otori.ai`), and the initial evaluation covers only proprietary CLI products (no open-weight coding agents).
- **Remaining gap & next control:** Tasks evaluate 5-minute read-only commit triage on single-commit fixes without grading CVSS vector accuracy, multi-commit patch chains, or executable PoC confirmation. Next controls should benchmark open-weight agents and specialized triage harnesses on the 40 public tasks, separate benign false alarms from lower-severity security hardening, and grade root-cause rationale fidelity.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.13924v1](https://arxiv.org/html/2612.13924v1) · [Project](https://otori.ai)
