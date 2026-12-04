# WorldMemArena: auditing multimodal memory with staged questions

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-05-28` · [Original source](https://arxiv.org/abs/2605.29341)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](worldmemarena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/worldmemarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-05-28†` |
| **Core Focus** | Evaluates multimodal memory over evolving action-world trajectories while separately inspecting writing, maintenance, retrieval, and use. |
| **Evaluation Facets** | `Long-term recall` · `Multimodal memory` · `Memory-driven action` · `Lifecycle integrity` · `Conversation and long histories` · `Documents and corpora` · `Code and research workspaces` · `Multimodal and GUI` · `Answer quality` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.29341) · [💻 Code](https://github.com/UCSB-AI/WorldMemArena) · [📦 Data](https://huggingface.co/datasets/LCZZZZ/WorldMemArena) · [📊 Results JSON](../data/results/worldmemarena.json) · [📚 Citations: 12](https://www.semanticscholar.org/paper/12e7f33a0cf266e4f76a57a206d76f26afda7ba3) |
| **Related Benchmarks** | [Mem-Gallery](mem-gallery.en.md) · [MemEye](memeye.en.md) · [MEMLENS](memlens.en.md) · [The Compaction Cliff](compaction-cliff.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/worldmemarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/worldmemarena-light.svg" />
  <img alt="WorldMemArena primary-track score comparison chart (QA-C (%))" src="../assets/charts/worldmemarena-light.svg" width="100%" />
</picture>

<sub>QA-C (%) · 9 recorded entries · 1 backbone model · Best recorded: 54.63% (A-Mem / GPT-5.4-nano) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/worldmemarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

All substantive main 1–8 and Appendices A–F read; selected setup, metrics and tables crosschecked explicit v2 PDF. Official README and dataset card checked, not implementation audited. Figure curves not digitized. Paper contains no full judge-prompt appendix; no rerun.

- [arXiv2605.29341v2 (2026-06-01)](https://arxiv.org/html/2605.29341v2)
- [Fixed-version PDF 2605.29341v2](https://arxiv.org/pdf/2605.29341v2)
- [Official source observed 2026-09-30 (mutable page)](https://github.com/UCSB-AI/WorldMemArena)
- [Official source observed 2026-09-30 (mutable page)](https://huggingface.co/datasets/LCZZZZ/WorldMemArena)

The frozen release reference is preserved. Newly reviewed versions and conditions do not replace initial-release results.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Task construction and memory observation

WorldMemArena turns multimodal trajectories and evolving life/project sessions into temporal streams, using memory snapshots and staged QA to audit writing, maintenance, retrieval, and answering separately.

- **Measurement object & construction:** Recorded GUI/embodied traces and generated life/project sessions are annotated for memory points, updates, distractors, and QA evidence; for instance, after plan A changes to B, probes test whether stale A remains stored and whether later QA still cites it.
- **Compared to prior benchmarks:** Compared with conversational memory such as LoCoMo, WorldMemArena broadens evidence to embodied, GUI, project, and personal-life trajectories with images and updates; however, core evaluation remains post-trajectory QA and does not establish closed-loop action competence (an evaluation-coordinate comparison, not a claim of direct dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental conditions and scoring targets

The evaluation protocol specifies corpus composition, budgets, and unresolved configuration conflicts:

- **Scale & domain mix:** The v2 body and dataset card report 461 trajectories, 8,489 sessions, 15,595 images, and 24,258 QA items (203 GUI, 220 embodied, 18 project, and 20 personal trajectories).
- **Evaluation protocol & conflicts:** Table 2 engineered systems use GPT-5.4-nano with a caption-stated GPT-5.4-mini judge, whereas Appendix A says the judge inherits the answer model (unresolved); retrieval caps at 10 entries, effective context is 128,000 tokens (8,000 reserved) with up to 5 images / 45 MB per question, temperature 0, and 16,384 completion tokens.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## More writing coverage need not yield better answers

Main text specifies shared GPT-5.4-nano, caption GPT-5.4-mini judge; retain Appendix A conflict. RC is judge-based coverage of top 10, distinct from deterministic Recall@K.

Per-trajectory means; advertised full corpus 461 trajectories/24258 QA; actual valid-label counts not supplied; IntRej only trajectories with interference.

| System | Memory recall (%) | Update (%) | Interference rejection (%) | QA-C (%) | Retrieval coverage RC (%) |
|---|---|---|---|---|---|
| Qwen3-VL-Embedding-8B | 86.22 | 59.02 | 28.21 | 51.86 | 73.44 |
| A-Mem | 52.54 | 58.86 | 58.94 | 54.63 | 74.19 |
| M2A | 86.83 | 56.41 | 23.42 | 50.14 | 64.62 |

Locator: v2 Table 2, selected columns/rows · [Source](https://arxiv.org/html/2605.29341v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Update gives partial credit to stale-fact coexistence

Metric definition, not a new experiment. Half credit for coexistence means Update is not strict correction rate.

Gold updates pooled within each instance, then averaged across instances

| Post-update state | Update credit |
|---|---|
| New fact only | 1.0 |
| Old and new coexist | 0.5 |
| Old fact only | 0.0 |

Locator: Appendix B Eq 3, metric definition · [Source](https://arxiv.org/html/2605.29341v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Supported conclusions and unresolved questions

The evidence supports conditional stage diagnostics, yet multiple configuration and accounting discrepancies preclude unconditional cross-framework ranking.

- **What the evidence supports & score boundary:** Higher write coverage need not track higher QA, yet correlation does not isolate a causal bottleneck; modalities, captions, call counts, and adapters vary jointly; metrics average per trajectory with unspecified per-system valid judge counts, and no independent human judge validation or oracle-stage intervention establishes a verified ceiling.
- **Cross-source & table conflicts:** arXiv abstract lists 400 tasks vs. 461 in v2 / dataset card (the repo also holds a 150-sample small split, and dataset-card 59,239 turns conflict with body 59,858 steps and GUI/embodied subcategories); §4.4 cites 12 axes while Appendix B / Table 4 list 11; Table 2 GPT-5.4-mini judge conflicts with Appendix A inherited judge, harness prose GPT-5.4 conflicts with Table 3 / repo GPT-5.4-nano, and Qwen3.5 vs. Qwen3.6 differ; Table 2 MemGPT / MemoryGPT cannot be verified against README MGMemory (omitted here); MIRIX Corr / Hallu / Irrel (73.50 / 5.15 / 1.58) sum to 80.23% despite a mutually exclusive nonempty-item formula.
- **Remaining gap & next control:** Hold trajectories, backbone, images, and budget fixed while substituting gold write/update/retrieval artifacts stage by stage on paired QA; separate strict stale-fact removal from half-credit coexistence and semantic retrieval from session-ID matches, and add executable tasks to verify transfer to action outcomes.
<!-- EVIDENCE:limitations:END -->
