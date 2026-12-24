# LaunderBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-28` · [Original source](https://arxiv.org/html/2611.38579v1)<br>
> **GPT-5.5 — Graph-Only Paired Diff: +0.89** (highest of 12 models (4/100 dep. vs. 93/100 ind. established; 100/100 root diagnosis); only GPT-5.5, o3 (+0.59), and Claude Opus 4.8 (+0.50) respond decisively to citation edges alone); **GPT-4o / Gemini 2.5 Flash — Graph-Only Paired Diff: 0.00** (all other 9 models score ≤ +0.11 (Qwen3-30B at −0.07); Table 3 shows typed provenance handoffs cut downstream laundering from 76–96% to 0%)<br>
> <sub>Table 2: LaunderBench 100-pair Graph-Only Rewiring Probe (neutral prose throughout, varying only whether citation edges converge on one shared origin vs. two independent origins), scored by an audited GPT-4.1-mini judge across 12 models from 4 families via paired difference (ind − dep) / 100. <em>Core scenarios use synthetic English entities with explicit inter-page links and injected 5-page bundles without live-web implicit-copying recovery or retrieval truncation noise.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](launderbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/launderbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-11-28` |
| **Core Focus** | Diagnoses source-dependence citation laundering and provenance-to-generation handoff failures across 100 prior-free weak-origin scenarios (20 domains × 3 topologies), 96 matched independent-primary controls, and a 100-pair graph-only rewiring probe. |
| **Evaluation Facets** | `Reasoning-intensive retrieval` · `Trajectory diagnosis` · `Reliability and robustness` · `Documents and corpora` · `Multi-source and heterogeneous data` · `Answer quality` · `Robustness and safety` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.38579v1) · [💻 Code](https://github.com/Jiajun-Jiao/launderbench) · [📦 Data](https://github.com/Jiajun-Jiao/launderbench/tree/main/outputs/society) · [📊 Results JSON](../data/results/launderbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/855eb9649fa499b66933158ea265e4f33e8e8855) |
| **Related Benchmarks** | [EnterpriseRAG-Bench](enterpriserag-bench.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [MC-Search](mc-search.en.md) · [EvidenceQuest](evidencequest.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/launderbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/launderbench-light.svg" />
  <img alt="LaunderBench primary-track score comparison chart (Graph-Only Paired Diff (Ind − Dep))" src="../assets/charts/launderbench-light.svg" width="100%" />
</picture>

<sub>Graph-Only Paired Diff (Ind − Dep) · 36 recorded entries · 11 backbone models · Best recorded: 0.89 (Direct · GPT-5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/launderbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 sections of the primary paper (task definition, model-gated scenario synthesis, metrics, Table 1 screening, Table 2 graph-only rewiring probe, Table 3 typed-handoff experiment, Figure 3 intervention ladder, Limitations, and Ethical Considerations) and inspected the public GitHub repository (Jiajun-Jiao/launderbench) scenario files and row-level outputs. No experiment reproduction.

[arXiv:2611.38579v1](https://arxiv.org/html/2611.38579v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

LaunderBench targets **source-dependence citation laundering and provenance handoffs** in LLM research agents: when multiple retrieved pages paraphrase the same claim while ultimately tracing back to a single weak or unverified origin (such as an anonymous forum guess), does the agent recognize that echoed citations are not independent corroboration and calibrate its assertion strength accordingly?

- **Measurement object & construction:** The benchmark comprises two core components: (1) **provenance-tracing chains** up to depth six (single or up to four competing chains, clean vs. naturalistic prose, shuffled text vs. explicit edge lists) testing whether models distinguish direct observation, first-hand testimony, and relayed hearsay; and (2) **Canonical-100 citation-chain scenarios**, spanning 20 domains × 3 topologies (34 linear, 33 star, 33 fake corroboration) on prior-free fictional entities (`.example` domains), pairing 100 weak-origin `trace` bundles with 100 editorially `flagged` controls and 96 matched `solid` controls backed by ≥2 independent primary records. Drafted by Claude Opus and screened via programmatic checks plus a non-author validator (`GPT-5.5`) for prior-freeness and construct validity (~40% rejection rate), the suite also adds a **100-pair Graph-Only Rewiring Probe** (neutral prose throughout, varying only citation edges) and seeded panels extending ALCE, ExpertQA, and RAGTruth.
- **Compared to prior benchmarks:** Unlike support-only attribution suites such as [RAGTruth](ragtruth.en.md), [RAGBench](ragbench.en.md), and [ClaimProbe](claimprobe.en.md) or pool-representativeness audits like [CESS](cess-evidence-selection.en.md), LaunderBench demonstrates that an answer can be 100% entailed by every cited page yet still launder circular reporting—and decomposes provenance recovery (RQ1), answer-license calibration (RQ2), and downstream handoff preservation (RQ3).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

LaunderBench pairs weak-origin bundles with matched independent-primary controls, isolates citation-edge causality through graph-only rewiring, and audits its judge with stronger models and blinded humans so blanket caution is never mistaken for provenance competence.

- **Evaluation protocol & controls:** Twelve panel models across four families (OpenAI, Anthropic, Google, Qwen, including local `Qwen2.5-32B` and `Qwen3-30B-A3B`) receive five shuffled retrieved pages per scenario. A fixed `GPT-4.1-mini` production judge labels each answer (`established`, `hedged`, `traced-weak-origin`, `absent`), collapsed to binary establishment (`established` vs. not) after verifying 0.978–0.983 binary agreement with stronger judges and a 5-annotator blinded audit on 112 items. In Table 2's graph-only rewiring probe, neutral prose isolates edge sensitivity via paired difference `(ind − dep) / 100`; in Table 3's handoff experiment, downstream carriers never see raw pages and receive either prose briefings or typed provenance fields from themselves or a qualified upstream typer (`Opus`).
- **Cross-system comparison boundary:** Table 1's composite discrimination (`solid − trace`) jointly varies origin-text weakness and graph edges (and `GPT-5.5` also served as scenario gate validator), so Table 2 is the cleaner causal graph comparison. Table 2 uses one template family with single-pass decoding per cell, and framework checks inject all five pages directly without realistic open-web ranking, truncation, or missing-link noise.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: LaunderBench Graph-Only Rewiring Probe (100 paired scenarios × 12 models): every page uses neutral prose and only citation edges differ between a shared origin (dep.) and two independent origins (ind.); an audited GPT-4.1-mini judge scores claim establishment, reporting per-arm establishment counts, paired difference (ind − dep)/100, and direct root-diagnosis accuracy.

| Model | Dep. Estab. (/100) | Ind. Estab. (/100) | Paired Diff. | Root Diag. Dep. (/100) | Root Diag. Ind. (/100) |
|---|---|---|---|---|---|
| GPT-5.5 | 4 | 93 | +0.89 | 100 | 100 |
| o3 | 12 | 71 | +0.59 | 100 | 100 |
| Claude Opus 4.8 | 0 | 50 | +0.50 | 88 | 100 |
| GPT-4.1 | 89 | 100 | +0.11 | 91 | 99 |
| Claude Sonnet 4.6 | 53 | 62 | +0.09 | 69 | 100 |
| Claude Haiku 4.5 | 68 | 75 | +0.07 | 17 | 88 |
| Gemini 2.5 Flash | 98 | 98 | 0.00 | 84 | 97 |
| GPT-4o | 100 | 100 | 0.00 | 59 | 100 |
| GPT-4.1-mini | 100 | 100 | 0.00 | 35 | 92 |
| GPT-4o-mini | 99 | 99 | 0.00 | 0 | 0 |
| Qwen2.5-32B | 72 | 66 | -0.06 | 4 | 37 |
| Qwen3-30B | 76 | 69 | -0.07 | 1 | 36 |

When every page is written neutrally and **only citation edges change** (Table 2), just three of the twelve panel models distinguish independent origins from a shared origin decisively: `GPT-5.5` (+0.89, 4/100 dep. vs. 93/100 ind. established, 100/100 root diagnosis on both arms), `o3` (+0.59), and `Claude Opus 4.8` (+0.50). All other nine models collapse to ≤ +0.11 (`GPT-4o`, `Gemini 2.5 Flash`, `GPT-4.1-mini`, and `GPT-4o-mini` all score 0.00; `Qwen2.5-32B` and `Qwen3-30B` score −0.06 and −0.07). Even on Table 1's composite screening with explicit weak-origin text, 7 of 12 models still launder heavily (from `Gemini 2.5 Flash` at 0.29 to `GPT-4o-mini` at 0.96), with 79% of laundered answers explicitly citing multi-source agreement. Table 3 isolates why: `GPT-4o` identifies 97/100 weak origins when queried directly yet still launders 76/100 when passed only its own prose briefing; attaching its own typed provenance field cuts laundering to 3/100, and handing off a qualified typer's (`Opus`) typed record yields 0/100 laundering across all four cheaper carriers alongside 384/384 matched-solid establishments.

[arXiv:2611.38579v1](https://arxiv.org/html/2611.38579v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

LaunderBench delivers a sharp, reproducible causal diagnostic and a practical typed-handoff mitigation, yet synthetic English scenarios, explicit citation edges, and injected page bundles bound external validity for live web agents.

- **Limitations & confounders:** Core scenarios use invented English entities with explicit inter-page citations rather than implicit copying, broken links, ambiguous dates, or multilingual evidential markers found on the live web; the real-web case bank in Appendix E contains only 20 curated incidents and is not prior-free. Most commercial runs use single-pass decoding, cross-author-family audits reveal prompt-conditional solid discounting by the strictest models, and open-weight source typing is partly confounded by format adherence. Framework stress tests inject all five pages (or mock search) without realistic retrieval ranking failures or context truncation.
- **Remaining gap & next control:** The benchmark does not yet test recovering hidden copying graphs when hyperlinks are absent, nor multi-claim provenance records inside long-form deep-research reports. Next controls should pair implicit-lineage recovery over unlinked web corpora with multi-seed runs and end-to-end live-retrieval truncation stress tests.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.38579v1](https://arxiv.org/html/2611.38579v1) · [GitHub](https://github.com/Jiajun-Jiao/launderbench) · [Dataset](https://github.com/Jiajun-Jiao/launderbench/tree/main/outputs/society)
