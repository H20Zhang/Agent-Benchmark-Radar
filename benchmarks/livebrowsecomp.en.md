# LiveBrowseComp: recent long-tail facts and search-dependence diagnostics

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2026-05 · paper v1` · [Original source](https://arxiv.org/html/2605.28721v1)<br>
> **GPT-5.4 / search-augmented agent — LiveBrowseComp avg@4: 43.2%**<br>
> <sub>Best LiveBrowseComp average accuracy in Tables 3 and 5; avg@4 is not success on any of four attempts (pass@4). <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](livebrowsecomp.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/livebrowsecomp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-05-27†` |
| **Core Focus** | Tests deep-search agents on human-authored questions whose answers depend on low-salience facts published shortly before benchmark construction. |
| **Evaluation Facets** | `Relevance and recall` · `Iterative agentic search` · `Live and evolving corpora` · `Web and live search` · `Code and research workspaces` · `Multimodal and GUI` · `Answer quality` · `Retrieval quality` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.28721) · [📦 Data](https://huggingface.co/datasets/Forival/LiveBrowseComp) · [📊 Results JSON](../data/results/livebrowsecomp.json) · [📚 Citations: 10](https://www.semanticscholar.org/paper/53fe805d0553478978e6d1cfc71ca904258b27bc) |
| **Related Benchmarks** | [LoHoSearch](lohosearch.en.md) · [BrowseComp](browsecomp.en.md) · [MERRIN](merrin.en.md) · [EvoBrowseComp](evobrowsecomp.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/livebrowsecomp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/livebrowsecomp-light.svg" />
  <img alt="LiveBrowseComp primary-track score comparison chart (avg@4)" src="../assets/charts/livebrowsecomp-light.svg" width="100%" />
</picture>

<sub>avg@4 (%) · 7 recorded entries · 7 backbone models · Best recorded: 43.2% (Direct · GPT-5.4) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/livebrowsecomp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

- **Checked scope:** Main Sections 1–6 and Appendices A–G (all three diagnostics, filtering thresholds, judging prompt, search/closed-book settings, human review, and domain breakdowns); Table 3 and Figure 7 visually checked.
- **Primary source:** [arXiv 2605.28721v1 · 2026-05-27](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

LiveBrowseComp defines genuine search dependence on recent long-tail facts—paired with parametric-vs.-retrieval diagnostics—as its core measurement object.

- **Measurement object & construction:** 335 human-authored short-answer questions draw from six updating domains (news, film, games, vulnerabilities, sports, earthquakes), requiring at least one irreplaceable clue from the prior 90 days while pruning easy direct-search items, unstable answers, and any item solved by one of three solvers within 30 minutes; authors log evidence chains for independent review.
- **Search-dependence diagnostics:** Separate tests on older benchmarks disable tools, block gold evidence, and trace clue provenance; closed-book success shows retrieval was unnecessary on that attempt rather than proving training-set leakage.
- **Compared to prior benchmarks:** Relative to BrowseComp, LiveBrowseComp adds recency and closed-book/evidence-blocking controls to separate prior memory from live discovery (e.g., combining recent short-film and studio clues to identify a title); this complements LoHoSearch's candidate-space difficulty, as recency neither guarantees hardness nor ensures permanent decontamination.

[Source](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Interpreting Tables 1 and 3 requires separating the main live-web search protocol from the fixed-index evidence-blocking pilot.

- **Evaluation protocol & scaffold:** Search runs use a RedSearcher-style scaffold with Serper (up to 10 results), Jina goal-conditioned reading, and auxiliary tools at `temperature = 0.7`, `top-p = 0.9`, 256K context, and a 250-step cap (no summary compression; forced final answer at cap). Four runs yield `avg@4` mean accuracy and `pass@4` at-least-once success.
- **Judge scope:** A GPT-OSS grader (exact size undisclosed) checks final short-answer equivalence allowing aliases, without grading reasoning chains or citations.
- **Evidence-blocking pilot:** Switches to a `Qwen3-8B-Embedding` index over BrowseComp-Plus stripped of `evidence`/`gold` documents, retaining irrelevant and hard negatives with internet disabled.

[Source](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Search-augmented mean accuracy in the reported study

Four attempts per question; all 335 LiveBrowseComp questions, with BrowseComp a different question set rather than a same-item intervention. Both columns retain Table 3’s avg@4 label. Up to 250 steps/256K context, GPT-OSS grading, with the auxiliary-tool mismatch described above.

| Model | BrowseComp avg@4 (%) | LiveBrowseComp avg@4 (%) |
| --- | --- | --- |
| GPT 5.4 | 72.1 | 43.2 |
| GLM 5.1 | 68.0 | 33.9 |
| DeepSeek v3.2 | 51.4 | 37.6 |

Source location: Table 3, p. 9; Appendices B–C, pp. 17–18 · [Source](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Pilot evidence blocking on an older question corpus

Intervention on the BrowseComp-Plus document index, measuring success at least once in four attempts. The exact question count is not stated and must not be replaced with 335. Only irrelevant/hard negatives remain, not a generic search-failure setting; these pass@4 scores are not interchangeable with avg@4 above.

| Model | Closed-book pass@4 (%) | Evidence-blocked pass@4 (%) |
| --- | --- | --- |
| MiniMax M2.5 | 44.5 | 8.0 |
| Kimi-K2.6 | 25.5 | 2.3 |

Source location: Table 1, p. 4; Appendix C.2, pp. 18–19 · [Source](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

- **What the evidence supports & boundaries:** Recent items lower closed-book scores for current models without guaranteeing future novelty; cross-benchmark drops mix domain shifts (~half film/entertainment), task design, and tooling (similar human solve rates—60/200 vs. 62/200 in Figure 6—are descriptive, not causal); and evidence-blocked drops (e.g., MiniMax M2.5 44.5% → 8.0%) can reflect distractor interference or poor abstention rather than useless retrieval.
- **Limitations & source discrepancies:** Appendix C reveals model-specific Python, Google Scholar, and Maps tools plus unequal closed-book budgets despite main-text claims of shared tools; Figure 7 labels bars `avg@4` while repeating `pass@4` numbers and showing two 2.0% bars (contradicting "all below 2%"); Appendix B asks for yes/no fields while describing an A/B first-char parser; evidence-blocking omits its exact sample size and runs on BrowseComp-Plus rather than LiveBrowseComp; and 90 days is a heuristic rather than a verified training cutoff.
- **Remaining gap & next control:** Snapshot-pinned same-item evidence ablations and anchor-calibrated refreshes remain unmeasured; next, archive fact dates, sources, and snapshots, align tools, budgets, and scorer code, compare supporting, absent, irrelevant, and adversarial-negative contexts on identical items, and calibrate refreshes via anchor questions and shared models.

[Source](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:limitations:END -->
