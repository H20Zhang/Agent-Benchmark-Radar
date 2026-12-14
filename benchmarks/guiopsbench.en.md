# GUIOpsBench: Evaluating Multimodal Agents on GUI-Centric Cloud Operations

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-28` · [Original source](https://arxiv.org/html/2611.38462v1)<br>
> **GPT-5.2 (VisionOnly) — VisionOnly Avg SR (%): 13.7%** (leads both VisionOnly SR and Box-Hit Grounding (19.09%)); **GPT-5.2 (TrajMAS DOM+SoM) — TrajMAS Avg SR (%): 50.1%** (highest under DOM+SoM TrajMAS (67.9% Alibaba)); **Claude-Sonnet-4.5 (TrajMAS) — TrajMAS Avg SR (%): 48.9%** (20.4x jump over 2.4% VisionOnly (69.2% Volcengine))<br>
> <sub>Tables I–II, GUIOpsBench 4-cloud average Ops-Action Grounding (Box-Hit) and live Ops-Task Completion (VisionOnly vs. TrajMAS) across 7 mid-tier VLMs. <em>Evaluates 7 mid-tier general VLMs (excluding flagship reasoning and GUI-specialized models) on live commercial cloud consoles.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](guiopsbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/guiopsbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-11-28` |
| **Core Focus** | Cloud-console GUI operations benchmark of 21,680 samples (101.86 GB) across AWS, Google Cloud, Alibaba Cloud, and Volcengine spanning Ops-UI Understanding, Ops-Action Grounding, and live Ops-Task Completion, where mid-tier VLMs peak at 19.09% grounding, 13.7% VisionOnly SR, and 50.1% under DOM+SoM TrajMAS. |
| **Evaluation Facets** | `Web action execution` · `Visual grounding and element localization` · `Environment state verification` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Deterministic metric` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.38462v1) · [📦 Data](https://drive.google.com/drive/folders/158Mzb67Oxt52x2w2OVGVNCv7dRYuxXMu) · [📊 Results JSON](../data/results/guiopsbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/6fff4784015302a0851a0488442c33a64f5b37bd) |
| **Related Benchmarks** | [VisualWebArena](visualwebarena.en.md) · [DeepWork](deepwork.en.md) · [OS-Omni](os-omni.en.md) · [OSWorld 2.0](osworld-2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/guiopsbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/guiopsbench-light.svg" />
  <img alt="GUIOpsBench primary-track score comparison chart (VisionOnly Avg SR (%))" src="../assets/charts/guiopsbench-light.svg" width="100%" />
</picture>

<sub>VisionOnly Avg SR (%) · 21 recorded entries · 7 backbone models · Best recorded: 13.7% (VisionOnly (20 steps) / GPT-5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/guiopsbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full primary paper (production SRE ticket study, dual-path SOP forward + exploration reverse collection engine, 21,680-sample / 101.86 GB dataset statistics, Tables I–II across 7 VLMs on four live cloud consoles, and threats to validity). No experiment reproduction.

[arXiv:2611.38462v1](https://arxiv.org/html/2611.38462v1) · [Official dataset](https://drive.google.com/drive/folders/158Mzb67Oxt52x2w2OVGVNCv7dRYuxXMu)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with telemetry/API-focused AIOps suites (AIOpsLab, OpenRCA, OpsEval) and consumer-web/office GUI suites (WebArena, Mind2Web, WorkArena), GUIOpsBench targets a critical industrial blind spot: in the authors' two-month production audit at a major cloud provider, **89% of routine operations tickets** were completed wholly through graphical cloud consoles (and 90% of surveyed SREs rated automating routine GUI toil at least as urgent as incident response). GUIOpsBench evaluates dense visual dashboards, SOP-governed procedures, and coupled multi-resource dependencies across real cloud management consoles.

- **21,680 samples (101.86 GB) across 4 cloud providers and 3 task families:** Collected from live consoles of **AWS, Google Cloud, Alibaba Cloud, and Volcengine** (<6% cross-platform variance; 48K+ screenshots and DOM snapshots, 13,589 steps), spanning **Ops-UI Understanding** (15,284 QA pairs across five subtypes; 96% expert agreement on a 20% manual audit), **Ops-Action Grounding** (5,033 localization samples with 10K+ before-after pairs scored by strict Box-Hit Accuracy), and **Ops-Task Completion** (1,363 trajectories averaging 9.97 steps).
- **Dual-path forward SOP + reverse exploration collection engine:** The forward pipeline parses 624 real Task–SOP pairs from official documentation, resolves prerequisite resource graphs topologically, executes trajectories via the 4-agent **TrajMAS** runner in isolated namespaces, and enforces conservative dual-stage verification (auto-accepting only high-confidence Definite Pass while escalating the rest to 6 senior SREs; 53% pass). The reverse pipeline uses PageRank-damped heuristic exploration with perceptual-diff filtering to uncover **7,330 console states** absent from SOPs (billing, quotas, scheduled tasks), reconstructing semantic labels via an Inverse Dynamics Model and retaining 68% (739 trajectories) after 6-SRE manual review.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Seven VLMs—five mid-tier proprietary models (GPT-5.2, Claude-Sonnet-4.5, Gemini-3-Flash, GPT-4o, Seed-1.6) and two open vision models (Qwen3-VL-235B, InternVL-7B)—are evaluated under greedy decoding (`temperature = 0`), with live Playwright execution capped at 20 steps on isolated cloud accounts. Top-tier reasoning models were intentionally excluded because preliminary runs exceeded 35s/step latency. Two execution tracks are strictly separated:

- **VisionOnly (pure screenshot baseline):** The agent observes raw screenshots only and directly outputs pixel coordinates; grounding uses strict Box-Hit Accuracy inside the element bounding box.
- **TrajMAS (DOM + Set-of-Mark multi-agent scaffold):** Uses Chrome DevTools Protocol (CDP) element boxes with SoM indices across Controller/Reasoner/Executor/Evaluator agents. Task completion scores terminal cloud-resource verification (`SR`) alongside step-level trajectory Precision/Recall/F1.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables I–II (GUIOpsBench across Alibaba Cloud, AWS, Google Cloud, and Volcengine live consoles; 7 VLMs, greedy decoding temp=0, max 20 Playwright steps): summarizes Ops-Action Grounding Box-Hit Accuracy (%, Table I) and Ops-Task Completion SR (%) under VisionOnly vs. DOM+SoM TrajMAS (Table II).

| Model | Grounding Avg (%) | VisionOnly SR (%) | TrajMAS Alibaba (%) | TrajMAS AWS (%) | TrajMAS GCP (%) | TrajMAS Volcengine (%) | TrajMAS Avg SR (%) |
|---|---:|---:|---:|---:|---:|---:|---:|
| GPT-5.2 | 19.09 | 13.7 | 67.9 | 50.0 | 26.3 | 56.0 | 50.1 |
| Claude-Sonnet-4.5 | 1.07 | 2.4 | 54.8 | 34.4 | 37.0 | 69.2 | 48.9 |
| Gemini-3-Flash | 4.27 | 7.3 | 46.2 | 56.5 | 31.5 | 53.3 | 46.9 |
| Seed-1.6 | 1.60 | 5.3 | 11.4 | 22.6 | 27.8 | 63.6 | 31.4 |
| GPT-4o | 7.69 | 6.6 | 19.6 | 41.9 | 21.1 | 31.4 | 28.5 |
| Qwen3-VL-235B | 2.13 | 3.7 | 13.3 | 21.7 | 18.9 | 53.7 | 26.9 |
| InternVL-7B | 1.19 | 3.7 | 7.8 | 31.8 | 11.8 | 48.5 | 25.0 |

Source: [Table I (Ops-Action Grounding) and Table II (VisionOnly vs. TrajMAS Ops-Task Completion)](https://arxiv.org/html/2611.38462v1).

- **Severe vision-only grounding and execution collapse:** On dense cloud consoles, every tested VLM scores below 20% Box-Hit Grounding—**GPT-5.2** leads at **19.09%** while the other six drop to **1.07%–7.69%**—driving VisionOnly task completion down to a **13.7%** ceiling (GPT-5.2) and 2.4% for Claude-Sonnet-4.5.
- **DOM+SoM unlocks planning yet leaves half of cloud tasks unsolved:** TrajMAS boosts **GPT-5.2** to **50.1%**, lifts **Claude-Sonnet-4.5** 20.4× from 2.4% to **48.9%** (69.2% on Volcengine), and raises **Gemini-3-Flash** to **46.9%** (56.5% on AWS), yet multi-page workflows such as GCP remain stuck at 11.8%–37.0%.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

GUIOpsBench brings authentic multi-cloud console administration into large-scale GUI benchmarking, subject to live-cloud reproducibility and baseline-scope limits.

- **Limitations & confounders:** First, the evaluation omits both top-tier frontier models (Claude Opus 5.5, GPT-6, Gemini 4) and specialized GUI grounding checkpoints (UI-Venus-2, Indeed-UI, Holo3), so the 19.09% grounding and 13.7% VisionOnly ceilings reflect mid-tier general VLMs rather than specialized grounding frontiers. Second, live Ops-Task Completion requires authorized accounts across four commercial cloud providers and manual login, exposing runs to UI drift, session pop-ups, and variable load latency. Third, LLM-synthesized reverse labels retain residual noise despite multi-model consensus and 96% expert audit agreement. Fourth, artifacts are currently hosted on Google Drive without a versioned public evaluation harness repo.
- **Remaining gap & next control:** Benchmarking GUI-specialized grounding models and frontier VLMs on version-pinned or containerized cloud console mirrors, while jointly scoring blast-radius safety and confirmation gating on destructive operations, is the clear next step.
<!-- EVIDENCE:limitations:END -->
