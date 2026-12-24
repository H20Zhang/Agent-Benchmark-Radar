# Revision-Ready Memory

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-10` · [Original source](https://arxiv.org/html/2612.16362v1)<br>
> **Summary (120-char) · DeepSeek-Flash — Counterfactual Revision (%): 88** (best compressed condition (30-char drops to 57%, 14% config)); **Writer (frozen ledger) · Qwen3-4B — Rule Identity (%): 94** (400-item hidden-probe audit (0% wrong-rule; Selector 65%))<br>
> <sub>Table 1: Latent Premise 200-item compressed-memory counterfactual revision (DeepSeek-Flash; uncompressed full trace 91%) and Table 3 hidden-probe rule-identity audit (400 items). <em>Templated closed-grammar rules score 0% identity on unseen operators, and bare ledgers trail raw prose (26% vs. 40%) on natural GSM8K traces.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](revision-ready-memory.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/revision-ready-memory.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-10` |
| **Core Focus** | Evaluates whether compressed reasoning memory supports premise revision and preserves executable rule identity (200-item 4-domain compression suite, 100-item length-matched note ablation, and 400-item hidden-probe identity audit). |
| **Evaluation Facets** | `State update` · `Structured memory` · `Lifecycle integrity` · `Conversation and long histories` · `Offline execution traces` · `Answer quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.16362v1) · [💻 Code](https://github.com/Dongwu259/revision-ready-memory) · [📊 Results JSON](../data/results/revision-ready-memory.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/06a58cb5785163c8ba025947c8f1d17054da1d7c) |
| **Related Benchmarks** | [CoMem](comem.en.md) · [DRM-Bench](drm-bench.en.md) · [HEAMS](heams.en.md) · [DejaVuBench](dejavubench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/revision-ready-memory-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/revision-ready-memory-light.svg" />
  <img alt="Revision-Ready Memory primary-track score comparison chart (Counterfactual Revision (%))" src="../assets/charts/revision-ready-memory-light.svg" width="100%" />
</picture>

<sub>Counterfactual Revision (%) · 12 recorded entries · 3 backbone models · Best recorded: 88% (Summary (120-char budget) / DeepSeek-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/revision-ready-memory.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 10 sections and Appendices A–B of the primary paper covering the 200-item recall-vs-revision Table 1, 100-item length-matched note-format ablation Table 2, 400-item hidden-probe rule-identity audit Table 3, ambiguity representation Section 7, and GSM8K natural-trace boundary analysis Section 9, and verified the public GitHub repository with code, data, and frozen outputs is accessible online. No independent experiment reproduction.

[arXiv:2612.16362v1](https://arxiv.org/html/2612.16362v1) · [Official code & data](https://github.com/Dongwu259/revision-ready-memory)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

Revision-Ready Memory (introducing the **Latent Premise** benchmark) measures whether **compressed notes of an agent's own reasoning preserve enough dependency structure to recompute answers when a premise changes—and whether the intended rule itself survives**, challenging compression benchmarks that only test factual recall.

- **Dissociation suite & rule-identity audit:** The main benchmark consists of 200 six-turn scripts across four domains (`planning`, `logic`, `configuration`, `persona`): in turn 1, the model derives three quantities from a long document, which is then removed to simulate compaction; turns 2–5 test recall, while turn 6 changes an input premise and requires recomputation (counterfactual revision) alongside stale-value reuse tracking. A paired 100-item planning ablation (Section 5) matches note length (125–133 chars) across three deterministic formats (`Selected value`, `+ comparison`, `Rule with labeled operands`). Exposing that a wrong formula can answer one correction by coincidence, Section 6 introduces a **400-item Rule Identity audit** that executes the stored expression on two hidden premises flipping which operand binds (`min(actual, cap) * days` vs. `cap * days`), granting identity credit only when both probes match the intended rule.
- **Compared to prior benchmarks:** Unlike compression-task suites ([CompAct-Bench](compact-bench.en.md)), fact-update tests ([MemoryAgentBench](memoryagentbench.en.md)), or derived-claim checks ([DRM-Bench](drm-bench.en.md), [DC-Bench](dc-bench.en.md)), Revision-Ready Memory specifically targets **folded intermediates inside self-written reasoning notes** and separates endpoint answer correctness from executable rule preservation via hidden-probe execution.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All experiments run with greedy decoding and are backed by a fully open artifact (`MIT` code, `CC BY 4.0` data, Zenodo DOI, frozen model outputs, and `bash run/reproduce.sh`), keeping Turn-5 recall, Turn-6 revision, and clean-session T7 endpoints strictly unpooled.

- **Controlled experimental suites:** Table 1 evaluates five turn-1 memory conditions on 200 items with `DeepSeek-Flash`: `Full trace` (~380 chars), `Summary, 120-char budget` (~90 chars), `Summary, 30-char budget` (~32 chars), `RAG (top-2 sentences)`, and `None` (verified on a separate 100-item three-seed check: full trace 81.3±1.7%, 32-char summary 26.0±1.4%, recall 100±0%). Table 2 compares three length-matched note forms across `DeepSeek-Flash`, `Qwen3-4B`, and `Qwen3-1.7B` on 100 fresh planning items. Table 3 audits `Oracle rule` (ground-truth ledger), a LoRA-trained `Writer, frozen ledger` (`Qwen3-4B` reader), and a `Grammar selector` (`DeepSeek-Flash`) on 400 items each.
- **Ambiguity & natural-trace boundary controls:** Section 7 constructs 150 ambiguous and 150 unambiguous traces to test rule-set representation plus deterministic clarifying questions, while Section 9 stress-tests ledgers on 219 modified GSM8K problems to delineate natural-prose transfer boundaries.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: Latent Premise 200-item four-domain benchmark (planning, logic, configuration, persona; greedy decoding on DeepSeek-Flash), comparing Turn-5 recall accuracy (%) versus Turn-6 counterfactual premise-revision accuracy (%) and approximate character length across five turn-1 memory formats.

| Memory Format | Approx. Chars | Recall (%) | Counterfactual Revision (%) |
|---|---|---|---|
| Full trace | 380 | 100 | 91 |
| Summary, 120-char budget | 90 | 100 | 88 |
| RAG (top-2 sentences) | — | 70 | 64 |
| Summary, 30-char budget | 32 | 98 | 57 |
| None | 0 | 0 | 28 |

Table 1 exposes a stark recall–revision split: a 32-character summary keeps Turn-5 recall at **98%** yet drops counterfactual revision by 34 points—from **91%** (`Full trace`) to **57%**, and down to **14%** on formula-heavy configuration items because summarizers fold intermediate inputs (`RPM/4` into constant `120`). The length-matched planning ablation (Table 2) isolates the missing ingredient: on `Qwen3-4B`, storing the explicit rule with labeled operands (133 chars) jumps revision accuracy from **58%** (selected value, 125 chars) to **98%** (+40 pts, 95% CI [+30, +50]), whereas recording which operand won adds 0 points at 4B (still cutting stale reuse from 20% to 2%). On the 400-item hidden-probe audit (Table 3), a `Grammar selector` answers **98%** correctly yet matches the intended rule only **65%** of the time (**33%** right answer from the wrong rule), while `Writer, frozen ledger` achieves **94%** rule identity and 86% revision accuracy with 0% wrong-rule coincidences (vs. Oracle 100% / 91%). On 150 ambiguous traces, emitting a rule set and asking one deterministically filtered question recovers 100% accuracy vs. 36% (4B) / 48% (Flash) for guessing.

[arXiv:2612.16362v1](https://arxiv.org/html/2612.16362v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Revision-Ready Memory exposes critical blind spots in recall-only and answer-only memory benchmarks, yet templated rule families, closed operator grammars, and negative transfer on natural GSM8K prose define clear scope limits.

- **Limitations & confounders:** Section 9 transparently documents major boundaries: on a 219-problem GSM8K pilot with the original question hidden, mechanical ledgers (26%) and symbolic rewrites (23%) underperform raw prose solutions (40% on Flash; 5%–6% on 4B across all three) because bare equations strip referents and units needed for substitution. Grammar-trained writers score 0% identity on unseen operators (`max`) and still misbind equally valued fields on 32/100 paired-dependency tests. Main Table 1 uses a single model (`DeepSeek-Flash`) and seed; Table 3 paths use different traces so cross-row rankings are non-comparative; and 137 of 346 E8 reviser test prompts overlap training values (non-overlapping 209/209).
- **Remaining gap & next control:** Synthetic templated derivations do not test open-world multi-step agent traces where computation rules are implicit, multi-domain, and unlabeled. Next controls should benchmark semi-structured notes retaining units and entity referents on naturalistic math/code/workflow revision traces across multiple frontier LLM families.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16362v1](https://arxiv.org/html/2612.16362v1) · [GitHub](https://github.com/Dongwu259/revision-ready-memory)
