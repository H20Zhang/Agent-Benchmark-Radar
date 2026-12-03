# Agent Retrieval Bench: Coding agents must find the right context before writing the patch

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-07-27` · [Original source](https://arxiv.org/abs/2607.24882)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](agent-retrieval-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/agent-retrieval-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-07-27†` |
| **Core Focus** | File-level context-acquisition benchmark for coding agents, where relevance is defined by the repository context an agent needs next rather than direct query–file semantic similarity. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Reliability and robustness` · `Documents and corpora` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` · `Efficiency and cost` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2607.24882) · [💻 Code](https://github.com/eyuansu62/agent-retrieval-bench) · [📊 Results JSON](../data/results/agent-retrieval-bench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/5768d95e0c95f00e94bda9d434eca2f1dc0f0714) |
| **Related Benchmarks** | [MERRIN](merrin.en.md) · [LeakDojo](leakdojo.en.md) · [MC-Search](mc-search.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agent-retrieval-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agent-retrieval-bench-light.svg" />
  <img alt="Agent Retrieval Bench primary-track score comparison chart (Repository macro Recall@20)" src="../assets/charts/agent-retrieval-bench-light.svg" width="100%" />
</picture>

<sub>Repository macro Recall@20 · 10 recorded entries · Best recorded: 0.6344 Recall@20 (Qwen3-Embedding-4B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/agent-retrieval-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–13, all retrieval, budget, selective, trajectory and seed-intervention analyses; appendices inspected: A–E, repository counts, every sample example, checkpoint revisions/tokenizer caveat and closed-tool results. Not performed: No repository/artifact rerun or independent semantic label audit

[arXiv v1, 2026-07-27](https://arxiv.org/pdf/2607.24882v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to RepoBench’s context-conditioned completion and SWE-bench’s end-to-end repair, this benchmark isolates workflow-signal-to-next-file retrieval with token budgets and natural no-gold abstention—separating file discovery, line localization, and repair without substituting file scores for test passes.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

Agent Retrieval Bench isolates which repository files a coding agent should inspect next before writing a patch across four workflow signals plus two abstention controls.

- **Measurement object & composition:** Across 25 repositories, 427 samples cover 106 implementation-to-test, 80 review-to-additional-context, 101 failure-trace-to-root-cause, and 58 anchored-edit-to-ripple cases, alongside 50 naturally externally resolved no-gold items and 32 wrong-repository controls.
- **Sanitization & snapshots:** Positives freeze pre-resolution base commits, exclude already-given files from targets, and strip exact gold paths, final patches, and fix hashes. Samples span 271 snapshots (308 across 29 repos, ~392K files and 7.92M chunks in the reusable manifest), with each query searching its own snapshot; workflow evidence supports labels without exhausting all helpful files.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Static retrieval, budget-constrained packing, abstention calibration, and the seed pilot each carry specific constraints required for reproduction.

- **Evaluation protocol & static retrieval:** SentenceTransformers embeddings run L2-normalized cosine retrieval without model-recommended query prompts, scoring files by maximum chunk score across all candidates (40,960 tokens for Qwen4B/8B; 32,768 for Jina/Nomic/pplx, with pplx omitting `fix_mistral_regex` and marked provisional). BCY greedily packs ranked files using a regex code tokenizer—counting path headers and prefix-truncating the boundary—where a single gold content token counts as exposure (not model tokens or comprehension).
- **Splits, abstention & seed pilot:** Static main results use 345 positives while trajectories/fusion/spans use 287; abstention calibrates thresholds via repo-grouped 5-fold CV maximizing balanced accuracy. The 45-query seed pilot fixes Codex GPT-5.5 (16 calls, 20 turns, 8,000 post-seed tokens, 1,200/file, 3 final files) with one trajectory per query/arm and no recorded temperature or seed.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Rankings change with budget and repository weighting

345 positives across twenty-five repositories, all values zero-to-one. Recall covers gold files, MRR uses first-gold rank and BCY counts file exposure within eight thousand regex tokens. Repository macro first averages within repositories, then weights them equally.

| Retriever | Weighted Recall@20 | Weighted MRR | BCY@8k | Repository macro Recall@20 |
|---|---|---|---|---|
| Qwen3-Embedding-4B | 0.6306 | 0.2379 | 0.3409 | 0.6344 |
| Qwen3-Embedding-8B | 0.7029 | 0.2336 | 0.3732 | 0.6193 |
| RepoMap | 0.6333 | 0.2158 | 0.3788 | 0.4619 |

Source: Tables 4–5 · [Paper](https://arxiv.org/pdf/2607.24882v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Negative abstention result on natural no-gold cases

345 positives plus fifty natural no-gold cases, rebuilding five folds after excluding thirty-two wrong-repository controls. Zero-to-one rates; success means correct no-gold abstention or an accepted positive with any gold in top twenty, not gold-file recall.

| Ranker | Positive pass rate | No-gold abstention | Selective success@20 | Always-retrieve success |
|---|---|---|---|---|
| Lexical | 0.423 | 0.58 | 0.294 | 0.499 |
| Jina-0.5B | 0.377 | 0.94 | 0.334 | 0.489 |
| BM25 | 0.188 | 0.98 | 0.22 | 0.463 |

Source: Table 19, natural-only rows · [Paper](https://arxiv.org/pdf/2607.24882v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Context-seed pilot with fixed tools

Forty-five queries, fifteen per task, one Codex GPT-5.5 trajectory per query/arm. F1 is zero-to-one; other values are query means. Post-seed tokens exclude preload and are not total tokens. The agent submits three files without editing or testing.

| Seed arm | Final File F1 | Tool calls | Post-seed tokens | Seed tokens |
|---|---|---|---|---|
| No seed | 0.3222 | 3.71 | 2137.3 | 0 |
| Random non-gold | 0.3437 | 8.49 | 3681.7 | 2427.8 |
| RRF | 0.3967 | 5.42 | 1856.7 | 3298.8 |
| Oracle gold | 0.6337 | 4.18 | 1736.4 | 1781.3 |

Source: Table 16 · [Paper](https://arxiv.org/pdf/2607.24882v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Rankings shift with repository weighting, threshold abstention fails on natural no-gold items, and seed gains must account for preload budgets.

- **Weighting & abstention:** Qwen8B leads sample-weighted Recall@20 (0.7029), but equal weighting across 25 repos flips the lead to Qwen4B (0.6344 vs. 0.6193). Recalibrated solely on natural no-gold cases, every threshold ranker trails always-retrieve, so easy wrong-repo controls must not mask calibration failure.
- **Seed pilot bounds:** RRF seeds raise File F1 and cut post-seed reads relative to random context, yet total reads must add preloaded seed tokens; single trajectories per arm cannot verify small gaps statistically or establish repair gains.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Repository skew, coarse file-level granularity, and minor label/budget inconsistencies limit transfer.

- **Limitations & confounders:** Purposive sampling puts 25.5% of positives in Gin, zero hygiene violations cover only listed shortcuts rather than contamination or exhaustive gold, and results lack repeat intervals and model-specific prompts. File hits remain far from edit lines (median evidence is 4.7% of file length), PES is an upper-bound proxy rather than causal savings, and post-hoc prefixes are not low-budget reruns.
- **Artifact & metric caveats:** Appendix B’s comment2context sample lists `tokio/src/sync/mpsc/chan.rs` as both required gold and negative distractor (needs artifact check); sanitization prose omits that `edit2ripple` intentionally keeps anchor diffs; Table 12’s span check uses legacy 8,000-char packing rather than regex-token BCY; pplx stays provisional and high-budget BCY points may be lower bounds.
- **Remaining gap & next control:** Run executable repair tasks with fixed model, tools, total tokens, and sampling across paired random, retrieval, and oracle seeds, reporting test pass rates alongside file and span localization.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [BEIR](beir.en.md) · [The Recall Trap](recall-trap.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md)
