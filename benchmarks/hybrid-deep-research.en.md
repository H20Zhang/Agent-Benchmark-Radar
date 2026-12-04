# HybridDeepResearch: carrying constraints between SQL and search

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-06` · [Original source](https://arxiv.org/abs/2609.09410)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](hybrid-deep-research.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/hybrid-deep-research.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-06` |
| **Core Focus** | Tests whether agents preserve entities, filters and candidate sets while composing SQL database queries with web evidence. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.09410) · [💻 Code](https://github.com/Snowflake-AI-Research/HybridDeepResearch) · [📦 Data](https://huggingface.co/datasets/Snowflake/HybridDeepResearch) · [📊 Results JSON](../data/results/hybrid-deep-research.json) · [📚 Citations: 4](https://www.semanticscholar.org/paper/a4e6a6812edb04784b020292a6fbdf4a4a1e5c8c) |
| **Related Benchmarks** | [DataClawBench](dataclawbench.en.md) · [MLE-bench](mle-bench.en.md) · [Spider](spider.en.md) · [BIRD](bird.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/hybrid-deep-research-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/hybrid-deep-research-light.svg" />
  <img alt="HybridDeepResearch primary-track score comparison chart (Avg@8 (%))" src="../assets/charts/hybrid-deep-research-light.svg" width="100%" />
</picture>

<sub>Avg@8 (%) · 9 recorded entries · 4 backbone models · Best recorded: 32.76% (MiroFlow + Corpus Search / Qwen3.5-397B-A17B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/hybrid-deep-research.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked the selected results; no independent experiment reproduction.

- **Scope reviewed:** Read the complete 20-page text and Appendices A–H covering construction, review, tool interfaces, model settings, supplementary results, and trajectory cases; visually verified Tables 1–5.

[arXiv 2609.09410v1 · 2026-09-08](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

HybridDeepResearch evaluates cross-tool constraint transfer between relational database queries and text retrieval across 380 tasks built over nine LiveSQLBench-Base-Lite databases (plus a 120-task hard subset with 40 tasks per category).

- **Measurement object and taxonomy:** Splits handoffs into SQL-then-search (SQL2S, 203 tasks), search-then-SQL (S2SQL, 58 tasks), and candidate intersection (Parallel, 119 tasks). Entity anchors and SQL patterns drive synthesis, followed by execution checks, single-tool exclusion tests, and human review.
- **Scaffold structure:** smolagents uses a single shared-context agent whereas MiroFlow splits work between a main agent and workers; both receive equivalent database and search tool categories while retaining native prompting and context organization.

[Source](https://arxiv.org/pdf/2609.09410v1)

<!-- EDITORIAL-METHOD:START -->
- **Compared to prior benchmarks:** Compared with BrowseComp-style search suites and BIRD-style SQL suites evaluated in isolation, HybridDeepResearch joins them via SQL-to-search, search-to-SQL, and candidate intersection to probe cross-tool entity and constraint transfer. Because retrieval, SQL execution, and multi-agent orchestration jointly shape scores, gains cannot be attributed solely to a shared-context design.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and evaluation protocol

- **Tools and search backends:** Read-only SQLite queries return at most 500 rows with schema discovery left to the agent; Real Web runs live search and page retrieval while Corpus Search restricts retrieval to frozen Wikipedia and FineWeb10BT indexes.
- **Budgets and trial metrics:** Each task is capped at 300 tool-calling turns and 3,600 seconds across eight independent main-experiment trials. Pass@8 measures the share of N tasks solved at least once, whereas Avg@8 averages success over all 8N attempts.
- **Grading and decoding asymmetry:** S2SQL compares column-aligned executed results, while SQL2S and Parallel use Qwen3-30B-A3B-Instruct-2507 as answer judge. Qwen runs with thinking enabled whereas proprietary models use medium reasoning effort, alongside differing sampling and quantization settings.

[Source](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Fixed backbone and index: at-least-once versus average success

All 380 tasks, eight trials each; Qwen3.5-397B-A17B-FP8 with Corpus Search; 300-turn/3,600-second task caps, without matched realized cost.

| Scaffold | Pass@8 (%) | Avg@8 (%) |
| --- | --- | --- |
| smolagents | 56.58 | 32.43 |
| MiroFlow | 63.42 | 32.76 |

Source location: Table 1, p. 7; Sections 6.1–6.2 · [Source](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Selected hard-subset model results

Hard subset of 120 tasks, forty per type and eight trials per task; smolagents + Corpus Search throughout; GLM uses maximum reasoning and proprietary models medium effort, not matched reasoning budgets.

| Model | Pass@8 (%) | Avg@8 (%) |
| --- | --- | --- |
| GLM-5.2-FP4 | 50.83 | 25.00 |
| Claude-Sonnet-4.6 | 52.50 | 28.12 |
| GPT-5 | 54.17 | 27.40 |

Source location: Table 3, p. 8; Appendix E · [Source](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Scaffold cost: completed-trajectory means and all-attempt timeouts

Hard-120 only, eight trials per task, totaling 960 attempts per scaffold; Qwen3.5-397B-A17B with Corpus Search. Calls and tokens average only trajectories completed within one hour; timeout rates use all 960 attempts. These are not cost statistics for the full-380 comparison above.

| Scaffold | Completed/attempts | Timeout (%) | Mean model calls | Mean tool calls | Mean input tokens (M) | Mean output tokens (K) |
| --- | --- | --- | --- | --- | --- | --- |
| smolagents | 800/960 | 16.7 | 52.5 | 78.1 | 2.78 | 34.9 |
| MiroFlow | 564/960 | 41.3 | 120.1 | 210.0 | 2.06 | 46.1 |

Source location: Appendix G.1, Table 5 and adjacent completion counts, p. 18 · [Source](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, source limitations and next experiment

- **Limitations and confounders:** Holding the Qwen backbone and retrieval backend fixed, MiroFlow boosts Pass@8 while barely moving Avg@8, pointing to at-least-once coverage gains rather than higher single-attempt reliability; hard-subset leaders also differ between Pass@8 and Avg@8. Multi-agent execution increases calls and timeouts—lower mean input tokens reflect shorter worker contexts rather than lower total cost—and heterogeneous model/scaffold settings plus absent uncertainty intervals limit causal attribution.
- **Selection and review caveats:** The hard subset mixes task complexity with pilot-agent failures rather than unbiased random sampling; single-tool ablations establish necessity only under tested configurations, the four PhD reviewers are authors, and supplementary full-set proprietary runs use only two trials so they cannot be ranked alongside main Pass@8 scores.
- **Remaining gap and next control:** Next, freeze a test set independently of evaluated-model failures, match total token, time, and tool budgets, report average success, at-least-once success, timeouts, and cost together, and audit entity-anchor preservation, SQL constraint translation, and candidate intersection separately to test whether shared intermediate evidence raises single-attempt success rather than merely adding retries.

[Source](https://arxiv.org/pdf/2609.09410v1)
<!-- EVIDENCE:limitations:END -->
