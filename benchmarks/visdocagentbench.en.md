# VisDocAgentBench: evidence-directed retrieval across visual document pages

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-18` · [Original source](https://arxiv.org/abs/2608.17889)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](visdocagentbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/visdocagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-18` |
| **Core Focus** | Visual-document retrieval benchmark that compares static rankers and iterative visual/OCR agents under one ranked-page contract. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Multimodal retrieval` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Multimodal and GUI` · `Retrieval quality` · `Efficiency and cost` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.17889) · [💻 Code](https://github.com/hulx2002/VisDocAgentBench) · [📦 Data](https://huggingface.co/datasets/hulx2002/VisDocAgentBench) · [📊 Results JSON](../data/results/visdocagentbench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/c82c8f676c2bfd0e1c39bfb7cc167a3c317b4a94) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [MERRIN](merrin.en.md) · [Agent Retrieval Bench](agent-retrieval-bench.en.md) · [DocsQA](docsqa.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/visdocagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/visdocagentbench-light.svg" />
  <img alt="VisDocAgentBench primary-track score comparison chart (Overall R@1 (%))" src="../assets/charts/visdocagentbench-light.svg" width="100%" />
</picture>

<sub>Overall R@1 (%) · 5 recorded entries · 2 backbone models · Best recorded: 67.5% (Direct · Claude Opus 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/visdocagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

Read all thirty pages and Appendices A–H, including path construction, full-document review, tool/ranking protocols, resources, stratified results, complete success/failure traces and licensing; visually checked Tables 3 and 5 and Figure 3. No experiment rerun or independent audit of the hundred source papers.

[arXiv 2608.17889v1 · 2026-08-18](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

VisDocAgentBench builds latent cross-page evidence paths over visual documents so static rankers and iterative agents compete on a single ranked-page endpoint.

- **Measurement object & construction:** One hundred 2026 papers (10 per topic) render 2,375 pages (2,324 content pages). GPT-5.5 extracts query anchors, hidden semantic bridges, and visual-target descriptors, which embedding search plus VLM checks assemble into direct, one-bridge, and two-bridge paths; one author and a separate AI review 1,522 paths in full-document context (both ≥60/100) to yield 40 queries per level and 120 unique targets.
- **Latent bridges & disambiguation:** Queries keep relations while hiding bridge entities, titles, page numbers, and exact captions (e.g., mapping a failure to its taxonomy before locating a yellow-labeled page), so appearance-only search retrieves plausible wrong pages; full-document and top-10 hard-negative reviews reduce ambiguity without exhaustive corpus labeling.
- **Compared to prior benchmarks:** Compared to page retrieval in MMDocIR/IRPAPERS and final QA in ViDoRAG, this benchmark shares one ranked-page endpoint across static rankers and agents while separating discovery, examination, and ranking; with only 6 cross-document paths, however, it is not yet a mature large-scale cross-document test.

[Source](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

The protocol contrasts one-shot full-corpus ranking against 12-step tool use under shared top-10 page-ranking metrics.

- **Evaluation protocol & indices:** Static rankers order all pages once; agents get 12 one-action steps plus an optional ranking-only final call. Visual search uses Qwen3-VL-Embedding-8B while OCR search embeds PaddleOCR-VL-1.6 text with Qwen3-Embedding-8B; both routes inspect up to 10 pages per batch and crop images, while searches return opaque handles and scores without snippets or document IDs.
- **Metrics & planner settings:** Final submissions list up to 10 distinct discovered pages (exactly 10 when enough exist). R@1, R@10, and MRR@10 score exact rank-1, top-10 inclusion, and truncated reciprocal rank (invalid outputs score zero; rationales are ungraded). Supported planners run at medium effort, and open Qwen3.5-397B-A17B runs BF16 on 16 A100 GPUs with thinking toggled on/off.

[Source](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## From direct matching to two-bridge retrieval

Overall n=120; L1/L3 each n=40. Nemotron uses one-shot static MaxSim; the other rows are twelve-step agents over a shared visual index, not compute-matched systems. Higher rank-one accuracy does not imply higher top-ten coverage than every static ranker.

| Visual retrieval system | Overall R@1 (%) | L1 R@1 (%) | L3 R@1 (%) | Overall R@10 (%) |
| --- | --- | --- | --- | --- |
| Nemotron ColEmbed | 40.00 | 97.50 | 2.50 | 70.00 |
| GPT-5.6-sol | 61.67 | 85.00 | 40.00 | 68.33 |
| Claude Opus 5 | 67.50 | 92.50 | 47.50 | 75.00 |

Source location: Tables 3 and 12, PDF pp. 9,23 · [Source](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Support pages improve coverage while ranking losses remain

Same forty L3 queries, corpus and twelve-step tool budget; intervention prepends all gold support pages without role labels. R@10 rises 22.50 pp while R@1 rises 5.00 pp, separating coverage from final ranking rather than measuring answer accuracy.

| GPT-5.6-sol / visual L3 condition | R@1 (%) | R@10 (%) | MRR@10 (%) |
| --- | --- | --- | --- |
| Standard | 40.00 | 52.50 | 43.36 |
| Support provided | 45.00 | 75.00 | 55.19 |

Source location: Table 5, PDF p. 11 · [Source](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

Visual indexing and iterative search help on multi-bridge queries, yet differing index encoders, counterproductive tools, and conditional funnel stats narrow claims.

- **Limitations & confounders:** Visual search beats the OCR index within planners, but embedding models differ, agent gains carry extra inference/input costs, and removing crops raises visual R@1 from 61.67 to 64.17—refuting any blanket “every tool helps” claim. Prepending gold supports improves coverage without ensuring rank-1 accuracy; 120 English scientific queries, author-led curation, absent repeat intervals, 6 cross-document items, and source-redistribution limits constrain transfer.
- **Control & accounting clarifications:** “OCR-Text” refers only to corpus-wide search—both agent routes view page images and crops, so this is not a pure text-vs.-vision isolation. Figure 3 is a conditional funnel (its final OCR count of 42 differs from Table 3’s 44 rank-1 hits across all 120 queries); support initialization grants free gold pages so equal step caps do not match information or token budgets, and closed-model temperatures, output caps, and repeat intervals are incomplete.
- **Remaining gap & next control:** Match planner, actual token/image budget, and candidate exposure across visual, OCR, and hybrid indices; separate undiscovered, unexamined, and misranked errors, add equal-information non-gold controls for support initialization, and expand cross-document, form, and multilingual tests with repeated-seed paired intervals.

[Source](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:limitations:END -->
