<!-- ONBOARDING:START -->

<a id="top"></a>

# Awesome Agent Benchmarks [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> Find **AI agent benchmarks** by task, compare models and methods side by side, and trace scores back to their sources.

**[Benchmarks](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en) · [Models](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&tab=models&scores=1) · [Methods](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&tab=methods&scores=1) · [简体中文](README.zh-CN.md)**

Give your agent a benchmark paper or repo link and ask it to open a PR using [agent.md](agent.md).

<!-- ONBOARDING:END -->

<a id="flagship-overview"></a><a id="release-timeline"></a><a id="timeline"></a><a id="latest"></a><a id="periods"></a>
<a id="field-map"></a><a id="all-benchmarks"></a>

## Benchmarks (391)

- [Agent Memory](#registry-memory) (83) — Recall past chats.
- [Retrieval & RAG](#registry-rag) (79) — Find evidence.
- [Data Analysis](#registry-data) (70) — Query databases.
- [Coding](#registry-coding) (52) — Write code and fix bugs.
- [Computer Use](#registry-gui) (49) — Navigate apps.
- [Tool Use](#registry-tool) (58) — Chain API calls.
- [Resources](#reading-paths) · [Contributing](#contribute)

Newest releases first. Select a benchmark for tasks, results and sources. [How to read scores](#score-guide)

<a id="benchmark-memory"></a><a id="registry-memory"></a>

## Agent Memory (83)

<!-- DIRECTORY:agent-memory:START -->

| Benchmark | Date | Best score |
|:---|:---|---:|
| [My Mom Is Not Your Mom](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=my-mom-is-not-your-mom) | 2026-12-16 | 90.8% |
| [LME-Gov (SSGM)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=lme-gov) | 2026-12-13 | 76.8% |
| [Beyond Recall](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=beyond-recall) | 2026-12-11 | 45.6% |
| [MemCtrl](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memctrl) | 2026-12-10 | 73.3% |
| [Revision-Ready Memory](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=revision-ready-memory) | 2026-12-10 | 88% |
| [DejaVuBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dejavubench) | 2026-12-07 | 79.4% |
| [WebArena-Drift](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=webarena-drift) | 2026-12-07 | 54.3% |
| [LifeTrail](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=lifetrail) | 2026-12-05 | 70.2% |
| [CoMem](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=comem) | 2026-12-04 | 75.1% |
| [CamAct](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=camact) | 2026-12-03 | 69.3% |
| [EchoMem](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=echomem) | 2026-12-03 | 58.5% |
| [PantryBenchGen](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=pantrybenchgen) | 2026-12-03 | 63.3% |
| [recall-eval](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=recall-eval) | 2026-12-03 | 53.8% |
| [DRM-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=drm-bench) | 2026-12-02 | 73.6% |
| [DC-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dc-bench) | 2026-12-01 | 41.7% |
| [RePin](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=repin) | 2026-12-01 | 67.8% |
| [MemRR](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memrr) | 2026-11-30 | 58.9% |
| [OmniMemBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=omnimembench) | 2026-11-30 | 60.6% |
| [StaleWorld](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=staleworld) | 2026-11-30 | 70.6% |
| [R²-MobileMemory](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=r2-mobilememory) | 2026-11-27 | 57.5% |
| [MemGate](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memgate) | 2026-11-26 | 100% |
| [RoboLiveMem](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=robolivemem) | 2026-11-23 | 61.5% |
| [CompAct-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=compact-bench) | 2026-11-19 | 68.5% |
| [HEAMS](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=heams) | 2026-11-15 | 46% |
| [AstroMemBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=astromembench) | 2026-11-12 | 65.3% |
| [MemoryDojo](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memorydojo) | 2026-11-06 | 99.7% |
| [SciValidityBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=scivaliditybench) | 2026-10-26 | 79.8% |
| [CUE-Mem](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=cue-mem) | 2026-09-26 | 41.9% |
| [MemProbe (stability–plasticity)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memprobe-stability-plasticity) | 2026-09-24 | 88.4% |
| [DolphinBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dolphinbench) | 2026-09-21 | 70.7% |
| [MemCalib](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memcalib) | 2026-09-21 | 46.3% |
| [ICM-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=icm-bench) | 2026-09-03 | 74% |
| [LoCoMo-Conv](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=locomo-conv) | 2026-09-03 | 65.9% |
| [EAL-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=eal-bench) | 2026-09-01† | 91% |
| [The Memory Trust Gap](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memory-trust-gap) | 2026-09-01† | 37% |
| [SCALE-QA](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=scale-qa) | 2026-08-26 | 80.2% |
| [InjecMEM](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=injecmem) | 2026-08-24 | 51.4% |
| [The Compaction Cliff](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=compaction-cliff) | 2026-08-24 | 96% |
| [Agent Memory Bench (coding agents)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=agent-memory-bench-coding) | 2026-08-22 | 65.9% |
| [membench (staleness)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=membench-staleness) | 2026-08-22 | 83.3% |
| [Agent Memory Bakeoff](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=agent-memory-bakeoff) | 2026-08-21 | 78.3% |
| [DreamBench-SWE](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dreambench-swe) | 2026-08-21 | 53.9% |
| [Utility Under Attack](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=utility-under-attack) | 2026-08-21 | 56% |
| [MemTrapBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memtrapbench) | 2026-08-20 | 71.2% |
| [StateMemBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=statemembench) | 2026-08-20 | 37.3% |
| [SP-Mem Privacy-Aware Memory Benchmark](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=sp-mem) | 2026-08-17 | 65.3% |
| [PAST-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=past-bench) | 2026-08-04 | — |
| [AuthMem-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=authmem-bench) | 2026-08-03† | 90.1% |
| [MemSecBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memsecbench) | 2026-07-29 | 59% |
| [InMind](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=inmind) | 2026-07-27† | 12% |
| [MemFuseBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memfusebench) | 2026-07-21 | 52.2% |
| [PM-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=pm-bench) | 2026-07-14† | 65.1% |
| [Mem2ActBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mem2actbench) | 2026-07† | 35.9% |
| [PerMemSafe](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=permemsafe) | 2026-07† | 72.9% |
| [MEMPROBE](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memprobe) | 2026-06-23† | 62.4% |
| [DynamicMem](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dynamicmem) | 2026-06-22† | 56.9% |
| [GateMem](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=gatemem) | 2026-06-17† | 45.6% |
| [MPBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mpbench) | 2026-06-03 | 65.8% |
| [LifeSide](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=lifeside) | 2026-06† | 34.1% |
| [WorldMemArena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=worldmemarena) | 2026-05-28† | 54.6% |
| [EvoMemBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=evomembench) | 2026-05-18† | 91.2% |
| [GroupMemBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=groupmembench) | 2026-05-14† | 57.2% |
| [MemEye](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memeye) | 2026-05-14† | 61.8% |
| [MEMLENS](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memlens) | 2026-05-14† | 58.7% |
| [MedMemoryBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=medmemorybench) | 2026-05-12† | 51.6% |
| [LongMemEval-V2](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=longmemeval-v2) | 2026-05† | 81.4% |
| [MemEvoBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memevobench) | 2026-04-17† | 84% |
| [ImplicitMemBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=implicitmembench) | 2026-04-09† | 65.3% |
| [LifeBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=lifebench) | 2026-03† | 55.2% |
| [MemoryArena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memoryarena) | 2026-02-18† | 20% |
| [LoCoMo-Plus](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=locomo-plus) | 2026-02-11 | 26.1% |
| [MemGUI-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memgui-bench) | 2026-02-03† | 32.8% |
| [AMA-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ama-bench) | 2026-02† | 69.8% |
| [StructMemEval](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=structmemeval) | 2026-02† | 59% |
| [CAME-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=came-bench) | 2026-01-15† | 84.4% |
| [Mem-Gallery](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mem-gallery) | 2026-01-07 | 72% |
| [RealMem](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=realmem) | 2026-01† | — |
| [BEAM](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=beam) | 2025-10† | 35.9% |
| [MemoryAgentBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=memoryagentbench) | 2025-07† | 63.6% |
| [MemBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=membench) | 2025-06† | 83.3% |
| [LongMemEval](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=longmemeval) | 2024-10† | 91.4% |
| [LoCoMo](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=locomo) | 2024-02-27 | 90% |
| [Beyond Goldfish Memory](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=beyond-goldfish-memory) | 2022-05† | — |

<!-- DIRECTORY:agent-memory:END -->

[↑ Contents](#all-benchmarks) · [Compare benchmarks in this domain](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&domain=agent-memory&sort=date-desc)

<a id="benchmark-rag"></a><a id="registry-rag"></a>

## Retrieval & RAG (79)

<!-- DIRECTORY:rag:START -->

| Benchmark | Date | Best score |
|:---|:---|---:|
| [LexBench-Web-Fetch](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=lexbench-web-fetch) | 2026-12-17 | 75.6% |
| [WebSearchActions](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=websearchactions) | 2026-12-16 | 66.9% |
| [DocsQA](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=docsqa) | 2026-12-15 | 72.2% |
| [Degradis](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=degradis) | 2026-12-13 | 21.5% |
| [RELEVER](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=relever) | 2026-12-12 | 24.5% |
| [ReD-OA](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=red-oa) | 2026-12-11 | 30.3% |
| [EvidenceQuest](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=evidencequest) | 2026-12-10 | 99.2% |
| [MI-MMSearch](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mi-mmsearch) | 2026-12-10 | 72.3% |
| [SpreadRAG](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=spreadrag) | 2026-12-09 | 45.6% |
| [GeoSeek](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=geoseek) | 2026-12-02 | 43.6% |
| [W2T-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=w2t-bench) | 2026-12-02 | 89.9% |
| [CruxSearch](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=cruxsearch) | 2026-12-01 | 62.8% |
| [InSite-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=insite-bench) | 2026-12-01 | 87.5% |
| [LeanExplore Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=leanexplore-bench) | 2026-11-30 | 83.4% |
| [MExAS](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mexas) | 2026-11-30 | 64.4% |
| [StreamDR](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=streamdr) | 2026-11-30 | 50.3% |
| [LaunderBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=launderbench) | 2026-11-28 | 94.5% |
| [EvidenceAgentBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=evidenceagentbench) | 2026-11-27 | 89.5% |
| [DRBench Pro](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=drbench-pro) | 2026-11-25 | 57% |
| [UniCoRn](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=unicorn) | 2026-11-25 | 63% |
| [CompareDR](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=comparedr) | 2026-11-22 | 83.1% |
| [AutoRAGBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=autoragbench) | 2026-11-19 | 56.1% |
| [RetailBridge](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=retailbridge) | 2026-10-18 | 34.9% |
| [CESS / Evidence-selection audit](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=cess-evidence-selection) | 2026-09-30 | — |
| [LongHarness Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=longharness) | 2026-09-29 | 68% |
| [ChemCLIR-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=chemclir-bench) | 2026-09-19 | 54% |
| [Mr.LHDR](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mr-lhdr) | 2026-09-10 | 43.1% |
| [OntologyBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ontologybench) | 2026-09-08 | 31.5% |
| [Q2D-Web](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=q2d-web) | 2026-09-08 | 74.8% |
| [CrossModalQA](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=crossmodalqa) | 2026-08-31 | 24.3% |
| [MUSES / CiteRoots](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=muses-citeroots) | 2026-08-31 | 53.4% |
| [Snapshot Compatibility Audit](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=snapshot-compatibility-audit) | 2026-08-24 | — |
| [KBGym / Training a Knowledge Base](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=kbgym) | 2026-08-22 | 90.8% |
| [RAG Collapse](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=rag-collapse) | 2026-08-22 | 24.6% |
| [BrowseComp-Plus_CM](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=browsecomp-plus-cm) | 2026-08-18 | 21.4% |
| [VisDocAgentBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=visdocagentbench) | 2026-08-18 | 67.5% |
| [The Commercial Tax](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=commercial-tax) | 2026-08-17 | 69.8% |
| [ClaimProbe](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=claimprobe) | 2026-08-12 | 95% |
| [The Recall Trap](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=recall-trap) | 2026-08-10 | 47.2% |
| [DAS-Bench / DAS-Eval](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=das-bench) | 2026-08-07 | 71.8% |
| [SearchAuditBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=searchauditbench) | 2026-08-05† | 32.3% |
| [MAPLE](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=maple) | 2026-08-04 | 15.7% |
| [VAKRA](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=vakra) | 2026-08† | 51% |
| [Agent Retrieval Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=agent-retrieval-bench) | 2026-07-27† | 63.4% |
| [WANDR](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=wandr) | 2026-07-14 | 36.3% |
| [LitReview Arena / LitReviewBench / LitJudge](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=litreview-arena) | 2026-07-01 | 89.6% |
| [EvoBrowseComp](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=evobrowsecomp) | 2026-06-11† | 46.2% |
| [LoHoSearch](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=lohosearch) | 2026-06-11† | 34.7% |
| [LiveBrowseComp](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=livebrowsecomp) | 2026-05-27† | 43.2% |
| [ScholarQuest](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=scholarquest) | 2026-05-19† | 31.4% |
| [SGR-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=sgr-bench) | 2026-05† | 66.2% |
| [Bright-Pro](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=bright-pro) | 2026-04-30† | 68% |
| [MuDABench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mudabench) | 2026-04-19† | 26.2% |
| [MERRIN](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=merrin) | 2026-04-15† | 40.1% |
| [EnterpriseRAG-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=enterpriserag-bench) | 2026-04-14† | 68.8% |
| [LeakDojo](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=leakdojo) | 2026-04-07† | 35.6% |
| [AutoResearchBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=autoresearchbench) | 2026-04-01† | 9.4% |
| [MTRAG-UN](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mtrag-un) | 2026-02-26† | 49% |
| [MC-Search](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mc-search) | 2026-02-22† | 45.7% |
| [GISA](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=gisa) | 2026-02-06† | 19.3% |
| [SAGE](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=sage) | 2026-02-05† | 81.2% |
| [AgenticRAGTracer](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=agenticragtracer) | 2026-02† | 22.6% |
| [DeepResearch Bench II](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=deepresearch-bench-ii) | 2026-01-13 | 68.8% |
| [LIT-RAGBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=lit-ragbench) | 2025-10-22† | 83.9% |
| [RAGCap-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ragcap-bench) | 2025-10† | 81% |
| [LiveDRBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=livedrbench) | 2025-08-06 | 55.5% |
| [BrowseComp-Plus](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=browsecomp-plus) | 2025-08† | 95.7% |
| [DeepResearch Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=deepresearch-bench) | 2025-06† | 56.8% |
| [T²-RAGBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=t2-ragbench) | 2025-05-14† | 76.8% |
| [BrowseComp](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=browsecomp) | 2025-04† | 93.8% |
| [BRIGHT](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=bright) | 2024-07† | 69.4% |
| [RAGBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ragbench) | 2024-07† | 79.2% |
| [CRAG](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=crag) | 2024-06† | 30.9% |
| [MultiHop-RAG](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=multihop-rag) | 2024-01† | 74.7% |
| [RAGTruth](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ragtruth) | 2024-01† | 84.8% |
| [RGB](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=rgb) | 2023-09† | 76% |
| [BEIR](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=beir) | 2021-04† | 62.6% |
| [KILT](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=kilt) | 2020-09† | 43.6% |
| [HotpotQA](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=hotpotqa) | 2018-10† | 72% |

<!-- DIRECTORY:rag:END -->

[↑ Contents](#all-benchmarks) · [Compare benchmarks in this domain](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&domain=rag&sort=date-desc)

<a id="benchmark-data"></a><a id="registry-data"></a>

## Data Analysis (70)

<!-- DIRECTORY:data-agent:START -->

| Benchmark | Date | Best score |
|:---|:---|---:|
| [StatValidBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=statvalidbench) | 2026-12-16 | 97.2% |
| [DataAmbigBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dataambigbench) | 2026-12-15 | 64.9% |
| [StructReveal-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=structreveal-bench) | 2026-12-14 | 71.1% |
| [CleanBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=cleanbench) | 2026-12-11 | 73% |
| [FDABench2](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=fdabench2) | 2026-12-10 | 89% |
| [AI4Sci-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ai4sci-bench) | 2026-12-08 | 24.3% |
| [CSVStorm](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=csvstorm) | 2026-12-08 | 84.1% |
| [MariBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=maribench) | 2026-12-08 | 62% |
| [RSI-Exam 1.0](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=rsi-exam) | 2026-12-08 | 48.7% |
| [AutoResearch Arena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=autoresearch-arena) | 2026-12-07 | 45% |
| [OntologyBench (Enterprise Data)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ontologybench-enterprise) | 2026-12-07 | 58.8% |
| [RSI4S-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=rsi4s-bench) | 2026-12-07 | 85% |
| [Lab-Games](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=lab-games) | 2026-12-06 | 100% |
| [matplotgym](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=matplotgym) | 2026-12-05 | 58% |
| [Dream-Folding-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dream-folding-bench) | 2026-12-03 | 56.9% |
| [dfArena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dfarena) | 2026-12-02 | 76.2% |
| [FantasticML](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=fantasticml) | 2026-12-02 | 34.7% |
| [SQL2SQLBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=sql2sqlbench) | 2026-12-01 | 55.5% |
| [DSArena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dsarena) | 2026-11-27 | — |
| [DeltaScience](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=deltascience) | 2026-11-26 | 61.3% |
| [LOCuST](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=locust) | 2026-11-24 | 62% |
| [RecurSciBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=recurscibench) | 2026-11-24 | 51.8% |
| [Agent Blast Radius](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=agent-blast-radius) | 2026-11-23 | 97% |
| [BIRD-FanOut & GrainTraps](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=bird-fanout-graintraps) | 2026-11-21 | 74.7% |
| [BIRD-Persona](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=bird-persona) | 2026-11-21 | 76.5% |
| [HEP-Ex-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=hep-ex-bench) | 2026-11-20 | 59.9% |
| [CAT-BIRD & CAT-Spider](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=cat-bird-spider) | 2026-11-19 | 87% |
| [BuggyMLE (BuggyMLEBench-Lite)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=buggymle) | 2026-11-18 | 31.8% |
| [MoL-SQL](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mol-sql) | 2026-11-17 | 55.4% |
| [DataTrace](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=datatrace) | 2026-11-13 | 58.6% |
| [SynthCorp](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=synthcorp) | 2026-11-10 | 88.8% |
| [DI-Bench (Data Intelligence)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=di-bench-data-intelligence) | 2026-09-04 | 57.9% |
| [StatFormBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=statformbench) | 2026-09-02 | 72% |
| [AI4AI-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ai4ai-bench) | 2026-08-20 | 28.8% |
| [DeltaML-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=deltaml-bench) | 2026-08-20 | 33.9% |
| [Data Exploration Benchmark](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=data-exploration-benchmark) | 2026-08-17† | — |
| [WarehouseReliabilityBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=warehouse-reliability-bench) | 2026-08-10† | 56.2% |
| [DataSpace](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dataspace) | 2026-08† | 66.3% |
| [DSAgentBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dsagentbench) | 2026-08† | 56.7% |
| [data-eng-bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=data-eng-bench) | 2026-07-29 | — |
| [CausalDS](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=causalds) | 2026-07-09† | — |
| [AgenticDataBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=agenticdatabench) | 2026-07† | 48.3% |
| [StatABench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=statabench) | 2026-06-22† | 68.6% |
| [IRTS-ToolBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=irts-toolbench) | 2026-06-13† | 78.6% |
| [HybridDeepResearch](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=hybrid-deep-research) | 2026-06 | 32.8% |
| [DataClawBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dataclawbench) | 2026-05-04† | 63.4% |
| [AgentFuel](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=agentfuel) | 2026-03-12† | 34% |
| [TML-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=tml-bench) | 2026-03-05† | — |
| [Data Agent Benchmark (DAB)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=data-agent-benchmark) | 2026-03† | 99.2% |
| [DARE-bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dare-bench) | 2026-02-27† | 69.8% |
| [DSGym](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dsgym) | 2026-01-22† | 43.3% |
| [DSAEval](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dsaeval) | 2026-01-20† | 81.6% |
| [DAComp](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dacomp) | 2025-12† | 43.5% |
| [DDR-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ddr-bench) | 2025-11-30† | 77.3% |
| [AgentDS](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=agentds) | 2025-10-18† | 51% |
| [FDABench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=fdabench) | 2025-09† | 45% |
| [DABstep](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dabstep) | 2025-06-30† | 90% |
| [KramaBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=kramabench) | 2025-06-06† | 73.7% |
| [LiveSQLBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=livesqlbench) | 2025-05-28† | 57% |
| [MLE-Dojo](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mle-dojo) | 2025-05-12 | 42.6% |
| [DataSciBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=datascibench) | 2025-02† | 19.8% |
| [Spider 2.0](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=spider-2) | 2024-11† | 96.7% |
| [MLE-bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mle-bench) | 2024-10-09 | 78.2% |
| [DA-Code](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=da-code) | 2024-10† | 52.9% |
| [InsightBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=insightbench) | 2024-07† | 60% |
| [MLAgentBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mlagentbench) | 2023-10† | 37.5% |
| [BIRD](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=bird) | 2023-05† | 83.6% |
| [DS-1000](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ds-1000) | 2022-11† | 59.9% |
| [Spider](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=spider) | 2018-10† | 91.2% |
| [WikiSQL](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=wikisql) | 2017-08† | 93% |

<!-- DIRECTORY:data-agent:END -->

[↑ Contents](#all-benchmarks) · [Compare benchmarks in this domain](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&domain=data-agent&sort=date-desc)

<a id="benchmark-coding"></a><a id="registry-coding"></a>

## Coding (52)

<!-- DIRECTORY:coding-swe:START -->

| Benchmark | Date | Best score |
|:---|:---|---:|
| [TwinEnv-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=twinenv-bench) | 2026-12-17 | 67.4% |
| [SWE-sweep-GUI](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-sweep-gui) | 2026-12-15 | 13.1% |
| [SWE-kernel-bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-kernel-bench) | 2026-12-14 | 58% |
| [SpaghettiCodeBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=spaghetticodebench) | 2026-12-13 | 74.7% |
| [SWE-OpenHarmony](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-openharmony) | 2026-12-13 | 37.5% |
| [CyberPlayground](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=cyberplayground) | 2026-12-11 | 61.7% |
| [Search-Engine Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=search-engine-bench) | 2026-12-10 | 52.7% |
| [PatchlessBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=patchlessbench) | 2026-12-08 | 40.8% |
| [Spec2Repo](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=spec2repo) | 2026-12-08 | 73.2% |
| [GoodCodeBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=goodcodebench) | 2026-12-04 | 72% |
| [VeilPRBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=veilprbench) | 2026-12-03 | 55.2% |
| [AscendInfraBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ascendinfrabench) | 2026-12-02 | — |
| [Codit-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=codit-bench) | 2026-12-01 | 48.1% |
| [FineCR](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=finecr) | 2026-12-01 | 45.8% |
| [MedSWE-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=medswe-bench) | 2026-12-01 | 49.4% |
| [MergeReady-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mergeready-bench) | 2026-11-30 | 26% |
| [SWE-GPU-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-gpu-bench) | 2026-11-30 | 58.3% |
| [GameSWE](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=gameswe) | 2026-11-29 | 69% |
| [KernelQuest](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=kernelquest) | 2026-11-27 | 67% |
| [NL2Repo-Pro](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=nl2repo-pro) | 2026-11-25 | 61.7% |
| [RepoClean](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=repoclean) | 2026-11-23 | 23% |
| [NL2FullStack](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=nl2fullstack) | 2026-11-03 | 67.6% |
| [SecPRBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=secprbench) | 2026-10-24 | 78.1% |
| [LSCBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=lscbench) | 2026-10-10 | 25.1% |
| [TestSuiteBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=testsuitebench) | 2026-10-09 | 55.5% |
| [E2E-SWE](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=e2e-swe) | 2026-09-29 | 67.7% |
| [WideSWE](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=wideswe) | 2026-09-27 | 42.5% |
| [SWE-Bench Pro V2](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-bench-pro-v2) | 2026-09-22 | 99.4% |
| [PatchBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=patchbench) | 2026-09-03 | 59.2% |
| [SWE Refactor Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-refactor-bench) | 2026-08-24 | 47% |
| [Long-Horizon-Terminal-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=long-horizon-terminal-bench) | 2026-07-09 | 28.3% |
| [SREGym](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=sregym) | 2026-05-08 | 53.7% |
| [Terminal-Bench 2.1](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=terminal-bench-2-1) | 2026-05-06 | 87.4% |
| [SWE-rebench V2](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-rebench-v2) | 2026-02-27 | 25.2% |
| [FeatureBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=featurebench) | 2026-02-11 | 12.5% |
| [SWE-Bench Mobile](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-bench-mobile) | 2026-02-10 | 12% |
| [DevOps-Gym](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=devops-gym) | 2026-01-27 | 23.9% |
| [SWE-bench Pro](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-bench-pro) | 2025-09-21 | 45.9% |
| [SWE-bench-Live](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-bench-live) | 2025-05-29 | 71% |
| [Terminal-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=terminal-bench) | 2025-05-15 | 71.2% |
| [SWE-bench Multilingual](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-bench-multilingual) | 2025-05-06 | 72.7% |
| [Multi-SWE-bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=multi-swe-bench) | 2025-04-03 | 25.8% |
| [SWE-Lancer](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-lancer) | 2025-02-17 | 26.2% |
| [Aider Polyglot](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=aider-polyglot) | 2024-12-21 | 88% |
| [Commit0](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=commit0) | 2024-12-02 | 29.3% |
| [SWE-bench Multimodal](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-bench-multimodal) | 2024-10-04 | 36% |
| [SWE-bench Verified](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-bench-verified) | 2024-08-13 | 76.8% |
| [BigCodeBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=bigcodebench) | 2024-06-22 | 62.4% |
| [LiveCodeBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=livecodebench) | 2024-03-12 | 80.2% |
| [SWE-bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=swe-bench) | 2023-10-10 | 52.6% |
| [MBPP](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mbpp) | 2021-08-16 | 95.5% |
| [HumanEval](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=humaneval) | 2021-07-07 | 96.3% |

<!-- DIRECTORY:coding-swe:END -->

[↑ Contents](#all-benchmarks) · [Compare benchmarks in this domain](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&domain=coding-swe&sort=date-desc)

<a id="benchmark-gui"></a><a id="registry-gui"></a>

## Computer Use (49)

<!-- DIRECTORY:computer-use:START -->

| Benchmark | Date | Best score |
|:---|:---|---:|
| [DuplexGUI](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=duplexgui) | 2026-12-16 | 54.3% |
| [ProSeek-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=proseek-bench) | 2026-12-16 | 42.6% |
| [PrefGUI-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=prefgui-bench) | 2026-12-12 | 49.9% |
| [AgenticVBench Pro](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=agenticvbench-pro) | 2026-12-09 | 50.4% |
| [ClickWise](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=clickwise) | 2026-12-07 | 92.7% |
| [DeepWork](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=deepwork) | 2026-12-05 | 75% |
| [MobileWorld-Safety](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mobileworld-safety) | 2026-12-04 | 69.1% |
| [HealthOpsBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=healthopsbench) | 2026-12-03 | 46.7% |
| [ShellOrScreen](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=shellorscreen) | 2026-12-02 | 59.9% |
| [PhoneBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=phonebench) | 2026-11-30 | 10.5% |
| [ScreenSpot-Efficiency](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=screenspot-efficiency) | 2026-11-30 | 43% |
| [TerminalWorld Multimodal](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=terminalworld-multimodal) | 2026-11-30 | 45.5% |
| [GUIOpsBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=guiopsbench) | 2026-11-28 | 13.7% |
| [A11yDetectBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=a11ydetectbench) | 2026-11-26 | 48% |
| [GUITAR-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=guitar-bench) | 2026-11-26 | 72.6% |
| [EgoUseBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=egousebench) | 2026-11-25 | 87% |
| [GlassGround](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=glassground) | 2026-11-25 | 64.5% |
| [OS-Omni](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=os-omni) | 2026-11-25 | 68.5% |
| [GoldiBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=goldibench) | 2026-11-23 | 32.7% |
| [Seam](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=seam) | 2026-11-17 | 82.5% |
| [IGG](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=igg) | 2026-10-23 | 79.4% |
| [OSWorld-Science](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=osworld-science) | 2026-09-30 | 73.7% |
| [MobileWorldSafety](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mobileworldsafety) | 2026-08-18 | 59.6% |
| [CAP](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=cap) | 2026-08-09 | 48% |
| [StepJack](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=stepjack) | 2026-08-06 | 83.3% |
| [OSWorld 2.0](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=osworld-2) | 2026-06-28 | 44.4% |
| [MacAgentBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=macagentbench) | 2026-06-21 | 73.7% |
| [MyPCBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mypcbench) | 2026-06-15 | 55.4% |
| [MacArena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=macarena) | 2026-06-04 | 31.8% |
| [AndroidDaily](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=androiddaily) | 2026-05-26 | 62% |
| [WindowsWorld](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=windowsworld) | 2026-04-30 | 20.4% |
| [Odysseys](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=odysseys) | 2026-04-27 | 44.5% |
| [OS-Marathon](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=os-marathon) | 2026-01-28 | 37.5% |
| [OSWorld-Verified](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=osworld-verified) | 2025-07-28 | 86% |
| [ScreenSpot-Pro](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=screenspot-pro) | 2025-04-04 | 73.4% |
| [Online-Mind2Web](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=online-mind2web) | 2025-04-02 | 97.7% |
| [WindowsAgentArena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=windowsagentarena) | 2024-09-12 | 19.5% |
| [WorkArena++](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=workarena-plus-plus) | 2024-07-07 | 69.4% |
| [GUIOdyssey](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=gui-odyssey) | 2024-06-12 | 78.2% |
| [AndroidControl](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=androidcontrol) | 2024-06-06 | 71.5% |
| [AndroidWorld](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=androidworld) | 2024-05-23 | 100% |
| [OSWorld](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=osworld) | 2024-04-11 | 45.2% |
| [WorkArena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=workarena) | 2024-03-12 | 63.3% |
| [WebVoyager](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=webvoyager) | 2024-01-25 | 59.1% |
| [VisualWebArena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=visualwebarena) | 2024-01-24 | 54% |
| [ScreenSpot](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=screenspot) | 2024-01-17 | 53.4% |
| [WebArena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=webarena) | 2023-07-25 | 86.1% |
| [Mind2Web](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mind2web) | 2023-06-09 | 52% |
| [MiniWoB++](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=miniwob-plus-plus) | 2018-02-24 | 74.9% |

<!-- DIRECTORY:computer-use:END -->

[↑ Contents](#all-benchmarks) · [Compare benchmarks in this domain](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&domain=computer-use&sort=date-desc)

<a id="benchmark-tool"></a><a id="registry-tool"></a>

## Tool Use (58)

<!-- DIRECTORY:tool-workflow:START -->

| Benchmark | Date | Best score |
|:---|:---|---:|
| [C-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=c-bench) | 2026-12-16 | 18.6% |
| [LifeArcBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=lifearcbench) | 2026-12-16 | 78% |
| [CRMVoiceBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=crmvoicebench) | 2026-12-15 | 75% |
| [AS1Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=as1bench) | 2026-12-14 | 76.2% |
| [CMO-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=cmo-bench) | 2026-12-14 | 22.6% |
| [FIDA-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=fida-bench) | 2026-12-14 | 87% |
| [AτA](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ataua) | 2026-12-11 | 73% |
| [CareCall-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=carecall-bench) | 2026-12-10 | 89% |
| [CCVABench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ccvabench) | 2026-12-09 | 76.6% |
| [Cooperation Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=cooperation-bench) | 2026-12-09 | 38.7% |
| [EconSecBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=econsecbench) | 2026-12-08 | 93.1% |
| [GraphToolBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=graphtoolbench) | 2026-12-07 | 76.9% |
| [Eggshell](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=eggshell) | 2026-12-06 | 12.6% |
| [RudderBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=rudderbench) | 2026-12-06 | 59.6% |
| [VerticalExploit (VertEx)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=verticalexploit) | 2026-12-04 | 80% |
| [BankGateBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=bankgatebench) | 2026-12-02 | 46.6% |
| [ORGWorld](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=orgworld) | 2026-12-02 | 69.6% |
| [ρ-bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=rho-bench) | 2026-12-02 | 45.1% |
| [Continual Orchestration Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=continual-orchestration-bench) | 2026-12-01 | 71% |
| [EnterpriseSim](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=enterprisesim) | 2026-12-01 | 98.1% |
| [SmartGridBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=smartgridbench) | 2026-12-01 | 55.5% |
| [Context2Agent Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=context2agent-bench) | 2026-11-30 | 67.2% |
| [FrontierCowork](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=frontiercowork) | 2026-11-30 | 58.2% |
| [TAE-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=tae-bench) | 2026-11-28 | 65.1% |
| [MultiVerse](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=multiverse) | 2026-11-27 | 68.6% |
| [CoworkerBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=coworkerbench) | 2026-11-26 | 71.3% |
| [SudoBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=sudobench) | 2026-11-26 | 62.9% |
| [TACT-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=tact-bench) | 2026-11-24 | 57.9% |
| [ARCBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=arcbench) | 2026-11-02 | 73.5% |
| [CRM-Agent-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=crm-agent-bench) | 2026-10-23 | 83.6% |
| [MS-Eval](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=ms-eval) | 2026-10-16 | 24.6% |
| [AuthGateBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=authgatebench) | 2026-10-12 | 53.6% |
| [CloudGym](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=cloudgym) | 2026-09-30 | 34.3% |
| [Thinkingbox](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=thinkingbox) | 2026-08-20 | 65.4% |
| [MCPEvol-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mcpevol-bench) | 2026-07-16 | 60.9% |
| [DynamicMCPBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=dynamicmcpbench) | 2026-07-10 | 51.2% |
| [ToolBench-X](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=toolbench-x) | 2026-06-24 | 51.3% |
| [MAC-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mac-bench) | 2026-06-05 | 47.6% |
| [ATBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=atbench) | 2026-04-02 | 76.7% |
| [EnterpriseOps-Gym](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=enterpriseops-gym) | 2026-03-13 | 37.4% |
| [τ-Knowledge](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=tau-knowledge) | 2026-03-04 | 25.5% |
| [MCP-Atlas](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mcp-atlas) | 2026-01-31 | 90.7% |
| [MCP-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mcp-bench) | 2025-08-28 | 74.9% |
| [MCP-Universe](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=mcp-universe) | 2025-08-20 | 44.6% |
| [τ²-Bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=tau2-bench) | 2025-06-09 | 87.9% |
| [CRMArena-Pro](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=crmarena-pro) | 2025-05-24 | 35.1% |
| [ComplexFuncBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=complexfuncbench) | 2025-01-17 | 61% |
| [TheAgentCompany](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=theagentcompany) | 2024-12-18 | 42.9% |
| [CRMArena](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=crmarena) | 2024-11-04 | 64.3% |
| [ToolSandbox](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=toolsandbox) | 2024-08-08 | 73% |
| [AppWorld](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=appworld) | 2024-07-26 | 92.8% |
| [AssistantBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=assistantbench) | 2024-07-22 | 50.7% |
| [AgentDojo](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=agentdojo) | 2024-06-19 | 77.3% |
| [τ-bench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=tau-bench) | 2024-06-17 | 48.2% |
| [WorkBench](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=workbench) | 2024-05-01 | 43% |
| [BFCL (Berkeley Function Calling Leaderboard)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=bfcl) | 2024-02-26 | 77.5% |
| [GAIA](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=gaia) | 2023-11-21 | 94.7% |
| [ToolBench (ToolLLM)](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&benchmark=toolbench) | 2023-07-31 | 71.1% |

<!-- DIRECTORY:tool-workflow:END -->

[↑ Contents](#all-benchmarks) · [Compare benchmarks in this domain](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&domain=tool-workflow&sort=date-desc)

<a id="reading-paths"></a>

## Resources

<a id="evaluation-recipes"></a><a id="recipe-memory"></a><a id="recipe-rag"></a><a id="recipe-data"></a><a id="recipe-coding"></a><a id="recipe-gui"></a><a id="recipe-tool"></a>
<a id="frontier-signals"></a><a id="frontier"></a><a id="changes"></a><a id="evolution"></a><a id="evaluation-frontiers"></a>
<a id="result-snapshots"></a><a id="library"></a><a id="score-guide"></a>

**Best score** shows the best recorded result on the primary metric. Scores are scaled to 0–100%, where higher is better. A 10% error rate appears as 90%. Compare scores only within the same task and protocol. † marks a historical record date. — means no comparable score.

- **Find benchmarks** · [New releases](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&sort=date-desc) · [Best score below 50%](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&saturation=frontier) · [Open code & data](https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=en&openCodeData=1)
- **Browse on GitHub** · [Timeline](library/timeline.en.md) · [Frontier](views/frontier.md) · [Executable](library/by-facet.en.md#open-executable-ready) · [Most tested](views/most-tested.md)
- **Matrices & analysis** · [Model × benchmark](matrix/model-x-benchmark.md) · [Method adoption](matrix/method-adoption.md) · [Research gaps](docs/opportunities.en.md#open-opportunities) · [Evaluation recipes](library/evaluation-recipes.en.md)
- **Download** · [CSV](exports/benchmarks.csv) · [BibTeX](exports/benchmarks.bib) · [llms.txt](llms.txt)
- **Related lists** · [Agent Memory](https://github.com/H20Zhang/Agent-Memory-Radar#field-map) · [Agentic RAG](https://github.com/H20Zhang/Agentic-RAG-Radar#field-map) · [Data Agent](https://github.com/H20Zhang/Data-Agent-Radar#field-map)

[![Last discovery scan](https://img.shields.io/badge/Discovery%20Scan-2026--12--21-0D9488?style=flat-square&labelColor=1E293B)](library/timeline.en.md)

<a id="contribute"></a>

## Contributing

[Nominate a benchmark](https://github.com/H20Zhang/Awesome-Agent-Benchmarks/issues/new?template=nominate-benchmark.yml) or [open a pull request](agent.md). Include the paper or official project link, the task and how it is scored.

[Contributing guide](CONTRIBUTING.md) · [Curation](CURATION.md) · [Schema](SCHEMA.md) · [Maintenance](docs/README_PUBLICATION.md)

[Back to top](#top)
