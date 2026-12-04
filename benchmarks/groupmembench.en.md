# GroupMemBench: speaker-conditioned QA over synthetic workplace groups

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2026-05-14 · paper v1` · [Original source](https://arxiv.org/abs/2605.14498v1)<br>
> **Hindsight / GPT-5 — Micro-average QA accuracy: 46.01%**<br>
> <sub>Best among the compared systems in v1 Table 2. Appendix G defines a micro-average over the filtered union of Technology, Finance, Healthcare and Manufacturing, excluding unparseable judge outputs, not a six-category macro-average. Ingestion uses GPT-4o-mini; answering and judging use GPT-5. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](groupmembench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/groupmembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-05-14†` |
| **Core Focus** | Evaluates memory in multi-party conversations where answers depend on speaker-grounded beliefs, group dynamics, and audience-specific language. |
| **Evaluation Facets** | `State update` · `User state and personalization` · `Conversation and long histories` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.14498) · [💻 Code](https://github.com/UCSB-NLP-Chang/GroupMemBench) · [📊 Results JSON](../data/results/groupmembench.json) · [📚 Citations: 25](https://www.semanticscholar.org/paper/469cd86992948b1b4d4286d1bbf5a7e2a779ff33) |
| **Related Benchmarks** | [R²-MobileMemory](r2-mobilememory.en.md) · [Mem2ActBench](mem2actbench.en.md) · [OmniMemBench](omnimembench.en.md) · [MEMLENS](memlens.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/groupmembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/groupmembench-light.svg" />
  <img alt="GroupMemBench primary-track score comparison chart (GPT-5-judged accuracy (%); unclear verdicts excluded)" src="../assets/charts/groupmembench-light.svg" width="100%" />
</picture>

<sub>GPT-5-judged accuracy (%); unclear verdicts excluded · 5 recorded entries · 1 backbone model · Best recorded: 46.01% (Hindsight / GPT-5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/groupmembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 24 pages of v1, main §§1–5 and Appendices A–L: graph schema, sampling equations, published prompts, generation knobs, domain results, cost accounting, judge protocol, all eight-system case traces and limitations. Visually checked Table 2 and the retrieval-failure figures. v2 dated 16 May exists but was not substituted into this v1 review.

[arXiv v1 / 2026-05-14](https://arxiv.org/pdf/2605.14498v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

GroupMemBench constructs multi-party workplace chats via graph traversal and uses adversarial solver filtering to evaluate asker-conditioned memory QA.

- **Measurement object & construction:** Graph traversal selects speaker, audience, project phase, and reply parent; GPT-5 renders persona-grounded messages with occasional noise, disagreement, or reversals, and a solver–judge–refiner loop retains questions that defeat its retrieval solver with every query tagged by asker identity (§3).
- **Illustrative item:** In the Finance case, `User_13` asks which teams must align on formatting (gold: Finance and Data Engineering); BM25 finds the original request and Hindsight preserves speaker attribution in rewritten notes, whereas other systems pull wrong speakers or extra teams (Appendix J)—separating speaker-preserving compression from lossy rewriting without claiming all compression fails.

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with long-history QA precedents (LoCoMo, LongMemEval) and multi-party predecessor EverMemBench, GroupMemBench adds controlled reply structure, persona/audience wording, and asker-conditioned queries.
- **Boundary:** These controls operationalize social context without establishing human-like Theory of Mind or enforcing access permissions.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies corpus size, model assignments, and unpinned controls:

- **Scale & models:** Four English workplace domains contain 30,000 messages each across six query categories; GPT-4o-mini standardizes ingestion, GPT-5 answers and judges, and dense components use text-embedding-3-large where supported.
- **Evaluation protocol & judging:** The judge runs at `T=1` with a 2,048-token cap and one verdict per answer (unparseable verdicts leave the denominator); cross-domain scores micro-average filtered items.
- **Unlisted details:** Exact total/per-category counts, solver identity/refinement budget, answer decoding, and matched retrieval-token caps are not fully tabulated (worked dense retrieval uses top-10 while several memory traces show three entries).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected v1 facts. Overall is not the mean of the six displayed category percentages. Category maxima come from different methods, so the abstract’s three headline numbers are not one system profile.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Hindsight / All categories | All categories; filtered union of four domains; N not explicitly tabulated | GPT-5-judged accuracy (%); unclear verdicts excluded | 46.01 | GPT-4o-mini ingestion where applicable; GPT-5 answerer; native retrieval budgets | Table 2, p.7 |
| BM25 / All categories | All categories; filtered union of four domains; N not explicitly tabulated | GPT-5-judged accuracy (%); unclear verdicts excluded | 43.22 | GPT-4o-mini ingestion where applicable; GPT-5 answerer; native retrieval budgets | Table 2, p.7 |
| HippoRAG / Knowledge Update | Knowledge Update; filtered union of four domains; N not explicitly tabulated | GPT-5-judged accuracy (%); unclear verdicts excluded | 27.10 | GPT-4o-mini ingestion where applicable; GPT-5 answerer; native retrieval budgets | Table 2, p.7 |
| Hindsight / Knowledge Update | Knowledge Update; filtered union of four domains; N not explicitly tabulated | GPT-5-judged accuracy (%); unclear verdicts excluded | 17.76 | GPT-4o-mini ingestion where applicable; GPT-5 answerer; native retrieval budgets | Table 2, p.7 |
| Hindsight / Term Ambiguity | Term Ambiguity; filtered union of four domains; N not explicitly tabulated | GPT-5-judged accuracy (%); unclear verdicts excluded | 37.74 | GPT-4o-mini ingestion where applicable; GPT-5 answerer; native retrieval budgets | Table 2, p.7 |

Source: [Table 2, p.7](https://arxiv.org/pdf/2605.14498v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Category-leader splits, solver-conditioned adversarial filtering, and incomplete cost accounting bound generalization beyond v1 Table 2.

- **Split winners & filtering caveats:** Hindsight leads v1 overall, yet HippoRAG leads Knowledge Update (27.10 vs. 17.76); adversarial filtering targets a solver-conditioned hard distribution, missed gold-message IDs can still have rewritten substitutes, and conditional accuracy on retrieved items is not an oracle intervention.
- **Judge, cost & safety gaps:** 99/100 human agreement does not establish uniform judge bias or rank invariance; cost excludes querying and failed calls, and allocated database size is not pure payload bytes; privacy, membership changes, and production-workflow safety are untested.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & matched controls:** Fix answerer and token budget across raw, speaker-preserving compressed, and speaker-shuffled stores; independently swap in complete gold evidence while retaining a held-out non-adversarial query set.
- **Disaggregated reporting:** Score answer quality, attribution, updates, and access-policy compliance separately, preserving exact verdict denominators plus ingestion and query costs.
<!-- EVIDENCE:next:END -->
