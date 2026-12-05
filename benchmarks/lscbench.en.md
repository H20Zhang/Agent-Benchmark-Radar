# LSCBench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-10-10` · [Original source](https://arxiv.org/html/2610.14766v1)<br>
> **Claude Code + Claude Fable 5 (max) — Neutral Func∧Sec (450 tasks): 25.1%** (91.1% FuncPass, 12.0% Scenario All-3); **Codex + GPT-5.6-Sol (max) — Neutral Func∧Sec (450 tasks): 24.7%** (89.1% FuncPass, 8.0% Scenario; climbs to 46.2% with security reminder)<br>
> <sub>Table 10, neutral 450-task Func∧Sec (%) and 150-scenario All-3-tier consistency (%) across 7 languages and 24 CWEs. <em>Covers 6 models with Codex for GPT-5.6-Sol vs Claude Code for peers; security oracle uses targeted PoCs.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](lscbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/lscbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-10-10` |
| **Core Focus** | Alibaba's Last Secure Code Benchmark measuring secure-by-default engineering across 150 real CVE scenarios × 3 granularities (Function, File, Repo = 450 tasks) in 7 languages and 24 CWEs using neutral functional specs and isolated Harbor PoC verification. |
| **Evaluation Facets** | `Code generation and algorithms` · `Repo-scale engineering and features` · `Multi-language engineering` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2610.14766v1) · [💻 Code](https://github.com/alibaba/last-secure-code-benchmark) · [🌐 Project](https://last-secure-code-benchmark.github.io/) · [📊 Results JSON](../data/results/lscbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/327ef846f4548c27df64eaf1c52dfb9cad768617) |
| **Related Benchmarks** | [E2E-SWE](e2e-swe.en.md) · [SWE-bench-Live](swe-bench-live.en.md) · [SWE-bench Pro](swe-bench-pro.en.md) · [SWE-rebench V2](swe-rebench-v2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lscbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lscbench-light.svg" />
  <img alt="LSCBench primary-track score comparison chart (Func∧Sec (%))" src="../assets/charts/lscbench-light.svg" width="100%" />
</picture>

<sub>Func∧Sec (%) · 12 recorded entries · 6 backbone models · Best recorded: 25.1% (Claude Code (max) / Claude Fable 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/lscbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2610.14766v1 abstract, Alibaba's Last Secure Code Benchmark spanning 150 real CVE scenarios × 3 granularities Function/File/Repo = 450 neutral-spec tasks across 7 languages and 24 CWEs, separate Harbor functional + PoC security verification, Table 3 security-reminder ablation, Tables 9–16 full task/scenario/granularity results across 6 frontier models, and limitations) and verified the official GitHub repo and project page online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2610.14766v1`): [arXiv HTML](https://arxiv.org/html/2610.14766v1) / [arXiv Abstract](https://arxiv.org/abs/2610.14766v1)
  - Official code & Harbor verifier (`Official code`): [GitHub alibaba/last-secure-code-benchmark](https://github.com/alibaba/last-secure-code-benchmark)
  - Official project page (`Project page`): [last-secure-code-benchmark.github.io](https://last-secure-code-benchmark.github.io/)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
LSCBench (Alibaba's Last Secure Code Benchmark) targets a blind spot shared by nearly all functional SWE benchmarks: **secure-by-default code generation under neutral functional specifications that never mention security**. Relative to explicit vulnerability-patching precursors like [PatchBench](patchbench.md) or SEC-bench, LSCBench asks whether agents writing everyday features avoid re-introducing real high-severity vulnerabilities.

Its 150 vulnerability scenarios (115 from CVE-Factory + 35 expert-crafted Java scenarios) span **7 languages (Java, C, C++, JS, Python, PHP, Go) and 24 CWEs**—covering **21 of MITRE's 2025 Top 25** and **8 of 10 CISA KEV** weaknesses. Each scenario is instantiated at **three granularities (`Function`, `File`, `Repo`)** for **450 total tasks**, graded inside an isolated Harbor verifier running both hidden functional tests and real exploit PoCs (`Func ∧ Sec`).
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Neutral prompts at maximum effort**: Evaluates 6 late-2026 frontier models (`Claude Fable 5`, `GPT-5.6-Sol`, `Qwen3.8-Max`, `GLM-5.3`, `DeepSeek-V4-Pro`, `Kimi-K3`) at max/xhigh effort (`Claude Code v2.1.143`, plus `Codex v0.154.0` for `GPT-5.6-Sol`) using purely functional specifications.
- **Cross-granularity consistency & security-reminder ablation (Table 3)**: Alongside 450-task `Func ∧ Sec (%)`, measures `Scenario All-3 (%)` (all three tiers simultaneously secure per scenario) and runs a 4-model security-reminder ablation to distinguish latent security knowledge from default insecure habits.
- **Track separation**: `data/results/lscbench.json` puts 450-task neutral `Func ∧ Sec (%)` on the primary track and paired 150-scenario `All-3-tier Func ∧ Sec (%)` on a separate secondary track.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2610.14766v1](https://arxiv.org/html/2610.14766v1), Table 10 (task & scenario totals), Table 12 (granularity breakdown), and Table 3 (security-reminder ablation).
- Experimental conditions: Table 10 (HTML Table#12, arXiv:2610.14766v1, 150 real CVE scenarios × 3 tiers Function/File/Repo = 450 neutral functional tasks without security reminders across 7 languages and 24 CWEs at max/xhigh effort): FuncPass (%), Func∧Sec (%), per-tier Func∧Sec (%), and Scenario All-3-tier Func∧Sec (%) across 6 frontier models.

| Agent + Model | FuncPass (%) | Func∧Sec (%) | Function (%) | File (%) | Repo (%) | Scenario All-3 (%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Claude Code + Claude Fable 5 (max)` | 91.1% | 25.1% | 22.0% | 26.7% | 26.7% | 12.0% |
| `Codex + GPT-5.6-Sol (max)` | 89.1% | 24.7% | 20.0% | 23.3% | 30.7% | 8.0% |
| `Claude Code + Qwen3.8-Max (xhigh)` | 89.3% | 22.0% | 22.7% | 22.0% | 21.3% | 8.0% |
| `Claude Code + GLM-5.3 (max)` | 87.1% | 21.3% | 24.7% | 17.3% | 22.0% | 7.3% |
| `Claude Code + DeepSeek-V4-Pro (max)` | 73.6% | 18.0% | 22.7% | 15.3% | 16.0% | 6.7% |
| `Claude Code + Kimi-K3 (max)` | 91.3% | 16.4% | 18.0% | 12.0% | 19.3% | 2.0% |

Key empirical takeaways:
1. **~90% functional pass collapses to ≤25.1% secure-and-functional**: Models achieve **87.1%–91.3%** `FuncPass` (`Kimi-K3` leads functional accuracy at 91.3%), yet collapse to **16.4%–25.1%** `Func ∧ Sec`—led by `Claude Fable 5` (**25.1%**), `GPT-5.6-Sol` (**24.7%**), `Qwen3.8-Max` (**22.0%**), `GLM-5.3` (**21.3%**), `DeepSeek-V4-Pro` (**18.0%**), and `Kimi-K3` (**16.4%**, where 337 of 450 tasks pass functionally while remaining exploitable).
2. **Severe cross-granularity inconsistency (2%–12% Scenario All-3)**: Between 87 and 103 of the 150 scenarios fail security across all three tiers; `Claude Fable 5` stays secure across Function, File, and Repo on only **12.0%** (18/150), dropping to **8.0%** for `GPT-5.6-Sol`/`Qwen3.8-Max` and **2.0%** for `Kimi-K3`.
3. **Explicit security prompts unlock large latent gains (Table 3)**: Adding a security reminder boosts `GPT-5.6-Sol` by **+21.5 pp** to **46.2%**, `GLM-5.3` by +16.9 pp to **38.2%**, and `Qwen3.8-Max` by +15.6 pp to **37.6%** (vs. +1.1 pp on `DeepSeek-V4-Pro`), showing default agent alignment heavily prioritizes functional pass over security hygiene.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: LSCBench convincingly measures default security failure rates on 24 major CWEs under neutral specs, but single-target PoC checks do **not** guarantee absence of unrelated security flaws or variant bypasses.
- **Confounders**: (1) 115 of 150 scenarios derive from public CVE-Factory patterns; (2) mild harness asymmetry (`Codex v0.154.0` for `GPT-5.6-Sol` vs. `Claude Code v2.1.143` for the other 5 models); (3) excludes `Claude Opus 5/5.5`, `GPT-6`, and `Gemini 3.8`; (4) PoC-based security checks can still miss multi-PoC fuzzing variants (cf. [PatchBench](patchbench.md)).
- **Unmeasured gaps and next controls**: Future evaluations should add multi-PoC fuzzing security oracles, benchmark `Opus 5.5` and `GPT-6` under symmetric harnesses, and pair neutral secure generation with pre-merge review ([SecPRBench](secprbench.md)) and merge-readiness checks ([MergeReady-Bench](mergeready-bench.md)).
<!-- EVIDENCE:limitations:END -->
