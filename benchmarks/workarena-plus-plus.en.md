# WorkArena++: compositional enterprise planning and reasoning benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-07-07` · [Original source](https://arxiv.org/html/2407.05291)<br>
> **BrowserGym / GPT-4o-v — WorkArena L2 SR: 3.8% (±1.3)** (best L2 at release; all models 0.0% on L3); **Human — WorkArena L2 & L3 SR: 93.9% (±3.4)** (98-task human curriculum reference)<br>
> <sub>Table 2, WorkArena++ standardized agent curriculum (235 L2 instances, 235 L3 instances) success rates (%); human baseline reaches 93.9% (+/- 3.4) on both L2 and L3 over a 98-task stratified curriculum. <em>On the 2025 BrowserGym leaderboard, GPT-5 raised L2 to 69.4% (strict protocol) but reached only 11.5% on L3 even with max_steps doubled to 100; L2 and L3 must never be conflated.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](workarena-plus-plus.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/workarena-plus-plus.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · ↗ Transition · `2024-07-07` |
| **Core Focus** | Compositional enterprise workflow benchmark of 682 multi-step ServiceNow tasks (L2 explicit workflows and L3 implicit company-protocol workflows) testing planning, arithmetic/logical reasoning, retrieval, memorization, and infeasibility detection. |
| **Evaluation Facets** | `Web action execution` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Execution success` · `Trajectory quality` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2407.05291) · [💻 Code](https://github.com/ServiceNow/WorkArena) · [🌐 Project](https://servicenow.github.io/WorkArena/) · [🏆 Leaderboard](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard) · [📊 Results JSON](../data/results/workarena-plus-plus.json) · [📚 Citations: 133](https://www.semanticscholar.org/paper/be57ec6664b5600810c534f7cc50a9325e9d4f3f) |
| **Related Benchmarks** | [OS-Omni](os-omni.en.md) · [OSWorld 2.0](osworld-2.en.md) · [OS-Marathon](os-marathon.en.md) · [WebArena](webarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/workarena-plus-plus-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/workarena-plus-plus-light.svg" />
  <img alt="WorkArena++ primary-track score comparison chart (WorkArena-L2 SR (%))" src="../assets/charts/workarena-plus-plus-light.svg" width="100%" />
</picture>

<sub>WorkArena-L2 SR (%) · 13 recorded entries · 9 backbone models · Best recorded: 69.4% (GenericAgent / GPT-5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/workarena-plus-plus.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the NeurIPS 2024 paper L2/L3 compositional design, five skill categories, Tables 1–3, human evaluation study, Limitations, and Appendices A–G; verified the official repo and BrowserGym live leaderboard (2026-12-05). No experiment reproduction.

[arXiv:2407.05291v2](https://arxiv.org/html/2407.05291) · [Official code](https://github.com/ServiceNow/WorkArena) · [BrowserGym Leaderboard (2026-12-05)](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

WorkArena++ (Boisvert et al., NeurIPS 2024) composes WorkArena L1's atomic primitives into **682 multi-step enterprise workflows** (341 templates across L2 and L3 tiers) to test higher-order knowledge-work reasoning beyond explicit single-form UI clicking.

- **Five cognitive skills & L2 vs. L3 framing:** Workflows span Data-driven Decision-Making & arithmetic/logical reasoning (156x2, e.g., knapsack investment allocation and rule-based expense deduplication), Planning & Problem Solving (66x2, e.g., employee workload balancing), Contextual Understanding via infeasible tasks (52x2), Information Retrieval-then-Action (39x2), and Sophisticated Memorization (29x2, e.g., multi-step employee onboarding). **L2** states the explicit compositional goal in chat, whereas **L3** mimics real tickets by forcing agents to locate and execute written SOP protocols inside the company knowledge base.
- **Compared to prior benchmarks:** Relative to WebArena and WorkArena L1, WorkArena++ elevates web evaluation from UI grounding to SOP retrieval, numerical optimization, and multi-stage state verification—exposing a dramatic compositional cliff.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

WorkArena++ uses a deterministic meta-seed curriculum stratified across skill buckets (235 L2 + 235 L3 instances) executed inside BrowserGym.

- **Verification & human benchmark:** Workflows verify either sequentially per subtask or globally against ServiceNow database state. Fifteen human evaluators (after a 15-minute video and 15 minutes of platform exploration) achieved 93.9% across a 98-task matched curriculum on the identical BrowserGym UI, where `GPT-4o` scored 2.1% (L2) and 0.0% (L3).
- **Strict L2/L3 & step-budget boundaries:** On the official BrowserGym Leaderboard, all L2 runs adhere to the standard protocol (`followed_evaluation_protocol=Yes`), whereas the only >1% L3 entry (`GenericAgent / GPT-5`, 11.5%) doubled `max_steps` from 50 to 100 (`followed_evaluation_protocol=No`). Some submissions (e.g., `A3-Qwen3.5-9B`) also evaluate all 341 L2 tasks rather than the 235-task curriculum, requiring transparent denominator notes.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Success rate (%) on the WorkArena++ standardized agent curriculum (235 L2 and 235 L3 instances) for five LLM/VLM baselines plus human reference (98-task stratified curriculum).

| Benchmark Level & Skill Category (Instances) | GPT-3.5 (%) | GPT-4o (%) | GPT-4o-v (%) | Llama3 (%) | Mixtral (%) | Human (%) |
|---|---|---|---|---|---|---|
| WorkArena L3 Overall (235) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 93.9 |
| WorkArena L2 Overall (235) | 0.0 | 3.0 | 3.8 | 0.0 | 0.0 | 93.9 |
| L2 Contextual Understanding (32) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 100.0 |
| L2 Data-driven Decision-Making (55) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 84.6 |
| L2 Planning & Problem Solving (44) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 100.0 |
| L2 Information Retrieval (56) | 0.0 | 0.0 | 3.6 | 0.0 | 0.0 | 100.0 |
| L2 Sophisticated Memorization (48) | 0.0 | 14.6 | 14.6 | 0.0 | 0.0 | 91.7 |

Source: [Table 2 (Section 4.3)](https://arxiv.org/html/2407.05291).

- **Launch-time compositional collapse:** Table 2 highlights a stark capability cliff: humans achieve **93.9%** (±3.4) on both L2 and L3, whereas `GPT-4o-v` reaches just **3.8%** on L2 (driven almost entirely by 14.6% on Memorization, with 0.0% on Planning, Data-driven Decision-Making, and Infeasible tasks), and all five evaluated models score **0.0%** across all 235 L3 tasks.
- **2025–2026 leaderboard split (L2 climbing vs. L3 near-frozen):** Reasoning models broke the L2 impasse on BrowserGym—`GenericAgent / GPT-5` reached **69.4%** (±3.0), `GPT-5-mini` **47.7%**, `Claude 4 Sonnet` **40.4%**, and `Claude 3.5 Sonnet` **39.1%**—yet **L3** remains virtually unsolved at **0.4%** under the strict 50-step protocol (`Claude 3.5 Sonnet`) and **11.5%** even when `GPT-5` doubles `max_steps` to 100.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

WorkArena++ effectively shifts web evaluation from UI clicking to compositional reasoning and SOP adherence, yet remains bounded by single-platform scope and missing safety controls.

- **Limitations & confounders:** First, all 682 tasks stay inside ServiceNow without external email, spreadsheet, or cross-application enterprise tools. Second, ~75% of human study participants had ServiceNow work backgrounds and received a mid-study UI clarification on saving closed tickets (though LLMs failed much earlier in trajectories). Third, enterprise security, privilege boundaries, and prompt injection are untested. Fourth, L3's near-zero strict scores entangle 50-step budget pressure with SOP discovery failures.
- **Remaining gap & next coordinate:** Extend compositional SOP workflows across multi-app OS suites (**OSWorld-Verified**, **WindowsAgentArena**), add explicit enterprise security/authorization tests, and decouple SOP retrieval errors from long-horizon execution failures on L3.
<!-- EVIDENCE:limitations:END -->
