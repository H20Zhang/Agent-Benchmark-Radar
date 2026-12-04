# StreamDR

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-11-30` · [原始来源](https://arxiv.org/abs/2611.41405v1)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](streamdr.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/streamdr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 在 522 段实时因果视频流与 1,029 个触发点上评测结合外部网页与以图搜图的流式深度研究，同时考核回答正确性与触发时机。 |
| **评测维度** | `迭代式搜索` · `实时与变化语料` · `多模态检索` · `网页与实时搜索` · `多模态与 GUI` · `回答质量` · `轨迹质量` · `效率与成本` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.41405v1) · [💻 代码](https://github.com/DuowenC/StreamDR) · [📊 结构化结果 JSON](../data/results/streamdr.json) · [📚 引用 0](https://www.semanticscholar.org/paper/519338a1f391c9b6342386b0bacee93eb7663764) |
| **相关评测** | [CruxSearch](cruxsearch.md) · [InSite-Bench](insite-bench.md) · [MERRIN](merrin.md) · [MC-Search](mc-search.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/streamdr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/streamdr-light.svg" />
  <img alt="StreamDR 主轨道成绩对比图（Overall Accuracy (%)）" src="../assets/charts/streamdr-light.svg" width="100%" />
</picture>

<sub>Overall Accuracy (%) · 10 条已记录结果 · 8 个骨干模型 · 已记录最佳：50.3%（StreamDR-Live / Qwen3.8-Omni-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/streamdr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文流式深度研究任务定义、四类时序场景与工具合约、主结果表 3–5 及附录 A 统计，并核对官方仓库链接；未复现实验。

[arXiv:2611.41405v1](https://arxiv.org/html/2611.41405v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

StreamDR 是面向**实时流式视频深度研究**的多模态代理评测基准，包含 522 段人工标注视频与 1,029 个触发点，要求模型在持续观看视频流的同时决定“何时沉默、何时调用外部搜索工具、何时给出回答”。

- **测量对象与构造**：按提问时刻与证据出现时刻的因果关系，构建四类场景（七个子任务 + 不可回答）：（1）**Backward Grounding**（ENR/APR/STG：定位过去实体、动作或易忽略区域再检索外部知识）；（2）**Forward Triggering**（STT/CMO：在未来画面满足常驻指令时单次或持续主动触发）；（3）**Cross-Time Tracking**（DFR/CTC：待后续线索充分后或结合历史流追踪新目标）；（4）**Unanswerable**（识别即便深度检索仍证据不足的请求）。
- **相比既有基准**：相比离线多模态深度研究基准（VideoDR、VideoDR-Bench）或仅在视频内作答的流式视频基准（StreamingBench、OVO-Bench），StreamDR 首次把**因果实时流**、**主动多次触发**、**外部网络深度检索**与**工具调用时机**放进同一评测协议；作者同时提出的 `StreamDR-Live`（观察者持续看流 + 后台研究代理异步检索）为配套方法而非基准本体。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

所有受测系统共享 6 个研究工具与帧级交互合约，但闭源 API 模型与开源流式模型在实时推理延迟约束上并不等价。

- **评测协议与控制**：统一提供 6 项函数调用工具——`text_search`（Google 网页搜索）、`reverse_image_search`（Google Lens 以图搜图）、`web_fetch`、`ocr`、`crop` 与 `recall_frames`；单次检索上限为 10 次工具调用、6 次回复与约 60 秒窗口。评测记录每个触发点的正确率、深度研究触发率（DR）、触发/检索延迟（`L_trig` / `L_res`）以及误报率（FA）。
- **时序与延迟边界**：表 3 中闭源模型（`GPT-6-Luna †`、`Qwen3.8-Omni-Flash †`）运行于理想化去延迟模式（忽略推理耗时），而开源模型（`Qwen3.8-27B` 及 5 个原生流式视频模型）均按真实时间约束运行，跨组比较时须分开解读。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：StreamDR 全部 522 段流式视频、1,029 个触发点的综合准确率（Overall Accuracy，%，同时考核回答正确性与触发时机）；带 † 的闭源模型未计入推理延迟，其余开源模型均实时运行。

| 方法 / 模型 | 类别 | Overall (%) | Unans. (%) |
|---|---|---|---|
| StreamDR-Live · Qwen3.8-Omni-Flash † | StreamDR-Live（去延迟） | 50.3 | 89.6 |
| Turn-based MLLM · GPT-6-Luna † | 回合制 MLLM（去延迟） | 44.6 | 93.1 |
| Turn-based MLLM · Qwen3.8-Omni-Flash † | 回合制 MLLM（去延迟） | 43.0 | 58.3 |
| StreamDR-Live · Qwen3.8-27B | StreamDR-Live（实时） | 34.0 | 57.6 |
| Turn-based MLLM · Qwen3.8-27B | 回合制 MLLM（实时） | 30.6 | 63.2 |
| Streaming · JoyAI-VL-Interaction (8B) | 原生流式模型（实时） | 11.0 | 25.0 |
| Streaming · AURA (8B) | 原生流式模型（实时） | 9.5 | 8.3 |
| Streaming · MiniCPM-o 4.5 (9B) | 原生流式模型（实时） | 9.3 | 25.0 |
| Streaming · OneStreamer-4B | 原生流式模型（实时） | 5.1 | 0.0 |
| Streaming · MMDuet2 (3B) | 原生流式模型（实时） | 4.4 | 4.2 |

原生流式视频模型整体得分仅 4.4%–11.0%，且表 4 显示其几乎从不调用外部深度检索（DR 触发率多为 0.0%–1.4%）；即便采用配套的 `StreamDR-Live` 异步架构并放宽推理延迟，最高分 `Qwen3.8-Omni-Flash †` 也仅达 50.3%（实时开源最高 `StreamDR-Live · Qwen3.8-27B` 为 34.0%），且消融实验（表 5）显示去掉视频输入后 `Qwen3.8-27B` 骤降至 2.9%，证实任务强依赖实时视觉与外部搜索的联合推理。

[arXiv:2611.41405v1](https://arxiv.org/html/2611.41405v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

实时网页搜索漂移、闭源去延迟口径与作者同源脚手架是解读 StreamDR 成绩的主要限制。

- **边界与混杂**：评测依赖实时 Google / Google Lens 检索，随时间推移外部网页变化可能引入复现漂移；闭源模型（†）忽略推理延迟而开源模型受实时帧率限制，二者并非严格同预算对照；此外 `StreamDR-Live` 由基准作者同步设计，需区分基准本身与配套架构收益。
- **未覆盖缺口与下一步**：当前原生流式模型（3B–9B）与回合制旗舰模型在参数规模和工具调用训练上差距悬殊；下一步应在同等真实延迟约束与可快照检索后端下对比更大规模原生流式模型及第三方异步代理框架，同时报告准确率–误报率（FA）帕累托前沿。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.41405v1](https://arxiv.org/html/2611.41405v1) · [Official repository](https://github.com/DuowenC/StreamDR)
