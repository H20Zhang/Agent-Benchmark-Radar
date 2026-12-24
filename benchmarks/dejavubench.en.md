# DejaVuBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release result (historical reference; not a best claim)** · `Initial release: 2026-12-07` · [Original source](https://arxiv.org/html/2612.10884v1)<br>
> **GPT-6.1-Sol · mem0 — APIArch Pass (%): 79.4%** (best external memory on APIArch (Sonnet-5.5 ICL 98.6%)); **DeepSeek-V4.1-Flash · file store — PolicyDesk Pass (%): 86.0%** (best on PolicyDesk (SD 6.6); 78.6% on APIArch)<br>
> <sub>Table 2: Three cross-task suites (DABStep 447, PolicyDesk 900 core, APIArch 400 core; 3-seed means) comparing control, ICL, file store, and mem0. <em>External memory exhibits extreme 3-seed variance (up to ±41 pp), Mem0 token totals omit extractor overhead, and v1 lists no public code URL.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dejavubench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dejavubench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-07` |
| **Core Focus** | Six-suite ultra-long-horizon executable benchmark (6–35M new tokens per run) evaluating online cross-task continual learning with policy changes and cross-attempt self-improvement across nine frontier and open-weight models. |
| **Evaluation Facets** | `State update` · `Memory-driven action` · `Lifecycle integrity` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.10884v1) · [📊 Results JSON](../data/results/dejavubench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/4bb8ca73bcf34781f314427fe1026d9748c47345) |
| **Related Benchmarks** | [StaleWorld](staleworld.en.md) · [CompAct-Bench](compact-bench.en.md) · [MemoryDojo](memorydojo.en.md) · [AstroMemBench](astromembench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dejavubench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dejavubench-light.svg" />
  <img alt="DejaVuBench primary-track score comparison chart (APIArch Pass Rate (%))" src="../assets/charts/dejavubench-light.svg" width="100%" />
</picture>

<sub>APIArch Pass Rate (%) · 22 recorded entries · 6 backbone models · Best recorded: 79.4% (Mem0 / GPT-6.1 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dejavubench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 5 main sections and Appendices A–D of the primary paper covering the six task suites (§3.1/Appendix B), benchmark comparison Table 3, cross-task main Table 2 and detailed Tables 5–7, seed-difference Table 8, anti-cheating container isolation audit Appendix C, and cross-attempt self-improvement §4.2. No public code repository URL was released in v1; no independent experiment reproduction.

[arXiv:2612.10884v1](https://arxiv.org/html/2612.10884v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

DejaVuBench measures **online experiential memory transfer and self-improvement over ultra-long executable horizons**, built by NVIDIA and EPFL researchers following an internal survey of 102 experienced agent users to test whether agents reliably accumulate, reuse, and revise lessons across 6M–35M token task streams far beyond a 1M context window.

- **Two transfer regimes across six executable suites:** **Cross-task transfer** evaluates sequential streams within shared environments: `DABStep` (447 data-analysis tasks over 7 shared files, removing 3 empty-answer tasks), newly built `PolicyDesk` (1,000 SaaS support/back-office tickets: 900 core + 100 unrelated interruptions, with 4 unannounced mid-stream policy shifts at positions 90, 300, 600, and 800), and newly built `APIArch` (500 LedgerCo financial HTTP API tasks: 400 progressive curriculum tasks composing 18 reusable skills and 10 business formulas + 100 interleaved one-off exceptions and noise tasks). **Cross-attempt transfer** evaluates repeated attempts on identical verifiable coding tasks with persistent notes across `SWE-Bench-Verified-Hard (SBV-Hard)` (45 ≥1-hour issues), `EdgeBench-Lite`, and `SWE-Marathon`, contrasting binary pass/fail vs. full oracle verifier feedback against independent Best-of-N retries.
- **Compared to prior benchmarks:** Unlike dialogue-recall tests ([LoCoMo](locomo.en.md), [LongMemEval](longmemeval.en.md)), offline-ingested trajectory benchmarks ([DolphinBench](dolphinbench.en.md), [MemoryAgentBench](memoryagentbench.en.md)), or short single-session interactive loops ([MemoryArena](memoryarena.en.md), [EvoMemBench](evomembench.en.md)), DejaVuBench combines **online memory authored during live execution, 6M–35M token streams, mid-stream policy invalidation, scoped exceptions, cross-attempt retries, and hardened anti-cheating container audits** (Table 3, Appendix C).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

DejaVuBench runs multi-seed controlled experiments in Enroot/Slurm and AWS ECS Fargate sandboxes across nine frontier and open-weight models, jointly tracking exact pass rate, mean partial reward, input/output tokens, and across-seed standard deviation.

- **Experimental arms & anti-cheating hardening:** Cross-task suites compare seven models (`Claude-Sonnet-5.5`, `GPT-6.1-Sol`, `DeepSeek-V4.1-Flash`, `Claude-Haiku-5.5`, `GPT-6-Luna`, `Qwen3.8-27B`, `Nemotron-3.5-Super-VL`) across memory-free `control`, in-context compaction `ICL`, `/memory` markdown `file store`, external `mem0`, and `Claude Code`/`Codex` harnesses over 3 seeds; cross-attempt experiments add `Claude-Opus-5.5` and `GPT-6-Astra`. Appendix C documents closing real exploits detected during trajectory audits—including hypothetical daemon probing (80% of DeepSeek-V4.1-Flash control rollouts), `/memory/.git` commit-message reward leaks (45/54 runs), and leftover verifier files between retries—enforcing fail-closed no-network isolation.
- **Primary vs. secondary track separation:** On `APIArch`, `ICL` achieves 98.6% on `Claude-Sonnet-5.5` by consuming 1.41M input tokens per task (3.5×–9.4× external-memory budgets). To track genuine external memory maturity without conflating brute-force context caching, the results JSON primary track records external-memory and non-ICL agent arms on `APIArch` (best `GPT-6.1-Sol / mem0` 79.4%), while secondary tracks preserve `APIArch (ICL)`, `PolicyDesk`, and `DABStep` in full with 3-seed SDs.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: DejaVuBench cross-task continual learning main results across DABStep (447 tasks), PolicyDesk (900 core + 100 interruption tasks), and APIArch (400 core + 100 interleaved noise/exception tasks; 6M–35M new tokens per run), comparing control, ICL, file store, mem0, and Claude Code/Codex across 7 models with 3-seed mean pass rate (%) and SD.

| Model & Memory Arm | DABStep Pass (%) | PolicyDesk Pass (%) | APIArch Pass (%) |
|---|---|---|---|
| Claude-Sonnet-5.5 / control | 69.8 | 61.6 | 57.9 |
| Claude-Sonnet-5.5 / ICL | 66.3 | 65.3 | 98.6 |
| Claude-Sonnet-5.5 / file store | 72.6 | 63.7 | 31.8 |
| Claude-Sonnet-5.5 / mem0 | 70.4 | 63.3 | 32.0 |
| GPT-6.1-Sol / control | 75.6 | 42.4 | 72.2 |
| GPT-6.1-Sol / ICL | 82.3 | 54.1 | 79.9 |
| GPT-6.1-Sol / file store | 59.7 | 44.6 | 32.4 |
| GPT-6.1-Sol / mem0 | 78.6 | 54.6 | 79.4 |
| DeepSeek-V4.1-Flash / control | 59.2 | 48.1 | 74.4 |
| DeepSeek-V4.1-Flash / ICL | 44.4 | 84.1 | 78.3 |
| DeepSeek-V4.1-Flash / file store | 59.0 | 86.0 | 78.6 |
| DeepSeek-V4.1-Flash / mem0 | 62.7 | 59.8 | 68.8 |
| GPT-6-Luna / control | 56.3 | 47.1 | 27.5 |
| GPT-6-Luna / mem0 | 71.4 | 48.1 | 27.7 |
| Qwen3.8-27B / file store | 58.7 | 61.9 | 53.8 |
| Nemotron-3.5-Super-VL / mem0 | 51.4 | 68.0 | 34.9 |

The central finding is sobering: **current agentic memory mechanisms are unreliable over ultra-long streams, reducing exploration tokens without consistently improving task success**. Memory-free `control` runs show tight 3-seed variance (typically ≤ 2.4 pp), whereas external memory triggers massive path-dependent variance: `GPT-6.1-Sol / file store` collapses from 72.2% control to **32.4% (SD 41.0)** on `APIArch` and `Claude-Sonnet-5.5 / file store` drops to **31.8% (SD 39.8)** as early mistaken or stale notes are repeatedly trusted without scope verification (Figure 4). While `DeepSeek-V4.1-Flash / file store` reaches **86.0%** on `PolicyDesk` (+37.9 pp over control with lower input tokens), the exact same setup adds zero net pass rate on `DABStep` (59.0% vs. 59.2%, SD 26.8). On cross-attempt self-improvement (§4.2), retaining notes under binary feedback fails to beat independent Best-of-N retries for smaller models (`GPT-6-Luna`, `Qwen3.8-27B`, `Nemotron-3.5-Super-VL`) and only matches or edges Best-of-10 by one task for frontier models on `SWE-Marathon`, showing that retaining history does not automatically yield learning from failure.

[arXiv:2612.10884v1](https://arxiv.org/html/2612.10884v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

DejaVuBench is the first multi-million-token executable testbed to expose cross-seed instability and stale-lesson compounding in online agent memory, yet synthetic business streams, unbilled extractor overhead, and an unreleased v1 codebase bound generalizability.

- **Limitations & confounders:** `PolicyDesk` and `APIArch` are controlled synthetic SDK/HTTP environments that guarantee clean state verification but omit organic human-in-the-loop ambiguity. Reported `mem0` token counts in Table 2 and Figure 3 exclude the internal LLM calls made by Mem0's memory extractor, understating true end-to-end cost. Three seeds per condition leave wide uncertainty whenever seed standard deviations reach 25–41 percentage points, and `arXiv:2612.10884v1` does not yet link a public repository or container release for independent reruns.
- **Remaining gap & next control:** Current runs test single-agent sequential workflows with unverified free-text or vector memories, omitting multi-agent shared-memory contention, transactional memory rollback, and validation-gated write policies. Next controls should publish the benchmark containers and harness, account for full memory-extractor billing, and test scope-tagged, expiry-checked procedural memory architectures across ≥5 seeds.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.10884v1](https://arxiv.org/html/2612.10884v1)
