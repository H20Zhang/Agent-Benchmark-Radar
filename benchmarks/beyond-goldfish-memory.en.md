# Beyond Goldfish Memory: multisession training, summary memory and dialogue quality

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2022-05` · [Original source](https://aclanthology.org/2022.acl-long.356/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](beyond-goldfish-memory.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/beyond-goldfish-memory.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🧩 Precursor · `2022-05†` |
| **Core Focus** | Benchmarks long-term open-domain conversation across multiple human-human chat sessions where partners must remember and remain consistent with prior interactions. |
| **Evaluation Facets** | `Long-term recall` · `Memory-driven action` · `Conversation and long histories` · `Answer quality` · `Retrieval quality` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2022.acl-long.356/) · [📊 Results JSON](../data/results/beyond-goldfish-memory.json) · [📚 Citations: 433](https://www.semanticscholar.org/paper/88064de690af282dbdf222774f03ff070b9df22b) |
| **Related Benchmarks** | [LongMemEval](longmemeval.en.md) · [LoCoMo](locomo.en.md) · [AMA-Bench](ama-bench.en.md) · [WorldMemArena](worldmemarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/beyond-goldfish-memory-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/beyond-goldfish-memory-light.svg" />
  <img alt="Beyond Goldfish Memory primary-track score comparison chart (Session 2 perplexity)" src="../assets/charts/beyond-goldfish-memory-light.svg" width="100%" />
</picture>

<sub>Session 2 perplexity ↓ · 15 recorded entries · Best recorded: 8.7 (SumMem-MSC 2.7B (FiD-RAG)) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/beyond-goldfish-memory.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read the final 18-page ACL paper, Sections 1–7 and Appendices A–D, all fifteen tables, and rendered image-only summary/conversation/opening examples plus collection/evaluation interfaces on pages 14–18. No implementation audit or independent model training/evaluation.

[ACL 2022 final (2022-05)](https://aclanthology.org/2022.acl-long.356.pdf)

[Auxiliary material (checked 2026-09-30)](https://aclanthology.org/2022.acl-long.356/)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

Beyond Goldfish Memory introduces Multi-Session Chat (MSC) to measure whether open-domain dialogue models retain and reuse personal facts across simulated session breaks.

- **Measurement object & construction:** Two roles resume chatting after simulated hours or days while crowdworkers may change across sessions (so this is not months-long interaction among identical real users). Session one directly inherits PersonaChat, followed by new human dialogue and turn-level salient summaries, establishing explicit data genealogy.
- **Compared to prior benchmarks & methods:** Compared with static PersonaChat profiles, MSC expands personal knowledge dynamically and holds out session five beyond training length. SumMem trains a supervised summarizer (emitting new facts or no-summary) for retrieval-augmented generation, while RAG, FiD, and FiD-RAG separate retriever training from decoder fusion. It is an early foundation for long-dialogue memory without testing tool actions, authority revocation, or physical deletion.
- **Illustrative continuation:** After discussing a pet in an earlier session, a later opening naturally asks how the pet is doing; summary memory supports continuity, yet more old-topic references do not prove detail-level accuracy.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The evaluation protocol specifies dataset splits, fine-tuning controls, and automatic metrics:

- **Scale & splits:** Training has 4,000 three-session series and 1,001 four-session series; validation and test session five contain 500 and 501 episodes (summing per-session rows does not count independent personas). Sessions average 6–7 turns per speaker (~66 utterances and 1,614 BlenderBot BPE tokens across five test sessions), with 1,155 role profiles split cleanly between train and val/test.
- **Evaluation protocol & retrieval:** Models initialize from BlenderBot BST 2.7B and fine-tune on MSC with 128/512/1024 encoder truncation; DPR retrieves whole sessions or summary documents with `N` chosen from 3/5/6 on validation.
- **Training budget & metric bounds:** Training uses up to eight 32GB V100s for 4,000 updates (batch size 128; ~8h standard, ~16h retrieval). Automatic metrics follow ParlAI defaults: lower perplexity is better, while lexical F1 and BLEU do not measure factual accuracy.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 7, selected test perplexity comparisons

Test set; lower perplexity is better. BST-to-MSC changes training data as well. Differences from MSC-1024 better represent incremental memory architecture, although retrieval computation differs.

Test session 2: 501 episodes/5939 utterances; session 5: 501/5945. Perplexity aggregates token likelihood, not a count of correct episodes; opening rows use opening responses.

| Model | Session 2 perplexity | Session 5 perplexity | Session-opening perplexity |
|---|---|---|---|
| BST 2.7B | 9.98 | 10.5 | 12.92 |
| MSC 2.7B (truncate 1024) | 8.76 | 9.16 | 8.09 |
| MSC 2.7B (FiD-RAG) | 8.75 | 9.11 | 8.03 |
| SumMem-MSC 2.7B (FiD-RAG) | 8.7 | 9.07 | 7.87 |

Locator: Table 7, selected test perplexity comparisons · [Source](https://aclanthology.org/2022.acl-long.356.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 4, selected validation context controls

Same BST 2.7B-1024 initialization with MSC training. Human gold summaries are diagnostic context, not a deployable writer. Openings depend more on old information and show larger gaps than the full session.

Validation session 5: 500 episodes, 5964 utterances; opening perplexity uses only opening responses.

| Context | Session 5 perplexity | Session 5 opening perplexity |
|---|---|---|
| No session history | 9.3 | 10.46 |
| Dialogue history | 9.08 | 7.94 |
| Gold summary | 8.96 | 7.77 |
| Predicted summary | 9.0 | 7.81 |

Locator: Table 4, selected validation context controls · [Source](https://aclanthology.org/2022.acl-long.356.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Table 8, selected human conversation evaluations

Fifth-session conversations with validation personas; workers receive summaries of four prior sessions. Each new conversation has seven human and eight bot messages. Percentages use annotated replies, final ratings whole conversations; reply counts are not independent conversation counts. RAG and FiD-RAG lead different metrics.

Response counts shown per row. Exact independent conversation/worker counts are not printed. Reported t-tests compare with BST, not every pair among memory models.

| Model | Partner-topic reference % | Engaging responses % | Final rating / 5 | Annotated responses |
|---|---|---|---|---|
| BST 2.7B | 14.5 | 53.0 | 3.14 | 668 |
| MSC 2.7B (truncate 1024) | 22.5 | 54.2 | 3.47 | 653 |
| SumMem-MSC 2.7B (RAG) | 33.8 | 62.1 | 3.65 | 668 |
| SumMem-MSC 2.7B (FiD-RAG) | 26.4 | 59.3 | 3.68 | 649 |

Locator: Table 8, selected human conversation evaluations · [Source](https://aclanthology.org/2022.acl-long.356.pdf)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Appendix A Tables 13–14, selected test lexical metrics

Original reported scales; lexical overlap against reference replies. Open dialogue can have multiple good answers, so these are not task-success percentages.

Same test-session pool as Table 7; opening responses are a separate subset.

| Model | Session 5 F1 | Opening F1 | Session 5 BLEU-4 | Opening BLEU-4 |
|---|---|---|---|---|
| BST 2.7B | 19.4 | 13.7 | 0.57 | 0.107 |
| MSC 2.7B (truncate 1024) | 20.0 | 14.1 | 0.631 | 0.139 |
| SumMem-MSC 2.7B (FiD-RAG) | 20.2 | 14.5 | 0.678 | 0.222 |

Locator: Appendix A Tables 13–14, selected test lexical metrics · [Source](https://aclanthology.org/2022.acl-long.356.pdf)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

The clearest evidence is that multisession training and history access help, whereas automatic gains from summary retrieval over the stronger 1024-token baseline remain modest.

- **What the evidence supports & score boundary:** Improvement cannot be attributed solely to retrieval, and more topic references do not establish factual correctness; 3–5-session runs do not validate indefinite memory, and persistent storage cannot guarantee error-free retrieval or generation. Role-play and continuation prompts shape both data collection and human ratings without persona/conversation-clustered intervals, and privacy statements in ethics are not empirically tested.
- **Table & reporting conflicts:** Table 9 prints Unique counts larger than Total (inconsistent with near-100% uniqueness percentages), so those columns cannot certify deduplication; prose argues self-summaries matter slightly more while Table 4 shows lower perplexity for partner-only than self-only; Table 5’s sparsity caption defines summary-generation frequency while prose reads gold 42% as no-summary frequency, making it unsuitable as a memory-size result.
- **Remaining gap & next control:** Pair with LoCoMo to compare raw versus predicted-summary memory under identical backbone, training data, and matched retrieval tokens/candidates; evaluate factual correctness, contradictions, and engagement separately for openings versus mid-session, extend session length with profile updates, and report persona-series intervals beyond lexical overlap.
<!-- EVIDENCE:limitations:END -->
