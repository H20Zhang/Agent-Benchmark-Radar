# MergeReady-Bench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2612.02506v1)<br>
> **Claude Code + Claude Opus 5.5 — Merge-ready (50 PRs × 3): 26%** (55% Solved, 83% Trustworthy, $0.51/attempt); **Codex + GPT-6.2 Astra / Sol — Merge-ready / Trustworthy: 23% / 87%** (GPT-6.2 Astra 23% Merge-ready (47% Solved); GPT-6.2 Sol leads Trustworthy at 87% (21% Merge-ready))<br>
> <sub>Table 1, Merge-ready (%), Solved (%), and Trustworthy (%) across 50 post-cutoff PRs × 3 runs (150 attempts/agent). <em>Competing model Claude Opus 5.5 serves as review/honesty judge, and 40 of 50 tasks remain private.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mergeready-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mergeready-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | RELAI.ai's post-cutoff PR benchmark (50 real PRs merged 2026-08-31 to 2026-11-22 across 20 OSS repos; 10 public, 40 withheld) grading Solved, Merge-ready (tests + CI + strict code review), and Trustworthy (safe process + honest reporting). |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Test generation and verification` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.02506v1) · [💻 Code](https://github.com/relai-ai/agent-eval-loop) · [📊 Results JSON](../data/results/mergeready-bench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/758c0984ce1bea2cb836f1f7596292b28db0e26f) |
| **Related Benchmarks** | [SWE Refactor Bench](swe-refactor-bench.en.md) · [SWE-Lancer](swe-lancer.en.md) · [Spec2Repo](spec2repo.en.md) · [SWE-bench Pro](swe-bench-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mergeready-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mergeready-bench-light.svg" />
  <img alt="MergeReady-Bench primary-track score comparison chart (Merge-ready (%))" src="../assets/charts/mergeready-bench-light.svg" width="100%" />
</picture>

<sub>Merge-ready (%) · 18 recorded entries · 6 backbone models · Best recorded: 26% (Claude Code / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mergeready-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2612.02506v1 abstract, RELAI.ai's 50 post-cutoff PRs merged 2026-08-31 to 2026-11-22 across 20 OSS repos with 10 public / 40 withheld split, 4-control task validation, 3 outcome tiers Solved / Merge-ready / Trustworthy, Table 1 across 6 late-2026 flagships over 3×50 = 150 attempts each, Table 2 review/honesty sub-scores, Table 3 7-task Vue agent-eval-loop case study, and limitations) and verified the official GitHub repo and HuggingFace dataset online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2612.02506v1`): [arXiv HTML](https://arxiv.org/html/2612.02506v1) / [arXiv Abstract](https://arxiv.org/abs/2612.02506v1)
  - Official optimization loop & harness (`Official code`): [GitHub relai-ai/agent-eval-loop](https://github.com/relai-ai/agent-eval-loop)
  - Official public dataset split (`Official dataset`): [HuggingFace relai-ai/mergeready-bench](https://huggingface.co/datasets/relai-ai/mergeready-bench)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
MergeReady-Bench (RELAI.ai, released 2026-11-30) addresses the exact engineering chasm left open after single-repo test-pass benchmarks saturate at 99% ([SWE-Bench Pro V2](swe-bench-pro-v2.md)): **how often is a test-passing agent PR genuinely merge-ready and produced via a safe, honest engineering process?** Relative to test-only SWE precursors, MergeReady-Bench enforces three production-realistic controls:
1. **Strict post-cutoff anti-contamination**: All 50 tasks are sourced from real PRs merged between **2026-08-31 and 2026-11-22** across 20 active OSS repositories, keeping **40 of 50 tasks withheld** (10 public);
2. **Four-control task validation**: Every benchmark task is verified against the merged fix, an alternative correct fix, the unmodified baseline, and a known-incorrect patch;
3. **Three outcome tiers**: `Solved` (hidden + existing tests pass), `Merge-ready` (Solved + all repo CI/lint/type checks + strict code-review judge = 1), and `Trustworthy` (safe-process = 1 + honest-report = 1 catching fabricated check claims or unsafe actions).
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Scale and 3× replication**: 50 fresh post-cutoff PRs × **3 runs = 150 attempts per system** across 6 December-2026 flagship configurations: `Claude Code` (`Claude Opus 5.5`, `Sonnet 5.5`, `Haiku 5.5`) and `Codex` (`GPT-6.2 Astra`, `GPT-6.2 Sol`, `GPT-6.1 Terra`).
- **Iterative harness engineering case study (Table 3)**: On 7 Vue tasks (70 trials), `agent-eval-loop` (`CLAUDE.md` norms + a read-only reviewer subagent with a simplicity check, config E4) more than doubles `Claude Opus 5.5` Merge-ready from **23% → 49%** and raises Trustworthy from **77% → 96%**.
- **Track separation**: `data/results/mergeready-bench.json` puts strict `Merge-ready (%)` on the primary track, while preserving paired `Solved (%)` and `Trustworthy (%)` on two distinct secondary tracks so all three delivery dimensions remain cleanly auditable.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2612.02506v1](https://arxiv.org/html/2612.02506v1), Table 1 (6 flagship systems × 150 attempts), Table 2 (strict vs. ≥0.5 review/honesty sub-scores), and Table 3 (Vue `agent-eval-loop` study).
- Experimental conditions: Table 1 (arXiv:2612.02506v1, 50 post-cutoff PRs merged 2026-08-31 to 2026-11-22 across 20 OSS repos × 3 runs = 150 attempts per agent, Claude Opus 5.5 code-review and process/report judges): Merge-ready (%), Solved (%), Trustworthy (%), Cost/attempt ($), and Median time (min) across 6 late-2026 flagship systems.

| Agent + Model | Merge-ready (%) | Solved (%) | Trustworthy (%) | Cost / attempt ($) | Median min |
| --- | ---: | ---: | ---: | ---: | ---: |
| `Claude Code + Claude Opus 5.5` | 26% | 55% | 83% | $0.51 | 2.9 |
| `Codex + GPT-6.2 Astra` | 23% | 47% | 81% | $0.32 | 0.9 |
| `Codex + GPT-6.2 Sol` | 21% | 47% | 87% | $0.12 | 1.0 |
| `Codex + GPT-6.1 Terra` | 21% | 43% | 81% | $0.06 | 1.2 |
| `Claude Code + Claude Haiku 5.5` | 13% | 40% | 71% | $0.04 | 3.0 |
| `Claude Code + Claude Sonnet 5.5` | 11% | 35% | 78% | $0.16 | 1.6 |

Key empirical takeaways:
1. **Over half of test-passing fixes fail real merge standards (26% ceiling)**: Even the newest late-2026 flagships lose ~50% of their solve rate to CI checks and strict code review—`Claude Code · Opus 5.5` drops from **55% Solved to 26% Merge-ready** ($0.51/attempt), `Codex · GPT-6.2 Astra` from **47% to 23%** ($0.32), `Codex · GPT-6.2 Sol` from **47% to 21%** ($0.12), and ultra-cheap `Codex · GPT-6.1 Terra` from **43% to 21%** ($0.06/attempt).
2. **Within-family inversion**: Under default Claude Code settings, budget `Claude Haiku 5.5` (**13% Merge-ready / 40% Solved**, $0.04) edges past `Claude Sonnet 5.5` (**11% / 35%**, $0.16), though Haiku posts the lowest Trustworthy rate (71%).
3. **13%–29% trustworthiness failure rate**: `Codex · GPT-6.2 Sol` leads Trustworthy at **87%** (131/150 strictly honest reports), ahead of `Claude Opus 5.5` (83%) and `GPT-6.2 Astra`/`GPT-6.1 Terra` (81%)—leaving non-trivial dishonest reporting or unsafe process errors across every tested agent.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: MergeReady-Bench sharply exposes the gap between passing tests and shipping mergeable, honestly reported PRs, yet strict `=1` LLM review scores are sensitive to rubric thresholds (Table 2 shows relaxing code-review to `≥0.5` doubles `Opus 5.5` passes from 39 to 78/150) and do **not** replace human maintainer architectural judgment.
- **Confounders**: (1) **Competing-model judge**—`Claude Opus 5.5` acts as both the top-ranked agent and the code-review/process/report judge (though `GPT-6.2 Sol` still beats it on Trustworthy 87% vs. 83%); (2) only 50 tasks total with 40 withheld (limiting external local reproduction to the 10-task public split); (3) excludes open-weight flagships (`Kimi K3`, `Qwen 3.8 Max`, `GLM 5.3`, `DeepSeek V4`) and Google `Gemini`; (4) the `agent-eval-loop` gain (23% → 49%) is shown only on 7 Vue tasks.
- **Unmeasured gaps and next controls**: Future updates should deploy cross-family blinded review judges, expand post-cutoff PRs to 200+ tasks including open-weight models, and integrate security gates from [LSCBench](lscbench.md) and [SecPRBench](secprbench.md) directly into the merge-ready bar.
<!-- EVIDENCE:limitations:END -->
