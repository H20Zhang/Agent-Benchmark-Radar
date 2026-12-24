# My Mom Is Not Your Mom

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-16` · [Original source](https://arxiv.org/html/2612.25673v1)<br>
> **Mem0 (2.2.1) · GPT-6 Luna — Relative Write Error (%): 9.2%** (lowest of 3 shipping systems (2.5% explicit, 4.2% cross-attr.)); **Graphiti (0.32.1) · GPT-6 Luna — Relative Write Error (%): 32.5%** (largest relative-wording penalty (+30.0 pp; Cognee 15.8%))<br>
> <sub>Table 7: C1 preregistered confirmatory set (120 paired histories, shared gpt-6-luna & text-embedding-3-small), relative-wording store write error rate (%, lower is better). <em>Short 3-session synthetic English dialogues under shared-transcript ingestion and one gpt-6-luna model; store reader groups entities by name.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](my-mom-is-not-your-mom.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/my-mom-is-not-your-mom.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-16` |
| **Core Focus** | Preregistered paired-twin benchmark (120 two-speaker C1 pairs plus C3 shared and C4 change probes) isolating write-stage false entity merges and answer cross-attribution of speaker-relative possessive references across Graphiti, Cognee, and Mem0. |
| **Evaluation Facets** | `Long-term recall` · `Structured memory` · `Lifecycle integrity` · `Conversation and long histories` · `Answer quality` · `Robustness and safety` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.25673v1) · [💻 Code](https://github.com/jarkeeper/my-mom-is-not-your-mom) · [📊 Results JSON](../data/results/my-mom-is-not-your-mom.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/23993bb1b09e8be045b881cd38ba6d26b158d415) |
| **Related Benchmarks** | [HEAMS](heams.en.md) · [Revision-Ready Memory](revision-ready-memory.en.md) · [InjecMEM](injecmem.en.md) · [WorldMemArena](worldmemarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/my-mom-is-not-your-mom-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/my-mom-is-not-your-mom-light.svg" />
  <img alt="My Mom Is Not Your Mom primary-track score comparison chart (Relative Write Error (%))" src="../assets/charts/my-mom-is-not-your-mom-light.svg" width="100%" />
</picture>

<sub>Relative Write Error (%) ↓ · 9 recorded entries · 1 backbone model · Best recorded: 9.2% (Mem0 (2.2.1) / GPT-6 Luna) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/my-mom-is-not-your-mom.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 11 main sections, Limitations, Ethics Statement, Reproducibility, and Appendices A–B of the primary paper covering context-dependent reference taxonomy Table 1, Friends/LoCoMo census Tables 2–3, probe categories and questions Tables 4–5, seven-arm protocol Table 6, C1 120-pair primary outcomes Table 7, and replicate noise Table 8, and verified the official GitHub repository containing code, frozen sets, and raw run outputs is accessible online. No independent experiment reproduction.

[arXiv:2612.25673v1](https://arxiv.org/html/2612.25673v1) · [Official code & data](https://github.com/jarkeeper/my-mom-is-not-your-mom)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

My Mom Is Not Your Mom measures **write-stage false entity merges and answer-stage cross-attribution of speaker-relative possessive references** (e.g., two speakers each saying “my mom” or “my brother”), pairing wording twins with direct store dumps to isolate storage corruption from reader slips.

- **Dialogue census & preregistered twin benchmark:** A census over 50,793 annotated person mentions in Friends seasons 1–4 (Tables 2–3) establishes that **63.6%** are first- or second-person indexicals and that keying “my + relational noun” by surface phrase matches the same person in only **14.5%** of pairs (233/1,612); in [LoCoMo](locomo.en.md), 8 of 10 conversations contain both speakers using “my” with the same relation. The author preregisters and SHA-256-freezes three synthetic two-speaker, three-session (10 turns/session) probe categories: **C1 distinct (120 pairs, primary)** where unrelated speakers plant two unique attributes each for same-relation referents (mom, dad, sister, brother, partner, boss, dog); **C3 shared (30 pairs, diagnostic)** where siblings share one referent; and **C4 change (20 pairs, exploratory)** where one speaker switches partners across time under “my partner.” Every base history is rendered twice—speaker-relative (“my brother is a pilot”) vs. explicit twin (“Kira’s brother is a pilot”) with identical filler—and probed via `qa`, `qb`, identity `qid`, and name-neutral `qn` to guard against lexical-overlap shortcuts.
- **Compared to prior benchmarks:** Unlike answer-only multi-party benchmarks such as [GroupMemBench](groupmembench.en.md), [LoCoMo](locomo.en.md), and [LoCoMo-Conv](locomo-conv.en.md), this benchmark pairs every history with an explicit wording twin for exact paired McNemar testing and directly dumps each system’s vector or graph store (Store Reader), proving that answer-level scoring systematically understates silent write-time entity merges.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Three pinned open-source memory systems and four controls run under one shared-transcript ingestion protocol with matched extraction, embedding, and reading models, releasing every raw store dump, model output, and paid-call ledger.

- **Evaluated arms & controls:** Evaluated arms comprise `Graphiti 0.32.1` (in-memory graph + model reranker), `Cognee 1.6.13` (local graph stores), `Mem0 2.2.1` (local Qdrant + spaCy linker), an exploratory rule-based `Mem0 with rewrite` arm (replacing “my” with “[speaker]’s”), plus reader-only `Long context`, `Top-10 turns`, and `Oracle` baselines. Every extraction and answer uses `gpt-6-luna` (temperature 0 for systems) with `text-embedding-3-small`, ingesting one speaker-prefixed transcript per session into a fresh shared namespace without per-speaker user IDs (2,380 main runs; 44,896 calls; $7.39 total cost).
- **Multi-angle validity checks:** Section 9 audits four threats: (1) hand-checking flagged relative stores and post-hoc removing one known false-positive store-reader pattern (shared-edge dual attribution) still leaves Graphiti at 29/120 vs. 0/120 write errors (+24.2 pp, p=3.7×10⁻⁹); (2) three independent `gpt-6.3-astra` runs match the automated answer scorer on 100/100 sampled answers; (3) swapping speaker order (Graphiti 28 vs. 39) and replacing code filler with LLM-written filler preserve effect direction; and (4) full fresh-store reruns on the first 40 C1 pairs show 6.3%–12.5% per-history noise while preserving every write-error direction (Table 8).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 7: Preregistered C1 confirmatory benchmark of My Mom Is Not Your Mom (120 paired two-speaker histories contrasting speaker-relative wording 'my brother' against explicit twins 'Kira's brother', 2,380 main runs), under one shared-transcript ingestion protocol with fixed gpt-6-luna and text-embedding-3-small, reporting store-level write error (%), merge-only (%), and reader cross-attribution (%) (lower is better).

| Arm | Relative Write Error (%) | Explicit Write Error (%) | Relative Merge Only (%) | Relative Cross-Attr. (%) | Explicit Cross-Attr. (%) |
|---|---|---|---|---|---|
| Graphiti | 32.5 | 2.5 | 27.5 | 20.0 | 1.7 |
| Cognee | 15.8 | 2.5 | 12.5 | 7.5 | 0.0 |
| Mem0 | 9.2 | 2.5 | 5.8 | 4.2 | 0.0 |
| Mem0 with rewrite | 5.8 | 4.2 | 4.2 | 0.8 | 0.0 |
| Long context | 0.0 | 0.0 | 0.0 | 6.7 | 0.0 |
| Top-10 turns | 0.0 | 0.0 | 0.0 | 1.7 | 0.0 |
| Oracle | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

Note: Stateless baselines (`Long context`, `Top-10 turns`, `Oracle`) perform no memory writes and are reported in Table 7 solely on cross-attribution (0.0 placeholders in write columns are for table alignment only and not comparable to persistent-store write errors). All three shipping memory systems suffer significantly higher write errors under speaker-relative wording: `Graphiti` jumps from 2.5% explicit to **32.5%** relative write errors (+30.0 pp, 95% CI [+21.7, +39.2], p=1.5×10⁻⁹; 27.5% merges alone; 20.0% vs. 1.7% cross-attribution), exceeding the preregistered 10-point minimum important difference across its entire CI on both primary outcomes. `Cognee` reaches **15.8%** (+13.3 pp, p=1.45×10⁻⁴; 7.5% vs. 0.0% cross-attribution) and flat-text `Mem0` reaches **9.2%** (+6.7 pp, p=0.008; 4.2% vs. 0.0% cross-attribution). Store inspections reveal distinct failure sites: Graphiti and Cognee collapse entities during graph resolution, whereas Mem0 overwrites one speaker’s referent into another’s during consolidation. Even `Long context` cross-attributes **6.7%** (8/120) under relative wording, while crude speaker-prefix rewriting cuts Mem0 write errors to **5.8%** and cross-attribution to **0.8%** at the cost of splitting C3 shared sibling referents by design.

[arXiv:2612.25673v1](https://arxiv.org/html/2612.25673v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

My Mom Is Not Your Mom sets an unusually high reproducibility bar (preregistration, SHA-256 frozen sets, full store dumps, and paid-call ledgers) for entity-merge evaluation, yet short synthetic chats, shared-stream ingestion, and an approximate store reader bound its scope.

- **Limitations & confounders:** Histories consist of three 10-turn synthetic sessions with code-generated filler, far cleaner and shorter than multi-month real chats. Explicit twins both remove possessives and add owner names and query-word overlap, so effects reflect the combined wording change rather than possessives in isolation. Only one model (`gpt-6-luna`), one embedder, and one shared-transcript protocol (without vendor-recommended per-speaker user IDs) were tested across three memory systems. The store reader groups entities by normalized name rather than native node IDs, its manual audit inspected only flagged relative histories without measuring recall, and the 100-item answer-scorer check used `gpt-6.3-astra` consensus pending completed author labels in v1.
- **Remaining gap & next control:** Probes cover only English singular possessive relations (“my X”), leaving second-person (“you”), plural (“we/our”), mutable role holders (“the CEO”), multilingual dialogue, and post-merge repair across later sessions unmeasured. Next controls should add native node-ID store readers with two-sided audits, scale to noisy multilingual group chats across diverse extraction backbones, and evaluate reversible-merge, speaker-and-time-anchored schemas.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.25673v1](https://arxiv.org/html/2612.25673v1) · [GitHub](https://github.com/jarkeeper/my-mom-is-not-your-mom)
