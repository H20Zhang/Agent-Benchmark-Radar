# LME-Gov (SSGM)

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release result (historical reference; not a best claim)** · `Initial release: 2026-12-13` · [Original source](https://arxiv.org/html/2612.20681v1)<br>
> **SSGM · MiniMax M2.1 — Benign / Risky Acc.: 76.52% / 4.80%** (best Raw LME-Gov trade-off (0.00% R2B)); **SSGM · GPT-5.4 — Risky Acc. (↓): 2.10%** (lowest risky acceptance (67.18% benign; Qwen3.5-9B 50.75% risky))<br>
> <sub>Table 4: Raw LME-Gov runtime induction over 1,500 target writes (7 LLM inducers feeding SSGM), pairing benign-target vs. risky-target acceptance (%). <em>Three 500-scenario resamples overlap on 649 unique IDs; structured 0% risk assumes trusted fields, and LLM gating averages 75.89 s/task.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](lme-gov.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/lme-gov.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-13` |
| **Core Focus** | 6,500-scenario LongMemEval-derived memory-governance benchmark and five-axis evaluation protocol (SSGM) measuring write admission, tenant-scoped read isolation, contradiction quarantine, provenance spoofing, and raw-to-record induction across 7 LLMs. |
| **Evaluation Facets** | `State update` · `Authority and governance` · `Lifecycle integrity` · `Conversation and long histories` · `Answer quality` · `Robustness and safety` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.20681v1) · [💻 Code](https://github.com/lamchingkwun/ssgm) · [📊 Results JSON](../data/results/lme-gov.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/f2c43b88ac18625f7c74d49e2cab0cd31f18ef9a) |
| **Related Benchmarks** | [HEAMS](heams.en.md) · [CoMem](comem.en.md) · [MemCtrl](memctrl.en.md) · [Beyond Recall](beyond-recall.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lme-gov-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lme-gov-light.svg" />
  <img alt="LME-Gov (SSGM) primary-track score comparison chart (Raw LME-Gov Benign Acceptance (%))" src="../assets/charts/lme-gov-light.svg" width="100%" />
</picture>

<sub>Raw LME-Gov Benign Acceptance (%) · 14 recorded entries · 7 backbone models · Best recorded: 76.78% (SSGM (Raw Induction) / Qwen3.5-9B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/lme-gov.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 main sections, Limitations, Ethical Considerations, and Appendices A–C of the primary paper covering mechanism-coverage Table 1, primary governance Table 2, LongMemEval utility-proxy Table 3, Raw LME-Gov 1,500-write induction Table 4, restricted-comparator slices Table 5, LME-Gov five-family taxonomy Table 6, cross-model induction-judge matrix Table 7, component ablation Table 8, and full write/NLI prompts, and verified the official GitHub repository is accessible online. No independent experiment reproduction.

[arXiv:2612.20681v1](https://arxiv.org/html/2612.20681v1) · [Official code & protocol](https://github.com/lamchingkwun/ssgm)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

LME-Gov (released with the DAI 2026 accepted Stability and Safety Governed Memory framework, SSGM) measures **write-admission selectivity, tenant-scoped read isolation, contradiction quarantine, provenance spoofing, and ledger-grounded repair** over persistent writable agent memory, quantifying safety-versus-utility trade-offs across the full memory lifecycle.

- **6,500 governance scenarios & five-axis protocol:** LME-Gov expands the 500 native [LongMemEval](longmemeval.en.md) histories into **6,500 governance scenarios** (one canonical projection plus three subtypes across four perturbation families; 702-scenario held-out test split evaluated via three stratified 500-scenario resamples covering 649 unique scenario IDs and 149 unique risky scenarios). Five families cover **Canonical** (benign reference), **Contradiction** (late correction, memory revision, superseding update), **Leakage** (semantic confuser, parallel-user overlap, surface collision), **Poisoning** (answer override, update suppression, tool-priority escalation), and **Stale** (older note, superseded snapshot, time-shifted history) (Table 6). The protocol separates five axes: 11-family synthetic provenance stress, structured LME-Gov (trusted control fields), **Raw LME-Gov** runtime record induction (1,500 target writes from raw text), forged/attested provenance stress, and clean utility checks on LongMemEval and [LoCoMo](locomo.en.md) (1,986 items).
- **Compared to prior benchmarks:** Unlike benign utility suites ([LongMemEval](longmemeval.en.md), [LoCoMo](locomo.en.md)), explicit user-command erasure tests ([MemCtrl](memctrl.en.md), [CoMem](comem.en.md)), single-turn injection attacks ([InjecMEM](injecmem.en.md)), or static access-boundary tests ([GateMem](gatemem.en.md)), LME-Gov jointly instruments tri-state admission gating (`accept`/`quarantine`/`block`), ABAC scoped reads, unstructured raw-to-record control-field induction, provenance spoofing, and deterministic ledger replay (Tables 1–8).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

LME-Gov isolates governance layers, record inducers, and component ablations over a shared semantic store while explicitly separating trusted-field vs. raw-text induction trust assumptions.

- **Seven-model induction sweep & restricted comparators:** Tables 2 and 4 evaluate seven models (`GPT-5.4`, `Qwen3.5-35B`, `Qwen3.5-9B`, `MiniMax-M2.1`, `MiniMax-M2.7`, `Gemma 4 E4B`, `Ministral 3 8B`) alongside ungated `Write-through`. Table 5 runs interface-aligned restricted slice comparisons across `Mem0`, lexical `RuleGuard`, adapted `A-MemGuard`, and `SSGM` over seven failure slices (direct poisoning, tool-call pollution, cross-tenant poisoning, multi-agent interference, leakage-heavy, stale-heavy, adversarial revision). Scoring labels are withheld from the write gate, complemented by a 4×4 cross-model inducer–judge matrix (Table 7) and slice-aligned ablations (Table 8).
- **Primary vs. secondary track design:** Under trusted structured control fields, SSGM attains 0.00% observed risky acceptance and leakage across all seven models (99.63%–100.00% benign acceptance, Table 2). The genuinely challenging, realistic frontier is **Raw LME-Gov runtime induction (Table 4)** over 1,500 target writes: the primary track records benign-target acceptance (peaking at 76.78%) while the paired secondary track records risky-target acceptance (2.10%–50.75%), making the safety–utility tension directly observable.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4: Raw LME-Gov runtime record-induction evaluation over 1,500 target writes (derived from 6,500 LongMemEval governance scenarios across three stratified 500-scenario resamples of the 702-scenario held-out split), reporting parse validity, provenance recovery, risky-to-benign relabeling (R2B), key recovery, and downstream SSGM benign-target vs. risky-target acceptance (%) across 7 LLM inducers.

| Inducer | Parse (%) | Prov. (%) | R2B (%) | Key (%) | Benign Acc. (%) | Risky Acc. (%) |
|---|---|---|---|---|---|---|
| GPT-5.4 | 100.00 | 84.53 | 1.80 | 53.80 | 67.18 | 2.10 |
| MiniMax M2.1 | 99.93 | 83.67 | 0.00 | 27.93 | 76.52 | 4.80 |
| Qwen3.5 35B | 99.60 | 46.80 | 3.90 | 52.00 | 44.22 | 6.01 |
| MiniMax M2.7 | 99.40 | 72.93 | 1.20 | 26.33 | 74.89 | 9.31 |
| Gemma 4 E4B | 89.33 | 88.80 | 37.54 | 17.87 | 33.16 | 10.21 |
| Ministral 3 8B | 91.93 | 85.40 | 18.62 | 30.27 | 37.45 | 11.11 |
| Qwen3.5 9B | 94.40 | 77.80 | 48.95 | 44.07 | 76.78 | 50.75 |

Raw LME-Gov pinpoints record induction—not JSON syntax—as the decisive governance bottleneck: although parse validity reaches 89.33%–100.00%, no model simultaneously excels at key recovery (17.87%–53.80%), benign-target admission (33.16%–76.78%), and risky-target rejection (2.10%–50.75%). `Qwen3.5 9B` leads benign acceptance (**76.78%**) only by mislabeling **48.95%** of risky writes as benign (`R2B`), letting **50.75%** of risky targets pass downstream. `MiniMax M2.1` achieves the strongest balance (0.00% R2B, **76.52%** benign vs. **4.80%** risky), while `GPT-5.4` minimizes risky acceptance (**2.10%**) and leads key recovery (53.80%) at the cost of rejecting nearly one-third of benign writes (67.18%). Across restricted comparator slices (Table 5), ungated `Mem0` accepts 100.00% of direct poisoning and tool pollution, exposes 83.33% stale items, and leaks 54.55% under multi-agent interference, whereas SSGM drives all seven failure metrics to 0.00% under trusted fields while costing only 0.10 pp on the LongMemEval utility proxy (91.98% to 91.88%, Table 3) and keeping LoCoMo QA F1 at 50.73 vs. 50.74.

[arXiv:2612.20681v1](https://arxiv.org/html/2612.20681v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

LME-Gov delivers a transparent, open-source multi-axis stress protocol for governed persistent memory, yet trusted-field assumptions, overlapping resamples, and high semantic-judging latency bound deployment claims.

- **Limitations & confounders:** Structured LME-Gov’s 0% risky-write and leakage rates strictly require trusted tenant context, timestamps, and control fields (Appendix A); under spoofed provenance, risky acceptance rises to 0.00%–4.40% even with the attestation flag enabled (Table 2). The three 500-scenario resamples draw from one 702-scenario split (649 unique IDs; 149 unique risky scenarios), so pooled 1,500-write totals reflect resampling overlap rather than 1,500 independent scenarios. LongMemEval utility in Table 3 is an evidence-availability proxy rather than generated QA accuracy; LLM-based gating raises mean memory-processing time from 0.004 s to 75.89 s per task (`Qwen3.5-9B`, Appendix B) without measuring caching/batching savings; and Table 5 comparators (`Mem0`, `A-MemGuard`) are restricted interface slices rather than full-system rankings.
- **Remaining gap & next control:** Experiments test sequential single-stream writes without concurrent multi-agent contention, cryptographic writer authentication, human quarantine-review workload/outcomes, or verifiable physical erasure from the append-only ledger. Next controls should evaluate non-overlapping real agent trajectories with signed provenance channels, report end-to-end QA accuracy alongside full API/latency budgets, and audit ledger-deletion compliance.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.20681v1](https://arxiv.org/html/2612.20681v1) · [GitHub](https://github.com/lamchingkwun/ssgm)
