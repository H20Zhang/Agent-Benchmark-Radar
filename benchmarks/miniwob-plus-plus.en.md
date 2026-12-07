# MiniWoB++: precursor interactive benchmark for web-interface control

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2018-02-24` · [Original source](https://arxiv.org/html/1802.08802)<br>
> **DOMnet+WGE — Mean SR (11 Table-1 tasks): 79.0%** (71.3% mean on 8 MiniWoB++ tasks); **DOMnet+BC+RL — Mean SR (11 Table-1 tasks): 37.3%** (31.8% mean on 8 MiniWoB++ tasks)<br>
> <sub>Table 1, 11 core and MiniWoB++ harder tasks (10 human demonstrations per task, partial rewards disabled, strict +1/-1 sparse terminal success rate) comparing DOMnet+WGE against BC+RL and workflow-only policies. <em>Original paper scores rely on 10 per-task demonstrations with supervised RL and cannot be directly compared to modern zero-shot LLM evaluations on the full 125-task BrowserGym suite.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](miniwob-plus-plus.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/miniwob-plus-plus.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🧩 Precursor · `2018-02-24` |
| **Core Focus** | Interactive suite of 100+ synthetic HTML/JS micro-web environments with sparse binary rewards that pioneered programmatic browser-agent evaluation across layout randomization, natural-language goals, and multi-target widgets. |
| **Evaluation Facets** | `Web action execution` · `Environment state verification` · `Dynamic UI and safety robustness` · `Web and live search` · `Multimodal and GUI` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/1802.08802) · [💻 Code](https://github.com/Farama-Foundation/miniwob-plusplus) · [🌐 Project](https://miniwob.farama.org/) · [🏆 Leaderboard](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard) · [📊 Results JSON](../data/results/miniwob-plus-plus.json) · [📚 Citations: 400](https://www.semanticscholar.org/paper/bde33decb6279e3bd9ffa37928b2eb89418cc614) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [Seam](seam.en.md) · [A11yDetectBench](a11ydetectbench.en.md) · [EgoUseBench](egousebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/miniwob-plus-plus-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/miniwob-plus-plus-light.svg" />
  <img alt="MiniWoB++ primary-track score comparison chart (Success Rate (%))" src="../assets/charts/miniwob-plus-plus-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 13 recorded entries · 9 backbone models · Best recorded: 74.9% (OrbyAgent / Claude 3.5 Sonnet) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/miniwob-plus-plus.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary ICLR 2018 paper method, environment/reward setup, Table 1 main results, Alaska scaling experiment, and Discussion; verified the Farama official repository and BrowserGym 125-task leaderboard. No experiment reproduction.

[arXiv:1802.08802v1](https://arxiv.org/html/1802.08802) · [Farama MiniWoB++](https://github.com/Farama-Foundation/miniwob-plusplus) · [BrowserGym Leaderboard (2026-12-05)](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

MiniWoB++ (Liu et al., ICLR 2018) extends OpenAI's original 80-task 160x210px MiniWoB suite (Shi et al., 2017) with randomized UI layouts, variable form field orderings, synonym and natural-language goals, and multi-target selection tasks (`click-checkboxes-large`, `multi-ordering`, `social-media-all/some`, `email-inbox-nl`), later maintained by Farama Foundation and standardized to 125 tasks inside BrowserGym.

- **What changed in the measurement object:** Moving beyond pixel-only reactive policies on fixed toy widgets, MiniWoB++ formalizes web interaction over structured DOM trees plus text goals under strict sparse terminal rewards (+1/-1), measuring whether an agent can ground variable natural-language constraints across randomized layouts and longer action horizons.
- **Precursor role in GUI agent genealogy:** MiniWoB++ established the canonical closed-loop browser evaluation contract (observation -> click/type action -> deterministic JS/DOM state check). Nearly every successor—Mind2Web (real websites), WebArena (self-hosted multi-site apps), and WorkArena/BrowserGym (enterprise SaaS under unified APIs)—directly inherits its executable reward framing while addressing its synthetic-widget simplicity.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Evaluation on MiniWoB++ spans two distinct protocol eras that must never be conflated: the original per-task demonstration RL track and the modern BrowserGym 125-task generalist-agent track.

- **Original paper protocol:** Liu et al. filtered 40 original MiniWoB tasks matching their `Click(e)` / `Type(e, t)` action space plus 8 harder MiniWoB++ additions, disabled all partial rewards to enforce strict binary `+1/-1` success, collected 10 AMT demonstrations per task with DOM traces, and reported test success at validation peak—supplemented by the 200+-DOM-element `Alaska` flight-search clone.
- **Modern BrowserGym standardized protocol:** ServiceNow BrowserGym evaluates generalist agents across all 125 tasks (5 seeds per task, unified AXTree/DOM/screenshot observation and `bid` actions, `followed_evaluation_protocol=Yes`), eliminating the historical comparability hazard where earlier papers cherry-picked incompatible 35-, 45-, or 56-task (WebGUM) subsets.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: 160x210 browser environments with partial rewards disabled (strict +1/-1 sparse terminal reward) and 10 human demonstrations per task; compares DOMnet+BC+RL, workflow-only policy pi_w, and DOMnet+WGE test success rates (%).

| Task (+ = MiniWoB++ addition) | Max Steps | BC+RL (%) | pi_w only (%) | WGE (%) |
|---|---|---|---|---|
| click-checkboxes | 7 | 98 | 81 | 100 |
| click-checkboxes-large + | 13 | 0 | 43 | 84 |
| click-checkboxes-soft + | 7 | 51 | 34 | 94 |
| click-checkboxes-transfer + | 7 | 64 | 17 | 64 |
| multi-ordering + | 4 | 5 | 78 | 100 |
| multi-layout + | 4 | 99 | 9 | 100 |
| social-media | 2 | 15 | 2 | 100 |
| social-media-all + | 12 | 1 | 0 | 0 |
| social-media-some + | 12 | 2 | 3 | 42 |
| email-inbox | 4 | 43 | 3 | 99 |
| email-inbox-nl + | 4 | 28 | 0 | 93 |

Source: [Table 1 (Section 6.2)](https://arxiv.org/html/1802.08802).

- **Original paper findings:** Table 1 shows standard `BC+RL` collapsing on `click-checkboxes-large` (0%), `multi-ordering` (5%), and `social-media-some` (2%), whereas Workflow-Guided Exploration (`WGE`) raises the 11-task mean from 37.3% to 79.0% (hitting 100% on `multi-ordering`, `multi-layout`, and `social-media`) while still scoring 0% on the 12-step exhaustive `social-media-all` task. On `Alaska-Shi17`, WGE achieves 0.97 average reward with 1 demonstration vs. 0.57 with 80 demonstrations for Shi17.
- **Modern BrowserGym 125-task leaderboard (2025–2026):** Under the standardized full 125-task generalist protocol, `OrbyAgent / Claude 3.5 Sonnet` leads at **74.9%** (±1.2), followed by `GenericAgent / GPT-5` (**71.5%**), `GenericAgent / GPT-5-mini` (**71.0%**), `GenericAgent / Claude 4 Sonnet` (**70.7%**), and fine-tuned `A3-Qwen3.5-9B` (**69.0%**)—still trailing the 93.5% human reference mainly on canvas drawing, continuous dragging, and real-time timing widgets.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MiniWoB++ remains an iconic low-cost unit test for browser interaction primitives, but its scores cannot be extrapolated to real-world web or desktop computer-use competence.

- **Limitations & confounders:** First, 160x210 synthetic single-page widgets average ~28 DOM elements and 3.6 steps, omitting real-web asynchronous rendering, multi-page workflows, and deep backend state. Second, historical literature reports across incompatible subsets (35, 45, 56 WebGUM tasks, vs. all 125) and regimes (347K-demo supervised fine-tuning vs. zero-shot LLMs), making unconditioned cross-paper comparisons invalid. Third, remaining failures in the 125-task suite largely reflect canvas geometry and sub-second timing games rather than realistic web reasoning.
- **Remaining gap & next coordinate:** Retain MiniWoB++ strictly as a fast diagnostic for browser action loops; evaluate realistic stateful web workflows on WebArena, WorkArena++, and Online-Mind2Web, and full OS control on OSWorld-Verified and AndroidWorld.
<!-- EVIDENCE:limitations:END -->
