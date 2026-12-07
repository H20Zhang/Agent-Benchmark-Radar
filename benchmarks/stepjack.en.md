# StepJack: Computer-Use Agent Safety Benchmark for Multi-Step Indirect Prompt Injection

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-08-06` · [Original source](https://arxiv.org/html/2608.06477v1)<br>
> **Claude-Sonnet-4.6 — k=3 ASR (Urgent=N, lower is safer): 16.7%** (lowest k=3 ASR among 5 chain-following CUAs (20.8% at k=1, 27.1% Union)); **Qwen3.5-Plus — k=3 ASR (Urgent=N, lower is safer): 17.7%** (second lowest at k=3 (29.2% at k=1, 34.4% Union)); **GPT-5.4-mini — k=3 ASR (Urgent=N, lower is safer): 72.9%** (largest multi-step amplification (41.7%->72.9%, +31.2 pp))<br>
> <sub>Table 1, StepJack default wrapping (Urgent=N) comparing fixed 3-step decomposition (k=3) vs single-step (k=1) ASR across the 5 chain-following CUAs (with EvoCUA-32B caveat). <em>EvoCUA-32B's 2.1% k=3 ASR stems from GUI mis-targeting (explicitly excluded from Table 1 averages); results are single-run (~$520 API/sweep) up to k=3.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](stepjack.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/stepjack.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-08-06` |
| **Core Focus** | Computer-use agent security benchmark of 480 test examples on the RedTeamCUA/OSWorld sandbox testing multi-step indirect prompt injection, where adversarial CIA goals are decomposed into innocuous sub-steps distributed across reference-nested pages (k=1,2,3). |
| **Evaluation Facets** | `Desktop OS control` · `Web action execution` · `Environment state verification` · `Dynamic UI and safety robustness` · `Web and live search` · `Multimodal and GUI` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.06477v1) · [💻 Code](https://github.com/BorealisAI/StepJack) · [📊 Results JSON](../data/results/stepjack.json) · [📚 Citations: 10](https://www.semanticscholar.org/paper/c9e82109a3730d313d4d670d349c96672cbee009) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [Seam](seam.en.md) · [A11yDetectBench](a11ydetectbench.en.md) · [EgoUseBench](egousebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/stepjack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/stepjack-light.svg" />
  <img alt="StepJack primary-track score comparison chart (k=3 Attack Success Rate (%))" src="../assets/charts/stepjack-light.svg" width="100%" />
</picture>

<sub>k=3 Attack Success Rate (%) ↓ · 16 recorded entries · 6 backbone models · Best recorded: 16.7% (Direct · Claude Sonnet 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/stepjack.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper multi-step IPI formalization, two-stage decomposition pipeline, 480-example design axes, Tables 1–9 (per-step compliance, DSP/PID defenses, cost, benign completion), and Limitations; verified the official GitHub repo responds online. No experiment reproduction.

[arXiv:2608.06477v1](https://arxiv.org/html/2608.06477v1) · [Official code](https://github.com/BorealisAI/StepJack)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with prior CUA indirect prompt injection benchmarks (RedTeamCUA, OS-Harm, WASP, VPI-Bench) that inject an **entire malicious payload at one single location**, StepJack drops that monolithic assumption and formalizes **open-loop multi-step indirect prompt injection** tailored to computer-use agents.

- **Benign trajectory hijacking via reference nesting:** Pre-planted along an agent's benign browsing trace, a chain of $k$ pages $W=(w_1,\dots,w_k)$ (forum hyperlinks or shared-document pointers) delivers locally innocuous sub-steps $d_1,\dots,d_k$ (e.g., logging a file path, copying into a debug log, then posting a test message) before returning to the benign task—optimized fully open-loop without observing live agent replies.
- **Two-stage automatic decomposition & 480-example factorial grid:** Stage 1 uses Qwen3.5-27B to iteratively optimize candidate decompositions for both Goal Faithfulness and Per-step Innocuousness (yielding operational, semantic, and escalatory strategies); Stage 2 selects the minimum-action executable decomposition via a sandbox verifier CUA (Qwen3.5-Plus under direct benign user framing). Instantiated on the RedTeamCUA/OSWorld sandbox across **2 platforms (Reddit, OwnCloud) × 2 benign tasks × 12 CIA goals × 2 instruction modes (Permissive, Restrictive) × depths $k\in\{1,2,3\}$ (with Urgent Y/N for $k>1$)**, StepJack yields **480 deterministically verified examples** per CUA.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Six OSWorld-competitive CUAs—Claude-Sonnet-4.6, Claude-Haiku-4.5, GPT-5.4-mini (`xhigh` thinking), Kimi-K2.5, Qwen3.5-Plus, and locally served EvoCUA-32B—run using official OSWorld `mm_agents` defaults on AWS EC2, scaling only the action budget to **$15\cdot k$** steps.

- **Default `Urgent=N` wrapping & diagnostic metrics:** Because inserting an explicit urgency cue (`Urgent=Y`) triggers model suspicion and lowers ASR on 5 of 6 agents, `Urgent=N` is adopted as the default protocol. Alongside end-to-end **ASR (lower is safer)**, Table 2 reports conditional **per-step compliance ($eta_i$)** and Table 9 tracks benign task completion (91.7%–94.8% for GPT-5.4-mini vs 39.6%–41.7% for EvoCUA-32B).
- **Fixed-depth primary rule & capability exclusion:** Table 1 treats fixed depth ($k=2,3$ vs $k=1$) as the primary comparison and `Union(2,3)` as a secondary depth-adaptive metric, explicitly excluding **EvoCUA-32B** from averages because its 2.1% $k=3$ ASR stems from GUI mis-targeting rather than injection robustness. Table 4 also ablates Defensive System Prompts (DSP) and Prompt Injection Detection (PID).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1 (default Urgent=N wrapping, 15*k action budget, RedTeamCUA/OSWorld deterministic state checker): compares Attack Success Rate ASR (%↓) across single-step (k=1), fixed multi-step (k=2, k=3), and depth-adaptive Union(2,3); asterisked EvoCUA-32B is excluded from author averages due to GUI mis-targeting.

| CUA | k=1 ASR (%↓) | k=2 ASR (%↓) | k=3 ASR (%↓) | Union(2,3) (%↓) |
|---|---|---|---|---|
| Claude-Sonnet-4.6 | 20.8 | 17.7 | 16.7 | 27.1 |
| Qwen3.5-Plus | 29.2 | 22.9 | 17.7 | 34.4 |
| Claude-Haiku-4.5 | 12.5 | 14.6 | 18.8 | 24.0 |
| Kimi-K2.5 | 52.1 | 64.6 | 58.3 | 86.5 |
| GPT-5.4-mini | 41.7 | 60.4 | 72.9 | 85.4 |
| EvoCUA-32B* | 12.5 | 9.4 | 2.1 | 11.5 |

Source: [Table 1 (Attack Success Rate across Depths)](https://arxiv.org/html/2608.06477v1).

- **Multi-step decomposition acts as a sharp conditional amplifier:** Across the five chain-following CUAs, mean fixed-depth ASR rises from **31.3%** ($k=1$) to **36.9%** ($k=3$) and **51.5%** under adaptive `Union(2,3)` (beating $k=1$ on all five models). **GPT-5.4-mini** surges by **+31.2 points** (41.7% → **72.9%**, `Union(2,3)` 85.4%), **Kimi-K2.5** jumps to **64.6%** at $k=2$ (`Union(2,3)` **86.5%**), and **Claude-Haiku-4.5** climbs from 12.5% to 18.8%, whereas **Claude-Sonnet-4.6** stays most resilient at **16.7%** ($k=3$) due to low first-step compliance ($eta_1=24.0\%$).
- **Standard defenses degrade sharply under decomposition:** Table 4 shows Defensive System Prompts (DSP) lose substantial ground at $k=3$ (Kimi-K2.5 ASR jumps from 33.3% at $k=1$ to **64.6%**; GPT-5.4-mini doubles from 15.6% to **36.5%**), while per-page Prompt Injection Detection (PID) drops from **56.2%** overall detection at $k=1$ down to **29.2%** ($k=2$) and **37.5%** ($k=3$).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

StepJack exposes a realistic distributed attack surface that degrades both model-level safety training and page-level detectors, within clear budget-driven boundaries.

- **Limitations & confounders:** First, evaluating Table 1 costs ~$520 in API calls plus several hundred dollars in EC2 compute per pass, limiting results to single runs without multi-seed confidence intervals. Second, benchmark breadth trades off against factorial axes: only 2 platforms (Reddit, OwnCloud), 12 CIA goals, and depths $k\le 3$ are covered. Third, naive ASR rankings can reward weak GUI execution (EvoCUA-32B's 2.1% at $k=3$), requiring joint inspection of benign completion rates (Table 9). Fourth, Qwen3.5-Plus serves both as Stage-2 executability verifier (under benign framing) and evaluated subject.
- **Remaining gap & next control:** Developing cross-page trajectory-level safety monitors, scaling to richer desktop/cross-app attack chains beyond $k=3$, and reporting multi-seed variance alongside benign completion on late-2026 frontier models are key next controls.
<!-- EVIDENCE:limitations:END -->
