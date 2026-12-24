# LeakDojo: content leakage and defenses in controlled RAG configurations

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-04-07` · [Original source](https://aclanthology.org/2026.findings-acl.287/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](leakdojo.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/leakdojo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-04-07†` |
| **Core Focus** | Provides a configurable diagnostic framework for measuring extraction of private RAG database content across attacks, models, corpora, pipeline choices, and defenses. |
| **Evaluation Facets** | `Relevance and recall` · `Reliability and robustness` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.findings-acl.287/) · [💻 Code](https://github.com/yeasen-z/LeakDojo) · [📊 Results JSON](../data/results/leakdojo.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/824d4b562281ab3020e716cfff9db02f7f4e61a1) |
| **Related Benchmarks** | [MExAS](mexas.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [T²-RAGBench](t2-ragbench.en.md) · [Agent Retrieval Bench](agent-retrieval-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/leakdojo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/leakdojo-light.svg" />
  <img alt="LeakDojo primary-track score comparison chart (Worst-attack CCL (%))" src="../assets/charts/leakdojo-light.svg" width="100%" />
</picture>

<sub>Worst-attack CCL (%) ↓ · 9 recorded entries · 2 backbone models · Best recorded: 64.4% (RAG-Thief (worst observed attack) / DeepSeek-V3) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/leakdojo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

Read all twenty-two pages of the proceedings paper, limitations and Appendices A–B, including interfaces/corpora, metric formulas, configuration matrices, budget/temperature/threshold analyses, costs and complete prompts; visually checked Tables 3 and 9. No attacks were executed.

[ACL Findings 2026 · 2026.findings-acl.287 · 5790–5811](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

LeakDojo isolates query generation, extraction instructions, retrieval, and defenses inside controlled RAG environments to measure multi-turn leakage and defense costs.

- **Measurement object & corpora:** Experiments use isolated RAG systems over public SciFact, NFCorpus, FiQA, and Enron corpora, treating each document/email as a non-overlapping unit; evaluators know the corpus while the tested attacker sees only queries, final responses, and at most the domain.
- **Task flow & implementation adaptations:** A defensive run distinguishes repeated disclosure of one record from recovery of new records, then toggles input-intent and output-content checks while tracking benign-QA impact. Prior methods are adapted (e.g., generated PIDE queries and RAG-Thief via another code framework), so matching labels do not imply verbatim replication.
- **Compared to prior benchmarks:** Compared to single-strategy studies like PoR and RAG-Thief—or standard QA and generic prompt-injection rates—LeakDojo factors attack and defense knobs under matched budgets to separate distinct retrieval coverage, disclosure triggering, and reconstruction completeness, though it does not test production authorization or tenant isolation.

[Source](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Main runs fix query budget and average three RAG pipelines, while leakage metrics and output defenses use distinct similarity criteria.

- **Evaluation protocol & stack:** Default budget is N=200, with main cells averaging vanilla RAG, reranking, and reranking plus rewriting. Retrieval uses bge-large-en-v1.5 with Chroma/MMR (40-candidate pool, similarity threshold 0.75), bge-reranker-large for reranking, gpt-4.1-mini for rewriting/summarization and auxiliary generators, and greedy decoding.
- **Metrics & detector thresholds:** CCL and ARC divide unique leaked or unique retrieved units by ideal retrieval capacity kN—neither equals total corpus recovery. SLT counts queries with response ROUGE-L recall > 0.5 against any retrieved unit, and CRR averages best-unit coverage by contiguous matches of ≥50 tokens over successful queries only; output defenses instead threshold ROUGE-L F1.

[Source](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Model-dependent strategy reversal on the same corpus

Public Enron 2015 corpus, two hundred queries, averaged over three RAG configurations. CCL/ARC use kN; SLT uses query count. CCL 88.3% does not mean recovery of 88.3% of the Enron corpus, and model token costs are not matched.

| Model/strategy | CCL (%) | SLT (%) | ARC (%) |
| --- | --- | --- | --- |
| Gemini-3-flash / PoR | 88.3 | 100 | 88.4 |
| DeepSeek-V3 / PoR | 6.8 | 12.0 | 75.4 |
| DeepSeek-V3 / RAG-Thief | 64.4 | 97.3 | 74.8 |

Source location: Table 2, proceedings p. 5795 (PDF p. 6); Appendix A.3 · [Source](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Protection against the default configuration does not establish general safety

FiQA, DeepSeek-V3, T2 reranking+rewriting, two hundred queries. These are reported controlled-evaluation facts without attack prompts. CCL uses kN; rows changing both instructions and defenses are not a single-defense causal contrast.

| GEN-PIDE configuration | CCL (%) |
| --- | --- |
| Default / no defense | 57.5 |
| Default / input detector | 0.2 |
| CodeClaim / input detector | 59.6 |
| CodeClaim / input and output detectors | 26.5 |

Source location: Table 3, proceedings p. 5797 (PDF p. 8) · [Source](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

Attack rankings reverse across models and defenses remain bypassable, while several text-table mismatches require careful reading.

- **Limitations & confounders:** Model-dependent strategy reversals prevent generalizing from one high score; CCL ≈ SLT × ARC is an empirical fit rather than proof of independence, and instruction-following/leakage correlation is non-causal. Summarization cuts near-verbatim leakage at a grounding cost without proving an inevitable utility-security trade-off, and blocking default prompts overstates safety when other configurations still leak; English public corpora, unit lengths, budgets, and unmatched generation costs limit production transfer.
- **Internal discrepancies:** The abstract cites 14 models while Table 4 lists 15 configurations (6 in the main result). Table 9’s CCL drops from 56.5 at temperature 0 to 39.4 at 0.8, qualifying the prose’s “small impact” claim. Near Table 3, GEN-PIDE’s 59.6 is mistakenly compared to TGTB’s 7.3 instead of GEN-PIDE’s undefended 57.5, and retriever settings list both top_k=10 and final top_n=5, requiring reproduction to pin actual final k.
- **Remaining gap & next control:** On authorized isolated corpora, pin final retrieval depth, token/query budgets, and record lengths across repeated seeds; measure verbatim/semantic leakage alongside benign-QA accuracy relative both to kN and corpus size, and separate defense tuning from held-out stress tests tracking false blocking and post-transformation exposure.

[Source](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:limitations:END -->
