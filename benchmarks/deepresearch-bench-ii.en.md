# DeepResearch Bench II

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-01-13` · [Original source](https://arxiv.org/html/2601.08536v1)<br>
> **OpenAI-GPT-o3 Deep Research — DRB-II Total Score: 45.40%** (highest Total Score and InfoRecall (39.98%) across all 8 initial systems); **Gemini-3-Pro Deep Research — DRB-II Total Score: 44.60%** (second overall and highest Presentation (91.85%); Gemini-2.5-Pro leads Analysis at 51.91%)<br>
> <sub>Table 3: all 132 bilingual DeepResearch Bench II tasks (22 domains, 9,430 expert-refined fine-grained binary rubrics) scored by Gemini-2.5-Pro in 50-rubric batches with 3-way scoring (1/0/-1, penalizing blocked source articles) across 8 deep-research agents. <em>The live leaderboard has since migrated to a strict text-only GPT-5.5 judge with Tasks 112 and 114 excluded (130 active tasks) and is not directly comparable to initial Gemini-2.5-Pro scores; prompt-only source blocking leaks 0.24%–13.20%, and commercial search budgets are unmatched.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](deepresearch-bench-ii.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/deepresearch-bench-ii.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-01-13` |
| **Core Focus** | Evaluates bilingual deep-research agents on 132 grounded tasks derived from CC-licensed expert review articles via 9,430 fine-grained binary rubrics across Information Recall, Analysis, and Presentation. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Iterative agentic search` · `Documents and corpora` · `Web and live search` · `Answer quality` · `Retrieval quality` · `Robustness and safety` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2601.08536v3) · [💻 Code](https://github.com/imlrz/DeepResearch-Bench-II) · [📦 Data](https://huggingface.co/datasets/muset-ai/DeepResearch-Bench-II-Dataset) · [🏆 Leaderboard](https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard) · [📊 Results JSON](../data/results/deepresearch-bench-ii.json) · [📚 Citations: 44](https://www.semanticscholar.org/paper/5b22355ffe8731534d50270d6df3a1fac4fda00e) |
| **Related Benchmarks** | [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [Bright-Pro](bright-pro.en.md) · [MC-Search](mc-search.en.md) · [MERRIN](merrin.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/deepresearch-bench-ii-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/deepresearch-bench-ii-light.svg" />
  <img alt="DeepResearch Bench II primary-track score comparison chart (DRB-II Total Score (%))" src="../assets/charts/deepresearch-bench-ii-light.svg" width="100%" />
</picture>

<sub>DRB-II Total Score (%) · 34 recorded entries · 4 backbone models · Best recorded: 68.85% (Infini-AI DeepResearch (2026-12-09 update) / Infini-AI DeepResearch) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/deepresearch-bench-ii.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper's four-stage expert rubric pipeline for all 132 tasks, 3-way blocked-source scoring protocol, main Table 3 results, Table 4 human-judge alignment, Table 10 source-leakage audit, and license inventory, and verified the official GitHub repo, Hugging Face dataset, and `2026-12-03` live leaderboard CSVs (current GPT-5.5 board and historical Gemini-2.5 board). No experiment reproduction.

[arXiv:2601.08536v3](https://arxiv.org/html/2601.08536v3) · [official-leaderboard-2026-12-03](https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

DeepResearch Bench II targets **fine-grained, expert-grounded rubric diagnosis of long-form deep-research reports**, replacing coarse Likert grading and unconstrained LLM-generated criteria with atomic verifiable checklists anchored in authoritative human syntheses.

- **Measurement object & construction:** Starting from 132 CC-licensed expert investigative review articles (129 CC-BY-4.0, 2 CC-BY-NC-4.0, 1 CC0), the authors reverse-construct 132 bilingual research tasks (66 EN, 66 ZH across 22 domains). A four-stage LLM+human pipeline—article curation, structured point extraction, automated quality validation, and over 400 hours of expert refinement—yields 9,430 atomic binary rubrics (averaging ~71 per task: 52.902 Information Recall, 12.773 Analysis, and 5.652 Presentation).
- **Compared to prior benchmarks:** Relative to [DeepResearch Bench](deepresearch-bench.en.md) (DRB-I), which relies on relative RACE scores anchored to a Gemini reference report, DRB-II introduces fixed absolute binary rubrics and an explicit `blocked`-source penalty to discourage copying the ground-truth review article. Relative to short-answer web benchmarks such as BrowseComp, DRB-II decomposes retrieval coverage, analytical synthesis, and report presentation into diagnostic subscores.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The public evaluation harness (`run_evaluation.py`, `aggregate_scores.py`) grades each report in 50-rubric batches using 3-way verdicts (`1` satisfied, `0` unsatisfied, `-1` satisfied by citing a blocked source article) and macro-averages task scores across dimensions, but **scores under the original Gemini-2.5-Pro judge and the current live GPT-5.5 text-only judge must be kept strictly separate**.

- **Evaluation protocol & judge migration:** Paper versions v1 and v3 evaluate all 132 tasks with Gemini-2.5-Pro (achieving 91.75% accuracy / 89.57% F1 against human annotations on 10 reports, ahead of GPT-5 at 88.36%/78.28% and Gemini-2.5-Flash at 89.45%/79.79%). In Aug–Oct 2026, maintainers ran a 738-judgment human-matched calibration study where GPT-5.5 achieved 91.19% 3-way accuracy / κ=0.7993 / Pearson r=0.9587 (ahead of Gemini 3.1 Pro Preview at 91.06%/κ=0.7896/r=0.8689 and Claude Opus 4.8 at 83.33%/κ=0.6479), migrating the live leaderboard to a strict text-only GPT-5.5 judge (ignoring embedded DOCX images, excluding PDF-only submissions) and temporarily excluding problematic Tasks 112 and 114 (scoring over 130 active tasks).
- **Cross-system comparison boundary:** Commercial and custom deep-research agents run with unmatched web-search backends, crawl depth, and token/latency budgets. Moreover, on the current GPT-5.5 live leaderboard, 10 newer submissions cover all 130 active tasks whereas 4 re-evaluated legacy systems cover 125–129 valid tasks due to PDF-only exclusions; cross-judge or cross-denominator pooling is invalid.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: all 132 bilingual DeepResearch Bench II tasks (66 EN, 66 ZH; 22 domains; 9,430 fine-grained binary rubrics) evaluated by Gemini-2.5-Pro in 50-rubric batches with 3-way scoring (1/0/-1, penalizing blocked source articles); verbatim identical between arXiv v1 and v3 and preserved on the historical official leaderboard.

| System | InfoRecall (%) | Analysis (%) | Presentation (%) | TotalScore (%) |
|---|---|---|---|---|
| OpenAI-GPT-o3 Deep Research | 39.98 | 49.85 | 89.16 | 45.40 |
| Gemini-3-Pro Deep Research | 39.09 | 48.94 | 91.85 | 44.60 |
| Gemini-2.5-Pro Deep Research | 34.91 | 51.91 | 90.24 | 41.98 |
| Doubao Deep Research | 34.83 | 49.43 | 83.51 | 40.99 |
| Qwen3-Max Deep Research | 34.18 | 48.04 | 74.59 | 39.25 |
| Grok Deep Search | 33.52 | 42.50 | 91.42 | 39.23 |
| Perplexity Research | 33.05 | 44.47 | 79.34 | 38.58 |
| Tongyi Deep Research | 22.95 | 35.89 | 86.13 | 29.89 |

Among the 8 initial paper systems, even the top performer (OpenAI-GPT-o3 Deep Research at 45.40%) satisfies fewer than half of expert rubrics, with strong Presentation scores (74.59%–91.85%) masking severe deficits in Information Recall (22.95%–39.98%) and Analysis (35.89%–51.91%). On the separate `2026-12-03` live GPT-5.5 text-only leaderboard (130 active tasks; primary track in our structured results JSON), newer specialized DRAs reach substantially higher scores—TerseMind DeepResearch 68.77% (InfoRecall 65.71% / Analysis 74.33% / Presentation 90.63%), Infini-AI DeepResearch 67.24%, Xiaoyi DeepResearch 7.0 66.29%, and DuMate-DeepResearch 63.29%—compared to re-evaluated GPT-o3 DR (43.12%, 129 valid tasks) and Gemini 3 Pro DR (41.52%, 127 valid tasks), reflecting genuine multi-generation progress without pooling across judges.

[arXiv:2601.08536v3](https://arxiv.org/html/2601.08536v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

DeepResearch Bench II sets a high-resolution bar for evaluating long-form deep research, yet prompt-only contamination defenses, judge migration, and live-web drift constrain score comparability across time.

- **Limitations & confounders:** Prompt-level instructions to avoid the source review article do not eliminate leakage—paper Table 10 measures blocked-source citation rates from 0.24% to 13.20% (mean 3.64%, peaking at 13.20% for Qwen3-Max), and uncited paraphrasing of the source article can bypass the `-1` citation penalty entirely. Switching the live leaderboard to a strict text-only GPT-5.5 judge ignores embedded charts/figures and drops PDF-only reports, while live web evolution and 132-task scale introduce longitudinal drift across submission dates.
- **Remaining gap & next control:** Current runs do not standardize or report search calls, wall-clock latency, or dollar cost, nor do they evaluate interactive clarification or audience-adaptive reporting. Next controls should enforce proxy-level domain blocking rather than prompt instructions, pair GPT-5.5 with an open or cross-family secondary judge audit, and require standardized task-denominator and cost-budget reporting on every submission.
<!-- EVIDENCE:limitations:END -->

[arXiv:2601.08536v3](https://arxiv.org/html/2601.08536v3) · [GitHub](https://github.com/imlrz/DeepResearch-Bench-II) · [Hugging Face Dataset](https://huggingface.co/datasets/muset-ai/DeepResearch-Bench-II-Dataset) · [Leaderboard](https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard)
