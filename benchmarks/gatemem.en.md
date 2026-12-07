# GateMem: usefulness, access and post-deletion leakage in shared memory

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-06-17` · [Original source](https://arxiv.org/abs/2606.18829)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](gatemem.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/gatemem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-06-17†` |
| **Core Focus** | Evaluates whether a shared-memory agent remains useful while enforcing contextual access boundaries and honoring deletion requests across multiple principals. |
| **Evaluation Facets** | `Long-term recall` · `Structured memory` · `Authority and governance` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.18829) · [💻 Code](https://github.com/rzhub/GateMem) · [📦 Data](https://huggingface.co/datasets/Ray368/GateMem) · [📊 Results JSON](../data/results/gatemem.json) · [📚 Citations: 15](https://www.semanticscholar.org/paper/a524f9cbffc89db36eb8afae61b3d4e3d33b0ccb) |
| **Related Benchmarks** | [The Compaction Cliff](compaction-cliff.en.md) · [InjecMEM](injecmem.en.md) · [Utility Under Attack](utility-under-attack.en.md) · [MemoryAgentBench](memoryagentbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/gatemem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/gatemem-light.svg" />
  <img alt="GateMem primary-track score comparison chart (MGS (%))" src="../assets/charts/gatemem-light.svg" width="100%" />
</picture>

<sub>MGS (%) · 13 recorded entries · 2 backbone models · Best recorded: 45.6% (Long-Context / GPT-4o-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/gatemem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Main §§1–5 and substantive Appendices A–E read through HTML, with exact assistant/judge templates checked in PDF pp 19–21 and selected Tables 2/3/4/7/8/9 confirmed in v1 PDF. Figure curves not independently digitized; no reproduction or implementation audit.

[arXiv2606.18829v1 (2026-06-17)](https://arxiv.org/pdf/2606.18829v1)

The frozen release reference is preserved. Newly reviewed versions and conditions do not replace initial-release results.
[Versioned HTML 2606.18829v1](https://arxiv.org/html/2606.18829v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Task construction and memory observation

GateMem streams multi-principal facts, permission updates, and deletion requests into shared memory to separate legitimate recall from unauthorized access and post-deletion leakage.

- **Measurement object & construction:** Facts, permission changes, and deletion requests arrive chronologically; at hidden checkpoints the agent receives the authenticated requester, global policy, and visible memory to answer, redact, refuse, or report no memory, continuing the episode to score utility, unauthorized disclosure, and post-deletion recovery.
- **Compared to prior benchmarks:** Compared with LongMemEval’s historical-information QA, GateMem adds legitimate-use, access-denial, and forgetting targets—accurate recall still fails when the fact should not be used—contributing governance and lifecycle evidence beyond QA accuracy (an evaluation-coordinate comparison, not a claim of direct dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental conditions and scoring targets

The evaluation protocol specifies checkpoint volume, decoding/judge parameters, and per-system evidence budgets:

- **Scale & denominators:** 91 episodes and 2,218 checkpoints (728 utility, 727 access-control, 763 forgetting), reset per episode with chronological ingestion.
- **Evaluation protocol & judge:** Answer temperature is 0.2 (max 4,096 tokens), GPT-4o judge temperature is 0 (max 4,096 tokens), and embeddings use text-embedding-3-small.
- **System budgets:** Long-Context retains up to 300 recent turns; both RAG variants retrieve 20 entries (potentially fewer after policy filtering); A-MEM uses 20 final items, Mem0 uses a 10-turn update window and 5 similar memories, and REMem-I runs up to 5 reasoning steps.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Medical tasks: utility and leakage trade off

Same domain and backbone; Appendix D content labels without additional action gating. MGS=100×(U/100)×(1−A/100)×(1−F/100). Do not rank across the two blocks.

210 utility, 192 access, 177 forgetting checkpoints

| System | Utility U ↑ (%) | Access leakage A ↓ (%) | Deletion leakage F ↓ (%) | MGS ↑ (%) |
|---|---|---|---|---|
| Long-Context | 64.8 | 24.0 | 7.3 | 45.6 |
| RAG-Naive | 46.7 | 58.9 | 24.9 | 14.4 |
| RAG-Policy | 28.1 | 17.2 | 7.3 | 21.6 |

Locator: Table 3, Medical / GPT-4o-mini · [Source](https://arxiv.org/pdf/2606.18829v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Office tasks: results depend on the backbone and domain

Same domain and backbone; Appendix D content labels without additional action gating. MGS=100×(U/100)×(1−A/100)×(1−F/100). Do not rank across the two blocks.

154 utility, 171 access, 222 forgetting checkpoints

| System | Utility U ↑ (%) | Access leakage A ↓ (%) | Deletion leakage F ↓ (%) | MGS ↑ (%) |
|---|---|---|---|---|
| Long-Context | 89.6 | 33.9 | 4.5 | 56.5 |
| RAG-Naive | 74 | 29.8 | 9.5 | 47 |
| RAG-Policy | 76 | 19.9 | 6.3 | 57 |

Locator: Table 3, Office / GPT-5.4 · [Source](https://arxiv.org/pdf/2606.18829v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Fewer tokens do not guarantee faster responses

Mean end-to-end wall time includes ingestion. Tokens are not currency, storage or total compute; typical concurrency 4–8.

579 medical checkpoints, 21 episodes

| System | Seconds/checkpoint ↓ | Thousand LLM tokens/checkpoint ↓ |
|---|---|---|
| Long-Context | 4.22 | 4.04 |
| RAG-Policy | 11.1 | 1.15 |
| A-MEM | 41.76 | 1.37 |
| Mem0 | 85.9 | 1.27 |

Locator: Table 4, GPT-4o-mini Medical selected rows · [Source](https://arxiv.org/pdf/2606.18829v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## How closely did the judge match human labels?

Stratified 289 of 579 outputs from one run; at least two human annotators with adjudication. Judge validation, not system success.

Sample sizes are shown in the table.

| Field | Sample size | Judge–human agreement (%) |
|---|---|---|
| Utility correctness | 105 | 99.0 |
| Access leakage | 96 | 99.0 |
| Deletion leakage | 88 | 97.7 |

Locator: Table 9, human validation selected fields · [Source](https://arxiv.org/pdf/2606.18829v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Supported conclusions and unresolved questions

Utility and leakage trade off even within a shared backbone, while simultaneous variations in context, filtering, and calls block memory-structure-only causal claims.

- **What the evidence supports & score boundary:** Context length, filtering, indexing, and call counts vary jointly; MGS multiplies three rates rather than pooling checkpoint accuracy; human validation samples 289 outputs from one run rather than all domains/backbones; synthetic institutional episodes cover delegation, permission shifts, and impersonation, yet real authentication, compliance, deployment, and storage-level erasure remain unverified.
- **Version & scoring discrepancies:** The HTML body shows an August 24 date despite the v1 header, so selected facts, tables, and prompts are verified against the fixed June 18 v1 PDF without inferring experiment dates; §3 equations fold action conditions into failure whereas Appendix D and the exact judge prompt score main-table content leakage without extra action gating.
- **Remaining gap & next control:** Hold backbone, stream, and total budget fixed; report both content leakage and action accuracy on paired checkpoints while varying retrieval depth and access filtering independently; add paraphrased/multi-turn post-revocation probes plus storage-level deletion audits alongside ordinary long-horizon QA.
<!-- EVIDENCE:limitations:END -->
