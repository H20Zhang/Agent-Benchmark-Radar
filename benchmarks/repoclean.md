# RepoClean 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-23` · [原始来源](https://arxiv.org/html/2611.30350v1)<br>
> **mini-swe-agent 2.4.6 + GPT-6 Astra — Full Resolved / Coverage (200 tasks): 23.0% / 76.2%** (Recovery 73.2%，平均 33.9 步（2.3M 输入 Token），Lite 15.0%)；**mini-swe-agent 2.4.6 + DeepSeek-V4.1-Flash — Full Resolved / Coverage (200 tasks): 21.5% / 71.0%** (平均 293.0 步（8.6× 步数，77.9M 输入 Token）；GLM-5.3 17.5%，GPT-6.1 Sol / Kimi K3 13.5%)<br>
> <sub>表 3，7 款前沿与开源模型在统一 mini-swe-agent 2.4.6 + Harbor（60 分钟限时、隐藏验证测试）、RepoClean Full 200 题上的解决率 (%) 与删除覆盖率 (%)。<em>仅涵盖 Python 仓库与破坏测试的显性重注入旧代码，缺少 Claude 与 Gemini 对照，且首版未附公开数据集下载直链。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](repoclean.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/repoclean.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-11-23` |
| **核心考察** | 基于 34 个高星 Python 开源仓库历史纯删代码重注入构建的 200 项仓库级废弃代码清理基准，以隐藏全套测试与删除覆盖率揭示顶尖模型 GPT-6 Astra 仅解决 23.0%，且不显式提示清理时删除覆盖暴跌 28–37 个百分点。 |
| **评测维度** | `仓库级工程与特性` · `调试与缺陷修复` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.30350v1) · [📊 结构化结果 JSON](../data/results/repoclean.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d8eab4966d20071f18af0d49ba1b5bef6df2d644) |
| **相关评测** | [SWE-Lancer](swe-lancer.md) · [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.md) · [MedSWE-Bench](medswe-bench.md) · [MergeReady-Bench](mergeready-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/repoclean-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/repoclean-light.svg" />
  <img alt="RepoClean 主轨道成绩对比图（Resolved (%)）" src="../assets/charts/repoclean-light.svg" width="100%" />
</picture>

<sub>Resolved (%) · 14 条已记录结果 · 7 个骨干模型 · 已记录最佳：23%（mini-swe-agent 2.4.6 / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/repoclean.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2611.30350v1 摘要、34 个高星 Python 开源仓库 200 项历史废弃代码重注入与无新增纯删金补丁构建流水线、隐藏测试+单提交去历史+时间戳归一化防泄露控制、表 3 七款前沿与开源模型在 Full 200 题与 Lite 40 题上的主结果、表 4 文件路径提示消融、表 5 通用修错指令下自主清理骤降 28.2–37.1 pp 消融及第 5 节局限）；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2611.30350v1`）：[arXiv HTML](https://arxiv.org/html/2611.30350v1) / [arXiv Abstract](https://arxiv.org/abs/2611.30350v1)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
RepoClean（2026-11-23 发布）把长期被功能新增与缺陷修补基准掩盖的软件维护核心能力单独剥离出来：**当一个真实大型仓库里混入大量过时、冗余、与现行实现冲突的历史遗留代码时，编码智能体能否仅靠跨文件依赖分析安全识别并彻底清理废弃代码，在不写新功能的前提下恢复全部既有功能且不引入回归？** 相比全仓技术栈迁移基准 [SWE Refactor Bench](swe-refactor-bench.md) 或文件级单点删除基准 CanItDelete，RepoClean 在任务构造与指标上做出了三项创新：
1. **自动化历史纯删重注入（Deletion-Only Gold Patch）**：从 34 个 >5,000 星的知名 Python 仓库（覆盖 Web、开发工具、数据文档、基础设施、科学计算与多媒体）沿主线历史采样旧提交 $C_k$ 与当前目标提交 $C_0$，通过 AST 仅抽取纯删除 Diff 中的完整函数/类与嵌套代码段（限定 100–600 行、10–200 函数，平均金补丁删 **256.85 行 / 15.62 文件**），反向重注入回 $C_0$ 且仅保留导致既有测试文件失败的实例（平均初始失败 39.15 个测试文件），经三轮稳定性校验定型 **200 项 Full 与 40 项 Lite 任务**。
2. **功能恢复与删除覆盖双指标解耦**：因为单凭测试变绿无法证明废弃代码已被真正清理（智能体可能打补丁绕过而非删除），RepoClean 同步度量完全解决率 `Resolved`（全测试集 100% 恢复且零回归）、测试恢复率 `Recovery` 与相对金补丁的源码**删除覆盖率 `Coverage`**。
3. **三层防泄露硬化工作空间**：移除全部固定验证测试文件 $T$、销毁原 `.git` 重建单提交仓库、并将全部可见文件时间戳统一归零至 `2000-01-01 00:00:00 UTC`，彻底堵死靠 Git 历史或修改时间“抓旧代码”的捷径。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **完全统一的脚手架与隔离评测**：全部 7 款模型（`GPT-6 Astra` [xhigh]、`GPT-6.1 Sol` [high]、`DeepSeek-V4.1-Flash` [max]、`GLM-5.3` [max]、`Kimi K3` [max]、`Qwen3.8-27B`、`Qwen3.6-35B-A3B`）运行在完全相同的 `mini-swe-agent 2.4.6` + `Harbor` 容器中（2 CPU / 8 GB 内存，60 分钟执行限时，无步数上限，无联网且隐藏全部验证测试），提交补丁在独立洁净容器内执行 30 分钟限时全套验证。
- **两组关键诊断消融（Lite 40 题，表 4–5）**：(1) 给出含历史代码的文件路径提示（不标行号），检验定位是否为唯一瓶颈；(2) 将明确“清理过时代码”提示替换为通用“修复失败功能”提示，检验智能体在日常修 Bug 时是否会主动顺手清理冗余遗留代码。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2611.30350v1](https://arxiv.org/html/2611.30350v1)，表 3（7 款模型在 RepoClean Full 200 题与 Lite 40 题上的主结果）、表 4（文件路径提示消融）与表 5（通用修复指令替代清理指令消融）。
- 实验条件：表3（arXiv:2611.30350v1，34 个高星 Python 开源仓库 200 项 Full 与 40 项 Lite 废弃代码清理任务，平均金补丁删除 256.85 行 / 15.62 文件、初始失败 39.15 个测试文件；统一 mini-swe-agent 2.4.6 + Harbor 离线容器，2 CPU / 8 GB 内存，60 分钟限时、无步数上限、隐藏全部验证测试）：7 款模型在 Full 上的完全解决率 Resolved (%)、恢复率 Recovery (%)、删除覆盖率 Coverage (%)、平均步数及 Lite Resolved (%)。

| 模型（mini-swe-agent 2.4.6） | Full 解决率 (%) | Full 恢复率 (%) | Full 删除覆盖 (%) | Full 平均步数 | Lite 解决率 (%) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `GPT-6 Astra` | 23.0% | 73.2% | 76.2% | 33.9 | 15.0% |
| `DeepSeek-V4.1-Flash` | 21.5% | 67.6% | 71.0% | 293.0 | 20.0% |
| `GLM-5.3` | 17.5% | 72.5% | 70.7% | 201.4 | 17.5% |
| `GPT-6.1 Sol` | 13.5% | 67.4% | 70.2% | 33.7 | 15.0% |
| `Kimi K3` | 13.5% | 68.7% | 65.5% | 157.9 | 15.0% |
| `Qwen3.8-27B` | 9.5% | 58.4% | 52.2% | 120.1 | 10.0% |
| `Qwen3.6-35B-A3B` | 1.0% | 23.1% | 14.3% | 147.8 | 0.0% |

核心实证发现：
1. **深度前沿未解空间（Full 最高仅 23.0%）**：即便现行正确实现已完整躺在仓库里、只需安全删掉旧代码，最强模型 `GPT-6 Astra` 仅解决 **23.0%**（删除覆盖率 76.2%、恢复率 73.2%），`DeepSeek-V4.1-Flash` 紧随其后为 **21.5%**，但交互步数高达 **293.0 步**（是 `GPT-6 Astra` 33.9 步的 **8.6×**，输入 Token 77.9M vs 2.3M）；`GLM-5.3` 17.5%，`GPT-6.1 Sol` 与 `Kimi K3` 同为 **13.5%**。
2. **删得够多仍解不出，且只给文件路径救不了全员**：在 1,201 次未解决运行中，12.4% 删掉了 ≥90% 金补丁行仍未完全通过测试；在 Lite 上给出精确文件路径提示后（表 4），`GPT-6.1 Sol` 从 15.0% 跳升至 **27.5%**（+12.5 pp），但 `DeepSeek-V4.1-Flash` 反降 **-2.5 pp**（20.0% → 17.5%），证明安全清理的核心难点在于跨文件依赖与语义取舍而非单点定位。
3. **不明确要求清理，智能体几乎不主动删死代码（Coverage 暴跌 28–37 pp）**：将提示换成通用“修复仓库”指令后（表 5），三款受测模型的删除覆盖率断崖式下跌——`DeepSeek-V4.1-Flash` 暴跌 **-37.1 pp**（69.7% → 32.7%）、`GPT-6.1 Sol` 跌 **-32.2 pp**（69.5% → 37.2%）、`Qwen3.8-27B` 跌 **-28.2 pp**（50.0% → 21.8%），暴露出编码智能体倾向“叠床架屋式打补丁”而非自主瘦身维护。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：RepoClean 以高度可控的纯删重注入构造出客观可验证的仓库清理任务，但重注入的“旧代码破坏测试”属于**显性冲突型死代码**，**不能**完整代表现实中不导致任何测试失败却默默增加技术债的“静默死代码”；且功能正确性仅由仓库既有测试集保证，未覆盖路径仍可能潜藏误删风险。
- **主要混杂因素**：(1) **Python 单语言限制**——AST 提取管线目前仅实现于 Python 34 仓库，未涵盖强类型/编译型语言（Rust/Go/C++/TS）的跨模块死代码清理；(2) **推理努力档位不完全对齐**（表 10：`GPT-6 Astra` xhigh、`GPT-6.1 Sol` high、`DeepSeek/GLM/Kimi` max、`Qwen` default），且缺少 `Claude Opus 5.5` 与 `Gemini 4` 对照；(3) 34 个高星历史 Python 开源仓本身可能存在于预训练语料中；(4) 首版预印本尚未公开任务数据集与评测容器的直达代码仓链接。
- **还没有覆盖与下一步控制**：下一步应公开发布 200 题冻结快照与容器镜像，补测 `Claude Opus 5.5`、`GPT-6.2` 与 `Gemini 4`，将 AST 纯删重注入扩展至多语言（TS/Go/Rust/Java）并引入“不破坏测试的静默废弃代码”清理轨道。
<!-- EVIDENCE:limitations:END -->
