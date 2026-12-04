# OmniMemBench：可扩展全模态长程智能体记忆基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2611.41580v1)<br>
> **NaiveRAG (caption) / Gemini-3-Flash — 128K Pipeline Overall (0–1): 0.606** (103角色全集流水线最佳)；**Gemini-3.1-Pro — 128K Omni Track Overall (0–1): 0.750** (57角色全上下文最佳)<br>
> <sub>表2（103角色、2,719题，128K 层级，13组 RAG/记忆/滑动窗口配置，Qwen3.5-35B-A3B 建库、Gemini-3-Flash 答题、GLM-5.2 裁判）与表4（57角色、1,453题全模态长上下文轨道）。<em>对话由 Gemini 家族合成，且 GLM-5.2 同时充当答案与检索裁判，跨轨道分母不同（103 vs 57角色）不可混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](omnimembench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/omnimembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 在交错文本、图像、音频与视频的多会话对话中评测全模态长程记忆，支持 128K 至 1M 固定证据长度扩展，并以线索覆盖率（CC）与条目相关性（ER）解耦检索与作答误差。 |
| **评测维度** | `长期召回` · `状态更新` · `多模态记忆` · `对话与长期历史` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `检索质量` · `效率与成本` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.41580v1) · [💻 代码](https://github.com/jshmshijh/OmniMemBench) · [📦 数据](https://huggingface.co/datasets/jshmsjh/OmniMemBench) · [📊 结构化结果 JSON](../data/results/omnimembench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/c5a8f9fc09c1a73a467b397e8d5a660ddafe0629) |
| **相关评测** | [LongMemEval-V2](longmemeval-v2.md) · [AstroMemBench](astromembench.md) · [MEMLENS](memlens.md) · [R²-MobileMemory](r2-mobilememory.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/omnimembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/omnimembench-light.svg" />
  <img alt="OmniMemBench 主轨道成绩对比图（Overall score (0–1)）" src="../assets/charts/omnimembench-light.svg" width="100%" />
</picture>

<sub>Overall score (0–1) · 19 条已记录结果 · 4 个骨干模型 · 已记录最佳：0.606（NaiveRAG c / Gemini 3 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/omnimembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文构造流程、防文本泄漏过滤规则、线索覆盖率/条目相关性评测协议、主实验与扩展/效率实验（表 1–10 及附录 B–H），并核验官方 GitHub 代码库与 HuggingFace 数据集可访问；未复现实验，也未人工抽检全部多模态素材。

[arXiv:2611.41580v1](https://arxiv.org/html/2611.41580v1) · [Official code](https://github.com/jshmshijh/OmniMemBench) · [Official dataset](https://huggingface.co/datasets/jshmsjh/OmniMemBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

OmniMemBench 将长程智能体记忆的测量对象扩展至文本、图像、音频与视频四模态交错的多会话交互，并把“是否真正依赖多模态感知”“检索是否覆盖证据线索”与“长度扩至 1M 时的退化曲线”纳入统一可验证协议。

- **四模态交错规模与可控上下文扩展**：基准整合 10 个公开多模态数据集构建 103 位角色、4,106 个会话、41,198 轮对话（其中 8,487 轮含媒体文件，占 20.6%，涉及 2,533 个唯一证据媒体），涵盖单跳（SH）、多跳（MH）、时序（TR）、因果（CR）、对抗假前提（ADV）、拒答（REF）、知识更新（UPD）与跨会话总结（SUM）8 类任务，平均每题 3.96 跳、跨 3.39 个会话。总计 6,655 题分布在 4 个长度层级：128K 全集（103 角色、2,719 题，均值 138K token），以及 51 角色子集通过注入无关干扰会话在保持证据与答案不变下扩展至 256K、512K 与 1M（均值 959K token，证据占比由 57.7% 降至 8.9%，各 1,312 题）。
- **防泄漏校验与跨范式检索诊断**：构造阶段通过文本防泄漏过滤剔除仅凭纯文本即可推理出的题目；表 8 去媒体消融显示，去掉媒体后 `Gemini-3.1-Pro` 的 Core-5 均分从 0.754 骤降至 0.122，验证了感知不可替代性。评测除端到端答案得分外，引入基于内容而非条目 ID 的双检索指标——线索覆盖率（Clue Coverage, CC）与条目相关性（Entry Relevance, ER），使分块 RAG 与改写型记忆系统可在同一标尺下诊断检索召回与精度。
- **相比既有基准的演化**：相比纯文本的 LongMemEval、MemoryAgentBench、BEAM，以及仅覆及图文且不含可控长度扩展的 LoCoMo、Mem-Gallery，OmniMemBench 首次同时打通音视频+图像+文本四模态、防文本泄漏校验、128K–1M 固定证据扩展以及跨范式内容级检索归因。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测将流水线对比轨道与全上下文全模态轨道分离，固定共享骨干、检索深度与裁判模型。

- **主流水线轨道（128K 全集，表 2）**：在 103 角色、2,719 题上比较 9 种方法共 13 组配置，覆盖滑动窗口（SlidingWin）、RAG（NaiveRAG、MM-RAG、UniversalRAG）与记忆系统（AUGUSTUS、NeuralGraph、AMem、Mem0、GenerativeAgents）；支持原生多模态的 4 种方法分别测试字幕转写模式（`c`）与原始多模态嵌入模式（`r`）。凡建库需 LLM 的方法统一采用 `Qwen3.5-35B-A3B`，所有流水线统一使用 `Gemini-3-Flash` 答题、固定检索 `K=10` 条，并以 `GLM-5.2` 统一裁判答案与 CC/ER 指标。
- **全模态长上下文轨道（57 角色，表 4）与辅助验证**：在 57 角色、1,453 题子集上将原生支持音视频图像的 128K 全上下文模型（Gemini-3.1-Pro、Gemini-3-Flash、Qwen3.5-Omni-Plus、Qwen3.5-Omni-Flash）直接喂入原始媒体，与字幕模式 NaiveRAG/AUGUSTUS 对照；另有跨生成器稳健性检验（GPT-5.5 重生成 397 题，表 7）及人工一致性校验（附录 D.5）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：128K 层级全集（103 角色、2,719 题）上 13 组流水线配置的 GLM-5.2 评判分数（0–1）；建库骨干固定为 Qwen3.5-35B-A3B，答题骨干固定为 Gemini-3-Flash，检索深度 K=10；c 为字幕转写模式，r 为原始多模态嵌入模式。

| 配置 | SH | MH | TR | CR | ADV | REF | UPD | SUM | Overall |
|---|---|---|---|---|---|---|---|---|---|
| NaiveRAG c | 0.976 | 0.566 | 0.536 | 0.670 | 0.939 | 0.488 | 0.419 | 0.210 | 0.606 |
| MM-RAG c | 0.971 | 0.559 | 0.548 | 0.675 | 0.937 | 0.439 | 0.428 | 0.202 | 0.603 |
| UniversalRAG c | 0.944 | 0.289 | 0.467 | 0.450 | 0.867 | 0.794 | 0.479 | 0.211 | 0.528 |
| AUGUSTUS c | 0.959 | 0.336 | 0.519 | 0.587 | 0.922 | 0.536 | 0.254 | 0.162 | 0.520 |
| MM-RAG r | 0.706 | 0.309 | 0.481 | 0.576 | 0.882 | 0.530 | 0.246 | 0.192 | 0.476 |
| UniversalRAG r | 0.722 | 0.243 | 0.437 | 0.438 | 0.808 | 0.797 | 0.370 | 0.201 | 0.466 |
| AUGUSTUS r | 0.723 | 0.294 | 0.468 | 0.539 | 0.852 | 0.620 | 0.228 | 0.153 | 0.464 |
| NeuralGraph c | 0.946 | 0.230 | 0.396 | 0.481 | 0.876 | 0.642 | 0.153 | 0.126 | 0.452 |
| AMem c | 0.751 | 0.225 | 0.404 | 0.550 | 0.886 | 0.539 | 0.169 | 0.158 | 0.438 |
| NeuralGraph r | 0.649 | 0.163 | 0.388 | 0.418 | 0.767 | 0.700 | 0.088 | 0.123 | 0.376 |
| Mem0 c | 0.175 | 0.098 | 0.414 | 0.345 | 0.573 | 0.767 | 0.062 | 0.071 | 0.273 |
| Gen.Agents c | 0.178 | 0.019 | 0.181 | 0.269 | 0.863 | 0.930 | 0.049 | 0.041 | 0.259 |
| SlidingWin c | 0.078 | 0.010 | 0.128 | 0.176 | 0.761 | 0.958 | 0.015 | 0.025 | 0.210 |

来源：[表 2；表 3、表 4、表 8 与图 3](https://arxiv.org/html/2611.41580v1)。

- **结果支持的核心结论**：在 128K 全集流水线评测中，最简字幕检索 `NaiveRAG c`（0.606，单场景耗时 221s）与 `MM-RAG c`（0.603）显著超过全部专用结构化记忆系统（最佳记忆方法 `AUGUSTUS c` 0.520，`AMem c` 0.438 且耗时 4,548s，`Mem0 c` 0.273 且耗时 1,948s）。在 4 种同时支持字幕与原始嵌入的方法上，字幕转写模式全部稳定胜出原始嵌入（如 `MM-RAG` 0.603 vs 0.476）。在 57 角色全模态轨道（表 4），原生全上下文 `Gemini-3.1-Pro` 达 0.750，在 SUM（0.642 vs 0.205）与 UPD（0.607 vs 0.310）上大幅领先 `NaiveRAG c`（0.594），但精确单跳检索（SH）仍落后于 `NaiveRAG c`（0.816 vs 0.980）。
- **检索归因与长度扩展现象**：表 3 显示 `NaiveRAG c` 的高分主要来自最高线索覆盖率（CC 0.769），而 `AMem c` 虽有最高条目相关性（ER 0.451）但 QA 仅 0.438，印证单一检索维度不足以决定最终得分；从 128K 扩至 1M 时，`NaiveRAG c` 与 `MM-RAG c` 仅下降 0.017 与 0.016，保持各层级领先。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数反映的是合成四模态多会话语料上的离线端到端 QA 表现，不能直接分离为纯记忆模块能力，也不能完全排除生成模型家族偏好与裁判偏差。

- **边界与混杂因素**：第一，对话与候选问题由 Gemini 家族模型生成，而表 4 表现最高的恰好也是 Gemini 全上下文模型；尽管表 7 用 GPT-5.5 重生成 397 题仍保持范式排序，仍无法彻底排除家族风格偏好；第二，所有答案与检索诊断指标均依赖单一 LLM 裁判 `GLM-5.2`，人工抽检仅覆盖样本子集；第三，视频仅占媒体素材的 10.5%，上下文上限止步于 1M token，且全模态长上下文轨道仅涵盖在 128K 原生支持音视频图像的 4 个模型（57 角色子集）；第四，防泄漏过滤仅用单一纯文本模型，可能误删部分依赖高层多模态推理但恰好留有文本线索的有效问题。
- **未覆盖缺口与下一步控制**：下一阶段应提高长视频与真实非合成多模态交互比例，引入跨模型家族多裁判校验以消除单裁判偏差，并设计“紧凑索引+按需回读原始媒体”的受控对比实验，同时将评测延伸至带工具执行后果的多模态智能体闭环任务。
<!-- EVIDENCE:limitations:END -->
