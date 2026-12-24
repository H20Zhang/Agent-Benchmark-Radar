# KBGym / Training a Knowledge Base

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-22` · [Original source](https://arxiv.org/abs/2608.21829)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](kbgym.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/kbgym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-22` |
| **Core Focus** | Evaluates a supervised curator that edits a persistent document store before a frozen reader is tested on coverage-stratified questions. |
| **Evaluation Facets** | `Corpus state and feedback` · `Documents and corpora` · `Answer quality` · `Efficiency and cost` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.21829) · [📊 Results JSON](../data/results/kbgym.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/bdbd0b93dfc71b7bee33381d78350cc841877643) |
| **Related Benchmarks** | [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [RAG Collapse](rag-collapse.en.md) · [AgenticRAGTracer](agenticragtracer.en.md) · [SearchAuditBench](searchauditbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/kbgym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/kbgym-light.svg" />
  <img alt="KBGym / Training a Knowledge Base primary-track score comparison chart (Overall F1)" src="../assets/charts/kbgym-light.svg" width="100%" />
</picture>

<sub>Overall F1 · 14 recorded entries · 1 backbone model · Best recorded: 0.908 F1 (HippoRAG2-style B3 / GPT-5-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/kbgym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Complete Sections I–VIII, Figures 1–4, Tables I–V, implementation and limitations; appendices inspected: No separate appendices in the reviewed PDF. Not performed: No code/data rerun, causal edge ablation or cross-model reader test

[arXiv v1, 2026-08-22](https://arxiv.org/pdf/2608.21829v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to frozen-store RAG and offline graph indexing, KBGym lets supervised questions update store structure before frozen-reader exams, separating transferable structural quality from repeated-instance gains rather than equating training efficiency with persistent general memory.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

KBGym treats the knowledge base itself as the trainable artifact, separating forward exams from offline structural consolidation.

- **Measurement object & construction:** A fixed reader searches, reads, and submits one answer before gold answers and F1 are revealed; a separate consolidation phase adds, deletes, edits, and links documents, whereas exams freeze the store and hide gold labels and write tools.
- **Synthetic world & one-hop reads:** KBGym generates a fictional 500-person relational world (5,864 initially unlinked atomic sentences, 10 question classes, 26 templates) with official PhantomWiki as an external-generator check. Index documents name a key and link members so one read expands all one-hop target texts; evaluation tracks answer F1, action cost, and provenance-based structural coverage/link quality.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Trainer and reader share one model backbone under specific action pricing and a four-tier generalization probe.

- **Evaluation protocol & tool pricing:** Despite a nominal 330-question split (150 train / 100 unseen / 50 held-out templates / 30 eval), the main run repeats 100 training questions for two epochs. Trainer and reader both use gpt-5-mini-2025-08-07 (temperature 0.3, low effort, 12,000 completion tokens/turn), with 15 forward/exam actions, 30 consolidation actions, and 30-pair FIFO memory; Chroma ONNX MiniLM returns 5 docs per page (1 action) and linking up to 40 edges also costs 1 action.
- **Probes & baseline caveats:** The main gradient builds four 30-query groups from six two-slot templates (trained, both keys seen, one key seen, neither seen) scored by SQuAD-normalized token F1 (no answer LLM judge; writes have an LLM deduplication guard). B2/B3 adapt GraphRAG/HippoRAG-style structures (no PageRank in B3) rather than full original reproductions.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Separate accuracy and action transfer

Thirty tasks per group, same reader and fifteen-action cap. F1 is zero-to-one; action ratio is trained/flat, lower better. Trained-instance 95% bootstrap interval is [0.52,0.84]; both-key/one-key intervals include one. Neither-key 0.904 is significant on KBGym but does not replicate on PhantomWiki.

| Probe group | Flat F1 | Trained F1 | Trained action ratio |
|---|---|---|---|
| Trained question | 0.7 | 0.8 | 0.686 |
| Both keys seen | 0.6 | 0.767 | 0.935 |
| One key seen | 0.767 | 0.867 | 1.032 |
| Neither key seen | 0.833 | 0.833 | 0.904 |

Source: Table IV; Section VII-B · [Paper](https://arxiv.org/pdf/2608.21829v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Absolute performance and structural coverage

All 120 gradient probes, zero-to-one F1 and mean actions per question. Coverage is the fraction of 5,864 source sentences directly linked from at least one authored index. B3 is a lexical entity-hub adaptation, not the complete original HippoRAG-2 algorithm.

| Store | Corpus coverage percent | Actions per query | F1 |
|---|---|---|---|
| Flat store | 0 | 9.8 | 0.725 |
| HippoRAG2-style B3 | 100 | 7.3 | 0.908 |
| Supervised store | 27.6 | 8.7 | 0.817 |

Source: Table III; Section VII-B · [Paper](https://arxiv.org/pdf/2608.21829v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Supervised consolidation improves accuracy and cuts actions on trained items, yet efficiency transfer and absolute performance remain bounded.

- **Split transfer:** Trained questions reach a 0.686 action ratio with F1 rising from 0.700 to 0.800; unseen accuracy tracks key coverage, but both-key/one-key action ratios of 0.935/1.032 do not establish general efficiency transfer.
- **Absolute vs. coverage-normalized gains:** Across all 120 probes, B3 leads absolutely (F1 0.908, 7.3 actions vs. trained store’s 0.817, 8.7); claimed 1.6×/1.8× gains normalize by corpus coverage and flip to 0.6× for actions once trained questions are excluded. Break-even at ~3,400 queries assumes repeated trained traffic, and full coverage in 400 new questions extrapolates early slope.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Single-seed runs, synthetic text, action-cost decoupling, and internal count mismatches bound conclusions.

- **Limitations & confounders:** Single seed, same-family trainer/reader, 30 queries per group, and synthetic atomic sentences restrict transfer (PhantomWiki also lacks offline baselines and support diagnostics). One read can unpack large text volumes so action savings need not scale linearly to tokens, latency, or dollars; normalizing 27.6% coverage ignores topic difficulty and edge cost, and online deployment, concurrency, and factual updates remain untested.
- **Internal paper discrepancies:** Nominal 150 train items differ from the 100-item × 2-epoch run; Figure 2 cites trained-group starting F1 0.633 vs. Table IV’s 0.700. Prose classifies 287 authored docs while Figures 3–4 label 284 surviving authored docs as indexes (including stubs, unlike 242 genuine indexes); Table V totals 220 scored indexes while its five rows sum to 217; KBGym’s neither-key ratio (0.904) is also significant, qualifying blanket claims of zero unseen savings.
- **Remaining gap & next control:** Pin visible-token and latency budgets across multiple seeds and cross-model readers, run edge-deletion interventions, and train additional unseen keys to verify coverage extrapolation directly.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [structmemeval](structmemeval.en.md) · [snapshot-compatibility-audit](snapshot-compatibility-audit.en.md)
