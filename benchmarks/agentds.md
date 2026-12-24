# AgentDS：允许使用 AI 的团队与后续自主基线的比较

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-10-18` · [原始来源](https://arxiv.org/abs/2603.19005)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agentds.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/agentds.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · ↗ 过渡 (Transition) · `2025-10-18†` |
| **核心考察** | 在六个行业的领域预测任务上比较纯 AI 与人机协作方案。 |
| **评测维度** | `数据理解与探索` · `多模态与 GUI` · `多源与异构数据` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2603.19005) · [📦 数据](https://huggingface.co/datasets/lainmn/AgentDS) · [🌐 项目](https://agentds.org/) · [📊 结构化结果 JSON](../data/results/agentds.json) · [📚 引用 11](https://www.semanticscholar.org/paper/c8677d78a6989da7c8fc3166083c979ece5d4cda) |
| **相关评测** | [AI4Sci-Bench](ai4sci-bench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [KramaBench](kramabench.md) · [DataClawBench](dataclawbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agentds-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agentds-light.svg" />
  <img alt="AgentDS 主轨道成绩对比图（Overall quantile (0–1)）" src="../assets/charts/agentds-light.svg" width="100%" />
</picture>

<sub>Overall quantile (0–1) · 4 条已记录结果 · 2 个骨干模型 · 已记录最佳：0.51（MorphMind / Claude Opus 4.7） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/agentds.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

- **核对范围**：完整阅读 21 页 v3，包括披露说明、附录 A.1–A.3 与 B 的完整提示、数据预览、人工修复规则、推理设置与 agent 部署；6 月修订稿发布晚于 2025 年 10 月竞赛。

[arXiv 2603.19005v3 · 2026-06-03](https://arxiv.org/pdf/2603.19005v3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

AgentDS 在 17 项合成多模态挑战上，将允许使用 AI 的竞赛团队与事后评测的自主 AI 基线置于同一结果分布中比较（不含受控纯人类组）。总分采用相对参赛者的分位得分，先在领域内平均，再对 6 个领域等权平均，而非绝对成功率。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：17 项合成挑战覆盖 6 个应用域及表格、文本、图像等多模态输入，且难度专门针对通用流水线校准。参赛团队可在竞赛中借助 AI、自主选工具并多次提交，之后另跑自主代理与直接提示基线。
- **相对分位机制**：分数依据当次有效提交者分布换算为相对分位数，因此即便解法不变，更换参赛群体也会导致相对得分变化。
- **相比既有基准**：相比 MLE-bench 围绕自主代理与历史奖牌线展开评测，AgentDS 将允许使用 AI 的真实竞赛团队纳入同一结果分布，提供了协作生态的描述性参照；但因缺少同预算、同人群的纯人类对照，不能据此证明人机协作的因果增益。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评测协议

- **竞赛团队条件**：竞赛团队拥有 10 天时间，每项挑战最多提交 100 次。
- **自主代理与直接提示协议**：Agent 工具均使用 Claude Opus 4.7，运行 10 分钟并取最佳已提交分数；直接提示仅调用 1 次，随后执行代码并允许有限人工修复，代码执行默认超时 1 小时。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v3；全部 17 项挑战，六个领域分数等权。每项挑战按有效提交者计算分位得分，未提交记零；人类团队与 AI 的条件分别列出。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Claude Opus 4.7 + MorphMind | 17 项挑战／6 个领域 | 总体分位得分（0–1） | 0.510 | 10 分钟；最佳已提交结果 | 第 2.6.2 节/图 2, 第 6 页 |
| Claude Opus 4.7 + Claude Code | 17 项挑战／6 个领域 | 总体分位得分（0–1） | 0.458 | 10 分钟；CLI 2.1.30；最佳已提交结果 | 第 2.6.2 节, 第 6 页; 附录 B, 第 21 页 |
| GPT-5.5 · 直接提示 | 17 项挑战／6 个领域 | 总体分位得分（0–1） | 0.415 | 一次调用；有限人工代码修复 | 第 2.6.2 节, 第 6 页; 附录 A.2, 第 20 页 |
| 最佳人机团队 | 17 项挑战／6 个领域；29 队竞赛 | 总体分位得分（0–1） | 0.860 | 10 天；每项挑战最多 100 次提交 | 图 5, 第 9 页; 第 2.5 节, 第 5 页 |

事实来源：[第 2.6.2 节/图 2, 第 6 页; 第 2.6.2 节, 第 6 页; 附录 B, 第 21 页; 第 2.6.2 节, 第 6 页; 附录 A.2, 第 20 页; 图 5, 第 9 页; 第 2.5 节, 第 5 页](https://arxiv.org/pdf/2603.19005v3)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

- **边界与混杂**：竞赛团队与 AI 基线在时间、重试次数、算力与参赛者选择上均不匹配，因此差距不能证明协作的因果收益或替代关系。
- **加权与利益披露**：等权对象为 6 个领域而非 17 项挑战，且合成难度针对通用流水线特意校准；作者同时披露了与 MorphMind 开发方的关联。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：下一步应将同等经验团队随机分配至禁用 AI、统一 AI 工具与自由工具三组，固定时间、提交次数与算力，并让自主代理在同等资源下运行；同时改用固定外部基准归一化，避免参赛群体构成变动引起的分数漂移。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
