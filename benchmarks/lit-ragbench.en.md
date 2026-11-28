# LIT-RAGBench: remove the retriever and test whether the generator can use RAG context

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2025-10-22` · [Original source](https://arxiv.org/abs/2603.06198)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](lit-ragbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/lit-ragbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2025-10-22†` |
| **Core Focus** | Isolates RAG generator behavior on supplied contexts covering Logic, Integration, Table, Reasoning, and Abstention capabilities in Japanese and English. |
| **Evaluation Facets** | `Reasoning-intensive retrieval` · `Databases and tables` · `Code and research workspaces` · `Deterministic metric` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2603.06198) · [💻 Code](https://github.com/Koki-Itai/LIT-RAGBench) · [📦 Data](https://huggingface.co/datasets/neoai-inc/LIT-RAGBench) · [📊 Results JSON](../data/results/lit-ragbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/27b75e7545e0addc766dd10464b1350846f4188d) |
| **Related Benchmarks** | [Bright-Pro](bright-pro.en.md) · [LoHoSearch](lohosearch.en.md) · [MC-Search](mc-search.en.md) · [GISA](gisa.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lit-ragbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lit-ragbench-light.svg" />
  <img alt="LIT-RAGBench primary-track score comparison chart (Abstention accuracy)" src="../assets/charts/lit-ragbench-light.svg" width="100%" />
</picture>

<sub>Abstention accuracy · 5 recorded entries · 3 backbone models · Best recorded: 0.967 (Direct · Claude Sonnet 4) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/lit-ragbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** Main Sections 1–7, dataset example, results, and limitations (no separate appendix; prompts reside in the repository and were not audited); Figure 3 and Table 2 visually checked on page 7.
- **Primary source:** [arXiv 2603.06198v1 — arXiv v1, 2026-03-06; PDF marked LREC 2026](https://arxiv.org/pdf/2603.06198v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Like RGB, LIT-RAGBench controls supplied evidence, adding fictional scenarios, logic, tables, and gold-deletion variants to stress reader reasoning and abstention.
- **Measurement shift:** Removing the retriever isolates generator reading failures but cannot rank end-to-end search systems.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

LIT-RAGBench isolates generator context consumption, compound reasoning, and abstention calibration as its core measurement object.

- **Measurement object & construction:** Three native Japanese authors craft fictional company, product, and persona scenarios aided by GPT-5 and independently reviewed by two contributors: 54 main tasks cover integration, reasoning, logic, and tables (42 compound, 12 single-capability).
- **Abstention variants & translation:** Deleting gold chunks yields 54 insufficient-evidence items, plus three conflicting-evidence and three incomplete-chunk items (114 per language); English is translated by GPT-5 with human curation noted in the abstract.
- **Input format:** Models receive at least eight shuffled relevant/distractor chunks (~512 tokens each) and must answer strictly from context or abstain when evidence is lacking.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 2 and 3 requires pinning the judge snapshot, decoding rules, overlapping category denominators, and unresolved overall aggregation.

- **Evaluation protocol & versions:** `GPT-4.1-2025-04-14` assigns binary semantic-consistency scores without a dataset-specific human-agreement study; tabulated models are `GPT-5-2025-08-07`, `o4-mini-2025-04-16`, and `Claude-Sonnet-4-2025-05-14`.
- **Decoding & category overlaps:** Configurable models use temperature 0 and `top_p = 1`, while reasoning models use max generation length. Compound tasks count in both categories; `Main` averages the four main categories, abstention covers 60 items, and over-abstention covers 54 answerable main items.
- **Aggregation note:** Because the stated overall formula disagrees with Figure 3, this note prioritizes identifiable category scores.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Correct abstention versus over-abstention

All values use a 0–1 scale. Main averages four overlapping categories across fifty-four main tasks; abstention uses sixty tasks and over-abstention fifty-four, with GPT-4.1 judging.

| English model | Main mean | Abstention accuracy | Over-abstention |
|---|---|---|---|
| Claude-Sonnet-4 | 0.65 | 0.967 | 0.37 |
| o4-mini | 0.839 | 0.9 | 0.074 |
| GPT-5 | 0.828 | 0.933 | 0.093 |

Source: Tables 2–3 · [Paper](https://arxiv.org/pdf/2603.06198v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Language differences for the same model

On a 0–1 scale, with 114 tasks per language; reasoning/table scores use their overlapping category subsets and over-abstention fifty-four tasks. English translates the same scenarios rather than an independently sampled benchmark.

| Claude-Sonnet-4 language | Reasoning accuracy | Table accuracy | Over-abstention |
|---|---|---|---|
| Japanese | 0.783 | 0.677 | 0.148 |
| English | 0.565 | 0.516 | 0.37 |

Source: Tables 2–3 · [Paper](https://arxiv.org/pdf/2603.06198v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Read abstention alongside over-refusal:** `Claude-Sonnet-4` hits 0.967 English abstention accuracy yet over-abstains on 0.370 of answerable main items (Main 0.650), whereas `o4-mini` pairs 0.900 abstention with 0.074 over-abstention and 0.839 Main, separating caution from usefulness.
- **Language shifts & scope boundary:** The same `Claude-Sonnet-4` shifts from 0.148 over-abstention in Japanese to 0.370 in English; the benchmark does not test retrieval ranking, tool selection, or multi-turn agentic search.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Scale is small and imbalanced, with 54 insufficient-evidence tasks derived from the same 54 scenarios rather than 114 independent situations; fictional entities do not remove language or synthesis bias; overlapping labels preclude single-factor category attribution; and single shuffling does not guarantee position invariance.
- **Source discrepancies:** Section 5.2 defines overall as a five-category mean, yet Table 2 Japanese GPT-5 averages ~0.862 vs. Figure 3's 0.872; Section 5.3 cites Qwen Thinking 0.821 (actually Table 2 Japanese Main) while Figure 3 plots 0.840 JA / 0.859 EN; abstention sub-shares (34.6/1.9/1.9%) are not fractions of 114 unique tasks; and contradictory/incomplete-chunk sets have only three items per language.
- **Remaining gap & next control:** Reproducible aggregation, judge validation, and real-retrieval coupling remain unmeasured; next, publish exact aggregation code, run multi-seed chunk-order repeats and human judge audits, expand conflict/chunking sets, and compare generators on shared retrieved contexts.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [rgb](rgb.en.md) · [t2-ragbench](t2-ragbench.en.md)
