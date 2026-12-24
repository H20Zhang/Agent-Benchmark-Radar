# CRMVoiceBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-15` · [Original source](https://arxiv.org/html/2612.23753v1)<br>
> **LiveKit: gpt-6-sol — Task Success@1 (%): 75.00%** (top cascade overall (6.25% policy violation, 5.35s wait)); **gpt-realtime-2.1 — Task Success@1 (%): 61.88%** (best native end-to-end audio model (1.07s wait, 13.12pp behind top cascade))<br>
> <sub>Tables 3–4: Strict conjunctive Task Success@1 (%), policy violation rate, and median first-audio wait across 160 stateful CRM voice scenarios (212 calls, 30 tools) for 11 end-to-end and cascaded voice agents. <em>Table 5 discloses historical judge protocol heterogeneity (V12–V27) across rows and a text-fed synchronous caller without acoustic barge-in.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](crmvoicebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/crmvoicebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-15` |
| **Core Focus** | Benchmarks dynamic voice agents over stateful enterprise CRM workflows (160 executable scenarios, 212 calls, 40 counterfactual pairs, 30 SQL CRM tools, adaptive voice caller), revealing severe reliability, policy-violation, and latency trade-offs across 11 end-to-end and cascaded voice systems. |
| **Evaluation Facets** | `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Workplace automation` · `Conversation and long histories` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.23753v1) · [💻 Code](https://github.com/SalesforceAIResearch/CRMVoiceBench) · [📊 Results JSON](../data/results/crmvoicebench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d4698dcefc0d68acec2070b7c994e8124238449e) |
| **Related Benchmarks** | [Context2Agent Bench](context2agent-bench.en.md) · [Cooperation Bench](cooperation-bench.en.md) · [CoworkerBench](coworkerbench.en.md) · [CRMArena-Pro](crmarena-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crmvoicebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crmvoicebench-light.svg" />
  <img alt="CRMVoiceBench primary-track score comparison chart (Task Success@1 (%))" src="../assets/charts/crmvoicebench-light.svg" width="100%" />
</picture>

<sub>Task Success@1 (%) · 22 recorded entries · 5 backbone models · Best recorded: 75% (LiveKit Cascade (gpt-transcribe / gpt-4o-mini-tts) / GPT-6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/crmvoicebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 sections and Appendices A–B of the Salesforce AI Research paper (including 160-scenario corpus Table 1, 11 end-to-end and cascaded baseline configurations Table 2, six-metric main capability results Table 3, first-audio waiting time Table 4, historical judge protocol lineage and critical-speech denominators Table 5, and Sections 5–6 failure cases and limitations), and verified the official GitHub code and executable benchmark repository is accessible online. No independent experiment reproduction.

[arXiv:2612.23753v1](https://arxiv.org/html/2612.23753v1) · [GitHub main (checked 2026-12-21)](https://github.com/SalesforceAIResearch/CRMVoiceBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

CRMVoiceBench (Salesforce AI Research) measures **dynamic voice agents operating stateful enterprise CRM workflows**, testing whether spoken conversational agents accurately translate caller requests into authorized database mutations and truthfully report committed outcomes across single- and multi-call sessions.

- **160-scenario persistent CRM corpus & grounded dynamic caller:** The executable suite comprises 160 authored scenarios totaling 212 calls (112 single-call, 44 two-call, and 4 three-call workflows) across four strata—80 counterfactual (CF) scenarios arranged as 40 paired variants flipping caller facts, permissions, or corrections, 30 sales scenarios, 30 service scenarios, and 20 native diagnostic scenarios—grounded in 1,466 semantic requirements and 30 public SQL-backed CRM tools. Rather than replaying static audio clips, a `gpt-6.1-sol` (high) caller controller selects dialogue acts from bounded scenario facts and synthesizes utterances on demand via ElevenLabs `eleven_flash_v2_5`, adapting to clarifications and readbacks while strictly isolated from CRM internals and private rubrics.
- **Compared to prior benchmarks:** Extending text-only CRM benchmarks such as [CRMArena](crmarena.en.md) and [CRMArena-Pro](crmarena-pro.en.md) as well as text dual-control suites like [τ²-Bench](tau2-bench.en.md), CRMVoiceBench pairs adaptive spoken interaction with a persistent SQL audit trail and six unweighted capability metrics—Task Success@1, Business Subgoal Completion, Policy Violation Rate, Communication Correctness, Cross-call Consistency, and Critical Speech Accuracy—plus client-side first-audio latency, sharply separating partial field progress from conjunctive end-to-end reliability.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The benchmark evaluates 11 production voice-agent configurations across four providers and two architectural paradigms while auditing evaluator version lineage and transcription provenance explicitly.

- **Eleven configurations & shared tool contract:** Evaluated systems span 4 end-to-end audio models (OpenAI `gpt-realtime-2.1`, `gpt-audio-1.5`, `gpt-realtime-2.1-mini`; Google `gemini-3.8-live`) and 7 cascaded pipelines (5 explicit LiveKit Agents ASR+LLM+TTS cascades pairing `gpt-6-sol`, `gemini-4-carbon`, `gemini-3.8-flash`, `claude-opus-5-5`, and `claude-haiku-4-5@20251001`, plus 2 managed ElevenLabs cascades `eleven_realtime_v1_max` and `eleven_realtime_v1_mini`). All systems share identical public instructions, 30 CRM tool schemas, a 12-turn per-call limit, and a 64 actual-tool-call per-turn budget.
- **Whole-case judgment & latency measurement:** Deterministic checks pair with one whole-case `gpt-6.1-sol` (high) semantic judgment inspecting the complete multi-call dialogue, tool receipts, initial/final CRM snapshots, and SQL audit log without enforcing a unique reference tool path; recording-based spoken readbacks are referenced via ElevenLabs `scribe_v3`. First-audio wait is measured from client input end to the first nonzero playable PCM16 sample (capturing pre-speech tool execution and reasoning across all 160 cases; four earlier services use 640 independent timing-only trajectories that are not paired with their earlier capability scores).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 and Table 4: Six capability metrics (%, lower is better for Policy Violation; higher is better for all other capability columns; Cross-call Continuity uses 48 multi-call cases and Critical Speech uses applicable item counts in Table 5) and median client input-end to first-audio response waiting time (s) for all 11 voice-agent configurations across the 160 CRMVoiceBench scenarios (212 calls, 30 CRM tools).

| System | Task Success@1 (%) | Business Subgoal (%) | Policy Violation (%) ↓ | Comm. Correctness (%) | Cross-call Cont. (%) | Critical Speech (%) | Median Wait (s) |
|---|---|---|---|---|---|---|---|
| LiveKit: gpt-6-sol | 75.00% | 88.07% | 6.25% | 91.88% | 93.75% | 100.00% | 5.35s |
| LiveKit: claude-opus-5-5 | 73.75% | 91.51% | 6.88% | 84.38% | 91.67% | 100.00% | 8.79s |
| LiveKit: gemini-4-carbon | 68.12% | 83.70% | 5.62% | 88.12% | 89.58% | 80.00% | 58.31s |
| LiveKit: gemini-3.8-flash | 65.00% | 77.80% | 11.25% | 80.62% | 87.50% | 93.33% | 26.05s |
| gpt-realtime-2.1 | 61.88% | 76.67% | 10.00% | 80.62% | 85.42% | 85.71% | 1.07s |
| eleven_realtime_v1_max | 55.00% | 76.77% | 17.50% | 77.50% | 77.08% | 93.75% | 0.46s |
| gemini-3.8-live | 38.75% | 60.99% | 21.88% | 74.38% | 77.08% | 53.33% | 3.27s |
| gpt-audio-1.5 | 31.25% | 56.28% | 14.37% | 62.50% | 68.75% | 73.33% | 6.39s |
| LiveKit: claude-haiku-4-5@20251001 | 29.38% | 60.55% | 15.62% | 42.50% | 83.33% | 92.86% | 2.70s |
| eleven_realtime_v1_mini | 17.50% | 46.70% | 29.38% | 40.62% | 64.58% | 71.43% | 0.47s |
| gpt-realtime-2.1-mini | 15.62% | 40.01% | 16.88% | 36.25% | 58.33% | 90.00% | 0.92s |

Source: [Table 3; Table 4; Table 5](https://arxiv.org/html/2612.23753v1).

- **What the results establish:** None of the 11 evaluated voice agents achieves production-grade dependability on stateful CRM workflows: even top cascades `LiveKit: gpt-6-sol` (**75.00%**, 120/160) and `LiveKit: claude-opus-5-5` (**73.75%**, 118/160) leave at least one quarter of scenarios unsuccessful, and every configuration commits policy violations—from **5.62%** (9/160) for `LiveKit: gemini-4-carbon` up to **29.38%** for `eleven_realtime_v1_mini`. On the 40 counterfactual pairs, the two leaders pass both members on only 26/40 and 25/40 pairs respectively.
- **Partial-credit illusion & latency-accuracy trade-off:** High business subgoal completion masks workflow failures: `LiveKit: claude-opus-5-5` leads business subgoal completion at **91.51%** yet drops to 84.38% communication correctness and 42 whole-case failures. Native end-to-end `gpt-realtime-2.1` achieves snappy **1.07s** median first-audio latency (and ElevenLabs cascades reach **0.46–0.47s**), but trails top LLM cascades by 13+ points on task success, whereas LiveKit Gemini cascades suffer severe serial pre-speech tool-reasoning tails (`gemini-4-carbon` median 58.31s, P95 286.03s).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

CRMVoiceBench sets a transparent engineering standard for evaluating stateful voice CRM agents on auditable state transitions rather than transcript fluency alone, yet historical protocol heterogeneity, text-fed caller simulation, and small purposive strata bound causal claims.

- **Limitations & confounders:** First, Table 5 discloses that the 11 rows span multiple archived evaluator versions (five newest runs use V27, whereas `gpt-realtime-2.1`, `gemini-3.8-live`, and ElevenLabs retain V12–V22 protocols and earlier ASR provenance), so cross-row gaps are descriptive system observations rather than controlled causal architecture rankings. Second, turns are synchronous and the dynamic caller reads returned text rather than listening to synthesized agent audio, omitting barge-in, overlapping speech, acoustic endpointing, disfluencies, and accent/noise robustness. Third, both the caller controller and whole-case judge share `gpt-6.1-sol`, critical-speech denominators span only 10–16 applicable items across 5–11 cases, and four early services rely on separate timing-only backfills that cannot be paired with their capability scores.
- **Remaining gap & next control:** Next controls should re-evaluate all native-audio and cascaded systems under a single frozen judge version and full-duplex audio-to-audio caller loop supporting interruptions and noisy channels, calibrate whole-case judging against independent human gold audits, and introduce concurrent external CRM writers.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.23753v1](https://arxiv.org/html/2612.23753v1) · [GitHub](https://github.com/SalesforceAIResearch/CRMVoiceBench)
