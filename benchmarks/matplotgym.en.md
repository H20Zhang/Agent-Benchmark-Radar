# matplotgym

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-05` · [Original source](https://arxiv.org/html/2612.08586v1)<br>
> **Plain-text sandbox agent / GPT-6 Astra — Mean Figure Score (0–100): 58.0** (57.0 field-balanced; 26/668 strictly solved (3.9%)); **Plain-text sandbox agent / Claude Opus 5 — Mean Figure Score (0–100): 56.5** (runner-up (Sonnet 5 scores 56.1 with top 34/668 = 5.1% strictly solved))<br>
> <sub>Table 5: Deterministic 0–100 mean scores and strict 3/3 >=95 solve counts across all 668 matplotgym figure-reproduction tasks (3 attempts/task). <em>Physics and ML comprise 60% of tasks, open weights shift by 9.1 points across bf16 vs. fp8 serving stacks, and v1 preprint lacks a public repo link.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](matplotgym.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/matplotgym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-05` |
| **Core Focus** | Evaluates scientific data-to-figure analytical judgment across 668 figure-reproduction tasks from 265 published papers in 11 fields using 6 deterministic programmatic checks (no VLM judge), where the strongest model averages 58.0/100 and reliably solves at most 5.1% of tasks. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Data understanding and exploration` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.08586v1) · [📊 Results JSON](../data/results/matplotgym.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/4ec6c50b7c56e949730e53988ce91b8e7f1f8164) |
| **Related Benchmarks** | [AI4Sci-Bench](ai4sci-bench.en.md) · [FDABench2](fdabench2.en.md) · [KramaBench](kramabench.en.md) · [Dream-Folding-Bench](dream-folding-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/matplotgym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/matplotgym-light.svg" />
  <img alt="matplotgym primary-track score comparison chart (Mean Figure Score (0–100))" src="../assets/charts/matplotgym-light.svg" width="100%" />
</picture>

<sub>Mean Figure Score (0–100) · 18 recorded entries · 9 backbone models · Best recorded: 58 (Plain-text sandbox agent / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/matplotgym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 9 sections and appendix tables of the primary paper (covering Table 1 six weighted decision checks, Table 3 VLM-judge comparison, Table 4 eight validity gates, Table 5 nine-model results on 668 tasks, Table 6 lost-score breakdown, Tables 7–8 11-field breakdowns, and limitations). No standalone public code URL is linked in the preprint; no independent experiment reproduction.

[arXiv:2612.08586v1](https://arxiv.org/html/2612.08586v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

matplotgym measures **scientific data-to-figure analytical judgment and executable plotting**, isolating whether an agent can decide which data subset to select, how to aggregate it, and how to structure encodings and panels to support a scientific claim from raw data.

- **Measurement object & curation pipeline:** Filtering over 70,000 candidate papers from arXiv, PubMed Central, and GitHub through permissive-license gates (MIT/Apache/BSD/CC0), runnable plotting-code checks, lazy-baseline floor gates, static leak scans, and oracle solvability gates (~1% survival rate), matplotgym curates **668 figure-reproduction tasks from 265 published papers across 11 scientific fields**. Given only raw data and a claim from the paper, the agent writes and runs plotting code in a sandbox. Scoring is 100% deterministic with no model in the loop: re-running the submitted script grades six weighted analytical/visual decisions on a 0–100 scale—**D1 Data selection (0.37)**, **D2 Encoding (0.21)**, **D3 Overlays (0.15)**, **D4 Panel structure (0.10)**, **D5 Axis transforms (0.10)**, and **D6 Series coverage (0.07)**—while deliberately ignoring cosmetic styling (palettes, fonts, legends).
- **Compared to prior benchmarks:** Unlike snippet benchmarks such as [DS-1000](ds-1000.en.md), broad workflows like [DA-Code](da-code.en.md), or VLM-judged chart suites—which Table 3 shows yield only 0.57–0.62 AUC without references and award full marks to 62% of sub-25 figures—matplotgym grounds deterministic scoring in unmodified author plotting scripts and data.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

matplotgym evaluates 9 frontier and open-weight models across all 668 tasks with 3 attempts each (18,036 scored episodes) under a unified plain-text sandbox protocol, paired with anti-leakage audits and original-author rubric reviews.

- **Evaluation protocol & controls:** Six proprietary models (`GPT-6 Astra`, `Claude Opus 5`, `Claude Sonnet 5`, `GPT-5.5`, `GPT-5.1`, `Claude Haiku 4.5`) via provider APIs and three open-weight models (`gpt-oss-120b`, `Qwen3.8-27B`, `Gemma 4 31B`) via OpenRouter run on the exact same plain-text protocol. The scorer re-executes every submitted script after the episode to prevent forged images or matplotlib monkey-patching (auditing 6,147 episodes and 5,983 scripts on the initial 171-task release found zero leaks or tampering). Metrics report overall mean ± SE, 11-field balanced mean (`Bal.`), strictly solved task count (`Solved`: all 3 attempts >=95, chosen to eliminate variance gaming), and lower-bound 3-attempt USD cost.
- **Author rubric validation:** Original paper authors confirmed 13/15 claims (rewording 2 overstatements) and matched the rubric's severity ranking (D1 data selection and D2 encoding highest), whereas two external experts judging unfamiliar papers achieved only Cohen's κ ≈ 0.04 agreement.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 5: Deterministic 0–100 scores across all 668 matplotgym scientific figure-reproduction tasks (265 papers, 11 fields, 3 attempts/task, 18,036 episodes) for 9 models, reporting Mean ± SE, field-balanced mean (Bal.), strictly solved tasks (all 3 attempts >=95), and 3-attempt USD cost lower bound.

| Model | Mean ± SE | Field-Balanced | Solved (3/3 >=95) | Cost / Task (3x) |
|---|---|---|---|---|
| GPT-6 Astra | 58.0 ± 0.9 | 57.0 | 26 | $0.519 |
| Claude Opus 5 | 56.5 ± 0.7 | 56.2 | 1 | $0.435 |
| Claude Sonnet 5 | 56.1 ± 1.0 | 54.6 | 34 | $0.118 |
| GPT-5.5 | 55.9 ± 0.8 | 54.1 | 4 | $0.392 |
| GPT-5.1 | 51.3 ± 0.9 | 49.0 | 22 | $0.075 |
| gpt-oss-120b | 50.7 ± 1.0 | 48.3 | 27 | $0.008 |
| Qwen3.8-27B | 49.3 ± 1.0 | 45.9 | 12 | $0.042 |
| Gemma 4 31B | 44.1 ± 1.1 | 41.8 | 27 | $0.009 |
| Claude Haiku 4.5 | 31.8 ± 0.9 | 30.2 | 9 | $0.441 |

matplotgym reveals a stubborn ceiling in scientific data representation: top-scoring `GPT-6 Astra` averages only **58.0 ± 0.9** (57.0 field-balanced), tightly clustered with `Claude Opus 5` (56.5), `Claude Sonnet 5` (56.1), and `GPT-5.5` (55.9), with no statistically significant top-1 vs. top-2 separation inside any individual field (p > 0.05, Table 7). Strikingly, no model reliably reproduces more than **5.1%** of tasks across all three attempts (`Claude Sonnet 5` leads at 34/668, `GPT-6 Astra` hits 26, and `Claude Opus 5` hits just 1 despite ranking second by mean). Open-weight `gpt-oss-120b` (50.7 at $0.008/task) nearly matches `GPT-5.1` (51.3) at roughly 1/65 the cost of `GPT-6 Astra`. Decomposing all lost score across 18,036 episodes (Table 6), **D1 Data selection (wrong subset, filter, or aggregation) accounts for 43% of all lost points**, followed by missing/crashing scripts (21%, 2,218 episodes) and D2 Encoding errors (14%)—showing that even when handed the paper's claim, frontier models struggle to extract the right analytical slice from raw scientific data.

[arXiv:2612.08586v1](https://arxiv.org/html/2612.08586v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

matplotgym eliminates VLM-judge bias via deterministic script re-execution, yet single-reference scoring, domain skew, curation-model overlap, and serving-stack sensitivity bound score interpretation.

- **Limitations & confounders:** Each task scores against one published author figure, so valid alternative multi-panel layouts still lose points despite style-agnostic partial credit. Task distribution skews heavily toward Physics (203) and ML & systems (203)—60% combined—leaving clinical informatics (8) and medical imaging (8) too small for per-field ranking. Curation and oracle checks employed `Claude Sonnet 5` and `Claude Opus 5`, both of which appear on the leaderboard, introducing possible selection effects. For open-weight models, serving the same weights at bf16 on local vLLM vs. fp8 via a gateway shifted scores by **9.1 points** (exceeding the entire top-4 spread), and hidden reasoning tokens omit true cost for reasoning models. Finally, the preprint omits a public repo link and does not yet evaluate Gemini or newest GPT-6.2/Fable-5.2 models.
- **Remaining gap & next control:** Claim-conditioned plotting does not test open-ended exploratory visualization without a given claim, multi-reference equivalence classes, or non-Python plotting stacks (e.g., R/ggplot2). Next controls should release the public harness and dataset, pin quantization/serving stacks, add Gemini and newer frontier models, and separate core statistical overlays from cosmetic guides.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.08586v1](https://arxiv.org/html/2612.08586v1)
