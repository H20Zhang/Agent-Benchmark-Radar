<!-- ONBOARDING:START -->

<a id="top"></a>

<div align="center">

[English](README.md) · **简体中文**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-zh-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-zh-light.svg" />
  <img alt="Agent Benchmark Radar 双语实证评测雷达（153 个基准，发现扫描 2026-11-17）" src="assets/hero-zh-light.svg" width="100%" />
</picture>

[![English](https://img.shields.io/badge/Language-English-0F172A?style=flat-square&labelColor=334155)](README.md)
[![Benchmarks](https://img.shields.io/badge/Benchmarks-153-4F46E5?style=flat-square&labelColor=1E293B)](#all-benchmarks)
[![Discovery Scan](https://img.shields.io/badge/Discovery%20Scan-2026--11--17-0D9488?style=flat-square&labelColor=1E293B)](#release-timeline)
[![Validate](https://github.com/H20Zhang/Agent-Benchmark-Radar/actions/workflows/validate.yml/badge.svg)](https://github.com/H20Zhang/Agent-Benchmark-Radar/actions/workflows/validate.yml)
[![Exports](https://img.shields.io/badge/Exports-BibTeX%20%7C%20CSV%20%7C%20llms.txt-D97706?style=flat-square&labelColor=1E293B)](exports/benchmarks.bib)
[![Contributing](https://img.shields.io/badge/Contributing-PRs%20Welcome-0284C7?style=flat-square&labelColor=1E293B)](CONTRIBUTING.md)

按时间与领域查找 Agent 评测基准，直接进入论文、代码与双语评测解读。

[English](README.md) · **简体中文** · **153 个基准** · 发现扫描 **2026-11-17**

[核心基准总览](#flagship-overview) · [近期时间轴](#release-timeline) · [Agent Memory (57)](#registry-memory) · [RAG / Agentic Retrieval (56)](#registry-rag) · [Data Agents (40)](#registry-data)<br />
[模型 × 基准矩阵](matrix/model-x-benchmark.zh-CN.md) · [论文方法图谱](matrix/method-adoption.zh-CN.md) · [多维标签索引](library/by-facet.md) · [评测组合](library/evaluation-recipes.md) · [研究空缺与谱系](docs/opportunities.md) · [交互式看板](explorer/README.md)

</div>

| 🏆 核心基准与 SOTA | 🧩 模型 × 基准矩阵 | 🔬 论文方法与进展 | 🧭 交互看板与导出 |
|---|---|---|---|
| 直看下方[**24 个旗舰基准总览**](#flagship-overview)与模型热力图，快速把握三领域进度与饱和度 | 查阅[**完整模型 × 基准矩阵**](matrix/model-x-benchmark.zh-CN.md)（80 基准 × 8 模型族 · 102 独立模型） | 浏览[**论文方法采用图谱**](matrix/method-adoption.zh-CN.md)（150 基准 · 1247 条成绩 · 383 种方法） | 启动[**零构建交互式看板**](explorer/README.md)，或一键获取 [**BibTeX**](exports/benchmarks.bib) · [**CSV**](exports/benchmarks.csv) · [**llms.txt**](llms.txt) |

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/overview-zh-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/overview-zh-light.svg" />
  <img alt="Agent Benchmark Radar 领域分布、年度月度发布节奏与证据覆盖概览" src="assets/overview-zh-light.svg" width="100%" />
</picture>

</div>

名称链接到双语解读；论文、代码和数据可直接访问。

<!-- ONBOARDING:END -->

<a id="flagship-overview"></a>
## 核心基准总览与模型 SOTA

精选三领域共 **24 个旗舰基准**（每领域 8 项），呈现主轨道已记录最佳成绩、被测覆盖度与原生指标饱和度（🏛️ 奠基 · ↗ 过渡 · 🔭 前沿）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/model-matrix-zh-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/model-matrix-zh-light.svg" />
  <img alt="Agent Benchmark Radar 模型家族 × 旗舰基准 SOTA 热力矩阵" src="assets/model-matrix-zh-light.svg" width="100%" />
</picture>

[完整模型 × 基准矩阵 →](matrix/model-x-benchmark.zh-CN.md) · [论文方法图谱与图表 →](matrix/method-adoption.zh-CN.md) · [启动交互式看板 →](explorer/README.md)

| 基准 | 阶段与验证 | 资料 | 被测数 | 已记录最佳（模型 / 方法） | 饱和度 |
|---|---|---|---|---|---|
| [**LoCoMo**](benchmarks/locomo.md)<br><sub>🟣 记忆</sub> | 🏛️ 确定性指标 | [📄 论&#8288;文](https://aclanthology.org/2024.acl-long.747/) · [💻 代&#8288;码](https://github.com/snap-research/locomo) | 8 条 / 3 模型 | 41.4% → **90%** ([Backboard](https://github.com/vectorize-io/hindsight-benchmarks/blob/55c51f1d6e2477ee69c0a730a80b96a1596ff475/README.md)) | `▓▓▓▓▓▓▓▓▓░` 90% |
| [**LongMemEval**](benchmarks/longmemeval.md)<br><sub>🟣 记忆</sub> | 🏛️ 确定性指标 | [📄 论&#8288;文](https://arxiv.org/abs/2410.10813) · [💻 代&#8288;码](https://github.com/xiaowu0162/LongMemEval) | 9 条 / 5 模型 | 72% → **91.4%** ([Hindsight · Gemini 3](https://github.com/vectorize-io/hindsight-benchmarks/blob/55c51f1d6e2477ee69c0a730a80b96a1596ff475/README.md)) | `▓▓▓▓▓▓▓▓▓░` 91% |
| [**LongMemEval-V2**](benchmarks/longmemeval-v2.md)<br><sub>🟣 记忆</sub> | 🔭 确定性指标 | [📄 论&#8288;文](https://arxiv.org/abs/2605.12493) · [💻 代&#8288;码](https://github.com/xiaowu0162/LongMemEval-V2) | 24 条 | **74.9%** ([AgentRunbook-C](https://longmemeval.github.io/)) | `▓▓▓▓▓▓▓░░░` 75% |
| [**MemoryAgentBench**](benchmarks/memoryagentbench.md)<br><sub>🟣 记忆</sub> | ↗ 过渡 | [📄 论&#8288;文](https://arxiv.org/abs/2507.05257) · [💻 代&#8288;码](https://github.com/HUST-AI-HYZ/MemoryAgentBench) | 6 条 / 1 模型 | **0.92** ([MindMemOS-MindVan… · GPT-5-mini](https://github.com/mindscale-noah/MindMemOS)) | `▓▓▓▓▓▓▓▓▓░` 92% |
| [**AMA-Bench**](benchmarks/ama-bench.md)<br><sub>🟣 记忆</sub> | 🔭 确定性指标 | [📄 论&#8288;文](https://arxiv.org/abs/2602.22769) | 28 条 / 1 模型 | **57.22%** ([AMA-Agent · Qwen3-32B](https://arxiv.org/abs/2602.22769)) | `▓▓▓▓▓▓░░░░` 57% |
| [**StructMemEval**](benchmarks/structmemeval.md)<br><sub>🟣 记忆</sub> | 🔭 前沿 | [📄 论&#8288;文](https://arxiv.org/abs/2602.11243) | 10 条 / 5 模型 | **66%** ([Mem-agent · Gemini 3.1 Pro](https://arxiv.org/abs/2602.11243v2)) | `▓▓▓▓▓▓▓░░░` 66% |
| [**MemProbe (stability–plasticity)**](benchmarks/memprobe-stability-plasticity.md)<br><sub>🟣 记忆</sub> | 🔭 前沿 | [📄 论&#8288;文](https://arxiv.org/abs/2609.30558v1) · [💻 代&#8288;码](https://github.com/jq-ding/MemProbe) · [📦 数&#8288;据](https://github.com/jq-ding/MemProbe/tree/9068d8d9a2a47268fe6f7601b99a56a283c37be5/data/suite56) | 6 条 / 1 模型 | **88.4%** ([A-MEM · Gemini 3 Flash](https://arxiv.org/html/2609.30558v1)) | `▓▓▓▓▓▓▓▓▓░` 88% |
| [**DolphinBench**](benchmarks/dolphinbench.md)<br><sub>🟣 记忆</sub> | 🔭 前沿 | [📄 论&#8288;文](https://arxiv.org/abs/2609.24971) · [💻 代&#8288;码](https://github.com/mem0ai/dolphinbench) · [🌐 项&#8288;目](https://dolphinbench.ai) | 6 条 | **70.67%** ([Mem0](https://arxiv.org/html/2609.24971v2)) | `▓▓▓▓▓▓▓░░░` 71% |
| [**BEIR**](benchmarks/beir.md)<br><sub>🟢 检索</sub> | 🏛️ 确定性指标 | [📄 论&#8288;文](https://arxiv.org/abs/2104.08663) · [💻 代&#8288;码](https://github.com/beir-cellar/beir) | 4 条 | **0.656** ([BM25](https://arxiv.org/pdf/2104.08663v4)) | `▓▓▓▓▓▓▓░░░` 66% |
| [**KILT**](benchmarks/kilt.md)<br><sub>🟢 检索</sub> | 🏛️ 奠基 | [📄 论&#8288;文](https://arxiv.org/abs/2009.02252) · [💻 代&#8288;码](https://github.com/facebookresearch/KILT) | 25 条 | **40.44%** ([Re3val + context imputation · 5 c…](https://aclanthology.org/2024.findings-eacl.27/)) | `▓▓▓▓░░░░░░` 40% |
| [**HotpotQA**](benchmarks/hotpotqa.md)<br><sub>🟢 检索</sub> | 📜 先驱 | [📄 论&#8288;文](https://aclanthology.org/D18-1259/) | 8 条 | **72%** ([AISO (single model)](https://hotpotqa.github.io/)) | `▓▓▓▓▓▓▓░░░` 72% |
| [**BRIGHT**](benchmarks/bright.md)<br><sub>🟢 检索</sub> | ↗ 过渡 | [📄 论&#8288;文](https://arxiv.org/abs/2407.12883) | 5 条 | **66.9** ([Mira-Reasoning-Retrieval](https://brightbenchmark.github.io/)) | `▓▓▓▓▓▓▓░░░` 67% |
| [**Bright-Pro**](benchmarks/bright-pro.md)<br><sub>🟢 检索</sub> | 🔭 确定性指标 | [📄 论&#8288;文](https://aclanthology.org/2026.acl-long.1705/) · [💻 代&#8288;码](https://github.com/yale-nlp/Bright-Pro) · [📦 数&#8288;据](https://huggingface.co/datasets/yale-nlp/Bright-Pro) | 43 条 / 2 模型 | **68%** ([BGE-Reasoner-8B](https://arxiv.org/abs/2605.04018)) | `▓▓▓▓▓▓▓░░░` 68% |
| [**BrowseComp**](benchmarks/browsecomp.md)<br><sub>🟢 检索</sub> | ↗ 过渡 | [📄 论&#8288;文](https://arxiv.org/abs/2504.12516) · [💻 代&#8288;码](https://github.com/openai/simple-evals) | 5 条 / 3 模型 | **51.5%** ([Deep Research · OpenAI Deep Res…](https://openai.com/index/browsecomp/)) | `▓▓▓▓▓░░░░░` 52% |
| [**BrowseComp-Plus**](benchmarks/browsecomp-plus.md)<br><sub>🟢 检索</sub> | ↗ 确定性指标 | [📄 论&#8288;文](https://arxiv.org/abs/2508.06600) · [💻 代&#8288;码](https://github.com/texttron/BrowseComp-Plus) | 3 条 / 1 模型 | **70.1%** ([Qwen3-Embedding-8… · GPT-5](https://aclanthology.org/2026.acl-long.1023/)) | `▓▓▓▓▓▓▓░░░` 70% |
| [**EvoBrowseComp**](benchmarks/evobrowsecomp.md)<br><sub>🟢 检索</sub> | 🔭 LLM Judge | [📄 论&#8288;文](https://arxiv.org/abs/2606.13120) · [📦 数&#8288;据](https://huggingface.co/datasets/Krystalan/EvoBrowseComp) | 44 条 / 11 模型 | **44.8%** ([Claude Opus 4.6](https://arxiv.org/abs/2606.13120)) | `▓▓▓▓░░░░░░` 45% |
| [**Spider**](benchmarks/spider.md)<br><sub>🟠 数据</sub> | 🏛️ 确定性指标 | [📄 论&#8288;文](https://aclanthology.org/D18-1425/) | 10 条 / 1 模型 | 14.3% → **91.2%** ([MiniSeek](https://yale-lily.github.io/spider)) | `▓▓▓▓▓▓▓▓▓░` 91% |
| [**Spider 2.0**](benchmarks/spider-2.md)<br><sub>🟠 数据</sub> | ↗ 过渡 | [📄 论&#8288;文](https://arxiv.org/abs/2411.07763) | 6 条 / 2 模型 | 17% → **96.7%** ([Genloop's Sentinel Agent v2 Pro](https://spider2-sql.github.io/)) | `▓▓▓▓▓▓▓▓▓▓` 97% |
| [**BIRD**](benchmarks/bird.md)<br><sub>🟠 数据</sub> | ↗ 确定性指标 | [📄 论&#8288;文](https://arxiv.org/abs/2305.03111) | 10 条 / 1 模型 | 40.08% → **81.95%** ([AskData · GPT-4o](https://bird-bench.github.io/)) | `▓▓▓▓▓▓▓▓░░` 82% |
| [**DS-1000**](benchmarks/ds-1000.md)<br><sub>🟠 数据</sub> | 🏛️ 可执行验证 | [📄 论&#8288;文](https://arxiv.org/abs/2211.11501) | 5 条 / 5 模型 | 43.3% → **59.9%** ([GPT-4o](https://ds1000-code-gen.github.io/model_DS1000.html)) | `▓▓▓▓▓▓░░░░` 60% |
| [**MLE-bench**](benchmarks/mle-bench.md)<br><sub>🟠 数据</sub> | 🏛️ 人工评估 | [📄 论&#8288;文](https://arxiv.org/abs/2410.07095) · [💻 代&#8288;码](https://github.com/openai/mle-bench) | 5 条 / 2 模型 | 16.9% → **64.44%** ([Famou-Agent 2.0 · Gemini 3 Pro](https://github.com/openai/mle-bench)) | `▓▓▓▓▓▓░░░░` 64% |
| [**DABstep**](benchmarks/dabstep.md)<br><sub>🟠 数据</sub> | ↗ 可执行验证 | [📄 论&#8288;文](https://arxiv.org/abs/2506.23719) · [📦 数&#8288;据](https://huggingface.co/datasets/adyen/DABstep) · [🏆 榜&#8288;单](https://huggingface.co/spaces/adyen/DABstep) | 6 条 / 3 模型 | **14.55%** ([Reasoning baseline · o4-mini](https://arxiv.org/html/2506.23719v1)) | `▓░░░░░░░░░` 15% |
| [**DA-Code**](benchmarks/da-code.md)<br><sub>🟠 数据</sub> | ↗ 确定性指标 | [📄 论&#8288;文](https://aclanthology.org/2024.emnlp-main.748/) · [💻 代&#8288;码](https://github.com/yiyihum/dabench) | 7 条 / 7 模型 | **30.5 pts** ([DA-Agent · GPT-4](https://arxiv.org/html/2410.07331v1)) | `▓▓▓░░░░░░░` 31% |
| [**DataSciBench**](benchmarks/datascibench.md)<br><sub>🟠 数据</sub> | ↗ 可执行验证 | [📄 论&#8288;文](https://arxiv.org/abs/2502.13897) · [💻 代&#8288;码](https://github.com/THUDM/DataSciBench) | 10 条 / 6 模型 | **19.82%** ([GPT-4o](https://github.com/THUDM/DataSciBench/blob/84ef3d4d94d7362a5149cf14a73dc168fc4f2f33/evaluation_results/final_results.csv)) | `▓▓░░░░░░░░` 20% |

[回到顶部](#top)

<a id="release-timeline"></a>
<a id="timeline"></a><a id="latest"></a><a id="periods"></a>
## 最近六个月

**2026-05-17 — 2026-11-17** · 80 项；月份精度的边界记录按区间重叠纳入。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/latest-radar-zh-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/latest-radar-zh-light.svg" />
  <img alt="最近六个月发布雷达（2026-05-17 — 2026-11-17，共 80 项）" src="assets/latest-radar-zh-light.svg" width="100%" />
</picture>

[2026-11](#month-2026-11) · [2026-10](#month-2026-10) · [2026-09](#month-2026-09) · [2026-08](#month-2026-08) · [2026-07](#month-2026-07) · [2026-06](#month-2026-06) · [2026-05](#month-2026-05)

> [!NOTE]
> 日期链接到来源。**†** 为首发时间待核验的历史记录；仅有月份时不补造日期。

<!-- TABLE-FIRST:RECENT:START -->

<a id="month-2026-11"></a>
### 2026-11 · 1 项

| 时间 | Benchmark | 考察内容 | 资&#8288;料 |
|---|---|---|---|
| [2026-11-10](https://arxiv.org/abs/2611.14765v1) | [SynthCorp](benchmarks/synthcorp.md) <!-- benchmark-id:synthcorp --><br><sub>🟠 数据</sub> | 通过模拟业务事件生成数据库与文档，并借助来源日志核验可执行参考程序，构造可控的数据代理基准。 | [📄 论&#8288;文](https://arxiv.org/abs/2611.14765v1) |

<a id="month-2026-10"></a>
### 2026-10 · 2 项

| 时间 | Benchmark | 考察内容 | 资&#8288;料 |
|---|---|---|---|
| [2026-10-26](https://arxiv.org/abs/2610.34767v1) | [SciValidityBench](benchmarks/scivaliditybench.md) <!-- benchmark-id:scivaliditybench --><br><sub>🟣 记忆</sub> | 将正确记忆是否适合当前科学决策变成可执行测试；编译状态的收益不等于图结构或长程记忆普遍更优。 | [📄 论&#8288;文](https://arxiv.org/abs/2610.34767v1) · [💻 代&#8288;码](https://github.com/SciValidityBench/SciValidityBench) |
| [2026-10-18](https://arxiv.org/abs/2610.25096v1) | [RetailBridge](benchmarks/retailbridge.md) <!-- benchmark-id:retailbridge --><br><sub>🟢 检索</sub> | 测试模拟零售数据库与文本之间的来源路由和证据串联，分开观察推理深度、多源性与证据模态。 | [📄 论&#8288;文](https://arxiv.org/abs/2610.25096v1) · [💻 代&#8288;码](https://github.com/DISL-Lab/RetailBridge) · [📦 数&#8288;据](https://github.com/DISL-Lab/RetailBridge/tree/main/data/benchmark) |

<a id="month-2026-09"></a>
### 2026-09 · 16 项

| 时间 | Benchmark | 考察内容 | 资&#8288;料 |
|---|---|---|---|
| [2026-09-30](https://arxiv.org/abs/2609.39026v1) | [CESS / Evidence-selection audit](benchmarks/cess-evidence-selection.md) <!-- benchmark-id:cess-evidence-selection --><br><sub>🟢 检索</sub> | 审计自适应选择的证据能否代表固定文献池，区分候选池证据方向估计与搜索策略配对干预的效应。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.39026v1) |
| [2026-09-29](https://arxiv.org/abs/2609.38137v1) | [LongHarness Bench](benchmarks/longharness.md) <!-- benchmark-id:longharness --><br><sub>🟢 检索</sub> | 在四类长上下文任务中，检验随证据变化的检索、候选核验和已有计算复用，同时记录精确答案与控制框架资源消耗。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.38137v1) · [💻 代&#8288;码](https://github.com/StringNLPLAB/longharness) · [📦 数&#8288;据](https://huggingface.co/datasets/StringNLP/longharness) |
| [2026-09-26](https://arxiv.org/abs/2609.32574v1) | [CUE-Mem](benchmarks/cue-mem.md) <!-- benchmark-id:cue-mem --><br><sub>🟣 记忆</sub> | 在合成多会话历史中，根据反复出现的背景图像与环境声音线索回忆、归纳、个性化推荐，并在证据不足时拒答。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.32574v1) · [💻 代&#8288;码](https://github.com/yulinlp/CUE-MEM) · [📦 数&#8288;据](https://huggingface.co/datasets/Kkryptonite/CUE-Mem) |
| [2026-09-24](https://arxiv.org/abs/2609.30558v1) | [MemProbe (stability–plasticity)](benchmarks/memprobe-stability-plasticity.md) <!-- benchmark-id:memprobe-stability-plasticity --><br><sub>🟣 记忆</sub> | 诊断记忆能否接受有效更新、抵抗不可靠证据的覆盖，并分别保留历史、来源与时间信息。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.30558v1) · [💻 代&#8288;码](https://github.com/jq-ding/MemProbe) · [📦 数&#8288;据](https://github.com/jq-ding/MemProbe/tree/9068d8d9a2a47268fe6f7601b99a56a283c37be5/data/suite56) |
| [2026-09-21](https://arxiv.org/abs/2609.24971) | [DolphinBench](benchmarks/dolphinbench.md) <!-- benchmark-id:dolphinbench --><br><sub>🟣 记忆</sub> | 在模拟工作应用中，以冻结记忆、历史依赖对照和逐题状态重置，测任务行动、总成本与延迟。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.24971) · [💻 代&#8288;码](https://github.com/mem0ai/dolphinbench) · [🌐 项&#8288;目](https://dolphinbench.ai) |
| [2026-09-21](https://arxiv.org/abs/2609.24259) | [MemCalib](benchmarks/memcalib.md) <!-- benchmark-id:memcalib --><br><sub>🟣 记忆</sub> | 对上下文中每条记忆命题，测它是否按当前问题所需被忽略、局部使用或作为决定性约束。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.24259) · [📦 数&#8288;据](https://huggingface.co/datasets/ZiLaotou/MemCalib) · [🌐 项&#8288;目](https://quark-medical.github.io/MemCalib-Project/) |
| [2026-09-19](https://arxiv.org/abs/2609.23231) | [ChemCLIR-Bench](benchmarks/chemclir-bench.md) <!-- benchmark-id:chemclir-bench --><br><sub>🟢 检索</sub> | 在化学专利中，按查询与目标语言、原生或翻译查询及排名深度，诊断跨语言检索。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.23231) · [💻 代&#8288;码](https://github.com/MohammadKhodadad/Multi-Lingual-QAC) · [📦 数&#8288;据](https://huggingface.co/datasets/MehdiAstaraki/multilingual_GP) |
| [2026-09-10](https://arxiv.org/abs/2609.11318v1) | [Mr.LHDR](benchmarks/mr-lhdr.md) <!-- benchmark-id:mr-lhdr --><br><sub>🟢 检索</sub> | 测长程多模态研究的最终答案，以及受前置依赖约束的中间结论覆盖。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.11318) · [💻 代&#8288;码](https://github.com/minghaoguo20/Mr-LHDR) · [📦 数&#8288;据](https://huggingface.co/datasets/Henryeahhh/Mr-LHDR) |
| [2026-09-08](https://arxiv.org/abs/2609.08174v1) | [OntologyBench](benchmarks/ontologybench.md) <!-- benchmark-id:ontologybench --><br><sub>🟢 检索</sub> | 测稠密检索能否满足本体定义的概念、关系及表型合取约束，而不只是找到语义相似文本。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.08174) · [💻 代&#8288;码](https://github.com/cindyzhangxy/OntologyBench) · [📦 数&#8288;据](https://huggingface.co/datasets/cxyzhang/OntologyBench) |
| [2026-09-08](https://arxiv.org/abs/2609.08887v1) | [Q2D-Web](benchmarks/q2d-web.md) <!-- benchmark-id:q2d-web --><br><sub>🟢 检索</sub> | 在生产来源的大规模语料上，测智能体改写查询的文档检索，并区分引用、生产排序与联合标注。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.08887) · [🏆 榜&#8288;单](https://huggingface.co/spaces/perplexity-ai/q2d-web-leaderboard) |
| [2026-09-04](https://arxiv.org/abs/2609.05776v1) | [DI-Bench (Data Intelligence)](benchmarks/di-bench-data-intelligence.md) <!-- benchmark-id:di-bench-data-intelligence --><br><sub>🟠 数据</sub> | 以可执行标准答案和关联图生成协议，测数据智能体能否把检索到的业务规则正确用于分析计算。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.05776) |
| [2026-09-03](https://arxiv.org/abs/2609.04438v1) | [ICM-Bench](benchmarks/icm-bench.md) <!-- benchmark-id:icm-bench --><br><sub>🟣 记忆</sub> | 在合成多模态生活相册中，测围绕同一人物的记忆召回、跨片段身份关联与长期画像推断。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.04438) · [💻 代&#8288;码](https://github.com/Shidu-Ren/ICM-Bench) · [📦 数&#8288;据](https://huggingface.co/datasets/ryanren0330/ICM-Bench) |
| [2026-09-03](https://arxiv.org/abs/2609.03467) | [LoCoMo-Conv](benchmarks/locomo-conv.md) <!-- benchmark-id:locomo-conv --><br><sub>🟣 记忆</sub> | 保留 LoCoMo 的历史和证据，将问题改为对话、隐式、反事实及组合查询，分别测检索与回答。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.03467) · [💻 代&#8288;码](https://github.com/MiuLab/LoCoMo-Conv) · [📦 数&#8288;据](https://github.com/MiuLab/LoCoMo-Conv/tree/main/data) |
| [2026-09-02](https://arxiv.org/abs/2609.01982) | [StatFormBench](benchmarks/statformbench.md) <!-- benchmark-id:statformbench --><br><sub>🟠 数据</sub> | 在执行分析之前，测统计问题的粗细类别选择、相关变量识别及变量角色分配。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.01982) · [💻 代&#8288;码](https://github.com/THU-CongLab/StatFormBench) · [📦 数&#8288;据](https://huggingface.co/datasets/THU-CongLab/StatFormBench) |
| [2026-09-01†](https://arxiv.org/abs/2609.01836) | [EAL-Bench](benchmarks/eal-bench.md) <!-- benchmark-id:eal-bench --><br><sub>🟣 记忆</sub> | 测持久记忆中的虚假权限形成，以及错误授权向下游越权行动的传播。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.01836) |
| [2026-09-01†](https://arxiv.org/abs/2609.01852) | [The Memory Trust Gap](benchmarks/memory-trust-gap.md) <!-- benchmark-id:memory-trust-gap --><br><sub>🟣 记忆</sub> | 测过期记忆与当前权威工具证据冲突时的过度信任，以及模型规模对该失败的影响。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.01852) |

<a id="month-2026-08"></a>
### 2026-08 · 33 项

| 时间 | Benchmark | 考察内容 | 资&#8288;料 |
|---|---|---|---|
| [2026-08-31](https://arxiv.org/abs/2609.05518v1) | [CrossModalQA](benchmarks/crossmodalqa.md) <!-- benchmark-id:crossmodalqa --><br><sub>🟢 检索</sub> | 测文本问题能否通过文字与图像证据间的多跳衔接作答，同时区分检索与答案指标。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.05518) |
| [2026-08-31](https://arxiv.org/abs/2609.00313v1) | [MUSES / CiteRoots](benchmarks/muses-citeroots.md) <!-- benchmark-id:muses-citeroots --><br><sub>🟢 检索</sub> | 从作者已有工作出发检索未来可能引用或受启发的文献，并区分引用、陌生来源、修辞性根源与作者认可的启发。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.00313) |
| [2026-08-26](https://arxiv.org/abs/2608.25655) | [SCALE-QA](benchmarks/scale-qa.md) <!-- benchmark-id:scale-qa --><br><sub>🟣 记忆</sub> | 在无显式边界的交错长对话中，能否正确重建对当前任务有效的情节、状态覆盖、跨段联系和局部约束。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.25655) · [💻 代&#8288;码](https://github.com/LordTARN1SHED/SCALE-QA) |
| [2026-08-24](https://arxiv.org/abs/2608.23471) | [InjecMEM](benchmarks/injecmem.md) <!-- benchmark-id:injecmem --><br><sub>🟣 记忆</sub> | 单次无特权交互写入后，恶意记忆的检索成功、条件生成与端到端攻击成功。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.23471) · [💻 代&#8288;码](https://github.com/BlueBlood6/InjecMEM) |
| [2026-08-24](https://arxiv.org/abs/2608.22856) | [Snapshot Compatibility Audit](benchmarks/snapshot-compatibility-audit.md) <!-- benchmark-id:snapshot-compatibility-audit --><br><sub>🟢 检索</sub> | 语料快照增长时，在扣除同一快照内的随机分歧后，已有答案会发生多少额外翻转。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.22856) |
| [2026-08-24](https://arxiv.org/abs/2608.22752) | [The Compaction Cliff](benchmarks/compaction-cliff.md) <!-- benchmark-id:compaction-cliff --><br><sub>🟣 记忆</sub> | 反复压缩、分解与检索中的安全约束精确保留及下游行动遵从。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.22752) · [💻 代&#8288;码](https://github.com/searchsim-org/cikm26-knowledge-triage) · [📦 数&#8288;据](https://huggingface.co/datasets/searchsim/AgentArtifactCorpus) |
| [2026-08-22](https://github.com/GiulioDER/agent-memory-bench) | [Agent Memory Bench (coding agents)](benchmarks/agent-memory-bench-coding.md) <!-- benchmark-id:agent-memory-bench-coding --><br><sub>🟣 记忆</sub> | 在真实仓库任务中，通过中立信息输入、干预生效检查和隐藏的可执行判定规则，检验跨任务记忆是否改善编码行动。 | [📦 仓&#8288;库](https://github.com/GiulioDER/agent-memory-bench) |
| [2026-08-22](https://arxiv.org/abs/2608.21829) | [KBGym / Training a Knowledge Base](benchmarks/kbgym.md) <!-- benchmark-id:kbgym --><br><sub>🟢 检索</sub> | 监督式知识库编辑在冻结后对覆盖分层问题的准确率与行动成本。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.21829) |
| [2026-08-22](https://github.com/Ps23102004/membench) | [membench (staleness)](benchmarks/membench-staleness.md) <!-- benchmark-id:membench-staleness --><br><sub>🟣 记忆</sub> | 通过当前与过期信息的排序、弃答和泄露防护，诊断记忆存储的更新与冲突处理。 | [📦 仓&#8288;库](https://github.com/Ps23102004/membench) |
| [2026-08-22](https://arxiv.org/abs/2608.22118) | [RAG Collapse](benchmarks/rag-collapse.md) <!-- benchmark-id:rag-collapse --><br><sub>🟢 检索</sub> | 在递归检索中，系统自产来源是否挤出独立证据，并形成自我强化的反馈。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.22118) |
| [2026-08-21](https://github.com/JaysonRawlins/agent-memory-bakeoff) | [Agent Memory Bakeoff](benchmarks/agent-memory-bakeoff.md) <!-- benchmark-id:agent-memory-bakeoff --><br><sub>🟣 记忆</sub> | 交叉比较检索策略与写入时的信息增强，评测合成组织记忆中的跨词汇检索。 | [📦 仓&#8288;库](https://github.com/JaysonRawlins/agent-memory-bakeoff) |
| [2026-08-21](https://arxiv.org/abs/2608.20664) | [DreamBench-SWE](benchmarks/dreambench-swe.md) <!-- benchmark-id:dreambench-swe --><br><sub>🟣 记忆</sub> | 通过隐藏的可执行判定规则，测多会话软件智能体的记忆保持、状态覆盖、作用域、权威冲突、组合、权威来源识别、错误经验拒绝与弃答。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.20664) · [💻 代&#8288;码](https://github.com/iroiro147/dreambench-swe) · [📦 数&#8288;据](https://github.com/iroiro147/dreambench-swe/releases/tag/v2.1.0) |
| [2026-08-21](https://arxiv.org/abs/2608.21230) | [Utility Under Attack](benchmarks/utility-under-attack.md) <!-- benchmark-id:utility-under-attack --><br><sub>🟣 记忆</sub> | 遭受虚假记忆投毒后，正常任务效用保留了多少，以及记忆筛查和来源排序防御付出什么代价。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.21230) · [💻 代&#8288;码](https://github.com/quantifylabs/aegis-memory/tree/6d2863083361f7a5c8e12b4512346c94cb453c2c) |
| [2026-08-20](https://arxiv.org/abs/2608.20318) | [AI4AI-Bench](benchmarks/ai4ai-bench.md) <!-- benchmark-id:ai4ai-bench --><br><sub>🟠 数据</sub> | 在冻结的训练仓库中诊断并修改学习算法，通过代理探索、源码交付与从干净状态启动的正式运行隔离成绩。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.20318) · [💻 代&#8288;码](https://github.com/Einsia/AI4AI-Bench) · [📦 数&#8288;据](https://lab.einsia.ai/ai4ai/trajectories/) |
| [2026-08-20](https://arxiv.org/abs/2608.19653) | [DeltaML-Bench](benchmarks/deltaml-bench.md) <!-- benchmark-id:deltaml-bench --><br><sub>🟠 数据</sub> | 在真实研究仓库中修复训练管线、迭代机器学习实验、提高论文基线，并检查是否利用评测规则漏洞取巧。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.19653) · [💻 代&#8288;码](https://github.com/AlgorithmicResearchGroup/deltaml-bench-vivaria) |
| [2026-08-20](https://arxiv.org/abs/2608.20202) | [MemTrapBench](benchmarks/memtrapbench.md) <!-- benchmark-id:memtrapbench --><br><sub>🟣 记忆</sub> | 对同一问题比较有记忆与无记忆设置，检验相关历史是否导致推理固着或信念扭曲。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.20202) |
| [2026-08-20](https://arxiv.org/abs/2608.19652) | [StateMemBench](benchmarks/statemembench.md) <!-- benchmark-id:statemembench --><br><sub>🟣 记忆</sub> | 多会话状态修订中，能否区分当前与已被取代的状态、更新依赖，并避免沿用过期信息。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.19652) |
| [2026-08-18](https://arxiv.org/abs/2608.20317) | [BrowseComp-Plus_CM](benchmarks/browsecomp-plus-cm.md) <!-- benchmark-id:browsecomp-plus-cm --><br><sub>🟢 检索</sub> | 在独立构建的 5.53 亿文档 ClimbMix 语料中，测多跳证据发现、答案正确率、证据召回与工具调用。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.20317) · [💻 代&#8288;码](https://github.com/castorini/cmass) · [📦 数&#8288;据](https://huggingface.co/datasets/castorini/cmass) |
| [2026-08-18](https://arxiv.org/abs/2608.17889) | [VisDocAgentBench](benchmarks/visdocagentbench.md) <!-- benchmark-id:visdocagentbench --><br><sub>🟢 检索</sub> | 在统一页面排序协议下，比较静态排序模型与迭代视觉／OCR 智能体的视觉文档检索。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.17889) · [💻 代&#8288;码](https://github.com/hulx2002/VisDocAgentBench) · [📦 数&#8288;据](https://huggingface.co/datasets/hulx2002/VisDocAgentBench) |
| [2026-08-17†](https://arxiv.org/abs/2608.16045) | [Data Exploration Benchmark](benchmarks/data-exploration-benchmark.md) <!-- benchmark-id:data-exploration-benchmark --><br><sub>🟠 数据</sub> | 在下游分析前，构建包含逻辑表、列语义、键关系和质量信号的结构化数据理解产物。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.16045) · [💻 代&#8288;码](https://github.com/coconut0621/walk-before-you-run) |
| [2026-08-17](https://arxiv.org/abs/2608.16551) | [SP-Mem Privacy-Aware Memory Benchmark](benchmarks/sp-mem.md) <!-- benchmark-id:sp-mem --><br><sub>🟣 记忆</sub> | 联合测量回答质量、个性化、同意处理、精确值暴露与成本的隐私感知记忆基准。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.16551) · [💻 代&#8288;码](https://github.com/Jensassss/SP-Mem) |
| [2026-08-17](https://arxiv.org/abs/2608.16096) | [The Commercial Tax](benchmarks/commercial-tax.md) <!-- benchmark-id:commercial-tax --><br><sub>🟢 检索</sub> | 将嵌入模型分数与许可、查询格式、索引构造和部署成本绑定，审计检索结果的可复现性。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.16096) · [💻 代&#8288;码](https://github.com/Toryx-AI/commercial-tax-multihop-retrieval) · [📦 数&#8288;据](https://doi.org/10.5281/zenodo.21972866) |
| [2026-08-12](https://arxiv.org/abs/2608.28643) | [ClaimProbe](benchmarks/claimprobe.md) <!-- benchmark-id:claimprobe --><br><sub>🟢 检索</sub> | 固定检索证据，逐项核对论断与来源，审计无依据论断、引用错配、漏引支持和必要事实覆盖。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.28643) · [💻 代&#8288;码](https://github.com/SalesforceAIResearch/claimwriter-deep-research) |
| [2026-08-10](https://arxiv.org/abs/2608.14838) | [The Recall Trap](benchmarks/recall-trap.md) <!-- benchmark-id:recall-trap --><br><sub>🟢 检索</sub> | 在固定检索槽位的代码检索协议下，审计更高文件召回率是否反而降低下游修复成功率。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.14838) · [📦 数&#8288;据](https://doi.org/10.5281/zenodo.21879550) |
| [2026-08-10†](https://arxiv.org/abs/2608.09254) | [WarehouseReliabilityBench](benchmarks/warehouse-reliability-bench.md) <!-- benchmark-id:warehouse-reliability-bench --><br><sub>🟠 数据</sub> | 面对语义歧义、不可回答、模式漂移和对抗输入时，返回业务真值或正确地澄清、弃答、拒答。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.09254) · [💻 代&#8288;码](https://github.com/k-w-lee/query_proof) |
| [2026-08-07](https://arxiv.org/abs/2608.18034) | [DAS-Bench / DAS-Eval](benchmarks/das-bench.md) <!-- benchmark-id:das-bench --><br><sub>🟢 检索</sub> | 评估学术综述的文献覆盖、分类体系、论断、引用、论述组织和最终呈现质量。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.18034) · [💻 代&#8288;码](https://github.com/ZhikaiXu24/DAS) · [📦 数&#8288;据](https://huggingface.co/datasets/ZhikaiXu24/DAS-Bench) |
| [2026-08-05†](https://arxiv.org/abs/2608.05212) | [SearchAuditBench](benchmarks/searchauditbench.md) <!-- benchmark-id:searchauditbench --><br><sub>🟢 检索</sub> | 考察审计模型能否在超长失败搜索轨迹中定位错误、归因根因，并提出通过专家准则判分的修复建议；不等同于重跑搜索成功。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.05212) · [💻 代&#8288;码](https://github.com/lzzzx666/SearchAuditor) |
| [2026-08-04](https://arxiv.org/abs/2608.15624) | [MAPLE](benchmarks/maple.md) <!-- benchmark-id:maple --><br><sub>🟢 检索</sub> | 针对同一篇论文，按动机、方法、结果等不同研究视角发起查询，评测能否持续将它检索出来。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.15624) · [💻 代&#8288;码](https://github.com/Ggballs/MAPLE) · [📦 数&#8288;据](https://huggingface.co/datasets/kai-02/MAPLE) |
| [2026-08-04](https://arxiv.org/abs/2608.04003) | [PAST-Bench](benchmarks/past-bench.md) <!-- benchmark-id:past-bench --><br><sub>🟣 记忆</sub> | 通过配对的持久状态控制，检验跨任务经验是否因果改善后续可执行工作。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.04003) · [💻 代&#8288;码](https://github.com/Gen-Verse/PAST-Bench) |
| [2026-08-03†](https://arxiv.org/abs/2608.01679) | [AuthMem-Bench](benchmarks/authmem-bench.md) <!-- benchmark-id:authmem-bench --><br><sub>🟣 记忆</sub> | 固定记忆内容、只改变来源权威，测持久记忆整合是否把低权限内容变成可复用的用户事实或指令。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.01679) |
| [2026-08†](https://arxiv.org/abs/2608.03451) | [DataSpace](benchmarks/dataspace.md) <!-- benchmark-id:dataspace --><br><sub>🟠 数据</sub> | 在混合数据库、文件、文档和多媒体的工作区中完成可验证分析。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.03451) |
| [2026-08†](https://arxiv.org/abs/2608.10366) | [DSAgentBench](benchmarks/dsagentbench.md) <!-- benchmark-id:dsagentbench --><br><sub>🟠 数据</sub> | 使用笔记本、IDE、终端、浏览器和数据库完成完整数据科学工作流。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.10366) · [💻 代&#8288;码](https://github.com/vis-nlp/DSAgentBench) |
| [2026-08†](https://arxiv.org/abs/2608.12282) | [VAKRA](benchmarks/vakra.md) <!-- benchmark-id:vakra --><br><sub>🟢 检索</sub> | 组合调用 API、检索文档、完成多跳推理，并遵守工具策略。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.12282) · [💻 代&#8288;码](https://github.com/IBM/VAKRA) · [📦 数&#8288;据](https://huggingface.co/datasets/ibm-research/VAKRA) |

<a id="month-2026-07"></a>
### 2026-07 · 12 项

| 时间 | Benchmark | 考察内容 | 资&#8288;料 |
|---|---|---|---|
| [2026-07-29](https://github.com/Snowflake-Labs/data-eng-bench) | [data-eng-bench](benchmarks/data-eng-bench.md) <!-- benchmark-id:data-eng-bench --><br><sub>🟠 数据</sub> | 面向仓库规模 dbt 转换的可执行数据工程基准，在 DuckDB 与 Snowflake 上做隐藏行级核验。 | [📦 仓&#8288;库](https://github.com/Snowflake-Labs/data-eng-bench) |
| [2026-07-29](https://arxiv.org/abs/2607.27080v1) | [MemSecBench](benchmarks/memsecbench.md) <!-- benchmark-id:memsecbench --><br><sub>🟣 记忆</sub> | 沿正常任务写入、持久化、外部后果及选择性修复，测恶意记忆传播，并同时检查正常记忆是否保留。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.27080) |
| [2026-07-27†](https://arxiv.org/abs/2607.24882) | [Agent Retrieval Bench](benchmarks/agent-retrieval-bench.md) <!-- benchmark-id:agent-retrieval-bench --><br><sub>🟢 检索</sub> | 在固定版本的真实代码仓库上，测编码智能体能否找到下一步真正需要的文件，或在缺少本地证据时正确弃答。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.24882) · [💻 代&#8288;码](https://github.com/eyuansu62/agent-retrieval-bench) |
| [2026-07-27†](https://arxiv.org/abs/2607.24368) | [InMind](benchmarks/inmind.md) <!-- benchmark-id:inmind --><br><sub>🟣 记忆</sub> | 旧事实与新问题词义相远、只有借助常识才能建立联系时，记忆能否被正确调出并应用。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.24368) · [💻 代&#8288;码](https://github.com/imlrz/InMind) |
| [2026-07-21](https://arxiv.org/abs/2608.18704) | [MemFuseBench](benchmarks/memfusebench.md) <!-- benchmark-id:memfusebench --><br><sub>🟣 记忆</sub> | 跨异构事件流的来源连接、因果融合、冲突裁决与溯源记忆基准。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.18704) · [📦 数&#8288;据](https://github.com/Darwin-Agent/Mi-Memory/tree/master/MemFuse/MemFuseBench) |
| [2026-07-14†](https://arxiv.org/abs/2607.12385) | [PM-Bench](benchmarks/pm-bench.md) <!-- benchmark-id:pm-bench --><br><sub>🟣 记忆</sub> | 在持续进行其他活动时，智能体能否保留延迟意图，并在正确线索或状态出现时执行。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.12385) |
| [2026-07-14](https://arxiv.org/abs/2608.14747) | [WANDR](benchmarks/wandr.md) <!-- benchmark-id:wandr --><br><sub>🟢 检索</sub> | 在实时网页上兼顾广度与深度地搜集记录，使用分层任务和无需穷举标准答案的逐条核验。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.14747) · [💻 代&#8288;码](https://github.com/perplexityai/wandr) |
| [2026-07-09†](https://arxiv.org/abs/2607.08093) | [CausalDS](benchmarks/causalds.md) <!-- benchmark-id:causalds --><br><sub>🟠 数据</sub> | 在可执行数据科学环境中覆盖因果预测、识别、效应估计、反事实、不确定性与弃答。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.08093) · [💻 代&#8288;码](https://github.com/andleb/causalds) |
| [2026-07-01](https://arxiv.org/abs/2608.21374) | [LitReview Arena / LitReviewBench / LitJudge](benchmarks/litreview-arena.md) <!-- benchmark-id:litreview-arena --><br><sub>🟢 检索</sub> | 由领域专家成对比较文献综述的覆盖、依据、结构、研究建议与总体效用。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.21374) · [💻 代&#8288;码](https://github.com/VanellopeAsher/LitReview-Arena) |
| [2026-07†](https://arxiv.org/abs/2607.01647) | [AgenticDataBench](benchmarks/agenticdatabench.md) <!-- benchmark-id:agenticdatabench --><br><sub>🟠 数据</sub> | 用细粒度技能分类检查真实数据科学工作流的覆盖情况。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.01647) |
| [2026-07†](https://arxiv.org/abs/2601.19935) | [Mem2ActBench](benchmarks/mem2actbench.md) <!-- benchmark-id:mem2actbench --><br><sub>🟣 记忆</sub> | 长期记忆是否会影响工具选择和参数填写。 | [📄 论&#8288;文](https://aclanthology.org/2026.acl-long.370/) · [💻 代&#8288;码](https://github.com/Cantaloupe-M/Mem2ActBench) |
| [2026-07†](https://aclanthology.org/2026.findings-acl.320/) | [PerMemSafe](benchmarks/permemsafe.md) <!-- benchmark-id:permemsafe --><br><sub>🟣 记忆</sub> | 能否从长期历史中识别隐含的个体风险，并在风险缓解后及时更新判断。 | [📄 论&#8288;文](https://aclanthology.org/2026.findings-acl.320/) · [💻 代&#8288;码](https://github.com/Greysahy/permemsafe) |

<a id="month-2026-06"></a>
### 2026-06 · 10 项

| 时间 | Benchmark | 考察内容 | 资&#8288;料 |
|---|---|---|---|
| [2026-06-23†](https://arxiv.org/abs/2606.24595) | [MEMPROBE](benchmarks/memprobe.md) <!-- benchmark-id:memprobe --><br><sub>🟣 记忆</sub> | 普通协助结束后，能否从智能体留下的记忆产物中恢复隐藏的用户状态。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.24595) · [💻 代&#8288;码](https://github.com/sora1998/MemProbe) |
| [2026-06-22†](https://arxiv.org/abs/2606.22877) | [DynamicMem](benchmarks/dynamicmem.md) <!-- benchmark-id:dynamicmem --><br><sub>🟣 记忆</sub> | 从十五个月、多个应用的零散行为中推断并更新用户属性、习惯和偏好。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.22877) · [💻 代&#8288;码](https://github.com/wenyaxie023/DynamicMem) · [📦 数&#8288;据](https://huggingface.co/datasets/xiewenya/dynamicmem) |
| [2026-06-22†](https://arxiv.org/abs/2606.22977) | [StatABench](benchmarks/statabench.md) <!-- benchmark-id:statabench --><br><sub>🟠 数据</sub> | 同时评估统计知识、工具选择与参数设置，以及开放式建模和报告。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.22977) · [💻 代&#8288;码](https://github.com/youxin01/StatABench) |
| [2026-06-17†](https://arxiv.org/abs/2606.18829) | [GateMem](benchmarks/gatemem.md) <!-- benchmark-id:gatemem --><br><sub>🟣 记忆</sub> | 多人共享记忆能否同时保持可用、阻止越权泄露并执行删除请求。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.18829) · [💻 代&#8288;码](https://github.com/rzhub/GateMem) · [📦 数&#8288;据](https://huggingface.co/datasets/Ray368/GateMem) |
| [2026-06-13†](https://arxiv.org/abs/2606.15107) | [IRTS-ToolBench](benchmarks/irts-toolbench.md) <!-- benchmark-id:irts-toolbench --><br><sub>🟠 数据</sub> | 在异步、缺失且采样频率不一的非规则时间序列上选择工具并完成可核验问答。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.15107) · [💻 代&#8288;码](https://github.com/SanhornC/IRTS-ToolBench) |
| [2026-06-11†](https://arxiv.org/abs/2606.13120) | [EvoBrowseComp](benchmarks/evobrowsecomp.md) <!-- benchmark-id:evobrowsecomp --><br><sub>🟢 检索</sub> | 考察英语和中文智能体对持续变化网络知识的广度搜索与多步推理。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.13120) · [📦 数&#8288;据](https://huggingface.co/datasets/Krystalan/EvoBrowseComp) |
| [2026-06-11†](https://arxiv.org/abs/2606.12837) | [LoHoSearch](benchmarks/lohosearch.md) <!-- benchmark-id:lohosearch --><br><sub>🟢 检索</sub> | 考察超大候选空间、复杂约束结构、长程搜索和上下文管理。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.12837) · [📦 数&#8288;据](https://huggingface.co/datasets/meituan-longcat/LoHoSearch) |
| [2026-06-03](https://arxiv.org/abs/2606.04329) | [MPBench](benchmarks/mpbench.md) <!-- benchmark-id:mpbench --><br><sub>🟣 记忆</sub> | 跨会话持久记忆投毒的写入成功率、条件检索成功率，以及防御强度与可用性的取舍。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.04329) |
| [2026-06](https://www.snowflake.com/en/blog/engineering/hybrid-deep-research-benchmark/) | [HybridDeepResearch](benchmarks/hybrid-deep-research.md) <!-- benchmark-id:hybrid-deep-research --><br><sub>🟠 数据</sub> | 测智能体在 SQL 与网页证据之间传递实体、筛选条件和候选集合时，能否保持约束并完成端到端回答。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.09410) · [💻 代&#8288;码](https://github.com/Snowflake-AI-Research/HybridDeepResearch) · [📦 数&#8288;据](https://huggingface.co/datasets/Snowflake/HybridDeepResearch) |
| [2026-06†](https://arxiv.org/abs/2606.04660) | [LifeSide](benchmarks/lifeside.md) <!-- benchmark-id:lifeside --><br><sub>🟣 记忆</sub> | 跨会话记忆、用户理解、隐私控制，以及情绪与环境的互动。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.04660) |

<a id="month-2026-05"></a>
### 2026-05 · 6 项

| 时间 | Benchmark | 考察内容 | 资&#8288;料 |
|---|---|---|---|
| [2026-05-28†](https://arxiv.org/abs/2605.29341) | [WorldMemArena](benchmarks/worldmemarena.md) <!-- benchmark-id:worldmemarena --><br><sub>🟣 记忆</sub> | 从多模态观察、行动和反馈中写入、维护、检索并使用不断变化的世界状态。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.29341) · [💻 代&#8288;码](https://github.com/UCSB-AI/WorldMemArena) · [📦 数&#8288;据](https://huggingface.co/datasets/LCZZZZ/WorldMemArena) |
| [2026-05-27†](https://arxiv.org/abs/2605.28721) | [LiveBrowseComp](benchmarks/livebrowsecomp.md) <!-- benchmark-id:livebrowsecomp --><br><sub>🟢 检索</sub> | 考察智能体能否检索近期、低显著性的网络事实，而非只验证模型已有知识。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.28721) · [📦 数&#8288;据](https://huggingface.co/datasets/Forival/LiveBrowseComp) |
| [2026-05-19†](https://arxiv.org/abs/2606.20235) | [ScholarQuest](benchmarks/scholarquest.md) <!-- benchmark-id:scholarquest --><br><sub>🟢 检索</sub> | 考察智能体按研究意图迭代检索论文、扩展引文和控制结果范围。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.20235) · [💻 代&#8288;码](https://github.com/pty12345/ScholarQuest) |
| [2026-05-18†](https://arxiv.org/abs/2605.18421) | [EvoMemBench](benchmarks/evomembench.md) <!-- benchmark-id:evomembench --><br><sub>🟣 记忆</sub> | 在回合内与跨回合、知识型与执行型两条轴上统一比较记忆系统。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.18421) · [💻 代&#8288;码](https://github.com/DSAIL-Memory/EvoMemBench) |
| [2026-05†](https://arxiv.org/abs/2605.12493) | [LongMemEval-V2](benchmarks/longmemeval-v2.md) <!-- benchmark-id:longmemeval-v2 --><br><sub>🟣 记忆</sub> | 大量网页智能体轨迹中的环境状态、操作流程和易错点。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.12493) · [💻 代&#8288;码](https://github.com/xiaowu0162/LongMemEval-V2) |
| [2026-05†](https://arxiv.org/abs/2605.22219) | [SGR-Bench](benchmarks/sgr-bench.md) <!-- benchmark-id:sgr-bench --><br><sub>🟢 检索</sub> | 在证据受站点筛选、层级、范围或视图状态控制时完成搜索。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.22219) · [📦 数&#8288;据](https://huggingface.co/datasets/PKUAIWeb/SGR-BENCH) |

<!-- TABLE-FIRST:RECENT:END -->

[回到顶部](#top)

<a id="field-map"></a><a id="all-benchmarks"></a>
## 按领域浏览全部基准

全部 153 个基准均在本页，按日期倒序；旧基准不会因时间较早而被移除。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/landscape-zh-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/landscape-zh-light.svg" />
  <img alt="Agent Benchmark Radar 三领域演进全景（153 个基准，覆盖奠基、过渡与前沿阶段）" src="assets/landscape-zh-light.svg" width="100%" />
</picture>

<!-- CITATION-META:START -->

> [!NOTE]
> 引用数来自 OpenAlex / Semantic Scholar，已匹配记录的核验日期为 **2026-12-03**。`—` 是未知，`0` 是已核验零引用；引用数仅供背景参考。

<!-- CITATION-META:END -->

<a id="benchmark-memory"></a><a id="registry-memory"></a>
### 🟣 Agent Memory · 57

<!-- TABLE-FIRST:AREA:agent-memory:START -->

| 时间 | Benchmark | 考察内容 | 资&#8288;料 | 引用数 |
|---|---|---|---|---:|
| [2026-10-26](https://arxiv.org/abs/2610.34767v1) | [SciValidityBench](benchmarks/scivaliditybench.md) <!-- benchmark-id:scivaliditybench --> | 将正确记忆是否适合当前科学决策变成可执行测试；编译状态的收益不等于图结构或长程记忆普遍更优。 | [📄 论&#8288;文](https://arxiv.org/abs/2610.34767v1) · [💻 代&#8288;码](https://github.com/SciValidityBench/SciValidityBench) | [0](https://www.semanticscholar.org/paper/7db4eaf212a55a51ddfe7ed2d4bdfa56e00ec4f8) |
| [2026-09-26](https://arxiv.org/abs/2609.32574v1) | [CUE-Mem](benchmarks/cue-mem.md) <!-- benchmark-id:cue-mem --> | 在合成多会话历史中，根据反复出现的背景图像与环境声音线索回忆、归纳、个性化推荐，并在证据不足时拒答。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.32574v1) · [💻 代&#8288;码](https://github.com/yulinlp/CUE-MEM) · [📦 数&#8288;据](https://huggingface.co/datasets/Kkryptonite/CUE-Mem) | [0](https://www.semanticscholar.org/paper/a1d45498e894675aa8665b80ceb3145c88a89e36) |
| [2026-09-24](https://arxiv.org/abs/2609.30558v1) | [MemProbe (stability–plasticity)](benchmarks/memprobe-stability-plasticity.md) <!-- benchmark-id:memprobe-stability-plasticity --> | 诊断记忆能否接受有效更新、抵抗不可靠证据的覆盖，并分别保留历史、来源与时间信息。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.30558v1) · [💻 代&#8288;码](https://github.com/jq-ding/MemProbe) · [📦 数&#8288;据](https://github.com/jq-ding/MemProbe/tree/9068d8d9a2a47268fe6f7601b99a56a283c37be5/data/suite56) | [1](https://www.semanticscholar.org/paper/7cb608c57fcf2c907e94cb2730f8a69b407f3a8a) |
| [2026-09-21](https://arxiv.org/abs/2609.24971) | [DolphinBench](benchmarks/dolphinbench.md) <!-- benchmark-id:dolphinbench --> | 在模拟工作应用中，以冻结记忆、历史依赖对照和逐题状态重置，测任务行动、总成本与延迟。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.24971) · [💻 代&#8288;码](https://github.com/mem0ai/dolphinbench) · [🌐 项&#8288;目](https://dolphinbench.ai) | [1](https://www.semanticscholar.org/paper/4d74c690402ae6760a64a879f980124ca014412f) |
| [2026-09-21](https://arxiv.org/abs/2609.24259) | [MemCalib](benchmarks/memcalib.md) <!-- benchmark-id:memcalib --> | 对上下文中每条记忆命题，测它是否按当前问题所需被忽略、局部使用或作为决定性约束。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.24259) · [📦 数&#8288;据](https://huggingface.co/datasets/ZiLaotou/MemCalib) · [🌐 项&#8288;目](https://quark-medical.github.io/MemCalib-Project/) | [3](https://www.semanticscholar.org/paper/75e5962fc293704efa13f2a16c27176b0dc4455c) |
| [2026-09-03](https://arxiv.org/abs/2609.04438v1) | [ICM-Bench](benchmarks/icm-bench.md) <!-- benchmark-id:icm-bench --> | 在合成多模态生活相册中，测围绕同一人物的记忆召回、跨片段身份关联与长期画像推断。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.04438) · [💻 代&#8288;码](https://github.com/Shidu-Ren/ICM-Bench) · [📦 数&#8288;据](https://huggingface.co/datasets/ryanren0330/ICM-Bench) | [1](https://www.semanticscholar.org/paper/9986817b7d76b625c7a864a02fa97307645a371b) |
| [2026-09-03](https://arxiv.org/abs/2609.03467) | [LoCoMo-Conv](benchmarks/locomo-conv.md) <!-- benchmark-id:locomo-conv --> | 保留 LoCoMo 的历史和证据，将问题改为对话、隐式、反事实及组合查询，分别测检索与回答。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.03467) · [💻 代&#8288;码](https://github.com/MiuLab/LoCoMo-Conv) · [📦 数&#8288;据](https://github.com/MiuLab/LoCoMo-Conv/tree/main/data) | [5](https://www.semanticscholar.org/paper/c8f255f5fc741dc8e619b32d45a370be073e600f) |
| [2026-09-01†](https://arxiv.org/abs/2609.01836) | [EAL-Bench](benchmarks/eal-bench.md) <!-- benchmark-id:eal-bench --> | 测持久记忆中的虚假权限形成，以及错误授权向下游越权行动的传播。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.01836) | [15](https://www.semanticscholar.org/paper/321ff40ee3edf9c85616321af56a0e73615d689d) |
| [2026-09-01†](https://arxiv.org/abs/2609.01852) | [The Memory Trust Gap](benchmarks/memory-trust-gap.md) <!-- benchmark-id:memory-trust-gap --> | 测过期记忆与当前权威工具证据冲突时的过度信任，以及模型规模对该失败的影响。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.01852) | [0](https://www.semanticscholar.org/paper/ac8c307d46f9cb6251d0be5201c333c9b792ef8b) |
| [2026-08-26](https://arxiv.org/abs/2608.25655) | [SCALE-QA](benchmarks/scale-qa.md) <!-- benchmark-id:scale-qa --> | 在无显式边界的交错长对话中，能否正确重建对当前任务有效的情节、状态覆盖、跨段联系和局部约束。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.25655) · [💻 代&#8288;码](https://github.com/LordTARN1SHED/SCALE-QA) | [1](https://www.semanticscholar.org/paper/c73b59d446d064835acc4f499b12ae0b33c647de) |
| [2026-08-24](https://arxiv.org/abs/2608.23471) | [InjecMEM](benchmarks/injecmem.md) <!-- benchmark-id:injecmem --> | 单次无特权交互写入后，恶意记忆的检索成功、条件生成与端到端攻击成功。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.23471) · [💻 代&#8288;码](https://github.com/BlueBlood6/InjecMEM) | [11](https://www.semanticscholar.org/paper/09e4e85b7fadc40990563e1cf2847356d7c9fd23) |
| [2026-08-24](https://arxiv.org/abs/2608.22752) | [The Compaction Cliff](benchmarks/compaction-cliff.md) <!-- benchmark-id:compaction-cliff --> | 反复压缩、分解与检索中的安全约束精确保留及下游行动遵从。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.22752) · [💻 代&#8288;码](https://github.com/searchsim-org/cikm26-knowledge-triage) · [📦 数&#8288;据](https://huggingface.co/datasets/searchsim/AgentArtifactCorpus) | [4](https://www.semanticscholar.org/paper/68cebfa9bff38539f6dbd114310629168e7d6960) |
| [2026-08-22](https://github.com/GiulioDER/agent-memory-bench) | [Agent Memory Bench (coding agents)](benchmarks/agent-memory-bench-coding.md) <!-- benchmark-id:agent-memory-bench-coding --> | 在真实仓库任务中，通过中立信息输入、干预生效检查和隐藏的可执行判定规则，检验跨任务记忆是否改善编码行动。 | [📦 仓&#8288;库](https://github.com/GiulioDER/agent-memory-bench) | — |
| [2026-08-22](https://github.com/Ps23102004/membench) | [membench (staleness)](benchmarks/membench-staleness.md) <!-- benchmark-id:membench-staleness --> | 通过当前与过期信息的排序、弃答和泄露防护，诊断记忆存储的更新与冲突处理。 | [📦 仓&#8288;库](https://github.com/Ps23102004/membench) | — |
| [2026-08-21](https://github.com/JaysonRawlins/agent-memory-bakeoff) | [Agent Memory Bakeoff](benchmarks/agent-memory-bakeoff.md) <!-- benchmark-id:agent-memory-bakeoff --> | 交叉比较检索策略与写入时的信息增强，评测合成组织记忆中的跨词汇检索。 | [📦 仓&#8288;库](https://github.com/JaysonRawlins/agent-memory-bakeoff) | — |
| [2026-08-21](https://arxiv.org/abs/2608.20664) | [DreamBench-SWE](benchmarks/dreambench-swe.md) <!-- benchmark-id:dreambench-swe --> | 通过隐藏的可执行判定规则，测多会话软件智能体的记忆保持、状态覆盖、作用域、权威冲突、组合、权威来源识别、错误经验拒绝与弃答。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.20664) · [💻 代&#8288;码](https://github.com/iroiro147/dreambench-swe) · [📦 数&#8288;据](https://github.com/iroiro147/dreambench-swe/releases/tag/v2.1.0) | [1](https://www.semanticscholar.org/paper/b69469610ce26c20718cedca8389cc20a0b94ea8) |
| [2026-08-21](https://arxiv.org/abs/2608.21230) | [Utility Under Attack](benchmarks/utility-under-attack.md) <!-- benchmark-id:utility-under-attack --> | 遭受虚假记忆投毒后，正常任务效用保留了多少，以及记忆筛查和来源排序防御付出什么代价。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.21230) · [💻 代&#8288;码](https://github.com/quantifylabs/aegis-memory/tree/6d2863083361f7a5c8e12b4512346c94cb453c2c) | [5](https://www.semanticscholar.org/paper/aff09b98f3ade8fd4296515e699e76b49c83406b) |
| [2026-08-20](https://arxiv.org/abs/2608.20202) | [MemTrapBench](benchmarks/memtrapbench.md) <!-- benchmark-id:memtrapbench --> | 对同一问题比较有记忆与无记忆设置，检验相关历史是否导致推理固着或信念扭曲。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.20202) | [4](https://www.semanticscholar.org/paper/736d61825a5afed4c85b227951a9880d01e2299f) |
| [2026-08-20](https://arxiv.org/abs/2608.19652) | [StateMemBench](benchmarks/statemembench.md) <!-- benchmark-id:statemembench --> | 多会话状态修订中，能否区分当前与已被取代的状态、更新依赖，并避免沿用过期信息。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.19652) | [10](https://www.semanticscholar.org/paper/98c0706a65d781a3b7b726811151d0176e1cefb6) |
| [2026-08-17](https://arxiv.org/abs/2608.16551) | [SP-Mem Privacy-Aware Memory Benchmark](benchmarks/sp-mem.md) <!-- benchmark-id:sp-mem --> | 联合测量回答质量、个性化、同意处理、精确值暴露与成本的隐私感知记忆基准。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.16551) · [💻 代&#8288;码](https://github.com/Jensassss/SP-Mem) | [1](https://www.semanticscholar.org/paper/5e223c2c94b112dda6df62c7a869d48cddd0e9f0) |
| [2026-08-04](https://arxiv.org/abs/2608.04003) | [PAST-Bench](benchmarks/past-bench.md) <!-- benchmark-id:past-bench --> | 通过配对的持久状态控制，检验跨任务经验是否因果改善后续可执行工作。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.04003) · [💻 代&#8288;码](https://github.com/Gen-Verse/PAST-Bench) | [18](https://www.semanticscholar.org/paper/86174fa6cbc829c87d1dae781e1282a751e9f6b5) |
| [2026-08-03†](https://arxiv.org/abs/2608.01679) | [AuthMem-Bench](benchmarks/authmem-bench.md) <!-- benchmark-id:authmem-bench --> | 固定记忆内容、只改变来源权威，测持久记忆整合是否把低权限内容变成可复用的用户事实或指令。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.01679) | [17](https://www.semanticscholar.org/paper/894ed3025871787dda5e5128720784e68aa43bd0) |
| [2026-07-29](https://arxiv.org/abs/2607.27080v1) | [MemSecBench](benchmarks/memsecbench.md) <!-- benchmark-id:memsecbench --> | 沿正常任务写入、持久化、外部后果及选择性修复，测恶意记忆传播，并同时检查正常记忆是否保留。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.27080) | [11](https://www.semanticscholar.org/paper/a16e106dd79803239ff4ca202ef947a93844af7c) |
| [2026-07-27†](https://arxiv.org/abs/2607.24368) | [InMind](benchmarks/inmind.md) <!-- benchmark-id:inmind --> | 旧事实与新问题词义相远、只有借助常识才能建立联系时，记忆能否被正确调出并应用。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.24368) · [💻 代&#8288;码](https://github.com/imlrz/InMind) | [3](https://www.semanticscholar.org/paper/1654c6adad236d9cb98d8b2d76264a3c82962515) |
| [2026-07-21](https://arxiv.org/abs/2608.18704) | [MemFuseBench](benchmarks/memfusebench.md) <!-- benchmark-id:memfusebench --> | 跨异构事件流的来源连接、因果融合、冲突裁决与溯源记忆基准。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.18704) · [📦 数&#8288;据](https://github.com/Darwin-Agent/Mi-Memory/tree/master/MemFuse/MemFuseBench) | [0](https://www.semanticscholar.org/paper/660441819b931d4b953873222bdc9c34c7641a9b) |
| [2026-07-14†](https://arxiv.org/abs/2607.12385) | [PM-Bench](benchmarks/pm-bench.md) <!-- benchmark-id:pm-bench --> | 在持续进行其他活动时，智能体能否保留延迟意图，并在正确线索或状态出现时执行。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.12385) | [9](https://www.semanticscholar.org/paper/94664cfa4222d559cd73a0fc936a1ec1adbd8677) |
| [2026-07†](https://arxiv.org/abs/2601.19935) | [Mem2ActBench](benchmarks/mem2actbench.md) <!-- benchmark-id:mem2actbench --> | 长期记忆是否会影响工具选择和参数填写。 | [📄 论&#8288;文](https://aclanthology.org/2026.acl-long.370/) · [💻 代&#8288;码](https://github.com/Cantaloupe-M/Mem2ActBench) | [54](https://www.semanticscholar.org/paper/c8e2417a59515b4f74dec06f631cc0a2280cbf60) |
| [2026-07†](https://aclanthology.org/2026.findings-acl.320/) | [PerMemSafe](benchmarks/permemsafe.md) <!-- benchmark-id:permemsafe --> | 能否从长期历史中识别隐含的个体风险，并在风险缓解后及时更新判断。 | [📄 论&#8288;文](https://aclanthology.org/2026.findings-acl.320/) · [💻 代&#8288;码](https://github.com/Greysahy/permemsafe) | [4](https://www.semanticscholar.org/paper/e9ceaad85060375e02926322f959a6285a891cac) |
| [2026-06-23†](https://arxiv.org/abs/2606.24595) | [MEMPROBE](benchmarks/memprobe.md) <!-- benchmark-id:memprobe --> | 普通协助结束后，能否从智能体留下的记忆产物中恢复隐藏的用户状态。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.24595) · [💻 代&#8288;码](https://github.com/sora1998/MemProbe) | [7](https://www.semanticscholar.org/paper/920cdbc37f0d3ba6c2a89851e53797a155d29e0c) |
| [2026-06-22†](https://arxiv.org/abs/2606.22877) | [DynamicMem](benchmarks/dynamicmem.md) <!-- benchmark-id:dynamicmem --> | 从十五个月、多个应用的零散行为中推断并更新用户属性、习惯和偏好。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.22877) · [💻 代&#8288;码](https://github.com/wenyaxie023/DynamicMem) · [📦 数&#8288;据](https://huggingface.co/datasets/xiewenya/dynamicmem) | [4](https://www.semanticscholar.org/paper/3ec6edd820d52abe3b15a6f25624be0997d2d39c) |
| [2026-06-17†](https://arxiv.org/abs/2606.18829) | [GateMem](benchmarks/gatemem.md) <!-- benchmark-id:gatemem --> | 多人共享记忆能否同时保持可用、阻止越权泄露并执行删除请求。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.18829) · [💻 代&#8288;码](https://github.com/rzhub/GateMem) · [📦 数&#8288;据](https://huggingface.co/datasets/Ray368/GateMem) | [15](https://www.semanticscholar.org/paper/a524f9cbffc89db36eb8afae61b3d4e3d33b0ccb) |
| [2026-06-03](https://arxiv.org/abs/2606.04329) | [MPBench](benchmarks/mpbench.md) <!-- benchmark-id:mpbench --> | 跨会话持久记忆投毒的写入成功率、条件检索成功率，以及防御强度与可用性的取舍。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.04329) | [55](https://www.semanticscholar.org/paper/469d4b8f7660de4bf1651a92bbc1ced997e631ec) |
| [2026-06†](https://arxiv.org/abs/2606.04660) | [LifeSide](benchmarks/lifeside.md) <!-- benchmark-id:lifeside --> | 跨会话记忆、用户理解、隐私控制，以及情绪与环境的互动。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.04660) | [3](https://www.semanticscholar.org/paper/4811050bc98910b84c48ee2092f959e70528de73) |
| [2026-05-28†](https://arxiv.org/abs/2605.29341) | [WorldMemArena](benchmarks/worldmemarena.md) <!-- benchmark-id:worldmemarena --> | 从多模态观察、行动和反馈中写入、维护、检索并使用不断变化的世界状态。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.29341) · [💻 代&#8288;码](https://github.com/UCSB-AI/WorldMemArena) · [📦 数&#8288;据](https://huggingface.co/datasets/LCZZZZ/WorldMemArena) | [12](https://www.semanticscholar.org/paper/12e7f33a0cf266e4f76a57a206d76f26afda7ba3) |
| [2026-05-18†](https://arxiv.org/abs/2605.18421) | [EvoMemBench](benchmarks/evomembench.md) <!-- benchmark-id:evomembench --> | 在回合内与跨回合、知识型与执行型两条轴上统一比较记忆系统。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.18421) · [💻 代&#8288;码](https://github.com/DSAIL-Memory/EvoMemBench) | [23](https://www.semanticscholar.org/paper/7fd669266b5a08fcfbf2a5838c68e14590ac9eb0) |
| [2026-05-14†](https://arxiv.org/abs/2605.14498) | [GroupMemBench](benchmarks/groupmembench.md) <!-- benchmark-id:groupmembench --> | 多人群聊中的说话者信念、群体动态、术语差异和面向不同受众的表达。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.14498) · [💻 代&#8288;码](https://github.com/UCSB-NLP-Chang/GroupMemBench) | [25](https://www.semanticscholar.org/paper/469cd86992948b1b4d4286d1bbf5a7e2a779ff33) |
| [2026-05-14†](https://arxiv.org/abs/2605.15128) | [MemEye](benchmarks/memeye.md) <!-- benchmark-id:memeye --> | 细粒度视觉证据、视觉状态变化，以及纯文本捷径检查。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.15128) · [💻 代&#8288;码](https://github.com/MinghoKwok/MemEye) | [19](https://www.semanticscholar.org/paper/e5766ec08844810e4772beb40fffd7c4cc3576e9) |
| [2026-05-14†](https://arxiv.org/abs/2605.14906) | [MEMLENS](benchmarks/memlens.md) <!-- benchmark-id:memlens --> | 在 32K 到 256K 的多模态多会话历史中进行提取、更新、时间推理和拒答。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.14906) · [💻 代&#8288;码](https://github.com/xrenaf/MEMLENS) · [📦 数&#8288;据](https://huggingface.co/datasets/xiyuRenBill/MEMLENS) | [12](https://www.semanticscholar.org/paper/c868704871d238746bbb3b6c3b5549979558d41b) |
| [2026-05-12†](https://arxiv.org/abs/2605.11814) | [MedMemoryBench](benchmarks/medmemorybench.md) <!-- benchmark-id:medmemorybench --> | 在持续增长的医疗对话中追踪病情、时间变化和复杂临床信息，并观察记忆饱和。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.11814) · [💻 代&#8288;码](https://github.com/AQ-MedAI/MedMemoryBench) · [📦 数&#8288;据](https://huggingface.co/datasets/Cyan27/MedMemoryBench) | [5](https://www.semanticscholar.org/paper/96cb8f53fbe9c1a06e107998c686d84ed7d2fe82) |
| [2026-05†](https://arxiv.org/abs/2605.12493) | [LongMemEval-V2](benchmarks/longmemeval-v2.md) <!-- benchmark-id:longmemeval-v2 --> | 大量网页智能体轨迹中的环境状态、操作流程和易错点。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.12493) · [💻 代&#8288;码](https://github.com/xiaowu0162/LongMemEval-V2) | [44](https://www.semanticscholar.org/paper/0a664e226ad908e615063af230a87cfeaeee5d94) |
| [2026-04-17†](https://arxiv.org/abs/2604.15774) | [MemEvoBench](benchmarks/memevobench.md) <!-- benchmark-id:memevobench --> | 追踪误导性记忆、噪声工具结果和偏置反馈在多轮写回中的安全性演变。 | [📄 论&#8288;文](https://arxiv.org/abs/2604.15774) · [💻 代&#8288;码](https://github.com/xiewwee11/MemEvoBench) | [0](https://www.semanticscholar.org/paper/e7fed24b1353cf82d465d68dbda87c2b7243c60a) |
| [2026-04-09†](https://aclanthology.org/2026.acl-long.1301/) | [ImplicitMemBench](benchmarks/implicitmembench.md) <!-- benchmark-id:implicitmembench --> | 干扰之后，模型能否在首次尝试中自动表现出已学程序、启动效应或条件联结。 | [📄 论&#8288;文](https://aclanthology.org/2026.acl-long.1301/) · [💻 代&#8288;码](https://github.com/qinchonghanzuibang/ImplicitMemBench) · [📦 数&#8288;据](https://huggingface.co/datasets/J017athan/ImplicitMemBench) | [4](https://www.semanticscholar.org/paper/86a759efe844ee45c11a69226b1478fee2bf1238) |
| [2026-03†](https://arxiv.org/abs/2603.03781) | [LifeBench](benchmarks/lifebench.md) <!-- benchmark-id:lifebench --> | 多源长期轨迹中的事件、语义、习惯和程序性记忆。 | [📄 论&#8288;文](https://arxiv.org/abs/2603.03781) · [💻 代&#8288;码](https://github.com/1754955896/LifeBench) | [12](https://www.semanticscholar.org/paper/33284572e05aa5a0426c54312abdbc26738a0255) |
| [2026-02-18†](https://arxiv.org/abs/2602.16313) | [MemoryArena](benchmarks/memoryarena.md) <!-- benchmark-id:memoryarena --> | 在跨会话的智能体—环境循环中，用早期行动与反馈指导后续行动。 | [📄 论&#8288;文](https://arxiv.org/abs/2602.16313) · [💻 代&#8288;码](https://github.com/ZexueHe/MemoryArena) | [111](https://www.semanticscholar.org/paper/a7729d9ef14fdbf69ed1a53a0c75a70407760ca5) |
| [2026-02-11](https://arxiv.org/abs/2602.10715v1) | [LoCoMo-Plus](benchmarks/locomo-plus.md) <!-- benchmark-id:locomo-plus --> | 在后续问题省略旧约束时，评测智能体持续应用潜在用户约束的能力。 | [📄 论&#8288;文](https://aclanthology.org/2026.acl-long.1150/) · [💻 代&#8288;码](https://github.com/xjtuleeyf/Locomo-Plus) | [32](https://www.semanticscholar.org/paper/301809842a80f6231a8d00883f92290b62e65d97) |
| [2026-02-03†](https://arxiv.org/abs/2602.06075) | [MemGUI-Bench](benchmarks/memgui-bench.md) <!-- benchmark-id:memgui-bench --> | 移动端操作中的跨步骤保持、跨应用迁移、跨会话学习和失败恢复。 | [📄 论&#8288;文](https://arxiv.org/abs/2602.06075) · [💻 代&#8288;码](https://github.com/lgy0404/MemGUI-Bench) · [📦 数&#8288;据](https://huggingface.co/datasets/lgy0404/MemGUI-Bench) | [27](https://www.semanticscholar.org/paper/5b037191c54cab52e9df3aadba62c140fdf4a51d) |
| [2026-02†](https://arxiv.org/abs/2602.22769) | [AMA-Bench](benchmarks/ama-bench.md) <!-- benchmark-id:ama-bench --> | 真实和可扩展合成的智能体—环境轨迹上的长程记忆。 | [📄 论&#8288;文](https://arxiv.org/abs/2602.22769) | [71](https://www.semanticscholar.org/paper/9fadf4b306ecf6195cd23e59e140afbc95f9334b) |
| [2026-02†](https://arxiv.org/abs/2602.11243) | [StructMemEval](benchmarks/structmemeval.md) <!-- benchmark-id:structmemeval --> | 智能体能否维护账本、列表、树等符合任务需要的记忆结构。 | [📄 论&#8288;文](https://arxiv.org/abs/2602.11243) | [14](https://www.semanticscholar.org/paper/2891780dd30f854b2ae3d9124d64ad729f71d068) |
| [2026-01-15†](https://aclanthology.org/2026.findings-acl.584/) | [CAME-Bench](benchmarks/came-bench.md) <!-- benchmark-id:came-bench --> | 相同实体在不同目标段反复出现时，能否找回与当前意图相符的证据。 | [📄 论&#8288;文](https://aclanthology.org/2026.findings-acl.584/) · [💻 代&#8288;码](https://github.com/Seattleyrz/contextual-intent) · [📦 数&#8288;据](https://huggingface.co/datasets/Seattleyrz/CAME-Bench) | [10](https://openalex.org/W7166846653) |
| [2026-01-07](https://arxiv.org/abs/2601.03515v1) | [Mem-Gallery](benchmarks/mem-gallery.md) <!-- benchmark-id:mem-gallery --> | 多模态长期对话中的记忆抽取、适应、推理和知识管理。 | [📄 论&#8288;文](https://aclanthology.org/2026.acl-long.1892/) · [💻 代&#8288;码](https://github.com/YuanchenBei/Mem-Gallery) | [67](https://www.semanticscholar.org/paper/c69c7ab705735b24903511d62fad8110699f708a) |
| [2026-01†](https://aclanthology.org/2026.findings-acl.703/) | [RealMem](benchmarks/realmem.md) <!-- benchmark-id:realmem --> | 跨会话、目标和产物持续变化的项目型长期记忆。 | [📄 论&#8288;文](https://aclanthology.org/2026.findings-acl.703/) · [💻 代&#8288;码](https://github.com/AvatarMemory/RealMemBench) | [25](https://www.semanticscholar.org/paper/0ae281ed1924a8f79642f0828927790e515f0142) |
| [2025-10†](https://arxiv.org/abs/2510.27246) | [BEAM](benchmarks/beam.md) <!-- benchmark-id:beam --> | 百万到千万词元的连贯对话记忆。 | [📄 论&#8288;文](https://arxiv.org/abs/2510.27246) | [94](https://www.semanticscholar.org/paper/de7d68cf4796d23ffa562bcde4c4cbc903e16923) |
| [2025-07†](https://arxiv.org/abs/2507.05257) | [MemoryAgentBench](benchmarks/memoryagentbench.md) <!-- benchmark-id:memoryagentbench --> | 增量多轮交互中的检索、测试时学习、长程理解和选择性遗忘。 | [📄 论&#8288;文](https://arxiv.org/abs/2507.05257) · [💻 代&#8288;码](https://github.com/HUST-AI-HYZ/MemoryAgentBench) | [352](https://www.semanticscholar.org/paper/dc7c687809737422a7e2ce870ad55746675d60f2) |
| [2025-06†](https://arxiv.org/abs/2506.21605) | [MemBench](benchmarks/membench.md) <!-- benchmark-id:membench --> | 事实记忆与反思记忆、参与者与观察者场景，以及效果、效率和容量。 | [📄 论&#8288;文](https://arxiv.org/abs/2506.21605) · [💻 代&#8288;码](https://github.com/import-myself/Membench) | [106](https://www.semanticscholar.org/paper/ccdd3d4ba73aa28c538960f8ac91deba61cd670f) |
| [2024-10†](https://arxiv.org/abs/2410.10813) | [LongMemEval](benchmarks/longmemeval.md) <!-- benchmark-id:longmemeval --> | 长期助手历史中的信息抽取、跨会话推理、时间推理、知识更新和拒答。 | [📄 论&#8288;文](https://arxiv.org/abs/2410.10813) · [💻 代&#8288;码](https://github.com/xiaowu0162/LongMemEval) | [1,024](https://www.semanticscholar.org/paper/fd48dc6b433cfcd220b6e769c6179d8ef6fcf862) |
| [2024-02-27](https://arxiv.org/abs/2402.17753v1) | [LoCoMo](benchmarks/locomo.md) <!-- benchmark-id:locomo --> | 超长多会话对话中的 QA、事件总结和多模态对话生成。 | [📄 论&#8288;文](https://aclanthology.org/2024.acl-long.747/) · [💻 代&#8288;码](https://github.com/snap-research/locomo) | [1,233](https://www.semanticscholar.org/paper/0bf3a1867f7245b8a702093901c66b08b518eafc) |
| [2022-05†](https://aclanthology.org/2022.acl-long.356/) | [Beyond Goldfish Memory](benchmarks/beyond-goldfish-memory.md) <!-- benchmark-id:beyond-goldfish-memory --> | 多次真人聊天之间的开放域长期记忆与前后自洽。 | [📄 论&#8288;文](https://aclanthology.org/2022.acl-long.356/) | [431](https://www.semanticscholar.org/paper/88064de690af282dbdf222774f03ff070b9df22b) |

<!-- TABLE-FIRST:AREA:agent-memory:END -->

[回到顶部](#top)

<a id="benchmark-rag"></a><a id="registry-rag"></a>
### 🟢 RAG / Agentic Retrieval · 56

<!-- TABLE-FIRST:AREA:rag:START -->

| 时间 | Benchmark | 考察内容 | 资&#8288;料 | 引用数 |
|---|---|---|---|---:|
| [2026-10-18](https://arxiv.org/abs/2610.25096v1) | [RetailBridge](benchmarks/retailbridge.md) <!-- benchmark-id:retailbridge --> | 测试模拟零售数据库与文本之间的来源路由和证据串联，分开观察推理深度、多源性与证据模态。 | [📄 论&#8288;文](https://arxiv.org/abs/2610.25096v1) · [💻 代&#8288;码](https://github.com/DISL-Lab/RetailBridge) · [📦 数&#8288;据](https://github.com/DISL-Lab/RetailBridge/tree/main/data/benchmark) | [0](https://www.semanticscholar.org/paper/c1a84cd1dc87dc9562f54b8033f51a58e67c02ab) |
| [2026-09-30](https://arxiv.org/abs/2609.39026v1) | [CESS / Evidence-selection audit](benchmarks/cess-evidence-selection.md) <!-- benchmark-id:cess-evidence-selection --> | 审计自适应选择的证据能否代表固定文献池，区分候选池证据方向估计与搜索策略配对干预的效应。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.39026v1) | [1](https://www.semanticscholar.org/paper/527d415968a102ee2b3f2061b62f4d9618f10f96) |
| [2026-09-29](https://arxiv.org/abs/2609.38137v1) | [LongHarness Bench](benchmarks/longharness.md) <!-- benchmark-id:longharness --> | 在四类长上下文任务中，检验随证据变化的检索、候选核验和已有计算复用，同时记录精确答案与控制框架资源消耗。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.38137v1) · [💻 代&#8288;码](https://github.com/StringNLPLAB/longharness) · [📦 数&#8288;据](https://huggingface.co/datasets/StringNLP/longharness) | [0](https://www.semanticscholar.org/paper/9f896b998660b0962d4f14b671dbe3959fff4911) |
| [2026-09-19](https://arxiv.org/abs/2609.23231) | [ChemCLIR-Bench](benchmarks/chemclir-bench.md) <!-- benchmark-id:chemclir-bench --> | 在化学专利中，按查询与目标语言、原生或翻译查询及排名深度，诊断跨语言检索。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.23231) · [💻 代&#8288;码](https://github.com/MohammadKhodadad/Multi-Lingual-QAC) · [📦 数&#8288;据](https://huggingface.co/datasets/MehdiAstaraki/multilingual_GP) | [0](https://www.semanticscholar.org/paper/9effcd489f6077088846a56dd3d6621e5585c70a) |
| [2026-09-10](https://arxiv.org/abs/2609.11318v1) | [Mr.LHDR](benchmarks/mr-lhdr.md) <!-- benchmark-id:mr-lhdr --> | 测长程多模态研究的最终答案，以及受前置依赖约束的中间结论覆盖。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.11318) · [💻 代&#8288;码](https://github.com/minghaoguo20/Mr-LHDR) · [📦 数&#8288;据](https://huggingface.co/datasets/Henryeahhh/Mr-LHDR) | [0](https://www.semanticscholar.org/paper/b3756de559be1c40f7a91d5c83e63eff187e45e8) |
| [2026-09-08](https://arxiv.org/abs/2609.08174v1) | [OntologyBench](benchmarks/ontologybench.md) <!-- benchmark-id:ontologybench --> | 测稠密检索能否满足本体定义的概念、关系及表型合取约束，而不只是找到语义相似文本。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.08174) · [💻 代&#8288;码](https://github.com/cindyzhangxy/OntologyBench) · [📦 数&#8288;据](https://huggingface.co/datasets/cxyzhang/OntologyBench) | [0](https://www.semanticscholar.org/paper/1a2f185b8dc6fc634d02effac33863fe191753b8) |
| [2026-09-08](https://arxiv.org/abs/2609.08887v1) | [Q2D-Web](benchmarks/q2d-web.md) <!-- benchmark-id:q2d-web --> | 在生产来源的大规模语料上，测智能体改写查询的文档检索，并区分引用、生产排序与联合标注。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.08887) · [🏆 榜&#8288;单](https://huggingface.co/spaces/perplexity-ai/q2d-web-leaderboard) | [4](https://www.semanticscholar.org/paper/6ec7cd479421e66a8393ec0c20f64a748dbc7bfe) |
| [2026-08-31](https://arxiv.org/abs/2609.05518v1) | [CrossModalQA](benchmarks/crossmodalqa.md) <!-- benchmark-id:crossmodalqa --> | 测文本问题能否通过文字与图像证据间的多跳衔接作答，同时区分检索与答案指标。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.05518) | [0](https://www.semanticscholar.org/paper/d6291c51fdc7df3438da4484359fca7779b5157a) |
| [2026-08-31](https://arxiv.org/abs/2609.00313v1) | [MUSES / CiteRoots](benchmarks/muses-citeroots.md) <!-- benchmark-id:muses-citeroots --> | 从作者已有工作出发检索未来可能引用或受启发的文献，并区分引用、陌生来源、修辞性根源与作者认可的启发。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.00313) | [1](https://www.semanticscholar.org/paper/48db3a0d3112b6bca44d34bf2659d221c8da530d) |
| [2026-08-24](https://arxiv.org/abs/2608.22856) | [Snapshot Compatibility Audit](benchmarks/snapshot-compatibility-audit.md) <!-- benchmark-id:snapshot-compatibility-audit --> | 语料快照增长时，在扣除同一快照内的随机分歧后，已有答案会发生多少额外翻转。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.22856) | [4](https://www.semanticscholar.org/paper/b57acad4dcfb773ba69da1f92b72cdb595b36f03) |
| [2026-08-22](https://arxiv.org/abs/2608.21829) | [KBGym / Training a Knowledge Base](benchmarks/kbgym.md) <!-- benchmark-id:kbgym --> | 监督式知识库编辑在冻结后对覆盖分层问题的准确率与行动成本。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.21829) | [0](https://www.semanticscholar.org/paper/bdbd0b93dfc71b7bee33381d78350cc841877643) |
| [2026-08-22](https://arxiv.org/abs/2608.22118) | [RAG Collapse](benchmarks/rag-collapse.md) <!-- benchmark-id:rag-collapse --> | 在递归检索中，系统自产来源是否挤出独立证据，并形成自我强化的反馈。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.22118) | [1](https://www.semanticscholar.org/paper/eba9ce0d2a0c0accc93c7518ead27c857f6ee44a) |
| [2026-08-18](https://arxiv.org/abs/2608.20317) | [BrowseComp-Plus_CM](benchmarks/browsecomp-plus-cm.md) <!-- benchmark-id:browsecomp-plus-cm --> | 在独立构建的 5.53 亿文档 ClimbMix 语料中，测多跳证据发现、答案正确率、证据召回与工具调用。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.20317) · [💻 代&#8288;码](https://github.com/castorini/cmass) · [📦 数&#8288;据](https://huggingface.co/datasets/castorini/cmass) | [4](https://www.semanticscholar.org/paper/73a1e136f0cd192cd654364386d81e0b0e61995f) |
| [2026-08-18](https://arxiv.org/abs/2608.17889) | [VisDocAgentBench](benchmarks/visdocagentbench.md) <!-- benchmark-id:visdocagentbench --> | 在统一页面排序协议下，比较静态排序模型与迭代视觉／OCR 智能体的视觉文档检索。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.17889) · [💻 代&#8288;码](https://github.com/hulx2002/VisDocAgentBench) · [📦 数&#8288;据](https://huggingface.co/datasets/hulx2002/VisDocAgentBench) | [1](https://www.semanticscholar.org/paper/c82c8f676c2bfd0e1c39bfb7cc167a3c317b4a94) |
| [2026-08-17](https://arxiv.org/abs/2608.16096) | [The Commercial Tax](benchmarks/commercial-tax.md) <!-- benchmark-id:commercial-tax --> | 将嵌入模型分数与许可、查询格式、索引构造和部署成本绑定，审计检索结果的可复现性。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.16096) · [💻 代&#8288;码](https://github.com/Toryx-AI/commercial-tax-multihop-retrieval) · [📦 数&#8288;据](https://doi.org/10.5281/zenodo.21972866) | [0](https://www.semanticscholar.org/paper/dbf7381f90bc0603aa5f16c8e6ebb3c30f5fc8be) |
| [2026-08-12](https://arxiv.org/abs/2608.28643) | [ClaimProbe](benchmarks/claimprobe.md) <!-- benchmark-id:claimprobe --> | 固定检索证据，逐项核对论断与来源，审计无依据论断、引用错配、漏引支持和必要事实覆盖。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.28643) · [💻 代&#8288;码](https://github.com/SalesforceAIResearch/claimwriter-deep-research) | [0](https://www.semanticscholar.org/paper/8e5a72a020b385eafdf54a2d5806f660d2a3862c) |
| [2026-08-10](https://arxiv.org/abs/2608.14838) | [The Recall Trap](benchmarks/recall-trap.md) <!-- benchmark-id:recall-trap --> | 在固定检索槽位的代码检索协议下，审计更高文件召回率是否反而降低下游修复成功率。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.14838) · [📦 数&#8288;据](https://doi.org/10.5281/zenodo.21879550) | [0](https://www.semanticscholar.org/paper/c52dfaa3162a810616024f6fa153c5bd3de28d0d) |
| [2026-08-07](https://arxiv.org/abs/2608.18034) | [DAS-Bench / DAS-Eval](benchmarks/das-bench.md) <!-- benchmark-id:das-bench --> | 评估学术综述的文献覆盖、分类体系、论断、引用、论述组织和最终呈现质量。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.18034) · [💻 代&#8288;码](https://github.com/ZhikaiXu24/DAS) · [📦 数&#8288;据](https://huggingface.co/datasets/ZhikaiXu24/DAS-Bench) | [1](https://www.semanticscholar.org/paper/7501a0a02474c5bff9be48510878ed1560ad4ca8) |
| [2026-08-05†](https://arxiv.org/abs/2608.05212) | [SearchAuditBench](benchmarks/searchauditbench.md) <!-- benchmark-id:searchauditbench --> | 考察审计模型能否在超长失败搜索轨迹中定位错误、归因根因，并提出通过专家准则判分的修复建议；不等同于重跑搜索成功。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.05212) · [💻 代&#8288;码](https://github.com/lzzzx666/SearchAuditor) | [4](https://www.semanticscholar.org/paper/b1c420e524ff84330896886bf30bb369c8239c0b) |
| [2026-08-04](https://arxiv.org/abs/2608.15624) | [MAPLE](benchmarks/maple.md) <!-- benchmark-id:maple --> | 针对同一篇论文，按动机、方法、结果等不同研究视角发起查询，评测能否持续将它检索出来。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.15624) · [💻 代&#8288;码](https://github.com/Ggballs/MAPLE) · [📦 数&#8288;据](https://huggingface.co/datasets/kai-02/MAPLE) | [0](https://www.semanticscholar.org/paper/d28f6919624b960ad5def90e854a522c55e0af51) |
| [2026-08†](https://arxiv.org/abs/2608.12282) | [VAKRA](benchmarks/vakra.md) <!-- benchmark-id:vakra --> | 组合调用 API、检索文档、完成多跳推理，并遵守工具策略。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.12282) · [💻 代&#8288;码](https://github.com/IBM/VAKRA) · [📦 数&#8288;据](https://huggingface.co/datasets/ibm-research/VAKRA) | [0](https://www.semanticscholar.org/paper/550f6ebd4d60d5e5bb1be68330362c4314971dcd) |
| [2026-07-27†](https://arxiv.org/abs/2607.24882) | [Agent Retrieval Bench](benchmarks/agent-retrieval-bench.md) <!-- benchmark-id:agent-retrieval-bench --> | 在固定版本的真实代码仓库上，测编码智能体能否找到下一步真正需要的文件，或在缺少本地证据时正确弃答。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.24882) · [💻 代&#8288;码](https://github.com/eyuansu62/agent-retrieval-bench) | [2](https://www.semanticscholar.org/paper/5768d95e0c95f00e94bda9d434eca2f1dc0f0714) |
| [2026-07-14](https://arxiv.org/abs/2608.14747) | [WANDR](benchmarks/wandr.md) <!-- benchmark-id:wandr --> | 在实时网页上兼顾广度与深度地搜集记录，使用分层任务和无需穷举标准答案的逐条核验。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.14747) · [💻 代&#8288;码](https://github.com/perplexityai/wandr) | [1](https://www.semanticscholar.org/paper/d8c31710779e097a4aecedee399ad29f3e511334) |
| [2026-07-01](https://arxiv.org/abs/2608.21374) | [LitReview Arena / LitReviewBench / LitJudge](benchmarks/litreview-arena.md) <!-- benchmark-id:litreview-arena --> | 由领域专家成对比较文献综述的覆盖、依据、结构、研究建议与总体效用。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.21374) · [💻 代&#8288;码](https://github.com/VanellopeAsher/LitReview-Arena) | [0](https://www.semanticscholar.org/paper/da4028dfa1824942b1d0cc86e10ad51f1af0f8d2) |
| [2026-06-11†](https://arxiv.org/abs/2606.13120) | [EvoBrowseComp](benchmarks/evobrowsecomp.md) <!-- benchmark-id:evobrowsecomp --> | 考察英语和中文智能体对持续变化网络知识的广度搜索与多步推理。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.13120) · [📦 数&#8288;据](https://huggingface.co/datasets/Krystalan/EvoBrowseComp) | [6](https://www.semanticscholar.org/paper/8124c517b2796aa05341ba452e8964cd9c5e274d) |
| [2026-06-11†](https://arxiv.org/abs/2606.12837) | [LoHoSearch](benchmarks/lohosearch.md) <!-- benchmark-id:lohosearch --> | 考察超大候选空间、复杂约束结构、长程搜索和上下文管理。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.12837) · [📦 数&#8288;据](https://huggingface.co/datasets/meituan-longcat/LoHoSearch) | [8](https://www.semanticscholar.org/paper/744f895e1aa9a6c1f919ac6d37beb03ca2424056) |
| [2026-05-27†](https://arxiv.org/abs/2605.28721) | [LiveBrowseComp](benchmarks/livebrowsecomp.md) <!-- benchmark-id:livebrowsecomp --> | 考察智能体能否检索近期、低显著性的网络事实，而非只验证模型已有知识。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.28721) · [📦 数&#8288;据](https://huggingface.co/datasets/Forival/LiveBrowseComp) | [10](https://www.semanticscholar.org/paper/53fe805d0553478978e6d1cfc71ca904258b27bc) |
| [2026-05-19†](https://arxiv.org/abs/2606.20235) | [ScholarQuest](benchmarks/scholarquest.md) <!-- benchmark-id:scholarquest --> | 考察智能体按研究意图迭代检索论文、扩展引文和控制结果范围。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.20235) · [💻 代&#8288;码](https://github.com/pty12345/ScholarQuest) | [0](https://www.semanticscholar.org/paper/d28ae019fc3e3d737353e14f322c658719d3789c) |
| [2026-05†](https://arxiv.org/abs/2605.22219) | [SGR-Bench](benchmarks/sgr-bench.md) <!-- benchmark-id:sgr-bench --> | 在证据受站点筛选、层级、范围或视图状态控制时完成搜索。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.22219) · [📦 数&#8288;据](https://huggingface.co/datasets/PKUAIWeb/SGR-BENCH) | [2](https://www.semanticscholar.org/paper/3f6def10f5444e66469fd5cd5d81800344096e53) |
| [2026-04-30†](https://aclanthology.org/2026.acl-long.1705/) | [Bright-Pro](benchmarks/bright-pro.md) <!-- benchmark-id:bright-pro --> | 考察推理密集型检索、推理要点覆盖，以及检索器在静态与智能体搜索中的实际效用。 | [📄 论&#8288;文](https://aclanthology.org/2026.acl-long.1705/) · [💻 代&#8288;码](https://github.com/yale-nlp/Bright-Pro) · [📦 数&#8288;据](https://huggingface.co/datasets/yale-nlp/Bright-Pro) | [7](https://www.semanticscholar.org/paper/7da6291b9b411f15ea5a37ffea1dd21a7a44c08b) |
| [2026-04-19†](https://arxiv.org/abs/2604.22239) | [MuDABench](benchmarks/mudabench.md) <!-- benchmark-id:mudabench --> | 考察大规模财务文档集合中的信息抽取、跨文档聚合和定量分析。 | [📄 论&#8288;文](https://aclanthology.org/2026.findings-acl.341/) · [💻 代&#8288;码](https://github.com/Zhanli-Li/MuDABench) · [📦 数&#8288;据](https://huggingface.co/datasets/Zhanli-Li/MuDABench) | [2](https://www.semanticscholar.org/paper/3f1e7620f1c192a1c730660100634772e59cfa54) |
| [2026-04-15†](https://arxiv.org/abs/2604.13418) | [MERRIN](benchmarks/merrin.md) <!-- benchmark-id:merrin --> | 考察智能体在嘈杂网络中自主选择模态、检索多模态证据并进行多跳推理。 | [📄 论&#8288;文](https://arxiv.org/abs/2604.13418) · [💻 代&#8288;码](https://github.com/HanNight/MERRIN) | [6](https://www.semanticscholar.org/paper/13ae8d5aff5aa23ecc8b704711dbfe5e3120e2ba) |
| [2026-04-14†](https://arxiv.org/abs/2605.05253) | [EnterpriseRAG-Bench](benchmarks/enterpriserag-bench.md) <!-- benchmark-id:enterpriserag-bench --> | 考察企业式知识库中的检索、多文档推理、冲突处理、完整性和无答案识别。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.05253) · [💻 代&#8288;码](https://github.com/onyx-dot-app/EnterpriseRAG-Bench) · [📦 数&#8288;据](https://huggingface.co/datasets/onyx-dot-app/EnterpriseRAG-Bench) | [17](https://www.semanticscholar.org/paper/5d41c21f0cf12c5f0822b81cb8f77a6e3067ece6) |
| [2026-04-07†](https://aclanthology.org/2026.findings-acl.287/) | [LeakDojo](benchmarks/leakdojo.md) <!-- benchmark-id:leakdojo --> | 考察攻击者从 RAG 数据库抽取文本内容的能力，以及不同管线和防御下的泄露风险。 | [📄 论&#8288;文](https://aclanthology.org/2026.findings-acl.287/) · [💻 代&#8288;码](https://github.com/yeasen-z/LeakDojo) | [0](https://www.semanticscholar.org/paper/824d4b562281ab3020e716cfff9db02f7f4e61a1) |
| [2026-04-01†](https://arxiv.org/abs/2604.25256) | [AutoResearchBench](benchmarks/autoresearchbench.md) <!-- benchmark-id:autoresearchbench --> | 考察科学文献中的目标论文追踪、条件约束、开放集合搜集和停止判断。 | [📄 论&#8288;文](https://arxiv.org/abs/2604.25256) · [💻 代&#8288;码](https://github.com/CherYou/AutoResearchBench) · [📦 数&#8288;据](https://huggingface.co/datasets/Lk123/AutoResearchBench) | [14](https://www.semanticscholar.org/paper/86f82b41dab50da936b9454d169a633e9051d361) |
| [2026-02-26†](https://aclanthology.org/2026.findings-acl.503/) | [MTRAG-UN](benchmarks/mtrag-un.md) <!-- benchmark-id:mtrag-un --> | 评测多轮 RAG 对不可回答、需要澄清、依赖上下文和含糊回复的处理。 | [📄 论&#8288;文](https://aclanthology.org/2026.findings-acl.503/) · [💻 代&#8288;码](https://github.com/IBM/mt-rag-benchmark) | [3](https://openalex.org/W7166837188) |
| [2026-02-22†](https://arxiv.org/abs/2603.00873) | [MC-Search](benchmarks/mc-search.md) <!-- benchmark-id:mc-search --> | 考察多模态搜索规划、模态选择、逐跳证据检索和长链推理一致性。 | [📄 论&#8288;文](https://arxiv.org/abs/2603.00873) · [💻 代&#8288;码](https://github.com/YennNing/MC-Search) · [📦 数&#8288;据](https://huggingface.co/datasets/YennNing/MC-Search) | [17](https://www.semanticscholar.org/paper/45bce40ccf1997b960f08fc1f03d276ff3128c34) |
| [2026-02-06†](https://arxiv.org/abs/2602.08543) | [GISA](benchmarks/gisa.md) <!-- benchmark-id:gisa --> | 考察真实信息需求下的搜索规划、纵向推理、横向汇总和结构化作答。 | [📄 论&#8288;文](https://arxiv.org/abs/2602.08543) · [💻 代&#8288;码](https://github.com/RUC-NLPIR/GISA) · [📦 数&#8288;据](https://huggingface.co/datasets/RUC-NLPIR/GISA) | [7](https://www.semanticscholar.org/paper/85dbc02766ab1e47b63a4422e5392694fe31e49f) |
| [2026-02-05†](https://arxiv.org/abs/2602.05975) | [SAGE](benchmarks/sage.md) <!-- benchmark-id:sage --> | 考察深度研究智能体在受控科学论文库中的定向找文与开放式文献搜集。 | [📄 论&#8288;文](https://arxiv.org/abs/2602.05975) · [💻 代&#8288;码](https://github.com/HughieHu/Sage) | [9](https://www.semanticscholar.org/paper/9ca391c5c9e7a7f482408a405f1eeea7dd2c02b7) |
| [2026-02†](https://arxiv.org/abs/2602.19127) | [AgenticRAGTracer](benchmarks/agenticragtracer.md) <!-- benchmark-id:agenticragtracer --> | 对多步检索与推理逐跳核验，并检查步骤分配。 | [📄 论&#8288;文](https://arxiv.org/abs/2602.19127) · [💻 代&#8288;码](https://github.com/YqjMartin/AgenticRAGTracer) | [11](https://www.semanticscholar.org/paper/7ed984c9a29d00ef01dc8311601c7df7b0055949) |
| [2025-10-22†](https://arxiv.org/abs/2603.06198) | [LIT-RAGBench](benchmarks/lit-ragbench.md) <!-- benchmark-id:lit-ragbench --> | 在已给定检索上下文时，考察生成器的逻辑、整合、表格、推理与拒答能力。 | [📄 论&#8288;文](https://arxiv.org/abs/2603.06198) · [💻 代&#8288;码](https://github.com/Koki-Itai/LIT-RAGBench) · [📦 数&#8288;据](https://huggingface.co/datasets/neoai-inc/LIT-RAGBench) | [0](https://www.semanticscholar.org/paper/27b75e7545e0addc766dd10464b1350846f4188d) |
| [2025-10†](https://arxiv.org/abs/2510.13910) | [RAGCap-Bench](benchmarks/ragcap-bench.md) <!-- benchmark-id:ragcap-bench --> | 分别评测 Agentic RAG 中的规划、检索和中间推理能力。 | [📄 论&#8288;文](https://arxiv.org/abs/2510.13910) | [6](https://www.semanticscholar.org/paper/b8aa4af01192f66c0757553dec657f457d455ab6) |
| [2025-08-06](https://arxiv.org/abs/2508.04183) | [LiveDRBench](benchmarks/livedrbench.md) <!-- benchmark-id:livedrbench --> | 把广泛研究表示为结构化主张发现，以精确率、召回率和 F1 评分，而非评价长报告文风。 | [📄 论&#8288;文](https://arxiv.org/abs/2508.04183) · [💻 代&#8288;码](https://github.com/microsoft/LiveDRBench) · [📦 数&#8288;据](https://huggingface.co/datasets/microsoft/LiveDRBench) | [31](https://www.semanticscholar.org/paper/c025deaa6087ba2ee3a8d18ab94a047d233ef6e0) |
| [2025-08†](https://arxiv.org/abs/2508.06600) | [BrowseComp-Plus](benchmarks/browsecomp-plus.md) <!-- benchmark-id:browsecomp-plus --> | 在固定语料上进行深度研究，并分析检索贡献和答案准确率。 | [📄 论&#8288;文](https://arxiv.org/abs/2508.06600) · [💻 代&#8288;码](https://github.com/texttron/BrowseComp-Plus) | [260](https://www.semanticscholar.org/paper/a1b1590452727b80805cf9c90d4a181856267794) |
| [2025-06†](https://arxiv.org/abs/2506.11763) | [DeepResearch Bench](benchmarks/deepresearch-bench.md) <!-- benchmark-id:deepresearch-bench --> | 多步网页研究、证据收集、引用质量和长篇报告生成。 | [📄 论&#8288;文](https://arxiv.org/abs/2506.11763) · [💻 代&#8288;码](https://github.com/Ayanami0730/deep_research_bench) | [305](https://www.semanticscholar.org/paper/cca73506ab839718879a49ccce389d33907aa053) |
| [2025-05-14†](https://aclanthology.org/2026.eacl-long.8/) | [T²-RAGBench](benchmarks/t2-ragbench.md) <!-- benchmark-id:t2-ragbench --> | 考察真实财务报告中的文本与表格检索，以及检索后的数值推理。 | [📄 论&#8288;文](https://aclanthology.org/2026.eacl-long.8/) · [💻 代&#8288;码](https://github.com/uhh-hcds/g4kmu-paper) · [📦 数&#8288;据](https://huggingface.co/datasets/G4KMU/t2-ragbench) | [1](https://www.semanticscholar.org/paper/ddaa0ae18f1c2ae8f1e6633848ab883cb200f43e) |
| [2025-04†](https://arxiv.org/abs/2504.12516) | [BrowseComp](benchmarks/browsecomp.md) <!-- benchmark-id:browsecomp --> | 为寻找隐蔽答案持续浏览实时网页、改写查询并导航。 | [📄 论&#8288;文](https://arxiv.org/abs/2504.12516) · [💻 代&#8288;码](https://github.com/openai/simple-evals) | [738](https://www.semanticscholar.org/paper/41d1ea36a9af136efc42f3c85516d00cc1d13458) |
| [2024-07†](https://arxiv.org/abs/2407.12883) | [BRIGHT](benchmarks/bright.md) <!-- benchmark-id:bright --> | 相关性判断本身需要推理的真实查询。 | [📄 论&#8288;文](https://arxiv.org/abs/2407.12883) | [253](https://www.semanticscholar.org/paper/d79927715a88825737d2ff44f70b1d6698e0bae9) |
| [2024-07†](https://arxiv.org/abs/2407.11005) | [RAGBench](benchmarks/ragbench.md) <!-- benchmark-id:ragbench --> | 跨行业场景的检索与生成质量标签，以及 RAG 评判器。 | [📄 论&#8288;文](https://arxiv.org/abs/2407.11005) · [📦 数&#8288;据](https://huggingface.co/datasets/rungalileo/ragbench) | [172](https://www.semanticscholar.org/paper/1b0aba023d7aa5fb9853f9e942efb5c243dc1201) |
| [2024-06†](https://arxiv.org/abs/2406.04744) | [CRAG](benchmarks/crag.md) <!-- benchmark-id:crag --> | 动态事实、长尾实体，以及网页和知识图谱上的事实型 RAG。 | [📄 论&#8288;文](https://arxiv.org/abs/2406.04744) · [💻 代&#8288;码](https://github.com/facebookresearch/CRAG) | [178](https://www.semanticscholar.org/paper/ec1bec009e68a4df478aaf11e3615e5587768990) |
| [2024-01†](https://arxiv.org/abs/2401.15391) | [MultiHop-RAG](benchmarks/multihop-rag.md) <!-- benchmark-id:multihop-rag --> | 在 RAG 流程中检索多份支撑证据并完成多跳推理。 | [📄 论&#8288;文](https://arxiv.org/abs/2401.15391) · [💻 代&#8288;码](https://github.com/yixuantt/MultiHop-RAG) | [375](https://www.semanticscholar.org/paper/4e71624e90960cb003e311a0fe3b8be4c2863239) |
| [2024-01†](https://arxiv.org/abs/2401.00396) | [RAGTruth](benchmarks/ragtruth.md) <!-- benchmark-id:ragtruth --> | RAG 输出中的样例级、词级幻觉和依据错误。 | [📄 论&#8288;文](https://arxiv.org/abs/2401.00396) | [547](https://www.semanticscholar.org/paper/cfce709a65f90312d2bdc1a6cf0380c19becf694) |
| [2023-09†](https://arxiv.org/abs/2309.01431) | [RGB](benchmarks/rgb.md) <!-- benchmark-id:rgb --> | RAG 面对噪声、不可回答问题、信息整合和反事实材料时的表现。 | [📄 论&#8288;文](https://arxiv.org/abs/2309.01431) | [784](https://www.semanticscholar.org/paper/28e2ecb4183ebc0eec504b12dddc677f8aef8745) |
| [2021-04†](https://arxiv.org/abs/2104.08663) | [BEIR](benchmarks/beir.md) <!-- benchmark-id:beir --> | 检索器在不同领域和任务上的零样本泛化。 | [📄 论&#8288;文](https://arxiv.org/abs/2104.08663) · [💻 代&#8288;码](https://github.com/beir-cellar/beir) | [2,385](https://www.semanticscholar.org/paper/807600ef43073cd9c59d4208ee710e90cf14efa8) |
| [2020-09†](https://arxiv.org/abs/2009.02252) | [KILT](benchmarks/kilt.md) <!-- benchmark-id:kilt --> | 在同一份 Wikipedia 快照上评测多种知识密集任务，同时检查答案和证据来源。 | [📄 论&#8288;文](https://arxiv.org/abs/2009.02252) · [💻 代&#8288;码](https://github.com/facebookresearch/KILT) | [969](https://www.semanticscholar.org/paper/3af229f3da1bd24378fd8d76c88fd393b4464058) |
| [2018-10†](https://aclanthology.org/D18-1259/) | [HotpotQA](benchmarks/hotpotqa.md) <!-- benchmark-id:hotpotqa --> | 从多个 Wikipedia 文档中找证据、组合推理，并标出支撑事实。 | [📄 论&#8288;文](https://aclanthology.org/D18-1259/) | [6,293](https://www.semanticscholar.org/paper/22655979df781d222eaf812b0d325fa9adf11594) |

<!-- TABLE-FIRST:AREA:rag:END -->

[回到顶部](#top)

<a id="benchmark-data"></a><a id="registry-data"></a>
### 🟠 Data Agents · 40

<!-- TABLE-FIRST:AREA:data-agent:START -->

| 时间 | Benchmark | 考察内容 | 资&#8288;料 | 引用数 |
|---|---|---|---|---:|
| [2026-11-10](https://arxiv.org/abs/2611.14765v1) | [SynthCorp](benchmarks/synthcorp.md) <!-- benchmark-id:synthcorp --> | 通过模拟业务事件生成数据库与文档，并借助来源日志核验可执行参考程序，构造可控的数据代理基准。 | [📄 论&#8288;文](https://arxiv.org/abs/2611.14765v1) | [0](https://www.semanticscholar.org/paper/b62e9c47bb960b28c1c728de6334826f9402cf06) |
| [2026-09-04](https://arxiv.org/abs/2609.05776v1) | [DI-Bench (Data Intelligence)](benchmarks/di-bench-data-intelligence.md) <!-- benchmark-id:di-bench-data-intelligence --> | 以可执行标准答案和关联图生成协议，测数据智能体能否把检索到的业务规则正确用于分析计算。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.05776) | [0](https://www.semanticscholar.org/paper/0084cc83e9952d6943a963e780e949f90821bb3f) |
| [2026-09-02](https://arxiv.org/abs/2609.01982) | [StatFormBench](benchmarks/statformbench.md) <!-- benchmark-id:statformbench --> | 在执行分析之前，测统计问题的粗细类别选择、相关变量识别及变量角色分配。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.01982) · [💻 代&#8288;码](https://github.com/THU-CongLab/StatFormBench) · [📦 数&#8288;据](https://huggingface.co/datasets/THU-CongLab/StatFormBench) | [2](https://www.semanticscholar.org/paper/d22cdb6b40b1785f7f59ad63e7d9284244c5f7a2) |
| [2026-08-20](https://arxiv.org/abs/2608.20318) | [AI4AI-Bench](benchmarks/ai4ai-bench.md) <!-- benchmark-id:ai4ai-bench --> | 在冻结的训练仓库中诊断并修改学习算法，通过代理探索、源码交付与从干净状态启动的正式运行隔离成绩。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.20318) · [💻 代&#8288;码](https://github.com/Einsia/AI4AI-Bench) · [📦 数&#8288;据](https://lab.einsia.ai/ai4ai/trajectories/) | [30](https://www.semanticscholar.org/paper/3a779ef95d25521f2859c5710184e96f473a3352) |
| [2026-08-20](https://arxiv.org/abs/2608.19653) | [DeltaML-Bench](benchmarks/deltaml-bench.md) <!-- benchmark-id:deltaml-bench --> | 在真实研究仓库中修复训练管线、迭代机器学习实验、提高论文基线，并检查是否利用评测规则漏洞取巧。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.19653) · [💻 代&#8288;码](https://github.com/AlgorithmicResearchGroup/deltaml-bench-vivaria) | [3](https://www.semanticscholar.org/paper/99baa4801ba4f9018a98382c1d6a154ac66ea6a9) |
| [2026-08-17†](https://arxiv.org/abs/2608.16045) | [Data Exploration Benchmark](benchmarks/data-exploration-benchmark.md) <!-- benchmark-id:data-exploration-benchmark --> | 在下游分析前，构建包含逻辑表、列语义、键关系和质量信号的结构化数据理解产物。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.16045) · [💻 代&#8288;码](https://github.com/coconut0621/walk-before-you-run) | [1](https://www.semanticscholar.org/paper/31ee11d6693100b69dba5b38e1e9d2af00bdca6f) |
| [2026-08-10†](https://arxiv.org/abs/2608.09254) | [WarehouseReliabilityBench](benchmarks/warehouse-reliability-bench.md) <!-- benchmark-id:warehouse-reliability-bench --> | 面对语义歧义、不可回答、模式漂移和对抗输入时，返回业务真值或正确地澄清、弃答、拒答。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.09254) · [💻 代&#8288;码](https://github.com/k-w-lee/query_proof) | [2](https://www.semanticscholar.org/paper/8fa93945e0db5cce9a187f6a902f98708833ad7a) |
| [2026-08†](https://arxiv.org/abs/2608.03451) | [DataSpace](benchmarks/dataspace.md) <!-- benchmark-id:dataspace --> | 在混合数据库、文件、文档和多媒体的工作区中完成可验证分析。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.03451) | [5](https://www.semanticscholar.org/paper/9dc03f271a472e95ebd42d29e414e859a7235cb0) |
| [2026-08†](https://arxiv.org/abs/2608.10366) | [DSAgentBench](benchmarks/dsagentbench.md) <!-- benchmark-id:dsagentbench --> | 使用笔记本、IDE、终端、浏览器和数据库完成完整数据科学工作流。 | [📄 论&#8288;文](https://arxiv.org/abs/2608.10366) · [💻 代&#8288;码](https://github.com/vis-nlp/DSAgentBench) | [1](https://www.semanticscholar.org/paper/17d10be4ee45da17329d978cd9836467338ec0d4) |
| [2026-07-29](https://github.com/Snowflake-Labs/data-eng-bench) | [data-eng-bench](benchmarks/data-eng-bench.md) <!-- benchmark-id:data-eng-bench --> | 面向仓库规模 dbt 转换的可执行数据工程基准，在 DuckDB 与 Snowflake 上做隐藏行级核验。 | [📦 仓&#8288;库](https://github.com/Snowflake-Labs/data-eng-bench) | — |
| [2026-07-09†](https://arxiv.org/abs/2607.08093) | [CausalDS](benchmarks/causalds.md) <!-- benchmark-id:causalds --> | 在可执行数据科学环境中覆盖因果预测、识别、效应估计、反事实、不确定性与弃答。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.08093) · [💻 代&#8288;码](https://github.com/andleb/causalds) | [2](https://www.semanticscholar.org/paper/17ac315d0d108a1d9c08d2491721c2f84932ac5d) |
| [2026-07†](https://arxiv.org/abs/2607.01647) | [AgenticDataBench](benchmarks/agenticdatabench.md) <!-- benchmark-id:agenticdatabench --> | 用细粒度技能分类检查真实数据科学工作流的覆盖情况。 | [📄 论&#8288;文](https://arxiv.org/abs/2607.01647) | [11](https://www.semanticscholar.org/paper/737422a2cb857d6f59da6d51036d7ec14fc73fe6) |
| [2026-06-22†](https://arxiv.org/abs/2606.22977) | [StatABench](benchmarks/statabench.md) <!-- benchmark-id:statabench --> | 同时评估统计知识、工具选择与参数设置，以及开放式建模和报告。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.22977) · [💻 代&#8288;码](https://github.com/youxin01/StatABench) | [2](https://www.semanticscholar.org/paper/237728a651e017c40279683f250603ee1329c8cd) |
| [2026-06-13†](https://arxiv.org/abs/2606.15107) | [IRTS-ToolBench](benchmarks/irts-toolbench.md) <!-- benchmark-id:irts-toolbench --> | 在异步、缺失且采样频率不一的非规则时间序列上选择工具并完成可核验问答。 | [📄 论&#8288;文](https://arxiv.org/abs/2606.15107) · [💻 代&#8288;码](https://github.com/SanhornC/IRTS-ToolBench) | [2](https://www.semanticscholar.org/paper/db7f79b56c8dbb846510867063c07a20bdd29b23) |
| [2026-06](https://www.snowflake.com/en/blog/engineering/hybrid-deep-research-benchmark/) | [HybridDeepResearch](benchmarks/hybrid-deep-research.md) <!-- benchmark-id:hybrid-deep-research --> | 测智能体在 SQL 与网页证据之间传递实体、筛选条件和候选集合时，能否保持约束并完成端到端回答。 | [📄 论&#8288;文](https://arxiv.org/abs/2609.09410) · [💻 代&#8288;码](https://github.com/Snowflake-AI-Research/HybridDeepResearch) · [📦 数&#8288;据](https://huggingface.co/datasets/Snowflake/HybridDeepResearch) | [4](https://www.semanticscholar.org/paper/a4e6a6812edb04784b020292a6fbdf4a4a1e5c8c) |
| [2026-05-04†](https://arxiv.org/abs/2605.02503) | [DataClawBench](benchmarks/dataclawbench.md) <!-- benchmark-id:dataclawbench --> | 在极少先验引导下，自主探索陌生、含噪、跨域金融数据并形成可验证结论。 | [📄 论&#8288;文](https://arxiv.org/abs/2605.02503) · [💻 代&#8288;码](https://github.com/GTML-LAB-sysu/DataClaw) · [📦 数&#8288;据](https://huggingface.co/datasets/GTML-LAB/DataClaw) | [2](https://www.semanticscholar.org/paper/52d44ba95a8044cfb8f1f798c63deabefef06855) |
| [2026-03-12†](https://arxiv.org/abs/2603.12483) | [AgentFuel](benchmarks/agentfuel.md) <!-- benchmark-id:agentfuel --> | 面向具体领域的时序对话智能体功能测试，重点覆盖有状态与事故型查询。 | [📄 论&#8288;文](https://arxiv.org/abs/2603.12483) · [📦 数&#8288;据](https://huggingface.co/datasets/RockfishData/TimeSeriesAgentEvals) | [2](https://www.semanticscholar.org/paper/310cc57e018fec7b41ac9ffa95ef04fe7bea432b) |
| [2026-03-05†](https://arxiv.org/abs/2603.05764) | [TML-Bench](benchmarks/tml-bench.md) <!-- benchmark-id:tml-bench --> | 在固定时间预算和隐藏标签下，产出有效且有竞争力的表格机器学习提交。 | [📄 论&#8288;文](https://arxiv.org/abs/2603.05764) · [💻 代&#8288;码](https://github.com/MykolaPinchuk/TML-bench) | [3](https://www.semanticscholar.org/paper/83d1649c2fb9e8ea0d8d6e2eb4071a6aeceb6163) |
| [2026-03†](https://arxiv.org/abs/2603.20576) | [Data Agent Benchmark (DAB)](benchmarks/data-agent-benchmark.md) <!-- benchmark-id:data-agent-benchmark --> | 跨多个 DBMS 完成数据集成、转换、分析和可执行核验。 | [📄 论&#8288;文](https://arxiv.org/abs/2603.20576) · [💻 代&#8288;码](https://github.com/ucbepic/DataAgentBench) | [22](https://www.semanticscholar.org/paper/69ddb757f0bd296a99c4cb121780873a174a5377) |
| [2026-02-27†](https://arxiv.org/abs/2602.24288) | [DARE-bench](benchmarks/dare-bench.md) <!-- benchmark-id:dare-bench --> | 用可验证真值同时评估机器学习建模效果与对指定数据科学流程的遵循。 | [📄 论&#8288;文](https://arxiv.org/abs/2602.24288) · [💻 代&#8288;码](https://github.com/Snowflake-Labs/dare-bench) | [5](https://www.semanticscholar.org/paper/c3a6d001f6970d3c53c4d7b21a0218e727a38ac9) |
| [2026-01-22†](https://arxiv.org/abs/2601.16344) | [DSGym](benchmarks/dsgym.md) <!-- benchmark-id:dsgym --> | 在统一、隔离、可执行环境中评测经捷径过滤的数据分析、预测与领域任务。 | [📄 论&#8288;文](https://arxiv.org/abs/2601.16344) · [💻 代&#8288;码](https://github.com/fannie1208/DSGym) · [📦 数&#8288;据](https://huggingface.co/DSGym) | [17](https://www.semanticscholar.org/paper/0ec6429df3255e645bfadb7169a2a6baff6865df) |
| [2026-01-20†](https://arxiv.org/abs/2601.13591) | [DSAEval](benchmarks/dsaeval.md) <!-- benchmark-id:dsaeval --> | 在表格、图像与文本数据上进行连续多轮数据科学项目，并综合评价推理、代码和结果。 | [📄 论&#8288;文](https://arxiv.org/abs/2601.13591) · [💻 代&#8288;码](https://github.com/AMA-CMFAI/DSAEval) | [10](https://www.semanticscholar.org/paper/4085251a5d889f7673af3bcfe0df3d35d462bbe3) |
| [2025-12†](https://arxiv.org/abs/2512.04324) | [DAComp](benchmarks/dacomp.md) <!-- benchmark-id:dacomp --> | 代码仓库级数据工程和开放式数据分析。 | [📄 论&#8288;文](https://arxiv.org/abs/2512.04324) · [💻 代&#8288;码](https://github.com/ByteDance-Seed/DAComp) | [23](https://www.semanticscholar.org/paper/3225bcfaed8f408d32912f1bf143bbb7fb238f3e) |
| [2025-11-30†](https://arxiv.org/abs/2602.02039) | [DDR-Bench](benchmarks/ddr-bench.md) <!-- benchmark-id:ddr-bench --> | 只给实体和数据库元数据，要求智能体自主设定目标、探索、形成假设并发现可核验洞见。 | [📄 论&#8288;文](https://arxiv.org/abs/2602.02039) · [💻 代&#8288;码](https://github.com/thinkwee/DDR_Bench) · [📦 数&#8288;据](https://huggingface.co/collections/thinkwee/ddrbench) | [6](https://www.semanticscholar.org/paper/20866ffa5645166cb9b7a1d9688ca816d6d15f51) |
| [2025-10-18†](https://arxiv.org/abs/2603.19005) | [AgentDS](benchmarks/agentds.md) <!-- benchmark-id:agentds --> | 在六个行业的领域预测任务上比较纯 AI 与人机协作方案。 | [📄 论&#8288;文](https://arxiv.org/abs/2603.19005) · [📦 数&#8288;据](https://huggingface.co/datasets/lainmn/AgentDS) · [🌐 项&#8288;目](https://agentds.org/) | [9](https://www.semanticscholar.org/paper/c8677d78a6989da7c8fc3166083c979ece5d4cda) |
| [2025-09†](https://arxiv.org/abs/2509.02473) | [FDABench](benchmarks/fdabench.md) <!-- benchmark-id:fdabench --> | 在结构化数据、非结构化材料、网页和多模态来源上完成多源分析。 | [📄 论&#8288;文](https://arxiv.org/abs/2509.02473) · [💻 代&#8288;码](https://github.com/fdabench/FDAbench) | [20](https://www.semanticscholar.org/paper/61f18d20ee4050500319ae16ca35257385195f08) |
| [2025-06-30†](https://arxiv.org/abs/2506.23719) | [DABstep](benchmarks/dabstep.md) <!-- benchmark-id:dabstep --> | 结合交易数据、业务文档与领域规则完成多步金融分析。 | [📄 论&#8288;文](https://arxiv.org/abs/2506.23719) · [📦 数&#8288;据](https://huggingface.co/datasets/adyen/DABstep) · [🏆 榜&#8288;单](https://huggingface.co/spaces/adyen/DABstep) | [59](https://www.semanticscholar.org/paper/7706de6db48c21e19895fb2907359aeb2c450476) |
| [2025-06-06†](https://arxiv.org/abs/2506.06541) | [KramaBench](benchmarks/kramabench.md) <!-- benchmark-id:kramabench --> | 在杂乱异构数据湖上完成发现、清洗、整合、分析与建模的端到端管线。 | [📄 论&#8288;文](https://arxiv.org/abs/2506.06541) · [💻 代&#8288;码](https://github.com/mitdbg/Kramabench) · [📦 数&#8288;据](https://huggingface.co/datasets/eugenie-y/KramaBench) · [🌐 项&#8288;目](https://kramabench.org/) | [60](https://www.semanticscholar.org/paper/80ef8f88487dadb5573e16af7d75fec35695955b) |
| [2025-05-28†](https://github.com/bird-bench/livesqlbench) | [LiveSQLBench](benchmarks/livesqlbench.md) <!-- benchmark-id:livesqlbench --> | 在持续演化的工业数据库与分层知识库上执行查询和管理类 SQL，并适应业务规则漂移。 | [💻 代&#8288;码](https://github.com/bird-bench/livesqlbench) · [🌐 项&#8288;目](https://livesqlbench.ai/) | — |
| [2025-05-12](https://arxiv.org/abs/2505.07782) | [MLE-Dojo](benchmarks/mle-dojo.md) <!-- benchmark-id:mle-dojo --> | 在 Gym 风格环境中，利用代码执行、错误和 HumanRank 反馈迭代机器学习工程任务。 | [📄 论&#8288;文](https://arxiv.org/abs/2505.07782) · [💻 代&#8288;码](https://github.com/MLE-Dojo/MLE-Dojo) | [43](https://www.semanticscholar.org/paper/13b3a820b0d8cf00d20ce647761e736db5c9876c) |
| [2025-02†](https://arxiv.org/abs/2502.13897) | [DataSciBench](benchmarks/datascibench.md) <!-- benchmark-id:datascibench --> | 覆盖多类数据科学任务，并为不同任务配置程序化指标和人工核验答案。 | [📄 论&#8288;文](https://arxiv.org/abs/2502.13897) · [💻 代&#8288;码](https://github.com/THUDM/DataSciBench) | [80](https://www.semanticscholar.org/paper/c4c9f7a2e76a1edfb4ab39eb78b99ff72763111c) |
| [2024-11†](https://arxiv.org/abs/2411.07763) | [Spider 2.0](benchmarks/spider-2.md) <!-- benchmark-id:spider-2 --> | 在大规模数据库模式、多种 SQL 方言、元数据、代码库和云数据库中完成企业 SQL 工作流。 | [📄 论&#8288;文](https://arxiv.org/abs/2411.07763) | [425](https://www.semanticscholar.org/paper/ab649ecce8e85a7ac00e1cce9c1e4b605c1d8d0a) |
| [2024-10-09](https://arxiv.org/abs/2410.07095) | [MLE-bench](benchmarks/mle-bench.md) <!-- benchmark-id:mle-bench --> | 在重建的 Kaggle 环境中从零完成端到端机器学习工程，并按历史私榜的奖牌门槛评分。 | [📄 论&#8288;文](https://arxiv.org/abs/2410.07095) · [💻 代&#8288;码](https://github.com/openai/mle-bench) | [669](https://www.semanticscholar.org/paper/7c44b7fdcec2e517799f6c54f6ba42bf1a89d2e6) |
| [2024-10†](https://arxiv.org/abs/2410.07331) | [DA-Code](benchmarks/da-code.md) <!-- benchmark-id:da-code --> | 在真实数据上完成数据整理、EDA、机器学习规划和可执行代码生成。 | [📄 论&#8288;文](https://aclanthology.org/2024.emnlp-main.748/) · [💻 代&#8288;码](https://github.com/yiyihum/dabench) | [80](https://www.semanticscholar.org/paper/0e28243cc36df0dfa857770e5a0a560275b225bf) |
| [2024-07†](https://arxiv.org/abs/2407.06423) | [InsightBench](benchmarks/insightbench.md) <!-- benchmark-id:insightbench --> | 从提出问题、探索性分析到形成洞见和行动建议的业务分析。 | [📄 论&#8288;文](https://arxiv.org/abs/2407.06423) · [💻 代&#8288;码](https://github.com/ServiceNow/insight-bench) | [43](https://www.semanticscholar.org/paper/739526c3ba9536953b65373d66d3469138e227ef) |
| [2023-10†](https://arxiv.org/abs/2310.03302) | [MLAgentBench](benchmarks/mlagentbench.md) <!-- benchmark-id:mlagentbench --> | 反复设计、运行、检查并改进机器学习实验。 | [📄 论&#8288;文](https://arxiv.org/abs/2310.03302) · [💻 代&#8288;码](https://github.com/snap-stanford/MLAgentBench) | [496](https://www.semanticscholar.org/paper/b8ee0b5322382807e687c95cc87b059d3f348495) |
| [2023-05†](https://arxiv.org/abs/2305.03111) | [BIRD](benchmarks/bird.md) <!-- benchmark-id:bird --> | 处理大型真实数据库中的脏值、外部知识、复杂 SQL 和执行效率。 | [📄 论&#8288;文](https://arxiv.org/abs/2305.03111) | [1,464](https://www.semanticscholar.org/paper/8f831f341e959955a495730d81996e62c57cc0bd) |
| [2022-11†](https://arxiv.org/abs/2211.11501) | [DS-1000](benchmarks/ds-1000.md) <!-- benchmark-id:ds-1000 --> | 使用七类 Python 数据科学库生成代码，并通过执行检查正确性。 | [📄 论&#8288;文](https://arxiv.org/abs/2211.11501) | [691](https://www.semanticscholar.org/paper/8a4fc5f00cd4aca61e148e46a2125c3a406719f1) |
| [2018-10†](https://aclanthology.org/D18-1425/) | [Spider](benchmarks/spider.md) <!-- benchmark-id:spider --> | 在未见过的数据库模式上生成复杂的多表 SQL，并测试跨领域泛化。 | [📄 论&#8288;文](https://aclanthology.org/D18-1425/) | [2,500](https://www.semanticscholar.org/paper/8e773b1840b894603c06b677a0f15ebcf0f26378) |
| [2017-08†](https://arxiv.org/abs/1709.00103) | [WikiSQL](benchmarks/wikisql.md) <!-- benchmark-id:wikisql --> | 根据自然语言问题，在单个 Wikipedia 表格上生成可执行 SQL。 | [📄 论&#8288;文](https://arxiv.org/abs/1709.00103) | [1,771](https://www.semanticscholar.org/paper/cbd569036fc72ae7ff747350b91816440282596b) |

<!-- TABLE-FIRST:AREA:data-agent:END -->

[回到顶部](#top)

<a id="reading-paths"></a>
## 选评测与深入阅读

> [!NOTE]
> 以下页面与图表为辅助阅读与检索工具，不是基准质量排名；正式实验仍需核对任务、模型、工具、预算和判分协议。

### 成绩演进：首发基线 → 已记录最佳

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/progress-dumbbell-zh-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/progress-dumbbell-zh-light.svg" />
  <img alt="Agent Benchmark Radar 核心基准首发基线与已记录最佳成绩演进哑铃图" src="assets/progress-dumbbell-zh-light.svg" width="100%" />
</picture>

### 跨基准论文方法与框架采用广度

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/method-adoption-zh-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/method-adoption-zh-light.svg" />
  <img alt="Agent Benchmark Radar 跨基准论文方法与框架覆盖广度图谱" src="assets/method-adoption-zh-light.svg" width="100%" />
</picture>

### 验证方式与评测环境多维覆盖矩阵

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/taxonomy-matrix-zh-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/taxonomy-matrix-zh-light.svg" />
  <img alt="Agent Benchmark Radar 评测验证方式与评测环境多维覆盖矩阵" src="assets/taxonomy-matrix-zh-light.svg" width="100%" />
</picture>

<a id="evaluation-recipes"></a><a id="recipe-memory"></a><a id="recipe-rag"></a><a id="recipe-data"></a>
<a id="frontier-signals"></a><a id="frontier"></a><a id="changes"></a><a id="evolution"></a><a id="evaluation-frontiers"></a>
<a id="result-snapshots"></a>
<a id="library"></a>

| 阅读与导出入口 | 覆盖范围 | 说明 |
|---|---|---|
| [**模型 × 基准 SOTA 矩阵**](matrix/model-x-benchmark.zh-CN.md) | 80 基准 × 8 模型族 · 102 独立模型 | 按三领域展开完整模型家族 SOTA 矩阵与单模型评测覆盖排行，每格直达原论文出处 |
| [**论文方法采用与进展图谱**](matrix/method-adoption.zh-CN.md) | 150 基准 · 1247 条成绩 · 383 种方法 | 追踪跨基准论文方法覆盖广度，以及全部 150 个基准的首发基线、最佳记录与独立图表 |
| [**零构建交互式评测看板**](explorer/README.md) | 本地 / GitHub Pages 零依赖 Web 看板 | 即时多维搜索筛选、交互式 SOTA 热力矩阵、单基准柱状图可视化与详情抽屉 |
| [**按研究问题选评测**](library/evaluation-recipes.md) | 15 个评测组合 | 按研究主张给出 Core 与 Complement 组合、适用边界及下一步验证 |
| [**多维标签与可执行索引**](library/by-facet.md) | 131 项已标注 · 24 项开源可执行 | 按验证方式、评测环境、评测目标与领域能力交叉检索 |
| [**研究空缺、前沿迁移与谱系**](docs/opportunities.md) | 6 项空缺 · 3 项迁移 · 3 领域谱系 | 梳理尚未被充分评测的问题坐标、结构性变化与演进脉络 |
| [**编辑阅读指南与能力地图**](docs/reading-guide.md) | 3 幅领域能力图 | 编辑观察与能力演进地图，与原始基准表分开阅读 |
| [**结构化结果来源索引**](library/results.md) | 150 个基准 | 查看各基准结构化轨道、核验日期与原始 JSON，不在首页混排分数 |
| [**周期研究摘要**](digests/README.md) | 周度与月度归档 | 按入库时间闭环的周期综合摘要，追踪评价对象变化 |
| [**完整 Library**](library/README.md) | 全部 153 项 | 完整时间线与三领域演进归档索引 |
| **机器可读导出** | [BibTeX](exports/benchmarks.bib) · [CSV](exports/benchmarks.csv) · [llms.txt](llms.txt) | 面向论文引用、表格分析与 LLM 检索的标准导出格式 |

**Research Radar 姊妹库（专题方法）：** [Agent Memory](https://github.com/H20Zhang/Agent-Memory-Radar#field-map) · [Agentic RAG](https://github.com/H20Zhang/Agentic-RAG-Radar#field-map) · [Data Agent](https://github.com/H20Zhang/Data-Agent-Radar#field-map)

---

README 现为主阅读入口；独立网站已停用。 [收录规则](CURATION.md) · [日期与证据规范](SCHEMA.md) · [贡献指南](CONTRIBUTING.md) · [维护说明](docs/README_PUBLICATION.md)

[回到顶部](#top)
