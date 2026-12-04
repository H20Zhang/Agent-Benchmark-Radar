# CruxSearch

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.02042v2)<br>
> **Claude-Opus-5.5 — Overall Accuracy: 62.78%** (全部 19 模型最高（140/223，均值 32.7 轮）)；**Kimi-k3 — Overall Accuracy: 51.12%** (开源权重最高（Reduction 达 69.81%）)<br>
> <sub>表2：CruxSearch 全部 223 道多模态搜索任务（C=59、R=53、U=94、X=17），统一 50 轮 5 工具 ReAct 接口与 DeepSeek-v4.1-Flash 温度 0 评审；覆盖 19 个闭源与开源模型。<em>依赖实时网页与以图搜图后端且单用 DeepSeek-v4.1-Flash 评审；X-View Closure 仅含 17 题，且不同模型默认推理预算并不相同。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](cruxsearch.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/cruxsearch.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 通过四类需中间推理驱动检索的任务（纠错、约束缩减、线索统一、跨视角闭合）在 223 道专家核验题上评测多模态代理的推理在环开放网页搜索能力。 |
| **评测维度** | `推理密集检索` · `迭代式搜索` · `多模态检索` · `网页与实时搜索` · `多模态与 GUI` · `回答质量` · `轨迹质量` · `效率与成本` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.02042v2) · [💻 代码](https://github.com/cruxsearch/CruxSearch) · [📦 数据](https://huggingface.co/datasets/sunminhao/CruxSearch) · [📊 结构化结果 JSON](../data/results/cruxsearch.json) · [📚 引用 0](https://www.semanticscholar.org/paper/e38fad829b5b7870c7bf92bb497bc812c9b7e6bc) |
| **相关评测** | [StreamDR](streamdr.md) · [MC-Search](mc-search.md) · [InSite-Bench](insite-bench.md) · [MERRIN](merrin.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cruxsearch-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cruxsearch-light.svg" />
  <img alt="CruxSearch 主轨道成绩对比图（Overall Accuracy (%)）" src="../assets/charts/cruxsearch-light.svg" width="100%" />
</picture>

<sub>Overall Accuracy (%) · 19 条已记录结果 · 19 个骨干模型 · 已记录最佳：62.78%（ReAct Multimodal Search / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/cruxsearch.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文四类推理搜索任务构造、人工核验流程、实验设置 5.1、主结果表 2、推理预算分析表 4 及附录 S1–S4，并核对 GitHub 仓库与 Hugging Face 数据集链接；未复现实验。

[arXiv:2612.02042v2](https://arxiv.org/html/2612.02042v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CruxSearch 针对既有视觉搜索基准中“图像仅作表层入口、无需深层中间推理即可解答”的问题，以**推理在环多模态代理搜索（Reasoning-in-the-Loop Multimodal Agentic Search）**为核心测量对象，构建了覆盖 8 个领域分组的 223 道专家核验任务。

- **测量对象与构造**：任务划分为四个围绕中间推理枢纽（crux）设计的家族——（1）**Correction（C，59 题）**：通过开放网页核查识别并纠正图像中的事实性篡改并输出四元组；（2）**Reduction（R，53 题）**：结合视觉约束逐步排除候选集合；（3）**Clue Unification（U，94 题）**：把两张独立输入图像中的线索经共享实体或事件桥接统一；（4）**X-View Closure（X，17 题）**：在互补视角间完成空间或视觉对应闭合。
- **相比既有基准**：相比 MMSearch-Plus、BrowseComp-V3 与 VisBrowse-Bench，CruxSearch 对推理预算表现出最陡峭的敏感度（表 4 显示 Qwen3.8-Max 从 4k 增至 256k 思考预算准确率提升 +15.70 pp，而 MMSearch-Plus 仅 +0.32 pp、BrowseComp-V3 仅 +3.00 pp），证明其真正测到的是中间推断驱动的跨模态搜证而非单次反搜。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

全部 19 个闭源与开源模型在统一 50 轮 ReAct 多模态接口下运行，便于横向对比，但默认思考预算与轮次消耗存在明显差异。

- **评测协议与控制**：共享五项工具——网页搜索、网页抓取与摘要、文搜图、以图搜图与区域裁剪（单次工具返回最多 10 图、长边缩放至 1,024 px、上下文上限 262,144 tokens、最多 3 次执行重试）。所有答案由 DeepSeek-v4.1-Flash（温度 0）按全任务数作分母判定：C 类核验四元组，R/U/X 类核验语义等价。
- **比较边界**：表 2 中 19 个模型的平均轮次从 GPT-5.6-sol 的 13.7 轮到 Claude-Haiku-5.5 的 47.4 轮跨度超过三倍，且表 4 表明同一模型在不同推理档位下准确率可相差 6.28–15.70 pp；因此主表反映各模型默认前沿配置下的系统表现，而非等 token 成本排序。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：CruxSearch 全部 223 道任务（Correction 59、Reduction 53、Clue Unification 94、X-View Closure 17），统一 50 轮 ReAct 多模态搜索接口（网页检索、网页抓取摘要、文搜图、以图搜图、图像裁剪，262,144 token 上下文上限），由 DeepSeek-v4.1-Flash（温度 0）评审；指标为整体准确率（Overall Acc, %）与均值轮数（Turn）。

| 模型 | 类型 | Overall Acc (%) | Turn | Correction (%) | Reduction (%) | Unification (%) | X-View (%) |
|---|---|---|---|---|---|---|---|
| Claude-Opus-5.5 | 闭源 | 62.78 | 32.7 | 52.54 | 66.04 | 67.02 | 64.71 |
| GPT-6.1-sol | 闭源 | 61.88 | 19.7 | 47.46 | 62.26 | 71.28 | 58.82 |
| GPT-6-sol | 闭源 | 52.91 | 17.7 | 32.20 | 52.83 | 69.15 | 35.29 |
| Kimi-k3 | 开源 | 51.12 | 22.5 | 30.51 | 69.81 | 53.19 | 52.94 |
| Gemini-3.8-Flash | 闭源 | 50.22 | 37.2 | 33.90 | 62.26 | 53.19 | 52.94 |
| Claude-Sonnet-5.5 | 闭源 | 49.33 | 45.5 | 45.76 | 56.60 | 48.94 | 41.18 |
| Gemini-3.5-Flash | 闭源 | 48.43 | 36.7 | 42.37 | 52.83 | 51.06 | 41.18 |
| GPT-5.6-sol | 闭源 | 47.09 | 13.7 | 20.34 | 60.38 | 57.45 | 41.18 |
| Qwen3.8-Max | 闭源 | 47.09 | 19.5 | 28.81 | 58.49 | 54.26 | 35.29 |
| DeepSeek-v4.1-Flash-1017 | 开源 | 45.74 | 39.4 | 25.42 | 50.94 | 56.38 | 41.18 |
| Qwen3.8-Flash | 闭源 | 41.70 | 27.1 | 37.29 | 54.72 | 37.23 | 41.18 |
| Claude-Haiku-5.5 | 闭源 | 41.26 | 47.4 | 20.34 | 56.60 | 46.81 | 35.29 |
| MiniMax-M3.1-Flash | 开源 | 38.57 | 35.3 | 10.17 | 58.49 | 46.81 | 29.41 |
| Gemini-3.1-Pro | 闭源 | 38.12 | 26.2 | 23.73 | 45.28 | 43.62 | 35.29 |
| GLM-5.3-Flash | 开源 | 36.77 | 31.7 | 16.95 | 54.72 | 39.36 | 35.29 |
| Qwen3.8-27B | 开源 | 36.32 | 18.7 | 13.56 | 52.83 | 38.30 | 52.94 |
| Qwen3.7-Plus | 闭源 | 27.35 | 20.8 | 6.78 | 41.51 | 30.85 | 35.29 |
| Qwen3.5-397B-A17B | 开源 | 23.77 | 19.6 | 11.86 | 37.74 | 23.40 | 23.53 |
| Qwen3.5-27B | 开源 | 19.28 | 23.6 | 8.47 | 30.19 | 21.28 | 11.76 |

最强闭源模型 Claude-Opus-5.5 整体准确率仅 62.78%（140/223），GPT-6.1-sol 以 61.88% 与更少轮次（19.7 vs. 32.7 轮）紧随其后；最强开源模型 Kimi-k3 达 51.12% 并在 Reduction 家族以 69.81% 居首，而所有模型在 Correction 事实篡改核验上仍低于 53%。

[arXiv:2612.02042v2](https://arxiv.org/html/2612.02042v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CruxSearch 有效拉开了推理在环多模态搜索的区分度，但开放网页漂移与单裁判设定构成了跨时间复现的主要混杂项。

- **边界与混杂**：所有评测依赖实时网页搜索与第三方以图搜图接口，网页下线、排序变动或索引更新会改变不同时间点的可解性；全部答案仅由单一模型 DeepSeek-v4.1-Flash 评审（且其自身作为开源受测模型出现在表 2 中），存在潜在自评偏置风险；X-View Closure 仅 17 题（单题权重近 5.9%），统计方差较大。
- **未覆盖缺口与下一步**：当前未提供离线冻结网页/图像语料轨道，且未联合度量推理 token 美元成本与引用来源可核查性；下一步应引入非同族多裁判交叉核验、扩充 X-View Closure 样本规模并建立固定快照复现子集。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.02042v2](https://arxiv.org/html/2612.02042v2) · [GitHub](https://github.com/cruxsearch/CruxSearch) · [Hugging Face Dataset](https://huggingface.co/datasets/sunminhao/CruxSearch)
