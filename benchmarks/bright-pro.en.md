# Bright-Pro: retrieval should cover complementary reasoning aspects, not just relevant passages

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Historical paper reference (initial version unverified)** · `2026-05-05 · historical paper snapshot` · [Original source](https://arxiv.org/abs/2605.04018)<br>
> **BGE-Reasoner-8B — α-nDCG@25: 68%** (Static retrieval · Overall α-nDCG@25)<br>
> <sub>Selected original-track results; metrics, subsets, and systems are not pooled into one winner. <em>From a previously curated original-paper record, for historical reference; not rerun in this update and not current SOTA.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](bright-pro.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/bright-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-04-30†` |
| **Core Focus** | Evaluates reasoning-intensive retrievers with expert-annotated reasoning aspects and evidence portfolios under both static ranking and retriever-in-the-loop agentic search. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Iterative agentic search` · `Documents and corpora` · `Code and research workspaces` · `Retrieval quality` · `Deterministic metric` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.acl-long.1705/) · [💻 Code](https://github.com/yale-nlp/Bright-Pro) · [📦 Data](https://huggingface.co/datasets/yale-nlp/Bright-Pro) · [📊 Results JSON](../data/results/bright-pro.json) · [📚 Citations: 13](https://www.semanticscholar.org/paper/7da6291b9b411f15ea5a37ffea1dd21a7a44c08b) |
| **Related Benchmarks** | [BRIGHT](bright.en.md) · [MC-Search](mc-search.en.md) · [BEIR](beir.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bright-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bright-pro-light.svg" />
  <img alt="Bright-Pro primary-track score comparison chart (α-nDCG@25)" src="../assets/charts/bright-pro-light.svg" width="100%" />
</picture>

<sub>α-nDCG@25 (%) · 43 recorded entries · 2 backbone models · Best recorded: 68% (BGE-Reasoner-8B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/bright-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–7, limitations, and Appendices A–H (metric formulas, reference validation, prompts, decoding, seven dataset examples, full tables, and five trace cases); Tables 3–4 visually checked on rendered PDF page 8.
- **Primary source:** [ACL 2026 — ACL 2026 proceedings, pp. 36776–36806; no claim of arXiv v1 equivalence](https://aclanthology.org/2026.acl-long.1705.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Bright-Pro extends BRIGHT's reasoning relevance by decomposing queries into weighted complementary aspects and jointly evaluating coverage and generated answer quality.
- **Measurement shift:** The target shifts from finding single relevant passages to assembling multi-aspect evidence sets, allowing static rankings and agent answer quality to diverge.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

Bright-Pro defines multi-aspect reasoning coverage and downstream agent answer quality as its joint measurement object.

- **Measurement object & construction:** Experts re-audit seven BRIGHT StackExchange domains, decompose each query into weighted complementary aspects (normalized 1–5 importance), prune weak items, merge same-source duplicates, add evidence, and review via a second domain annotator.
- **Static & agentic protocols:** Static retrieval (739 queries) uses α-nDCG (`α = 0.5`) to discount redundant aspect hits plus weighted aspect recall; agentic evaluation fixes 175 queries with five hits per round under fixed 1–3 rounds or adaptive stopping.
- **Synthetic training set:** `RTriever-Synth` builds 140,000 query bundles pairing complementary positives with aspect-missing near-topic negatives, though each training step still samples one positive and one negative to LoRA-tune `Qwen3-Embedding-4B`.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 2–4 requires separating the 739-query static pool from the 175-query agent subset and noting backend output-limit differences.

- **Evaluation protocol & truncation:** Static covers 739 items and agentic evaluation fixes 175 (25 per domain); each search call returns five passages truncated to 2,048 `Qwen3-0.6B` tokens with no full-document reader.
- **Backend settings:** `GPT-5-mini-08-07` uses medium effort with 30,000 per-turn / 10,000 final token caps; `Qwen3.5-122B-A10B-GPTQ-Int4` runs on vLLM 0.19.1 with 25,600 / 12,800 caps; fixed runs execute 1–3 rounds and adaptive runs cap at 100.
- **Judge & discounted score:** GPT-5 both generates references and judges—weighted 0/0.5/1 aspect coverage `w` maps to `round(4w + 1)` completeness alongside 1–5 overall quality, and per-query `AER = quality × exp[-0.05(R − 1)]`.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Static ranking versus three-round answer ranking

Static evaluation uses 739 queries and α-nDCG×100; three-round evaluation uses 175 queries and GPT-5-mini with top five passages per round. Overall quality is the mean GPT-5 judge score on a 1–5 scale. Values across these protocols are not direct gains.

| Retriever | Static alpha-nDCG@25 | Round-3 alpha-nDCG@15 | Round-3 overall |
|---|---|---|---|
| BGE-Reasoner-8B | 68.0 | 63.04 | 4.31 |
| DIVER-4B-1020 | 63.7 | 51.56 | 4.16 |
| DIVER-4B | 59.9 | 53.08 | 4.29 |
| RTriever-4B | 55.3 | 50.79 | 4.25 |

Source: Table 2 and Table 3 · [Paper](https://aclanthology.org/2026.acl-long.1705.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Adaptive quality and search rounds

The same 175 queries with GPT-5-mini; rounds are per-query means, quality is on a 1–5 scale, and AER averages per-example quality discounted by exp[-0.05(R−1)]. It cannot be reconstructed exactly from the reported means.

| Retriever | Mean rounds | Overall quality | AER |
|---|---|---|---|
| BGE-Reasoner-8B | 5.1 | 4.43 | 3.65 |
| GTE-7B | 6.67 | 4.51 | 3.44 |
| BM25 | 5.73 | 4.42 | 3.53 |

Source: Table 4; Equation 1 · [Paper](https://aclanthology.org/2026.acl-long.1705.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Static rankings can invert under agent use:** `DIVER-4B-1020` outscores `DIVER-4B` statically (63.7 vs. 59.9) yet produces lower 3-round GPT-5-mini answer quality (4.16 vs. 4.29).
- **Quality and rounds must stay paired:** Under adaptive stopping, `GTE-7B` exceeds `BGE-Reasoner-8B` in quality (4.51 vs. 4.43) but requires more rounds (6.67 vs. 5.10), reversing AER (3.44 vs. 3.65). Because AER only discounts quality by round count—not actual tokens, dollars, or latency—both dimensions should remain visible.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Static (739) and agentic (175) denominators differ, and static `@25` is not directly comparable with cumulative `@5/@10/@15`; `κ = 0.742` checks importance ratings on only 50 queries, 40-item reference checks use a single author rather than independent raters, and expanded aspects can reward broad answers.
- **Source discrepancies:** Claims of large gains over `Qwen3-Embedding-4B` lack an untrained 4B control in reviewed tables (only `Qwen3-8B` appears); Appendix F backend output limits are not identical across GPT and Qwen; Section 6.2's "4–14 point" margin misses Table 2's 18.5-point BGE vs. Qwen3-8B gap (68.0 vs. 49.5); and exact totals of 2,763 aspects / 5,272 gold passages are not directly reported in paper tables and require dataset verification.
- **Remaining gap & next control:** Untrained 4B controls, paired CIs, and real cost accounting remain unmeasured; next, include the untouched 4B base with matched-budget training ablations, paired CIs, independent judges, and measured token, latency, and duplicate-evidence costs.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [bright](bright.en.md) · [claimprobe](claimprobe.en.md)
