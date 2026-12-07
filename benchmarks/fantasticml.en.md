# FantasticML: Expert-Verified Evaluation of Agents at the Frontier of ML Research

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-02` · [Original source](https://arxiv.org/html/2612.03329v1)<br>
> **Claude Code / Claude Fable 5.2 — Mean Task Score (0–100): 34.7** (34/48 above human SOTA; 18 sole-best results); **Claude Code / Claude Opus 5.5 — Mean Task Score (0–100): 31.0** (31/48 above human SOTA; GPT-6.2 Astra at 30.0 (28/48))<br>
> <sub>Table 2, single-run mean score (0–100 reference-free Units of Progress) and count of tasks beating reproduced human SOTA (mean 28.9) across all 48 FantasticML frontier ML research tasks. <em>Single run per task coupled to vendor-native harnesses; safety classifier refusals substitute fallback model scores on 1 task for Claude models and 2 tasks for GPT-6.2 Astra.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](fantasticml.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/fantasticml.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-02` |
| **Core Focus** | An expert-verified benchmark of 48 active 2026 ML research questions across seven areas, reproducing a median of 10 competing methods per task inside red-teamed Harbor GPU containers and scoring agents on a reference-free Units of Progress scale. |
| **Evaluation Facets** | `Data code generation` · `ML engineering` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.03329v1) · [💻 Code](https://github.com/imbernoulli/fantastic-ml) · [🌐 Project](https://fantastic-ml.com) · [📊 Results JSON](../data/results/fantasticml.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/bb094f913ae1d81a0683274218c380ee5ddb62f4) |
| **Related Benchmarks** | [DeltaScience](deltascience.en.md) · [RecurSciBench](recurscibench.en.md) · [DA-Code](da-code.en.md) · [BuggyMLE (BuggyMLEBench-Lite)](buggymle.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/fantasticml-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/fantasticml-light.svg" />
  <img alt="FantasticML primary-track score comparison chart (Mean Task Score (0–100))" src="../assets/charts/fantasticml-light.svg" width="100%" />
</picture>

<sub>Mean Task Score (0–100) · 14 recorded entries · 7 backbone models · Best recorded: 34.7 (Claude Code (max effort) / Claude Fable 5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/fantasticml.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary arXiv HTML full text (abstract, introduction, Tables 1–5, expert-agent task construction and anti-hacking protocol, reference-free Units of Progress scaling, full 7-model evaluation and safety-refusal fallbacks, agent behavior annotation, FanML-Alchemy predictor, and discussion/appendix structure) and verified the official GitHub repository and live leaderboard respond online. No experiment reproduction.

[arXiv:2612.03329v1](https://arxiv.org/html/2612.03329v1) · [Official code](https://github.com/imbernoulli/fantastic-ml) · [Official website](https://fantastic-ml.com)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

FantasticML shifts ML-engineering agent evaluation from single-paper reproduction or static Kaggle pipelines to **48 expert-verified, active 2026 ML research questions**, pairing multi-baseline reproduction under one fair protocol with a **reference-free Units of Progress** scoring scale that keeps rising past human SOTA without saturating.

- **48 expert-curated frontier research tasks:** Each task is co-developed and audited by at least two field experts alongside builder agents across seven areas: Language Models (11 tasks, e.g., Model Merging, Training–Inference Mismatch, Linear Attention, Pretraining Optimizers, Looped LMs, Cross-Layer Information Reuse), Robotics & RL (12), ML Systems & Efficiency (6, e.g., PTQ, Speculative Decoding, Delta-Rule Kernels), Generative Models & Vision (5), AI for Science (6), AI for Engineering (3, including Neural Operators, Chip Macro Placement, Order-Book Generation), and Interpretability, Theory & Robustness (5). Each task reproduces a median of 10 competing methods (range 4–34, over half published in 2025–2026) and evaluates across a median of 4 generalization/transfer settings (running 3–10 seeds on noisy metrics).
- **Reference-free Units of Progress scale:** Analyzing 812 bounded-metric SOTA series (5,967 records across 490 benchmarks from Papers with Code and Epoch AI), the authors observe that each new SOTA closes a roughly constant fraction of the remaining gap to the metric bound. They define a 0–100 score $\ln((g(x_s)+f)/(g(x)+f))/\ln((g(x_s)+f)/f)$ anchored only on zero skill $x_s$, bound $x^\star$, and measurement noise floor $f$—requiring no heuristic reference anchors and continuing to rank gains above human SOTA.
- **Anti-hacking verifier & lightweight proxy (`FanML-Alchemy`):** Tasks restrict edits to declared code regions, re-execute submissions in a separate unprivileged Harbor verifier container enforcing parameter/compute/step limits, and undergo pre-release red teaming against active tampering and passive shortcuts (weight hard-coding, test-branch switching, environment hooks). The repository also releases `FanML-Alchemy`, 128 tool-free experiment-ordering questions built from real task logs to predict full-suite agent capability cheaply.
- **Compared to prior benchmarks:** Relative to Kaggle-focused MLE-bench or narrower single-baseline suites such as MLAgentBench, DeltaML-Bench, and AI4AI-Bench, FantasticML scales expert-audited multi-baseline reproduction across 48 live research frontiers, eliminates reference-anchored score saturation, and pairs quantitative scores with expert code reviews distinguishing genuine mechanistic insight from incremental technique stacking.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All 48 tasks execute inside Harbor containers with digest-pinned images on up to 6 H100/H200 GPUs per task. Verifying a task's slowest reference method averages ~9 wall-clock hours (~23 H100-hours; up to ~25 h / 80 H100-hours), and each agent receives at least that time rounded up to a multiple of 6 hours with CLI, GPU, and network access before submitting code to an isolated verifier container. Evaluating a single model across all 48 tasks requires roughly 3,000 H100-hours.

- **Developer-native harness pairing:** Seven frontier models run once per task at maximum available reasoning effort inside their developer's coding harness: `Claude Fable 5.2`, `Claude Opus 5.5`, and `Qwen4-Max` in Claude Code; `GPT-6.2 Astra` in Codex CLI; `Gemini 4 Carbon` in Antigravity; `Muse Wonder Full` in Muse Code; and `Kimi K3.1 Pro` in Kimi Code.
- **Safety classifier refusals and fallback scoring (key confounder):** Provider safety classifiers (frontier LLM development, biology, offensive cybersecurity) interrupted runs on 17 tasks. Most completed upon rerun, but on `Protein Inverse Folding` both `Claude Fable 5.2` and `Claude Opus 5.5` are scored via their fallback model, and `GPT-6.2 Astra` uses `GPT-6 Astra` fallback results on `Availability Poisoning` and `Protein Inverse Folding` (flagged in red in Table 2 and included in reported means).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (FantasticML full 48 frontier ML research tasks, 0–100 Units of Progress scale): mean task score, count of tasks beating reproduced human SOTA (mean 28.9), and count of sole-best agent results across 7 frontier models evaluated for one run per task in their native harnesses at maximum reasoning effort (including fallback scores on refused tasks).

| Model | Mean Task Score (0–100) | Tasks Above Human SOTA (/48) | Best Agent Results (/48) |
|---|---|---|---|
| Claude Fable 5.2 | 34.7 | 34 | 18 |
| Claude Opus 5.5 | 31.0 | 31 | 6 |
| GPT-6.2 Astra | 30.0 | 28 | 13 |
| Gemini 4 Carbon | 28.7 | 27 | 5 |
| Muse Wonder Full | 27.0 | 24 | 4 |
| Qwen4-Max | 24.9 | 13 | 2 |
| Kimi K3.1 Pro | 24.6 | 12 | 0 |

Source: [Table 2 and Sections 5.1–5.2 (cross-checked with live leaderboard)](https://arxiv.org/html/2612.03329v1).

- **What the comparison supports:** (1) **Broad super-SOTA reach with large remaining headroom:** At least one agent beats the reproduced human SOTA (28.9 mean) on 45 of 48 tasks across all seven areas, led by `Claude Fable 5.2` (34.7 mean; 34/48 above SOTA), `Claude Opus 5.5` (31.0; 31/48), and `GPT-6.2 Astra` (30.0; 28/48). Yet human SOTA sits below 50 on 44/48 tasks and even the best agent stays below 50 on 37/48, preserving wide non-saturating headroom. (2) **Breadth more than conceptual depth:** Expert reviews of winning submissions show that most leading runs skillfully integrate cross-subfield techniques rather than inventing new paradigms—although strong exceptions exist (e.g., `Gemini 4 Carbon` and `Claude Fable 5.2` diagnosing decoder layers before designing Cross-Layer Information Reuse), whereas other runs stack unprincipled heuristics (`GPT-6.2 Astra` combining nine disparate components). (3) **High proxy correlation with behavioral residuals:** On the 46 fallback-free tasks, the 128-question tool-free `FanML-Alchemy` score correlates at `r = 0.92` (`p = 0.0006` exact permutation test) with full agent mean score; residuals capture execution discipline (`Claude Fable 5.2` outperforms its proxy by testing ideas rigorously against noise, while `GPT-6.2 Astra` underperforms its judgment due to unprincipled stacking and disallowed shortcuts).
- **Strongest alternative explanations & score boundary:** Each model completes only a single agent run per task while coupled to its vendor-specific harness (and network access), so rankings measure joint *Model × Harness × literature lookup* performance rather than pure base-model scientific reasoning; additionally, fallback models substitute for 1–2 safety-refused tasks in the Claude and GPT-6.2 Astra means.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

FantasticML sets a high-rigor, red-teamed coordinate for evaluating frontier ML research agents, yet single-run variance, harness coupling, refusal fallbacks, and fixed-problem framing leave explicit boundaries.

- **Limitations & confounders:** First, the ~3,000 H100-hour cost per full evaluation limits every model to a single run per task without multi-run confidence intervals, and pairs models with heterogeneous native harnesses (with `Qwen4-Max` running on Claude Code) under unmatched token/compute spend. Second, agents have network access during development, making it hard to disentangle novel algorithmic synthesis from retrieving and recombining recent public methods. Third, safety classifiers intermittently blocked 17 tasks and forced fallback scoring on 1–2 tasks, while provider-withheld or rewritten reasoning traces limit behavioral trace auditing. Fourth, fixing codebases, editable ranges, and metrics prevents measuring paradigm-shifting research that reformulates the problem itself.
- **Remaining gap & next control:** Next iterations should run matched-harness and multi-seed replications on a core subset to decouple model vs. harness variance, add an offline no-web control arm to separate retrieval recombination from independent discovery, report GPU-hour and dollar efficiency Pareto curves, and progressively expand open-ended problem formulation as agent alignment improves.
<!-- EVIDENCE:limitations:END -->
