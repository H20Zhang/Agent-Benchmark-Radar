# LongMemEval: retrieval keys, temporal filters and answer evidence

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2024-10-14 · paper v1` · [Original source](https://arxiv.org/html/2410.10813v1)<br>
> **GPT-4o + round values / fact-expanded keys (top-10) — LongMemEval-M QA accuracy: 72.0%**<br>
> <sub>Best end-to-end QA in the indexing-design experiment of Table 2; not LongMemEval-S, oracle retrieval, or a maximum across all budgets. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](longmemeval.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/longmemeval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🏛️ Foundation · `2024-10†` |
| **Core Focus** | Evaluates sustained chat-assistant memory across extraction, multi-session reasoning, temporal reasoning, knowledge updates, and abstention. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Memory-driven action` · `Conversation and long histories` · `Answer quality` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2410.10813) · [💻 Code](https://github.com/xiaowu0162/LongMemEval) · [📊 Results JSON](../data/results/longmemeval.json) · [📚 Citations: 1,032](https://www.semanticscholar.org/paper/fd48dc6b433cfcd220b6e769c6179d8ef6fcf862) |
| **Related Benchmarks** | [LoCoMo](locomo.en.md) · [StateMemBench](statemembench.en.md) · [Beyond Goldfish Memory](beyond-goldfish-memory.en.md) · [membench (staleness)](membench-staleness.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/longmemeval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/longmemeval-light.svg" />
  <img alt="LongMemEval primary-track score comparison chart (Overall accuracy)" src="../assets/charts/longmemeval-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 34 recorded entries · 11 backbone models · Best recorded: 91.4% (Hindsight / Gemini 3 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/longmemeval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Main 1–6, reproducibility/ethics and Appendices A–E inspected. PDF supplemental prompt text checked for Figures 7–8 and 10–13; numerical figure curves not digitized. Official README checked for September 2025 data cleaning. No rerun.

[arXiv 2410.10813v2 (2025-03-04)](https://arxiv.org/html/2410.10813v2)

[Supplementary source 2410.10813v2, inspected 2026-09-30](https://arxiv.org/pdf/2410.10813v2)

[Official source observed 2026-09-30 (mutable page)](https://github.com/xiaowu0162/LongMemEval)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

LongMemEval embeds human-curated evidence sessions inside timestamped multi-session histories to separate indexing keys, retrieval queries, and reading strategies.

- **Measurement object & construction:** 500 questions test extraction, cross-session synthesis, temporal reasoning, knowledge updates, and abstention; the framework separates stored values, index keys, retrieval queries, and reading, where one round equals one user message plus its assistant reply.
- **Compared to prior benchmarks:** Relative to LoCoMo’s long-dialogue memory, LongMemEval focuses on retrieval representation, temporal reasoning, updates, and abstention across distinct history scales; its retrieval/reading comparisons are diagnostic, though aggregate QA alone cannot localize which step failed (an evaluation-coordinate comparison, not a claim of direct dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The evaluation protocol specifies history scales, retrieval pipelines, and scoring controls:

- **History scale:** LongMemEval-S averages about 115k tokens per question; LongMemEval-M spans 500 sessions (~1.5M tokens).
- **Evaluation protocol & retrieval pipeline:** Main memory experiments use Stella V5 1.5B retrieval, Llama3.1 8B Instruct extraction, timestamp-ordered values, JSON, and Chain-of-Note; keys and extraction use user-side messages only, while retrieved values preserve their chosen granularity.
- **Generation & judge settings:** Greedy generation is capped at 800 tokens, and GPT-4o-2024-08-06 judges binary correctness using type-specific rubrics.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Fact-expanded keys improve retrieval and QA

Recall and QA fractions,[0,1]. Fact text expands retrieval keys; extracted facts do not replace returned raw rounds. GPT-4o QA gain is 5.0 percentage points.

LongMemEval-M: 500 questions; top 10 retrieved rounds; same values, retriever and reading template within each reader comparison

| System | Recall@10 | GPT-4o QA@10 | Llama3.1-70B QA@10 | Llama3.1-8B QA@10 |
|---|---|---|---|---|
| Stella V5 / K=V | 0.692 | 0.67 | 0.624 | 0.534 |
| Stella V5 / K=V+fact | 0.784 | 0.72 | 0.682 | 0.572 |

Locator: v2 Table 3, round values · [Source](https://arxiv.org/html/2410.10813v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Visible evidence does not guarantee reliable full-history reading

Judge accuracy,[0,1]. Oracle supplies only evidence sessions; S includes full history. Direct 87.0→60.6 is 26.4 percentage points, 30.3% relative decline. Different evidence volume; not isolated write/retrieval failure.

500 questions

| System | Oracle QA | LongMemEval-S QA |
|---|---|---|
| GPT-4o / direct | 0.87 | 0.606 |
| GPT-4o / Chain-of-Note | 0.924 | 0.64 |

Locator: v2 Figure 3(b) · [Source](https://arxiv.org/html/2410.10813v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Temporal filters primarily improve evidence recall

Temporal-subset evidence recall,[0,1]. Stella V5 retrieval; different query time-range extraction models. Recall only, not end-to-end QA.

Temporal-reasoning subset; exact per-cell effective denominator not stated in table

| System | Recall@10 |
|---|---|
| No temporal filter | 0.55 |
| GPT-4o temporal filter | 0.722 |
| Llama3.1-8B temporal filter | 0.57 |

Locator: v2 Table 4, round values and K=V+fact · [Source](https://arxiv.org/html/2410.10813v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Within these fixed cells, expanded keys improve recall and QA, yet visible evidence still does not guarantee reliable reading and metric/revision caveats constrain interpretation.

- **What the evidence supports & score boundary:** A strict recall failure may merely omit superseded facts while the updated answer is correct; because the judge tolerates off-by-one duration errors and answers retaining both old and updated facts, the metric is neither strict chronology nor clean deletion, and Oracle remains a model-conditioned reference.
- **Table & dataset-revision caveats:** v2 Table 9 Stella `K=V` retrieval cells differ from main Table 3 / Table 10 despite related labels (Table 3 is used explicitly here). The August 2024 commercial pilot used 97 shortened 3–6-session histories excluding assistant-side recall, abstention, and some temporal items, so it is neither 500-question S nor a current product comparison. Separate September 2025 cleaned data from paper runs, and distinguish five ability groupings from seven question-type labels.
- **Remaining gap & next control:** Hold cleaned-data revision, reader, and token budget fixed; compare raw versus fact-expanded keys with identical returned values and add direct-evidence controls; pair updates with StateMemBench and implicit-use probes with InMind while reporting per-type scores and cost separately.
<!-- EVIDENCE:limitations:END -->
