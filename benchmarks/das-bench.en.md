# DAS-Bench / DAS-Eval: evidence, organization and artifact quality in surveys

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-07` · [Original source](https://arxiv.org/abs/2608.18034)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](das-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/das-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-07` |
| **Core Focus** | Academic-survey benchmark and evaluator that score literature coverage, taxonomy, claims, citations, discourse, and rendered artifact quality. |
| **Evaluation Facets** | `Trajectory diagnosis` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Answer quality` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.18034) · [💻 Code](https://github.com/ZhikaiXu24/DAS) · [📦 Data](https://huggingface.co/datasets/ZhikaiXu24/DAS-Bench) · [📊 Results JSON](../data/results/das-bench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/7501a0a02474c5bff9be48510878ed1560ad4ca8) |
| **Related Benchmarks** | [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [GISA](gisa.en.md) · [MC-Search](mc-search.en.md) · [ClaimProbe](claimprobe.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/das-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/das-bench-light.svg" />
  <img alt="DAS-Bench / DAS-Eval primary-track score comparison chart (BSC (1–5))" src="../assets/charts/das-bench-light.svg" width="100%" />
</picture>

<sub>BSC (1–5) · 9 recorded entries · 1 backbone model · Best recorded: 3.87 (DAS / Qwen3.5-397B-A17B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/das-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

Read all thirty-five pages and Appendices A–H, including metadata extraction/audits, role states and repairs, all sixteen rubric definitions, topics/timeouts, ablations, blinded experts and cross-judge results; visually checked Tables 2–4. Also checked the official repository’s release status on 2026-09-30; no generation-system execution.

[arXiv 2608.18034v1 · 2026-08-18](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

DAS-Bench fixes 30 survey topics (21 CS, 9 interdisciplinary) and requires complete compiled English survey PDFs to evaluate evidence grounding, organization, and deliverable quality.

- **Measurement object & construction:** DAS extracts 8 groups / 25 fields per paper, retrieves candidates, grounds taxonomy planning directly in retrieved candidates rather than topics alone, and routes each paper to at most 3 sections. Paragraph planning defines explicit claim/citation groups before drafting, followed by figure, BibTeX, and LaTeX assembly.
- **Scoped state reactivation:** In a retrieval-method section organized by sparse/dense/hybrid families, if review flags a missing comparison condition, the system can replan just that paragraph’s claims and draft rather than re-retrieving the whole corpus; semantic review chooses among accept, direct paragraph edit, paragraph replan, or section replan.
- **Compared to prior benchmarks:** Compared to AutoSurvey/SurveyForge (retrieval-outline-writing pipelines) and DeepSurvey (full-paper analysis with section evidence), DAS adds reusable paper representations, explicit writing states, and scoped state reactivation while extending scoring to taxonomy, hierarchical discourse, and rendered manuscripts—without proving a shared data layer is universally superior or every module necessary.

[Source](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Reproducible baselines share a backbone under a 16-criterion 1–5 rubric, though literature pools and pipelines are not uniformly matched.

- **Evaluation protocol & controls:** Reproducible systems share Qwen3.5-397B-A17B-FP8 while keeping native workflows and corpora (systems lacking reproducible retrieval share DAS’s 300 candidates); closed systems retain native search and settings, preventing full-stack parity. DAS retrieves up to 1,000 papers, routes 300, caps parsed-source revisits at 1/paragraph and 2/section, and allows 3 review rounds and 6 drafting checks per paragraph.
- **Rubric & judge rules:** DAS-Eval equally averages 16 criteria (1–5 scale, not accuracy): four each for Balanced Scholarly Citation Quality (BSC), Taxonomic Synthesis Quality (TSQ), Hierarchical Discourse Quality (HDQ), and Manuscript Assembly Reliability (MAR). The main judge shares the generation backbone (temperature 0.2) with Kimi K2.6 rejudging (0.6); citation checks rely solely on evidence cards (missing cards are unassessable, not errors), long-manuscript MAR samples pages, and 12-hour PDF timeouts receive no score rather than zero.

[Source](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Results on the same twenty-one CS topics

Main Qwen3.5 judge, per-criterion means over twenty-one topics and equal aggregation of sixteen criteria. DAS/Naive RAG share three hundred candidate representations; AutoSurvey retains its 530K corpus. Topics/backbone match, but retrieval resources, workflow and costs do not all match.

| System | BSC (1–5) | TSQ (1–5) | HDQ (1–5) | MAR (1–5) | Total (1–5) |
| --- | --- | --- | --- | --- | --- |
| DAS | 3.87 | 4.18 | 4.25 | 5.00 | 4.32 |
| Naive RAG | 3.67 | 4.00 | 4.11 | 4.07 | 3.96 |
| AutoSurvey | 3.81 | 3.74 | 3.69 | 3.67 | 3.73 |

Source location: Table A16, Appendix F.1, PDF p. 31 · [Source](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Quality/cost trade-offs in scoped repair

Thirty topics, identical pre-review checkpoints, model, prompts, three-round limit and deterministic checker. Pass rate divides reviewed subsections that obtain Reviewer PASS within budget by reviewed subsections; it is neither factual-claim accuracy nor total pipeline cost.

| Repair policy | Review pass rate (%) | Review/repair tokens per survey (millions) | HDQ (1–5) |
| --- | --- | --- | --- |
| Direct Edit Only | 58.42 | 0.95 | 4.24 |
| Paragraph Replan Only | 53.69 | 0.96 | 4.38 |
| Full DAS | 74.59 | 0.79 | 4.28 |

Source location: Table 4 and Appendix F.3, PDF pp. 9,31–32 · [Source](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

DAS leads matched topics, yet shared-judge bias, lossy corpus parsing, and unreleased core code constrain how far claims generalize.

- **Limitations & confounders:** A displayed 4.34 tie with human surveys does not imply human interchangeability (human surveys were not written from identical inputs, and assessors do not verify every domain claim), and the three external reviewers cover AI/survey research rather than all nine non-CS fields. Cross-judge correlation is moderate (overall ρ=0.507) with shared-model/metadata risk; the semantic Reviewer never reads source papers, deterministic checks do not prove entailment, removing candidate-grounded taxonomy raises total score to 4.35, and 1.49h vs. 0.20h Naive RAG runtime excludes offline lake construction.
- **Data-layer & release status:** DAS-2M acquires ~2M papers but retains 1.53M after deduplication/parsing; preprocessing strips HTML tables, images, and trailing references/appendices, disables formula recognition, and truncates long texts, while monthly appends do not guarantee version replacement. Only 16/20 audited evaluation-result fields are accurate, and the official repo still marks core method code as pending: [release status](https://github.com/ZhikaiXu24/DAS).
- **Remaining gap & next control:** Replace circular evidence-card judging with source-level specialist audits of numerical, conditional, and attribution errors; match candidate pools, backbone, total tokens, and visual budgets, report scholarly scores without MAR plus timeout-penalized utility, and test stale versions, conflicting sources, and amortized offline cost.

[Source](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:limitations:END -->
