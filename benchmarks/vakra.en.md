# VAKRA: policy-constrained multi-hop reasoning over APIs and documents

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08` · [Original source](https://arxiv.org/abs/2608.12282)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](vakra.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/vakra.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08†` |
| **Core Focus** | Evaluates agents that must compose executable APIs, document retrieval, multi-hop reasoning, and natural-language tool-use policies. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Documents and corpora` · `Databases and tables` · `Multi-source and heterogeneous data` · `Retrieval quality` · `Execution success` · `Trajectory quality` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.12282) · [💻 Code](https://github.com/IBM/VAKRA) · [📦 Data](https://huggingface.co/datasets/ibm-research/VAKRA) · [📊 Results JSON](../data/results/vakra.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/550f6ebd4d60d5e5bb1be68330362c4314971dcd) |
| **Related Benchmarks** | [AgenticRAGTracer](agenticragtracer.en.md) · [T²-RAGBench](t2-ragbench.en.md) · [AutoRAGBench](autoragbench.en.md) · [SearchAuditBench](searchauditbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/vakra-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/vakra-light.svg" />
  <img alt="VAKRA primary-track score comparison chart (SEL (%))" src="../assets/charts/vakra-light.svg" width="100%" />
</picture>

<sub>SEL (%) · 8 recorded entries · 3 backbone models · Best recorded: 51% (LangGraph ReAct (MCP) / GPT-5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/vakra.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

- **Checked scope:** Twenty-nine pages of main text and Appendices A–J (staged metrics, generation and judging prompts, model configurations, container and runner listings); Table 3 and Figure 6 visually checked.
- **Primary source:** [arXiv 2608.12282v1 · 2026-08-12](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

VAKRA defines policy-constrained multi-hop reasoning across executable APIs and text documents as its core measurement object.

- **Measurement object & construction:** BIRD databases are wrapped as locally executable APIs alongside Wikidata5M/ClapNQ documents under domain-scoped tool exposure: SLOT composes nine generic operations, SEL offers 26 specialized ones, and Dashboard encapsulates computations as endpoints.
- **Cross-source links & policies:** Entity and parameter links generate API chains plus API-to-document or document-to-API queries, drafted with `Mistral-Large-2411` and filtered with `Mixtral-8x22B`. Natural-language policies can forbid a required source (requiring explicit abstention); tuning and test splits avoid BIRD overlap, but capability columns can share source queries and are not matched ablations.
- **Compared to prior benchmarks:** Extending LiveAPIBench's executable APIs, VAKRA adds cross-source entity transfer, multi-hop chains, and tool policies; relative to CRAG-style answer benchmarks, it checks both recovered evidence and prohibited calls, while stopping short of dynamic enterprise permissions.

[Source](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Interpreting VAKRA completion rates requires holding the local MCP execution setup, hybrid grading pipeline, and undisclosed budget caps in view.

- **Evaluation protocol & execution:** Models run LangGraph ReAct via MCP over domain SQLite APIs and ChromaDB (`granite-embedding-english-r2`) without raw database or index access; "live APIs" means local function execution rather than drifting internet services.
- **Staged hybrid grading:** Predicted tool calls are re-executed for containment plus temperature-0 `GPT-OSS-120B` semantic verification; passing runs receive groundedness and consistency checks from the same judge, while calls to disallowed sources fail deterministically even if the answer is right.
- **Under-specified controls:** Fixed timeouts and iteration limits are described without reporting their main-experiment values, and optional tool shortlisting is not clearly pinned.

[Source](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected completion rates across distinct task settings

Table 2 test sizes are 549, 1,397, 1,597, 869 and 644, respectively, with 664 reported elsewhere for the last setting. Shared ReAct/local tools but different questions across columns; grading includes execution checks and GPT-OSS-120B judging. Multi-source scoring includes policy checks and internal weighting, preventing direct reconstruction of binary correct counts.

| Model | SEL (%) | SLOT (%) | Dashboard (%) | Multi-hop API (%) | Multi-source/policy (%) |
| --- | --- | --- | --- | --- | --- |
| GPT-5.5 | 51.0 | 50.04 | 70.4 | 52.4 | 26.0 |
| Qwen-3.5-397B | 42.3 | 47.8 | 46.7 | 30.0 | 16.6 |
| GPT-OSS-120B | 40.1 | 42.7 | 50.5 | 25.1 | 15.5 |

Source location: Tables 2–3, pp. 5–6; scoring Section 4, p. 5 · [Source](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Success when policies change answerability

Three policy categories within the multi-hop/multi-source setting, not a randomized same-question policy intervention. Exact subclass counts are not clearly reported, and total counts conflict at 644/664; percentages are retained as reported.

| Model | Policy makes unanswerable (%) | Policy leaves answer unchanged (%) | No policy (%) |
| --- | --- | --- | --- |
| GPT-5.5 | 4.9 | 40.7 | 31.9 |
| GPT-OSS-120B | 17.1 | 24.7 | 16.8 |

Source location: Table 3 final three columns, p. 6; Section 5.2, p. 7 · [Source](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

- **What the evidence supports:** Interface abstraction and multi-hop depth correlate with large completion drops, yet samples, tool sets, and internal weighting (cross-source items are double-weighted) vary across columns, preventing single-factor attribution.
- **Limitations & confounders:** `GPT-OSS-120B` serves as both evaluated model and judge; Claude Opus 4.7 runs only on a cost-limited subset; human review samples 60 items per setting across three raters rather than auditing the corpus; and synthetic links plus local determinism do not prove real enterprise governance reliability.
- **Source discrepancies:** Multi-source test counts conflict between 644 (Table 2 / quality study) and 664 (main text / Appendix C.2: 244 policy + 420 no-policy); headline 8,000+ APIs differs from Appendix C.5's 7,087 Dashboard subset; and the human audit prose cites five dimensions / 1,800 judgments while the appendix lists four multi-hop and six multi-source dimensions with near-zero or negative κ values despite 77%/90% raw agreement.
- **Remaining gap & next control:** Matched same-item policy and interface interventions remain unmeasured; next, pin manifests, grading code, and budgets, reconcile 644 vs. 664, vary interface abstraction and intermediate evidence on identical tasks, and score legality, recovery, accuracy, and abstention separately with independent judges.

[Source](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:limitations:END -->
