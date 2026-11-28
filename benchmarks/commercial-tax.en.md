# The Commercial Tax: RAG / deployment validity

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-17` · [Original source](https://arxiv.org/abs/2608.16096)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](commercial-tax.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/commercial-tax.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-17` |
| **Core Focus** | Retrieval reproducibility audit that binds raw embedder scores to licensing, query formatting, index construction, and deployment cost. |
| **Evaluation Facets** | `Relevance and recall` · `Trajectory diagnosis` · `Documents and corpora` · `Retrieval quality` · `Efficiency and cost` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.16096) · [💻 Code](https://github.com/Toryx-AI/commercial-tax-multihop-retrieval) · [📦 Data](https://doi.org/10.5281/zenodo.21972866) · [📊 Results JSON](../data/results/commercial-tax.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/dbf7381f90bc0603aa5f16c8e6ebb3c30f5fc8be) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [ClaimProbe](claimprobe.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/commercial-tax-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/commercial-tax-light.svg" />
  <img alt="The Commercial Tax primary-track score comparison chart (Recall@5 percent)" src="../assets/charts/commercial-tax-light.svg" width="100%" />
</picture>

<sub>Recall@5 percent (%) · 10 recorded entries · 1 backbone model · Best recorded: 69.79% (Nemotron-3-Embed-8B · [-0.94, +1.43]) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/commercial-tax.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–7 including inference, licensing/disclosure audit, costs, limitations and competing interests; appendices inspected: A–E, complete panel, worked metric, corpus-size audit, remeasurement, all statistical tables and answering prompt. Not performed: No rerun, artifact audit or independent current license/pricing verification

[arXiv v1, 2026-08-17](https://arxiv.org/pdf/2608.16096v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** This audit retains the fixed MuSiQue/HippoRAG-2 retrieval protocol while adding licensing, formatting, and cost conditions rather than a new reasoning task; it grounds recall comparisons in deployment constraints without measuring full multi-step RAG utility.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

Rather than introducing a new QA dataset, this study audits retrieval, formatting, and disclosure under the fixed MuSiQue/HippoRAG-2 protocol.

- **Measurement object & construction:** One thousand released development queries search 11,656 uniform title-plus-body Wikipedia passages across 13 embedders using exhaustive exact cosine similarity, with query decomposition, rewriting, reranking, and graph augmentation disabled.
- **Inference & disclosure sample:** Recall@k averages per-query recovery of gold supporting passages (not full-chain success), paired bootstrapping uses 100,000 resamples, and panel inference applies Holm correction alongside simultaneous leader-referenced CIs. The disclosure audit is a purposive snowball sample (three NV-Embed-v2-dependent systems plus KET-RAG, adding GraphRAG for cost), so omission counts do not estimate field-wide prevalence.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Exact search, asymmetric tuning sweeps, and historical batch answering prices create important boundaries for reproduction.

- **Evaluation protocol & tuning:** NV-Embed-v2 takes the best of four query instructions and Qwen sweeps formats, whereas Nemotron-8B and APIs use single configurations—CIs omit this unequal tuning-selection variance. APIs run asymmetric query/document modes, BGE-M3 is dense-only, and exact search removes ANN loss without modeling production recall.
- **Cost & answering rules:** Answering costs fix gpt-4o-mini (temperature 0, 32-token cap, one completion per query) over 5 or 10 passages with forced guessing when evidence is absent; Table 5 lists 12 models because NV answering was not rerun after index correction. Rates reflect author prices on 2026-07-21, build/embedding scale by corpus size, answering scales by query volume, and query-time retrieval-LLM costs of audited systems are not fully measured.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Matched retrieval and paired uncertainty

One thousand queries, 11,656 passages, exact cosine. Recall is mean per-query gold-passage coverage×100. Differences are entrant minus NV in percentage points, with 100,000 paired bootstrap resamples. Nemotron p=0.69; the primary Gemini comparison is uncorrected p=0.001. Marginal interval overlap is not a paired test.

| Embedder | Recall@5 percent | Recall@10 percent | Recall@5 difference vs NV | Paired 95% CI |
|---|---|---|---|---|
| NV-Embed-v2 | 69.55 | 78.12 | 0 | reference |
| Nemotron-3-Embed-8B | 69.79 | 77.54 | 0.24 | [-0.94, +1.43] |
| Gemini embedding-001 | 67.24 | 76.35 | -2.31 | [-3.71, -0.91] |

Source: Table 1; Sections 4.2–4.3 · [Paper](https://arxiv.org/pdf/2608.16096v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Paired corpus-format effects

Same thousand questions and query configuration; recalls are percentages and format differences percentage points. These secondary analyses are reported uncorrected. Format gain differs from matched-format rerun drift, which is −0.54 points for the OpenAI row.

| Embedder | Title plus text Recall@5 | Body-only Recall@5 | Format gain points | Paired 95% CI |
|---|---|---|---|---|
| NV-Embed-v2 | 69.55 | 67.09 | 2.46 | [1.59, 3.35] |
| Nemotron-3-Embed-8B | 69.79 | 67.25 | 2.54 | [1.72, 3.38] |
| text-embedding-3-large | 59.48 | 58.69 | 0.79 | [-0.11, +1.71] |

Source: Appendix D Tables 9–10 · [Paper](https://arxiv.org/pdf/2608.16096v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Separate build scenarios and answering costs

The first rows extrapolate third-party $2.30/$24.94 measurements on 5.64 MB, with one TB=1,048,576 MB; they are not measured at scale. The final rows price measured token usage at historical batch rates and exclude retrieval infrastructure/model serving. These denominators do not support a universal cost ratio.

| Condition | Amount USD | Denominator and status |
|---|---|---|
| GraphRAG low-cost build | 428000 | one binary TB; linear scenario |
| GraphRAG high-performance build | 4637000 | one binary TB; linear scenario |
| Nemotron-8B retrieval, k=5 | 0.058 | 1000 gpt-4o-mini answers; batch rate |
| Nemotron-8B retrieval, k=10 | 0.112 | 1000 gpt-4o-mini answers; batch rate |

Source: Tables 3 and 5; Appendix E · [Paper](https://arxiv.org/pdf/2608.16096v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Paired tests do not establish equivalence or universal gaps, and modeled build costs must stay separate from measured serving bills.

- **Retrieval contrast:** Nemotron-8B minus NV is +0.24 Recall@5 points (95% CI [−0.94, +1.43], p=0.69), failing to separate them rather than proving equivalence or zero commercial penalty (minimum detectable effect ~1.7 points; ±0.5-point equivalence fails). In the 2Wiki pilot, Gemini minus NV is −0.12 points and nonsignificant, showing MuSiQue’s 2.31-point gap is not universal.
- **Cost interpretation:** Self-hosted $0/token means no vendor token toll—not zero compute, power, labor, or TCO—and million-dollar graph builds are linear scenarios from a 5.64 MB corpus rather than measured production bills.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Unequal tuning, single-corpus concentration, and internal contradictions limit ranking and cost generalization.

- **Limitations & confounders:** Asymmetric format sweeps, one main corpus, hosted drift, and selective vendor composition restrict ranking transfer (2Wiki is a 3-model pilot), and question-level bootstrapping omits domain and tuning-selection variance. License audits bind to inspected model cards (not universal legal rules), costs omit electricity, operations, labor, and query-time retrieval reasoning, 32-token answers do not represent research reports, and binary vs. decimal TB units must stay explicit.
- **Internal paper discrepancies:** Appendix D initially claims all entrants ran body-only, yet Table 9 and Section 6 omit three cached models (10 complete ablations). Internal dates (July 18/22) follow Nemotron’s July 16 release without external preregistration; the abstract/intro call the panel vendor-neutral while Section 3.2 notes 5 of 13 models are NVIDIA; Table 5 lists 12 rows (excluding NV), and forced guessing lets parametric knowledge contribute to answer F1.
- **Remaining gap & next control:** Use held-out tuning data, multiple real domains, pinned model versions, and measured ANN retrieval, jointly reporting evidence recall, answer quality, and full ownership costs.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [beir](beir.en.md) · [bright](bright.en.md)
