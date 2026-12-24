# DocsQA

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-15` · [Original source](https://arxiv.org/html/2612.23599v1)<br>
> **Neo4j-capable · GPT-5.6 Luna — WAC (%): 72.19%** (highest observed agent WAC (all paired 95% CIs vs. Filesystem 71.49% and Hybrid 71.07% span zero; indexed agents save 59.0%–60.5% tokens)); **Dense (all-MiniLM-L6-v2) — Static Recall@10 (%): 62.94%** (best product-scoped static retriever (nDCG@10 0.4044; BM25 46.60%))<br>
> <sub>Tables 1–2: Full DocsQA set of 467 real developer-support questions (4,860 pages across 4 products, 1,926 weighted aspects), comparing 5 static retrievers and 3 shared gpt-5.6-luna agent configurations. <em>No held-out test split; aspect generation, answering, and judging share gpt-5.6-luna, and Neo4j graph expansion activated in only 2/467 episodes.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](docsqa.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/docsqa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-15` |
| **Core Focus** | Links 467 real GitHub Discussions developer-support questions to 4,860 frozen documentation pages across four software products, 601 page labels, and 1,926 weighted answer requirements to decouple page recovery, answer coverage, runtime token cost, and doc sufficiency. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Documents and corpora` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` · `Efficiency and cost` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.23599v1) · [💻 Code](https://github.com/PowderXu/DocsQA) · [📦 Data](https://github.com/PowderXu/docsqa-data) · [📊 Results JSON](../data/results/docsqa.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/5328ca59563bcb698e9b86017e8673830d855929) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [UniCoRn](unicorn.en.md) · [Bright-Pro](bright-pro.en.md) · [Agent Retrieval Bench](agent-retrieval-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/docsqa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/docsqa-light.svg" />
  <img alt="DocsQA primary-track score comparison chart (WAC (%))" src="../assets/charts/docsqa-light.svg" width="100%" />
</picture>

<sub>WAC (%) · 11 recorded entries · 1 backbone model · Best recorded: 72.19% (Neo4j-capable (Hybrid + conditional graph) / GPT-5.6 Luna) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/docsqa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 5 sections, Limitations, and Appendices A–G of the primary paper (covering Table 1 product-scoped static retrieval, Table 2 agent coverage and token usage, Table 3 product breakdown, Table 4 four-product retrieval, Table 5 paired WAC bootstrap intervals, Tables 6–7 per-product results, and Table 8 50-case documentation-sufficiency audit), and verified the official GitHub code and data repositories are accessible online. No independent experiment reproduction.

[arXiv:2612.23599v1](https://arxiv.org/html/2612.23599v1) · [Official code](https://github.com/PowderXu/DocsQA) · [Official data](https://github.com/PowderXu/docsqa-data)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

DocsQA measures **decoupled documentation retrieval, weighted answer-requirement coverage, and runtime token efficiency in developer support**, testing whether agents searching real software documentation can simultaneously locate historical source pages, cover every condition and step required to resolve a user issue, and bound token consumption.

- **Real community issues & fixed weighted aspects:** From 798 public GitHub Discussions with accepted answers linking to product docs, structural validation and standalone reference normalization (requiring coverage and falsification scores >0.90) retain 467 questions anchored to 4,860 frozen documentation pages (31,608 chunks) across GitHub Docs (197 questions / 3,208 pages), Prisma (125 / 685), Supabase (52 / 770), and Tailwind CSS (93 / 197). Normalized historical links yield 601 `question–page` labels (366 single-page, 101 multi-page), while `gpt-5.6-luna` constructs 1,926 fixed importance-weighted answer aspects scored via [Bright-Pro](bright-pro.en.md)'s Weighted Aspect Coverage (`WAC`: 1 full, 0.5 partial, 0 missing/wrong). Separately, three independent reviews audit 50 documentation packages (Table 8) to test whether the labeled pages themselves suffice to answer the question.
- **Compared to prior benchmarks:** Unlike candidate-bounded span extraction in TechQA, conversational multi-turn RAG in [MTRAG-UN](mtrag-un.en.md), or general-knowledge aspect retrieval in [Bright-Pro](bright-pro.en.md), DocsQA pairs real software-support questions and frozen doc snapshots with **static retrieval recovery (Table 1)**, **agent citation recovery vs. requirement coverage (Table 2)**, **runtime token usage**, and a **documentation-sufficiency audit (Table 8)**—showing that high coverage can occur at low labeled-page recall (78.70% WAC at 14.40% citation recall on Prisma) and that 26.0% of labeled doc packages still omit essential steps.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

DocsQA evaluates five static retrievers across two corpus scopes (product-scoped and four-product pooled; 4,670 rankings) and three agent tool configurations sharing `gpt-5.6-luna` across 1,401 first-pass episodes.

- **Static & agent controls:** Static retrievers compare `BM25`, `Dense (all-MiniLM-L6-v2)`, `Hybrid (RRF k=60)`, `Hybrid + reranker (ms-marco-MiniLM-L-6-v2)`, and `Hybrid + native links` (two-hop doc-link expansion) returning top-10 distinct pages. All three agents share `gpt-5.6-luna`, identical question ordering, and a common final-answer schema: `Filesystem` uses local file search/read tools; `Hybrid` uses indexed BM25+Dense RRF followed by reads; `Neo4j-capable` adds conditional graph expansion over native links and KGGen entities. Invalid trajectories (6, 5, and 5 respectively) remain in the 467-question denominator with zero WAC.
- **Anonymous joint judging & inference:** A `gpt-5.6-luna` judge (medium reasoning, 16,384-token budget, no truncation) grades all three answers side-by-side anonymously against the fixed aspect inventory while flagging material unsupported claims or contradictions; paired WAC differences report 10,000-resample question-wise bootstrap 95% intervals (Table 5).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Full DocsQA pool of 467 real GitHub Discussions developer-support questions (4,860 frozen documentation pages, 601 normalized question-page labels, 1,926 fixed weighted aspects), evaluating three agent configurations sharing gpt-5.6-luna (single first-pass run per question, 1,401 episodes total, invalid trajectories scored zero in denominator); reports macro-averaged Weighted Aspect Coverage WAC (%), final-citation Recall@10 (%), mean runtime generation tokens (including cached input, excluding offline indexing and judging), and mean tool calls per question (Appendix G).

| Agent Configuration | WAC (%) | Recall@10 (%) | Mean Tokens | Mean Tool Calls |
|---|---|---|---|---|
| Neo4j-capable (gpt-5.6-luna) | 72.19 | 50.86 | 13,686 | 5.04 |
| Filesystem (gpt-5.6-luna) | 71.49 | 54.58 | 33,394 | 8.21 |
| Hybrid (gpt-5.6-luna) | 71.07 | 47.25 | 13,192 | 5.67 |

Tables 1 and 2 establish that **page recovery, answer coverage, and token cost diverge sharply** in developer support: in product-scoped static retrieval (Table 1), `Dense` (`62.94%` Recall@10, `0.4044` nDCG@10) beats `BM25` (`46.60%` / `0.2913`) by `+16.34 pp`, native-link expansion nudges `Hybrid` from `60.45%` to `62.18%`, and `ms-marco-MiniLM` reranking drops `Hybrid` by `-10.74 pp` to `49.71%` (preserved in four-product search, Table 4). Across agents (Table 2), `WAC` sits tightly between **71.07% and 72.19%**, with every paired 95% bootstrap interval spanning zero (`Neo4j - Filesystem = +0.70 pp [-1.35, +2.80]`, `Hybrid - Filesystem = -0.42 pp [-2.44, +1.62]`, Table 5). Yet indexed search slashes runtime generation tokens by **60.5%** (`Hybrid`: 13,192 vs. `Filesystem`: 33,394) and **59.0%** (`Neo4j-capable`: 13,686) while lowering tool calls from `8.21` to `5.67`/`5.04`, even though `Filesystem` attains the highest final-citation Recall@10 (`54.58%` vs. `47.25%`/`50.86%`). Meanwhile, `23.77%–25.05%` of agent answers still contain material unsupported or contradictory claims, and only **74.0%** (111/150 judgments) of the 50 audited doc packages were rated sufficient (Table 8)—exemplified by Supabase `storage.remove()` docs omitting required DELETE-policy details.

[arXiv:2612.23599v1](https://arxiv.org/html/2612.23599v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

DocsQA transparently decouples source recovery, requirement coverage, token efficiency, and corpus sufficiency, but development-pool leakage risk, single-family self-judging, and near-zero graph activation bound causal claims.

- **Limitations & confounders:** The 467-question pool was inspected during development with no held-out test split; aspect construction, agent generation, and answer judging all share `gpt-5.6-luna`, introducing shared-family bias without human-judge agreement validation; each arm runs once per question and lacks a budget-matched fixed-RAG generation control; `Neo4j-capable` triggered graph expansion in only **2 of 467 episodes** (both Prisma), preventing causal attribution to graph retrieval; reported tokens include cached inputs while omitting offline indexing, graph ingestion, and judging cost; the 50-package sufficiency audit overrepresents multi-page questions and its three reviews were not jointly adjudicated.
- **Remaining gap & next control:** DocsQA covers four English open-source doc sets on one model without version-drift debugging, coupled code-plus-docs troubleshooting, or cross-family judge validation. Next controls should establish a held-out product test split, validate WAC against independent human ratings and cross-family judges, and add a token-matched fixed-RAG answering baseline.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.23599v1](https://arxiv.org/html/2612.23599v1) · [GitHub](https://github.com/PowderXu/DocsQA) · [Data](https://github.com/PowderXu/docsqa-data)
