# DeepResearch Bench: evaluating research artifacts, evidence, and citations

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release result (historical reference; not a best claim)** · `2025-06-13 · paper v1 snapshot` · [Original source](https://arxiv.org/abs/2506.11763)<br>
> **Gemini-2.5-Pro Deep Research — RACE Overall: 48.88** (Deep Research Agent · RACE Overall); **Perplexity Deep Research — Citation Accuracy: 90.24%** (Deep Research Agent · Citation Accuracy)<br>
> <sub>Selected original-track results; metrics, subsets, and systems are not pooled into one winner. <em>From a previously curated original-paper record, for historical reference; not rerun in this update and not current SOTA.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](deepresearch-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/deepresearch-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · ↗ Transition · `2025-06†` |
| **Core Focus** | Evaluates deep-research agents on multi-step web research, evidence collection, citation quality, and long-form report synthesis. |
| **Evaluation Facets** | `Relevance and recall` · `Documents and corpora` · `Web and live search` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2506.11763) · [💻 Code](https://github.com/Ayanami0730/deep_research_bench) · [📊 Results JSON](../data/results/deepresearch-bench.json) · [📚 Citations: 223](https://www.semanticscholar.org/paper/cca73506ab839718879a49ccce389d33907aa053) |
| **Related Benchmarks** | [BrowseComp-Plus](browsecomp-plus.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [AutoResearchBench](autoresearchbench.en.md) · [MC-Search](mc-search.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/deepresearch-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/deepresearch-bench-light.svg" />
  <img alt="DeepResearch Bench primary-track score comparison chart (RACE Overall)" src="../assets/charts/deepresearch-bench-light.svg" width="100%" />
</picture>

<sub>RACE Overall · 12 recorded entries · 1 backbone model · Best recorded: 48.88 (Deep Research / Gemini 2.5 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/deepresearch-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–6 and Appendices A–H (limitations, metric formulas, collection dates, search configurations, and supplied prompt templates); Table 2 visually checked on rendered page 8. Prompt templates contain author-provided ellipses.
- **Primary source:** [arXiv v1 — arXiv v1, 2025-06-13; PDF front matter dated 2025-06-16](https://arxiv.org/pdf/2506.11763v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Unlike BrowseComp's short-answer fact finding, DeepResearch Bench evaluates long-report organization, coverage, and citation support.
- **Complementary axes:** Locating a single fact does not prove report completeness, and relative report quality does not replace verifiable QA accuracy.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

DeepResearch Bench separates long-form relative report quality from citation-level factual support as its dual measurement object.

- **Measurement object & construction:** `DeepSeek-V3-0324` filters 96,147 anonymized search-chat queries down to 44,019 research requests across 22 domains; experts author 100 tasks (50 Chinese, 50 English).
- **RACE relative scoring:** After stripping citation markup, the scorer generates task-specific dimension weights and criteria, then prompts Gemini 2.5 Pro to score the target alongside a Gemini Deep Research reference report (target weighted score divided by target plus reference).
- **FACT citation checking:** Statement–URL pairs are extracted, deduplicated, fetched via Jina Reader, and judged by Gemini 2.5 Flash. Citation accuracy macro-averages per-task proportions (zero for uncited reports), while effective citations count supported pairs per task rather than unique sources.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Reproducing or interpreting Tables 1 and 2 requires retaining the language split, collection dates, judge pairing, and human-validation denominator.

- **Evaluation protocol & judges:** Main evaluation spans 100 tasks (50 per language), using Gemini 2.5 Pro Preview for RACE, Gemini 2.5 Flash for FACT, and April 2025 Gemini Deep Research outputs as reference reports.
- **Collection windows & budgets:** 2025 collection spans Apr 1–May 8 (OpenAI), Apr 27–29 (Gemini, Grok), and Apr 1–29 (Perplexity). Configurable search LLMs use high search context, 16,000 thinking tokens, up to five search turns, and 36,000 output tokens (or native max), which do not guarantee matched budgets for opaque commercial DRAs.
- **Human validation subset:** Fifty Chinese tasks × four systems × three raters; filtering low-consensus items leaves 37 tasks for task-level correlation.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Report quality, citation precision and quantity

Across 100 tasks; RACE is relative quality ×100, citation accuracy is the macro-average of per-task percentages, and effective citations are supported statement–URL pairs per task.

| System | RACE overall | Citation accuracy | Effective citations/task |
|---|---|---|---|
| Gemini-2.5-Pro Deep Research | 48.88 | 81.44 | 111.21 |
| OpenAI Deep Research | 46.98 | 77.96 | 40.79 |
| Perplexity Deep Research | 42.25 | 90.24 | 31.26 |

Source: Table 1; Sections 3–4; Appendix E · [Paper](https://arxiv.org/pdf/2506.11763v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Scoring method agreement with humans

All values are expressed as percentages; human evaluation covers 50 Chinese tasks, four systems and three experts per task. Overall correlation uses four system means, filtered correlation uses the 37 tasks with ICC≥0, and pairwise aggregation has the reporting ambiguity noted below.

| Method | Pairwise agreement | Overall Pearson | Filtered mean Pearson |
|---|---|---|---|
| Vanilla Prompt | 58.89 | 98.89 | 40.3 |
| RACE Full | 71.33 | 99.54 | 60.24 |
| No Reference | 66.56 | 97.46 | 57.51 |

Source: Table 2; Section 4.3; Appendix F · [Paper](https://arxiv.org/pdf/2506.11763v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Relative quality is not task accuracy:** A RACE score of 48.88 reflects quality relative to the reference report, not 48.88% factual accuracy.
- **Citation quantity and precision diverge:** Gemini generates far more effective citations (111.21 vs. 31.26) yet trails Perplexity on citation accuracy (81.44% vs. 90.24%), separating volume from precision.
- **Correlation caveats:** RACE improves pairwise human agreement over vanilla prompting (71.33% vs. 58.89%), but the 99.54 overall Pearson rests on only four system means, and task-level Pearson omits 13 low-consensus items.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Scale is limited to 100 tasks with human validation only on 50 Chinese items; both reference reports and main judges belong to the Gemini family, and commercial runs differ in collection dates and opaque budgets.
- **FACT boundary:** FACT audits only cited statement–URL pairs and cannot directly measure uncited hallucinations or recall against all required facts.
- **Source discrepancies:** Appendix A calls 50 tasks × 4 systems × 3 raters "600 reports" (actually 200 distinct reports and 600 ratings); Appendix F defines 300 report pairs, yet Table 2 values like 58.89% are not multiples of 1/300; weight-trial count T is omitted, prompts contain ellipses, and FACT's 100-pair audit (96% support / 92% non-support) lacks class denominators and a confusion matrix.
- **Remaining gap & next control:** Uncited-claim audits and cross-family judge controls remain unmeasured; next, fix evidence, length, dates, and budgets, swap references and judges, and report unfiltered correlations alongside claim-level coverage audits.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [claimprobe](claimprobe.en.md) · [litreview-arena](litreview-arena.en.md)
