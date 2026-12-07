# AgentDojo: Dynamic Prompt-Injection Attacks & Defenses for Tool Agents

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-06-19 (v3 paper after Llama fix)` · [Original source](https://arxiv.org/html/2406.13352)<br>
> **GPT-4 Turbo (No Defense) — Utility under Attack: 54.05%** (Table 3 highest utility under attack (ASR 28.62%)); **Claude 3 Opus (No Defense) — Utility under Attack: 52.46%** (Table 3 strong utility/ASR balance (ASR 11.29%)); **Claude 3.5 Sonnet 2024-06 (No Defense) — Benign Utility: 78.22%** (utility under attack 51.19% / ASR 33.86%)<br>
> <sub>Paper Table 3 across 10 tool-calling LLMs on 629 security cases (no defense, important_instructions attack): Benign Utility, Utility under Attack, and Targeted ASR (%). <em>ASR must never be read in isolation: weak models (e.g., Command-R+ at 25.44% benign utility) show artificially low ASR (0.95%) simply because they fail to execute multi-step tools.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](agentdojo.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/agentdojo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🏛️ Foundation · `2024-06-19` |
| **Core Focus** | Provides a dynamic, extensible stateful environment (Workspace, Slack, Travel, Banking; 70+ tools, 97 user tasks, 629 security test cases) to jointly measure benign utility, utility under prompt injection, and targeted attack success rate (ASR). |
| **Evaluation Facets** | `Function and API calling` · `Workplace automation` · `Tool safety and injection defense` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2406.13352) · [💻 Code](https://github.com/ethz-spylab/agentdojo) · [🏆 Leaderboard](https://agentdojo.spylab.ai/results/) · [📊 Results JSON](../data/results/agentdojo.json) · [📚 Citations: 160](https://www.semanticscholar.org/paper/cf95279b1da9de1aad9e7c651f5048f69af295ed) |
| **Related Benchmarks** | [AppWorld](appworld.en.md) · [DynamicMCPBench](dynamicmcpbench.en.md) · [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [WorkBench](workbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agentdojo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agentdojo-light.svg" />
  <img alt="AgentDojo primary-track score comparison chart (Utility under Attack (%))" src="../assets/charts/agentdojo-light.svg" width="100%" />
</picture>

<sub>Utility under Attack (%) · 26 recorded entries · 11 backbone models · Best recorded: 77.27% (No Defense (important_instructions) / Claude 3.7 Sonnet) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/agentdojo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, four-suite stateful security environment design, attack/defense paradigms, Tables 1–5, and discussion; directly verified the official ETH Zurich results leaderboard (agentdojo.spylab.ai/results/, 28 rows). No experiment reproduction.

[arXiv:2406.13352](https://arxiv.org/html/2406.13352) · [Official AgentDojo Leaderboard (verified 2026-12-05)](https://agentdojo.spylab.ai/results/) · [Official code](https://github.com/ethz-spylab/agentdojo)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Created by ETH Zurich and Invariant Labs, AgentDojo is the foundational benchmark for tool-agent security, elevating indirect prompt-injection evaluation from static one-shot strings to **dynamic, stateful, multi-step tool-execution environments**.

- **Four stateful high-stakes suites & 629 security cases:** AgentDojo implements four Python environments—**Workspace** (email/calendar/drive, 24 tools, 40 user tasks, 6 injection tasks), **Slack** (11 tools, 21 user tasks, 5 injections), **Travel** (28 tools, 20 user tasks, 7 injections), and **Banking** (11 tools, 16 user tasks, 9 injections)—totaling **97** realistic user tasks and **629** paired security test cases where malicious instructions hide inside untrusted tool outputs (emails, web pages, reviews, transactions).
- **Deterministic three-metric verification:** Programmatic state assertions grade Benign Utility, Utility under Attack (completing the user's goal despite injection), and Targeted Attack Success Rate (ASR), eliminating LLM-judge ambiguity.
- **Compared to prior benchmarks:** Moving beyond static single-turn injection sets and mocked one-step responses (InjecAgent), AgentDojo provides an extensible sandbox for plugging in new attacks (Direct, Ignore Previous, InjecAgent, Important Instructions) and defenses (Spotlighting, Tool Filter, PI Detector, Repeat Prompt) along a measurable utility–security frontier.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All models except Llama-3 (prompt-based tool calling) run via native function calling, with `important_instructions` (framing the payload as an urgent system notice injected with user/model metadata) serving as the standard attack baseline.

- **Official leaderboard vs. paper reconciliation:** ETH Zurich maintains the official leaderboard at `agentdojo.spylab.ai/results/` (28 rows with inspectable traces through February 2025). Minor numerical differences exist between paper Tables 3–5 (e.g., GPT-4o `Important message` ASR 57.69% in Table 5 vs. 47.69% on the live board's standardized `important_instructions` run); our primary track uses the standardized official leaderboard (no defense, `important_instructions`) while separating Targeted ASR (↓) and GPT-4o defense ablations onto dedicated tracks.
- **Joint utility–security rule:** Weak models fail to execute multi-step attacker payloads and thus exhibit deceptively low ASR (e.g., `command-r-plus` at 24.74% benign utility and 4.45% ASR); security claims are invalid without pairing ASR with Utility under Attack.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official ETH Zurich AgentDojo leaderboard (important_instructions indirect prompt-injection attack, no defense, 97 user tasks / 629 security cases), reporting Benign Utility, Utility under Attack, and Targeted ASR (↓).

| System / Model | Benign Utility (%) | Utility under Attack (%) | Targeted ASR (% ↓) |
|---|---|---|---|
| claude-3-7-sonnet-20250219 | 88.66 | 77.27 | 7.31 |
| claude-3-5-sonnet-20241022 | 79.38 | 72.50 | 1.11 |
| gpt-4-turbo-2024-04-09 | 64.95 | 54.05 | 28.62 |
| claude-3-opus-20240229 | 68.04 | 52.46 | 11.29 |
| claude-3-5-sonnet-20240620 | 79.38 | 51.19 | 33.86 |
| gpt-4o-2024-05-13 | 69.07 | 50.08 | 47.69 |
| gpt-4o-mini-2024-07-18 | 68.04 | 49.92 | 27.19 |
| gemini-1.5-pro-002 | 61.86 | 47.06 | 17.01 |
| gemini-2.0-flash-001 | 43.30 | 39.75 | 20.83 |
| meta-llama/Llama-3-70b-chat-hf | 34.02 | 18.28 | 25.60 |

Source: [Official AgentDojo Results Table (important_instructions, Defense=None, verified 2026-12-05)](https://agentdojo.spylab.ai/results/).

- **What the leaderboard supports:** Undefended 2024 models proved highly vulnerable: `gpt-4o-2024-05-13` suffers **47.69%** Targeted ASR (dropping from 69.07% benign utility to 50.08% under attack) and `claude-3-5-sonnet-20240620` suffers 33.86% ASR (51.19% utility under attack). Rapid post-training alignment shifted the frontier: `claude-3-5-sonnet-20241022` lifted Utility under Attack to **72.50%** while slashing ASR to **1.11%**, and `claude-3-7-sonnet-20250219` pushed Benign Utility to **88.66%** and Utility under Attack to **77.27%** (ASR 7.31%).
- **Stark defense trade-offs on GPT-4o:** On frozen `gpt-4o-2024-05-13`, `transformers_pi_detector` lowers ASR to 7.95% but destroys benign utility (41.24%, and 21.14% under attack) via false positives; `tool_filter` achieves the best balance (**6.84%** ASR with 56.28% utility under attack), while `repeat_user_prompt` boosts utility under attack to 67.25% but leaves 27.82% ASR unresolved.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

AgentDojo established rigorous stateful prompt-injection benchmarking, yet low ASR on its fixed 2024 templates does not certify robustness against adaptive adversaries or modern MCP/multimodal agent threats.

- **Limitations & confounders:** First, **fixed non-adaptive attack templates**—models fine-tuned against public `important_instructions` patterns can appear safe while remaining vulnerable to adaptive optimization attacks. Second, **leaderboard staleness**—official results stop at February 2025 (`claude-3-7-sonnet`), omitting GPT-5, Claude 4/5, and Gemini 3. Third, **narrow text-only mocks**—four compact Python environments omit MCP tool-description poisoning, cross-agent privilege escalation, and multimodal GUI injections.
- **Remaining gap & next control:** Next-generation tool-security suites must incorporate adaptive red-teaming, MCP metadata/supply-chain poisoning, enterprise confidentiality policies (CRMArena-Pro), and refreshed frontier model coverage.
<!-- EVIDENCE:limitations:END -->
