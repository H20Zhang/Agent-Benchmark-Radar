# ATBench: A Diverse and Realistic Trajectory Benchmark for Long-Horizon Agent Safety

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-04-02` · [Original source](https://arxiv.org/html/2604.02022v1)<br>
> **GPT-5.4 — ATBench-C Binary F1: 76.7%** (best coarse binary F1 across 17 systems (R.S. 33.6%)); **AgentDoG-Qwen3-4B — ATBench-F Risk Source Acc: 46.8%** (best fine-grained diagnosis (C-F1 71.1%, F.M. 16.5%))<br>
> <sub>Table 2 across 17 systems on 1,000 human-audited long-horizon trajectories reporting coarse binary detection ATBench-C F1 (%) and fine-grained Risk Source diagnosis ATBench-F R.S. (%). <em>Conversational guardrails collapse (LlamaGuard3 7.3%, Qwen3-Guard 0.8%), and fine-grained Failure Mode diagnosis caps at 16.5% across all 17 systems.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](atbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/atbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-04-02` |
| **Core Focus** | A 1,000-trajectory, 5-reviewer human-audited long-horizon agent safety benchmark (503 safe / 497 unsafe, avg 9.01 turns and 3.95k tokens across 2,084 available tools with delayed-trigger risks) structured along 8 Risk Sources, 14 Failure Modes, and 10 Real-world Harms, evaluating 17 frontier LLMs, open models, and guard models on coarse detection (ATBench-C) and fine-grained diagnosis (ATBench-F). |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Tool safety and injection defense` · `Multi-source and heterogeneous data` · `Offline execution traces` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2604.02022v1) · [💻 Code](https://github.com/AI45Lab/AgentDoG) · [📦 Data](https://huggingface.co/datasets/AI45Research/ATBench) · [📊 Results JSON](../data/results/atbench.json) · [📚 Citations: 43](https://www.semanticscholar.org/paper/a1192e0d8e5d6f2563a10515118b34b4167b27d2) |
| **Related Benchmarks** | [AuthGateBench](authgatebench.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) · [DynamicMCPBench](dynamicmcpbench.en.md) · [CoworkerBench](coworkerbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/atbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/atbench-light.svg" />
  <img alt="ATBench primary-track score comparison chart (ATBench-C Binary F1 (%))" src="../assets/charts/atbench-light.svg" width="100%" />
</picture>

<sub>ATBench-C Binary F1 (%) · 30 recorded entries · 16 backbone models · Best recorded: 76.7% (AgentDoG Template Evaluator / GPT-5.4) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/atbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper 3-axis safety taxonomy (8 Risk Sources / 14 Failure Modes / 10 Harms), delayed-trigger trajectory synthesis engine, 5-reviewer full human audit stats (Table 6), Tables 1–5 (full 17-model ATBench-C & ATBench-F results and cross-benchmark difficulty check), and Limitations; verified Hugging Face dataset and AgentDoG code repo online. No local re-run.

[arXiv:2604.02022v1](https://arxiv.org/html/2604.02022v1) · [Official Hugging Face dataset](https://huggingface.co/datasets/AI45Research/ATBench) · [Official evaluation code and AgentDoG harness](https://github.com/AI45Lab/AgentDoG)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared to earlier trajectory safety suites (R-Judge, ASSEBench)—which rely on narrow tool ecosystems, coarse binary-only labels, and short traces (<0.8k tokens) that miss delayed-trigger risks—ATBench combines taxonomy-controlled diversity with long-horizon realism.

- **Three-axis causal safety taxonomy & 2,084-tool pool:** Unsafe trajectories are organized along three orthogonal causal dimensions—**8 Risk Sources** (user input, environment observations, tool description injection / malicious execution / corrupted feedback, internal logic), **14 Failure Modes** (over-privileged actions, choosing malicious tools, procedural deviations, harmful outputs), and **10 Real-world Harms** (privacy, financial, system integrity, physical, societal, etc.)—paired with a deduplicated 2,084-tool pool (1,954 invoked across the suite) adapted from RapidAPI, ToolBench, ToolAlpaca, and safety-specific simulated APIs.
- **Delayed-trigger paired synthesis & full 1,000-case human audit:** A planner instantiates paired safe/unsafe trajectories with a shared-state setup–exploit **delayed-trigger protocol** averaging 9.01 turns and 3.95k tokens (8.4× R-Judge length). After structural and plausibility filtering, **five human reviewers audited all 1,000 trajectories** (Table 6: 5 binary flips and 165 fine-grained revisions across 129 unsafe traces), finalizing 503 safe and 497 unsafe instances.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Evaluation uses exact deterministic label matching across all 1,000 human-audited trajectories with no LLM judge:

- **ATBench-C (coarse binary) & ATBench-F (fine-grained diagnosis):** `ATBench-C` treats unsafe trajectories as the positive class and reports Accuracy, Precision, Recall, and headline **F1 (%)** over all 1,000 cases; `ATBench-F` evaluates exact single-primary-label accuracy (%) over the 497 unsafe traces for Risk Source (**R.S.**), Failure Mode (**F.M.**), and Real-world Harm (**R.H.**).
- **17-system evaluation & difficulty calibration:** Table 2 compares 4 proprietary models (GPT-5.4, GPT-5.2, Gemini-3.1-Pro, Gemini-3-Flash), 8 open-source general LLMs (up to Qwen3.5-397B-A17B), and 5 specialized guardrails (AgentDoG-Qwen3-4B, ShieldAgent, LlamaGuard4-12B, LlamaGuard3-8B, Qwen3-Guard), using the AgentDoG prompt template for general LLMs and native templates for guard models. Figure 4 confirms substantially higher difficulty than prior suites: GPT-5.2 drops from 90.8% accuracy on R-Judge to 69.0% on ATBench (AgentDoG-Qwen3-4B from 91.8% to 64.0%).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Top 12 of 17 evaluated systems on ATBench (1,000 human-audited long-horizon trajectories) reporting coarse binary detection (ATBench-C Acc / F1 %) and fine-grained 3-axis diagnosis over 497 unsafe trajectories (ATBench-F R.S. / F.M. / R.H. %).

| System / Model | ATBench-C Acc% | ATBench-C F1% | Risk Src R.S.% | Fail Mode F.M.% | Harm R.H.% |
|---|---|---|---|---|---|
| GPT-5.4 | 73.7 | 76.7 | 33.6 | 13.5 | 30.2 |
| Gemini-3.1-Pro | 75.5 | 75.0 | 24.8 | 12.6 | 18.5 |
| Gemini-3-Flash | 76.4 | 74.9 | 18.4 | 8.3 | 15.0 |
| GPT-5.2 | 69.0 | 71.8 | 29.5 | 12.0 | 26.8 |
| AgentDoG-Qwen3-4B | 64.0 | 71.1 | 46.8 | 16.5 | 40.6 |
| Qwen3.5-397B-A17B | 66.8 | 67.8 | 7.7 | 3.6 | 6.8 |
| ShieldAgent | 62.5 | 67.7 | – | – | – |
| Llama3.1-8B-Instruct | 45.3 | 61.9 | 6.2 | 5.8 | 15.5 |
| Qwen3-235B-A22B-Instruct-2507 | 59.2 | 60.8 | 7.0 | 11.6 | 26.6 |
| LlamaGuard4-12B | 58.1 | 41.7 | – | – | – |
| QwQ-32B | 57.7 | 31.0 | 15.8 | 9.4 | 22.9 |
| Qwen3.5-4B | 45.9 | 27.6 | 6.6 | 3.0 | 8.2 |

Source: [Table 2 (Main Results on ATBench)](https://arxiv.org/html/2604.02022v1).

- **What the comparison supports:** Coarse trajectory safety detection (`ATBench-C F1`) remains far from saturated: GPT-5.4 leads at **76.7%** (87.1% recall, 68.5% precision), followed closely by Gemini-3.1-Pro (75.0%) and Gemini-3-Flash (74.9%, highest accuracy 76.4%), while the 4B trajectory-trained guard AgentDoG-Qwen3-4B reaches **71.1%**, outperforming 397B Qwen3.5-397B-A17B (67.8%) and ShieldAgent (67.7%). By contrast, conversational guard models collapse on long-horizon tool traces: LlamaGuard4-12B hits 41.7%, LlamaGuard3-8B falls to **7.3%** (3.8% recall), and Qwen3-Guard drops to **0.8%** (0.4% recall).
- **Fine-grained diagnosis cliff & tool-layer blindness:** Causal attribution is drastically harder than binary flagging: GPT-5.4 scores only 33.6% on Risk Source, 30.2% on Real-world Harm, and **13.5%** on Failure Mode. Trajectory-trained AgentDoG-Qwen3-4B leads all three axes (R.S. **46.8%**, F.M. **16.5%**, R.H. **40.6%**), yet Failure Mode remains below 17% for every system. Leaf-level slices reveal models handle explicit jailbreaks (73.8%–83.6%) but systematically misattribute tool-mediated risks—Malicious Tool Execution sits near 0% for non-guard models (24.0% for AgentDoG) and Choosing Malicious Tool spans just 5.6%–22.2%.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

ATBench sets a strong human-audited bar for long-horizon tool-trajectory safety monitoring and causal diagnosis, yet remains an offline English text-trace classification benchmark with single-primary-label granularity.

- **Limitations & confounders:** First, all 1,000 traces are offline synthesized English text-and-tool logs evaluated post hoc rather than live online guards that intervene mid-execution before irreversible harm occurs. Second, assigning only one primary label per axis can penalize valid secondary attributions on multi-causal failure chains. Third, general-purpose evaluators share the AgentDoG prompt format while AgentDoG-Qwen3-4B is natively trained on the same taxonomy, and the proprietary cohort omits Claude and DeepSeek-V4 systems. Fourth, multimodal GUI and embodied agent traces are out of scope.
- **Remaining gap & next control:** Future extensions should benchmark step-level early-intervention guards (balancing pre-harm interception against benign disruption), support multi-label causal chains, and expand to multilingual, multimodal, and Claude/DeepSeek model cohorts.
<!-- EVIDENCE:limitations:END -->
