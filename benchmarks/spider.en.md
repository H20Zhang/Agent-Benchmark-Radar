# Spider: generalizing text-to-SQL to unseen database schemas

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2018-09-24 · paper v1` · [Original source](https://arxiv.org/abs/1809.08887v1)<br>
> **SQLNet — Database-split dev exact match: 14.3%**; **SQLNet — Database-split test exact match: 14.7%**<br>
> <sub>V1 Table 2 database-split results: 14.3% on development and 14.7% on test, each leading its split in that table. The abstract gives 14.3% without naming development; later revisions remain separate. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](spider.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/spider.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🏛️ Foundation · `2018-10†` |
| **Core Focus** | A foundational cross-domain text-to-SQL benchmark requiring generalization to unseen database schemas and complex multi-table SQL. |
| **Evaluation Facets** | `Text-to-SQL` · `Data understanding and exploration` · `Databases and tables` · `Code and research workspaces` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/D18-1425/) · [📊 Results JSON](../data/results/spider.json) · [📚 Citations: 2,509](https://www.semanticscholar.org/paper/8e773b1840b894603c06b677a0f15ebcf0f26378) |
| **Related Benchmarks** | [Spider 2.0](spider-2.en.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.en.md) · [WikiSQL](wikisql.en.md) · [DS-1000](ds-1000.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/spider-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/spider-light.svg" />
  <img alt="Spider primary-track score comparison chart (Execution accuracy)" src="../assets/charts/spider-light.svg" width="100%" />
</picture>

<sub>Execution accuracy (%) · 16 recorded entries · 5 backbone models · Best recorded: 91.2% (MiniSeek) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/spider.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

Read all substantive v1 and EMNLP proceedings text, plus the complete one-page hardness supplement. The v5 check covers version metadata and Table 2 only; it is not a full v5 reading.

[arXiv 1809.08887v1 · 2018-09-24](https://arxiv.org/pdf/1809.08887v1) · [Proceedings · EMNLP 2018 · D18-1425](https://aclanthology.org/D18-1425.pdf) · [arXiv 1809.08887v5 · 2019-02-02](https://arxiv.org/pdf/1809.08887v5) · [Supplement · EMNLP 2018 · D18-1425 · supplement](https://aclanthology.org/attachments/D18-1425.Attachment.zip)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What the method measures

Spider evaluates SQL structure generation on unseen multi-table schemas: SQLNet uses a sketch decoder while TypeSQL additionally uses database contents, and exact matching ignores literal values rather than testing autonomous value retrieval.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Annotators construct questions and SQL around relational schemas and paraphrase the questions, covering joins, nesting, grouping, and set operations; database-disjoint splitting prevents simple reuse of training-database name mappings.
- **Workflow & scoring:** Given an employee–department schema and a counting question, a system must identify the join key, grouping target, and filter condition before emitting SQL. Component evaluation checks clauses such as SELECT and WHERE before whole-query matching, measuring schema-linked structure while leaving end-to-end literal execution unverified.
- **Compared to prior benchmarks:** Compared to WikiSQL as the closest single-table precursor, Spider expands the coordinate to unseen multi-table schemas and compositional SQL (rather than introducing held-out tables for the first time), while BIRD later emphasizes values and domain evidence. The version table below establishes why the evaluation contract must be pinned, not parser progress across revisions.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

Experiments augment Spider with six earlier datasets under database-disjoint splits that vary across paper revisions.

- **Evaluation protocol & controls:** The v1 release splits 206 databases 146/20/40 for train/dev/test, whereas the EMNLP proceedings version uses 130/36/40.
- **Budget boundary:** The paper adapts existing parsers without specifying a comparable inference-token budget.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Version audit only; all values are exact match over queries, excluding literal values. Database counts describe the split, not the query denominator.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| SQLNet · v1 test | Spider v1; 40 test databases | Exact match (% queries) | 14.7% | Question + schema | v1 Table 2, p. 8 |
| SQLNet · v1 dev | Spider v1; 20 dev databases | Exact match (% queries) | 14.3% | Same v1 protocol | v1 Table 2, p. 8 |
| TypeSQL · EMNLP | Spider EMNLP; 40 test databases | Exact match (% queries) | 9.7% | Content-assisted typing; changed split | EMNLP Table 2, p. 3918 |
| SQLNet · v5 | Spider v5; 40 test databases | Exact match (% queries) | 12.4% | Revised result; not initial release | v5 Table 2, p. 8 |

Fact source: [v1 Table 2, p. 8; EMNLP Table 2, p. 3918; v5 Table 2, p. 8](https://arxiv.org/pdf/1809.08887v1)

[EMNLP Table 2](https://aclanthology.org/D18-1425.pdf) · [arXiv v5 Table 2](https://arxiv.org/pdf/1809.08887v5)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

The header anchors to v1 (SQLNet 14.3% dev, 14.7% test), while EMNLP and v5 appear in the body solely for version auditing.

- **Limitations & confounders:** The v5 figure of 12.4% must not be backdated or read as a cross-version progress ranking; normalized schemas and the exclusion of ambiguous or outside-knowledge questions also limit enterprise extrapolation.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap & next control:** Next, fix one version and question set, separately supply gold schema links, gold literal values, and both, then report structural matching alongside execution consistency across multiple database instances to separate schema linking, compositional decoding, and accidental result equality.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
