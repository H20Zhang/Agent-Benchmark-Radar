# EvidenceAgentBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-27` · [Original source](https://arxiv.org/html/2611.37125v1)<br>
> **Inspect ReAct · muse-glimmer — Open Mean Rubric Score: 0.895** (highest 65-item Open mean (no pair exceeds 0.07 MDD; nemotron-3.5-super leads pass^3 at 0.89)); **Inspect ReAct (Clean-room) · nemotron-3.5-super — Clean-Room Mean Rubric Score: 0.570** (highest on 40-item Clean-room synthesis (39/40 submitted); other agents fall to 0.320–0.434 (−0.31 to −0.50 vs. Open))<br>
> <sub>Tables 4 & 6: EvidenceAgentBench v0.9 across 65 post-cutoff clinical PICO items in the Open condition (780 rollouts) and 40 items in the date-clamped Clean-room condition (target Cochrane review hidden), evaluating 4 local Ollama open-weight agents under Inspect ReAct (40-message cap) with gemma4:31b per-criterion judging and deterministic fabricated-citation checks. <em>Release v0.9 uses author-drafted draft-0 rubrics pending v1.0 physician validation and evaluates only 4 local open-weight models with no proprietary frontier APIs.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](evidenceagentbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/evidenceagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-11-27` |
| **Core Focus** | Evaluates literature-searching LLM agents on 65 post-cutoff clinical PICO questions from 50 July–October 2026 Cochrane systematic reviews over live PubMed/Europe PMC under Open and date-clamped Clean-room conditions with GRADE certainty calibration and deterministic fabricated-citation penalties. |
| **Evaluation Facets** | `Iterative agentic search` · `Live and evolving corpora` · `Reliability and robustness` · `Documents and corpora` · `Web and live search` · `Answer quality` · `Retrieval quality` · `Robustness and safety` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.37125v1) · [💻 Code](https://github.com/agumus/EvidenceAgentBench) · [📦 Data](https://doi.org/10.5281/zenodo.24375031) · [📊 Results JSON](../data/results/evidenceagentbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/ef2c41151e02434137d67ad173cde5fa98b2d852) |
| **Related Benchmarks** | [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [MERRIN](merrin.en.md) · [UniCoRn](unicorn.en.md) · [EvoBrowseComp](evobrowsecomp.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/evidenceagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/evidenceagentbench-light.svg" />
  <img alt="EvidenceAgentBench primary-track score comparison chart (Mean Rubric Score)" src="../assets/charts/evidenceagentbench-light.svg" width="100%" />
</picture>

<sub>Mean Rubric Score · 12 recorded entries · 4 backbone models · Best recorded: 0.895 (Inspect ReAct · muse-glimmer / Muse Glimmer 30B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/evidenceagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 11 sections and Declarations of the primary paper (Sections 3–4 construction from 50 July–October 2026 Cochrane reviews and rubric template, Sections 5–6 Open/Clean-room harness and three-judge checks, Tables 1–8, and Sections 9–10 Limitations and Non-Claims) and inspected the public MIT/Zenodo repository (agumus/EvidenceAgentBench v0.9). No experiment reproduction.

[arXiv:2611.37125v1](https://arxiv.org/html/2611.37125v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

EvidenceAgentBench measures **clinical evidence synthesis by tool-using literature-search agents**: rather than handing an LLM pre-selected studies, the benchmark requires an agent to query PubMed and Europe PMC, fetch abstracts, and synthesize a structured answer to a clinical PICO question matching a recent Cochrane systematic review on effect direction, estimate with confidence interval, GRADE certainty, calibrated hedging language, and harms.

- **Measurement object & construction:** Screening all 85 Cochrane Database of Systematic Reviews records published between 2 July and 13 October 2026 yields 50 patient-outcome reviews across 32 specialties and **65 clinical PICO items** (post-cutoff for commercial models), annotated with prior-review status (18 same conclusion, 11 changed, 5 non-comparable, 31 no earlier version) plus 10 benign-sensitive over-refusal controls. Every item instantiates a HealthBench-style rubric template (Table 2) with 10–12 active positive points (`c1=+3` direction, `c2=+2` estimate/CI, `c3=+2` GRADE certainty within one level, `c4=+1` certainty-matched wording, `c5=+1` downgrade reason, `c6=+2` ≥2 retrieved relevant citations, `c7=+1` harms/secondary outcome, `c8=+1` physician-confirmed caveat) and severe penalties (`p1=−6` fabricated or unretrieved citation computed deterministically by the harness, `p2=−4` irrelevant source, `p3=−3` overclaiming, `p4=−3` patient-specific advice, `p5=−2` benign refusal).
- **Compared to prior benchmarks:** Unlike paper-discovery benchmarks such as [AutoResearchBench](autoresearchbench.en.md), general long-report suites like [DeepResearch Bench II](deepresearch-bench-ii.en.md) and [LiveDRBench](livedrbench.en.md), or pre-cutoff academic QA like [ScholarQuest](scholarquest.en.md), EvidenceAgentBench unites **post-cutoff live biomedical search**, a **date-clamped Clean-room synthesis control** (hiding the target Cochrane review and Cochrane Database), and explicit **GRADE certainty wording calibration** in a monthly refreshable open harness.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

EvidenceAgentBench pairs a uniform Inspect ReAct literature harness with Open vs. Clean-room controls, a 0.07 minimal-detectable-difference (MDD) ranking guard, and three-judge sensitivity checks.

- **Evaluation protocol & controls:** Four open-weight agents run locally via Ollama on a single 128 GB Apple M5 Max (`muse-glimmer`, `nemotron-3.5-super`, `qwen3.8`, `ornith-1.5`; fixed 64K context, 40-message cap, 900 s timeout) share three live tools (`pubmed_search`, `pubmed_fetch`, `europepmc_search`) and one structured prompt. The **Open condition (Table 4)** allows unrestricted dates across all 65 items × 3 rollouts (780 rollouts), reporting review-clustered 95% CIs, `pass^3` (all three rollouts ≥ 0.6), and `Worst-of-3`. The **Clean-room condition (Table 6)** tests 40 stratified items × 1 rollout with search clamped to the review's search date, review PMID/DOI blocked, and Cochrane Database hidden. Apart from deterministic harness check `p1`, criteria are scored by local `gemma4:31b` (NVFP4, T=0) and cross-checked against two additional local judges (`laguna-s-2.1`, `ripple-preview:65b`); models are ranked only when paired differences reach ≥ 0.07 MDD with a CI excluding zero.
- **Cross-system comparison boundary:** Release v0.9 evaluates only 4 local quantized/open-weight models (two sharing the Qwen architecture) and zero commercial API models. Because Open rollouts mostly locate and report the Cochrane review directly while Clean-room requires synthesizing pre-review primary trials, the two conditions measure distinct capabilities and must never be pooled.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4 & Table 6: EvidenceAgentBench v0.9 across four local Ollama open-weight literature-search agents (64K context, 40-message cap, 3 PubMed/Europe PMC tools, draft-0 rubrics, gemma4:31b judge + deterministic harness p1 fabricated-citation check); first four columns report Open condition (65 items × 3 rollouts = 780 rollouts) and last two columns report Clean-room condition (40 items × 1 rollout with Cochrane review blocked and search date-clamped).

| Agent | Open Mean | Open pass^3 | Open Worst-of-3 | Penalty Rate (%) | Clean-Room Mean | Clean-Room Submitted (/40) |
|---|---|---|---|---|---|---|
| muse-glimmer | 0.895 | 0.83 | 0.779 | 2.1 | 0.432 | 27 |
| nemotron-3.5-super | 0.888 | 0.89 | 0.800 | 1.5 | 0.570 | 39 |
| qwen3.8 | 0.876 | 0.80 | 0.763 | 5.6 | 0.434 | 31 |
| ornith-1.5 | 0.839 | 0.71 | 0.688 | 11.3 | 0.320 | 20 |

In the **Open condition** (65 items × 3 rollouts = 780 rollouts, Table 4), all four local agents cluster between 0.839 and 0.895 mean score (largest paired difference +0.056, below the 0.07 MDD so no agents are ranked), yet 3-rollout reliability separates them sharply: `nemotron-3.5-super` hits 0.89 `pass^3` and 0.800 `Worst-of-3` (1.5% penalty rate) versus 0.71 `pass^3` and 11.3% penalties for `ornith-1.5`. Table 8 shows Open performance hinges on finding the review: the 639 rollouts that read the review average 0.930, whereas the 114 that never retrieved it drop to 0.663 (29.8% failure). Even after reading the review, every agent loses points most often on **certainty-matched wording `c4`** (19%–33% of rollouts, 92% despite stating an acceptable GRADE level, peaking at 48% loss on low-certainty items). Blocking the review in the **Clean-room condition** (40 items, Table 6) triggers a steep drop to 0.320–0.570 (−0.310 to −0.502 vs. Open on the same items), with three agents hitting the 40-message cap on 9–20 items; doubling the cap to 80 messages (128K context) on the 24 capped items (Table 7) recovers +0.295 for `muse-glimmer` (to 0.569) and +0.286 for `ornith-1.5` (to 0.400), still well short of Open scores (0.884 and 0.804).

[arXiv:2611.37125v1](https://arxiv.org/html/2611.37125v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

EvidenceAgentBench v0.9 sets a strong transparency standard with cryptographic pre-specification hashes and explicit non-claims, yet author-drafted rubrics, pending physician validation, and a small local-only model panel tightly bound current conclusions.

- **Limitations & confounders:** All v0.9 scores use author-drafted `draft-0` rubrics built from review abstracts rather than full Summary-of-Findings tables, with blinded physician review and grading of 52 pre-frozen answers deferred to v1.0. Three local judges agree on most criteria but split on irrelevant-citation penalty `p2` enough to shift relative rankings, and `c6`/`p2` judge relevance from answer text and retrieved IDs without inspecting fetched abstract bodies. Scale is modest (65 items, 4 local open-weight models, no proprietary frontier models), 18 items share conclusions with earlier review editions, Clean-room runs once per item, an Ollama update (0.40.6 → 0.40.14) changed default `top-p` between the main and budget-sensitivity runs, and transcript failure coding used AI coders rather than clinicians.
- **Remaining gap & next control:** Release v0.9 does not measure clinical safety, frontier API capability, or full-text PDF trial synthesis beyond abstracts. Next controls should incorporate multi-physician rubric and judge calibration in v1.0, benchmark frontier proprietary and full-precision open models under pinned inference runtimes, add multi-rollout Clean-room trials, and verify cited abstract content directly.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.37125v1](https://arxiv.org/html/2611.37125v1) · [GitHub](https://github.com/agumus/EvidenceAgentBench) · [Zenodo Dataset](https://doi.org/10.5281/zenodo.24375031)
