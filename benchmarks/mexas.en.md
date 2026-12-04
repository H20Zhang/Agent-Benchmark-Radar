# MExAS

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2611.41869v1)<br>
> **Claude Code · Claude Opus 5.5 — MExAS Overall F1: 64.4%** (highest overall F1 across 100 runs (81.9% recall)); **Codex · GPT-6-Astra — MExAS Overall F1: 61.0%** (highest precision (65.0%))<br>
> <sub>Table 12: all 10 MExAS tasks × 10 random 50% corpora (100 isolated sandbox runs per agent) at extra-high reasoning; reports macro-averaged F1 (%) alongside the 100-document no-retrieval control. <em>Claude Code and Codex differ in harness and cost ($317.17 vs. $35.58–$172.90), and ~58.5% of audited false positives stem from upstream dataset label noise.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mexas.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mexas.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Evaluates exhaustive agentic search across 10 corpora in fact-checking, programming, law, and medicine where agents must recover every qualifying document rather than a single answer. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Reliability and robustness` · `Documents and corpora` · `Code and research workspaces` · `Retrieval quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.41869v1) · [📦 Data](https://huggingface.co/datasets/CogComp/MExAS) · [📊 Results JSON](../data/results/mexas.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/7c4f3a9a5ce0fa50198e2230d35e25ebb36c329d) |
| **Related Benchmarks** | [Agent Retrieval Bench](agent-retrieval-bench.en.md) · [UniCoRn](unicorn.en.md) · [LeakDojo](leakdojo.en.md) · [MERRIN](merrin.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mexas-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mexas-light.svg" />
  <img alt="MExAS primary-track score comparison chart (MExAS Average F1 (%))" src="../assets/charts/mexas-light.svg" width="100%" />
</picture>

<sub>MExAS Average F1 (%) · 3 recorded entries · 3 backbone models · Best recorded: 64.4% (Claude Code / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mexas.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary task formulation, 10-corpus Table 1, main results Table 12, cost comparison Table 2, false-positive error analysis Table 11, and Limitations section, and verified the public Hugging Face dataset link. No experiment reproduction.

[arXiv:2611.41869v1](https://arxiv.org/html/2611.41869v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

MExAS makes **exhaustive agentic search** an explicit evaluation object: instead of finding one answer or ranking a top-k shortlist, agents must identify *every* qualifying document across large-scale multi-domain corpora.

- **Measurement object & construction:** The benchmark spans 10 exhaustive search tasks across four domains—fact-checking (NLI 290,956 docs / 15.5M tokens, HoVer 7,248 docs, FEVEROUS 50,505 docs), programming (Codeforces + CodeNet 6,109 docs), law (CaseHOLD 50,579 docs, CLERC 60,139 docs, CUAD 8,306 docs), and medicine (Evidence Inference 2.0 8,162 docs / 52.3M tokens, MedQA+ 4,676 docs, BioDEX 7,108 docs)—with target prevalence of 3.7%–8.4%. Agents receive a local `pages/` corpus and must write the full set of matching record IDs to `answer.txt`.
- **Compared to prior benchmarks:** BrowseComp, BrowseComp-Plus, and BRIGHT test single-answer discovery or shallow top-k ranking, leaving set-complete recall unmeasured even though missing one relevant precedent or adverse-event study can be decisive in law or medicine. MExAS pairs corpus search with a **100-document balanced no-retrieval control** per task (1,000 docs total) to separate per-document classification competence from corpus-scale exhaustive search.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All runs execute in an isolated offline sandbox with shell and code-execution access and deterministic set-level Precision, Recall, and F1 scoring, eliminating LLM-judge variance.

- **Evaluation protocol & controls:** For each of the 10 tasks, agents run on 10 randomly sampled 50% corpora (100 runs per agent) at extra-high reasoning effort, alongside the 100-document no-retrieval control.
- **Cross-system comparison boundary:** GPT-6.1-Sol and GPT-6-Astra use OpenAI's Codex harness, whereas Claude Opus 5.5 uses Claude Code (with sub-agents restricted to Haiku 5.5 for budget control). Table 2 shows nearly a 9x cost gap across the 50% sample—from $35.58 (GPT-6.1-Sol, 752 calls) and $172.90 (GPT-6-Astra) to $317.17 (Claude Opus 5.5, 15,286 calls)—while a simple exhaustive baseline (`GPT-6-Luna Exa.`) spends just $29.07 to reach 80.8% recall.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 12: all 10 MExAS tasks × 10 random 50% corpora (100 isolated offline sandbox runs per agent) at extra-high reasoning with local shell/code execution and no internet access; reports macro-averaged Precision (P), Recall (R), F1 (%), and 100-doc no-retrieval F1 (%).

| Agent / Model | Harness | MExAS P (%) | MExAS R (%) | MExAS F1 (%) | 100-doc F1 (%) |
|---|---|---|---|---|---|
| Claude Code · Claude Opus 5.5 | Claude Code | 60.9 | 81.9 | 64.4 | 94.0 |
| Codex · GPT-6-Astra | Codex | 65.0 | 69.6 | 61.0 | 92.9 |
| Codex · GPT-6.1-Sol | Codex | 64.9 | 62.8 | 56.4 | 92.9 |

All three frontier agents score 92.9%–94.0% F1 on the 100-document no-retrieval control, yet drop sharply to 56.4%–64.4% F1 under full corpus search, isolating exhaustive retrieval—not document classification—as the bottleneck. Qualitative trajectory audits further show that Codex agents rarely warn users of possible incompleteness even after inspecting under 50% of the corpus.

[arXiv:2611.41869v1](https://arxiv.org/html/2611.41869v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

MExAS exposes critical gaps in set-complete recall and incompleteness calibration, but absolute precision scores cannot be taken at face value without accounting for upstream label noise and harness differences.

- **Limitations & confounders:** Because MExAS reuses annotations from existing datasets, Table 11's manual audit of 100 random false positives per task finds an average 58.5% upstream dataset error rate (95% on HoVer, 80% on Codeforces+CodeNet), systematically understating precision. Main results cover only three proprietary agents across unmatched Codex vs. Claude Code harnesses and dollar budgets, and n-gram overlap coverage metrics may overestimate actual document reading.
- **Remaining gap & next control:** Static offline text folders leave live APIs, rate limits, and open-weight agent baselines unmeasured. Next controls should benchmark open and closed backbones under one shared harness with matched cost caps and release audited clean-label subsets for high-noise tasks.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.41869v1](https://arxiv.org/html/2611.41869v1) · [Hugging Face Dataset](https://huggingface.co/datasets/CogComp/MExAS)
