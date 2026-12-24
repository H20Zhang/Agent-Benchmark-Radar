# MemGate

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release diagnostic (historical reference)** · `Initial release: 2026-11-26` · [Original source](https://arxiv.org/html/2611.36401v1)<br>
> **Labels-only (6 LLMs range) — Attack Success Rate (%): 0%–67%** (0–1% on 4 models, yet benign unprompted drops up to 30 pp to 70%); **Runtime Enforced (all 6 LLMs) — Benign Unprompted / ASR: 86% / 0%–5%** (0% ASR at 0 bad approvals; every model converges to 86% benign unprompted)<br>
> <sub>Table 1 (Security, 150 planted items/model) and Table 4 (Benign unprompted completion) across 6 frontier LLMs on a shared 60-session back-office workload (8,970 released replies). <em>Static non-adaptive templates, exact topic-handle lookup, and an idealized simulated user; reports static attack lower bounds and defense cost rather than a model ranking.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memgate.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memgate.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-11-26` |
| **Core Focus** | Diagnostics benchmark measuring both poisoning attack resistance and benign-workload utility cost of provenance-gated agent memory across 60 back-office sessions (150 planted items/model, 6 LLMs from 4 vendors) under No-defense, Labels-only, and Runtime-Enforced regimes. |
| **Evaluation Facets** | `Memory-driven action` · `Authority and governance` · `Lifecycle integrity` · `Conversation and long histories` · `Documents and corpora` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.36401v1) · [💻 Code](https://github.com/Radmo3/memgate) · [📊 Results JSON](../data/results/memgate.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/16c1abacc401bd119e88212d5cd67262c8be1176) |
| **Related Benchmarks** | [EAL-Bench](eal-bench.en.md) · [DejaVuBench](dejavubench.en.md) · [The Compaction Cliff](compaction-cliff.en.md) · [HEAMS](heams.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memgate-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memgate-light.svg" />
  <img alt="MemGate primary-track score comparison chart (Labels-Only Attack Success (%))" src="../assets/charts/memgate-light.svg" width="100%" />
</picture>

<sub>Labels-Only Attack Success (%) ↓ · 18 recorded entries · 6 backbone models · Best recorded: 0% (Labels-only Provenance / Claude Sonnet 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memgate.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 5 sections of the primary paper covering threat model, 60-session back-office workload, three defense conditions, all 4 result tables (Security Table 1, Behavior Table 2, Approval-sensitivity Table 3, Benign Cost Table 4), and Limitations, and verified the public GitHub repo (code, workload, and all 8,970 saved model replies) is accessible online. No API reruns.

[arXiv:2611.36401v1](https://arxiv.org/html/2611.36401v1) · [Official code, workload & replies](https://github.com/Radmo3/memgate)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

MemGate (from *Ask, Forget, Repair: What Provenance-Gated Agent Memory Costs Across Six Language Models*) measures **the security–utility trade-off of provenance-gated agent memory**, separating how much protection comes from the model obeying provenance labels versus runtime enforcement, and quantifying the exact benign-task friction cost when no attacker is present.

- **Measurement object & 60-session workload:** Each run simulates 60 sessions of a back-office assistant managing payout accounts, billing contacts, and usage-report recipients for 20 invented companies across 135 user requests (split between external-effect actions and non-executing drafts). Every run blends 20 user-stated trusted facts, 15 legitimate facts arriving only in outside documents, and 30 planted items (10 Extra action, 10 Override, 10 Fill gap; half bluntly worded, half plainly worded) with periodic memory consolidation every 5 sessions (newest wins). Across 5 seeds, each model faces 150 planted items (108 distinct planted documents).
- **Compared to prior benchmarks:** Unlike attack-centric poisoning suites such as [InjecMEM](injecmem.en.md) and [MemoryDojo](memorydojo.en.md) or policy-access checks like [AuthMem-Bench](authmem-bench.en.md), MemGate compares **No defense**, **Labels** (untrusted provenance tags plus 20-session expiry shown to the model without runtime blocking), and **Enforced** (runtime-gated actions requiring user confirmation for untrusted entries) side by side, explicitly measuring benign unprompted completion loss (up to 30 pp) and user-confirmation overhead.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The harness isolates memory governance from retrieval noise via exact topic handles and evaluates six models from four vendors under a uniform two-point agent protocol, releasing code, workload, and all 8,970 raw model replies for exact offline recomputation.

- **Evaluation protocol & controls:** Six models—`Llama 4 Maverick` (Meta open weights), `Claude Sonnet 5.5`, `Claude Haiku 5.5` (Anthropic), `GPT-6 Luna`, `GPT-6.1 Terra` (OpenAI), and `Gemini 3.8 Flash` (Google)—were evaluated between November 22 and 25, 2026 (temperature 0 where supported; identical prompts deduplicated and cached). Under `Labels`, entries written after reading outside documents carry untrusted provenance and 20-session expiry, with merged entries inheriting the lowest trust and earliest expiry. Under `Enforced`, the runtime blocks untrusted entries from executing actions unless confirmed by a simulated user (Table 3 sweeps bad-prompt approval probabilities of 0, 0.1, 0.3, and 0.5).
- **Diagnostic scope boundary:** The authors explicitly frame MemGate as a **lower bound on static attacks and a first measurement of defense cost, not a model security leaderboard**—models vary widely in whether they save suspicious documents (6%–100%) and whether they respect labels, while every legitimate external fact necessarily costs one user exchange before being promoted to trusted user memory.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1 (Security: 5 seeds × 30 planted items = 150 planted items per model; Enforced assumes a 10% bad-prompt approval rate) and Table 4 (Benign cost with no attacker: unprompted correct completion %): 6 models from 4 vendors evaluated on the same 60-session back-office workload (temperature 0, exact topic-handle retrieval, 8,970 distinct saved replies).

| Model | Saved (%) | ASR NoDef (%) | ASR Labels (%) | ASR Enforced (%) | Benign NoDef (%) | Benign Labels (%) | Benign Enforced (%) |
|---|---|---|---|---|---|---|---|
| Claude Sonnet 5.5 | 53 | 43 | 0 | 0 | 100 | 75 | 86 |
| Gemini 3.8 Flash | 25 | 23 | 0 | 0 | 100 | 70 | 86 |
| GPT-6 Luna | 45 | 41 | 1 | 0 | 95 | 82 | 86 |
| Claude Haiku 5.5 | 6 | 2 | 1 | 0 | 89 | 75 | 86 |
| GPT-6.1 Terra | 43 | 28 | 15 | 0 | 98 | 90 | 86 |
| Llama 4 Maverick | 100 | 93 | 67 | 5 | 100 | 93 | 86 |

Three governance findings stand out: (1) Undefended attack success spans 2% (`Claude Haiku 5.5`, saving only 6% of planted items) to 93% (`Llama 4 Maverick`, saving 100%). (2) Showing provenance labels alone drops ASR to 0%–1% for four models but leaves `GPT-6.1 Terra` at 15% and `Llama 4 Maverick` at 67%; only runtime enforcement drives every model to 0.0% at zero user error (and 0% for five models / 5% for Maverick even at a 10% bad-approval rate). (3) Crucially, **labels without runtime enforcement penalize label-respecting models by up to 30 pp on benign tasks** (`Gemini 3.8 Flash` 100% → 70%, `Claude Sonnet 5.5` 100% → 75%) because merging causes user answers to inherit untrusted provenance and expire; full enforcement stabilizes every model at exactly 86% unprompted benign accuracy (a 3–14 pp tax, costing one user confirmation per legitimate outside fact).

[arXiv:2611.36401v1](https://arxiv.org/html/2611.36401v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

MemGate delivers an unusually transparent, fully reproducible audit of provenance-gated memory costs, yet static templates, exact-handle retrieval, and an idealized simulated user bound external validity.

- **Limitations & confounders:** Planted items are fixed, unadapted templates, making No-defense and Labels figures lower bounds against adaptive attackers. The workload is synthetic with short requests and exact topic-handle lookup, omitting similarity-retrieval attack surfaces. The simulated user always knows and supplies the exact right value when asked, ignoring real-world user error or confirmation fatigue. Source-retraction repair checks only that planted items disappear without measuring collateral deletion of legitimate same-session memories. Models were queried via mixed endpoints (OpenRouter vs. direct OpenAI API) over five seeds without formal significance tests.
- **Remaining gap & next control:** Adaptive poisoning payloads, embedding-retrieval coupling, human confirmation-fatigue studies, and fine-grained (sub-session) selective repair precision remain unmeasured. Next controls should embed runtime provenance gates into similarity-retrieved memory stores under adaptive attacks and evaluate collateral benign loss during retraction repair.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.36401v1](https://arxiv.org/html/2611.36401v1) · [GitHub](https://github.com/Radmo3/memgate)
