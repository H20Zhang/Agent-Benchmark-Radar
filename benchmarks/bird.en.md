# BIRD: text-to-SQL grounded in large, dirty database contents

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Historical paper result (not the initial version)** · `2023-11-15 · paper v3` · [Original source](https://arxiv.org/html/2305.03111v3)<br>
> **ChatGPT + CoT — Test execution accuracy with evidence: 40.08%**<br>
> <sub>V3 Table 2: ChatGPT + CoT with supplied knowledge evidence on the 1,789-question test split. This is neither plain ChatGPT nor the abstract’s GPT-4 54.89%; it is a selected later-version baseline, not an initial-release best claim. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](bird.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/bird.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · ↗ Transition · `2023-05†` |
| **Core Focus** | A large database-grounded text-to-SQL benchmark emphasizing real database values, dirty content, external knowledge, and SQL efficiency. |
| **Evaluation Facets** | `Text-to-SQL` · `End-to-end analytics` · `Data understanding and exploration` · `Databases and tables` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2305.03111) · [📊 Results JSON](../data/results/bird.json) · [📚 Citations: 1,546](https://www.semanticscholar.org/paper/8f831f341e959955a495730d81996e62c57cc0bd) |
| **Related Benchmarks** | [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) · [FDABench2](fdabench2.en.md) · [Spider 2.0](spider-2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bird-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bird-light.svg" />
  <img alt="BIRD primary-track score comparison chart (Execution Accuracy)" src="../assets/charts/bird-light.svg" width="100%" />
</picture>

<sub>Execution Accuracy (%) · 58 recorded entries · 15 backbone models · Best recorded: 83.62% (SiriusAI-SQL) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/bird.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

Read all substantive text of the 28-page v3 and Appendices A.1–A.7 and B.1–B.13, including prompts, execution/VES definitions and the human study.

[arXiv 2305.03111v3 · 2023-11-15](https://arxiv.org/pdf/2305.03111v3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What the method measures

BIRD evaluates SQL grounded in real database values with and without expert-written knowledge evidence; EX compares result sets (ignoring duplicates and order), while VES averages correctness times the square root of reference/prediction runtime across all questions (scoring incorrect outputs as zero).

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** BIRD collects real multi-domain databases retaining non-normalized values and practical scale, paired with reviewed questions, SQL, and external-knowledge notes.
- **Workflow & metric boundary:** Given a business abbreviation in an aggregate request, the model must map it to actual column values, choose filters and joins, and emit executable SQLite SQL (with optional evidence supplying mappings or definitions). Because VES rewards faster execution only on correct outputs and averages across every question, it is not a standalone runtime metric.
- **Compared to prior benchmarks:** Compared to Spider’s emphasis on SQL structure over unfamiliar schemas, BIRD adds value grounding, external knowledge, and execution efficiency, while Spider 2.0 later adds documentation, project code, and interactive workflows; larger databases alone do not establish cross-system discovery or production reliability.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The v3 test split comprises 1,789 questions across 15 SQLite databases evaluated under distinct prompting and scaffold regimes.

- **Evaluation protocol & controls:** GPT-4 uses a zero-shot programming prompt at temperature 0; ChatGPT + CoT adds one pseudo-demonstration.
- **Scaffold budget boundary:** DIN-SQL adds retrieval, examples, and self-correction without a complete token or retry budget report.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V3 Table 2; SQLite test; EX is percent of all 1,789 questions. Only the first two rows isolate supplied evidence for the same named model.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| GPT-4 · no evidence | BIRD test; 1,789 questions / 15 databases | EX (%) | 34.88% | gpt-4-32k; T=0 | Table 2, p. 7 |
| GPT-4 · evidence | BIRD test; 1,789 questions / 15 databases | EX (%) | 54.89% | gpt-4-32k; T=0 | Table 2, p. 7 |
| ChatGPT + CoT | BIRD test; 1,789 questions / 15 databases | EX (%) | 40.08% | gpt-3.5-turbo; evidence; T=0 | Table 2, p. 7 |
| GPT-4 + DIN-SQL | BIRD test; 1,789 questions / 15 databases | EX (%) | 55.90% | Evidence; expanded scaffold | Table 2, p. 7 |

Fact source: [Table 2, p. 7](https://arxiv.org/pdf/2305.03111v3)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

The header retains a selected later-v3 result (dated 2023-11-15, not the initial release): ChatGPT + CoT with evidence scores 40.08%, which is neither plain ChatGPT nor the top score in v3.

- **Limitations & confounders:** The 92.96% human reference comes from trained annotators prior to expert correction without matched model budgets; EX discards order and duplicates, so it can miss order-sensitive errors.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap & next control:** Next, supply gold value mappings, business rules, and both on identical questions while retaining the clean GPT-4 evidence contrast, add order- and duplicate-aware checks, and match DIN-SQL retry and token budgets so scaffold gains are not confounded by privileged guidance or extra compute.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
