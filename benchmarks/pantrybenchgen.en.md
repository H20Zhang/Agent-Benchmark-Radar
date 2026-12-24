# PantryBenchGen

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-03` · [Original source](https://arxiv.org/html/2612.04967v1)<br>
> **Raw events · Claude Sonnet 4.5 — Answer Accuracy (%): 63.3** (best overall (Letta 59.8%, Mem0 57.1%)); **SQL agent · Claude Sonnet 4.5 — Reviewed Accuracy (%): 79.8** (best on 247 hand-reviewed items (60.2% overall))<br>
> <sub>Table 4 public DHRD Stockholm panel (1,931 answerable + 225 abstention questions, Claude Sonnet 4.5 reader, 6 memory configurations). <em>Static snapshot without memory updates; multi-LLM judging lacks blind human calibration and the v1 preprint omits a public repo link.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](pantrybenchgen.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/pantrybenchgen.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-03` |
| **Core Focus** | Semantic-axis-constrained consumer memory benchmark generator and DHRD order-history evaluation (1,931 answerable + 225 abstention questions) that audits Vendi diversity, checks axis adherence via Stanza, and scores Raw events, SQL, Letta, and Mem0 directly. |
| **Evaluation Facets** | `Long-term recall` · `Structured memory` · `User state and personalization` · `Databases and tables` · `Offline execution traces` · `Answer quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.04967v1) · [📊 Results JSON](../data/results/pantrybenchgen.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/86baee56a1434d4db1031283aa169ab2c0cfb3d7) |
| **Related Benchmarks** | [HEAMS](heams.en.md) · [EchoMem](echomem.en.md) · [LifeTrail](lifetrail.en.md) · [DC-Bench](dc-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/pantrybenchgen-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/pantrybenchgen-light.svg" />
  <img alt="PantryBenchGen primary-track score comparison chart (Answer Accuracy (%))" src="../assets/charts/pantrybenchgen-light.svg" width="100%" />
</picture>

<sub>Answer Accuracy (%) · 18 recorded entries · 1 backbone model · Best recorded: 63.3% (Raw events / Claude Sonnet 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/pantrybenchgen.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and key Appendices A–H of the primary paper covering contract examples Table 1, generation yield and Vendi diversity Table 2, Stanza syntactic statistics Table 3, DHRD and private memory-system scoring Table 4, benchmark landscape Table 5, and Section 5/Reproducibility boundaries; the preprint describes a public DHRD replication release without an active repository link yet. No independent experiment reproduction.

[arXiv:2612.04967v1](https://arxiv.org/html/2612.04967v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

PantryBenchGen evaluates **consumer long-term memory directly over real transactional order histories under quantitatively audited question diversity**, addressing both downstream agent-harness confounding and diversity collapse in unconstrained LLM benchmark drafting.

- **Five-axis constrained generation & deterministic auditing:** The pipeline operates directly on real structured order logs—evaluated on a private 100-account cohort (36,516 orders) and replicated on the MIT-licensed public Delivery Hero Recommendation Dataset (DHRD) across 100 users (>=20 orders) in each of Stockholm, Singapore, and Taipei. Each question is drafted from specifications constrained across up to five semantic axes (`memory type`, `lookup type`, `verb`, `noun`, `situation`), verified against order evidence by dual LLM judges (turning unsupported drafts into **Abstention** hallucination probes), and deterministically checked with `Stanza` for axis adherence. Diversity is explicitly quantified via embedding Vendi counts (variety), axis-pair coverage, and multi-axis complexity.
- **Compared to prior benchmarks:** Unlike synthetic dialogue benchmarks ([LoCoMo](locomo.en.md), [LongMemEval](longmemeval.en.md), [EchoMem](echomem.en.md)) or commerce benchmarks that conflate memory with end-to-end recommendation harnesses, PantryBenchGen isolates stored memory representations directly on real purchase histories and proves unconstrained LLM question drafting suffers severe diversity collapse (6.3–9.4 Vendi distinct questions per 40 free draws vs. 10.3–16.2 constrained across Claude Opus 5, GPT-5.6, and Gemini 3.5 Flash).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

PantryBenchGen separates generation-side diversity auditing from direct memory-representation scoring on identical real order histories under a shared reader LLM.

- **Public DHRD evaluation protocol:** On the public DHRD Stockholm corpus (1,931 answerable and 225 unanswerable questions authored with `Claude Opus 5`, including 247 and 6 hand-reviewed questions), all six memory approaches share `Claude Sonnet 4.5` as the reader: `Raw events`, `SQL agent` (querying raw rows), `Letta`, `Mem0`, `Mem0 steered`, and `Mem0 retrieval`. On the private cohort (1,911 answerable, 307 unanswerable), `GPT-5.6` reads `Raw orders` and three internal memory systems A/B/C (alone and combined with raw orders).
- **Multi-axis diagnostic breakdown:** Table 4 reports Answer accuracy with 95% CIs, hand-reviewed accuracy, Abstention accuracy, >=4-axis complex items, Temporal and Aggregate slices, store/context token budgets, latency, unique wins, and pairwise wins—exposing how lossy memory compression trades away temporal and aggregate fidelity.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4 (Public DHRD Stockholm panel): 1,931 answerable and 225 unanswerable questions (247 and 6 hand-reviewed) generated from real Delivery Hero order histories, scored with a shared Claude Sonnet 4.5 reader across 6 memory configurations on Answer (%), Reviewed (%), Abstain (%), >=4 axes (%), Temporal (%), Aggregate (%), and Context size (k tokens).

| Memory Approach (DHRD Stockholm) | Answer (%) | Reviewed (%) | Abstain (%) | >=4 Axes (%) | Temporal (%) | Aggregate (%) | Context (k tok) |
|---|---|---|---|---|---|---|---|
| Raw events | 63.3 | 71.7 | 93.8 | 59 | 53 | 66 | 3.1 |
| SQL agent | 60.2 | 79.8 | 88.0 | 57 | 55 | 73 | 5.0 |
| Letta | 59.8 | 68.8 | 95.6 | 55 | 48 | 64 | 4.0 |
| Mem0 | 57.1 | 61.1 | 95.1 | 54 | 45 | 63 | 3.8 |
| Mem0 steered | 41.8 | 40.5 | 95.6 | 37 | 29 | 47 | 4.1 |
| Mem0 retrieval | 40.0 | 41.3 | 98.2 | 42 | 22 | 40 | 2.1 |

Across the public DHRD Stockholm order histories, lossy memory compression consistently trails raw data access: `Raw events` leads overall Answer accuracy at **63.3%** (95% CI [61.0, 65.7]), followed by `SQL agent` (**60.2%**) and `Letta` (**59.8%**), while `Mem0` scores **57.1%** and `Mem0 steered` (41.8%) / `Mem0 retrieval` (40.0%) collapse on Temporal (22%–29%) and Aggregate (40%–47%) queries (even as conservative refusal gives `Mem0 retrieval` the top 98.2% Abstention score). On the 247 hand-reviewed answerable questions, `SQL agent` takes the lead at **79.8%** vs. `Raw events` (71.7%) and `Letta` (68.8%), underscoring exact structured aggregation over transactional logs. The private cohort mirrors this gap: standalone compressed systems A/B/C score 54.5% / 19.9% / 14.6% versus `Raw orders` at 66.5%, with `System A + orders` edging up to 67.8% only at 138.2k context tokens and 52.8% abstention.

[arXiv:2612.04967v1](https://arxiv.org/html/2612.04967v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

PantryBenchGen brings real transactional logs and measurable question diversity to consumer memory evaluation, yet static snapshot querying, uncalibrated multi-LLM judging, and an unlinked code release constrain immediate external reuse.

- **Limitations & confounders:** Section 5 explicitly cautions that two LLM judges determine gold evidence support and a third grades answers, while humans reviewed only 253 Stockholm items without a blinded judge-vs-human audit—so reported DHRD accuracies serve as single-run diagnostics rather than a certified leaderboard. Public DHRD lacks 8 of the private cohort's 24 behavioral fields and contains ~23× fewer rows per account; the private cohort can never be externally reproduced for privacy reasons; and although the reproducibility statement describes releasing the DHRD replication code and corpus, no public repository URL is linked in the v1 preprint yet.
- **Remaining gap & next control:** Fixed-snapshot QA tests static memory recall and aggregation without testing dynamic preference updates, selective forgetting, or conflicting order corrections over time. Next controls should verify the public DHRD artifact release URL, run blinded human adjudication of judge accuracy, and add longitudinal streaming update splits.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.04967v1](https://arxiv.org/html/2612.04967v1)
