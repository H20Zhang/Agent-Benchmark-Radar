# ClaimProbe: read faithfulness gains with quality and writing cost

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-12` · [Original source](https://arxiv.org/abs/2608.28643)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](claimprobe.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/claimprobe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-12` |
| **Core Focus** | Audits deep-research reports at claim-source granularity to distinguish unsupported claims, citation misattribution, uncited support, and missing necessary facts while holding retrieved evidence fixed for writer-side comparisons. |
| **Evaluation Facets** | `Relevance and recall` · `Trajectory diagnosis` · `Documents and corpora` · `Web and live search` · `Code and research workspaces` · `Multimodal and GUI` · `Retrieval quality` · `Deterministic metric` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.28643) · [💻 Code](https://github.com/SalesforceAIResearch/claimwriter-deep-research) · [📊 Results JSON](../data/results/claimprobe.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/8e5a72a020b385eafdf54a2d5806f660d2a3862c) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [BrowseComp-Plus](browsecomp-plus.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/claimprobe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/claimprobe-light.svg" />
  <img alt="ClaimProbe primary-track score comparison chart (Hall (%, lower better))" src="../assets/charts/claimprobe-light.svg" width="100%" />
</picture>

<sub>Hall (%, lower better) ↓ · 7 recorded entries · Best recorded: 5.02% (ClaimWriter) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/claimprobe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated primary-paper version, method, setup, key results and limitations; no independent experiment reproduction.

v1 main Sections 1–8, limitations and Appendices A–F, including PDF judge/extractor prompts; no system rerun or line-by-line audit of the full released extractor.

[arXiv:2608.28643v1](https://arxiv.org/html/2608.28643v1)

The tables reorganize selected sourced facts. The title-level historical reference may use a different version, split or model; do not pool scores across those settings.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement, method and comparison

ClaimProbe holds retrieved evidence constant to isolate writer-side faithfulness, pairing bidirectional claim audits against holistic report scoring.

- **Measurement object & construction:** With retrieved sources fixed, writing is replaced by a query-first outline, extracted/deduplicated facts, topic assignment, and section drafting with source-tag resolution.
- **Bidirectional auditing:** Both report claims and highly relevant source facts are checked across top-20 retrieved candidates; default metrics accept partial support while strict variants require full support.
- **Compared to prior benchmarks:** Compared to holistic report scoring, local claim-level audits expose distinct hallucination and misattribution failures without automatically eliminating judge bias.

[Primary source](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and denominators

Within-host comparisons pin retrieved evidence across three deep-research hosts, while faithfulness metrics use distinct denominators and RACE task counts conflict.

- **Evaluation protocol & hosts:** Hosts are EDR (Enterprise Deep Research), AI-Q (NVIDIA AI-Q), and ODR (OpenDeepResearch), all writing with GPT-5.5 over fixed retrieved evidence per host. Main ClaimProbe auditing runs GPT-5.4-mini on 100 tasks with text-embedding-3-small and top-20 candidates per direction, micro-averaging pooled numerators and denominators.
- **Metric denominators & task-count conflict:** Hall divides unsupported report claims by all report claims; Mis divides misattributed cited claims (unsupported by the cited source yet supported by another retrieved source) by cited claims; Rec divides covered highly relevant source facts by all highly relevant source facts (default accepts partial support; strict requires full support). RACE uses GPT-5.5, but Table 1 lists n=100 while the methods text says 50 English tasks—an unresolved discrepancy.

[Setup source](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Claim-level gains with fixed evidence

EDR host, GPT-5.5 writing, GPT-5.4-mini judging, 100-task micro-average; default metrics accept partial support, with strict variants separate.

| Writer | Hall (%, lower better) | Mis (%, lower better) | Rec (%, higher better) | Strict Hall (%, lower better) | Strict Rec (%, higher better) |
|---|---|---|---|---|---|
| Default | 15.89 | 18.94 | 36.83 | 54.05 | 13.67 |
| ClaimWriter | 5.02 | 5.43 | 45.85 | 28.55 | 24.48 |

This supports writer-side faithfulness gains with fixed sources, not improved retrieval coverage or a deployment-wide hallucination rate.

Fact source: Table 2, Sections 4–5.2 · [Source](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Holistic scores decline slightly in all three hosts

RACE with GPT-5.5 judging; the source's 50/100 task-count conflict is unresolved. Each row compares the original writer and ClaimWriter within one host.

| Host | Original Overall (0–1) | ClaimWriter Overall (0–1) | Original Readability (0–1) | ClaimWriter Readability (0–1) |
|---|---|---|---|---|
| EDR | 0.544 | 0.536 | 0.510 | 0.470 |
| AI-Q | 0.553 | 0.535 | 0.528 | 0.473 |
| ODR | 0.540 | 0.530 | 0.523 | 0.485 |

The interpretation is higher faithfulness alongside slightly lower overall scores and readability, not improved RACE scores.

Fact source: Table 1, Section 5.1 · [Source](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Initial writing is not budget-matched

EDR with GPT-5.5, per-report writing-stage averages; excludes search, tools, query generation and planning.

| Writer | Input tokens / report | Output tokens / report |
|---|---|---|
| Default | 1019276 | 92252 |
| ClaimWriter | 9697825 | 700626 |

Fact structure may reduce later update cost, but first-run writing is substantially more expensive. The update experiment has only five tasks, so universal amortization is not established.

Fact source: Table 7, Appendix E · [Source](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations, remaining gaps and next experiment

Claim-level faithfulness gains come with steep first-run writing costs and slight holistic declines, while automatic auditing depends on extraction and top-20 shortlists.

- **Limitations & confounders:** Extraction quality, relevance labels, and top-20 candidate shortlists all shape scores; Hall κ=0.484 holds on unanimous human labels, dropping to 0.299 against majority votes.
- **Internal discrepancy:** The appendix claims all post-update metrics remain within ±1 percentage point, yet Table 6 shows strict Hall rising from 43.7 to 45.3.
- **Remaining gap & next control:** Match writing budgets, independently audit top-20 shortlist misses and human-label agreement, and expand update tasks beyond five items before claiming cost amortization.

[Primary evidence](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

Use the method, comparisons and limitations together to decide whether this benchmark fits a claim. These tables are not a cross-protocol leaderboard; structural checks do not certify factual correctness or reproduction.

Related measurements and controls: [DeepResearch Bench](deepresearch-bench.en.md) · [LiveDRBench](livedrbench.en.md) · [Mr.LHDR](mr-lhdr.en.md)

<!-- RESEARCH-DECISION:END -->
