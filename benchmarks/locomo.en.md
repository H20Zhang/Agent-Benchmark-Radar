# LoCoMo: dialogue QA, event summaries and memory representation

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2024-02-27 · paper v1` · [Original source](https://arxiv.org/html/2402.17753v1)<br>
> **GPT-3.5-turbo-16K + observation RAG (top-5) — QA overall F1: 41.4**; **GPT-3.5-turbo — Event-summary FactScore F1: 45.9**<br>
> <sub>Best automated QA overall F1 in Tables 2–3 and event-summary F1 in Table 4, respectively; human controls excluded. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](locomo.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/locomo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🏛️ Foundation · `2024-02-27` |
| **Core Focus** | Long-horizon conversational-memory benchmark spanning QA, event summarization, and multimodal dialogue generation over very long multi-session conversations. |
| **Evaluation Facets** | `Long-term recall` · `Multimodal memory` · `Conversation and long histories` · `Multimodal and GUI` · `Answer quality` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2024.acl-long.747/) · [💻 Code](https://github.com/snap-research/locomo) · [📊 Results JSON](../data/results/locomo.json) · [📚 Citations: 1,250](https://www.semanticscholar.org/paper/0bf3a1867f7245b8a702093901c66b08b518eafc) |
| **Related Benchmarks** | [LongMemEval](longmemeval.en.md) · [Beyond Goldfish Memory](beyond-goldfish-memory.en.md) · [WorldMemArena](worldmemarena.en.md) · [LongMemEval-V2](longmemeval-v2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/locomo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/locomo-light.svg" />
  <img alt="LoCoMo primary-track score comparison chart (Overall accuracy)" src="../assets/charts/locomo-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 45 recorded entries · 11 backbone models · Best recorded: 90% (Backboard / Gemini 2.5 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/locomo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Substantive sections 1–9 and Appendices A–D read in PDF text: generation, three tasks, setup, main results, limitations/impacts, prompts/examples, dataset and implementation, additional results. Table 2/3/4/5/7 values read from PDF extraction. Figure-only plot coordinates not digitized. February v1 result tables additionally checked for historical-reference reconciliation.

[ACL 2024 final proceedings](https://aclanthology.org/2024.acl-long.747.pdf)

[Supplementary source 2402.17753v1, inspected 2026-09-30](https://arxiv.org/html/2402.17753v1)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

LoCoMo uses long multi-session dialogues grounded in dated causal event graphs to test historical recall, event summarization, and multimodal continuation side by side.

- **Measurement object & construction:** Two persona-conditioned agents converse along dated causal event graphs, with humans repairing inconsistent dialogue, images, and event grounding; the suite evaluates historical QA, event-summary factual coverage, and multimodal continuation separately.
- **Memory representation (observations):** Utterances are converted into speaker-linked factual statements with source turn IDs, allowing comparisons across raw turns, observations, and summaries.
- **Compared to prior benchmarks:** Relative to shorter multi-session dialogue evaluations, LoCoMo extends persistent personas into longer conversations with image sharing across three differently scored tasks; later work reusing only QA does not cover the full original suite (an evaluation-coordinate comparison, not a claim of direct dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The evaluation protocol and denominators bound what can be compared across systems:

- **Scale & denominators:** Ten English test conversations average 588.2 turns, 27.2 sessions, and 16,618.1 tokens, with 1,986 QA items (841 single-hop, 282 multi-hop, 321 temporal, 96 open-domain, and 446 adversarial).
- **Modality & retrieval protocol:** Images are converted into BLIP-2 captions for QA and summarization; DRAGON retrieves dialogues, observations, or summaries where `k` counts retrieved units rather than matched tokens.
- **Inference controls:** Evaluation uses temperature 0, top-p 1, and a single inference run per model.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Larger context can improve recall while weakening abstention

Normalized answer partial-match F1,0–100. Older dialogue truncated for constrained windows; human and model access conditions are not equivalent compute budgets.

1,986 QA items; temporal 321/adversarial 446. These are F1 scores, not counts of correct answers. Overall aggregation is reproduced as reported, not reconstructed from category means.

| System | Context | Overall F1 | Temporal F1 | Adversarial F1 |
|---|---|---|---|---|
| gpt-3.5-turbo / 4K | 4K | 23.9 | 15.6 | 34.8 |
| gpt-3.5-turbo / 16K | 16K | 35.9 | 24.3 | 14.8 |
| gpt-4-turbo / 128K | 128K | 51.6 | 51.4 | 15.7 |
| Human | — | 87.9 | 92.6 | 89.4 |

Locator: ACL final Table 2 · [Source](https://aclanthology.org/2024.acl-long.747.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Evidence representation changes retrieval and answer quality

Answer F1 / annotated-evidence recall, 0–100. DRAGON retriever and common reader; representation and context length differ.

Same QA benchmark; summary recall counts relevant sessions, not necessarily preservation of their answer facts.

| System | k | Overall F1 | Overall R@k |
|---|---|---|---|
| gpt-3.5-turbo + Dialog RAG / k=5 | 5 | 38.8 | 56.7 |
| gpt-3.5-turbo + Observation RAG / k=5 | 5 | 43.3 | 56.2 |
| gpt-3.5-turbo + Observation RAG / k=25 | 25 | 42.1 | 67.5 |
| gpt-3.5-turbo + Summary RAG / k=5 | 5 | 30.9 | 72.1 |

Locator: ACL final Table 3 · [Source](https://aclanthology.org/2024.acl-long.747.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Event summaries use a different metric

Adapted atomic-fact summary scores, 0–100. Incremental event summarization; no RAG condition; model and window both differ.

Ten conversations, 35.8 ground-truth events/conversation on average; summary metric differs from QA F1.

| System | Context | FactScore precision | FactScore recall | FactScore F1 |
|---|---|---|---|---|
| Llama-3-70B-Instruct | 4K | 40.3 | 35.6 | 37.8 |
| gpt-4-turbo | 128K | 51.9 | 46.5 | 48.9 |

Locator: ACL final Table 4 · [Source](https://aclanthology.org/2024.acl-long.747.pdf)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

The evidence shows that memory representation changes retrieval and answer quality, but small sample size, single runs, and lexical scoring prevent architecture-only or deployment-gain claims.

- **What the evidence supports & score boundary:** Observations improve F1 despite similar top-5 evidence recall, and higher recall does not necessarily improve answers; however, ten synthetic human-edited dialogues, single runs, lexical scoring, and caption substitution limit external validity.
- **Version & split caveats:** February v1 and ACL final contain different models and results (historical 41.4 / 45.9 confirmed in v1 Tables 3–4), and the ACL final RAG reader is labeled `gpt-3.5-turbo` rather than the original 16K label; QA and summaries use 10 human-edited dialogues, whereas MiniGPT-5 continuation training uses 50 additional unfiltered dialogues.
- **Metric & table ambiguities:** Do not read normalized lexical F1 as binary accuracy or equate it with event-summary FactScore. ACL Table 3 extraction contains an ambiguous `k=5` observation row after `k=25` (omitted here), and prose Gemini naming differs from Table 2 (use printed Table 2 labels).
- **Remaining gap & next control:** Retain original QA F1 alongside any later judge; fix reader, test items, and token budget to compare raw turns, observations, full history, and supplied evidence; pair with LongMemEval for temporal updates and MemoryArena for whether recovered history improves action success.
<!-- EVIDENCE:limitations:END -->
