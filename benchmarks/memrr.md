# MemRR

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2611.40794v1)<br>
> **Kimi-K3 (Full Context 1M) — Overall LLM-Judge (0–1): 0.5891** (前沿 MLLM 最佳（Gemini-3.1-Pro-Preview 0.5814）)；**RAG-Anything · Gemini-2.5-Flash — Overall LLM-Judge (0–1): 0.2687** (10 套记忆智能体最佳（全部低于 0.30）)<br>
> <sub>表3：MemRR 10 场景 2,271 题，GPT-5.2 + Qwen3.5-122B-A10B 双裁判均值（0–1），全上下文 MLLM 与 Gemini-2.5-Flash 记忆智能体分轨排名。<em>全上下文图像经 960–1024px 缩放且纯文本模型仅用字幕，记忆智能体主表仅固定单一骨干，数据现托管于匿名审稿仓库。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memrr.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memrr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 通过 10 个百万词元级多会话图文场景与 2,271 问答对（覆盖指代消解、指代演化理解与语义推理 3 维 7 子类），评测长期多模态记忆的跨模态实体关联与演化指代推理能力。 |
| **评测维度** | `长期召回` · `结构化记忆` · `多模态记忆` · `对话与长期历史` · `多模态与 GUI` · `回答质量` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.40794v1) · [💻 代码](https://anonymous.4open.science/r/MemRR_benchmarking-0E78/) · [📊 结构化结果 JSON](../data/results/memrr.json) · [📚 引用 0](https://www.semanticscholar.org/paper/267257cbab726b3280ea3f02409cd485895dc0e6) |
| **相关评测** | [LoCoMo](locomo.md) · [WorldMemArena](worldmemarena.md) · [Beyond Recall](beyond-recall.md) · [OmniMemBench](omnimembench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memrr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memrr-light.svg" />
  <img alt="MemRR 主轨道成绩对比图（Overall LLM-Judge Score）" src="../assets/charts/memrr-light.svg" width="100%" />
</picture>

<sub>Overall LLM-Judge Score · 18 条已记录结果 · 8 个骨干模型 · 已记录最佳：0.5891（(Full Context (1M)) / Kimi-K3） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memrr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 5 节与附录数据统计（含 3 维度 7 子类指代体系、跨模态视觉必要性消融表 2、主实验表 3、10 场景规模表 4 与模型上下文配置表 6），并核验论文附带的匿名开源仓库在线可访问；未复现实验。

[arXiv:2611.40794v1](https://arxiv.org/html/2611.40794v1) · [Anonymous code & data](https://anonymous.4open.science/r/MemRR_benchmarking-0E78/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

MemRR（Cross-Modal Referential Reasoning in Long-Term Multimodal Memory）以**长期多模态记忆中的跨模态指代消解与演化语义推理**为测量对象，重点考察智能体能否跨多场会话持续绑定同一实体或事件、解析非字面复现的指代表达，并追踪其属性与关系随时间的演化。

- **测量对象与三层七子类构造**：基准包含 10 个跨会话生活场景（每场景 20 会话、约 400–490 轮、109–112 张图像、原始多模态规模约 1.15M–1.28M 词元），总计 **2,271 个问答对**。评测体系递进拆分为三大维度与七个子类：**指代消解（Reference Resolution）**含实例消解（RR-IR）、事件消解（RR-ER）与情境消解（RR-SR）；**指代理解（Referential Understanding）**含关系理解（RU-RU）与时序演化理解（RU-TCU）；**语义推理（Semantic Inference）**含行为推断（SI-BI）与偏好推断（SI-PI）。表 2 的跨模态视觉必要性消融验证了视觉线索不可替代：给定证据会话时，全多模态输入的可答率为 86.93%，替换为图像字幕后骤降至 56.69%，仅保留文本更跌至 38.76%。
- **相比既有基准**：相比偏重静态图文事实回忆与汇总的 [Mem-Gallery](mem-gallery.md)、[OmniMemBench](omnimembench.md) 或 [LoCoMo](locomo.md)（文本/少量图像且缺乏演化指代绑定），MemRR 系统强制要求跨轮、跨模态解析代词、描述性指代与视觉实体对应关系，把“存下了图片或字幕”与“真正理解谁在多次会话中经历了何种变化”严格区分开来。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验把“1M 全上下文前沿 MLLM”与“外挂记忆系统的智能体”分为两条对照线评估，并采用跨家族双模型裁判以降低单一裁判偏置。

- **评测协议与控制**：全上下文线评测 8 个支持 1M 上下文的前沿模型（Kimi-K3、Gemini-3.1-Pro-Preview、GPT-5.5、Qwen3.7-Plus、Gemini-2.5-Flash、Claude-Sonnet-4.6，以及仅接受图像字幕的纯文本模型 DeepSeek-V4-Pro、GLM-5.2），由于原始多模态历史超出 1M 窗口，实验统一缩放图像分辨率至 960–1024 像素阈值以将完整历史装入 250K–402K 词元（表 6）。记忆智能体线评测 10 套方法——4 套文本记忆（NaiveRAG、A-Mem、SimpleMem、MRAgent，附图像字幕）与 6 套多模态记忆（MuRAG、UniversalRAG、NGM、Omni-SimpleMem、V-Mem、RAG-Anything），在主表 3 中全部固定 `Gemini-2.5-Flash` 骨干（附录另含多骨干扩展）。
- **双裁判口径与分轨边界**：全部回答统一由词元级 F1 与双独立裁判（`GPT-5.2` 与 `Qwen3.5-122B-A10B`）均值评分（0–1 区间）；原文明确将全上下文 MLLM 与记忆智能体分开排名，因为二者计算与上下文成本悬殊且纯文本模型无法读取原图。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：MemRR 全集 10 个长程多模态场景（共 2,271 问答对），报告词元 F1 与双裁判均值（GPT-5.2 与 Qwen3.5-122B-A10B，0–1）；前沿 MLLM 为 1M 全上下文评测（DeepSeek-V4-Pro 与 GLM-5.2 仅用图像字幕），10 套记忆智能体统一采用 Gemini-2.5-Flash 骨干。

| 模型 / 方法 | 类别 | RR-IR (LLM) | RU-TCU (LLM) | SI-PI (LLM) | Overall F1 | Overall LLM |
|---|---|---|---|---|---|---|
| Kimi-K3 | Frontier MLLM | 0.7409 | 0.3952 | 0.8428 | 0.3912 | 0.5891 |
| Gemini-3.1-Pro-Preview | Frontier MLLM | 0.7098 | 0.4497 | 0.5955 | 0.3922 | 0.5814 |
| GPT-5.5 | Frontier MLLM | 0.5457 | 0.2987 | 0.7740 | 0.3242 | 0.4679 |
| Qwen3.7-Plus | Frontier MLLM | 0.4886 | 0.2436 | 0.6035 | 0.2563 | 0.3922 |
| Gemini-2.5-Flash | Frontier MLLM | 0.4658 | 0.2467 | 0.6172 | 0.2807 | 0.3868 |
| DeepSeek-V4-Pro | Frontier MLLM (caption) | 0.3451 | 0.2228 | 0.6825 | 0.1954 | 0.3160 |
| GLM-5.2 | Frontier MLLM (caption) | 0.3431 | 0.1951 | 0.7402 | 0.1546 | 0.3140 |
| Claude-Sonnet-4.6 | Frontier MLLM | 0.2561 | 0.1562 | 0.5014 | 0.1635 | 0.2318 |
| RAG-Anything | Multimodal Memory Agent | 0.4343 | 0.1260 | 0.7050 | 0.0858 | 0.2687 |
| UniversalRAG | Multimodal Memory Agent | 0.2959 | 0.1263 | 0.6506 | 0.1383 | 0.2272 |
| SimpleMem | Text Memory Agent | 0.1727 | 0.1366 | 0.5637 | 0.1563 | 0.2116 |
| NaiveRAG | Text Memory Agent | 0.2596 | 0.1211 | 0.6562 | 0.1147 | 0.2094 |
| MRAgent | Text Memory Agent | 0.2299 | 0.1531 | 0.4917 | 0.1480 | 0.2072 |
| MuRAG | Multimodal Memory Agent | 0.2755 | 0.1073 | 0.6338 | 0.1117 | 0.2063 |
| A-Mem | Text Memory Agent | 0.2281 | 0.1270 | 0.6230 | 0.1138 | 0.2019 |
| V-Mem | Multimodal Memory Agent | 0.2359 | 0.1233 | 0.5295 | 0.0965 | 0.1938 |
| Omni-SimpleMem | Multimodal Memory Agent | 0.1679 | 0.1054 | 0.4468 | 0.0993 | 0.1671 |
| NGM | Multimodal Memory Agent | 0.1079 | 0.0511 | 0.4179 | 0.0584 | 0.1053 |

MemRR 暴露出极深的“记忆系统断层”：即便将完整 1M 压缩历史直接送入前沿多模态大模型，最高综合裁判分也仅约 0.59（`Kimi-K3` 0.5891、`Gemini-3.1-Pro-Preview` 0.5814），而在时序演化理解（RU-TCU）上连最强模型也仅 0.395–0.450。更严峻的是，全部 10 套外挂记忆智能体（无论文本还是多模态）的综合裁判分均低于 0.27（最高 `RAG-Anything` 0.2687，显著落后于同骨干 `Gemini-2.5-Flash` 全上下文的 0.3868），说明基于局部相似度检索的现有记忆架构难以维系跨轮跨模态指代链。

[arXiv:2611.40794v1](https://arxiv.org/html/2611.40794v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

MemRR 以清晰的跨模态指代难题把记忆智能体压制在 0.27 以下（前沿未解区），但合成构造、图像降采样与匿名审稿仓库仍构成当前边界。

- **边界与混杂**：对话与问答借助 ChatGPT 辅助合成并由作者人工审校，10 个场景仅覆盖静态图文对话而不含音频或连续视频流；全上下文前沿模型为适配 1M 上下文对图像进行了 960–1024 像素缩放（其中 `Claude-Sonnet-4.6` 采用 960 像素阈值并达 402K 输入词元，视觉细节损失或长上下文退化均可能压低其 0.2318 得分）；主表 3 记忆智能体仅在 `Gemini-2.5-Flash` 单一骨干上呈现，且代码与数据目前托管于匿名审稿链接（`anonymous.4open.science`），正式 GitHub/HF 持久镜像尚未固定。
- **未覆盖缺口与下一步**：尚未覆盖视频/音频连续跨模态指代、交互式追问纠偏以及记忆写入/检索的端到端延迟与成本对比；下一步控制应在录用后固定永久开源数据与评测仓库，把记忆智能体升级至 `Kimi-K3` / `Gemini-3.1-Pro` 同等骨干并增加指代实体图谱与检索召回分阶段诊断。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.40794v1](https://arxiv.org/html/2611.40794v1) · [Anonymous Repo](https://anonymous.4open.science/r/MemRR_benchmarking-0E78/)
