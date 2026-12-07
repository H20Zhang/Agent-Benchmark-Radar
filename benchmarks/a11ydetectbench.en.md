# A11yDetectBench: Interaction-Aware Browser-Agent Benchmark for Web Accessibility Issue Reporting

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-26` · [Original source](https://arxiv.org/html/2611.35506v1)<br>
> **Kimi-K2.6 (browser-use) — Links L3 Issue-List Recall: 0.48** (leads Links L3 Recall (0.43 Precision; 0.10 on Focus)); **GPT-5.5 (browser-use) — Errors/status & Keyboard L3 Recall: 0.40 / 0.38** (leads Errors/status (0.40) and ties Keyboard (0.38); Focus L3 0.03); **GPT-5.2 (browser-use) — No-issue Control Accuracy: 0.93–1.00** (most conservative on repaired no-issue controls (Table III), 0.01 Focus L3 Recall)<br>
> <sub>Table II, A11yDetectBench standard browser-use (25 steps, 3 repeats) per-category L3 element-level Issue-list Recall. <em>Categories exercise heterogeneous evidence and are not pooled; main evaluation covers 3 models inside browser-use only.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](a11ydetectbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/a11ydetectbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-11-26` |
| **Core Focus** | Interaction-aware browser-agent web accessibility benchmark of 686 executable tasks across four WebArena apps and four WCAG Assessment categories (Links, Keyboard, Errors/status, Focus), pairing L1–L3 disclosure tasks with repaired no-issue controls and element-level structured report matching. |
| **Evaluation Facets** | `Web action execution` · `Environment state verification` · `Dynamic UI and safety robustness` · `Web and live search` · `Multimodal and GUI` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.35506v1) · [💻 Code](https://github.com/cckkq/A11yDetectBench) · [📊 Results JSON](../data/results/a11ydetectbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/8feaa21ffe73f7139de85e7298e929cd1f636808) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [Seam](seam.en.md) · [EgoUseBench](egousebench.en.md) · [GUITAR-Bench](guitar-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/a11ydetectbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/a11ydetectbench-light.svg" />
  <img alt="A11yDetectBench primary-track score comparison chart (Links L3 Issue-List Recall (0-1))" src="../assets/charts/a11ydetectbench-light.svg" width="100%" />
</picture>

<sub>Links L3 Issue-List Recall (0-1) · 12 recorded entries · 3 backbone models · Best recorded: 0.48 (browser-use (25 steps) / Kimi-K2.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/a11ydetectbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full primary paper (4 WebArena apps x 4 WCAG Accessibility Insights manual categories, 686 executable task definitions and repaired no-issue controls, structured report matching predicate, Tables I–VI under browser-use plus step-budget/enriched-probe/WAI-reference diagnostics, and threats to validity) and verified the official GitHub repo responds online. No experiment reproduction.

[arXiv:2611.35506v1](https://arxiv.org/html/2611.35506v1) · [Official code](https://github.com/cckkq/A11yDetectBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with static DOM accessibility linters (like axe-core) that miss rendered-state or interaction-dependent violations—and standard browser-agent suites (WebArena, Online-Mind2Web) that only grade task completion—A11yDetectBench evaluates whether browser agents can execute **interaction-aware WCAG manual accessibility audits** and return structured, accurate issue reports without over-reporting. Tasks are instantiated on four reproducible WebArena apps (Shopping, Shopping Admin, GitLab, Reddit) using Accessibility Insights for Web's Assessment workflow, with every record independently verified by two accessibility reviewers (>2 years experience) to consensus.

- **686 executable task definitions × 3 task types × 3 disclosure levels:** Spanning **Links** (282 tasks), **Keyboard** (162), **Errors/status** (150), and **Focus** (92), the suite comprises: (1) **363 Selected-issue tasks** (121 human-reviewed issues × L1 target+check disclosed, L2 check-only, L3 category-only); (2) **121 repaired No-issue controls** where reviewers manually fixed and verified removal of the target issue to measure false positives; and (3) **202 Issue-list tasks** (108 L2 + 94 L3) requiring complete, precise page-scope issue lists.
- **Deterministic structured report matching without trace-leak inflation:** The automatic evaluator matches only the final structured report on `target ∧ check ∧ issue` over expanded concrete elements (issues noticed only in traces earn zero credit), retaining malformed or failed runs in the denominator with a false-positive penalty to prevent artificial Precision inflation.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The main study evaluates **GPT-5.2, GPT-5.5, and Kimi-K2.6** inside a unified headless `browser-use` runner (`temperature = 0`, 25-action budget, **3 synchronized repeats** per variant). Because the four WCAG categories exercise distinct visual, semantic, and keyboard-interaction evidence, the authors intentionally report per-category metrics rather than pooling them into a single aggregate rank.

- **Repaired no-issue controls expose over-reporting (Table III):** GPT-5.2 (0.93–1.00) and GPT-5.5 (0.89–1.00) remain conservative on repaired controls, whereas Kimi-K2.6 drops to 0.69 on Focus and 0.83 on Keyboard due to false-positive issue filings.
- **Three controlled diagnostics isolate evidence acquisition as the bottleneck (Tables IV–VI):** Doubling the step budget from 25 to 50 (Table IV) produces small, inconsistent shifts (Focus L1 drops 0.81→0.73). Appending full W3C WAI Understanding reference text (Table VI) actually lowers GPT-5.5 WCAG 2.1.1 Keyboard L1 from **0.94 to 0.73**, showing rule knowledge is not the bottleneck. Conversely, supplying factual browser-probe interaction observations (Tab reachability & before/after focus checks without answers, Table V) skyrockets GPT-5.2 Keyboard L2 Issue-list Recall **0.10→0.67** (Precision **0.47→0.88**) and Visible focus L2 Recall **0.03→0.20**.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table II (A11yDetectBench standard browser-use setting: temp=0, 25-step budget, mean over 3 synchronized repeats, 0.00–1.00 ratio): reports per-category Selected-issue Hit (L1/L2/L3) and element-level Issue-list Recall/Precision (L2/L3).

| Category & Model | Selected L1 Hit | Selected L2 Hit | Selected L3 Hit | Issue-list L2 Recall | Issue-list L2 Precision | Issue-list L3 Recall | Issue-list L3 Precision |
|---|---:|---:|---:|---:|---:|---:|---:|
| Keyboard — GPT-5.2 | 0.82 | 0.39 | 0.14 | 0.15 | 0.55 | 0.10 | 0.51 |
| Keyboard — GPT-5.5 | 0.85 | 0.46 | 0.30 | 0.44 | 0.35 | 0.38 | 0.31 |
| Keyboard — Kimi-K2.6 | 0.57 | 0.36 | 0.21 | 0.42 | 0.36 | 0.38 | 0.21 |
| Focus — GPT-5.2 | 0.79 | 0.06 | 0.02 | 0.02 | 0.08 | 0.01 | 0.03 |
| Focus — GPT-5.5 | 0.81 | 0.31 | 0.10 | 0.15 | 0.17 | 0.03 | 0.03 |
| Focus — Kimi-K2.6 | 0.50 | 0.27 | 0.13 | 0.17 | 0.03 | 0.10 | 0.02 |
| Errors/status — GPT-5.2 | 0.60 | 0.56 | 0.36 | 0.51 | 0.61 | 0.30 | 0.34 |
| Errors/status — GPT-5.5 | 0.68 | 0.47 | 0.36 | 0.40 | 0.40 | 0.40 | 0.40 |
| Errors/status — Kimi-K2.6 | 0.68 | 0.54 | 0.41 | 0.47 | 0.48 | 0.36 | 0.23 |
| Links — GPT-5.2 | 0.45 | 0.38 | 0.30 | 0.21 | 0.50 | 0.21 | 0.38 |
| Links — GPT-5.5 | 0.65 | 0.56 | 0.35 | 0.56 | 0.73 | 0.33 | 0.43 |
| Links — Kimi-K2.6 | 0.93 | 0.69 | 0.43 | 0.61 | 0.64 | 0.48 | 0.43 |

Source: [Table II (Standard browser-use results by Assessment category, 0.00–1.00 ratio)](https://arxiv.org/html/2611.35506v1); repaired no-issue controls appear in Table III and diagnostic ablations in Tables IV–VI.

- **Steep decay from explicit L1 checks to realistic L2/L3 issue lists:** Agents achieve 0.68–0.93 when targets and checks are named (L1), yet **Focus** nearly collapses on realistic issue-list reporting—peaking at **0.17** L2 Recall (Precision ≤ 0.17) and **0.01–0.10** L3 Recall (Precision 0.02–0.03). Even on the easiest category (**Links**), L3 Recall tops out at **0.48** (Kimi-K2.6, 0.43 Precision).
- **Strong cross-category specialization:** GPT-5.5 leads Keyboard (0.85 L1 / 0.44 L2 Recall) and Focus (0.81 L1), while Kimi-K2.6 strongly leads Links (0.93 L1 / 0.48 L3 Recall), validating category-level tracking.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

A11yDetectBench establishes a reproducible, repaired-control benchmark for browser-agent accessibility auditing, bounded by its four-app scope and initial three-model evaluation.

- **Limitations & confounders:** First, coverage is scoped to 4 WebArena apps and 4 WCAG Assessment categories rather than modern dynamic SPAs or whole-site WCAG conformance. Second, the main evaluation benchmarks only three models (GPT-5.2, GPT-5.5, Kimi-K2.6) inside a single `browser-use` harness, omitting Claude 5/Opus 5.5, Gemini 4, and pure-pixel browser agents whose focus/keyboard observability differs markedly. Third, repaired no-issue controls are evaluated only at L1 (target+check disclosed), leaving open-scope L2/L3 false-positive rates unmeasured on clean pages. Fourth, unscored page regions may still harbor unreviewed accessibility issues outside the scoped evaluation rules.
- **Remaining gap & next control:** Evaluating additional frontier models and pixel-based browser runners, adding L2/L3 clean-page no-issue controls, and expanding to live-region ARIA updates and screen-reader semantic parity are the next priorities.
<!-- EVIDENCE:limitations:END -->
