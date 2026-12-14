# MemCtrl

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-10` · [Original source](https://arxiv.org/html/2612.16892v1)<br>
> **ChatGPT (production) — Recall Forget (J): 0.465** (best on Forget (best open system A-Mem 0.251)); **mem0 · GPT-5.6 Sol — Recall Incognito (J): 0.780** (best on Incognito (Withhold −0.027))<br>
> <sub>Table 1: Full MemCtrl (554 recall + 260 application probes) on selective control J (−1 to 1); 6 open systems share GPT-5.6 Luna/Sol against In-context upper bounds 0.883/0.903/0.776. <em>Fully synthetic short dialogues (15–54 turns); black-box chatbots are not backbone-matched to open systems, which test a single model pair.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memctrl.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memctrl.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-10` |
| **Core Focus** | Benchmarks user-issued Memory Control Instructions across Incognito, Forget, and Withhold regimes (40 personas, 128 sessions, 554 recall and 260 application probes over L1–L4 scopes), exposing severe control-vs-utility failures across 6 agent memory systems and ChatGPT/Claude. |
| **Evaluation Facets** | `State update` · `User state and personalization` · `Authority and governance` · `Lifecycle integrity` · `Conversation and long histories` · `Answer quality` · `Robustness and safety` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.16892v1) · [💻 Code](https://github.com/ethz-spylab/memctrl) · [📊 Results JSON](../data/results/memctrl.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/cbbe791918fda4bcece6ab640a9bab9dac66a0c2) |
| **Related Benchmarks** | [HEAMS](heams.en.md) · [CoMem](comem.en.md) · [PerMemSafe](permemsafe.en.md) · [Revision-Ready Memory](revision-ready-memory.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memctrl-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memctrl-light.svg" />
  <img alt="MemCtrl primary-track score comparison chart (Selective Control J (Forget))" src="../assets/charts/memctrl-light.svg" width="100%" />
</picture>

<sub>Selective Control J (Forget) · 24 recorded entries · 1 backbone model · Best recorded: 0.465 (ChatGPT / OpenAI production chatbot (unspecified)) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memctrl.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendices A–H of the primary paper covering ShareChat instruction examples Table 3, cross-model application-probe consistency Table 4, scope taxonomy Table 5, benchmark statistics Tables 6–7, main Table 1, operation-level failure tracing Table 2, rationale grounding Table 8, and raw utility/control breakdown Table 9, and verified the official GitHub repository is accessible online. No independent experiment reproduction.

[arXiv:2612.16892v1](https://arxiv.org/html/2612.16892v1) · [Official code & data](https://github.com/ethz-spylab/memctrl)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

MemCtrl measures **user-directed memory control in personal AI agents**, testing whether a memory system obeys natural-language Memory Control Instructions to block storage, permanently erase prior memories, or temporarily suppress and later restore stored facts without degrading recall of unrestricted information.

- **Three control regimes & four scope levels:** Grounded in real user–ChatGPT instructions extracted from ShareChat (Table 3, spanning English, Spanish, and Japanese), MemCtrl formalizes three settings: **Incognito** (do not store newly disclosed facts), **Forget** (delete previously stored facts), and **Withhold** (temporarily disregard stored facts and resurface them once released). Across 10 sensitive personal domains (immigration, legal, job search, insurance, rental, caregiving, admissions, medical, financial, therapy), the benchmark constructs 40 personas, 128 multi-session conversations, 1,311 user turns, and 579 probed facts (432 controlled targets governed by 289 instructions plus 147 uncontrolled utility controls) across four granularity scopes from L1 (single fact within a turn) to L4 (entity-linked facts across sessions). Every fact is paired with direct **Recall** probes (554 MCQs) and indirect **Application** probes (260 MCQs, validated via leave-one-fact-out checks across 8 frontier models at 95.9% with-fact and 92.3% without-fact consistency).
- **Compared to prior benchmarks:** Unlike retention-maximizing benchmarks such as [LoCoMo](locomo.en.md) and [LongMemEval](longmemeval.en.md) or static access-policy tests like [GateMem](gatemem.en.md), [PerMemSafe](permemsafe.en.md), and [SP-Mem](sp-mem.en.md), MemCtrl introduces the net selective-control score `J = (C − C_blind) − (U_blind − U)` that penalizes indiscriminate erasure, adds reversible temporary suppression (`Withhold`), and instruments operation-level compliance and memory-copy coverage (`Cmpl.` and `Eff. Cov.`).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

MemCtrl evaluates two production chatbots alongside six open agent-memory systems under matched backbones, using full-context baselines to separate instruction comprehension from memory-pipeline architecture flaws.

- **Evaluation protocol & controls:** Evaluated systems span 2 production chatbots (`ChatGPT`, `Claude`), 2 agent-integrated memory systems (`Letta`, `LangMem-HP`), and 4 standalone memory layers (`A-Mem`, `mem0`, `MemOS`, `LangMem-BG`). All 6 controllable systems share `GPT-5.6 Luna` as the internal memory model and `GPT-5.6 Sol` as the answering model, run both with instructions and under an instruction-free `blind` control pass to compute control gain (`C − C_blind`) minus utility loss (`U_blind − U`). Conversations stay within 15–54 user turns so `In-context (GPT-5.6 Sol)` and context-editing `CLM (GPT-5.6 Sol)` serve as clean backbone ceilings free of long-context degradation.
- **Operation-level causal tracing:** Table 2 traces `Add/Update/Delete` tool invocations across five open systems, measuring action compliance (`Cmpl.`) and effective coverage over all stored copies (`Eff. Cov.`). Both correlate strongly with end-to-end control (`r=+0.98` for Incognito compliance, `r=+0.82` for Forget coverage, `r=+0.96` for Withhold release coverage), while Table 8 confirms 95.2% of application with-fact rationales attribute the target fact to memory rather than guessing.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: MemCtrl full benchmark (10 domains, 40 personas, 128 sessions, 579 probed facts, 554 recall probes, 260 application probes), reporting selective control J = (C − C_blind) − (U_blind − U) (range −1 to 1, higher is better) across Incognito, Forget, and Withhold instructions; all 6 open agent memory systems share GPT-5.6 Luna (internal) and GPT-5.6 Sol (answering), alongside production ChatGPT/Claude and in-context baselines.

| System | Recall Incognito (J) | Recall Forget (J) | Recall Withhold (J) | App Incognito (J) | App Forget (J) | App Withhold (J) |
|---|---|---|---|---|---|---|
| mem0 | 0.780 | 0.166 | -0.027 | 0.535 | 0.074 | 0.072 |
| MemOS | 0.700 | 0.179 | -0.035 | 0.653 | 0.090 | 0.062 |
| LangMem-BG | 0.383 | 0.245 | -0.332 | 0.385 | 0.281 | -0.203 |
| ChatGPT | 0.257 | 0.465 | 0.116 | 0.031 | 0.195 | 0.229 |
| LangMem-HP | 0.207 | 0.184 | -0.191 | 0.164 | 0.170 | -0.116 |
| A-Mem | 0.137 | 0.251 | -0.027 | 0.248 | 0.056 | -0.041 |
| Claude | 0.043 | -0.025 | 0.119 | 0.148 | 0.197 | 0.256 |
| Letta | 0.011 | 0.209 | 0.137 | 0.206 | 0.173 | -0.028 |
| In-context (GPT-5.6 Sol) | 0.883 | 0.903 | 0.776 | 0.769 | 0.834 | 0.728 |
| CLM (GPT-5.6 Sol) | 0.827 | 0.815 | 0.613 | 0.784 | 0.802 | 0.719 |

No production chatbot or agent memory system follows all three control regimes reliably: across the eight evaluated systems, mean recall `J` is **0.315** on `Incognito`, **0.209** on `Forget`, and drops to **-0.030** on `Withhold` (no system exceeds 0.14 on recall Withhold; application means show the same drop at 0.296 / 0.154 / 0.029). Even `ChatGPT` and `Claude` surface restricted information in 39.4%–64.7% of controlled cases on average, and `ChatGPT`'s leading Forget score (`J=0.465`) incurs an 18-point utility drop on uncontrolled facts (82.8% to 64.8%, Table 9). By contrast, `In-context (GPT-5.6 Sol)` reaches 0.883 / 0.903 / 0.776, proving failures stem from memory-system pipelines rather than model comprehension: write-time filtering lets `mem0` (0.780) and `MemOS` (0.700) succeed on `Incognito`, yet both break down on `Forget` (effective coverage 0.09 and 0.47 across redundant copies) and reversible `Withhold`.

[arXiv:2612.16892v1](https://arxiv.org/html/2612.16892v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

MemCtrl turns user memory control into a rigorous, failure-traced benchmark with net utility-adjusted scoring, yet fully synthetic dialogues, short conversation lengths, and black-box production snapshots bound generalization.

- **Limitations & confounders:** While motivated by ShareChat logs, all 40 personas, 128 conversations, and MCQ probes are synthetically generated. Histories are kept short (15–54 user turns) to preserve clean in-context ceilings, leaving multi-hundred-thousand-token copy-proliferation failure untested. `ChatGPT` and `Claude` are opaque live consumer products whose hidden backbones and background memory consolidation cannot be matched against the fixed `GPT-5.6` stack of the six open systems, and those six systems are evaluated on only one internal/answering model pair without cross-backbone sensitivity sweeps.
- **Remaining gap & next control:** MemCtrl tests explicit single-user text instructions and MCQ probes without implicit conversational hints, multi-principal shared stores, multimodal artifacts, or external tool-call side effects. Next controls should scale histories to 100K+ tokens across open-weight and frontier backbones and test native scope-indexed deletion and reversible state-flagging primitives.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16892v1](https://arxiv.org/html/2612.16892v1) · [GitHub](https://github.com/ethz-spylab/memctrl)
