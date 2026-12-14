# τ-Knowledge: Evaluating Conversational Agents over Unstructured Knowledge

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-03-04` · [Original source](https://arxiv.org/html/2603.04370v1)<br>
> **GPT-5.2 (High) + Terminal — pass^1 (non-gold): 25.52%** (best non-gold retrieval (pass^4=9.28%)); **Claude-4.5-Opus (High) + Gold — pass^1 (Gold oracle): 39.69%** (Gold oracle ceiling (pass^4=26.80%))<br>
> <sub>Tables 2 & 10, all 97 τ-Banking tasks (698 unstructured KB docs, 51 discoverable tools, 4 trials/task, GPT-5.2 low user simulator, deterministic DB state grading). <em>Single 97-task synthetic fintech domain with a fixed GPT-5.2 low user simulator; even Gold oracle documents top out below 40%, showing multi-document policy reasoning remains unsolved.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](tau-knowledge.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/tau-knowledge.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-03-04` |
| **Core Focus** | Sierra and Princeton's 2026 τ-bench successor (τ-Banking: 97 tasks, 698 unstructured KB documents, 51 documentation-gated discoverable tools) evaluating live user-agent coordination over dense/sparse retrieval, terminal search, and deterministic database state updates. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Multi-step API composition` · `Conversation and long histories` · `Documents and corpora` · `Databases and tables` · `Retrieval quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2603.04370v1) · [💻 Code](https://github.com/sierra-research/tau2-bench/tree/dev/tau3) · [📊 Results JSON](../data/results/tau-knowledge.json) · [📚 Citations: 82](https://www.semanticscholar.org/paper/be2f934cc7e60b4a5a4695fc338ddafe428d56a7) |
| **Related Benchmarks** | [τ²-Bench](tau2-bench.en.md) · [Context2Agent Bench](context2agent-bench.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) · [τ-bench](tau-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tau-knowledge-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tau-knowledge-light.svg" />
  <img alt="τ-Knowledge primary-track score comparison chart (pass^1 (%, Terminal))" src="../assets/charts/tau-knowledge-light.svg" width="100%" />
</picture>

<sub>pass^1 (%, Terminal) · 20 recorded entries · 7 backbone models · Best recorded: 25.52% (Terminal Search (High) / GPT-5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/tau-knowledge.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, structured-to-unstructured KB pipeline, discoverable-tool formulation, experimental setup, Tables 1–13, and error analysis; verified the official Sierra tau3 branch repository responds online. No experiment reproduction.

[arXiv:2603.04370v1](https://arxiv.org/html/2603.04370v1) · [Official code (tau3 branch)](https://github.com/sierra-research/tau2-bench/tree/dev/tau3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

τ-Knowledge (Sierra & Princeton, the 2026 evolution of τ-bench and τ²-bench) shifts conversational tool-agent evaluation from pre-loaded policy prompts and fixed tool lists to live retrieval over large unstructured enterprise knowledge bases where even tool signatures must be discovered from documentation.

- **τ-Banking & documentation-gated discoverable tools:** Built via a five-stage structured-to-unstructured pipeline and independent two-reviewer audits, τ-Banking comprises 698 interconnected documents (194,562 tokens across 71 topics and 21 fintech product categories) and 97 customer-support tasks (averaging 18.6 required gold documents and 9.52 tool calls, up to 33). Beyond 14 permanent tools, 51 state-changing operations exist only as signatures inside KB articles and must be invoked via `call_discoverable_tool(name, kwargs)`, binding knowledge retrieval directly to persistent database transitions.
- **Retrieval-agnostic evaluation & flow-based user simulation:** The harness tests dense embeddings (`text-embedding-3-large`, `Qwen3-embedding-8B`), sparse BM25, sandboxed Unix terminal search (`grep`/`find`/`cat`), full-KB long context, and a Gold oracle document ceiling. A flow-based user simulator reacts conditionally to agent actions without leaking hidden future states, and deterministic terminal database checks compute exact `pass^k` (`k=1..4`).
- **Compared to prior benchmarks:** Unlike standalone retrieval benchmarks (BEIR, BRIGHT) or prior τ-bench / τ²-bench releases that supply rules and tools up front, τ-Knowledge unifies unstructured search, runtime tool discovery, multi-document policy reasoning, and repeated-trial reliability under one deterministic database state verifier.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Main experiments evaluate six frontier model configurations (`GPT-5.2 High/None`, `Claude-4.5-Opus High`, `Claude-4.5-Sonnet High`, `Gemini-3-Pro High`, `Gemini-3-Flash High`, plus `GPT-4.1`/`GPT-4o` in Table 12) across five retrieval modes (Gold, `text-embedding-3-large`, `Qwen3-emb-8b`, BM25, Terminal; plus No Knowledge and full-KB Long Context in Table 6), holding the user simulator fixed at `GPT-5.2 (low reasoning)`.

- **Retrieval controls & overflow handling:** Dense/sparse modes expose `KB_search` (top-k=10; Tables 3–5 show rerankers, extra grep, and varying k yield no significant `pass^1` gains), while Terminal exports all 698 articles as files inside a sandboxed shell. Context overflow evicts the oldest 25% of retrieval outputs (triggered in only 1–3% of GPT-5.2 High runs).
- **Reliability & efficiency accounting:** Each task runs 4 independent trials to compute `pass^1`–`pass^4` alongside paired bootstrap significance tests (Tables 7–9), gold document recall, per-task dollar cost, and turn/total wall-clock latency (Tables 10–11).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 2 & 10: Main pass^1 (%) across all 97 τ-Banking tasks (4 trials/task, GPT-5.2 low user simulator, deterministic DB state grading) across Terminal search, dense/sparse retrieval, and Gold oracle documents.

| System / Model | Terminal pass^1 (%) | Qwen3-emb-8b pass^1 (%) | BM25 pass^1 (%) | Gold Ceiling pass^1 (%) |
|---|---|---|---|---|
| GPT-5.2 (High) | 25.52 | 24.74 | 24.48 | 32.73 |
| Claude-4.5-Opus (High) | 24.74 | 19.59 | 17.78 | 39.69 |
| Claude-4.5-Sonnet (High) | 22.42 | 17.78 | 16.75 | 33.76 |
| Gemini-3-Flash (High) | 20.62 | 18.56 | 18.56 | 36.34 |
| Gemini-3-Pro (High) | 15.72 | 12.89 | 13.66 | 33.25 |
| GPT-5.2 (None) | 11.60 | 12.37 | 9.54 | 15.72 |

Source: [Table 2; Tables 6, 10, 11, and 12](https://arxiv.org/html/2603.04370v1).

- **What the comparison supports:** τ-Knowledge sits squarely in the unsolved Frontier tier (<30%): across all non-gold settings, the best `pass^1` is just **25.52%** (`GPT-5.2 High + Terminal`), followed by `Claude-4.5-Opus High + Terminal` (24.74%), whereas No Knowledge collapses to 0.77%–2.32% and dumping the entire ~200K corpus into Long Context reaches only 8.76%–11.86% (Table 6). Repeated reliability drops sharply to at most 13.40% `pass^4` (`GPT-5.2 High + Qwen3-emb-8b`, Table 10). Even with Gold documents handed directly in context, `Claude-4.5-Opus High` peaks at 39.69% `pass^1` (26.80% `pass^4`), proving multi-document policy synthesis and state tracking remain unsolved beyond retrieval.
- **Search paradigm & latency tradeoffs:** Freeform Terminal search (19.20% avg) significantly beats dense and BM25 retrieval (16.88%–17.11%, `p <= 0.013`)—but only for high-reasoning models, not non-reasoning GPT-5.2 or GPT-4o. Efficiency diverges drastically (Table 11): `GPT-5.2 High + Terminal` takes 1,567.8 s/task (187.3 s median turn, $2.15/task) versus 177.1 s/task (21.1 s median turn, $4.36/task) for `Claude-4.5-Opus High` at nearly identical accuracy.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores evaluate conversational knowledge retrieval and discoverable tool use inside one 97-task synthetic fintech domain, and do not generalize automatically to messy multi-department corporate wikis or diverse industries.

- **Limitations & confounders:** First, τ-Banking has 97 tasks in a single vertical (>1 pp per task). Second, the 698-document KB is expanded via LLMs from structured product tables (despite human refinement and dual-reviewer audits), which may carry cleaner phrasing than real legacy enterprise documentation. Third, fixing `GPT-5.2 (low)` as the sole user simulator introduces potential simulator bias and same-family affinity. Fourth, the 25%-oldest-output eviction rule mildly penalizes search-heavy trajectories.
- **Remaining gap & next control:** Future extensions should add multi-domain unstructured KBs, audit cross-family user simulator swaps, and evaluate late-2026 reasoning/agent models under matched latency and token budgets.
<!-- EVIDENCE:limitations:END -->
