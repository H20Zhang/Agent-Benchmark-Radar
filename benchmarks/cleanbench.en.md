# CleanBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-11` · [Original source](https://arxiv.org/html/2612.17791v1)<br>
> **Prompt-tuned LLM Agent · GPT-6-Astra — End-to-End Micro-F1 (%): 73.00%** (P 73.42% / R 72.64% / FPR 0.07% ($47.70 per 1,000 tables)); **GitHub Copilot CLI · GPT-6-Astra — End-to-End Micro-F1 (%): 67.13%** (highest recall 75.86% (Codex CLI 66.13% F1; Excel 41.55% F1))<br>
> <sub>Table 3: Full CleanBench (1,000 real tables, 1,409 error cells, 1,178 repair requirements) end-to-end micro-F1 (3-run mean; single run for Excel). <em>Tables are truncated to 100 English rows, non-OpenAI and open-weight LLM families are untested, and CleanAgent/Cocoon run older GPT-4o backbones.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](cleanbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/cleanbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-11` |
| **Core Focus** | Large-scale benchmark of naturally occurring errors across 1,000 real-world BI relational and spreadsheet tables (364,804 cells, 1,409 human-verified errors, 0.39% prevalence), comparing 20+ constraint, commercial, LLM, and coding-agent cleaning methods. |
| **Evaluation Facets** | `Data code generation` · `Data understanding and exploration` · `Data engineering and warehouses` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.17791v1) · [💻 Code](https://github.com/kckevinchen/cleanbenchfull) · [📊 Results JSON](../data/results/cleanbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/25969ba68abe1c0f263e52fd90d7291e67cfe92b) |
| **Related Benchmarks** | [CSVStorm](csvstorm.en.md) · [AI4Sci-Bench](ai4sci-bench.en.md) · [FDABench2](fdabench2.en.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cleanbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cleanbench-light.svg" />
  <img alt="CleanBench primary-track score comparison chart (End-to-End Micro-F1 (%))" src="../assets/charts/cleanbench-light.svg" width="100%" />
</picture>

<sub>End-to-End Micro-F1 (%) · 26 recorded entries · 5 backbone models · Best recorded: 73% (Prompt-tuned LLM Agent / GPT-6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/cleanbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendices A–F of the primary paper (covering Table 1 prior data-cleaning benchmark comparison, Table 2 thousand-table labeling statistics, Good-Turing/Chao1 species-estimation stopping bounds, Table 3 end-to-end results across 20+ constraint, KB, speller, commercial, LLM, and coding-agent methods, Table 4 error breakdown, Sections 5.3–5.4 scaling/cost analyses, and Appendices E–F bidirectional inconsistency scoring and oracle-constraint upper bounds), and verified the official GitHub repository and SHA-256-pinned Table 3 expected results CSVs online. No independent experiment reproduction.

[arXiv:2612.17791v1](https://arxiv.org/html/2612.17791v1) · [Official code, data & Table 3 bundle](https://github.com/kckevinchen/cleanbenchfull)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

CleanBench measures **exact unsupervised data cleaning on naturally occurring real-world table errors**, addressing the twin real-world challenges of extreme error sparsity (0.39% cell error rate) and ubiquitous unfamiliar-yet-legitimate domain terms across academic cleaning engines, commercial spreadsheet tools, LLM cleaning workflows, and autonomous coding agents.

- **Thousand-table wild corpus & species-estimation labeling:** CleanBench samples **1,000 real English tables** (500 relational tables from `.pbix` Business Intelligence models with 142,459 cells and 500 spreadsheet tables from `.xlsx` workbooks with 222,345 cells; first 100 rows per table, preserving cross-table source links; **364,804 total cells**, Table 2). To scale exhaustive labeling without missing sparse errors, the authors model repeated error-type-specific LLM scanning (spelling, formatting, and single-column, cross-column, and cross-table inconsistency) as ecological species discovery, stopping adaptively once both **Good–Turing** unseen-mass and **Chao1** upper-bound criteria fall below `0.05` (exhausting the 20-query budget on only 1.2% of cases, which receive full manual scans). This recall pass narrows 364.8k cells to 28,745 candidates; human annotators using a web-grounded workbench then verify every candidate, yielding **1,409 confirmed real error cells** concentrated in 168 tables (832 completely clean tables; 0.24% relational vs. 0.48% spreadsheet cell error rate) plus **842 explicit FP-immune ambiguous cells**. An independent LLM-free cell-by-cell audit of 20,990 cells across 50 tables found zero dual-confirmed missed errors.
- **Compared to prior benchmarks:** Unlike legacy ~10-table suites dominated by synthetically injected errors (e.g., inserting random 'x' characters in Hospital, Table 1) or synthetic CSV/data-lake QA benchmarks like [CSVStorm](csvstorm.en.md), [KramaBench](kramabench.en.md), and [DAComp](dacomp.en.md), CleanBench provides 1,000 real tables with statistically audited recall, repair-distance scoring for bidirectional inconsistencies (Appendix E), and a unified benchmark spanning 20+ cleaning systems.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

CleanBench evaluates over **20 systems across seven method families** on end-to-end correction, detection-only, and repair-only tasks alongside wall-clock latency and API/CPU monetary cost.

- **Seven evaluated families & matched constraints:** Evaluated systems span (1) eight constraint-based cleaners (`BigDansing`, `Holistic`, `DaisyP`, `Horizon`, `Relative Trust`, `NADEEF`, `LLUNATIC`, `UniClean`) supplied with `GPT-5.2`-inferred table constraints; (2) knowledge-base cleaner `KATARA`; (3) spellers `SymSpell` and `NeuSpell`; (4) LLM cleaning workflows `CleanAgent` and `Cocoon` (backed by `GPT-4o-2024-11-20`); (5) commercial `Microsoft Excel Clean Data` and `Google Sheets Smart Cleanup`; (6) direct LLMs (`GPT-4.1`, `GPT-5.2`, `GPT-5.5`, `GPT-6-Astra`) using prompts self-optimized on a 200-table dev set by a three-agent leakage-checked loop; and (7) coding agents `OpenAI Codex CLI 0.158.0` and `GitHub Copilot CLI 1.0.88` running `GPT-6-Astra` (low reasoning, 300 s/table cap, Python/pandas/NumPy/SciPy, no web search or package installation). All non-commercial systems run 3 independent repetitions.
- **Bidirectional repair-distance & clean-cell FPR:** Of 1,409 error cells, 1,078 are scored individually and 331 fall into 40 disjoint bidirectional consistency components requiring 100 initial edits (total recall denominator `1,178`). Modifying any clean cell or proposing an invalid fix counts as FP, paired with clean-cell `FPR` over 362,393 clean cells.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 & official reproducibility bundle table3_variability.csv: All 1,000 real-world tables (500 BI relational + 500 spreadsheets, 364,804 cells, 1,409 labeled error cells, 842 FP-immune ambiguous cells; recall denominator 1,178 repair requirements), reporting 3-run means (single run for Excel/Google Sheets) of micro Precision, Recall, F1, clean-cell FPR (lower is better), and per-error-type recall (%).

| Method | Precision (%) | Recall (%) | F1 (%) | FPR (%) | Spelling Rec (%) | Formatting Rec (%) | Inconsistency Rec (%) |
|---|---|---|---|---|---|---|---|
| GPT-6-Astra (Prompt-tuned) | 73.42 | 72.64 | 73.00 | 0.07 | 85.22 | 79.01 | 60.34 |
| GPT-6-Astra (Copilot CLI) | 60.20 | 75.86 | 67.13 | 0.15 | 85.22 | 80.74 | 67.14 |
| GPT-6-Astra (Codex CLI) | 58.85 | 75.47 | 66.13 | 0.16 | 84.77 | 80.86 | 66.60 |
| GPT-5.5 (Prompt-tuned) | 56.77 | 58.69 | 57.66 | 0.13 | 81.32 | 46.17 | 42.86 |
| Microsoft Excel Clean Data | 78.35 | 28.27 | 41.55 | 0.02 | 36.91 | 7.78 | 31.84 |
| GPT-4.1 (Prompt-tuned) | 23.66 | 36.33 | 28.59 | 0.38 | 60.74 | 10.86 | 22.45 |
| GPT-5.2 (Prompt-tuned) | 13.19 | 55.66 | 21.31 | 1.18 | 77.15 | 34.81 | 45.24 |
| Cocoon (GPT-4o) | 6.38 | 37.07 | 10.89 | 1.73 | 56.58 | 18.15 | 29.86 |
| SymSpell | 2.65 | 29.20 | 4.86 | 3.44 | 67.19 | 0.00 | 3.06 |
| NeuSpell | 0.98 | 28.52 | 1.90 | 9.17 | 56.25 | 17.04 | 10.20 |
| UniClean | 0.52 | 0.76 | 0.62 | 0.47 | 0.00 | 0.00 | 1.84 |
| NADEEF | 0.48 | 0.51 | 0.50 | 0.34 | 0.00 | 0.00 | 1.22 |
| CleanAgent (GPT-4o) | 0.25 | 7.13 | 0.48 | 9.30 | 0.00 | 0.37 | 16.94 |
| BigDansing | 0.12 | 0.59 | 0.21 | 1.54 | 0.00 | 0.00 | 1.43 |
| KATARA (KB) | 0.04 | 0.34 | 0.06 | 3.11 | 0.00 | 0.00 | 0.82 |
| Google Sheets Smart Cleanup | 0.00 | 0.00 | 0.00 | 3.04 | 0.00 | 0.00 | 0.00 |

CleanBench overturns legacy data-cleaning rankings: all eight constraint-based systems and `KATARA` score under **0.65% F1** on real tables (and even with oracle label-cheating constraint selection in Appendix F, `NADEEF` tops out at 15.58% F1). NLP spellers trigger heavy false positives on legitimate domain terms (3.44%–9.17% FPR; 1.90%–4.86% F1), while `Microsoft Excel Clean Data` achieves the highest precision (78.35%, 0.02% FPR) at only 28.27% recall (41.55% F1). Prompt-optimized `GPT-6-Astra` leads overall at **73.00% ± 1.20% F1** (73.42% P / 72.64% R / 0.07% FPR), whereas coding agents `Copilot CLI` (**67.13% F1**) and `Codex CLI` (**66.13% F1**) achieve higher recall (75.86% / 75.47%) and stronger inconsistency repair (67.14% / 66.60%) but lose 13–15 precision points by over-editing clean cells (Table 4: 534–565 vs. 255 clean edits). Quality carries steep operational cost: `GPT-6-Astra` costs $47.70 per 1,000 tables (~180× traditional CPU baselines; 24.5 s/table), rising to $6.77/table at 5,000 rows, while error analysis (Figure 15) attributes 44.2% of false negatives to missing world knowledge and 62.0% of false positives / 47.0% of false negatives to cross-row/column reasoning failures.

[arXiv:2612.17791v1](https://arxiv.org/html/2612.17791v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

CleanBench resets real-world data-cleaning evaluation with 1,000 audited tables and reproducible Table 3 artifacts, yet 100-row truncation, LLM-seeded candidate generation, and unmatched backbone generations bound generalization.

- **Limitations & confounders:** Tables are capped at their first 100 rows and restricted to English tables with under 30% empty cells, excluding long-range multi-thousand-row conflicts and multilingual spreadsheets. Although a 20,990-cell LLM-free audit found zero dual-confirmed missed errors, LLM-assisted candidate recall could still under-sample blind spots shared across frontier models. Direct-LLM evaluation shares one `GPT-5.5`-selected prompt across OpenAI generations with unmatched reasoning effort (`none` for GPT-5.2/5.5 vs. `low` for GPT-6-Astra), while `CleanAgent` and `Cocoon` remain pinned to older `GPT-4o` rather than matched `GPT-6-Astra`. Coding agents are also barred from web search, preventing external entity verification.
- **Remaining gap & next control:** The benchmark intentionally excludes missing-cell imputation, structural schema refactoring, and web-verifiable live entity checks, and evaluates no open-weight or non-OpenAI LLM families (Claude, Gemini, DeepSeek, Qwen). Next controls should extend to full-length and multilingual tables, evaluate cross-family open and proprietary LLMs under matched agent harnesses, and test controlled web-verification tools.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.17791v1](https://arxiv.org/html/2612.17791v1) · [GitHub](https://github.com/kckevinchen/cleanbenchfull)
