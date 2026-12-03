# MuDABench: from finding a few supporting documents to collection-wide extraction and aggregation

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-04-19` · [Original source](https://aclanthology.org/2026.findings-acl.341/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mudabench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mudabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-04-19†` |
| **Core Focus** | Tests analytical question answering that requires extraction, aggregation, and quantitative reasoning across large collections of semi-structured financial documents. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Multimodal retrieval` · `Documents and corpora` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.findings-acl.341/) · [💻 Code](https://github.com/Zhanli-Li/MuDABench) · [📦 Data](https://huggingface.co/datasets/Zhanli-Li/MuDABench) · [📊 Results JSON](../data/results/mudabench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/3f1e7620f1c192a1c730660100634772e59cfa54) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [MERRIN](merrin.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [Bright-Pro](bright-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mudabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mudabench-light.svg" />
  <img alt="MuDABench primary-track score comparison chart (Process score)" src="../assets/charts/mudabench-light.svg" width="100%" />
</picture>

<sub>Process score · 9 recorded entries · 3 backbone models · Best recorded: 0.2623 (OpenAI File Search RAG (2.5× doc chunks) / GPT-4o) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mudabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–6 (metric formulas, algorithm, results, and limitations) and Appendices A.1–A.8 (matched human subset, cases, data/model sources, merger strategy, prompts, and examples); exact per-run denominators were not reconstructed from released files.
- **Primary source:** [ACL 2026 Findings, pp. 6877–6898](https://aclanthology.org/2026.findings-acl.341.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Unlike multi-hop QA needing only a few supporting passages, MuDABench demands collection-wide extraction, normalization, and aggregation over supplied document sets.
- **Measurement shift:** Evaluation moves from finding one evidence chain to collection coverage and computational completeness, though archive-wide document discovery remains outside scope.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

MuDABench defines exhaustive cross-document extraction, schema normalization, and code-based aggregation over a fixed file set as its measurement object.

- **Measurement object & construction:** 589 Chinese and U.S. annual reports, ESG disclosures, and announcements (>80,000 pages) supply 5–38 PDFs per analytical task (mean 14.8); metadata tracks ticker, fiscal year, and document type, and experts convert structured financial-database metrics into intermediate facts to instantiate 332 simple and complex questions.
- **Multi-stage workflow:** The proposed pipeline generates per-document question templates from metadata, extracts via single-document RAG, normalizes records into a flat JSON schema in batches, and generates code to filter, aggregate, and compute across all extracted rows.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 2, 4, and Appendix Table 5 requires separating standard-RAG and workflow backbones, chunk caps, and distinct process-score definitions.

- **Standard RAG vs. workflow:** Standard RAG uses OpenAI File Search with `GPT-4o-2024-11-20` at 1 / 1.5 / 2 / 2.5 × document count (capped at 50 chunks); the workflow combines `DeepSeek-R1-0528` (planning/code), `DeepSeek-V3-0324` (normalization), and `GPT-4.1-mini-2025-04-14` (3 or 5 chunks per document), alongside a separate GPT-4o large-chunk setting (not backbone-matched). All temperatures are 0.
- **Evaluation protocol & judges:** `Kimi K2` grades final answers and general checks while `DeepSeek-V3.2` grades aligned table cells.
- **Divergent process metrics:** Standard-RAG process score takes `min(coverage, 1 − missing/error rate)`, whereas workflow process score measures correct metric cells across aligned rows. `Full` accuracy requires both perfect process and correct final answer, with numeric tolerance generally matching integer digits and the first decimal place.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## More chunks need not improve the final answer

On a 0–1 scale for complex standard-RAG tasks; chunk budget scales with documents per question, capped at fifty. Effective run denominators are not inferred from rounded decimals.

| GPT-4o retrieval budget | Process score | Final accuracy | Full accuracy |
|---|---|---|---|
| 1 × document count | 0.1459 | 0.0482 | 0.0181 |
| 2.5 × document count | 0.2623 | 0.0482 | 0.012 |

Source: Table 2, standard RAG without metadata, Complex · [Paper](https://aclanthology.org/2026.findings-acl.341.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Final-answer comparison on the same human subset

On a 0–1 scale for the matched selected human-evaluation subset in Table 5 only. Two volunteers participate; exact subset and per-row effective counts are not clearly reported. These are not full-332-task human accuracies.

| System | Simple final accuracy | Complex final accuracy |
|---|---|---|
| Workflow GPT-4.1-mini 5 chunks | 0.2 | 0.3333 |
| Human volunteers | 0.8334 | 0.7334 |

Source: Appendix A.1 Table 5 · [Paper](https://aclanthology.org/2026.findings-acl.341.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Extraction is the weak stage in the diagnostic sample

Thirty randomly selected five-chunk workflow examples, with each stage checked independently; this is not the accuracy conditional on all preceding stages being correct.

| Stage | Independent accuracy percent |
|---|---|
| Planning | 90.0 |
| Extraction | 30.0 |
| Code | 93.3 |

Source: Table 4; Section 5.3 · [Paper](https://aclanthology.org/2026.findings-acl.341.pdf)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Higher chunk budgets do not guarantee better answers:** Scaling complex standard RAG from `|D|` to `2.5|D|` lifts process score (0.1459 to 0.2623) while final accuracy stays flat (0.0482) and Full accuracy dips (0.0181 to 0.0120).
- **Matched human comparisons & bottleneck signal:** Human vs. workflow gaps must rely on matched-subset Appendix Table 5 rather than subtracting differently scoped main-table scores; the 30-item audit shows extraction lagging (30.0% vs. 90.0% planning and 93.3% code), giving a diagnostic signal rather than proof that all failures are retrieval errors.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Fact granularity alters process credit (e.g., growth rate vs. two yearly values), and rounding tolerance falls short of exact financial auditing; language, filing type, and length co-vary, preventing causal length claims; and supplying each question's file set leaves archive-wide discovery untested.
- **Source discrepancies:** Standard-RAG and workflow process scores use different atomic units and judge protocols; exact per-run successful denominators are omitted (do not assume 332 for every cell); Appendix Table 6 relies on commercial WIND/CSMAR sources alongside public filings; and Figure 8 mixes a 2023 query with a 2021 filter constraint in addition to its narrated schema bug.
- **Remaining gap & next control:** Per-run denominators, backbone-matched budgets, and deterministic numeric verification remain unmeasured; next, publish per-run counts and costs, align backbones and extraction budgets, ablate planning vs. extraction on matched runs, and verify key values and full lists programmatically.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [t2-ragbench](t2-ragbench.en.md) · [dataspace](dataspace.en.md)
