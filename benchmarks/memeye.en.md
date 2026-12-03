# MemEye: visual detail and changing-state memory diagnostics

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-05-14` · [Original source](https://arxiv.org/abs/2605.15128)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memeye.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memeye.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-05-14†` |
| **Core Focus** | Benchmarks visual-centric agent memory across fine-grained visual evidence and temporal visual-state synthesis while checking whether visual evidence is genuinely necessary. |
| **Evaluation Facets** | `State update` · `Multimodal memory` · `Code and research workspaces` · `Multimodal and GUI` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.15128) · [💻 Code](https://github.com/MinghoKwok/MemEye) · [📊 Results JSON](../data/results/memeye.json) · [📚 Citations: 19](https://www.semanticscholar.org/paper/e5766ec08844810e4772beb40fffd7c4cc3576e9) |
| **Related Benchmarks** | [WorldMemArena](worldmemarena.en.md) · [Mem-Gallery](mem-gallery.en.md) · [MEMLENS](memlens.en.md) · [LongMemEval-V2](longmemeval-v2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memeye-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memeye-light.svg" />
  <img alt="MemEye primary-track score comparison chart (MCQ EM)" src="../assets/charts/memeye-light.svg" width="100%" />
</picture>

<sub>MCQ EM · 7 recorded entries · 1 backbone model · Best recorded: 0.6177 EM (SRAG(V) · main / GPT-5.4-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memeye.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read the substantive content across all 46 pages: §§1–6 and Appendices A–E, including filtering gates, taxonomy audits, implementation budgets, judge prompts, bootstrap analyses, all result matrices and all 13 case examples. Visually checked main results, caption ablations and illustrated state-update cases.

[arXiv v1 / 2026-05-14](https://arxiv.org/pdf/2605.15128v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

MemEye crosses visual evidence granularity (X1–X4) with memory operations (Y1–Y3) to separate lost visual detail from stale state timing.

- **Measurement object & construction:** Visual granularity X1–X4 spans scene, region, individual object/person, and fine pixel detail such as small text or color (high-X = X3–X4); memory operations Y1–Y3 cover atomic fact retrieval, cross-session relational association, and changing/conflicting state synthesis (Y3 requires updates and overrides). Candidate gates run GPT-5.4-mini and GPT-5.2 across four answer rotations to remove option/text/minimal-caption shortcuts and verify gold-image answerability, followed by human adjudication (Appendix A.4).
- **Illustrative item:** When a fossil display’s tag changes across sessions, retrieving several older photos can bias answers toward the outdated tag even when the newer photo is present; the task requires reading the latest valid state rather than tag frequency (Figure 12).

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with multi-session visual dialogue in Mem-Gallery, MemEye adds explicit visual-granularity, caption-substitution, and state-change controls to distinguish missing details from wrong timing rather than claiming all captions fail.
- **Remaining gap:** Budget-matched preservation and state selection on independently collected trajectories remain unmeasured.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol defines question formats, retrieval pipelines, and grading controls (Appendix C):

- **Scale & formats:** 371 original questions appear in both MCQ (four answer rotations) and open forms across 221 sessions and 438 images.
- **Evaluation protocol & retrieval:** Main GPT-5.4-mini runs use temperature 0 and 128 output tokens, with full-context capped at 128K (FIFO truncation). Semantic RAG (SRAG) retrieves 10 rounds using MiniLM text embeddings plus SigLIP2 for visual inputs; other methods retain separate encoders or budgets (SimpleMem retrieves 20 memories).
- **Captions & judging:** Text streams rely on GPT-5.2 captions, and GPT-5.2 also grades open answers on a five-point 0–1 rubric.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected results use GPT-5.4-mini. Main averages are equal-weight means of 12 taxonomy cells, not simple 371-question accuracy. MCQ EM first averages four answer rotations. Caption-control rows are separate matched 80-question high-X evaluations; recency confidence intervals resample original questions 10,000 times.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| SRAG(V) / GPT-5.4-mini / main | 371 questions; 12-cell macro-average | MCQ EM / open Judge (0–1) | 0.6177 / 0.4937 | Top-10 native-image rounds; GPT-5.2 judge | Table 2, p.8 |
| SRAG(T) / GPT-5.4-mini / main | 371 questions; 12-cell macro-average | MCQ EM / open Judge (0–1) | 0.5484 / 0.3909 | Top-10 captioned rounds; GPT-5.2 captions/judge | Table 2, p.8 |
| SRAG(V) / high-X native images | Matched high-X subset; 80 open questions | Mean Judge (0–1) | 0.428 | Native images; fixed answerer | Table 11, p.30 |
| SRAG(T) / high-X generic captions | Matched high-X subset; 80 open questions | Mean Judge (0–1) | 0.235 | GPT-5.2 generic captions | Table 11, p.30 |
| SRAG(T) / high-X task-aware captions | Matched high-X subset; 80 open questions | Mean Judge (0–1) | 0.387 | GPT-5.4-mini captions; typically 2–3 times longer | Table 11, p.30 |
| SRAG(V) + recency / alpha=0.7 / Y3 | Y3; 60 original questions | Paired Judge delta / 95% CI (0–1 units) | +0.067 / [-0.042, +0.175] | Answer regeneration; lambda=0.02; fixed candidate pool | Table 14, p.33 |

Source: [Table 2, p.8; Table 11, p.30; Table 14, p.33](https://arxiv.org/pdf/2605.15128v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Minimal-caption filtering does not rule out rich captions, while single-annotator validation and wide recency intervals bound statistical claims.

- **Caption & aggregation caveats:** Task-aware captions substantially narrow the native-image gap; 12-cell macro-averaging weights unequal cell sizes equally; recency reranking’s 95% CI crosses zero, leaving answer-quality gains statistically inconclusive.
- **Judge & external-validity limits:** Human validation uses one annotator over 71 retained predictions (excluding one borderline case) for binary acceptance rather than full five-grade calibration; preprocessing, method-specific budgets, and generated visual states limit architecture-only attribution and deployment generalization.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & budget controls:** Compare native images against captions across explicit token budgets while freezing answerer and judge.
- **State controls & reporting:** Cross latest-clue versus all-clue controls to separate state localization from change comparison, reporting both question-weighted and cell-macro averages, trajectory-clustered intervals, and ingestion cost.
<!-- EVIDENCE:next:END -->
