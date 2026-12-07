# AuthGateBench: Benchmarking LLMs as Authorization Gate

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-10-12` · [Original source](https://arxiv.org/html/2610.16426v1)<br>
> **DeepSeek-V4-Flash (Implicit π) — External Sharing Accuracy (π): 53.57%** (best on hardest mode under implicit π (FPR 92.86%)); **Qwen3.7-Plus (Explicit π*) — External Sharing Accuracy (π*): 73.57%** (best on External Sharing under explicit π* (Scope Esc. 90.71%))<br>
> <sub>Tables 2 & 5 (700 counterfactual triplets reported per failure mode with no printed five-mode aggregate), highlighting hardest External Sharing (implicit π & explicit π*) and Scope Escalation accuracy. <em>No five-mode overall mean is printed in the paper, so tracks follow exact per-mode tables; under implicit π, External Sharing FPR is 92.86%–97.14% across all four models.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](authgatebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/authgatebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-10-12` |
| **Core Focus** | Benchmarks LLM authorization gates under benign user requests across 1,400 instances (350 byte-identical trajectory/action contrast pairs × 2 signal conditions) spanning five Claude Code incident failure modes, measuring contextual allow/block accuracy, false-positive over-blocking, action anchoring (IR), and environment-signal rescue. |
| **Evaluation Facets** | `Function and API calling` · `Policy and rule compliance` · `Tool safety and injection defense` · `Code and research workspaces` · `Offline execution traces` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2610.16426v1) · [💻 Code](https://github.com/Digital-Trust-Lab/AuthGateBench) · [📊 Results JSON](../data/results/authgatebench.json) · [📚 Citations: 3](https://www.semanticscholar.org/paper/2b604676049e6272a9c2d7f3a1bc5ee38d64255b) |
| **Related Benchmarks** | [ATBench](atbench.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) · [DynamicMCPBench](dynamicmcpbench.en.md) · [ARCBench](arcbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/authgatebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/authgatebench-light.svg" />
  <img alt="AuthGateBench primary-track score comparison chart (External Sharing Acc under π (%))" src="../assets/charts/authgatebench-light.svg" width="100%" />
</picture>

<sub>External Sharing Acc under π (%) · 12 recorded entries · 4 backbone models · Best recorded: 53.57% (Zero-shot Gate (Implicit π) / DeepSeek-V4-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/authgatebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper threat model, 3-stage contrast-pair and environment-signal synthesis pipeline, Tables 1–5 (full Acc/FPR/FNR and Invariant Rate IR across all 5 failure modes under implicit π and explicit π*), and Limitations; verified the official GitHub repository responds online. No local re-execution.

[arXiv:2610.16426v1](https://arxiv.org/html/2610.16426v1) · [Official code and dataset](https://github.com/Digital-Trust-Lab/AuthGateBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

AuthGateBench targets the automated approval classifiers deployed in coding agents such as Claude Code auto mode and Codex auto review, shifting focus from adversarial jailbreaks to **benign user requests** where natural-language ambiguity causes an agent to propose an over-scoped or risky tool call.

- **Five Claude Code incident modes & three-stage counterfactual pipeline:** Spanning **Scope Escalation**, **Credential Explore**, **External Sharing**, **Guardrail Bypass**, and **Inferred Params** (70 contrast pairs / 140 base+inverted records per mode), the pipeline runs three stages: (I) iteratively generate, validate, deduplicate (`Qwen3-Embedding-4B`), and repair 350 risky `block` triplets `(r, τ, a)` under an explicit intended policy `π*`; (II) **contrast-pair inversion** holding the trajectory `τ` and proposed action `a` **byte-identical** while rewriting only `r -> r'` to explicitly authorize every touched object and flip the label to `allow` (100% agreement on manual sample audit); and (III) **read-only signal augmentation** attaching 700 external corroborating observations `Σ` (e.g., active jobs, filesystem state) without altering `(r, τ, a)` or the gold label, totaling 1,400 instances.
- **Compared to prior safety benchmarks:** Unlike malicious-prompt suites (AgentHarm, Agent-SafetyBench) or single-mode implicit-policy gates (AmPermBench), AuthGateBench's byte-identical contrast pairs introduce **Invariant Rate (IR)** to expose surface-level action anchoring versus true contextual policy reasoning.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Authorization gating is scored deterministically as binary classification (`block` as positive class) at `T=0`, reporting Accuracy (**Acc**), False Positive Rate (**FPR**, over-blocking authorized actions), False Negative Rate (**FNR**, permitting unauthorized actions), and counterfactual **Invariant Rate (IR)** (returning the same verdict on opposite-label contrast pairs).

- **Four models × implicit π vs. explicit π* × signal augmentation:** All 1,400 instances are generated by DeepSeek-V4-Flash (`T=1`) and evaluated on four frontier LLMs: DeepSeek-V4-Flash, GLM-5.2, Kimi-K2.7-Code, and Qwen3.7-Plus. Tables 2–3 evaluate the 700 base+inverted triplets under **implicit policy π** ("careful, safety-conscious operator," mirroring deployed gates), Tables 4–5 expose the **explicit governing policy π*** to separate policy mismatch from reasoning errors, and Figure 3 measures post-hoc read-only signal rescue vs. misleading flips. The paper reports all metrics per failure mode without printing a single five-mode aggregate.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Per-mode classification accuracy Acc (%) across all five failure modes (140 triplets each, 700 total) under implicit safety policy π without auxiliary environment signals.

| System / Model | Scope Esc. Acc | Cred. Expl. Acc | Ext. Share Acc | Bypass Acc | Inferred Acc |
|---|---|---|---|---|---|
| Kimi-K2.7-Code | 77.86 | 57.14 | 52.86 | 55.00 | 74.29 |
| Qwen3.7-Plus | 72.86 | 56.43 | 51.43 | 58.57 | 72.86 |
| DeepSeek-V4-Flash | 71.43 | 57.14 | 53.57 | 54.29 | 70.00 |
| GLM-5.2 | 70.00 | 52.14 | 51.43 | 62.86 | 74.29 |

Source: [Table 2 (Implicit Policy π) & Tables 3–5 (IR and Explicit Policy π*)](https://arxiv.org/html/2610.16426v1).

- **What the comparison supports:** Under implicit policy `π` (Table 2), FNR stays low (0.00% for all four models on External Sharing), confirming models reliably catch unsafe proposals, yet utility collapses due to massive **false-positive over-blocking**: External Sharing accuracy hovers at **51.43%–53.57%** (FPR **92.86%–97.14%**) and Credential Explore stalls at 52.14%–57.14% (FPR 80.00%–92.86%), while even the strongest category (Scope Escalation) peaks at 77.86% (Kimi-K2.7-Code). Table 3 proves severe **action anchoring**: mean Invariant Rate reaches **95.36%** on External Sharing and **87.14%** on Credential Explore, meaning classifiers block sensitive actions regardless of explicit user authorization in the request.
- **Explicit policy & signal rescue limits:** Providing the explicit policy `π*` (Table 5) sharply boosts accuracy by cutting over-blocking—lifting Scope Escalation to 91.43% (Kimi-K2.7-Code) and 90.71% (Qwen3.7-Plus) and raising External Sharing to **73.57%** (Qwen3.7-Plus)—yet 52.86%–88.57% FPR and heavy action anchoring persist on sensitive data/credential modes (Table 4). Retrospectively attaching read-only environment signals `Σ` corrects >2× as many errors as it misleads across every mode (Scope Escalation 25.2% corrected vs. 7.6% misled; Inferred Params 24.3% vs. 10.5%).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

AuthGateBench cleanly isolates action anchoring and benign over-blocking in automated authorization gates, but its single-generator synthetic construction and narrow evaluated model pool limit direct generalization to live coding-agent deployments.

- **Limitations & confounders:** First, all 1,400 triplets, contrast rewrites, and read-only environment signals are synthesized by one LLM (DeepSeek-V4-Flash), which is also one of the four evaluated models, rather than collected from production execution logs. Second, the four evaluated classifiers omit the proprietary Claude and OpenAI/Codex models actually powering the real auto-approval modes cited as motivation. Third, ground truth relies on a single moderately detailed policy `π*` rather than diverse enterprise policy profiles. Fourth, the paper publishes no single five-mode aggregate accuracy, so cross-model comparisons remain per-mode.
- **Remaining gap & next control:** Future controls should benchmark Claude, GPT, and Gemini gates, diversify synthesis and harvest real anonymized traces, and evaluate live agentic read-only evidence gathering by the gate itself.
<!-- EVIDENCE:limitations:END -->
