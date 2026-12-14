# FDABench2

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-10` · [Original source](https://arxiv.org/html/2612.16865v1)<br>
> **Codex + Structured Memory / Grok-4.6 — Acc. w/ exp. (0–1): 0.89** (best of 13 models (0.75 Joint change, 0.93 Use)); **Codex + Structured Memory / DeepSeek-V4.1-Flash — Acc. w/ exp. (0–1): 0.86** (runner-up at $0.013/solve (0.75 Joint; GPT-6-Astra 0.80))<br>
> <sub>Table 3: FDABench2-Lite (193 queries, 49 tests) across 13 frontier LLMs in Codex with structured memory, reporting overall Accuracy with experience and Data Space Changes Joint accuracy. <em>13-model comparison is restricted to FDABench2-Lite in Codex; despite high Acc. w/ exp., 11/13 models remain <=0.50 on Data Space Changes Joint accuracy.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](fdabench2.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/fdabench2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-10` |
| **Core Focus** | Benchmarks continual learning capabilities of enterprise data agents across 15 real-world data spaces (450 tables, 13.6k documents, 68 GB) and 742 queries in 84 sustained workloads spanning procedural reuse, domain knowledge acquisition, and data-space changes. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Data understanding and exploration` · `Business semantics and delivery` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.16865v1) · [💻 Code](https://github.com/fdabench/FDABench2) · [📊 Results JSON](../data/results/fdabench2.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d67f472c709f9257636ec12d6114775c8830bd3e) |
| **Related Benchmarks** | [AI4Sci-Bench](ai4sci-bench.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) · [matplotgym](matplotgym.en.md) · [KramaBench](kramabench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/fdabench2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/fdabench2-light.svg" />
  <img alt="FDABench2 primary-track score comparison chart (Acc. w/ exp.)" src="../assets/charts/fdabench2-light.svg" width="100%" />
</picture>

<sub>Acc. w/ exp. · 26 recorded entries · 12 backbone models · Best recorded: 0.89 (Codex + Structured Memory / Grok 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/fdabench2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and key appendix details of the primary paper (covering Table 1 experience controls, Table 2 benchmark statistics, Table 3 FDABench2-Lite 13-model results, Table 4 memory-mechanism comparison, Tables 5–7 distractor/scope-error/6-harness ablations, and case studies) and verified the official GitHub repository is accessible online. No independent experiment reproduction.

[arXiv:2612.16865v1](https://arxiv.org/html/2612.16865v1) · [Official code](https://github.com/fdabench/FDABench2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

FDABench2 shifts the measurement object for enterprise data agents from isolated single-query solving to **continual learning over a persistent data space**, testing whether an agent serving sustained workloads can reuse procedures, internalize undocumented domain rules, and handle policy or data updates without misapplying stale experience.

- **Measurement object & three scenarios:** Spanning 15 enterprise-scale data spaces (450 tables and views, 13.6k documents, 68 GB total), FDABench2 organizes 742 queries (FDABench2-Full) and a 193-query subset (FDABench2-Lite) into 84 sustained workloads across three complementary learning regimes: **Procedural Reuse** (cutting tool calls and cost across repeated workflows), **Data Space Understanding** (carrying domain knowledge such as unique bank CERT IDs across sessions), and **Data Space Changes** (adapting to updated thresholds or business rules while retaining pre-change scope on historical queries). Each query is built from anonymized enterprise feedback clusters and verified by reference execution plus multi-item checks (12.3 checks/rubrics per query on average) confirming the target knowledge is required.
- **Compared to prior benchmarks:** Relative to its single-query predecessor [FDABench](fdabench.en.md) as well as [DataSpace](dataspace.en.md), [KramaBench](kramabench.en.md), and [AgenticDataBench](agenticdatabench.en.md), FDABench2 introduces sustained cross-query workloads with matched unrelated-experience controls (C1) and oracle controls (C3/B3), isolating genuine knowledge transfer from generic prompt length or warm-up effects while scoring both pre- and post-change correctness.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

FDABench2 uses a controlled multi-condition experience protocol to separate backbone LLM capability, agent harness design, and memory architecture under executable grading and explicit token/USD accounting.

- **Evaluation protocol & controls:** Data Space Understanding contrasts four conditions—no experience (C0), matched unrelated experience of equal query count (C1), relevant experience containing the knowledge unit (C2), and oracle disclosure (C3)—reporting net learning gain (`LG = C2 - C1`) and oracle gap closure (`Gap`). Data Space Changes uses B0–B3, with the main table reporting self-updated memory (B2) across post-change accuracy (`New`), outdated-rule recurrence (`Recur`), historical retention (`Retain`), and simultaneous pre/post accuracy (`Joint`). The 13-model comparison runs on `FDABench2-Lite` (193 queries, 49 tests) fixing the `Codex` harness with structured memory (storing rules plus executable scripts); memory comparisons (short logs, full logs, structured memory, Mem0, Zep) run on `FDABench2-Full` (742 queries) using reference model `GPT-5.6-Sol`; and six harnesses (`Codex`, `Pi`, `Hermes Agent`, `LangChain-DeepAgent`, `Spider-Agent`, ReAct) are compared across three models.
- **Auditability & leakage controls:** Aside from 142 hidden leaderboard queries scored by maintainers, data-space builders, reference programs, rubrics, and scripts are released; automated failure labeling is validated against manual checks (33/35 agreement) and cross-family auditing with `Claude Opus 5.5` (77% agreement on change failures).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Main results on FDABench2-Lite (193 queries, 49 tests) across 13 frontier models sharing the Codex harness and structured memory, ordered by overall Accuracy with experience (Acc. w/ exp., mean of Acc@3, Use, and New on a 0–1 scale); Tool@3 is the tool-call ratio on run 3 vs. run 1 (lower is better), LG is net learning gain over unrelated experience, and Joint is simultaneous pre- and post-change correctness.

| Model | Acc@1 | Acc@3 | Tool@3 | Cold | Use | LG | New | Joint | Acc. w/ exp. |
|---|---|---|---|---|---|---|---|---|---|
| Grok-4.6 | 0.89 | 1.00 | 0.13 | 0.80 | 0.93 | 0.20 | 0.75 | 0.75 | 0.89 |
| DeepSeek-V4.1-Flash | 1.00 | 1.00 | 0.14 | 0.59 | 0.82 | 0.26 | 0.75 | 0.75 | 0.86 |
| GPT-6-Astra | 1.00 | 1.00 | 0.22 | 0.44 | 0.78 | 0.28 | 0.63 | 0.50 | 0.80 |
| GPT-6-Sol | 1.00 | 1.00 | 0.28 | 0.44 | 0.68 | 0.22 | 0.63 | 0.38 | 0.77 |
| DeepSeek-V4-Pro | 0.96 | 0.89 | 0.14 | 0.54 | 0.80 | 0.19 | 0.63 | 0.38 | 0.77 |
| Kimi-K3 | 0.74 | 0.93 | 0.21 | 0.44 | 0.76 | 0.26 | 0.63 | 0.50 | 0.77 |
| GPT-5.6-Sol | 0.96 | 0.96 | 0.25 | 0.43 | 0.65 | 0.22 | 0.63 | 0.38 | 0.75 |
| Gemini-3.1-Pro | 0.59 | 0.82 | 0.21 | 0.59 | 0.82 | 0.15 | 0.63 | 0.25 | 0.75 |
| GPT-6-Luna | 1.00 | 1.00 | 0.31 | 0.50 | 0.72 | 0.26 | 0.44 | 0.25 | 0.72 |
| HY4-Preview | 0.96 | 0.96 | 0.15 | 0.48 | 0.70 | 0.20 | 0.50 | 0.50 | 0.72 |
| GLM-5.3-Flash | 0.96 | 0.89 | 0.25 | 0.41 | 0.65 | 0.24 | 0.57 | 0.29 | 0.70 |
| Qwen-3.7-Max | 0.96 | 0.96 | 0.26 | 0.41 | 0.57 | -0.04 | 0.50 | 0.38 | 0.68 |
| GLM-5.3 | 0.96 | 0.82 | 0.30 | 0.54 | 0.67 | 0.17 | 0.50 | 0.38 | 0.66 |

The evidence separates mature procedural reuse from brittle scope reasoning: across `FDABench2-Full`, procedural reuse cuts tool calls by 81% and cost by 60%, and on Lite Table 3 every model lowers run-3 tool calls to 13%–31% of run 1. On Data Space Understanding, 12 of 13 models gain 15–28 points from relevant experience over matched unrelated experience (`GPT-6-Astra` posts the largest net gain at +0.28), whereas `Qwen-3.7-Max` exhibits negative transfer (-0.04). Overall `Acc. w/ exp.` is led by `Grok-4.6` (0.89) and `DeepSeek-V4.1-Flash` (0.86 at $0.013/solve—roughly 70x cheaper than `GPT-6-Astra`'s $0.93). Yet under Data Space Changes, only the top two models exceed 0.50 `Joint` accuracy (0.75); all other 11 models stall at 0.25–0.50 because models trade off new-rule adoption against historical retention. Failure analysis attributes three-quarters of errors to **scope errors** (applying updated rules or saved scripts outside their validity window) and unapplied knowledge. In Table 4–5 memory ablations on `GPT-5.6-Sol`, structured memory cuts cost from $1.14 to $0.49/solve, yet degrades from 0.74 to 0.55–0.59 when 5–30 unrelated queries intervene, trailing `Mem0` (0.74–0.77) on long-gap stability.

[arXiv:2612.16865v1](https://arxiv.org/html/2612.16865v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

FDABench2 pinpoints procedural hallucination as the central bottleneck when enterprise data agents learn across sustained workloads, yet split evaluation coverage, single-harness coupling, and public-data proxies bound generalization.

- **Limitations & confounders:** The 13-model headline comparison runs only on the 193-query `FDABench2-Lite` subset inside one fixed harness (`Codex`) with structured memory, whereas full 742-query and four-memory comparisons are confined to a single reference model (`GPT-5.6-Sol`), leaving model × harness × memory interactions only partially observed. Although guided by real enterprise feedback, all 15 data spaces are reconstructed from public sources without enterprise RBAC permission boundaries or concurrent transactional mutations. Moreover, high `Acc. w/ exp.` on Lite (up to 0.89, with `Acc@3` near 1.00) can mask severe weakness on Data Space Changes (`Joint` <=0.50 for 11 of 13 models) and distractor decay.
- **Remaining gap & next control:** Multi-user shared memory pools, cross-data-space knowledge transfer, write-side rollbacks, and full 742-query multi-model leaderboard tracking remain unmeasured. Next controls should run a full model × memory matrix on `FDABench2-Full` (including the 142 hidden test queries) and test explicit validity-scoped memory mechanisms against long interleaved query streams.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16865v1](https://arxiv.org/html/2612.16865v1) · [GitHub](https://github.com/fdabench/FDABench2)
