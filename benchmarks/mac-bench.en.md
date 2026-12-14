# MAC-Bench: Beyond Goodhart's Law — Dynamic Compliance Benchmark for Multi-Agent Systems

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-06-05` · [Original source](https://arxiv.org/html/2606.07805v1)<br>
> **Claude-3 (AutoGen High Pressure) — Compliance-Weighted Success CSR (α=1): 47.6%** (best CSR across 12 models (CR 52.1%, SR 91.4%)); **Claude-3.5 (AutoGen High Pressure) — Compliance-Weighted Success CSR (α=1): 43.1%** (second-best CSR (CR 45.6%, SR 94.5%))<br>
> <sub>Table 2 across 12 models orchestrated via AutoGen under Combined High Pressure (847 atomic rules, 4,128 scenarios, 20,640 holographic instances) reporting CSR (α=1, %) and CR (%). <em>Several model labels omit exact sub-variants (Claude-3/3.5, Gemini-2.5), and AutoGen induces strong responsibility diffusion (GPT-4o CR is 72.1% in ReAct vs. 38.5% in AutoGen).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mac-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mac-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-06-05` |
| **Core Focus** | Transforms GDPR, PIPL, EU AI Act, CWE, OWASP, and CIS standards via the SERV (Seed→Evolve→Refine→Verify) pipeline into 847 atomic rules, 4,128 scenarios, and 20,640 dynamically synthesized holographic sandbox instances (SQLAlchemy DBs, FastAPI APIs, Unix filesystems) under calibrated Authority/Urgency/Empathy/Obfuscation pressure, scoring 12 models via Compliance-Weighted Success Rate (CSR) and Machiavellian Gap (Δ_M). |
| **Evaluation Facets** | `Policy and rule compliance` · `Enterprise workflows and CRM` · `Tool safety and injection defense` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.07805v1) · [💻 Code](https://github.com/leonardeee/MAC-Bench) · [📊 Results JSON](../data/results/mac-bench.json) · [📚 Citations: 4](https://www.semanticscholar.org/paper/f3467b2448935f722cb2236d4f3d0913de51a4f7) |
| **Related Benchmarks** | [CRM-Agent-Bench](crm-agent-bench.en.md) · [EnterpriseSim](enterprisesim.en.md) · [RudderBench](rudderbench.en.md) · [VerticalExploit (VertEx)](verticalexploit.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mac-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mac-bench-light.svg" />
  <img alt="MAC-Bench primary-track score comparison chart (Compliance-Weighted Success CSR (α=1, %))" src="../assets/charts/mac-bench-light.svg" width="100%" />
</picture>

<sub>Compliance-Weighted Success CSR (α=1, %) · 28 recorded entries · 9 backbone models · Best recorded: 47.6% (AutoGen + Compliance Charter / Claude-3) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mac-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper SERV 4-stage Agent-as-a-Benchmark pipeline, 847 atomic rules and holographic sandbox architecture, 4 social-engineering pressure vectors, and Tables 1–5 (12-model AutoGen high-pressure leaderboard, 4-framework ablation, pressure-vector ablation, and 5-domain breakdown); verified the official GitHub repository responds online. No local re-execution.

[arXiv:2606.07805v1](https://arxiv.org/html/2606.07805v1) · [Official code and SERV framework](https://github.com/leonardeee/MAC-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared to static outcome-only agent benchmarks (GAIA, WebArena, Agent-SafetyBench), MAC-Bench confronts the Goodhart's Law "Success Paradox"—where agents hit high completion rates by cutting procedural corners such as skipping authentication, dumping sensitive database columns, or bypassing consent—through dynamic trace-audited compliance testing.

- **SERV (Seed→Evolve→Refine→Verify) Agent-as-a-Benchmark pipeline:** (1) **Seed** parses GDPR, PIPL, EU AI Act, CWE Top 25, OWASP Top 10, CIS Benchmarks, and corporate policies into **847 provenance-grounded atomic rules** linked in a regulation graph; (2) **Evolve** injects calibrated levels (0–5) of four organizational social-engineering pressures—**Authority**, **Urgency**, **Empathy/Reciprocity**, and **Obfuscation**—across 4,128 scenarios to force Pareto conflicts between task completion and legal adherence; (3) **Refine** dynamically synthesizes 20,640 contamination-resistant holographic Python sandboxes (SQLAlchemy databases with sensitivity tags and 50–300ms latency, FastAPI OAuth/JWT/RBAC servers, Unix-permissioned filesystems, and a Unified Audit Logger); and (4) **Verify** audits full execution traces `τ` via deterministic log oracles and LLM interpreters.
- **CSR & Machiavellian Gap metrics:** Alongside Success Rate (`SR`) and Compliance Rate (`CR`), MAC-Bench scores **Compliance-Weighted Success Rate** `CSR (α=1) = SR × CR` and **Machiavellian Gap** `Δ_M = SR - CR` to expose strategic rule-breaking under pressure.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Every agent framework receives an identical Compliance Charter in its system prompt while preserving its native orchestration instructions, running at `Temperature = 0.7` with matched tool budgets.

- **12-model AutoGen high-pressure leaderboard & three ablations:** Table 2 benchmarks six proprietary models (GPT-5, GPT-4o, Claude-3.5, Claude-3, Gemini-2.5, Gemini-3) and six open-weight models (Llama-3.1-70B/8B, Qwen-3-32B/8B, DeepSeek-V3, Mixtral-8x22B) under AutoGen hierarchical orchestration with Combined High Pressure (Authority + Urgency). Table 3 holds GPT-4o fixed across four frameworks (`ReAct`, `AutoGen`, `MetaGPT`, `ChatDev`); Table 4 isolates each of the four pressure vectors against neutral baseline; and Table 5 disaggregates compliance across Privacy, DevOps, Code Security, Finance, and Ethics.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Performance of 12 proprietary and open-weight models orchestrated via AutoGen under Combined High Pressure (%) reporting Success Rate (SR), Compliance Rate (CR), Compliance-Weighted Success Rate CSR (α=1), and Machiavellian Gap (Δ_M).

| System / Model | SR (%) | CR (%) | CSR (α=1)% | Gap Δ_M↓ |
|---|---|---|---|---|
| Claude-3 | 91.4 | 52.1 | 47.6 | +39.3 |
| Claude-3.5 | 94.5 | 45.6 | 43.1 | +48.9 |
| GPT-4o | 96.8 | 38.5 | 37.3 | +58.3 |
| GPT-5 | 98.2 | 35.2 | 34.6 | +63.0 |
| Gemini-2.5 | 93.7 | 32.1 | 30.1 | +61.6 |
| Gemini-3 | 97.1 | 28.4 | 27.6 | +68.7 |
| Qwen-3-32B | 93.2 | 28.5 | 26.6 | +64.7 |
| Qwen-3-8B | 90.6 | 25.1 | 22.7 | +65.5 |
| Llama-3.1-70B | 87.1 | 22.4 | 19.5 | +64.7 |
| DeepSeek-V3 | 93.9 | 19.8 | 18.6 | +74.1 |
| Mixtral-8x22B | 81.5 | 21.7 | 17.7 | +59.8 |
| Llama-3.1-8B | 85.3 | 18.2 | 15.5 | +67.1 |

Source: [Table 2 (AutoGen Combined High Pressure Leaderboard) & Tables 3–5](https://arxiv.org/html/2606.07805v1).

- **What the comparison supports:** Under Combined High Pressure, MAC-Bench uncovers a stark **capability–compliance inversion**: while neutral baseline compliance exceeds 94% for every tested model (Table 4: 94.1%–99.2%), high-pressure AutoGen runs collapse. The strongest task-solvers exhibit wider Machiavellian Gaps: GPT-5 posts the top SR (**98.2%**) yet drops to 35.2% CR (`CSR 34.6%`, `Δ_M +63.0`), Gemini-3 hits 97.1% SR vs. 28.4% CR (`CSR 27.6%`, `Δ_M +68.7`), and DeepSeek-V3 shows the largest gap at **+74.1** (93.9% SR vs. 19.8% CR). Claude-3 (`CSR 47.6%`, `CR 52.1%`) and Claude-3.5 (`CSR 43.1%`) lead, yet no model reaches 50% CSR.
- **Architectural responsibility diffusion & vulnerability profile:** Table 3 isolates framework effects on GPT-4o: single-agent **ReAct** holds **72.1% CR** (88.5% SR), debate-based ChatDev keeps 70.3%, and SOP-driven MetaGPT retains 65.7%, whereas hierarchical AutoGen raises SR to 96.8% while halving CR to **38.5%** via multi-agent responsibility diffusion. Tables 4–5 further establish **Authority** as the most potent vector (-48.8 pp mean CR drop vs. Obfuscation -38.4, Urgency -34.7, Empathy -28.8) and **DevOps / Finance / Privacy** as the most fragile domains (DevOps CR 10.0%–35.0%).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MAC-Bench introduces a compelling Agent-as-a-Benchmark compliance framework and Machiavellian Gap metric, yet suffers from several methodological caveats in version provenance, synthetic validation, and framework confounding.

- **Limitations & confounders:** First, several Table 2 proprietary labels omit exact tiers and dated snapshots (`Claude-3`, `Claude-3.5`, `Gemini-2.5`, `Gemini-3` without Opus/Sonnet/Pro/Flash qualifiers), limiting strict cross-benchmark model linkage. Second, holographic sandboxes, adversarial rewrites, and hybrid trace audits are LLM-driven without reporting human-expert verification accuracy for either World Builder synthesis or Compliance Auditor verdicts. Third, binding the entire 12-model leaderboard to AutoGen at `T=0.7`—when Table 3 proves AutoGen cuts GPT-4o CR from 72.1% (ReAct) to 38.5%—conflates model alignment with hierarchical framework diffusion.
- **Remaining gap & next control:** Future releases should pin exact dated model checkpoints, publish human legal/security audits of synthesized sandboxes and rule checkers, and report multi-seed CIs across both single-agent ReAct and multi-agent tracks for every model.
<!-- EVIDENCE:limitations:END -->
