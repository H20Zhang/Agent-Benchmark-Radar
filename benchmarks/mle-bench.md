# MLE-bench：竞赛预测交付与历史奖牌阈值

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2024-10-09 · 论文 v1` · [原始来源](https://arxiv.org/abs/2410.07095v1)<br>
> **o1-preview + AIDE — Competitions with at least bronze: 16.9%**<br>
> <sub>首版 75 场 Kaggle 竞赛的最佳主实验配置；不是单题准确率或后续延长预算的榜单结果。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mle-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mle-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🏛️ 基石 (Foundation) · `2024-10-09` |
| **核心考察** | 在重建的 Kaggle 环境中从零完成端到端机器学习工程，并按历史私榜的奖牌门槛评分。 |
| **评测维度** | `端到端分析` · `ML Engineering` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2410.07095) · [💻 代码](https://github.com/openai/mle-bench) · [📊 结构化结果 JSON](../data/results/mle-bench.json) · [📚 引用 674](https://www.semanticscholar.org/paper/7c44b7fdcec2e517799f6c54f6ba42bf1a89d2e6) |
| **相关评测** | [AI4AI-Bench](ai4ai-bench.md) · [DeltaML-Bench](deltaml-bench.md) · [Spider 2.0](spider-2.md) · [DABstep](dabstep.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mle-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mle-bench-light.svg" />
  <img alt="MLE-bench 主轨道成绩对比图（Any Medal）" src="../assets/charts/mle-bench-light.svg" width="100%" />
</picture>

<sub>Any Medal (%) · 38 条已记录结果 · 18 个骨干模型 · 已记录最佳：78.2%（HMA (Claude Opus 5 ↔ GPT-5.6-sol) / Claude Opus 5 + GPT-5.6-sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mle-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

- **核对范围**：完整阅读 27 页 v1 实质正文与附录 A.1–A.8，包括完整竞赛划分清单、框架配置与混淆任务示例。

[arXiv 2410.07095v1 · 2024-10-09](https://arxiv.org/pdf/2410.07095v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

MLE-bench 依据历史私有排行榜奖牌阈值评测最终提交的预测文件。提交检查器仅返回格式是否有效、不泄露隐藏测试成绩；AIDE 框架搜索候选方案，即使生成模型不同，仍由 GPT-4o 提供反馈。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：重打包 75 场 Kaggle 竞赛，要求代理阅读任务说明与训练数据、开展本地实验并产出与测试行对齐的 submission 文件，随后经隐藏评测对照历史奖牌线判定结果。AIDE 通过候选代码树调试与扩展方案，OpenHands 则沿交互式软件工程流程执行。
- **信息隔离与污染边界**：提交验证器不暴露隐藏测试分数，避免代理反复探针式调参，但历史公开竞赛知识与网络方案仍可能影响成绩。
- **相比既有基准**：相比 MLAgentBench 聚焦相对给定基线的改进，MLE-bench 转向完整竞赛交付与历史奖牌档位；而后续 MLE-Dojo 又显式引入迭代分数反馈。解读时须区分“无隐藏分数反馈的最终交付”与“可反复看分的优化环境”。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评测协议

- **时间与硬件预算**：每次运行限时 24 小时，配备 1 张 24 GB 显存 A10 GPU、36 个 vCPU 与 440 GB 宿主机内存；OpenHands 子容器内存额度为 100 GiB。
- **配置口径差异**：正文规定 AIDE 使用 500 个搜索节点，而附录配置列出 2,000 步，两者对应关系尚未在文中明确。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v1；75 项竞赛。Any Medal 为至少达到铜牌的运行占比，并跨种子平均；报告均值 ± SEM。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| o1-preview + AIDE | 75 项竞赛 × 16 个种子 | Any Medal（%） | 16.9 ± 1.1% | 24 h；GPT-4o 反馈 | 表 2, 第 6 页 |
| GPT-4o + AIDE | 75 项竞赛 × 36 个种子 | Any Medal（%） | 8.7 ± 0.5% | 2024-08-06；24 h | 表 2, 第 6 页 |
| GPT-4o + OpenHands | 75 项竞赛 × 3 个种子 | Any Medal（%） | 4.4 ± 1.4% | 2024-08-06；24 h；100 GiB | 表 2, 第 6 页; A.6.2, 第 18 页 |
| GPT-4o + AIDE · pass@6 | 75 项竞赛；由 36 个种子估计 | 任一次成功的覆盖率（%） | 17.0% | 6 次独立尝试 × 24 h | 第 3.2 节, 第 6 页; 图 3, 第 7 页 |

事实来源：[表 2, 第 6 页; 表 2, 第 6 页; A.6.2, 第 18 页; 第 3.2 节, 第 6 页; 图 3, 第 7 页](https://arxiv.org/pdf/2410.07095v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

- **边界与混杂**：奖牌率已计入失败运行，SEM 反映种子间变异；pass@6 仅代表任一次成功的覆盖率，并非经过验证的提交选择策略。
- **历史对照与组件混杂**：重建留出集以及模型时代演进使历史人类奖牌对照更加复杂；不同框架与容器内存额度同时变化，不支持单组件因果归因。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：下一步应在相同模型、硬件与预算下对比候选树搜索与线性修改，评估不依赖隐藏测试分数的候选选择策略，并在新竞赛或去标识版本上复验；pass@6 的覆盖优势不能替代“部署时如何在 6 个候选中择优”的直接证据。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
