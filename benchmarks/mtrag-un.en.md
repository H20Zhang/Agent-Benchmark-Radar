# MTRAG-UN: multi-turn RAG should not assume every turn is answerable, complete, or standalone

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-02-26` · [Original source](https://aclanthology.org/2026.findings-acl.503/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mtrag-un.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mtrag-un.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-02-26†` |
| **Core Focus** | Tests retrieval and generation in multi-turn RAG conversations containing unanswerable, underspecified, non-standalone, and unclear turns. |
| **Evaluation Facets** | `Relevance and recall` · `Reliability and robustness` · `Conversation and long histories` · `Answer quality` · `Retrieval quality` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.findings-acl.503/) · [💻 Code](https://github.com/IBM/mt-rag-benchmark) · [📊 Results JSON](../data/results/mtrag-un.json) · [📚 Citations: 35](https://www.semanticscholar.org/paper/f5354cb3ee53a1048c9fe60e5b50e12bcb8cdab6) |
| **Related Benchmarks** | [EnterpriseRAG-Bench](enterpriserag-bench.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [SpreadRAG](spreadrag.en.md) · [UniCoRn](unicorn.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mtrag-un-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mtrag-un-light.svg" />
  <img alt="MTRAG-UN primary-track score comparison chart (R@5)" src="../assets/charts/mtrag-un-light.svg" width="100%" />
</picture>

<sub>R@5 · 11 recorded entries · 4 backbone models · Best recorded: 0.49 R@5 (Elser + Query Rewrite / gpt-oss-20b) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mtrag-un.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Full seven-page paper (Sections 1–5, limitations, Appendices A–B), Figures 2–6, and Table 4; targeted check of original MTRAG Sections 6.3–8 for inherited metric definitions (not a full reread of the supporting paper).
- **Primary & supporting sources:** [ACL 2026 Findings — ACL 2026 Findings, pp. 10363–10369](https://aclanthology.org/2026.findings-acl.503.pdf) · [TACL 2025 — TACL 2025, Section 6.3–8 targeted metric reading](https://aclanthology.org/2025.tacl-1.36.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** MTRAG-UN extends MTRAG's multi-turn enterprise QA by adding unanswerable and underspecified user requests.
- **Measurement shift:** It separates missing facts (requiring abstention) from missing constraints (requiring explicit clarification), going beyond generic answer similarity.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

MTRAG-UN makes multi-turn query rewriting, unanswerable refusal, and explicit clarification of underspecified requests its joint measurement object.

- **Measurement object & construction:** Each of 666 conversations yields one target turn with prior history—focusing on unanswerable, underspecified, context-dependent, and clarification turns across six domains (four original corpora plus banking and telecom pages).
- **Underspecified stitching & tracks:** Part of the underspecified set stitches human questions onto existing dialogues (75% same/near topic, 25% cross-topic) with ambiguity re-verified. Retrieval contrasts last-turn vs. `GPT-OSS-20B` rewriting on 468 answerable/partial items, while generation contrasts up to ten gold passages vs. top five Elser rewrite hits under a 150-word cap.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 2–4 requires keeping subset denominators, answerability conditioning, and judge substitutions explicit.

- **Evaluation protocol & denominators:** Retrieval evaluates only 468 answerable/partial items (six-domain macro-average), split into 214 non-standalone and 254 standalone queries.
- **Conditioned generation metrics:** `RBalg` harmonically averages BERT reference recall, evidence-grounded BERT precision, and ROUGE-L; `RBllm` scores faithfulness, appropriateness, and completeness; `RLF` is reference-less RAGAS faithfulness. All three condition on answerability/IDK (1 for correct abstention on unanswerable items, 0 for abstaining on answerable items).
- **Clarification judge & swap:** Underspecified tasks use a dedicated explicit-request judge (96.2% agreement on 80 sampled responses); `GPT-OSS-120B` replaces the original `GPT-4o-mini` judge while keeping other inherited judges unchanged.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Last turn versus conversational rewrite

R@5 is on a 0–1 scale; all 468 answerable/partial tasks use a six-domain macro-average, while non-standalone and standalone subsets contain 214 and 254 tasks. Rewriting uses GPT-OSS-20B.

| Elser subset | Last-turn R@5 | Rewrite R@5 |
|---|---|---|
| All answerable/partial | 0.4 | 0.49 |
| Non-standalone | 0.39 | 0.52 |
| Standalone | 0.4 | 0.46 |

Source: Tables 2–3 · [Paper](https://aclanthology.org/2026.findings-acl.503.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Generation scores and evidence conditions

All metrics are on a 0–1 scale and conditioned on answerability/IDK. Underspecified tasks use a separate judge and exact metric denominators are not explicitly reported. Reference evidence has up to ten passages versus five retrieved passages.

| GPT-OSS-120B evidence | RLF | RBllm | RBalg |
|---|---|---|---|
| Reference up to 10 | 0.65 | 0.76 | 0.46 |
| Elser rewrite top 5 | 0.59 | 0.65 | 0.37 |

Source: Table 4; metric definitions inherited from original MTRAG Section 6.3 · [Paper](https://aclanthology.org/2026.findings-acl.503.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Conversational rewriting gives matched retrieval gains:** Elser `R@5` rises from 0.40 to 0.49, with larger gains on context-dependent turns (0.39 to 0.52) than standalone turns (0.40 to 0.46).
- **Unmatched passage counts & distinct failure modes:** Reference (up to 10 passages) vs. retrieved (top 5) changes passage count simultaneously, so the gap is not pure retrieval noise; likewise, merely stating information is missing fails the clarification rubric, which demands an explicit request for missing details.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Corpus-relative unanswerability reflects annotator failure to locate passages rather than global unanswerability; collection uses Elser and `Mixtral 8×7B`, potentially biasing toward that pipeline; the clarification judge checks presence of a request rather than usefulness or resolution; and `GPT-OSS-120B` acts as both evaluated model and judge.
- **Source discrepancies:** Figure 3 labels all bars `RBalg` despite underspecified turns using the separate clarification judge (red bars); abstract "2,800+ turns" vs. 666 dialogues averaging 8 turns leaves turn units unreconciled; Table 4 omits exact post-exclusion denominators; and calling `GPT-OSS-120B` uniformly best misses Granite-4-small and Llama-3.3-70B reaching 0.38 RAG `RBalg` vs. 0.37.
- **Remaining gap & next control:** Passage-matched generation controls and closed-loop post-clarification solving remain unmeasured; next, match reference and retrieved passage counts, audit clarification quality with humans, and score end-to-end resolution after user follow-up.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [rgb](rgb.en.md) · [longmemeval](longmemeval.en.md)
