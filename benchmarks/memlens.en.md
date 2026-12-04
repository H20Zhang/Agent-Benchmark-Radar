# MEMLENS: visual-memory accuracy under controlled history length

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-05-14` · [Original source](https://arxiv.org/abs/2605.14906)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memlens.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memlens.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-05-14†` |
| **Core Focus** | Compares long-context vision-language models and memory-augmented agents on multimodal multi-session memory under controlled context lengths. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Multimodal memory` · `Memory-driven action` · `Conversation and long histories` · `Code and research workspaces` · `Multimodal and GUI` · `Answer quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.14906) · [💻 Code](https://github.com/xrenaf/MEMLENS) · [📦 Data](https://huggingface.co/datasets/xiyuRenBill/MEMLENS) · [📊 Results JSON](../data/results/memlens.json) · [📚 Citations: 12](https://www.semanticscholar.org/paper/c868704871d238746bbb3b6c3b5549979558d41b) |
| **Related Benchmarks** | [AstroMemBench](astromembench.en.md) · [WorldMemArena](worldmemarena.en.md) · [R²-MobileMemory](r2-mobilememory.en.md) · [RoboLiveMem](robolivemem.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memlens-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memlens-light.svg" />
  <img alt="MEMLENS primary-track score comparison chart (Reported overall accuracy (%), 32K)" src="../assets/charts/memlens-light.svg" width="100%" />
</picture>

<sub>Reported overall accuracy (%), 32K · 44 recorded entries · 17 backbone models · Best recorded: 58.68% (Direct · Qwen3.5-122B-A10B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memlens.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 63 pages, main §§1–5 and Appendices A–I, including every published prompt, visual example, adapter description, judge audit, matched-subset result, error taxonomy and limitation. Checked the blank page 32 and visually inspected Tables 16/21. Omitted helper prompts and unreproduced code are not claimed as audited.

[arXiv v1 / 2026-05-14](https://arxiv.org/pdf/2605.14906v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

MEMLENS embeds fixed visual questions and evidence sessions inside progressively longer timestamped histories to test visual-memory decay under controlled context lengths.

- **Measurement object & construction:** Images are selected before dialogue generation and entity names are abstracted so text rarely identifies the visual referent alone; QA covers extraction, cross-session aggregation, temporal reasoning, four-step updates, and abstention (§3). This is offline QA over frozen histories, not an online write/delete test.
- **Illustrative item:** In the hat-preference case, successive images anchor changing preferences so only the final hat image determines the active answer (Figure 14).

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with LongMemEval’s five-ability conversational template, MMLongBench’s multimodal length accounting, and multi-session precedents (LoCoMo, Mem-Gallery), MEMLENS adds evidence-image removal controls and shared length tiers.
- **Comparison scope:** Comparisons evaluate end-to-end deployed pipelines rather than architecture-only isolations.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies split denominators, system input interfaces, and judging rules:

- **Scale & shared subset:** The full benchmark has 789 questions; direct LVLMs run at 32K / 64K / 128K, while seven memory agents run on a fixed seed-42 stratified 195-question subset up to 256K (Table 16 rescores direct models on those same IDs).
- **Input interfaces:** Text-only agents receive BLIP-2 captions, M3-Agent receives session composites, and M2A / M3C retain embeddings; native image-token accounting, decoding temperatures, and agent retrieval budgets are not fully enumerated.
- **Evaluation protocol & judge:** Qwen3-VL-235B-A22B-Instruct judges binary correctness (with independent and human audits); outputs exceeding 500 parsed words are auto-zeroed, with generation caps of 2,048 (direct) / 16,384 (thinking) tokens.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected values retain the paper’s reported scale. Do not rank a 789-question row against a 195-question row as if denominators matched. Image ablation and deterministic rescoring are diagnostic controls, not additional leaderboard cells.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Qwen3.5-122B-A10B / direct | Full MEMLENS; 789 questions | Reported overall accuracy (%), 32K / 128K | 58.68 / 45.50 | Raw interleaved images/text; Qwen3-VL-235B judge | Table 13, p.49 |
| Qwen3-VL-8B (I) / direct | Canonical shared subset; 195 questions | Reported overall accuracy (%), 32K / 128K | 50.77 / 34.36 | Raw images; same subset/judge, different interface from agents | Table 16, p.50 |
| Mem0 / Qwen3-8B | Canonical shared subset; 195 questions | Reported overall accuracy (%), 32K / 128K | 31.79 / 30.26 | BLIP-2 captions; FAISS; no original pixels at answer time | Table 14, p.49 |
| GPT-5.4 / evidence-image ablation | 634 image-essential/supportive questions | Reported accuracy (%), images present / removed | 93.13 / 1.74 | Gold evidence facts; no haystack; not long-context accuracy | Table 3, p.6 |
| All evaluated rosters / closed-form audit | 12,234 model–item pairs at 32K | Accuracy (%), LLM judge / deterministic rule | 42.3 / 37.8 | Mixed full/subset rosters; only deterministically scorable answers | Table 12, p.39 |

Source: [Table 13, p.49; Table 16, p.50; Table 14, p.49; Table 3, p.6; Table 12, p.39](https://arxiv.org/pdf/2605.14906v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Partial ablation scope, bundled pipeline factors, and table-total discrepancies bound architectural attribution and rank-stability claims.

- **Ablation & attribution limits:** Evidence-image ablation tests 634 items (not all 789) on isolated gold facts rather than full histories; adapter loss, retrieval, backbone, and post-training vary jointly so neither gaps nor error tags isolate a single cause, and M3-Agent can reread composites—contradicting the blanket claim that all agents lose pixel access.
- **Aggregation & judge caveats:** Table 21 and §G.6 use noncanonical scores and some Table 14/16 category totals fail to reconstruct stated overall figures; LLM judging alters closed-form rankings and over-credits answers (making “no leaderboard reordering” too strong), and four length points do not establish continuous memory safety.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & reconciliation:** Reconcile per-item outputs, denominators, and derived totals first; on the shared 195 IDs, hold checkpoint and answer budget fixed while varying only native pixels, fixed captions, and retrievable raw-image pointers.
- **Retrieval & cost audit:** Audit retrieval against all required sessions rather than a 0.5-recall cutoff, reporting exact-match, judge/human disagreement, ingestion cost, and retained bytes.
<!-- EVIDENCE:next:END -->
