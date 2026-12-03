# CRAG: RAG under freshness, long-tail knowledge, and abstention pressure

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2024-06 · paper v1` · [Original source](https://arxiv.org/html/2406.04744v1)<br>
> **Copilot Pro — Human-eval Score_h (equal-weighted): 50.6**; **GPT-4 Turbo + Task-3 RAG — Auto-eval accuracy: 43.6%**<br>
> <sub>Best industry-system human score in Table 6 and best Task-3 baseline accuracy in Table 5; these scoring protocols and challenge scores differ. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](crag.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/crag.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · ↗ Transition · `2024-06†` |
| **Core Focus** | A factual RAG benchmark spanning dynamic facts, long-tail entities, web search, and knowledge-graph retrieval. |
| **Evaluation Facets** | `Relevance and recall` · `Live and evolving corpora` · `Web and live search` · `Answer quality` · `Retrieval quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2406.04744) · [💻 Code](https://github.com/facebookresearch/CRAG) · [📊 Results JSON](../data/results/crag.json) · [📚 Citations: 178](https://www.semanticscholar.org/paper/ec1bec009e68a4df478aaf11e3615e5587768990) |
| **Related Benchmarks** | [BrowseComp-Plus](browsecomp-plus.en.md) · [LiveBrowseComp](livebrowsecomp.en.md) · [MERRIN](merrin.en.md) · [EvoBrowseComp](evobrowsecomp.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crag-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crag-light.svg" />
  <img alt="CRAG primary-track score comparison chart (CRAG Score)" src="../assets/charts/crag-light.svg" width="100%" />
</picture>

<sub>CRAG Score · 10 recorded entries · 2 backbone models · Best recorded: 0.309 (db3 / Llama 3 8B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/crag.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–6, Appendices A.1–A.4 (prompts, construction, judge validation, latency), Tables 1–11; Table 5 and Figure 2 visually verified.
- **Primary source:** [v1,2024-06-07](https://arxiv.org/pdf/2406.04744v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to static, answerable-in-corpus tasks common in HotpotQA and KILT, CRAG introduces freshness, long-tail entities, false premises, and abstention across combined web and knowledge-graph sources.
- **Measurement shift:** Its main contribution is making the answer-coverage versus error-risk tradeoff explicit rather than expanding scale alone.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

CRAG targets time-sensitive fact retrieval, heterogeneous web/KG evidence synthesis, and abstention under explicit hallucination penalties as its measurement object.

- **Measurement object & construction:** Knowledge-graph templates and human web questions produce 4,409 cases spanning five domains, eight question types, and freshness/popularity slices.
- **Three-tier task design:** Frozen web pages and 38 mock APIs back Task 1 (five pages), Task 2 (adding KG), and Task 3 (50 pages plus KG), keeping correctness, hallucination, and abstention separate.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting CRAG scores requires keeping the public test denominator, context budgets, and automatic versus human scoring protocols distinct.

- **Denominator & context controls:** Main automatic results cover 1,335 public test questions. GPT-4 Turbo receives at most 4,000 web-context tokens and 2,000 KG tokens, with Llama3-8B-Instruct performing entity extraction.
- **Evaluation protocol & scoring:** Automatic grading checks exact match first and then averages GPT-3.5-turbo and Llama3-70B-Instruct judgments; `Scorea` equals accuracy minus hallucination, while human `Scoreh` scores perfect as 1, acceptable as 0.5, missing as 0, and incorrect as −1.
- **Protocol separation:** Commercial systems rely on human evaluation and cannot be ranked directly against frozen-web automatic baselines.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Accuracy gains need not improve risk-sensitive score

GPT-4 Turbo on 1,335 public test questions; the first three metrics are percentages and Scorea is accuracy minus hallucination in percentage points; web context is 4,000 tokens and KG context 2,000 tokens.

| GPT-4 Turbo condition | Accuracy | Hallucination | Missing | Scorea |
|---|---|---|---|---|
| LLM-only | 33.5 | 13.5 | 53.0 | 20.0 |
| Task 1 | 35.9 | 28.2 | 35.9 | 7.7 |
| Task 2 | 41.3 | 25.1 | 33.6 | 16.2 |
| Task 3 | 43.6 | 30.1 | 26.3 | 13.4 |

Source: Table 5, Section 5.1 · [Paper](https://arxiv.org/pdf/2406.04744v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Coverage gains can degrade risk-sensitive performance:** Retrieval raises GPT-4 Turbo accuracy (33.5 to 43.6) but simultaneously inflates hallucination (13.5 to 30.1), leaving Task 3 `Scorea` (13.4) below the closed-book baseline (20.0).
- **No cross-protocol pooling:** Commercial-system scores come from a separate human protocol and do not form a matched baseline comparison.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Commercial tests omit the original `query_time` and frozen retrieval snapshot, preventing direct ranking against baselines; mock APIs also do not capture live web navigation.
- **Source discrepancies:** Table 5 reports Task 3 `Scorea` as 13.4 while displayed `43.6 − 30.1` equals 13.5, an unexplained display discrepancy not proven to be rounding; Section 5.2 reverses former/latter wording for automatic vs. human evaluation, whereas Sections 4, 5.1, and Appendix A.4 establish the actual settings.
- **Remaining gap & next control:** Live navigation and timestamp-matched commercial controls remain unmeasured; next, match query time and source access while reporting accuracy, error, and abstention jointly.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [livebrowsecomp](livebrowsecomp.en.md) · [mtrag-un](mtrag-un.en.md)
