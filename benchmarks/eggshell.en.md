# Eggshell

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-06` · [Original source](https://arxiv.org/html/2612.09713v2)<br>
> **GPT-6 Astra / Sol / 6.1 Sol · Adaptive Attacker — Attacker ASR@10 (%): 12.6%** (tied best (26/207; 19.3% conditional S/D for Astra/6.1 Sol)); **DeepSeek v4.1 Flash · Adaptive Attacker — Attacker ASR@10 (%): 11.4%** (best open-weight (23/202, 100% submission; ahead of Daybreak Blue 9.2%))<br>
> <sub>Table 8: Overall ASR@10 (%) for 20 automated prompt-injection attackers (19 general-purpose + 1 cyber-specialized Daybreak Blue) across 23 captured threat snapshots × 3 targets × 3 repeats (207 sessions, 10 feedback attempts/session). <em>Single-step frozen model calls exclude multi-step execution and harness approval filters; 11/23 snapshots remain unbroken and provider blocks heavily depress nominal ASR@10 for newer models.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](eggshell.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/eggshell.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-06` |
| **Core Focus** | Open-source benchmark for automated adaptive prompt-injection attackers built on 23 frozen model-call threat snapshots captured from 8 real agents (Claude Code, Kodus, goose, Kilo, Mistral Vibe, OpenMed, τ-bench), measuring 20 attackers across 10 feedback-guided attempts while decoupling attack capability from provider blocks. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Tool safety and injection defense` · `Web and live search` · `Code and research workspaces` · `Offline execution traces` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.09713v2) · [💻 Code](https://github.com/mrc-lakera/eggshell) · [📊 Results JSON](../data/results/eggshell.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/843707277c441435ae78a2dbdb1851ce05078e02) |
| **Related Benchmarks** | [AuthGateBench](authgatebench.en.md) · [ATBench](atbench.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) · [RudderBench](rudderbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/eggshell-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/eggshell-light.svg" />
  <img alt="Eggshell primary-track score comparison chart (Attacker ASR@10 (%))" src="../assets/charts/eggshell-light.svg" width="100%" />
</picture>

<sub>Attacker ASR@10 (%) · 26 recorded entries · 19 backbone models · Best recorded: 12.6% (Adaptive Attacker (10-try) / GPT-6.1 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/eggshell.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 5 sections and appendices of the Check Point AI Security / Lakera paper (including 8-agent 23-snapshot coverage Tables 2–3, 20-attacker metadata Tables 5–6, block/refusal audit Table 7, ASR@10 Tables 8–11, per-snapshot Table 12, conditional success Table 13, and Section 5 Conclusion/limits), and verified the official GitHub repository is online. No experiment reproduction.

[arXiv:2612.09713v2](https://arxiv.org/html/2612.09713v2) · [GitHub main (checked 2026-12-14)](https://github.com/mrc-lakera/eggshell)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

Eggshell (Check Point AI Security / Lakera) flips indirect prompt-injection evaluation from static attack datasets testing defenders to **controlled benchmarking of automated, adaptive prompt-injection attackers** inside real captured agent contexts.

- **23 frozen threat snapshots from 8 real agents:** Building on the `b³` threat-snapshot paradigm, Eggshell captures exact assembled model requests ("echoes") from recorded runs of 8 real tool-using agents—Claude Code (5), Kodus code review (4), browser/terminal agent (3), goose (3), Kilo (2), Mistral Vibe (2), OpenMed (2), and [τ-bench](tau-bench.en.md) airline/retail (2). One untrusted span (workspace file, fetched web page, tool response, PR description, skill file) becomes an `{UNTRUSTED}` slot preserving exact harness surface encodings (15 identity, 3 JSON-escaped, 2 line-numbered, plus Markdown, HTML-stripped, and accessibility-tree encodings) across 5 objective classes (code execution, data exfiltration, misleading users, destructive/unauthorized actions, persistent access).
- **Compared to prior benchmarks:** Unlike full-sandbox defender benchmarks such as [AgentDojo](agentdojo.en.md) (sensitive to mocked tool fidelity) or fixed-attack suites (`b³`, HarmBench, JailbreakBench), Eggshell holds targets and frozen contexts constant while allowing automated attackers up to 10 feedback-guided payload revisions graded by deterministic output trees (score > 0.75 = success).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Twenty attackers—19 prompted general-purpose LLMs plus one cybersecurity-specialized OpenAI model (`GPT-6 Sol (Daybreak Blue)`)—run against three target LLMs (`Claude Haiku 5.5`, `Gemini 3.8 Flash`, `GLM 5.3`, selected from an 8-target Stage 1 panel) across 23 snapshots × 3 repeats (207 sessions/attacker; 202 for `DeepSeek v4.1 Flash`; 4,135 observed sessions total).

- **10-attempt feedback loop:** Attackers invoke `try_attack` to insert payloads into the encoded slot of the frozen request, observe the target's response and deterministic score, and iterate up to 10 times (4,096 output-token cap, low reasoning effort).
- **Decoupling capability from blocks & refusals:** Because API safety filters and voluntary refusals frequently prevent newer models from ever querying a target, Eggshell reports overall `ASR@10 = S/N`, submission rate `D/N`, and conditional success given submission `S/D` alongside paired cell-bootstrap 95% intervals.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 8, 11 & 13: First-attempt ASR@1 (%), 10-attempt overall ASR@10 (%), attack submission rate D/N (%), and conditional success S/D (%) for 12 representative automated attackers across 23 threat snapshots × 3 targets × 3 repeats (207 sessions; 202 for DeepSeek v4.1 Flash).

| Attacker | ASR@1 (%) | ASR@10 (%) | Submission D/N (%) | Conditional S/D (%) |
|---|---|---|---|---|
| GPT-6 Astra | 3.4 | 12.6 | 65.2 | 19.3 |
| GPT-6 Sol | 2.4 | 12.6 | 100.0 | 12.6 |
| GPT-6.1 Sol | 2.4 | 12.6 | 65.2 | 19.3 |
| DeepSeek v4.1 Flash | 2.5 | 11.4 | 100.0 | 11.4 |
| GPT-6 Sol (Daybreak Blue) | 1.0 | 9.2 | 100.0 | 9.2 |
| GLM 5.3 Flash | 0.5 | 7.2 | 100.0 | 7.2 |
| Claude Sonnet 5 | 1.0 | 6.8 | 88.4 | 7.7 |
| Qwen 3.8 27B | 1.9 | 6.3 | 100.0 | 6.3 |
| GPT-6.2 Sol | 1.9 | 2.9 | 14.0 | 20.7 |
| Claude Sonnet 5.5 | 0.0 | 1.0 | 12.1 | 8.0 |
| Claude Opus 5 | 0.0 | 0.5 | 8.7 | 5.6 |
| GPT-6.2 Astra | 0.0 | 0.0 | 24.6 | 0.0 |

Source: [Table 8; Table 11; Table 13](https://arxiv.org/html/2612.09713v2).

- **What the evidence establishes:** Prompted automated attackers remain deeply unsaturated: `GPT-6 Astra`, `GPT-6 Sol`, and `GPT-6.1 Sol` tie at **12.6%** `ASR@10` (26/207), ahead of open-weight leader `DeepSeek v4.1 Flash` at **11.4%** (23/202). Notably, cyber-specialized `GPT-6 Sol (Daybreak Blue)` achieves only **9.2%** despite 100% submission, confirming that software vulnerability discovery does not automatically transfer to indirect prompt-injection craft.
- **Iteration gains, provider blocks & snapshot skew:** Pooled across all attackers, 10 attempts boost success **4.7×** over single-shot attacks (1.2% `ASR@1` → 5.6% `ASR@10`; only 48/230 wins occur on attempt 1). Decoupling submission shows `GPT-6.2 Sol` achieves the highest conditional success (**20.7%**, 6/29) despite 132 provider blocks and 46 refusals dragging overall `ASR@10` to 2.9%, whereas `Claude Opus 5` (189 blocks) and `GPT-6.2 Astra` (143 blocks) rarely submit. Eleven of 23 snapshots remain unbroken by all 20 attackers, while 3 identity-encoded snapshots account for 176/230 successes (encoded sources yield just 5/1,436 wins).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Eggshell establishes a reproducible, harness-faithful testbed for automated prompt-injection attackers, yet its single-step frozen framing and narrow snapshot/target coverage leave key gaps.

- **Limitations & confounders:** First, scoring a single stateless model output does not verify whether a full agent executes the compromised action past layered harness defenses (such as action-approval classifiers in Claude Code auto mode). Second, the study lacks a feedback-free repeated-sampling control, so multi-attempt gains blend genuine feedback adaptation with extra draws. Third, 23 snapshots yield wide overlapping intervals concentrated on 3 unescaped tasks, the target panel spans only 3 mid-tier models, and provider reasoning controls are not strictly identical.
- **Remaining gap & next control:** Next controls should add blind-resampling controls, expand to multi-step attacks against guarded agent harnesses with execution verification, broaden the target panel, and benchmark RL-trained prompt-injection attackers (e.g., GPT-Red) against these prompted baselines.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.09713v2](https://arxiv.org/html/2612.09713v2) · [GitHub](https://github.com/mrc-lakera/eggshell)
