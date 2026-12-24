# MacAgentBench: Framework-Augmented Hybrid GUI+CLI Real-World macOS Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-06-21` · [Original source](https://arxiv.org/html/2606.22557v1)<br>
> **OpenClaw / Claude Opus 4.6 — Pass@1 (676 tasks): 73.7%** (best framework-augmented (58.6% Pass^4)); **AgentS3 / Claude Opus 4.6 — Pass@1 (676 tasks): 66.9%** (best AgentS3 (beats OpenClaw on no-skill subset at 48.8%)); **Pure GUI / GPT-5.4 — Pass@1 (676 tasks): 58.4%** (best pure-GUI baseline (36.7% Pass^4))<br>
> <sub>Table 3, MacAgentBench 676 tasks under a 50-step budget across Pure GUI, AgentS3, and OpenClaw frameworks and 16 models. <em>OpenClaw gains come primarily from pre-built skills (Table 4: 89.4% w/ skill vs 45.6% w/o skill) and cannot be conflated with pure-GUI baselines; Docker-QEMU omits Apple GPU hardware.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](macagentbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/macagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-06-21` |
| **Core Focus** | Containerized real-world macOS benchmark of 676 tasks across 25 applications (~60% hybrid GUI+CLI) with deterministic rule-based and 5-dimension checkpoint scoring, systematically separating backbone, framework (Pure GUI vs AgentS3 vs OpenClaw), and skill-library effects across 16 models. |
| **Evaluation Facets** | `Desktop OS control` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.22557v1) · [💻 Code](https://github.com/JetAstra/MacAgentBench) · [📊 Results JSON](../data/results/macagentbench.json) · [📚 Citations: 7](https://www.semanticscholar.org/paper/48120160e07740d1d200fd5d568ad8088a3b9f3a) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [AgenticVBench Pro](agenticvbench-pro.en.md) · [ShellOrScreen](shellorscreen.en.md) · [WindowsWorld](windowsworld.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/macagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/macagentbench-light.svg" />
  <img alt="MacAgentBench primary-track score comparison chart (Pass@1 (%))" src="../assets/charts/macagentbench-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 18 recorded entries · 7 backbone models · Best recorded: 73.7% (OpenClaw / Claude Opus 4.6) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/macagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper Docker-QEMU CoW container stack, 676-task construction, 3-framework × 16-model experiments, skill ablation Table 4, 5-dimension checkpoint Table 5, and Limitations; verified the official GitHub repo responds online. No experiment reproduction.

[arXiv:2606.22557v1](https://arxiv.org/html/2606.22557v1) · [Official code](https://github.com/JetAstra/MacAgentBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Relative to prior desktop benchmarks that lock agents into fixed screenshot-only loops and binary scoring, MacAgentBench makes **environment openness** its central design principle—explicitly evaluating how real macOS automation frameworks (shell, AppleScript, Accessibility API, pre-built skills) interact with frontier models and multi-trial consistency.

- **676 hybrid GUI+CLI tasks on lightweight Docker-QEMU CoW:** Using QEMU copy-on-write differential layers, MacAgentBench boots isolated macOS containers in ~30 seconds with ~1 GB runtime disk overhead (versus ~15 min on EC2 Mac in macOSWorld or 40 GB full copies in macOSArena). Its 676 rule-graded tasks span 25 applications, with nearly 60% combining GUI and CLI interactions.
- **Five-dimension checkpoints & reliability metrics:** Multi-application tasks are annotated with deterministic sub-goal checkpoints across `Research`, `App State`, `Content`, `File Ops`, and `Sys Config`, paired with `Pass@1`, `Pass@4`, and strict all-4-trials `Pass^4` reliability reporting.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All 676 tasks run under a 50-step cap across 3 agent frameworks and 16 models (3 proprietary VLMs, 5 open VLMs, and 8 native GUI models):

- **Three controlled harnesses:** (1) Pure GUI baseline (`/`, screenshots + mouse/keyboard only across all 16 models); (2) `AgentS3` multi-agent orchestration (8 general VLMs); and (3) in-container `OpenClaw` with direct shell, AppleScript, and pre-built skill-library access (8 general VLMs). Native GUI models cannot reliably emit AgentS3/OpenClaw tool formats and run on Pure GUI only.
- **Skill-coverage ablation (Table 4):** Splitting tasks into skill-covered (`w/ Skill`) vs uncovered (`w/o Skill`) subsets cleanly disentangles pre-built skill libraries from underlying framework orchestration.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 (MacAgentBench full 676 tasks, 50-step cap, 4-trial reliability): compares in-container hybrid OpenClaw, multi-agent AgentS3, and pure screenshot GUI baseline (/).

| Framework / Model | Pass@1 (%) | Pass@4 (%) | Pass^4 (%) | Avg Steps | Avg Cost ($) |
|---|---|---|---|---|---|
| OpenClaw / Claude Opus 4.6 | 73.7 | 85.2 | 58.6 | 8.6 | 1.35 |
| AgentS3 / Claude Opus 4.6 | 66.9 | 82.2 | 50.3 | 10.0 | 1.30 |
| OpenClaw / Gemini 3.1 Pro | 63.3 | 82.8 | 40.2 | 6.6 | 0.27 |
| OpenClaw / GPT-5.4 | 60.7 | 82.8 | 38.5 | 6.5 | 0.40 |
| AgentS3 / GPT-5.4 | 58.9 | 79.3 | 36.7 | 10.2 | 0.66 |
| Pure GUI / GPT-5.4 | 58.4 | 79.9 | 36.7 | 13.2 | 0.36 |
| AgentS3 / Gemini 3.1 Pro | 54.3 | 70.4 | 37.9 | 8.1 | 0.36 |
| AgentS3 / Qwen3VL-235B-A22B | 46.7 | 68.6 | 27.2 | 13.3 | 0.14 |
| OpenClaw / Qwen3VL-235B-A22B | 46.0 | 63.9 | 28.4 | 8.4 | 0.07 |
| Pure GUI / Claude Opus 4.6 | 39.2 | 48.5 | 28.4 | 27.1 | 0.98 |
| Pure GUI / Gemini 3.1 Pro | 34.2 | 47.9 | 21.9 | 26.5 | 0.49 |
| Pure GUI / OpenCUA-32B | 18.8 | 34.9 | 7.7 | 20.1 | – |

Source: [Table 3, Table 4, and Table 5](https://arxiv.org/html/2606.22557v1).

- **What the comparison supports:** Framework choice inverts backbone rankings: on Pure GUI, `GPT-5.4` (58.4%) beats `Claude Opus 4.6` (39.2%) by 19.2 points, whereas on `OpenClaw` Claude surges +34.5 points to 73.7% ahead of GPT-5.4 (60.7%). Crucially, **Table 4 proves OpenClaw's lead stems from pre-built skills**: on skill-covered tasks OpenClaw/Opus reaches 89.4% vs AgentS3's 84.3%, but on **skill-uncovered tasks** AgentS3 beats OpenClaw across models (Opus 48.8% vs 45.6%; GPT-5.4 41.9% vs 33.8%, and Pure GUI GPT-5.4 leads at 45.6%). Meanwhile InternVL3.5 collapses to 0.0% on OpenClaw due to tool-format failures.
- **Reliability gap:** On OpenClaw, Claude Opus 4.6 and GPT-5.4 share similar `Pass@4` ceilings (85.2% vs 82.8%), yet diverge by 20.1 points on all-4-trial `Pass^4` (58.6% vs 38.5%), exposing severe execution variance masked by Pass@k.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MacAgentBench sets a high bar for disentangling model, framework, and skill-library effects on macOS, but carries virtualization and OS-coupling boundaries.

- **Limitations & confounders:** First, macOS Tahoe 26 executes inside CPU-only Docker-QEMU without Apple GPU support, excluding GPU-dependent graphics/video workflows despite parity filtering on the 676 tasks. Second, AppleScript and UI-hierarchy grading scripts are version-coupled to macOS Tahoe 26. Third, specialized native GUI models are tested only on Pure GUI, preventing framework-matched comparisons against general VLMs.
- **Remaining gap & next control:** Future evaluations should enforce explicit no-skill vs standardized-skill framework tracks, add GPU-backed native Apple Silicon validation subsets, and elevate `Pass^4` reliability alongside cost per reliable completion.
<!-- EVIDENCE:limitations:END -->
