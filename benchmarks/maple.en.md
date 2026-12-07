# MAPLE: consistency across scientific paper search queries

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-04` · [Original source](https://arxiv.org/abs/2608.15624)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](maple.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/maple.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-04` |
| **Core Focus** | Scientific retrieval benchmark that measures whether one paper remains retrievable across motivation, method, and result aspects. |
| **Evaluation Facets** | `Relevance and recall` · `Multimodal retrieval` · `Documents and corpora` · `Databases and tables` · `Multimodal and GUI` · `Answer quality` · `Retrieval quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.15624) · [💻 Code](https://github.com/Ggballs/MAPLE) · [📦 Data](https://huggingface.co/datasets/kai-02/MAPLE) · [📊 Results JSON](../data/results/maple.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d28f6919624b960ad5def90e854a522c55e0af51) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [VisDocAgentBench](visdocagentbench.en.md) · [MERRIN](merrin.en.md) · [MuDABench](mudabench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 24 pages: §§1–6, limitations, Appendices A–F, query-generation and judging prompts, and Tables 1–25. Visually checked Tables 5 and 13.

[arXiv v1, 2026-08-16](https://arxiv.org/pdf/2608.15624v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

MAPLE routes multiple aspect-specific queries to each target scientific paper to test whether retrievers recover full papers consistently.

- **Measurement object & metrics:** AllAspect requires every associated query to retrieve the target paper, AnyAspect requires one hit, and AspectCoverage averages query hit rates within each paper before macro-averaging across papers—these are paper-level consistency metrics rather than a three-category checklist (§4.1).
- **Construction & task structure:** MAPLE-Synth extracts motivation, method, and experimental points from OpenReview discussions of ICLR 2026 papers, pairs them with same-aspect human exemplars from LitSearch/PaSa, and prompts GPT-5.4 to generate decontextualized queries. Retrieval targets full papers against hard negatives selected via semantic search plus full-text relevance judgments and background negatives from ACL Anthology; for instance, one quantization paper must rank top-20 across separate motivation, technique, and experimental-condition queries.
- **Compared to prior benchmarks:** Compared to LitSearch (query-to-full-text matching) and PaSa (researcher-style search), MAPLE binds multiple queries to one paper to test consistent recovery rather than survey writing or truth verification; because AllAspect falls as query count and difficulty grow, its gap from AnyAspect does not alone prove lack of comprehension.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

Evaluation fixes a 73,973-paper corpus, though exact truncation lengths and repeat-run variance remain unspecified.

- **Evaluation protocol & corpus:** The corpus contains 73,973 papers (210 targets and 23,739 mined hard negatives), with 2,095 queries including 415 multimodal items; GPT-5.4 generates queries and DeepSeek-V4-Pro filters negatives.
- **Inputs & reporting gaps:** Text is truncated to each model’s context limit while multimodal models consume page screenshots; exact truncation limits, hardware, and repeated-run uncertainty are unspecified (§§3–4; Appendices C, F).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected factual cells; scores are percentages. MAPLE-1Q retains the same corpus, representations and ranking procedure while sampling one query per target paper. Main evaluation uses target-paper IDs, not an answer-generation judge.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| GritLM-7B / AllAspect | MAPLE; 210 target papers | AllAspect@20 (%) | 15.7 | Holistic extracted full text; model-limit truncation | Table 5, p. 6 |
| GritLM-7B / AnyAspect | MAPLE; 210 target papers | AnyAspect@20 (%) | 98.1 | Same main-run representation | Table 5, p. 6 |
| GritLM-7B / AspectCoverage | MAPLE; macro-average over 210 papers | AspectCoverage@20 (%) | 61.8 | Average of within-paper query success | Table 5, p. 6 |
| GritLM-7B / MAPLE-1Q | MAPLE-1Q; 210 sampled queries | Recall@20 (%) | 60.00 | Matched corpus, representation and ranking | Table 6a, p. 7 |

Source: [Table 5, p. 6; Table 6a, p. 7](https://arxiv.org/pdf/2608.15624v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Venue concentration, synthetic query generation, and model-filtered negatives restrict generalization alongside internal count discrepancies.

- **Limitations & confounders:** Accepted ICLR 2026 papers and generated queries narrow domain scope; abstract-overlap filtering does not prove full text is required, and negative labels rely on model judgments.
- **Internal discrepancies:** Human-exemplar counts conflict between Appendix B (11/33/40) and Table 11 (48/105/47); the abstract’s 15.7% reflects the main holistic run, whereas later representation experiments reach 24.76% (Table 13).
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & next control:** Fix query count per paper and representation budget, compare holistic versus chunked encoders with paper-clustered bootstrap intervals, and audit negatives plus independently collected researcher queries before attributing all-query failure to incomplete scientific understanding.
<!-- EVIDENCE:next:END -->
