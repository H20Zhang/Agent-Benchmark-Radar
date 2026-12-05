# SWE-bench: foundation benchmark for repository-level GitHub issue resolution

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2023-10-10` · [Original source](https://arxiv.org/html/2310.06770v3)<br>
> **Claude 2 (BM25, v1) — % Resolved (Full 2,294): 1.96%** (initial v1 BM25 best); **Claude 3 Opus (BM25, v3) — % Resolved (Full 2,294): 3.79%** (v3 Table 5 best)<br>
> <sub>Original paper Section 1 and Table 5 (BM25 retrieval across 2,294 full test instances; initial v1 best Claude 2 at 1.96%, v3 added Claude 3 Opus at 3.79%; Oracle retrieval Claude 2 reached 4.80%). <em>The original paper evaluated single-turn BM25/Oracle patch generation rather than interactive terminal agents; later human audits revealed high rates of underspecified issues and overly strict tests in the full 2,294 set.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🏛️ Foundation · `2023-10-10` |
| **Core Focus** | Repository-level software engineering benchmark of 2,294 real GitHub issues and resolving pull requests across 12 popular Python codebases, graded by applying generated git patches and running fail-to-pass and pass-to-pass unit tests. |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Debugging and defect repair` · `Code and research workspaces` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2310.06770) · [💻 Code](https://github.com/SWE-bench/SWE-bench) · [📦 Data](https://huggingface.co/datasets/princeton-nlp/SWE-bench) · [🏆 Leaderboard](https://www.swebench.com/) · [📊 Results JSON](../data/results/swe-bench.json) · [📚 Citations: 5,337](https://www.semanticscholar.org/paper/94a5f96308729e31c1ffbc0f0618db87795092fe) |
| **Related Benchmarks** | [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [SWE-bench Verified](swe-bench-verified.en.md) · [SWE-Lancer](swe-lancer.en.md) · [SWE-bench-Live](swe-bench-live.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-light.svg" />
  <img alt="SWE-bench primary-track score comparison chart (% Resolved)" src="../assets/charts/swe-bench-light.svg" width="100%" />
</picture>

<sub>% Resolved · 19 recorded entries · 11 backbone models · Best recorded: 52.62% (Sonar Foundation Agent / Claude Opus 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full paper (three-stage construction pipeline, Tables 2–18, and Section 7 discussion) and verified the official GitHub repository and live swebench.com leaderboard JSON; no experiment reproduction.

[arXiv:2310.06770v3](https://arxiv.org/html/2310.06770v3) · [Official code](https://github.com/SWE-bench/SWE-bench) · [Official Leaderboard](https://www.swebench.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

SWE-bench elevated coding evaluation from isolated short functions to **end-to-end issue resolution over large, real-world open-source repositories**, establishing the foundation coordinate system for modern software engineering agents.

- **Three-stage construction pipeline:** Starting from 93,139 merged pull requests across 12 popular Python repositories (including Django, SymPy, scikit-learn, Sphinx, and Matplotlib, spanning up to 800K LoC), the authors filtered to 11,407 PRs linked to GitHub issues that modified test files, then ran execution validation to keep only instances with at least one `FAIL_TO_PASS` test transition and clean `PASS_TO_PASS` regressions—yielding 2,294 test instances (plus 225 dev instances across 6 repos and the 300-task SWE-bench Lite subset).
- **Task formulation & executable grading:** Given an issue description and the repository at `base_commit`, a system outputs a unified diff patch. The harness applies hidden tests and the proposed patch inside an isolated environment, awarding `% Resolved` only if the patch applies and every `FAIL_TO_PASS` and `PASS_TO_PASS` test passes.
- **Genealogy & shift from predecessors:** Relative to standalone function synthesis (HumanEval, MBPP) and similarity-scored repository completion (RepoBench), SWE-bench introduced executable cross-file localization and regression-safe patching, catalyzing agent scaffolds such as SWE-agent, OpenHands, AutoCodeRover, and Agentless.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

SWE-bench evaluations span two fundamentally different regimes—single-turn retrieval prompting in the original paper versus multi-step interactive agents on the live leaderboard—requiring strict protocol separation.

- **Original non-interactive baseline (Table 5 & Table 18):** The paper fed BM25-retrieved files (13k/27k/50k context) or oracle gold-edited files in a single turn. Longer noisy retrieval degraded Claude 2 from 1.96% to 1.22% (Table 2), and patch application rates remained low (GPT-4-turbo applied on only 26.90% of instances).
- **Live Full Test leaderboard:** Submissions on swebench.com run arbitrary tool-using agents inside Docker containers, varying in backbone ensembles (e.g., SAGE combines Claude 4.5 Sonnet and GPT-5), rollout counts (`1` vs. `2+` attempts), and independent trajectory verification (`checked=True`). Scores therefore represent system-level outcomes rather than controlled single-model rankings.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official swebench.com Full Test leaderboard across all 2,294 Python issue instances ranked by % Resolved; agent scaffolds and attempt counts vary across submissions, while original Paper Table 5 BM25 baselines (1.97%–3.79%) are analyzed separately.

| System / Model | Full Test % Resolved | Attempts | Verified Run |
|---|---|---|---|
| Sonar Foundation Agent + Claude 4.5 Opus | 52.62 | 1 | — |
| Salesforce AI Research SAGE (bash-only) | 44.25 | 2+ | — |
| Atlassian Rovo Dev (2025-06-05) | 41.98 | 1 | — |
| Amazon Q Developer Agent (v20250405-dev) | 37.10 | 2+ | — |
| SWE-agent 1.0 (Claude 3.7 Sonnet) | 33.83 | 1 | Yes |
| OpenHands + CodeAct v2.1 (Claude 3.5 Sonnet) | 29.38 | 1 | Yes |
| AutoCodeRover-v2.0 (Claude 3.5 Sonnet) | 24.89 | 1 | — |
| SWE-agent + Claude 3.5 Sonnet | 18.13 | 1 | Yes |

Source: [Official swebench.com Test Leaderboard (leaderboards.json, n=2,294) + Paper Table 5](https://www.swebench.com/).

- **Two-year leap from 1.96% to 52.62%:** Under the paper's BM25 retrieval setup, the best initial model was `Claude 2` at `1.96%` (v3 Table 5 added `Claude 3 Opus` at `3.79%`, `GPT-4-turbo` `1.31%`, `SWE-Llama 13B` `0.70%`; Oracle retrieval topped out at `4.80%`). Interactive coding agents drove rapid gains on the full 2,294 set: `SWE-agent + Claude 3.5 Sonnet` (`18.13%`), `OpenHands + CodeAct v2.1` (`29.38%`), `SWE-agent 1.0 + Claude 3.7 Sonnet` (`33.83%`), and `Sonar Foundation Agent + Claude 4.5 Opus` (`52.62%`, single attempt).
- **Why Full Test (52.62%) trails Verified (79.2%):** The gap is heavily driven by measurement noise rather than pure difficulty—OpenAI's subsequent 93-developer audit flagged **68.3%** of raw SWE-bench instances for underspecified prompts (38.3%) or overly narrow tests (61.1%), systematically rejecting valid patches. Meanwhile, the 300-task Lite subset reached `60.33%` (`ExpeRepair-v1.0 + Claude 4 Sonnet`), reflecting easier subsampling rather than cleaner verification.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

While SWE-bench established repository-level evaluation, raw full-set scores conflate true engineering skill with noisy ground-truth tests, Python-only repo bias, and static corpus contamination.

- **Limitations & confounders:** First, unscreened full-set tests frequently assert exact error strings or implementation choices absent from the issue text, creating false negatives. Second, all 12 repositories are historical open-source Python packages exposed to pre-training, and embedded screenshots (32% of Matplotlib issues) are inaccessible to text-only setups. Third, unit-test passing ignores code maintainability and complexity regressions (Appendix C.7 notes higher cyclomatic complexity in model patches).
- **Remaining gap & next coordinate:** These exact limitations directly spawned four follow-on benchmarks: human-filtered Python evaluation (SWE-bench Verified), visual frontend engineering (SWE-bench Multimodal), cross-language generalization (Multi-SWE-bench, SWE-bench Multilingual), and contamination-resistant live/enterprise suites (SWE-bench-Live, SWE-bench Pro).
<!-- EVIDENCE:limitations:END -->
