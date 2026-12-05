# RoboLiveMem: live-world embodied robot memory benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-23` · [Original source](https://arxiv.org/html/2611.30047v1)<br>
> **Claude Opus 5.5 — Controlled ManiSkill Live state-change success: 61.5%** (best on unified single-harness controlled tier, paused 89.2%); **Claude Fable 5.1 — Realistic BEHAVIOR-1K Live success: 85.9%** (best on realistic tier, paused 93.8%)<br>
> <sub>Table 3, 16 VLMs across 29 task families and 34,176 paired paused/live episodes; on realistic state-change seeds, 8 Claude/GPT models drop from 97% paused to 50% live on average. <em>Realistic-tier runs split harnesses (Claude Code/Codex vs. custom API agent); unified cross-family comparisons should prioritize the single-harness Controlled and Semi-realistic tiers.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](robolivemem.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/robolivemem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-11-23` |
| **Core Focus** | Runs embodied memory tasks twice—paused vs. live-running world clock during model thinking—paired with decoys, null seeds, and visible twins to separate forgetting, latency, and stale-frame action. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Multimodal memory` · `Memory-driven action` · `Multimodal and GUI` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.30047v1) · [💻 Code](https://github.com/RoboLiveMem/RoboLiveMem) · [🌐 Project](https://robolivemem.github.io/) · [📊 Results JSON](../data/results/robolivemem.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/db200e10cc2715594d21a953720c69413cb27bd9) |
| **Related Benchmarks** | [AstroMemBench](astromembench.en.md) · [R²-MobileMemory](r2-mobilememory.en.md) · [MEMLENS](memlens.en.md) · [CompAct-Bench](compact-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/robolivemem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/robolivemem-light.svg" />
  <img alt="RoboLiveMem primary-track score comparison chart (Controlled Live success (%))" src="../assets/charts/robolivemem-light.svg" width="100%" />
</picture>

<sub>Controlled Live success (%) · 32 recorded entries · 16 backbone models · Best recorded: 61.5% (Live Embodied Agent / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/robolivemem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper live-memory formulation, eight instance conditions (L1–L8), three-tier simulator architecture, main results and diagnostic ablations (Tables 1–10 and Appendices A–D); verified the official project page and GitHub repository respond online. No simulator reproduction.

[arXiv:2611.30047v1](https://arxiv.org/html/2611.30047v1) · [Official code](https://github.com/RoboLiveMem/RoboLiveMem) · [Project page](https://robolivemem.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

RoboLiveMem shifts embodied agent memory evaluation from paused simulators—where the world freezes while a model deliberates—to live asynchronous environments where other actors keep mutating remembered states during inference.

- **Paired paused-vs-live clock across three tiers:** Across 29 task families and 34,176 episodes spanning 16 models (Table 4), the benchmark pairs paused-clock (`P`) and live-clock (`L`) execution across three tiers trading realism for control: Realistic (BEHAVIOR-1K, 16 home/workshop/restaurant scenes with people, robots, and machines; 5,469 episodes), Semi-realistic (MuJoCo kitchen, 8 families; 13,774 episodes), and Controlled (ManiSkill scripted multi-swaps and late reveals, 5 families; 12,053 episodes). Every family is validated against eight formal conditions (L1–L8) before evaluation.
- **Decoys, null seeds & visible twins:** Each task mixes true state-change events, look-alike decoys, and null seeds so no fixed heuristic wins. Twenty-two families include a visible twin (`V`) keeping the decisive state in camera view, allowing the live drop `P - L` to be cleanly decomposed into execution timing vs. the pure memory cost `Delta_mem = S_V - S_L`.
- **Compared to prior benchmarks:** Unlike paused robot/embodied memory benchmarks (RoboMME, MIKASA-Robo, WorldMemArena, AstroMemBench) and non-memory live-clock suites (Realtime-Bench, Gaia2), RoboLiveMem jointly requires hidden-state memory, unannounced asynchronous mutations by external actors, and visible-twin causal attribution.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Sixteen frontier proprietary and open-weight vision-language models from eight providers are tested with deterministic simulator grading and explicit harness documentation.

- **Evaluated models & harness boundary:** The 16 models include eight Claude/GPT systems (Claude Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.1; GPT-6 Astra, Luna; GPT-6.1 Sol, Terra) and eight additional models (Gemini 4 Argon/Carbon, Grok 4.7, Nova 2 Lite, plus open-weight Kimi K2.5, Qwen3-VL-235B, Gemma 3 27B, Ministral 3 14B). On Semi-realistic (MuJoCo) and Controlled (ManiSkill) tiers, all 16 models share the exact same single-call-per-step harness and observations. On the Realistic (BEHAVIOR-1K) tier, the first eight run inside Claude Code or Codex (MCP robot tools) while the last eight run in the authors' unified API tool agent.
- **Deterministic grading & diagnostic controls:** Every episode is graded deterministically by simulator ground-truth state (no LLM judge), with 95% paired bootstrap CIs over instances. Follow-up controls test fixed 2 s/decision latency, a pre-action re-observation commit check (Table 5), and offline frame-reading probes to isolate latency, stale-frame commitment, and memory updating.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: State-change event success (%) across 16 models under paused clock (P), live clock (L), and live drop (L-P); Controlled (ManiSkill, 65 seeds) and Semi-realistic (MuJoCo, 84 seeds) use one shared harness for all 16 models, whereas Realistic (BEHAVIOR-1K, 55–64 seeds) runs the first eight models in Claude Code/Codex and the remaining eight in the API agent.

| Model | Realistic P (%) | Realistic L (%) | Realistic L-P | Semi-real. L (%) | Controlled P (%) | Controlled L (%) | Controlled L-P |
|---|---|---|---|---|---|---|---|
| Claude Opus 5.5 | 100.0 | 43.8 | -56.2 | 98.8 | 89.2 | 61.5 | -27.7 |
| GPT-6 Astra | 93.8 | 79.7 | -14.1 | 100.0 | 75.4 | 50.8 | -24.6 |
| Claude Fable 5.1 | 93.8 | 85.9 | -7.8 | 95.2 | 73.8 | 50.8 | -23.1 |
| GPT-6.1 Terra | 100.0 | 56.2 | -43.8 | 95.2 | 61.5 | 49.2 | -12.3 |
| GPT-6.1 Sol | 100.0 | 68.8 | -31.2 | 98.8 | 73.8 | 47.7 | -26.2 |
| Claude Sonnet 5.5 | 98.4 | 34.4 | -64.1 | 73.8 | 60.0 | 44.6 | -15.4 |
| Gemini 4 Argon | 96.4 | 80.4 | -16.0 | 88.9 | 72.3 | 27.7 | -44.6 |
| Claude Haiku 5.5 | 95.3 | 21.9 | -73.4 | 72.6 | 33.8 | 24.6 | -9.2 |
| Grok 4.7 | 96.8 | 34.9 | -61.9 | 72.6 | 60.0 | 24.6 | -35.4 |
| GPT-6 Luna | 95.3 | 7.8 | -87.5 | 64.3 | 46.2 | 13.8 | -32.3 |
| Kimi K2.5 | 90.5 | 9.5 | -81.0 | 53.6 | 23.1 | 9.2 | -13.8 |
| Qwen3-VL-235B | 98.4 | 9.5 | -88.9 | 26.2 | 17.7 | 7.7 | -10.0 |
| Gemma 3 27B | 87.3 | 1.6 | -85.7 | 29.8 | 21.5 | 7.7 | -13.8 |
| Gemini 4 Carbon | 93.8 | 73.4 | -20.3 | 67.9 | 98.4 | 6.2 | -92.3 |
| Ministral 3 14B | 76.2 | 12.7 | -63.5 | 32.1 | 13.8 | 4.6 | -9.2 |
| Nova 2 Lite | 88.7 | 14.3 | -74.4 | 44.0 | 10.8 | 1.5 | -9.2 |

Source: [Table 3; Tables 5 and 10](https://arxiv.org/html/2611.30047v1).

- **What the comparison supports:** Paused evaluation severely masks live-memory failure: on Realistic state-change seeds, the eight Claude and GPT models average 97% paused yet fall to 50% live, inverting rankings (`Claude Opus 5.5` drops from 100.0% to 43.8% and `GPT-6 Luna` from 95.3% to 7.8%, whereas `Claude Fable 5.1` holds 85.9%). On the unified single-harness Controlled ManiSkill tier, the top live score reaches only 61.5% (`Claude Opus 5.5`), and `Gemini 4 Carbon` plunges from 98.4% paused to 6.2% live (-92.3 pp).
- **Decomposing latency vs. stale frames vs. pure memory:** Fixed 2 s/decision latency controls show speed alone is not the cure—models still trail paused scores by at least 36 points. Most realistic-tier failures occur because models act on frames captured before an observed change finished; adding a pre-action commit check (Table 5) restores realistic live success to 87.5%–97.1%. However, on repeated identical-object swaps in the controlled tier, all nine tested models still lose 12.5–57.5 points (`Delta_mem`) to memory even with the commit check, pinpointing live identity tracking during updates as the core unsolved bottleneck.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores measure short-horizon live visual state tracking under scripted external actors in simulated indoor environments and do not establish physical-world multi-human autonomy or multi-day memory reliability.

- **Limitations & confounders:** First, on the Realistic tier, Claude/GPT models run inside Claude Code/Codex while the other eight run in a custom API agent, so realistic-tier comparisons are strictly valid only within matching harness groups (unified cross-family ranking requires the Controlled and Semi-realistic tiers). Second, measured live wall-clock latency fluctuates with public cloud API load, and each seed runs once per condition. Third, all environments are simulated, realistic-tier humans lack articulated arms, and external state mutations follow scripted schedules rather than adaptive human behavior.
- **Remaining gap & next control:** Future benchmarks should unify all models onto one reproducible realistic-tier harness, scale from short episodes to long-horizon cross-room multi-session live worlds with noisy physical perception, and add dedicated persistent-object identity-tracking evaluations for repeated update streams (LM-U).
<!-- EVIDENCE:limitations:END -->
