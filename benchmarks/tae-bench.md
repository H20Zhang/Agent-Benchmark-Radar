# TAE-Bench：基于证据图的多模态长程工具调用效率与正确性基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-28` · [原始来源](https://arxiv.org/html/2611.38972v1)<br>
> **GPT-6 Astra / Kimi-K3.1-Pro — Strategy Reasoning Acc (43 tasks): 65.1%** (并列最佳（EIR 52.4% vs 33.9%，934K vs 4.85M tok）)；**GPT-6.1 Sol — Strategy Reasoning EIR: 60.6%** (策略有效交互率最佳（策略 Acc 51.2% / 常规 Acc 93.2%）)<br>
> <sub>表 1（全部 191 题、27 款模型、统一 OpenCode + 27 MCP 工具底座，确定性成果检查 + 11,846 节点人工证据图归因）。<em>常规执行组头部模型已收敛至 93.2%，核心区分度集中于 43 题策略推理与 EIR 效率差；不同厂商记录 Token 定义存在口径差异。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](tae-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/tae-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-11-28` |
| **核心考察** | 在统一 OpenCode + 27 个通用 MCP 工具环境下，通过 191 项长程多模态任务（148 常规 + 43 策略）与 11,846 节点人工证据图，同步评测 27 款前沿模型的最终正确率与有效交互率（EIR）、步数及 Token 组织效率。 |
| **评测维度** | `MCP 与多工具编排` · `职场办公自动化` · `多步 API 组合编程` · `文档与语料库` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.38972v1) · [💻 代码](https://github.com/SeerRay-Lab/TAE-Bench) · [📦 数据](https://huggingface.co/datasets/SeerRay-Lab/TAE-Bench) · [🌐 项目](https://huggingface.co/spaces/SeerRay-Lab/TAE-Bench) · [🏆 榜单](https://seerray-lab.github.io/TAE-Bench/) · [📊 结构化结果 JSON](../data/results/tae-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/34707f942aad53c6f0e85e138da68f2ca0bc7044) |
| **相关评测** | [MCP-Bench](mcp-bench.md) · [MS-Eval](ms-eval.md) · [EnterpriseOps-Gym](enterpriseops-gym.md) · [MCP-Universe](mcp-universe.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tae-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tae-bench-light.svg" />
  <img alt="TAE-Bench 主轨道成绩对比图（Strategy Reasoning Acc (%)）" src="../assets/charts/tae-bench-light.svg" width="100%" />
</picture>

<sub>Strategy Reasoning Acc (%) · 41 条已记录结果 · 27 个骨干模型 · 已记录最佳：65.1%（OpenCode + 27 MCP Tools / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/tae-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、统一 OpenCode + 27 MCP 工具底座、191 项长程多模态任务与人工构建证据图（11,846 节点 / 25,738 支持边）、有效交互率（EIR）归因算法、27 款前沿模型全量评测（表 1–7、第 11–13 节）及公开发布说明，并核验官方 GitHub、HuggingFace 数据集、Space 项目页与在线排行榜均正常响应；未复现实验。

[arXiv:2611.38972v1](https://arxiv.org/html/2611.38972v1) · [Official code](https://github.com/SeerRay-Lab/TAE-Bench) · [Official leaderboard](https://seerray-lab.github.io/TAE-Bench/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

TAE-Bench 将长程多模态工具智能体的测量对象从“仅看最终答案对不对或裸调用次数多少”推进到“在允许不同解法路径的前提下，以任务级人工证据图（Evidence Graph）精准拆解每一次工具调用究竟是在获取/准备有效证据，还是在产生冗余、重复与无效尝试”。

- **统一 OpenCode + 27 通用 MCP 工具环境**：全部 27 款模型禁用原生框架工具，统一通过锁定版本 `opencode 1.18.31` 调用自包含 MCP 服务的 27 个通用工具，覆盖文件访问、文档/表格、图像裁剪/缩放/OCR（RapidOCR）、目标检测（Grounding DINO）、图表转表（DePlot）、语音转写（Whisper large-v3-turbo）、节拍分析、本地检索（BGE-M3）与 Python/Shell 计算，确保过程差异来自模型策略而非异构脚手架。
- **191 项长程双类任务与 11,846 节点证据图**：任务横跨金融、科学、工程、软件、交通、媒体与取证领域（85 题改扩自既有任务、106 题全新原创，总构建投入约 12,000 美元），拆分为**长程常规执行（Routine，148 题）**与**长程策略推理（Strategic，43 题）**。每题由多位人类解题者独立端到端求解并汇总人工审查的证据图（共 11,846 个声明节点与 25,738 条支持边），以可执行谓词识别首次证据获取及实际产出物依赖链上的准备性调用，支持 OCR、视觉直读、脚本批处理等合法替代路径。
- **相比既有基准的演化**：相比只判最终答案的 GAIA、MCP-Bench、MCP-Universe 与仅按单一参考轨迹计分的传统过程基准，TAE-Bench 首次把确定性成果验收与多路径证据图归因结合，定义有效交互率 `EIR = U / T`、步数（Steps）、每轮调用密度（C/T）与五分量记录 Token（Tokens），揭示“同分不同耗”与家族工具偏好差异。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主榜在全部 191 题（148 常规 + 43 策略）上评测 27 款模型（16 款闭源、11 款开源权重家族），共 5,157 条固定规则选取的运行记录（合计 194,357 次非提交工具调用与 165,033 个生成轮次），绝不择优挑最高分重跑。

- **双分组五维指标与同题配对对照**：表 1 按官方权重发布形态分列闭源与开源模型，分别报告策略推理与常规执行两组的二元准确率（Acc，无部分分）、成功运行有效交互率（EIR）、全运行平均步数（Steps）、调用密度（C/T）与五分量记录 Token 均值（Tokens）。表 2 与表 5 进一步在两款模型共同成功的相同任务交集（`P_M`）上做严格配对效率检验，避免高分模型因多解难题拉高均值步数的选择偏差。
- **跨模型统计与归因边界声明**：第 11 节以留一法检验发现“生成轮次”预测记录 Token 消耗的决定系数（中位 `R^2 = 0.935`）远高于调用次数（`0.790`），且失败运行的中位轮次是成功运行的 2.08 倍；原文同时明确不同厂商的 Token 记账口径不可直接视作物理算力或定价。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 1：27 款模型中策略推理排名前列代表在 43 项长程策略推理（Strategic）与 148 项长程常规执行（Routine）任务上的准确率（Acc %）、有效交互率（EIR %）、平均工具步数（Steps）与每轮调用密度（C/T）。

| 系统 / 模型 | 策略准确率 (%) | 策略 EIR (%) | 策略步数 | 常规准确率 (%) | 常规 EIR (%) | 常规步数 |
|---|---|---|---|---|---|---|
| GPT-6 Astra | 65.1 | 52.4 | 26.2 | 93.2 | 81.8 | 14.7 |
| Kimi-K3.1-Pro | 65.1 | 33.9 | 62.4 | 90.5 | 50.7 | 32.9 |
| GPT-6.1 Terra | 60.5 | 50.2 | 24.8 | 93.2 | 72.1 | 18.6 |
| Claude Opus 5.5 | 60.5 | 46.2 | 34.2 | 87.8 | 75.6 | 17.8 |
| Claude Opus 5 | 53.5 | 36.9 | 51.6 | 87.2 | 64.6 | 23.8 |
| GPT-6.1 Sol | 51.2 | 60.6 | 23.9 | 93.2 | 79.9 | 14.9 |
| Qwen4-Max | 46.5 | 44.6 | 57.1 | 87.8 | 57.2 | 29.4 |
| Claude Sonnet 5.5 | 41.9 | 54.6 | 22.6 | 66.9 | 74.1 | 15.7 |
| DeepSeek-V4.1-Flash | 41.9 | 22.3 | 92.7 | 81.1 | 37.1 | 50.8 |
| Qwen3.8-Max | 41.9 | 36.1 | 64.3 | 79.7 | 53.8 | 30.5 |
| Gemini-4-Argon | 39.5 | 54.9 | 21.2 | 83.8 | 66.1 | 21.1 |
| Hunyuan hy4 | 39.5 | 30.6 | 59.8 | 80.4 | 44.5 | 40.8 |

来源：[Table 1; Tables 2, 5, and 6](https://arxiv.org/html/2611.38972v1)。

- **结果支持的核心结论**：策略推理成为前沿模型核心分水岭——三款 GPT 系列在 148 题常规执行上已齐聚 93.2%（138/148），但在 43 题策略推理上拉开明显梯度（`GPT-6 Astra` 65.1%、`GPT-6.1 Terra` 60.5%、`GPT-6.1 Sol` 51.2%）。开源旗舰 `Kimi-K3.1-Pro` 在策略准确率上以 65.1% 追平 `GPT-6 Astra`，但效率差距悬殊：Astra 仅耗 26.2 步 / 934K tokens（52.4% EIR），而 Kimi-K3.1-Pro 耗 62.4 步 / 4.85M tokens（33.9% EIR）。
- **效率分化与调用组织规律**：策略 EIR 最高的是 `GPT-6.1 Sol`（60.6%）与 `Gemini-4-Argon`（54.9%），而开源阵营策略 EIR 普遍落在 22.3%–39.6%（如 `DeepSeek-V4.1-Flash` 需 92.7 步 / 12.58M tokens、EIR 仅 22.3%）。同家族迭代稳定压低冗余工作（表 2：`Gemini-4-Argon` 较 `Gemini-3.8-Flash` 在 105 道共解题上少调 19.52 次、EIR 暴增 +28.91 pp），且 25/27 模型在策略任务上自发从批处理退回更串行的观察-决策循环（中位 C/T 从 1.31 降至 1.04）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数刻画的是单固定脚手架与有限人工证据图下的操作级交互效率，不能直接等同于智能体对证据的因果理解，也不涵盖开放互联网延迟、动态外部状态变化或真实 API 并发故障。

- **边界与混杂因素**：第一，有限证据图可能遗漏合理的探索性验证调用，且谓词匹配属于操作性判据而非因果证明（模型拿到有效证据仍可能误绑对象或忽略证据，如图 17）；第二，策略推理集仅 43 题且主榜为单次选定运行，小样本方差较大；第三，不同厂商记录 Token 的缓存读写与推理 Token 定义并不一致，不可直接换算为统一算力或美元成本，且 C/T 衡量的是单轮发出调用数而非实际并发执行加速。
- **未覆盖缺口与下一步控制**：下一步应扩大策略推理任务规模并加入多轮重跑置信区间、开展同一模型上的主动批处理与观察粒度因果干预实验（如受控调节每轮调用上限与文件合并度），以及把证据图归因扩展到有副作用的写操作与动态可变环境。
<!-- EVIDENCE:limitations:END -->
