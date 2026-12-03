# LifeBench: long-term memory over simulated multi-source life records

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2026-03 · paper v1` · [Original source](https://arxiv.org/html/2603.03781v1)<br>
> **MemOS / GPT-5.1-Mini — Overall accuracy: 55.22%**<br>
> <sub>Best overall accuracy in v1 Section 4.3; GPT-5.1-Mini for memory, answers, and judging on the original 2,003 questions. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](lifebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/lifebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-03†` |
| **Core Focus** | Evaluates long-horizon multi-source memory spanning declarative and non-declarative information such as habits and procedures. |
| **Evaluation Facets** | `Long-term recall` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2603.03781) · [💻 Code](https://github.com/1754955896/LifeBench) · [📊 Results JSON](../data/results/lifebench.json) · [📚 Citations: 12](https://www.semanticscholar.org/paper/33284572e05aa5a0426c54312abdbc26738a0255) |
| **Related Benchmarks** | [LongMemEval-V2](longmemeval-v2.en.md) · [CAME-Bench](came-bench.en.md) · [MEMLENS](memlens.en.md) · [WorldMemArena](worldmemarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lifebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lifebench-light.svg" />
  <img alt="LifeBench primary-track score comparison chart (Judged accuracy (%))" src="../assets/charts/lifebench-light.svg" width="100%" />
</picture>

<sub>Judged accuracy (%) · 4 recorded entries · 1 backbone model · Best recorded: 55.22% (MemOS · overall / GPT-5.1-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/lifebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 28 pages: §§1–5 and Appendices A–H, including synthesis algorithms, quality rubrics, error cases, ethical limits and complete provided schemas/monthly-report examples. Visually checked Figures 7 and 9.

[arXiv v1 / 2026-03-04](https://arxiv.org/pdf/2603.03781v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

LifeBench synthesizes multi-source yearly phone and life records to evaluate extraction, temporal updating, and habit inference over heterogeneous traces.

- **Measurement object & construction:** DeepSeek-R1 expands survey-informed personas into yearly plots, nested events, daily activities, and phone traces; a second agent checks time, location, and travel feasibility before question creation covering extraction, multi-hop reasoning, temporal updates, inferred habits/preferences, and abstention, with extra phone records generated to fill evidence gaps (§3.2.5). This is controlled synthetic QA rather than demonstrated real-user personalization.
- **Illustrative item:** Asked about a person’s first time caring for a neighbor’s cat, the reference distinguishes initial nervousness and awkwardness from later confidence, so retrieving the event alone can miss the targeted psychological state (Table 4).

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with dialogue-centered LoCoMo and LongMemEval and application-log Mem-Pal, LifeBench expands observable evidence to dense, heterogeneous life records, making cross-source aggregation and inferred habits explicit measurement targets.
- **Remaining gap:** Time-correct, revisable personalization on less scripted records remains unmeasured beyond longer synthetic histories.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies user volume, shared models, and unreported parameters (§4.2; Appendix H.5):

- **Scale & denominators:** Ten synthetic users (one year each) yield 2,003 questions: 517 multiple-choice and 1,486 short-answer.
- **Evaluation protocol & models:** GPT-5.1-Mini handles memory, answering, and grading with text-embedding-3-small embeddings; structured records are converted into LoCoMo-compatible textual summaries while monthly ground-truth summaries are excluded.
- **Unreported controls:** Retrieval caps, temperatures, repeat counts, and exact ingestion cutoffs are unspecified.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected Figure 7 values; accuracy is the percentage of questions judged correct, using GPT-5.1-Mini and the LoCoMo grading prompt. Denominators come from Table 2; all systems use the same named base model and textualized records.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| MemOS / GPT-5.1-Mini / overall | LifeBench v1; 2,003 questions | Judged accuracy (%) | 55.22 | text-embedding-3-small; same-model judge | Figure 7, p.8; Table 2, p.6 |
| Hindsight / GPT-5.1-Mini / overall | LifeBench v1; 2,003 questions | Judged accuracy (%) | 40.99 | Same named model, embeddings and judge | Figure 7, p.8; Table 2, p.6 |
| Hindsight / GPT-5.1-Mini / ND | LifeBench v1 non-declarative slice; 429 questions | Judged accuracy (%) | 50.35 | Habits, skills, emotions and preferences; same judge | Figure 7, p.8; Table 2, p.6 |
| MemOS / GPT-5.1-Mini / ND | LifeBench v1 non-declarative slice; 429 questions | Judged accuracy (%) | 47.32 | Same non-declarative slice and judge | Figure 7, p.8; Table 2, p.6 |

Source: [Figure 7, p.8; Table 2, p.6](https://arxiv.org/pdf/2603.03781v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Overall rankings hide non-declarative reversals, while shared models, summary preprocessing, and missing ablations restrict architectural attribution.

- **Slice reversal & attribution limits:** Hindsight outperforms MemOS on the non-declarative slice despite trailing overall; shared answering/judging models and summary preprocessing constrain attribution (even though the history generator is a separate model), and §4.3 architectural explanations lack matched component ablations.
- **Coverage & cost boundaries:** Chinese-adult personas limit population coverage, synthetic health traces are explicitly non-clinical, and Figure 9 reports coarse per-user cost estimates rather than standardized latency.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & controls:** Enforce and publish timestamp cutoffs; fix retrieval token budgets to compare raw records, supplied summaries, and source-shuffled summaries.
- **Judging & revision checks:** Add an independent blinded judge with user-clustered intervals, and test whether inferred habits remain useful after explicit user corrections.
<!-- EVIDENCE:next:END -->
