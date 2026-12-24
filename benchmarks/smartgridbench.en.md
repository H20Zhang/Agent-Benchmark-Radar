# SmartGridBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.00963v1)<br>
> **Verified Plan-Execute MCP (Cell Z · Llama-3.1-8B) — Judge Pass (%): 55.5%** (highest pass rate of 7 cells (86/155, mean 0.599)); **Verified PE + Self-Ask MCP (Cell ZS · Llama-3.1-8B) — Judge Pass (%): 51.6%** (highest mean 0.620 (80/155; vs. Direct AaT 43.2%, MCP AaT 36.8%))<br>
> <sub>Table 3: Judge pass rate (%) and mean score across 7 transport and orchestration cells on the post-freeze 31-scenario transformer core matrix × 5 trials (155 judged trials/cell, actor Llama-3.1-8B-Instruct). <em>Core matrix evaluates Llama-3.1-8B-Instruct with a single LLM judge and no confidence intervals; synthetic DGA distribution diverges from real utility fleets.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](smartgridbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/smartgridbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | An AssetOpsBench extension for smart-grid power transformer operations (36 validated scenarios, 4 tool domains: IoT, FMSR/DGA, TSFM, WO, 2,420 judged trajectories) that separates MCP protocol transport overhead from agent orchestration strategy (Agent-as-Tool vs. Plan-Execute/Verification/Self-Ask) and audits a four-rung failure-mitigation ladder. |
| **Evaluation Facets** | `MCP and multi-tool orchestration` · `Enterprise workflows and CRM` · `Workplace automation` · `Multi-step API composition` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.00963v1) · [💻 Code](https://github.com/HPML6998-S26-Team13/hpml-assetopsbench-smart-grid-mcp) · [📦 Data](https://huggingface.co/datasets/garn-garn/smartgridbench-review-artifact) · [📊 Results JSON](../data/results/smartgridbench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/0cd732e2364d7be10f0208c89bde9860b7fce183) |
| **Related Benchmarks** | [MS-Eval](ms-eval.en.md) · [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [Context2Agent Bench](context2agent-bench.en.md) · [EnterpriseSim](enterprisesim.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/smartgridbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/smartgridbench-light.svg" />
  <img alt="SmartGridBench primary-track score comparison chart (Judge Pass (%))" src="../assets/charts/smartgridbench-light.svg" width="100%" />
</picture>

<sub>Judge Pass (%) · 8 recorded entries · 2 backbone models · Best recorded: 55.5% (Verified Plan-Execute MCP (Cell Z) / Llama 3.1 8B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/smartgridbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 10 sections and Appendices A–C of the SmartGridBench paper (including four tool domains Table 1, two-axis experimental cells Table 2, 31-scenario core quality Table 3, A100 latency cohort Table 4, four-rung mitigation ladder Table 5, Section 5.3 hosted-70B top-up, Section 6 MAST failure audit, and Section 7 Limitations), and verified the official GitHub repo and HuggingFace review artifact are online. No experiment reproduction.

[arXiv:2612.00963v1](https://arxiv.org/html/2612.00963v1) · [GitHub repository (checked 2026-12-14)](https://github.com/HPML6998-S26-Team13/hpml-assetopsbench-smart-grid-mcp) · [HuggingFace review artifact (checked 2026-12-14)](https://huggingface.co/datasets/garn-garn/smartgridbench-review-artifact)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

SmartGridBench (Columbia University, mentored by IBM Research AssetOpsBench authors) targets **smart-grid power transformer diagnostics and maintenance workflows** to disentangle two routinely confounded variables in industrial agent benchmarking: **MCP protocol transport overhead** versus **orchestration architecture (Agent-as-Tool vs. Plan-Execute, Verification, and Self-Ask)**.

- **Four tool domains over a synthetic transformer fleet:** Public transformer datasets are reconciled onto a shared license-clean synthetic `transformer_id` key so a single trajectory coordinates all four AssetOpsBench-aligned tool domains (Table 1): `IoT` (telemetry and asset metadata), `FMSR` (dissolved-gas-analysis DGA and IEC/IEEE fault-mode reasoning), `TSFM` (degradation and anomaly forecasting), and `WO` (maintenance work-order creation and prioritization). The canonical corpus contains 36 validated scenarios (31 hand-authored + 5 manually vetted generated promotions, with 10 near-duplicate generated candidates rejected and 5 negative schema fixtures), exposed identically through **direct in-process Python tools** and **MCP servers**.
- **Two-axis orthogonal study & what changed compared to prior MCP benchmarks:** Compared to tool-accuracy leaderboards such as [MCP-Universe](mcp-universe.en.md), [MCP-Bench](mcp-bench.en.md), or [MCP-Atlas](mcp-atlas.en.md) that conflate transport with agent design, SmartGridBench anchors on `Cell B` (Agent-as-Tool MCP baseline): Experiment 1 holds orchestration fixed at Agent-as-Tool while comparing Direct (`A`), MCP baseline (`B`), optimized MCP transport (`C`), and optimized serving (`D`); Experiment 2 holds MCP transport fixed while varying Agent-as-Tool (`B`), Plan-Execute (`Y`), Verified Plan-Execute (`Z`), and Self-Ask follow-ons (`YS`/`ZS`), logging raw trajectories, A100 latencies, judge records, and 1,276 MAST-aligned failure rows under one auditable artifact contract.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

SmartGridBench gates every paper table through an explicit evidence registry (`evidence_registry.csv`) and isolates sample sizes across quality, latency, and hosted-70B tiers to prevent silent cross-cohort pooling.

- **Tiered evidence cohorts & scoring rubric:** Out of a 3,716-row evaluation pool, **2,420 paper-grade judged trajectories** (`include_in_paper=true`) populate the published tables. The core quality matrix (Table 3) runs the post-freeze 31 hand-authored scenarios × 5 trials (155 judged trials/cell) with `Llama-3.1-8B-Instruct` on A100 as the fixed actor and `Llama-4-Maverick-17B-128E-Instruct (FP8)` via watsonx as the 6-dimension trajectory judge (task completion, data retrieval accuracy, result verification, tool sequence, clarity/justification, and inverted hallucinations; 1 point per satisfied dimension divided by 6, passing at ≥ 0.6). Matched A100 latency claims (Table 4) use a tightly aligned 6-scenario × 5-trial cohort (30 trials/cell), while hosted `Llama-3.3-70B-Instruct` top-ups (§5.3) are reported separately with smaller budgets (45 AaT / 75 PE trials).
- **Failure audit & four-rung mitigation ladder:** Authors manually audited a 46-row stratified sample of failed trajectories (confirming 42, flagging 1 relabel and 3 evidence-thin; 34 MAST task-verification failures and 9 inter-agent orchestration failures) and evaluated a four-rung mitigation ladder (baseline → evidence guard → repair → fault-risk adjudication) over 15 post-freeze scenarios × 5 trials (75 judged trials/rung, Table 5).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Judge mean score (0–1), pass count (out of 155), and judge pass rate (%, 6-dim score >= 0.6) across 7 transport and orchestration architectures on the post-freeze 31-scenario smart-grid transformer core matrix × 5 trials (actor Llama-3.1-8B-Instruct, judge Llama-4-Maverick-17B-128E-Instruct FP8).

| Architecture Cell | Axis | Judged Trials | Judge Mean | Passes | Judge Pass (%) |
|---|---|---|---|---|---|
| Z (Verified Plan-Execute MCP) | Orchestration | 155 | 0.599 | 86 | 55.5 |
| ZS (Verified PE + Self-Ask MCP) | Follow-on | 155 | 0.620 | 80 | 51.6 |
| YS (Plan-Execute + Self-Ask MCP) | Follow-on | 155 | 0.606 | 78 | 50.3 |
| Y (Plan-Execute MCP) | Orchestration | 155 | 0.582 | 76 | 49.0 |
| A (Agent-as-Tool Direct) | Transport | 155 | 0.474 | 67 | 43.2 |
| C (Agent-as-Tool Optimized MCP) | Transport | 155 | 0.473 | 61 | 39.4 |
| B (Agent-as-Tool MCP Baseline) | Shared Anchor | 155 | 0.442 | 57 | 36.8 |

Source: [Table 3; Table 4; Table 5](https://arxiv.org/html/2612.00963v1).

- **Transport vs. orchestration disentanglement:** First, moving from direct Python tools (`A`) to baseline MCP (`B`) adds runtime overhead without lifting quality—pass rate drops from **43.2% to 36.8%** (mean 0.474 → 0.442) and matched A100 p50 latency increases from 8.51s to 12.22s (Table 4); optimized MCP transport (`C`) recovers mean score (0.473) but not pass rate (39.4%). Second, holding MCP fixed, shifting from Agent-as-Tool to Plan-Execute orchestration delivers the main quality gain: `Verified Plan-Execute (Z)` achieves the top pass rate at **55.5%** (86/155, +18.7 pp over anchor `B`) at the cost of 37.92s p50 / 94.93s p95 latency, while adding `Self-Ask` (`ZS`) yields the top mean score (**0.620**) yet lowers pass rate to 51.6%.
- **Hosted-70B check & counterintuitive mitigation ladder:** Corroborating hosted `Llama-3.3-70B-Instruct` top-ups peak on `ZS` at mean 0.644 / **52.0%** pass (39/75), confirming that scaling model size alone does not replace grounded orchestration. On the 15-scenario mitigation ladder (Table 5), only `repair` in the verified `ZS` lane produces a narrow net gain (36/75 → 37/75, +1 pass), whereas `evidence guard` and `adjudication` reduce passes by 1–9 trials (e.g., `YS` drops from 40/75 to 31/75) by surfacing unresolved evidence conflicts rather than silently passing weak answers.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and next control

SmartGridBench sets a strong systems-benchmarking precedent for auditable MCP latency-quality trade-offs, but synthetic fleet fidelity, single-actor breadth, and statistical reporting constrain generalization.

- **Key limitations & confounders:** First, although fixture values respect IEC/IEEE operational bounds, a separate statistical realism validator shows the small synthetic DGA distribution does not match a real labeled utility DGA reference distribution. Second, the main 155-trial matrix evaluates a single 8B open actor (`Llama-3.1-8B-Instruct`), with `Llama-3.3-70B-Instruct` restricted to 45/75-trial top-ups and no frontier proprietary or stronger open reasoning models tested—leaving open whether stronger backbones narrow the direct-vs-MCP gap. Third, evaluation relies on a single LLM judge (`Llama-4-Maverick-17B-128E-Instruct`) rather than full utility-engineer ground-truth grading, reports counts/means without confidence intervals or significance tests, and measures latency on only 6 scenarios.
- **Remaining coverage gap & next control:** The benchmark does not yet model live grid alarm noise, concurrent multi-asset dispatch, or safety interlocks against erroneous outage actions. The next control should benchmark multiple frontier and open-weight models across the full 36-scenario direct/MCP matrix with bootstrap confidence intervals, calibrate DGA statistics against real utility distributions, and validate LLM-judge passes against blind power-engineer grading.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.00963v1](https://arxiv.org/html/2612.00963v1) · [GitHub Repo](https://github.com/HPML6998-S26-Team13/hpml-assetopsbench-smart-grid-mcp) · [HuggingFace Artifact](https://huggingface.co/datasets/garn-garn/smartgridbench-review-artifact)
