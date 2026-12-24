# Codit-Bench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.01110v1)<br>
> **mini-swe-agent (read-only) + Claude Opus 5 — PassRate / F1 (516 tasks): 48.06% / 50.15%** (248/516, 52.43% Precision, $2.118/task); **mini-swe-agent (read-only) + GPT-6.1 Sol — PassRate / Prec. (516 tasks): 43.99% / 27.19%** (227/516, 33.60% F1, $0.184/task; paired 50-task finding trails fixing by 48–50 pp)<br>
> <sub>Table 4, Recall/PassRate (%), Precision (%), and F1 (%) across 11 LLMs on 516 read-only static code-auditing tasks across 39 OSS repositories (50-step cap, no execution). <em>75.4% of tasks derive from SWE-bench Verified/Pro repos, all three semantic judges are evaluated models, and Precision penalizes real non-target bugs.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](codit-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/codit-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | A 516-task read-only static code-auditing benchmark across 39 OSS repositories that pairs bounded function call graphs with behavioral specifications to evaluate unknown-bug discovery without execution or issue hints. |
| **Evaluation Facets** | `Issue resolution and patching` · `Debugging and defect repair` · `Architecture refactoring and review` · `Code and research workspaces` · `Answer quality` · `Efficiency and cost` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.01110v1) · [💻 Code](https://github.com/fmagent-project/Codit-Bench) · [📦 Data](https://huggingface.co/datasets/FM-Agent/Codit-Bench) · [🌐 Project](https://fm-agent.ai/codit_bench) · [📊 Results JSON](../data/results/codit-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/c341380344b1abf3b751f66453fc9b8dcfaddb28) |
| **Related Benchmarks** | [SWE-Lancer](swe-lancer.en.md) · [GoodCodeBench](goodcodebench.en.md) · [MergeReady-Bench](mergeready-bench.en.md) · [PatchlessBench](patchlessbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/codit-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/codit-bench-light.svg" />
  <img alt="Codit-Bench primary-track score comparison chart (PassRate (%))" src="../assets/charts/codit-bench-light.svg" width="100%" />
</picture>

<sub>PassRate (%) · 22 recorded entries · 11 backbone models · Best recorded: 48.06% (mini-swe-agent (read-only) / Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/codit-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2612.01110v1 abstract, 516 read-only code-auditing bug-finding tasks with bounded call graphs and behavioral specifications, 3-judge majority-vote evaluator with 97.5% human agreement, Table 4 results across 11 LLMs, Section 5.2 paired 50-task bug-finding vs. bug-fixing 48–50 pp gap, Table 5 call-graph scaling, Table 7 reasoning patterns, and Section 6 limitations) and verified the official website, GitHub repo, and HuggingFace dataset online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2612.01110v1`): [arXiv HTML](https://arxiv.org/html/2612.01110v1) / [arXiv Abstract](https://arxiv.org/abs/2612.01110v1)
  - Official code & evaluation harness (`Official code`): [GitHub fmagent-project/Codit-Bench](https://github.com/fmagent-project/Codit-Bench)
  - Official dataset (`Official dataset`): [HuggingFace FM-Agent/Codit-Bench](https://huggingface.co/datasets/FM-Agent/Codit-Bench)
  - Official project page (`Project page`): [fm-agent.ai/codit_bench](https://fm-agent.ai/codit_bench)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
Codit-Bench (released 2026-12-01) isolates **proactive static code auditing—finding unknown software bugs without issue reports, PR diffs, or program execution**. Relative to issue-driven bug-fixing precursors ([SWE-bench Verified](swe-bench-verified.en.md), [SWE-bench Pro](swe-bench-pro.en.md)), security-only [SecPRBench](secprbench.en.md), and diff-scoped code review suites, Codit-Bench introduces three key shifts in evaluation design:
1. **Bounded call graphs plus leak-free behavioral specifications**: Each task $\mathcal{T}=(C,G,S;Y)$ supplies the buggy codebase $C$, a function-level call graph $G=(V,E)$ bounding the target scope, and a behavioral specification $S$ conveying expected semantics without revealing the bug. Models inspect files strictly read-only and return predicted faulty function sets paired with trigger conditions, faulty operations, and root-cause explanations.
2. **Automated multi-repo pipeline at 516-task scale**: Converts real GitHub issue/PR pairs across **39 OSS repositories** into 516 tasks (307 from SWE-bench Verified, 82 from SWE-Bench Pro, 127 from recent issues) covering 8 general bug categories and annotated along 8 difficulty/criticality dimensions.
3. **Paired bug-finding vs. bug-fixing diagnosis**: Overlapping tasks with SWE-Bench Pro allow direct matched measurement of how much harder discovering an unknown bug is than repairing a reported one.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Uniform read-only agent loop**: All 11 LLMs across 6 model families run in a modified read-only `mini-swe-agent` limited strictly to file reading and code search (50-step cap; execution, code editing, web access, and git history disabled).
- **Function-set match + 3-model majority semantic judge**: Predictions require exact faulty-function set matching plus semantic root-cause agreement voted by three cross-family judges (`GPT-6.1-Sol`, `DeepSeek-v4.1-Flash`, `Qwen-3.8-Flash`, $\ge 2/3$ match). Across 5,676 runs, all three judges unanimously agree on **98.61%** (only 1.39% 2–1 splits); two experienced human developers agree with unanimous verdicts on **39/40 (97.5%)** and side with the majority on **20/20** split cases.
- **Paired fixing comparison (Section 5.2)**: Re-runs full executable bug fixing on 50 overlapping SWE-Bench Pro tasks for three GPT-5.6 models (`Luna`, `Terra`, `Sol`) to isolate the finding-vs-fixing gap.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2612.01110v1](https://arxiv.org/html/2612.01110v1), Table 4 (all 11 models across 516 tasks), Section 5.2 (50-task paired finding vs. fixing comparison), Table 5 (call-graph size decay), and Table 7 (reasoning pattern comparison).
- Experimental conditions: Table 4 (arXiv:2612.01110v1, 516 read-only static code-auditing tasks from 39 OSS repos: 307 SWE-bench Verified, 82 SWE-Bench Pro, 127 recent issues; uniform read-only mini-swe-agent, max 50 steps, no execution or code edits, 3-model majority-vote root-cause judge): Recall/PassRate (%), Precision (%), F1 (%), average steps, tokens, and cost per task across 11 LLMs.

| Model | Rec.(PassRate %) | Prec. (%) | F1 (%) | Avg. Steps | Avg. Tokens | Avg. Cost ($) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Claude Opus 5` | 48.06% | 52.43% | 50.15% | 14.30 | 519K | $2.118 |
| `GPT-6.1 Sol` | 43.99% | 27.19% | 33.60% | 7.28 | 85K | $0.184 |
| `DeepSeek-V4.1-Flash` | 34.88% | 36.89% | 35.86% | 29.30 | 1,598K | $0.081 |
| `GPT-5.6 Sol` | 31.01% | 23.85% | 26.96% | 7.86 | 146K | $0.585 |
| `Qwen3.8-Flash` | 25.19% | 37.68% | 30.20% | 40.29 | 1,648K | $0.114 |
| `DeepSeek-V4-Pro` | 22.09% | 22.98% | 22.53% | 34.59 | 1,427K | $0.250 |
| `Kimi K3` | 21.51% | 29.60% | 24.92% | 23.10 | 890K | $0.954 |
| `GPT-5.6 Terra` | 16.86% | 16.29% | 16.57% | 7.36 | 131K | $0.108 |
| `GPT-5.6 Luna` | 15.31% | 15.52% | 15.41% | 7.09 | 101K | $0.009 |
| `DeepSeek-V4-Flash` | 13.18% | 22.30% | 16.57% | 34.77 | 1,648K | $0.214 |
| `GLM-5.3-Flash` | 12.02% | 22.55% | 15.68% | 23.96 | 915K | $0.060 |

Key empirical takeaways:
1. **All 11 frontier models remain below 50% (12.02%–48.06%), with sharp recall–precision divergence**: `Claude Opus 5` leads both Recall/PassRate (**48.06%**, 248/516) and Precision (**52.43%**, F1 **50.15%**) at the highest cost (**$2.118/task**), yet still misses 51.94% of bugs. Second-place `GPT-6.1 Sol` (**43.99%**, $0.184) emits 835 reports for only **27.19% Precision**, trailing `Qwen3.8-Flash` (**37.68%**) and `DeepSeek-V4.1-Flash` (**36.89%**, $0.081/task).
2. **Finding unknown bugs lags fixing known bugs by 48–50 percentage points**: On the 50 matched SWE-Bench Pro tasks, fixing exceeds finding by **50 pp** (`GPT-5.6-Luna`), **50 pp** (`GPT-5.6-Terra`), and **48 pp** (`GPT-5.6-Sol`), and **74%–86%** of bugs that models successfully fix go undiscovered when issue reports (which provide localization cues in 90% of cases) are withheld.
3. **Call-graph scaling hurts sharply and longer traces do not rescue missed bugs**: Expanding call graphs from 1–2 nodes to $\ge 11$ nodes cuts pass rates by 10–21 pp (Table 5); for 8/11 models, passing runs average fewer steps than failing runs (`Opus 5`: 10.82 vs. 19.74), as strong models win via non-obvious trigger reasoning (72.2% vs. 10.0%) and concrete counterexamples (67.8% vs. 4.4%, Table 7).
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: Codit-Bench directly isolates execution-free static bug discovery, yet unmatched predictions can include genuine non-target bugs absent from ground truth—meaning reported Precision and F1 are conservative target-matched lower bounds, **not** strict false-positive rates.
- **Confounders**: (1) **Historical benchmark overlap**—307 tasks come from SWE-bench Verified and 82 from SWE-Bench Pro (75.4% combined), exposing models to potential pretraining familiarity with original issues despite repurposing; (2) **LLM-generated specs/scopes**—while call graphs are deterministic, behavioral specs and inferred trigger conditions introduce generation variance across rebuilds; (3) **Evaluated models serve in the judge panel**—all three semantic judges (`GPT-6.1-Sol`, `DeepSeek-v4.1-Flash`, `Qwen-3.8-Flash`) are among the 11 evaluated systems (mitigated by 98.61% consensus and 97.5% human audit); (4) `Claude Opus 5.5` and `GPT-6.2` are not yet included in Table 4.
- **Unmeasured gaps and next controls**: Future refreshes should rotate the automated pipeline onto strictly post-cutoff issues, decouple the 3-judge panel from evaluated models, audit non-target reports for true secondary bugs, and pair static discovery with executable PoC confirmation.
<!-- EVIDENCE:limitations:END -->
