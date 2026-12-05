# BrowseComp: persistent search for hard-to-find web evidence

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2025-04-10 · official launch` · [Original source](https://openai.com/index/browsecomp/)<br>
> **OpenAI deep research — Accuracy: 51.5%**<br>
> <sub>Best model in the official launch article, on the original 1,266 questions. The authors state that deep research was trained specifically for this task type. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](browsecomp.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/browsecomp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · ↗ Transition · `2025-04†` |
| **Core Focus** | Benchmarks browsing agents on hard-to-find questions that require persistent web navigation and creative information seeking. |
| **Evaluation Facets** | `Iterative agentic search` · `Live and evolving corpora` · `Web and live search` · `Code and research workspaces` · `Answer quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2504.12516) · [💻 Code](https://github.com/openai/simple-evals) · [📊 Results JSON](../data/results/browsecomp.json) · [📚 Citations: 742](https://www.semanticscholar.org/paper/41d1ea36a9af136efc42f3c85516d00cc1d13458) |
| **Related Benchmarks** | [LiveBrowseComp](livebrowsecomp.en.md) · [LoHoSearch](lohosearch.en.md) · [BrowseComp-Plus](browsecomp-plus.en.md) · [EvoBrowseComp](evobrowsecomp.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/browsecomp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/browsecomp-light.svg" />
  <img alt="BrowseComp primary-track score comparison chart (Accuracy)" src="../assets/charts/browsecomp-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 36 recorded entries · 29 backbone models · Best recorded: 93.8% (ReAct search harness / DeepSeek-V4.1-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/browsecomp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–5, Appendices A–B (prediction and grading prompts), Tables 1–3, and Figures 1–5; Table 3 and Figure 4 visually verified.
- **Primary source:** [arXiv v1 (2025-04-16) — v1,2025-04-16; separate from 2025-04-10 launch article](https://arxiv.org/pdf/2504.12516v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to HotpotQA's fixed encyclopedic evidence, BrowseComp places difficulty squarely on locating obscure facts via sustained open-web search.
- **Measurement shift:** Short answers simplify grading but leave corpus state and step-by-step evidence attribution uncontrolled; BrowseComp-Plus later freezes that corpus interface.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

BrowseComp defines persistent multi-constraint search for hard-to-find open-web facts as its primary measurement object.

- **Measurement object & construction:** Humans start from stable facts and invert them into multi-constraint questions, screened against models, five simple searches, and partial human attempts.
- **Scoring scope:** An automatic grader checks short-answer semantic equivalence without inspecting the intermediate search trajectory or cited evidence chain.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 2 and 3 requires tracking the exact model snapshots, undisclosed budgets, and parallel-sampling protocol.

- **Evaluation protocol & model snapshots:** The suite has 1,266 questions; tabulated baselines use `GPT-4o-2024-08-06`, `gpt-4o-search-preview-2025-03-11`, and `o1-2024-12-17` at medium effort.
- **Undisclosed parameters:** Deep Research was trained on similar tasks, and the paper omits both a comparable absolute tool/token budget and the exact model snapshot used as final grader.
- **Parallel sampling note:** Parallel runs sample up to 64 attempts per question and pick by confidence; this best-of-N selection is not oracle pass@N.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Historical system outcomes

Reference-answer equivalence accuracy in percent on 1,266 questions; dated model versions appear in the conditions, while the absolute tool and token budget for Deep Research is undisclosed.

| System | Accuracy |
|---|---|
| GPT-4o | 0.6 |
| GPT-4o browsing | 1.9 |
| o1 medium | 9.9 |
| Deep Research | 51.5 |

Source: Table 3 · [Paper](https://arxiv.org/pdf/2504.12516v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Human-attempt denominators

Counts; 367/1,255 is self-reported completion, whereas 317/367 is reference agreement among completed attempts; 29.2% is not reference-answer accuracy.

| Outcome | Numerator | Denominator |
|---|---|---|
| Reported solved | 367 | 1255 |
| Reference agreement among solved | 317 | 367 |
| Gave up after≥2h | 888 | 1255 |

Source: Table 2 · [Paper](https://arxiv.org/pdf/2504.12516v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Separate self-reported completion from reference accuracy:** Human 29.2% (367/1,255) is self-reported solving, not reference-graded accuracy across the full pool (317/367 matched references among solved attempts).
- **Confounded browsing contrast:** Because model versions, specialized training, and tool access all vary across Table 3 rows, the table cannot isolate the causal contribution of browsing alone.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Answer uniqueness is not exhaustively proven, difficulty screening is model-dependent, and parallel voting expands compute well beyond single-run capability.
- **Source discrepancies:** Section 4.5 reports 14% zero-success tasks whereas later text cites 118 zero-pass tasks out of 1,287 prior to 21 removals, leaving versions and denominators unreconciled; exact calibration-error definitions and absolute browsing budgets are also absent.
- **Remaining gap & next control:** Fixed-corpus reproducibility and trajectory-level evidence verification remain unmeasured; next, pin model versions and budgets and verify complete evidence chains.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [browsecomp-plus](browsecomp-plus.en.md) · [livebrowsecomp](livebrowsecomp.en.md)
