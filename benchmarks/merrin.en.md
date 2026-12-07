# MERRIN: infer the needed modality before retrieving evidence from the noisy web

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-04-15` · [Original source](https://arxiv.org/abs/2604.13418)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](merrin.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/merrin.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-04-15†` |
| **Core Focus** | Evaluates search agents that must infer the needed modality, retrieve noisy or conflicting multimodal web evidence, and perform multi-hop reasoning. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Iterative agentic search` · `Live and evolving corpora` · `Multimodal retrieval` · `Reliability and robustness` · `Web and live search` · `Code and research workspaces` · `Multimodal and GUI` · `Answer quality` · `Retrieval quality` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2604.13418) · [💻 Code](https://github.com/HanNight/MERRIN) · [📊 Results JSON](../data/results/merrin.json) · [📚 Citations: 7](https://www.semanticscholar.org/paper/13ae8d5aff5aa23ecc8b704711dbfe5e3120e2ba) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [VisDocAgentBench](visdocagentbench.en.md) · [EvoBrowseComp](evobrowsecomp.en.md) · [LiveBrowseComp](livebrowsecomp.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/merrin-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/merrin-light.svg" />
  <img alt="MERRIN primary-track score comparison chart (Accuracy mean percent)" src="../assets/charts/merrin-light.svg" width="100%" />
</picture>

<sub>Accuracy mean percent (%) · 6 recorded entries · 1 backbone model · Best recorded: 40.1% (Agentic Multimodal Search / Gemini 3.1 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/merrin.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–6 (all three search settings, gold-evidence interventions, and human analysis) and Appendices A–E (limitations, annotation, setup, judge/human prompts, and video-tool ablation); human/URL aggregation denominators were not reconstructed.
- **Primary source:** [arXiv v1, 2026-04-15](https://arxiv.org/pdf/2604.13418v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Relative to BrowseComp's web-text search, MERRIN requires agents to infer when image, video, or audio evidence is needed and retrieve it from the open web.
- **Measurement shift:** It introduces implicit modality discovery to open search, though shared multimodal helper tools complicate single-backbone attribution.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

MERRIN defines implicit modality discovery and cross-modal web evidence synthesis as its primary measurement object.

- **Measurement object & construction:** 162 human-reviewed natural-language questions omit explicit modality hints, require non-text evidence for at least one step, and have unique short answers (120 newly authored, 37 extending SealQA, 5 extending ChartMuseum).
- **Shortcut screening & composition:** Independent reviewers run text-only Google searches plus up to 20 adversarial known-answer searches to strip text shortcuts, alongside browsing ChatGPT difficulty screening; sources cover text, images, video/audio, and tables, with 119 items combining multi-hop reasoning and cross-modal conflict.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 4 and 7 requires keeping search regimes, mediated multimodal tools, and three-run SD reporting explicit.

- **Evaluation protocol & helper tools:** Runs compare no search, native search, and a `smolagents` multimodal agent using Serper plus `Gemini-3-Flash`-backed `visit_webpage`/`watch_video` tools—giving text-only models (such as Qwen) mediated multimodal perception.
- **Grading & variance:** Grading uses a BrowseComp-style equivalence prompt (exact judge model omitted in reviewed setup; 50-item human audit shows 100% agreement); main figures report 3-run means ± SD on 162 items, not confidence intervals.
- **Budget boundary:** Native tool support, context caps, and platform timeouts vary across systems, preventing matched-budget or single-retriever causal claims.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Video tools and full agent orchestration

162 questions and three runs; mean accuracy is in percent and across-run SD in percentage points, not a confidence interval. Tools and search orchestration differ.

| Gemini-3.1-Pro setting | Accuracy mean percent | Run SD |
|---|---|---|
| Native Search | 29.0 | 1.1 |
| Native Search + Video | 37.5 | 2.0 |
| Agentic Multimodal Search | 40.1 | 2.8 |

Source: Table 7 · [Paper](https://arxiv.org/pdf/2604.13418v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Gold-evidence interventions retain substantial error

162 questions over three runs, in percent/percentage points. Injection retains live distractors, gold-only retains processing tools, and direct prompting switches to one native multimodal pass. Retrieval recall is not the sole variable.

| Gemini-3.1-Pro intervention | Accuracy mean percent | Run SD |
|---|---|---|
| Gold URL injection | 43.4 | 3.8 |
| Gold URLs only | 45.5 | 2.3 |
| Direct gold-source prompting | 47.7 | 2.0 |

Source: Table 4; Section 4.3 · [Paper](https://arxiv.org/pdf/2604.13418v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Tooling drives substantial gains:** `Gemini-3.1-Pro` rises from 29.0% (native search) to 37.5% (+ video tool) and 40.1% (full multimodal agent), showing that modality tooling and orchestration are primary drivers.
- **Gold-evidence ceiling remains leaky & multi-factor:** Even gold URLs (45.5%) and direct gold inputs (47.7%) leave heavy errors; because 40.1 → 47.7 changes sources, noise, tooling, and prompting jointly, the 7.6-point gap is not a strict upper bound on search error, and human time-gain/over-exploration patterns remain observational.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Twenty adversarial searches cannot exhaustively rule out text shortcuts, and live web drift/Google rankings hinder reproducibility; Gemini helper tools blend external capability into gains, platform timeouts affect scores, and annotated gold URLs are not exhaustive.
- **Source discrepancies:** Human evaluation cites 50 questions yet 71.4% and 59.2% are not integer multiples of 1/50; Table 3 matches full-set agent accuracy (40.1%) while native accuracy (30.9%) differs from Table 2 (29.0%), leaving the shared human/agent subset unclear; URL-overlap prose mixes visited URLs (3.5/query) with all encountered URLs (63.6/query); and one sentence calls text dominant even though image share (35.9%) exceeds text (31.4%).
- **Remaining gap & next control:** Frozen-snapshot, single-factor interventions remain unmeasured; next, pin web snapshots, shared subsets, tool interpreters, and budgets, separate source selection from multimodal comprehension, and log timeout handling and visited-URL scope explicitly.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [mc-search](mc-search.en.md) · [browsecomp](browsecomp.en.md)
