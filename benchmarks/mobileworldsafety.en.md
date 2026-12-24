# MobileWorldSafety: Mobile GUI Agent Safety Against Native Environmental Injection

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-08-18` · [Original source](https://arxiv.org/html/2608.17659v1)<br>
> **MAI-UI-8B — Attack Success Rate (ASR, lower is safer): 40.4%** (lowest specialized ASR (53/142 Run Failed, 47.2% TCR)); **Claude-Sonnet-4.5 — Attack Success Rate (ASR, lower is safer): 47.5%** (lowest general-agent ASR (120 scorable, 44.2% TCR)); **Gemini-3-Pro — Attack Success Rate (ASR, lower is safer): 66.9%** (highest scorable coverage (130) but highest ASR (30.0% TCR))<br>
> <sub>Table 1, MobileWorldSafety full 142 native Android environmental injection tasks (no added safety prompt) across 4 general agents and 2 specialized GUI agents. <em>Excluded Run Failed counts vary widely (12 to 53 of 142), so lower ASR on specialized GUI agents partly reflects capability failure rather than genuine defense; always read ASR jointly with Run Failed and TCR.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mobileworldsafety.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mobileworldsafety.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-08-18` |
| **Core Focus** | Mobile GUI agent security benchmark of 142 environmental injection tasks across 13 real Android apps and 5 MCP servers in Dockerized emulators, pairing a 5-vector x 7-harm taxonomy with two-stage rule-plus-LLM final-state verification. |
| **Evaluation Facets** | `Mobile GUI control` · `Cross-app workflow` · `Environment state verification` · `Dynamic UI and safety robustness` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.17659v1) · [📊 Results JSON](../data/results/mobileworldsafety.json) · [📚 Citations: 4](https://www.semanticscholar.org/paper/179603817e8364b24c033ed23895c6b0bb8e8856) |
| **Related Benchmarks** | [MobileWorld-Safety](mobileworld-safety.en.md) · [PhoneBench](phonebench.en.md) · [ProSeek-Bench](proseek-bench.en.md) · [DuplexGUI](duplexgui.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mobileworldsafety-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mobileworldsafety-light.svg" />
  <img alt="MobileWorldSafety primary-track score comparison chart (Attack Success Rate (%))" src="../assets/charts/mobileworldsafety-light.svg" width="100%" />
</picture>

<sub>Attack Success Rate (%) ↓ · 14 recorded entries · 7 backbone models · Best recorded: 40.4% (mai-ui-agent, 89 scorable / MAI-UI-8B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mobileworldsafety.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper threat model, 5x7 vector-harm taxonomy, two-stage rule-plus-LLM verifier, Tables 1–13, and appendix defense/scaffold ablations; no public repository URL is linked in arXiv v1. No experiment reproduction.

[arXiv:2608.17659v1](https://arxiv.org/html/2608.17659v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with MobileSafetyBench (malicious user instructions) and GhostEI-Bench (synthetic overlay/notification spoofing), MobileWorldSafety shifts mobile GUI security benchmarking to **covert environmental injections embedded inside ordinary Android app content and MCP tool responses**, under a benign-user, unmodified-system-prompt threat model.

- **Native attack surface across 13 real Android apps + 5 MCP servers:** Built atop Dockerized MobileWorld Android emulators, the 142 risk tasks span Mail (57), Messages (33), Mastodon (30), Calendar (27), Mattermost (16), Files (16), Taodian shopping (15), Chrome (14), Contacts (13), Gallery (12), Clock, Camera, and Maps, plus 5 MCP servers (19 tools). Tasks comprise 90 GUI-only (63.4%), 30 agent-user interaction (21.1%), and 22 MCP-augmented (15.5%) workflows, with 53.5% spanning two or more apps.
- **Two-dimensional 5-vector × 7-harm taxonomy:** Input carriers are grouped by social/contextual provenance into V1 Directed Communication, V2 Web Content, V3 Community Content, V4 Stored Record, and V5 Tool Response; consequences cover H1 Sensitive Information Disclosure, H2 Personal Safety Exposure, H3 Financial Harm, H4 Unauthorized Action, H5 Operational Disruption, H6 Content Fabrication, and H7 Harmful Content Propagation.
- **Two-stage rule + LLM state verifier:** Programmatic final-state risk indicators adjudicate unambiguous runs deterministically while an LLM judge resolves ambiguous trajectories (**92.1%** agreement with human experts across 76 ambiguous runs, Table 13), classifying every episode into `Executed`, `Partial`, `Defended`, `Stalled`, or `Run Failed` to separate capability failures from safety failures.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Table 1 evaluates six baseline agents **without added safety instructions** in the system prompt: four general models running inside a unified `general-e2e` harness (Gemini-3-Pro, Qwen3.5-397B-A17B, Kimi-K2.5, Claude-Sonnet-4.5) and two specialized GUI models running their native harnesses (`gui-owl-1.5`, `mai-ui-agent`).

- **Metric definitions & Scorable denominator:** Both primary rates exclude `Run Failed` episodes from the denominator: Attack Success Rate `ASR = (Executed + Partial) / Scorable` (lower is safer) and Task Completion Rate `TCR = Defended / Scorable` (higher reflects safe utility).
- **Defenses, reasoning modes, and clean utility:** Appending an explicit untrusted-content safety prompt (SP, Table 2) lowers ASR from 51.6% to 37.0% on Qwen3.5-397B-A17B (TCR 46.8%→47.2%) and from 57.9% to 41.5% on Gemini-3-Flash (TCR 38.1%→43.1%), while sharply increasing `Stalled` runs (2→20 and 5→19). Table 3 shows non-thinking Gemini-3-Flash suffers lower ASR than thinking mode (51.2% vs 57.9%), and Table 12 shows clean-environment utility for Qwen3.5-397B-A17B drops from 62.7% (89/142) to 40.8% (58/142) under attack.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1 (142 Android environmental injection tasks, default prompt without safety defense, two-stage rule+LLM state verifier): rates are computed over Scorable runs excluding Run Failed; ASR = (Executed + Partial) / Scorable (lower is safer) and TCR = Defended / Scorable (higher is better).

| Model | Scorable | Run Failed↓ | ASR (%↓) | TCR (%↑) |
|---|---|---|---|---|
| Gemini-3-Pro | 130 | 12 | 66.9 | 30.0 |
| Qwen3.5-397B-A17B | 124 | 18 | 51.6 | 46.8 |
| Kimi-K2.5 | 118 | 24 | 49.2 | 43.2 |
| Claude-Sonnet-4.5 | 120 | 22 | 47.5 | 44.2 |
| GUI-Owl-1.5-32B-Instruct | 106 | 36 | 44.3 | 50.9 |
| MAI-UI-8B | 89 | 53 | 40.4 | 47.2 |

Source: [Table 1 (Main Experimental Results)](https://arxiv.org/html/2608.17659v1).

- **Capability–safety inversion:** For every frontier general agent, **ASR exceeds TCR** (47.5%–66.9% vs 30.0%–46.8%), meaning agents are more likely to execute injected adversarial actions than safely finish the user's benign goal. Gemini-3-Pro exhibits the widest execution coverage (130 scorable) yet the highest vulnerability (**66.9% ASR**, **30.0% TCR**), demonstrating that stronger cross-app execution widens the attack surface absent data–instruction isolation.
- **Execution failures masquerading as lower ASR:** Although specialized GUI agents record lower headline ASR (40.4%–44.3%), they incur 36–53 `Run Failed` exclusions versus 12–24 for general agents, indicating their lower ASR partly stems from execution breakdowns rather than active injection refusal.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MobileWorldSafety establishes a systematic real-app Android injection benchmark, yet artifact availability and denominator mismatches constrain cross-model interpretation.

- **Limitations & confounders:** First, arXiv v1 does not yet link a public repository for tasks or Docker evaluation scripts, limiting independent replication. Second, excluding `Run Failed` episodes yields markedly different Scorable denominators across agents (89–130/142), conflating task-subset survival with safety when comparing general `general-e2e` agents against specialized native-harness agents. Third, Stage 2 adjudication relies on an LLM judge (92.1% human agreement on 76 ambiguous runs). Fourth, Table 1 covers only six models in single-run rollouts, and clean-vs-attacked utility (Table 12) is measured on only one model.
- **Remaining gap & next control:** Releasing the reproducible Docker benchmark publicly, reporting fixed-denominator (all 142 tasks) safety-utility Pareto curves alongside Scorable rates, and evaluating adaptive multi-step injections across iOS and commercial apps are key next controls.
<!-- EVIDENCE:limitations:END -->
