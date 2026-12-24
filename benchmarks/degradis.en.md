# Degradis

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-13` · [Original source](https://arxiv.org/html/2612.20428v1)<br>
> **Nemotron-ColEmbed-v2 (reduced grid) — R (defocus s4): 0.215** (best under Hard Split defocus s4 (best full-grid V10 ColPali v1.3 0.163; fleet mean 0.097)); **GME / ColQwen2 — Hard Split Flat mean R: 0.930** (tied best 48-condition Flat Mean R on Hard Split (Ops-Colqwen3-4B leads clean D1/D2 and ViDoRe V1 retr-mCE at 0.220))<br>
> <sub>Table 7: Degradis financial Hard Split (D1 annual reports + D2 earnings slides, 5,222 pages, 1,361 queries), reporting lossless clean nDCG@5, 48-condition Flat Mean R, and severe defocus blur s4 R across 12 visual retrievers. <em>Single-factor parametric synthetic corruptions (one seed per page) with Latin/English docTR calibration; Nemotron and Tomoro run on the reduced s2/s4 grid.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](degradis.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/degradis.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-13` |
| **Core Focus** | First OCR-calibrated, severity-controlled corruption-robustness benchmark for visual document retrieval across 13,551 pages (ViDoRe V1, financial reports/slides, and 1,600 look-alike pages) and 15 systems, exposing 90.3% defocus collapse on financial pages and single-vector template blindness. |
| **Evaluation Facets** | `Relevance and recall` · `Multimodal retrieval` · `Reliability and robustness` · `Documents and corpora` · `Retrieval quality` · `Robustness and safety` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.20428v1) · [💻 Code](https://github.com/utkarsh-lal/degradis) · [📦 Data](https://huggingface.co/datasets/utkarsh-lal/degradis) · [📊 Results JSON](../data/results/degradis.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/321d23d7d4c2f4b50bd31edc04dfa721f216b848) |
| **Related Benchmarks** | [MERRIN](merrin.en.md) · [BEIR](beir.en.md) · [LeakDojo](leakdojo.en.md) · [MExAS](mexas.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/degradis-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/degradis-light.svg" />
  <img alt="Degradis primary-track score comparison chart (R (defocus s4))" src="../assets/charts/degradis-light.svg" width="100%" />
</picture>

<sub>R (defocus s4) · 35 recorded entries · Best recorded: 0.215 (Nemotron-ColEmbed-v2† / Nemotron-ColEmbed-v2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/degradis.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 7 sections and Appendices 0.A–0.D of the primary paper (covering Table 1 scopes, Table 2 visual retriever roster, Table 3 confirmatory tests H1–H7, Tables 4–5 per-corruption drops, Table 6 ViDoRe V1 rankings, Table 7 hard financial split rankings, Table 8 corruption parameters, and Table 9 baseline sensitivity), and verified the official GitHub repo, Hugging Face dataset, and Zenodo archive are accessible online. No independent experiment reproduction.

[arXiv:2612.20428v1](https://arxiv.org/html/2612.20428v1) · [Official code](https://github.com/utkarsh-lal/degradis) · [Hugging Face dataset](https://huggingface.co/datasets/utkarsh-lal/degradis) · [Zenodo archive](https://doi.org/10.5281/zenodo.24406003)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

Degradis measures **severity-controlled, OCR-calibrated index-side corruption robustness for visual document retrieval**, applying 12 single-factor corruption types across 4 parametric severity levels (49 conditions total) to identical real and synthetic pages while calibrating every degradation step against character error (`Delta CER`) from a held-out OCR engine (`docTR`) to separate text legibility loss from raw pixel distortion.

- **Three-tier corpus & calibrated 12-type grid:** The benchmark spans 13,551 unique pages: (1) all 10 pinned ViDoRe V1 subsets (6,729 unique pages, 3,943 queries); (2) a **Hard Split** of dense financial documents combining ViDoRe V3 `vidore_v3_finance_en` annual reports (D1: 2,942 pages, 309 graded queries) and REAL-MM-RAG `FinSlides` quarterly earnings decks (D2: 2,280 slides, 1,052 queries); and (3) **Template-Collapse look-alike pages (TC)** comprising 200 generated families × 8 sibling pages differing only in printed values (1,600 pages, 4,800 primary queries, chance accuracy `0.125`). The 12 core corruptions span 5 families (photometric, geometric, compression, blur, physical; Table 8), generated deterministically from coordinate seeds with pixel checksums; all 13 calibrated ladders (12 core + `dim_scan`) show strictly non-decreasing `docTR Delta CER` across 175 calibration pages (Holm `p<0.001`).
- **Compared to prior benchmarks:** Unlike clean-page suites (ViDoRe V1–V3) or agentic multi-hop visual retrieval benchmarks such as [VisDocAgentBench](visdocagentbench.en.md)—and unlike naturally degraded studies where document identity is confounded with quality tier or RobustVisRAG's single random corruption per page—Degradis evaluates every retriever and OCR pipeline on identical corrupted pages across a full OCR-calibrated dose-response grid with archived fp16 score matrices.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Degradis evaluates 12 visual retriever rows (from 11 commit-pinned checkpoints, reading `jina-v4` in both multi-vector and single-vector modes) alongside 3 OCR-plus-text pipelines, cleanly separating pre-specified confirmatory hypotheses (`H1`, `H3–H7`, Holm-corrected) from exploratory tests (Benjamini–Hochberg FDR).

- **Controls & isolation contrasts:** Ten core visual systems (`V10`) execute all 49 conditions on ViDoRe V1 (~330K page encodings per pass) and the Hard Split, while `Nemotron-ColEmbed-v2` and `Tomoro-ColQwen3-8B` run on the reduced `clean + s(2, 4)` grid. To remove JPEG-container drift, relative robustness `R = m_corr / m_clean` on the Hard Split and TC uses JPEG-q85 clean pages as baseline (Appendix 0.B repeats lossless baselines and confirms identical confirmatory verdicts). OCR isolation swaps `Tesseract 4.1.1` vs. `Surya 0.17.1` under fixed `BM25` across 49 matched cells to isolate transcription quality, and swaps `BM25` vs. `BGE-M3` under `Surya` to isolate retrieval mechanism.
- **Reproducible score matrices & targeted recombination:** All 5,952 ViDoRe cells and 1,683 Hard Split/TC cells ship with SHA-256-locked fp16 query-page score matrices on Zenodo, enabling exact GPU-free recombination for `H3` (corrupting only the gold page vs. distractors) and exact condition-by-condition benchmarking of new retrievers without rerunning the 15 baselines.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 7: Degradis Hard Split (equal-weight macro-average of D1 ViDoRe V3 Finance 2,942 pages / 309 queries and D2 REAL-MM-RAG FinSlides 2,280 slides / 1,052 queries); Clean D1/D2 report lossless clean nDCG@5, Flat mean R averages corrupted/clean-JPEG nDCG@5 ratios across all 48 conditions (12 types × 4 severities; † denotes reduced s2/s4 grid), R (defocus s4) reports retention under severe defocus blur (s4), alongside ViDoRe V1 Mean R (Table 6) for reference.

| System | Clean D1 | Clean D2 | Flat mean R | R (defocus s4) | ViDoRe V1 R |
|---|---|---|---|---|---|
| Nemotron-ColEmbed-v2† | 0.677 | 0.897 | 0.921 | 0.215 | 0.982 |
| ColPali v1.3 | 0.429 | 0.656 | 0.885 | 0.163 | 0.960 |
| GME | 0.478 | 0.633 | 0.930 | 0.127 | 0.979 |
| ColQwen2 | 0.498 | 0.569 | 0.930 | 0.122 | 0.984 |
| DSE | 0.514 | 0.675 | 0.927 | 0.114 | 0.984 |
| Tomoro-ColQwen3-8B† | 0.676 | 0.900 | 0.902 | 0.099 | 0.980 |
| Ops-Colqwen3-4B | 0.682 | 0.836 | 0.929 | 0.095 | 0.983 |
| jina-v4 (single) | 0.487 | 0.605 | 0.908 | 0.084 | 0.977 |
| ColQwen2.5 | 0.584 | 0.758 | 0.899 | 0.081 | 0.976 |
| Qwen3-VL-Embedding-2B | 0.546 | 0.621 | 0.903 | 0.079 | 0.987 |
| jina-v4 (multi) | 0.603 | 0.832 | 0.914 | 0.062 | 0.978 |
| ColModernVBERT | 0.498 | 0.639 | 0.886 | 0.039 | 0.947 |

Degradis uncovers three decisive robustness regimes: first, **retrieval loss tracks legibility rather than pixel change**—across all 4,800 `V10` corrupted cells on ViDoRe V1, `R` correlates with held-out `docTR Delta CER` at `r=-0.574`, deepening to `r=-0.776` on the financial Hard Split (`-37.1` nDCG points per unit `Delta CER`), whereas controlling for `Delta CER` leaves grayscale SSIM offering zero protection (negative partial correlation). Second, **strong defocus blur triggers near-total collapse on realistic dense financial pages**—cutting nDCG@5 by `44.6%` on ViDoRe V1 but by **90.3%** on the Hard Split (Table 5), where the `V10` fleet retains just **0.097** `R` (`Nemotron-ColEmbed-v2` leads the reduced grid at **0.215**, `ColPali v1.3` leads full-grid `V10` at **0.163**, and `ColModernVBERT` collapses to **0.039**), with table-answered queries losing significantly more than text-answered queries (`H5`, `Delta R=-0.163`, `p=0.004`). Third, **single-vector models fail near chance on template-homogeneous look-alike pages (`H6`)**—all four single-vector visual systems (`DSE` `0.125`, `GME` `0.128`, `jina-v4 single` `0.131`, `Qwen3-VL-Embedding-2B` `0.145`) and `Surya -> BGE-M3` (`0.142`) hug the `0.125` chance floor even on clean pages, while multi-vector retrievers (`Nemotron` `0.994`, `Ops-Colqwen3-4B` `0.686`) and `Surya -> BM25` (`0.942`) separate siblings until blur erases glyphs. Meanwhile, OCR vs. visual robustness hinges on engine strength: swapping `Tesseract` for `Surya` adds `+17.2` `R` points on matched cells, letting `Surya -> BM25` tie or beat visual retrievers on 10/12 corruptions while losing clearly under optical blur.

[arXiv:2612.20428v1](https://arxiv.org/html/2612.20428v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Degradis establishes a statistically rigorous, calibrated measurement instrument for visual document retrieval robustness, yet synthetic single-factor transforms, Latin-script skew, pixel-fixed kernels, and upstream image licensing bound generalization.

- **Limitations & confounders:** All 12 corruptions are parametric single-factor transforms with one seed per page, omitting real compound pipelines (blur + skew + crease + recompression) and seed variance; calibration relies on a single Latin-centric OCR engine (`docTR`, which drops sharply on 12-degree rotation that costs visual retrievers only `3.1%`), making legibility bands engine-relative; ViDoRe V1 is 8/10 English, and fixed-pixel blur kernels hit small `D2` earnings slides far harder than large synthetic TC pages (weakening `H7`); `D2`'s model-generated answer-location tags failed human agreement (`kappa=0.60 < 0.85`) and remain indicative only; upstream rights restrict direct image redistribution to `tatdqa`, `shiftproject`, and TC, requiring local seed regeneration for the remaining subsets (with minor <=1 gray-level cross-CPU/OpenCV checksum diffs on 19/336 cells).
- **Remaining gap & next control:** Degradis evaluates single-shot static page rankers without non-Latin scripts, physical page curl/fold/reading-order failures, compound degradation chains, or iterative visual-cropping search agents (as in [VisDocAgentBench](visdocagentbench.en.md)). Next controls should test compound multi-script degradations and whether agentic region cropping recovers blurred table values at matched latency budgets.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.20428v1](https://arxiv.org/html/2612.20428v1) · [GitHub](https://github.com/utkarsh-lal/degradis) · [Hugging Face](https://huggingface.co/datasets/utkarsh-lal/degradis) · [Zenodo](https://doi.org/10.5281/zenodo.24406003)
