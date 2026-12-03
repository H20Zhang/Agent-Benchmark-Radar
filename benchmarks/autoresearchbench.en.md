# AutoResearchBench: literature search needs both target finding and unknown-size set discovery

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2026-04 · paper v1` · [Original source](https://arxiv.org/html/2604.25256v1)<br>
> **Claude-Opus-4.6 / ReAct — Deep Research accuracy: 9.39%**; **Gemini-3.1-Pro-Preview / ReAct — Wide Research IoU: 9.31%**<br>
> <sub>Subtask bests within the controlled ReAct comparison of Table 2; excludes 50-question end-to-end-system tests and distinguishes IoU from accuracy. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](autoresearchbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/autoresearchbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-04-01†` |
| **Core Focus** | Evaluates autonomous scientific literature discovery through targeted paper finding and exhaustive set collection in a controlled full-text corpus. |
| **Evaluation Facets** | `Relevance and recall` · `Documents and corpora` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2604.25256) · [💻 Code](https://github.com/CherYou/AutoResearchBench) · [📦 Data](https://huggingface.co/datasets/Lk123/AutoResearchBench) · [📊 Results JSON](../data/results/autoresearchbench.json) · [📚 Citations: 14](https://www.semanticscholar.org/paper/86f82b41dab50da936b9454d169a633e9051d361) |
| **Related Benchmarks** | [BrowseComp-Plus](browsecomp-plus.en.md) · [DeepResearch Bench](deepresearch-bench.en.md) · [MC-Search](mc-search.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/autoresearchbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/autoresearchbench-light.svg" />
  <img alt="AutoResearchBench primary-track score comparison chart (Deep Research Accuracy)" src="../assets/charts/autoresearchbench-light.svg" width="100%" />
</picture>

<sub>Deep Research Accuracy (%) · 26 recorded entries · 13 backbone models · Best recorded: 9.39% (Direct · Claude Opus 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/autoresearchbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–5 and Appendices A–G (limitations, statistics, verification, runtime/tool details, results, errors, and full system prompts/case traces); unresolved task-denominator and verification inconsistencies are retained.
- **Primary source:** [arXiv v1, 2026-04-28](https://arxiv.org/pdf/2604.25256v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Building on a SAGE-like target-versus-open-set split, AutoResearchBench adds adversarial difficulty screening, unanswerable queries, and set IoU to penalize both omissions and extra papers.
- **Measurement shift:** It intensifies scholarly search pressure, though compressed snippet tooling and unresolved effective denominators constrain how directly low scores can be interpreted.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

AutoResearchBench pairs pinpoint single-paper retrieval (Deep) with unknown-size scholarly set discovery (Wide) over a three-million-paper corpus as its measurement object.

- **Measurement object & construction:** Across >3M arXiv papers in DeepXiv, 600 Deep queries target a single paper via full-text details, citations, and lexical obfuscation (plus 60 no-answer perturbations), pruned against GPT-5.4 rewrites, Sonnet/Flash agents, and 10-minute human searches.
- **Set construction & metrics:** 400 Wide queries derive conjunctive constraints with full-text auditing, yielding 2–34 gold papers per query (mean 9.23). Deep uses exact set equality, whereas Wide averages per-query IoU, penalizing both missed and extra papers.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 2 and 3 requires preserving the search-only compressed-snippet interface and separating the 50-item product track.

- **Evaluation protocol & loop caps:** Main runs use a search-only ReAct loop (max 30 turns, 110,000-token soft context, 4,096 new tokens/turn, temperature 0.6, 10 papers/call) via official APIs or SGLang; tool errors or context/turn caps terminate execution.
- **Key visibility constraint:** Although DeepXiv stores full texts, `search_evidence` returns only an auxiliary-LLM summary of the first available body snippet, with no standalone full-paper reading tool.
- **Tracks & sampling:** Commercial end-to-end systems run on a separate random 50-query sample; multi-sample runs report Deep `pass@k` and Wide `oracle best@k` (not deployable gold-free selection).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Reported main-track scores and cost

Nominally 600 Deep and 400 Wide queries; effective Deep denominators remain unresolved and values are attributed to the table. Time is mean seconds per query; IoU is mean per-query set overlap×100. The search-only ReAct interface is shared but model reasoning implementations differ.

| Model | Deep accuracy percent | Deep seconds | Wide IoU percent | Wide seconds |
|---|---|---|---|---|
| GPT-5.4 | 7.44 | 72.5 | 8.12 | 115.98 |
| Gemini-3.1-Pro-Preview | 7.93 | 1221.4 | 9.31 | 235.3 |

Source: Table 2; Appendix Tables 8–9 · [Paper](https://arxiv.org/pdf/2604.25256v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Literature-search backend swap within one framework

Same ReAct and nominal 600/400 tasks, with the Deep denominator gap noted above. Units are percentages and calls per query. Jina open-web search is arXiv-biased; DeepXiv indexing and evidence presentation differ.

| Gemini-3.1-Pro backend | Deep accuracy percent | Wide IoU percent | Wide calls |
|---|---|---|---|
| Open web | 6.82 | 7.37 | 2.92 |
| DeepXiv | 7.93 | 9.31 | 3.49 |

Source: Table 3 · [Paper](https://arxiv.org/pdf/2604.25256v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Scope low scores to the restricted interface:** Main-track ReAct tops out at 9.39% Deep (`Claude-Opus-4.6`) and 9.31% Wide IoU (`Gemini-3.1-Pro-Preview`), yet GPT Deep Research solves 11/50 on the separate product track—and full-text tasks paired with compressed snippets prevent blaming low scores solely on scientific reasoning.
- **Empty-set baseline caveat:** With 10% no-answer Deep items under exact set match, an always-empty predictor would score 10% under the stated formula; without that baseline or reconciled effective denominators, "best only 9.39%" requires explicit qualification.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Adversarial difficulty pruning skews away from natural scholarly queries; finite search cannot formally prove absence or exhaustive sets; the "96% invalid extra predictions" audit lacks sample size; and auxiliary summarization, candidate accumulation, and temporal corpus cutoffs shape outcomes.
- **Source discrepancies:** Main Deep percentages (e.g., 9.39%) do not fit a single 600-item binary average; Section 2.2.2 requires unanimous 3-model consensus plus full human audit for Wide while Appendix D.2 describes majority vote, 50% sampling, and a 75% precision threshold; 704-query/4,887-paper supplementation vs. final 400/3,692 counts remain unreconciled; Table 2 conflicts with Appendix Table 9 (Sonnet 5.83% vs. 4.96%) and Table 4 (DeepSeek 7.70% vs. 5.96%); error analysis names Opus 4.5 vs. main 4.6; and claiming SAGE lacks an interactive environment conflicts with SAGE's DR Tulu MCP experiments.
- **Remaining gap & next control:** Per-item denominators, an empty-set baseline, and matched full-paper reading remain unmeasured; next, publish exact denominators, the empty-set baseline, and the true verification protocol, add matched-budget full-text tools, and audit unlisted valid papers with humans.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [sage](sage.en.md) · [scholarquest](scholarquest.en.md)
