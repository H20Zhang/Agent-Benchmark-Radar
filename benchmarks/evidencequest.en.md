# EvidenceQuest

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-10` · [Original source](https://arxiv.org/html/2612.16826v1)<br>
> **smolagents local snapshot · Qwen3.8-27B — Answer Accuracy (%): 99.2%** (tied #1 & best open-weight (Pass^3 99.2%, closed-book 0.0%)); **smolagents local snapshot · DeepSeek-V4.1-Flash — Answer Accuracy (%): 99.2%** (tied #1 API model (Pass^3 97.5%, closed-book 0.8%))<br>
> <sub>Table 2: EvidenceQuest 120 tasks x 3 attempts (8,977-item frozen local snapshot, smolagents 20-step harness, deterministic numeric grader) across 26 models. <em>Saturated at 99.2% for frontier models and limited to 120 pt-BR numeric tasks on one smolagents scaffold, though sharply diagnostic for small/open models and live-search confounding.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](evidencequest.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/evidencequest.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-10` |
| **Core Focus** | Evaluates tool-using web retrieval agents on 120 woven Brazilian Portuguese multi-hop numeric tasks served from a frozen 8,977-item offline 7-tool snapshot and graded deterministically without an LLM judge (99.0% human audit agreement). |
| **Evaluation Facets** | `Reasoning-intensive retrieval` · `Iterative agentic search` · `Corpus state and feedback` · `Reliability and robustness` · `Web and live search` · `Multi-source and heterogeneous data` · `Answer quality` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.16826v1) · [💻 Code](https://github.com/Polygl0t/EvidenceQuest) · [📦 Data](https://huggingface.co/datasets/Polygl0t/EvidenceQuest) · [📊 Results JSON](../data/results/evidencequest.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/a7e38153eb66b73c4cde5e7ae528525c7408425c) |
| **Related Benchmarks** | [MERRIN](merrin.en.md) · [GISA](gisa.en.md) · [MC-Search](mc-search.en.md) · [DeepResearch Bench II](deepresearch-bench-ii.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/evidencequest-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/evidencequest-light.svg" />
  <img alt="EvidenceQuest primary-track score comparison chart (Answer Accuracy (%))" src="../assets/charts/evidencequest-light.svg" width="100%" />
</picture>

<sub>Answer Accuracy (%) · 52 recorded entries · 12 backbone models · Best recorded: 99.2% (smolagents local snapshot / DeepSeek-V4.1-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/evidencequest.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 5 main sections, Limitations, Ethics Statement, and key appendix details covering the four benchmark criteria, 16-benchmark Table 1 comparison, Task Weaving construction, 300-sample human grader audit and 350-case synthetic probe, 8,977-item frozen offline snapshot protocol, 26-model main Table 2, 13-model closed-book study, 10-model live-vs-local study, and 13-pair reasoning on/off ablation, and verified the public GitHub repository and Hugging Face dataset are accessible online. No independent experiment reproduction.

[arXiv:2612.16826v1](https://arxiv.org/html/2612.16826v1) · [Official code & snapshot harness](https://github.com/Polygl0t/EvidenceQuest) · [Official HF dataset](https://huggingface.co/datasets/Polygl0t/EvidenceQuest)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

EvidenceQuest measures **reproducible, capability-isolated web-agent evidence retrieval and multi-hop synthesis**, explicitly engineered to disentangle genuine tool-using competence from parametric fact recall, LLM-judge drift, unvalidated graders, and live search-API outages.

- **Measurement object & Task Weaving:** The suite consists of **120 Brazilian Portuguese (pt-BR) multi-hop numeric tasks** woven from four public archival sources—Brazilian statistics agency IBGE (62% of source entries), Portuguese Wikipedia (30%), Crossref (8%), and arXiv (<1%). Under three invariants (evidence first, chain rather than single-page lookup, and per-hop provenance of 2–8 URLs withheld from the agent), tasks span six families: three single-value identification chains (person's birthplace A, landmark municipality B, table-ranking top C) and three multi-operand arithmetic compositions (population/area D, bibliographic fields E, municipal GDP components F). Candidate tasks are iteratively closed-book probed on DeepSeek-V4.1-Flash (at least two attempts) and rebuilt under 12 hardness rules whenever leaked. Every answer is constrained to a single integer or float scored by a pure-function, typed deterministic grader (pt-BR normalization, no substring matching, rejecting multi-number responses) with zero LLM judging.
- **Compared to prior benchmarks:** Table 1 audits 16 recent benchmarks—including [GAIA](gaia.en.md), [BrowseComp](browsecomp.en.md), [EvoBrowseComp](evobrowsecomp.en.md), [DeepResearch Bench](deepresearch-bench.en.md), [DeepResearch Bench II](deepresearch-bench-ii.en.md), and [CompareDR](comparedr.en.md)—against four criteria (capability isolation, evaluation verifiability, grader reliability, environmental reproducibility). Whereas prior live-web suites rely on fluctuating search APIs and uncalibrated LLM judges—and even [BrowseComp-Plus](browsecomp-plus.en.md) freezes only the text retrieval corpus—EvidenceQuest freezes the entire 7-tool retrieval stack into a versioned 8,977-item offline mock server while independently auditing grader false-accept and false-reject rates.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

EvidenceQuest benchmarks 26 models over 3 attempts per task in the frozen snapshot using one code-acting harness and deterministic grader, paired with dedicated closed-book, live-vs-local, and reasoning on/off studies.

- **Evaluation protocol & controls:** All 26 models (21 open-weight `0.5B–35B` models including 5 Portuguese-adapted lines, plus 5 API models across 4 providers) run inside a `smolagents` code-acting loop (20-step cap, planning step, oldest-first context trimming with memory offload and file spill) exposing 7 retrieval tools (`web_search`, `visit_webpage`, `wikipedia_search`, `arxiv_search`, `crossref_search`, `ibge_municipios`, `ibge_dados`) and 3 storage-read tools. In local mode, a mock API server answers every tool deterministically from the 8,977-item snapshot (gold pages, 5–10 near-miss confounders per source, and full IBGE tables for 5,570 municipalities) using canonical key lookup and fixed-tokenizer BM25. Ten open-weight models replay identical tool sequences across all 3 attempts on 85%–100% of tasks (`120/120` for `Qwen3.8-27B` and `Qwen3.5-4B`).
- **Grader audit & paired controls:** Double-blind human review of 300 balanced open-model answers (inter-reviewer Gwet's AC1 = `0.997`) upholds **99.0%** of grader verdicts (`297/300`, 95% Wilson CI `0.971–0.997`; `0/150` false rejects; 3 false accepts traced to a fixed harness bug). A 350-case synthetic stress probe confirms `0.94` sensitivity and `0.98` specificity for numeric types. Across 13 models without retrieval tools (1,560 closed-book attempts), pooled accuracy is **2.7%** (max `13.3%` for `GPT-6.1-Sol`; 8 models score `0%`), while 67% of attempts stating they lacked access still fabricated numeric answers. Across 10 paired live-vs-local runs, accuracies correlate at `r = 0.99` (exact `56.8%` match on the 5 healthy live runs), but 5 of 10 live runs suffered search degradation (1,097 timeouts, 1,015 empty lists, and one silent failure returning 94% irrelevant pages that drove a model to `0/120` live vs. `11.7%` local), costing one model up to **15.0 pp**.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: EvidenceQuest frozen local snapshot (8,977 items, built 2026-11-06), 120 Brazilian Portuguese multi-hop woven tasks x 3 attempts (9,360 runs total) under the unified smolagents code-acting harness (20-step cap, planning step, 7 retrieval tools) and typed deterministic numeric grader without an LLM judge; table highlights 14 representative models spanning all 6 bootstrap performance tiers (all 26 models are recorded in the structured results JSON), all metrics in %.

| Model | Acc. (%) | P@3 (%) | P^3 (%) | CB (%) |
|---|---|---|---|---|
| DeepSeek-V4.1-Flash | 99.2 | 100.0 | 97.5 | 0.8 |
| Qwen3.8-27B | 99.2 | 99.2 | 99.2 | 0.0 |
| GLM-5.3-Flash | 97.2 | 100.0 | 92.5 | — |
| GPT-6-Luna | 94.7 | 100.0 | 85.0 | 12.5 |
| Qwen3.6-35B-A3B | 94.2 | 94.2 | 94.2 | 0.0 |
| Mistral-Small-1126 | 81.4 | 90.8 | 68.3 | 0.0 |
| Qwen3.5-4B | 78.3 | 78.3 | 78.3 | 0.0 |
| Tucano3-35B-A3B-Think | 76.7 | 77.5 | 75.8 | — |
| S5-Nano | 75.0 | 76.7 | 74.2 | — |
| Tucano3-35B-A3B-Instruct | 67.5 | 68.3 | 66.7 | — |
| GPT-5.4-Nano | 53.6 | 86.7 | 22.5 | 0.0 |
| LFM2.5-24B-A2B | 48.6 | 49.2 | 48.3 | 0.0 |
| Qwen3-4B | 33.6 | 38.3 | 28.3 | 0.0 |
| Gemma-3-Gaia-PT-BR-4B | 0.0 | 0.0 | 0.0 | — |

Across all 26 models (`0.0%` to `99.2%`), paired task bootstrap separates 293 of 325 model pairs (90%) into 6 tiers: (1) open-weight `Qwen3.8-27B` (`99.2%`, `P^3 = 99.2%`) ties frontier API `DeepSeek-V4.1-Flash` (`99.2%`, `P^3 = 97.5%`), demonstrating frontier saturation; (2) capability and reliability diverge sharply—`GPT-5.4-Nano` achieves `86.7%` `P@3` yet only `22.5%` `P^3`; (3) at 4B scale, general multilingual `Qwen3.5-4B` (`78.3%`) far outperforms Portuguese-adapted models (`lumi-4B` `15.8%`, `Gemma-3-Gaia-PT-BR-4B` `0.0%`), proving language adaptation alone does not confer agentic retrieval competence; and (4) across 13 reasoning on/off pairs (§4.4), enabling reasoning drops pooled hybrid-model accuracy from `47.1%` to `39.8%` (`-7.3` pp, `p < 1e-8`) due to exhausted step budgets or unparsed action blocks while inflating runtime 6.4× (40h to 256h) and output tokens 7×.

[arXiv:2612.16826v1](https://arxiv.org/html/2612.16826v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

EvidenceQuest sets a high methodological bar for reproducible, judge-free web-agent evaluation, but top-end saturation, numeric-only outputs, and narrow domain/language scope bound its ongoing headroom for frontier models.

- **Limitations & confounders:** Five models already exceed `94%` and two reach `99.2%`, leaving little headroom among frontier models even though small/mid-size open systems remain cleanly resolved. The 120 tasks are solely in pt-BR and heavily concentrated in Brazilian IBGE statistics (`±9` pp single-run CIs at 50%), with integer/float outputs that cannot evaluate free-text synthesis, entity lists, or GUI browsing. The closed local snapshot never returns empty search lists and slightly favors structured tool use over open web snippets. The closed-book study ran on the pre-hardening revision due to compute budget constraints, all main runs share one `smolagents` code-acting scaffold with a 20-step cap, and the reasoning ablation targets small/mid-sized open models rather than frontier tunable-budget reasoners.
- **Remaining gap & next control:** The current release lacks an unsaturated high-hop/multi-operand frontier split, multilingual domain breadth, and non-numeric canonical-form tasks. Next controls should weave deeper multi-source expression chains for v2, rerun closed-book leakage checks on the final task file, and compare code-acting against native JSON tool-calling harnesses at matched token budgets.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16826v1](https://arxiv.org/html/2612.16826v1) · [GitHub](https://github.com/Polygl0t/EvidenceQuest) · [Hugging Face](https://huggingface.co/datasets/Polygl0t/EvidenceQuest)
