# Mem-Gallery: organization and updating of multi-session visual-text memory

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-01-07` · [Original source](https://aclanthology.org/2026.acl-long.1892/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mem-gallery.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mem-gallery.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-01-07` |
| **Core Focus** | Evaluates multimodal long-term conversational memory across extraction and test-time adaptation, reasoning, and memory knowledge management. |
| **Evaluation Facets** | `Structured memory` · `Multimodal memory` · `Memory-driven action` · `Conversation and long histories` · `Multimodal and GUI` · `Answer quality` · `Efficiency and cost` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.acl-long.1892/) · [💻 Code](https://github.com/YuanchenBei/Mem-Gallery) · [📊 Results JSON](../data/results/mem-gallery.json) · [📚 Citations: 68](https://www.semanticscholar.org/paper/c69c7ab705735b24903511d62fad8110699f708a) |
| **Related Benchmarks** | [WorldMemArena](worldmemarena.en.md) · [MemEye](memeye.en.md) · [MEMLENS](memlens.en.md) · [AstroMemBench](astromembench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mem-gallery-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mem-gallery-light.svg" />
  <img alt="Mem-Gallery primary-track score comparison chart (Mean answer F1 (0–1))" src="../assets/charts/mem-gallery-light.svg" width="100%" />
</picture>

<sub>Mean answer F1 (0–1) · 23 recorded entries · 5 backbone models · Best recorded: 0.7202 F1 (MemGPT / Gemini 2.5 Flash-Lite) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mem-gallery.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 35 proceedings pages, pp.40750–40784: §§1–5, limitations and Appendix A.1–A.10, including full task definitions, baseline implementations, metrics, all retrieval/backbone tables and all three illustrated case studies. Visually checked Tables 4/12 and the visual-reasoning case.

[ACL 2026 / 2026-07 / 2026.acl-long.1892](https://aclanthology.org/2026.acl-long.1892.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

Mem-Gallery accumulates long image–text dialogues round by round to evaluate visual retrieval, test-time exemplar learning, and knowledge updates.

- **Measurement object & construction:** Human-designed stories and reorganized MMRC sessions form multi-session image–text conversations with annotated supporting rounds; memory accumulates across rounds before answering nine task types covering extraction/adaptation, reasoning, and knowledge management, where test-time learning uses new exemplars without parameter updates (§3; Appendix A.3).
- **Illustrative item:** When comparing a new dog photo against a friend’s earlier pet, UniversalRAG retrieves the Cairn Terrier clue yet contradicts it in the final comparison, showing retrieval success does not imply visual reasoning success (Figure 17).

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with multi-session text dialogue in LoCoMo and localized multimodal dialogue in MMDU/MMRC (which also supplies construction material), Mem-Gallery joins cross-session persistence with visual search, exemplars, and corrections.
- **Remaining gap:** Separating perceptual loss, memory loss, and post-retrieval reasoning under a matched evidence budget remains unmeasured.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies corpus volume, retrieval settings, and scoring methods (Appendices A.2, A.5):

- **Scale & denominators:** 20 conversation scenarios span 240 sessions, 3,962 rounds, 1,003 history images, and 1,711 QA pairs, with GPT-5.1 captions supplied to text-only methods.
- **Evaluation protocol & retrieval:** MemEngine uses a fixed seed, temperature 0, GME-Qwen2-VL-2B-Instruct embeddings, and default top-10 retrieval; open backbones run on A100s with vLLM, while other methods retain original settings and exact caps/repeat counts are unspecified.
- **Scoring:** Answer F1 averages normalized token overlap across questions; a separate Qwen-2.5-72B-Instruct judge assigns five grades from 0 to 1.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected factual cells. Answer F1 is averaged across 1,711 QA pairs. Retrieval recall averages the recovered-clue fraction over 1,527 supported questions, excluding 184 refusal questions; that denominator is calculated from Table 8 and the Table 16 exclusion rule. No LLM judge is used for these selected F1/recall values.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| A-Mem / Qwen-2.5-VL-7B | Mem-Gallery; 1,711 QA pairs | Mean answer F1 (0–1) | 0.6228 | Top-10 where applicable; GPT-5.1 captions | Table 4, p.40756 (PDF p.7) |
| MuRAG / Qwen-2.5-VL-7B / K=10 | Mem-Gallery; 1,711 QA pairs | Mean answer F1 (0–1) | 0.6966 | Top-10 multimodal memory; same embedder | Table 4, p.40756 (PDF p.7) |
| MemGPT / Gemini-2.5-Flash-Lite | Mem-Gallery; 1,711 QA pairs | Mean answer F1 (0–1) | 0.7202 | Text memory with GPT-5.1 captions; native memory control | Table 12, p.40776 (PDF p.27) |
| MuRAG / Gemini-2.5-Flash-Lite | Mem-Gallery; 1,711 QA pairs | Mean answer F1 (0–1) | 0.7155 | Top-10 multimodal memory | Table 12, p.40776 (PDF p.27) |
| MuRAG / Qwen-2.5-VL-7B / K=20 | Mem-Gallery; 1,711 QA pairs | Mean answer F1 (0–1) | 0.6884 | Top-20; same corpus and answerer | Table 15, p.40780 (PDF p.31) |
| MuRAG / clue recall / K=10 | Mem-Gallery; 1,527 supported questions (derived) | Mean Recall@10 (0–1) | 0.8601 | Annotated clue entries; no refusal questions | Table 16, p.40781 (PDF p.32) |
| MuRAG / clue recall / K=20 | Mem-Gallery; 1,527 supported questions (derived) | Mean Recall@20 (0–1) | 0.9228 | Same clue protocol; expanded retrieval | Table 16, p.40781 (PDF p.32) |

Source: [Table 4, p.40756 (PDF p.7); Table 12, p.40776 (PDF p.27); Table 15, p.40780 (PDF p.31); Table 16, p.40781 (PDF p.32)](https://aclanthology.org/2026.acl-long.1892.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Backbone-specific reversals and unmatched image-token budgets prevent universal claims about caption versus visual memory or architecture-only gains.

- **Reversal & budget boundary:** MemGPT edges out MuRAG under Gemini-2.5-Flash-Lite, refuting universal inferiority of caption memory; equal retrieved-entry counts do not match image-token or compute budgets, full-memory baselines truncate, and higher recall at larger `K` need not lift answer F1.
- **Judge & external-validity limits:** The judge explicitly rewards confidence and penalizes some hedging or filler without an independent human calibration study; synthetic dialogue results do not provide deployment or action-safety evidence.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & perceptual control:** Supply gold clue images alongside matched caption token budgets to isolate perception from retrieval.
- **Crossed controls & reporting:** Cross those conditions with fixed backbones and memory updates, reporting answer F1, clue recall, and correction success with per-conversation uncertainty plus complete image and ingestion costs.
<!-- EVIDENCE:next:END -->
