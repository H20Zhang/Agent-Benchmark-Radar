# AI4AI-Bench：源代码修改后的干净重放评测

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-20` · [原始来源](https://arxiv.org/abs/2608.20318)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ai4ai-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ai4ai-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-08-20` |
| **核心考察** | 在冻结的训练仓库中诊断并修改学习算法，通过代理探索、源码交付与从干净状态启动的正式运行隔离成绩。 |
| **评测维度** | `端到端分析` · `数据理解与探索` · `ML Engineering` · `网页与实时搜索` · `代码与研究仓库` · `多源与异构数据` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.20318) · [💻 代码](https://github.com/Einsia/AI4AI-Bench) · [📦 数据](https://lab.einsia.ai/ai4ai/trajectories/) · [📊 结构化结果 JSON](../data/results/ai4ai-bench.json) · [📚 引用 35](https://www.semanticscholar.org/paper/3a779ef95d25521f2859c5710184e96f473a3352) |
| **相关评测** | [DeltaML-Bench](deltaml-bench.md) · [MLE-bench](mle-bench.md) · [Spider 2.0](spider-2.md) · [AI4Sci-Bench](ai4sci-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ai4ai-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ai4ai-bench-light.svg" />
  <img alt="AI4AI-Bench 主轨道成绩对比图（Mean σ (0–1)）" src="../assets/charts/ai4ai-bench-light.svg" width="100%" />
</picture>

<sub>Mean σ (0–1) · 5 条已记录结果 · 2 个骨干模型 · 已记录最佳：0.288（Claude Code · medium / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ai4ai-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

- **核对范围**：完整阅读 19 页 v1 实质正文、附录 A 的 10 项任务协议与附录 B 的完整 RAGEN 约定，并核对所列日期的官方评测与重放文档。

[arXiv 2608.20318v1 · 2026-08-20](https://arxiv.org/pdf/2608.20318v1) · [官方仓库文档 · 2026-09-30](https://github.com/Einsia/AI4AI-Bench#evaluation-and-replay)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

AI4AI-Bench 将探索阶段与正式重放严格分离，仅允许源代码补丁进入全新环境重新训练或评估。分数将基线归一化为 0.1、目标最优值归一化为 1；单项最佳配置与跨推理档位系统均值属于不同汇总口径。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：探索阶段允许代理阅读训练代码、试验修改并查看代理评估结果；正式重放则在新环境中仅应用源码补丁，完全剔除探索期生成的权重与缓存（例如修改优化器或学习算法、先做短试验再由干净重放检验）。
- **边界意义**：该设计把代码层面的学习算法贡献与单次运行积累的状态解耦，但重放结果仍依赖给定数据、评分器与算力配置。
- **相比既有基准**：相比 DeltaML-Bench 的研究仓库改善评测，AI4AI 更明确地将跨阶段接口收紧为“仅源码补丁”，其演化坐标检验的是干净环境中的可重现改进而非偶然高分检查点，但仍不自动构成算法创新审查。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评测协议

- **算力与时间预算**：探索阶段在单张 B300 上持续 4 小时，正式重放最多 12 小时。
- **检查点与网格规模**：8 项训练任务从最多 3 个最新有效检查点中取优；代理评测与最终评测样本并非始终互斥；主评测网格包含 10 项任务上的 29 种配置。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v1；归一化 σ 无量纲，不是准确率。每个任务／配置对应一个评分单元格，未提供多种子置信区间。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Claude Opus 5 / Claude Code / medium | 10 项任务；10 个评分单元格 | 平均 σ（0–1） | 0.288 | 论文最佳配置 | 表 3, 第 8 页 |
| Claude Opus 5 / Claude Code / 全部档位 | 10 项任务 × 5 档；50 个评分单元格 | 平均 σ（0–1） | 0.250 | 跨推理档位系统均值 | 第 3.2 节, 第 6 页; 图 2, 第 8 页 |
| GPT-5.6 Sol / Codex / max | 10 项任务；10 个评分单元格 | 平均 σ（0–1） | 0.245 | 模型与框架均不同 | 表 3, 第 8 页 |
| 学习侧补丁组 | 122 个提交，来自 263 个已改动提交 | 平均 σ（0–1） | 0.226 | 五个系统；排除 Kimi K3 | 表 4, 第 9 页 |
| 仅运行侧补丁组 | 141 个提交，来自 263 个已改动提交 | 平均 σ（0–1） | 0.126 | 五个系统；排除 Kimi K3 | 表 4, 第 9 页 |

事实来源：[表 3, 第 8 页; 第 3.2 节, 第 6 页; 图 2, 第 8 页; 表 4, 第 9 页](https://arxiv.org/pdf/2608.20318v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

- **边界与混杂**：学习侧补丁平均 σ 为 0.226、仅运行侧补丁为 0.126，但这属于对已改动提交的事后观察性分类且排除了 Kimi K3，不能作为编辑策略的因果证据；不同行的模型与框架变化也相互混杂。
- **评测托管现状**：官方当前仅支持自行部署计分，尚未提供独立盲测服务。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：下一步应对同一补丁进行多随机种子干净重放并保留完全独立的最终测试样本；在固定模型与框架下分别限定仅改运行配置与允许改学习算法，以受控干预替代当前观察性相关性。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
