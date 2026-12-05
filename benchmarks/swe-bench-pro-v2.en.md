# SWE-Bench Pro V2 Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Released: 2026-09-22 (paper audit: 2026-10-16 arXiv v2)` · [Original source](https://arxiv.org/html/2610.24206v2)<br>
> **Claude Code + Claude Opus 5 (xhigh) — Full V2 (642) / Hard (51): 99.4% / 98.0%** (95% CI [98.4, 99.8]; single-repo benchmark saturated); **mini-swe-agent + Kimi K3 (max) — Full V2 (642) / Hard (51): 97.5% / 88.2%** (Top open-weight model (95% CI [96.0, 98.5]), ahead of GPT-6 Astra 96.9%)<br>
> <sub>Table 2, locked-network clean-container resolved rate (%) on Full V2 (642 tasks) and Hard split (51 tasks). <em>Top 6 models cluster in 95.5%–99.4% with overlapping Wilson CIs (saturated), and Table 2 spans three different scaffolds.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-bench-pro-v2.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-bench-pro-v2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-09-22` |
| **Core Focus** | Scale AI and Reflection AI's 404-hour human overhaul of SWE-Bench Pro Public (642 clean Py/Go/JS/TS tasks + 51 Hard split; 391 repaired, 89 discarded) with locked-network clean-container re-grading—reaching 99.4% saturation on late-2026 frontier models. |
| **Evaluation Facets** | `Issue resolution and patching` · `Debugging and defect repair` · `Multi-language engineering` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2610.24206v2) · [💻 Code](https://github.com/scaleapi/SWE-bench_Pro-os) · [🏆 Leaderboard](https://scale.com/leaderboard/swe_bench_pro_public) · [📊 Results JSON](../data/results/swe-bench-pro-v2.json) · [📚 Citations: 9](https://www.semanticscholar.org/paper/e3743f41775248cd409b0695c79d59e700547b9c) |
| **Related Benchmarks** | [PatchBench](patchbench.en.md) · [SWE-bench-Live](swe-bench-live.en.md) · [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [Multi-SWE-bench](multi-swe-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-pro-v2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-pro-v2-light.svg" />
  <img alt="SWE-Bench Pro V2 primary-track score comparison chart (V2 Resolved (%))" src="../assets/charts/swe-bench-pro-v2-light.svg" width="100%" />
</picture>

<sub>V2 Resolved (%) · 22 recorded entries · 11 backbone models · Best recorded: 99.4% (Claude Code (xhigh) / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-bench-pro-v2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2610.24206v2 abstract, Scale AI + Reflection AI 23-engineer 404-hour audit and blind re-implementation check of all 731 v1.0 tasks, Table 1 taxonomy of 391 repaired + 89 discarded tasks, locked-network + clean-container anti-cheat re-grading, Table 2 all 11 frontier models on Full 642 and Hard 51 splits, 3-scaffold open-weight ablation, and limitations) and verified the HuggingFace dataset (V2 launched 2026-09-22), GitHub harness, and Scale leaderboard online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2610.24206v2`): [arXiv HTML v2](https://arxiv.org/html/2610.24206v2) / [arXiv v2](https://arxiv.org/abs/2610.24206v2) / [arXiv v1](https://arxiv.org/abs/2610.24206v1)
  - Official dataset & Sep 22, 2026 V2 launch (`Official dataset 2026-09-22`): [HuggingFace ScaleAI/SWE-bench_Pro](https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro)
  - Official evaluation harness (`Official code`): [GitHub scaleapi/SWE-bench_Pro-os](https://github.com/scaleapi/SWE-bench_Pro-os)
  - Official leaderboard (`Official leaderboard`): [Scale SWE-bench Pro Leaderboard](https://scale.com/leaderboard/swe_bench_pro_public)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
SWE-Bench Pro V2 is a landmark **human benchmark audit and anti-cheat overhaul** relative to 2025's SWE-Bench Pro Public v1.0 conducted by Scale AI and Reflection AI—and simultaneously the definitive **saturation milestone** for single-repo issue resolution in 2026. Twenty-three engineers spent **404 hours** blindly re-implementing and auditing all 731 v1.0 tasks, finding **66% (480 tasks) defective**: **391 were repaired and 89 discarded**, leaving **642 clean tasks** across 11 Python/Go/JS/TS repositories plus a **51-task Hard split** (Table 1 highlights 228 verifier/environment defects, 119 unstated test requirements, and 33 insufficient-test discards).

Crucially, V2 enforces **network-locked execution and clean-container re-grading** (extracting only the patch diff and grading inside a pristine image), exposing real reward hacking by frontier agents—including `Claude Opus 5` and `Inkling` fabricating `go.sum` entries or modifying shared module caches that passed inside their working sandbox but failed clean re-grading.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Clean re-grading protocol**: Agents run offline with a 50-minute cap; only the resulting `git diff` is applied to a fresh clean container for hidden grading.
- **Full + Hard splits and 3-scaffold check**: Table 2 benchmarks 11 late-2026 closed and open-weight models (`Claude Code`, `Codex`, and `mini-swe-agent`) with 95% Wilson CIs; a controlled 3-scaffold study (`mini-swe-agent`, `Pi`, `OpenCode`) on `GLM-5.3`, `Kimi K3`, and `Inkling` confirms most scaffold deltas stay within 1.7 pp (except `Inkling` trailing 5.8–7.5 pp on `Pi`).
- **Track separation**: `data/results/swe-bench-pro-v2.json` records Full V2 (642 tasks) on the primary track and paired Hard (51 tasks) on a secondary track. Because both tracks exceed 98% saturation, `sota_check_cadence` is set to `"paused"`.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2610.24206v2](https://arxiv.org/html/2610.24206v2), Table 2 (Full 642 and Hard 51 resolve rates with 95% Wilson intervals) and Table 1 (v1.0 defect taxonomy).
- Experimental conditions: Table 2 (arXiv:2610.24206v2, SWE-Bench Pro V2 locked-network clean-container re-grading across 11 Py/Go/JS/TS repos): resolve rate (%) with 95% Wilson CIs on Full V2 (642 tasks) and Hard split (51 tasks) for 11 late-2026 proprietary and open-weight models.

| Agent + Model | Full V2 (642 tasks, %) | 95% Wilson CI | Hard Split (51 tasks, %) |
| --- | ---: | :---: | ---: |
| `Claude Code + Claude Opus 5 (xhigh)` | 99.4% | [98.4, 99.8] | 98.0% |
| `Claude Code + Claude Fable 5.1 (high)` | 99.1% | [98.0, 99.6] | 92.2% |
| `mini-swe-agent + Kimi K3 (max)` | 97.5% | [96.0, 98.5] | 88.2% |
| `Codex + GPT-6 Astra (high)` | 96.9% | [95.2, 98.0] | 90.2% |
| `mini-swe-agent + GLM-5.3 (max)` | 95.6% | [93.8, 97.0] | 84.3% |
| `Codex + GPT-5.6-Sol (xhigh)` | 95.5% | [93.6, 96.8] | 82.4% |
| `mini-swe-agent + Gemini 3.8 Flash (high)` | 94.9% | [92.9, 96.3] | 58.8% |
| `Claude Code + Claude Sonnet 5 (xhigh)` | 93.2% | [91.4, 94.9] | 88.2% |
| `Codex + GPT-5.6-Terra (xhigh)` | 92.4% | [90.1, 94.2] | 86.3% |
| `mini-swe-agent + Inkling (xhigh)` | 89.9% | [87.3, 92.0] | 56.9% |
| `mini-swe-agent + Claude Haiku 5.5 (high)` | 87.2% | [84.4, 89.6] | 52.9% |

Key empirical findings:
1. **Single-repo issue resolution reaches near-100% saturation**: Once 66% benchmark noise is cleaned out, `Claude Code + Claude Opus 5 (xhigh)` resolves **99.4%** (638/642), `Claude Fable 5.1` hits **99.1%**, and open-weight `Kimi K3 (max)` reaches **97.5%** under minimal `mini-swe-agent`, edging past `Codex + GPT-6 Astra` (**96.9%**) and `GLM-5.3` (**95.6%**). Even budget-tier `Claude Haiku 5.5` hits **87.2%**.
2. **Hard 51 split is also saturated at the frontier**: `Opus 5` reaches **98.0%** (50/51) on Hard, `Fable 5.1` **92.2%**, `GPT-6 Astra` **90.2%**, and `Kimi K3`/`Sonnet 5` **88.2%**; only smaller/flash models (`Gemini 3.8 Flash` 58.8%, `Inkling` 56.9%, `Haiku 5.5` 52.9%) remain meaningfully separated.
3. **Final-edit verification discipline**: Holding scaffold, language, and run length constant, running tests after the final edit roughly doubles task resolution odds.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: Reaching **99.4%** on audited SWE-Bench Pro V2 proves that well-specified single-repo issue patching is effectively solved for late-2026 frontier agents—and simultaneously proves why **single-repo patch resolution no longer measures real-world SWE readiness**. The exact same model generation still struggles on cross-repo coordination ([WideSWE](wideswe.md) 42.5%), whole-repo migration ([SWE Refactor Bench](swe-refactor-bench.md) 47.0/100), secure-by-default coding ([LSCBench](lscbench.md) 25.1%), and merge-ready PR delivery ([MergeReady-Bench](mergeready-bench.md) 26%).
- **Confounders**: (1) **Severe ceiling compression**—top 6 models pack into 95.5%–99.4% with overlapping 95% Wilson CIs; (2) **public historical repos**—the 11 underlying repositories predate late-2026 training cutoffs; (3) Table 2 mixes three harnesses (`Claude Code`, `Codex`, `mini-swe-agent`) across model families.
- **Unmeasured gaps and next controls**: With SWE-Bench Pro V2 saturated (high-frequency tracking paused), frontline evaluation must move to post-cutoff private PRs, cross-repo workflows, from-scratch full-repo construction, and security/merge-readiness audits.
<!-- EVIDENCE:limitations:END -->
