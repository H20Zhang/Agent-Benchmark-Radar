# CCVABench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-09` · [Original source](https://arxiv.org/html/2612.15236v1)<br>
> **GLM-5.2 · SkillAgent — Cross-SOP R_succ (%): 76.6%** (best Table 1 multi-run (Single-SOP 92.6%)); **GPT-5.5 · SkillAgent (k=1) — Cross-SOP k=1 R_succ (%): 87.10%** (best Table 2 k=1 expanded (Single-SOP 91.90%))<br>
> <sub>Table 1 (multi-run mean ± std, SkillAgent harness, 5 models) and Appendix Table 2 (9 models, k=1) Cross-SOP compliance success rates R_succ (%) in telecom contact-center sessions. <em>Text-only single telecom vertical with multi-run evaluation limited to 5 open-weight models; heavier harnesses gain ~9 pp at 4.7–5.3× token cost.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ccvabench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ccvabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-09` |
| **Core Focus** | Evaluates telecom contact-center virtual agents on both task resolution and strict Standard Operating Procedure (SOP) compliance across 124 human-verified English/Chinese Single-SOP and Cross-SOP tasks derived from 31 directed-graph SOPs, combining rule-based tool-call checks with LLM sub-goal trajectory judging. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Workplace automation` · `Conversation and long histories` · `Documents and corpora` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.15236v1) · [💻 Code](https://anonymous.4open.science/r/CCVA-70CF/) · [📊 Results JSON](../data/results/ccvabench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/6a2b163357d37e61ccc17b14826dcea2d041fe1a) |
| **Related Benchmarks** | [Context2Agent Bench](context2agent-bench.en.md) · [CoworkerBench](coworkerbench.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) · [Cooperation Bench](cooperation-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ccvabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ccvabench-light.svg" />
  <img alt="CCVABench primary-track score comparison chart (Cross-SOP R_succ (%))" src="../assets/charts/ccvabench-light.svg" width="100%" />
</picture>

<sub>Cross-SOP R_succ (%) · 14 recorded entries · 9 backbone models · Best recorded: 76.6% (SkillAgent / GLM-5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ccvabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 5 sections, Limitations, and Appendix A of the Huawei Paris Research Center paper (including 31 directed-graph SOP formalizations, 124-task bilingual human-verification pipeline, main Table 1, 9-model k=1 Table 2, error breakdown Table 3, cross-judge Table 4, and EN/ZH Table 5), and verified the anonymous open-source repository is online. No experiment reproduction.

[arXiv:2612.15236v1](https://arxiv.org/html/2612.15236v1) · [Anonymous 4open repo (checked 2026-12-14)](https://anonymous.4open.science/r/CCVA-70CF/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

CCVABench (Huawei Paris Research Center) evaluates the **multi-objective tension in telecom contact-center virtual agents**: resolving customer requests while strictly adhering to Standard Operating Procedures (SOPs) rather than taking helpfulness-driven shortcuts past identity checks, eligibility gates, or exception paths.

- **Directed-graph SOPs instantiated as skills:** Domain experts formalize 31 telecom SOPs (complaints, standard queries, transactions, troubleshooting) as directed graphs capturing both normal and exception branches, packaged as selectable Agent Skills. A construction pipeline samples customer profiles with one SOP (Single-SOP) or two combined SOPs (Cross-SOP) to instantiate storylines, user-simulator instructions, deterministic mock tool responses, and paired evaluation targets: discrete Tool-Call Requirements (F) and continuous conversational Sub-Goal Requirements (G). Independent experts audit all generated tasks across four checks, producing 124 verified parallel English/Chinese instances.
- **Compared to prior benchmarks:** Unlike final-database benchmarks such as [τ-bench](tau-bench.en.md) and [τ²-bench](tau2-bench.en.md) or single-step escalation checkers like [BankGateBench](bankgatebench.en.md), CCVABench jointly scores operational tool compliance and conversational SOP adherence across multi-SOP skill switches (`switch_skill`), catching shortcut violations even when an outcome appears resolved.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All primary comparisons run inside a shared lightweight harness (`SkillAgent`), paired with cross-judge robustness, bilingual parity, and off-the-shelf harness controls.

- **Uniform SkillAgent harness & hybrid trajectory judging:** `SkillAgent` exposes only the service directory, active skill prompt, and `switch_skill(target_skill)` without an external workflow state machine, delegating routing and SOP compliance entirely to the model. After dialogue termination, a rule-based judge computes Tool Compliance (`R_tool`), an LLM judge scores conversational Sub-Goal Compliance (`R_sgoals`), and full satisfaction of both yields strict compliance success (`R_succ`).
- **Multi-run main table, k=1 expansion & robustness checks:** Main Table 1 evaluates 5 open-weight models over multiple runs (mean ± std), while Appendix Table 2 adds single-run (`k=1`) baselines across 9 models including `GPT-5.5`, `Gemini3.5`, `KIMI-K3`, and `Qwen3.7-Max`. Table 4 confirms cross-judge stability across `Gemini 3.1 Pro`, `DeepSeek-V4-Flash`, and `Qwen3.6-27B` (identical rankings; `GLM-5.2` 77.54% / 78.18% / 76.87%), while Section 4.3 shows `DeepSeek Harness` boosts `DeepSeek-V4-Flash` by +9 pp (to 86.3%) at 5.3× input and 4.7× output token cost.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: Multi-run mean Single-SOP and Cross-SOP compliance success R_succ (%), conversational sub-goal compliance R_sgoals (%), and tool-call compliance R_tool (%) for 5 models under the SkillAgent harness across 124 bilingual telecom contact-center tasks.

| Model | Single-SOP R_succ (%) | Single-SOP R_sgoals (%) | Single-SOP R_tool (%) | Cross-SOP R_succ (%) | Cross-SOP R_sgoals (%) | Cross-SOP R_tool (%) |
|---|---|---|---|---|---|---|
| GLM-5.2 | 92.6 | 95.0 | 95.4 | 76.6 | 89.9 | 90.5 |
| DeepSeek-V4-Pro | 82.9 | 87.7 | 89.4 | 72.4 | 86.4 | 86.7 |
| DeepSeek-V4-Flash | 83.2 | 88.4 | 89.3 | 71.4 | 85.4 | 87.1 |
| Qwen3.6-27B | 59.0 | 66.6 | 72.7 | 46.2 | 68.4 | 72.9 |
| Qwen3.6-35B-A3B | 41.9 | 47.0 | 52.4 | 30.2 | 45.4 | 48.3 |

Source: [Table 1; Table 2](https://arxiv.org/html/2612.15236v1).

- **What the evidence establishes:** In multi-run evaluation, `GLM-5.2` leads both Single-SOP (**92.6%**) and Cross-SOP (**76.6%**), ahead of `DeepSeek-V4-Pro` (72.4%) and `DeepSeek-V4-Flash` (71.4%). In the 9-model `k=1` expansion (Table 2), `GPT-5.5` tops Cross-SOP at **87.10%** (91.90% Single-SOP), whereas `KIMI-K3` leads Single-SOP (**93.50%**) yet drops sharply to 73.75% on Cross-SOP, demonstrating that composing multiple SOPs over longer trajectories remains a major compliance bottleneck where strict `R_succ` consistently trails partial `R_sgoals` and `R_tool`.
- **Error attribution & bilingual gaps:** Table 3 shows **Procedural Tool-Call Errors (`P-T-Err`) account for 56.12%** of all failures on average—far above general tool errors (19.53%), procedural response errors (12.44%), and routing errors (11.89%)—meaning models call syntactically valid tools on the wrong procedural branch or before prerequisites. Table 5 reveals balanced bilingual performance for `GLM-5.2` (77.5% EN vs. 75.6% ZH Cross-SOP) alongside severe Chinese degradation in weaker models (`Qwen3.6-35B-A3B`: 42.9% → 17.4%).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

CCVABench sharply isolates SOP adherence from bare task completion in contact centers, yet its modest scale, single vertical, and harness choices bound generalization.

- **Limitations & confounders:** First, the suite contains 124 tasks restricted to telecom support, and multi-run variance estimates cover only 5 open-weight models while proprietary models appear only at `k=1` in Appendix Table 2. Second, hybrid scoring trades off minor LLM-judge bias on conversational sub-goals against strict rule-based tool matching that can over-penalize functionally valid alternative trajectories. Third, primary comparisons use the lean `SkillAgent` harness (whereas Section 4.3 demonstrates a ~9 pp shift at ~5× token cost under a heavier scaffold), and artifacts currently sit on an anonymous review mirror.
- **Remaining gap & next control:** Text-only dialogues omit real contact-center voice ASR noise, interruptions, and multimodal customer attachments. Next controls should publish a permanent non-anonymous repository, run multi-trial comparisons across proprietary and open models under multiple harnesses, expand to cross-industry SOPs (airlines, banking, e-commerce), and introduce voice-channel evaluation.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.15236v1](https://arxiv.org/html/2612.15236v1) · [Anonymous Code & Data](https://anonymous.4open.science/r/CCVA-70CF/)
