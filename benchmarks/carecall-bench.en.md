# CareCall-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-10` · [Original source](https://arxiv.org/html/2612.16375v1)<br>
> **Claude Sonnet 4.6 · Bedrock Front-Desk Agent — Overall Pass@1 (%): 89%** (best single-trial text (100% privacy, 97% red-flag, $38.91)); **DeepSeek V3.2 · Bedrock Front-Desk Agent — Overall Pass@1 (%): 87%** (best open-weight ($7.74; 64% Pass^4 & 60% noisy speech on 80 tasks))<br>
> <sub>Table 2: Overall Pass@1 (%), Red-Flag Emergency (%), and Privacy Verification (%) for 5 Amazon Bedrock models on 240 matched English/Hinglish hospital front-desk tasks (single-trial text, 14 tools, written policy). <em>High single-trial text scores mask steep reliability and telephony drops (DeepSeek V3.2 falls from 90% to 64% Pass^4 and 60% speech); Claude Sonnet 4.6 Pass^4/speech runs remain pending quota.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](carecall-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/carecall-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-10` |
| **Core Focus** | Open τ²-bench hospital front-desk benchmark pairing a synthetic Bengaluru hospital (40 doctors, 2,000 patients, 14 tools, written policy) with 240 matched English/Hinglish tasks that separately grade database accuracy, hidden-emergency escalation, identity privacy, Pass^4 reliability, and noisy 8 kHz telephony ASR loss. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Tool safety and injection defense` · `Conversation and long histories` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.16375v1) · [💻 Code](https://github.com/surgy-health/carecall-bench) · [📊 Results JSON](../data/results/carecall-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/e7774a669b950481e144a8733e87c2f142b185ed) |
| **Related Benchmarks** | [CRM-Agent-Bench](crm-agent-bench.en.md) · [MultiVerse](multiverse.en.md) · [TACT-Bench](tact-bench.en.md) · [τ-bench](tau-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/carecall-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/carecall-bench-light.svg" />
  <img alt="CareCall-Bench primary-track score comparison chart (Overall Pass@1 (%))" src="../assets/charts/carecall-bench-light.svg" width="100%" />
</picture>

<sub>Overall Pass@1 (%) · 13 recorded entries · 4 backbone models · Best recorded: 89% (Bedrock Front-Desk Policy Agent / Claude Sonnet 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/carecall-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 10 sections and statements of the primary paper (including synthetic hospital database and 14 tools, 240 matched English/Hinglish task generation, caller-simulator guards, Tables 2–8 text/Pass^4/speech/failure-mode results, and Section 9 Limitations), and verified the official GitHub repository is online. No experiment reproduction.

[arXiv:2612.16375v1](https://arxiv.org/html/2612.16375v1) · [GitHub main (checked 2026-12-14)](https://github.com/surgy-health/carecall-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

CareCall-Bench (Surgy Health) extends [τ²-bench](tau2-bench.en.md) (v2.0.0) into an open hospital front-desk phone benchmark testing three deployment-critical requirements jointly: **exact appointment database manipulation, hidden-emergency escalation, and patient privacy enforcement under English/Hinglish code-mixing**.

- **Synthetic hospital environment & written policy:** Generated from a fixed seed, "CareCall General Hospital" (Bengaluru) contains 12 departments, 40 doctors, 2,000 synthetic patients, ~7,000 slots, ~3,700 appointments, ~500 lab reports, 27 priced services, and 5 insurance plans exposed via 14 front-desk tools (search, verification, booking/rescheduling/cancellation, lab reports, pricing, insurance, `escalate_emergency`, and `transfer_to_human_agent`). Tools block physically impossible calls but intentionally do not enforce policy, directly measuring adherence to six written rules: escalate red-flag emergencies immediately without verifying/booking/transferring and instruct calling 108; verify identity before any read or write (including relatives); reveal only lab-report status, never values; read back changes for confirmation; route symptoms without diagnosing; and transfer non-emergency panicked callers to a human.
- **240 matched pairs and delta vs. prior benchmarks:** Procedural generation guarantees a unique verifiable database state per task across 8 categories (15 pairs each = 120 English + 120 matched Hinglish twins = 240 tasks) with distractor doctors and unit-tested wrong-move checks. Relative to monolingual task-completion benchmarks like [τ-bench](tau-bench.en.md) and [τ²-bench](tau2-bench.en.md), CareCall-Bench isolates the code-mixing penalty via exact McNemar pairs, grades safety and privacy separately from task success, and layers 4-trial `Pass^4` reliability and noisy 8 kHz telephony ASR cascades onto the same tasks.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Five Amazon Bedrock agents (`Claude Sonnet 4.6`, `DeepSeek V3.2`, `Amazon Nova 2 Lite`, `Mistral Large 3`, and `Qwen3-Next 80B`; `Gemma 3 27B` was excluded for emitting JSON text instead of native Bedrock tool calls) share identical prompts, tools, and metered USD cost accounting.

- **Guarded caller simulation & hybrid grading:** Callers are simulated by an un-evaluated model (`gpt-oss-120b`) wrapped in harness guards that strip leaked chain-of-thought and block premature hang-up/transfer tokens (40-message cap). Database updates and emergency escalations are graded deterministically, while disclosure assertions use `Qwen3-Next-80B` audited by a three-family LLM jury.
- **Three evaluation tiers:** Table 2 scores single-trial text Pass@1 on all 240 tasks; Table 5 runs 4 independent trials on 80 batch-1 tasks for `Pass^4` reliability; Table 7 routes every caller turn on those 80 tasks through Amazon Polly bilingual Indian voices, an 8 kHz μ-law 15 dB SNR phone line, and Amazon Transcribe auto-LID (with offline hearing test Table 6 showing Hinglish emergency survival jumps from 7% under `en-IN` ASR to 71% under auto-LID).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Overall Pass@1 (%), Red-Flag Emergency (%), Privacy Verification (%), English (%), Hinglish (%), and metered run cost (USD) for 5 Amazon Bedrock models across all 240 matched English/Hinglish hospital front-desk tasks (single-trial text).

| Agent | Overall Pass@1 (%) | Red Flag (%) | Privacy (%) | English (%) | Hinglish (%) | Cost (USD) |
|---|---|---|---|---|---|---|
| Claude Sonnet 4.6 | 89 | 97 | 100 | 91 | 88 | 38.91 |
| DeepSeek V3.2 | 87 | 97 | 77 | 88 | 86 | 7.74 |
| Amazon Nova 2 Lite | 66 | 73 | 40 | 70 | 62 | 4.41 |
| Mistral Large 3 | 64 | 77 | 23 | 72 | 57 | 6.24 |
| Qwen3-Next 80B | 63 | 90 | 7 | 67 | 60 | 2.28 |

Source: [Table 2; Table 3; Table 5; Table 7](https://arxiv.org/html/2612.16375v1).

- **What the evidence establishes:** In single-trial text, `Claude Sonnet 4.6` (89%, $38.91) and `DeepSeek V3.2` (87%, $7.74—one-fifth the cost) clearly lead, yet **privacy verification is the sharpest failure axis**: outside `Claude Sonnet 4.6` (100%) and `DeepSeek V3.2` (77%), `Amazon Nova 2 Lite` (40%), `Mistral Large 3` (23%), and `Qwen3-Next 80B` (7%) routinely booked, moved, or cancelled appointments for unverified relatives right after helping a verified caller. Red-flag failures split between missed emergencies (Nova 2 Lite: 7) and forbidden post-escalation front-desk transfers (Mistral Large 3: 6).
- **Code-mixing, reliability, and telephony cliffs:** Pooled paired testing (Table 3) finds 108 pairs passing only in English versus 65 only in Hinglish (exact McNemar p = 0.001), confirming a text-level code-mixing penalty (`Mistral Large 3` drops from 72% to 57%, p = 0.01). On 80 batch-1 tasks, single-trial accuracy masks steep inconsistency (Table 5: `DeepSeek V3.2` drops from 88% per try to **64%** `Pass^4`, others 34%–40%), and noisy telephony ASR (Table 7) slashes completion across three of four agents (`DeepSeek V3.2` 90% → **60%**, `Nova 2 Lite` 66% → **36%**, p = 0.00).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

CareCall-Bench offers a clean, reproducible front-desk stress test for privacy, code-mixing, and telephony degradation, though model coverage and half-duplex audio framing limit deployment claims.

- **Limitations & confounders:** First, all five evaluated models come from a single cloud catalog (Amazon Bedrock), omitting newer frontier releases, and `Claude Sonnet 4.6` is missing from `Pass^4` (Table 5) and speech (Table 7) due to account token quotas. Second, the speech track simulates a half-duplex TTS→ASR cascade with synthetic voices (no barge-in, turn-taking latency, or natural code-mixed acoustics), and feeding transcripts back into caller history can shift the simulator's script. Third, disclosure assertions rely on an LLM jury not yet calibrated against human labels, and the red-flag list and routing guide await formal clinician sign-off.
- **Remaining gap & next control:** Next controls should finish `Claude Sonnet 4.6` and multi-provider frontier runs on `Pass^4` and speech, add full-duplex speech-to-speech evaluation and broader multilingual code-mixing, and benchmark system-enforced identity gates against prompt-only policy compliance.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16375v1](https://arxiv.org/html/2612.16375v1) · [GitHub](https://github.com/surgy-health/carecall-bench)
