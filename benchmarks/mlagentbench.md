# MLAgentBench：给定基线上的机器学习实验迭代

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2023-10` · [原始来源](https://arxiv.org/abs/2310.03302)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mlagentbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mlagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · ↗ 过渡 (Transition) · `2023-10†` |
| **核心考察** | 反复设计、运行、检查并改进机器学习实验。 |
| **评测维度** | `ML Engineering` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2310.03302) · [💻 代码](https://github.com/snap-stanford/MLAgentBench) · [📊 结构化结果 JSON](../data/results/mlagentbench.json) · [📚 引用 504](https://www.semanticscholar.org/paper/b8ee0b5322382807e687c95cc87b059d3f348495) |
| **相关评测** | [DeltaScience](deltascience.md) · [DSGym](dsgym.md) · [TML-Bench](tml-bench.md) · [FantasticML](fantasticml.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mlagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mlagentbench-light.svg" />
  <img alt="MLAgentBench 主轨道成绩对比图（Mean success (%)）" src="../assets/charts/mlagentbench-light.svg" width="100%" />
</picture>

<sub>Mean success (%) · 4 条已记录结果 · 2 个骨干模型 · 已记录最佳：37.5%（ResearchAgent / Claude 3 Opus） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mlagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

完整阅读 39 页 v2 的实质正文与附录 A–F，包括完整示例轨迹。v1 仅核对摘要、方法与实验章节、图 3–6，未声称完整阅读初版。

[arXiv 2310.03302v2 · 2024-04-14](https://arxiv.org/pdf/2310.03302v2) · [arXiv 2310.03302v1 · 2023-10-05](https://arxiv.org/pdf/2310.03302v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

MLAgentBench 要求代理通过修改代码、运行实验与维护研究记录来改进给定机器学习任务的基线；论文代理框架同时结合近期历史、规划与事实检查，整体框架对比不能单独识别某一组件的作用。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：代理收到任务描述、训练／评估代码与数据，在工作区修改模型或数据处理并运行实验，通过研究日志保留尝试与观察并决策下一步（例如检查分类基线、修改模块、训练候选配置、读取验证反馈并交付代码）。
- **判分边界与归因限制**：任务成功以相对各自基线的改善幅度定义，同样的相对阈值不代表各任务绝对难度一致；由于计划、历史检索与事实检查同步改变代理行为，不能把整框架分差归为单一记忆收益。
- **相比既有基准**：相比 DS-1000 的独立代码片段，MLAgentBench 将实验选择与反馈迭代纳入任务；而 MLE-bench 使用更广的竞赛与奖牌阈值，“改善给定基线”与“达到历史竞赛档位”属于不同评测坐标，应分轨解读。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

v2 对 13 项机器学习任务、每项 8 次试验的平均成功率进行统计，但在动作上限与基线强度上存在差异。

- **协议与控制**：成功标准为相对任务基线至少提升 10%（部分基线仅为简单预测）；下表选定对照共用 50 个动作与 5 小时上限，而论文另列的 GPT-4 仅允许 30 个动作。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v2 表 3／5；成功率是达到任务提升阈值的试验占比，再对任务平均。下表固定模型比较框架，不是组件消融。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Claude v3 Opus + 论文 agent | 13 项任务 × 8 次试验 | 平均成功率（%） | 37.5% | opus-20240229；50 个动作；5 h | 表 3, 第 7 页; 表 5, 第 15 页 |
| Claude v3 Opus + LangChain | 13 项任务 × 8 次试验 | 平均成功率（%） | 33.7% | 50 个动作；5 h；ReAct | 表 5, 第 15 页 |
| GPT-4-turbo + 论文 agent | 13 项任务 × 8 次试验 | 平均成功率（%） | 26.0% | 0125；50 个动作；5 h | 表 3, 第 7 页; 表 5, 第 15 页 |
| GPT-4-turbo + LangChain | 13 项任务 × 8 次试验 | 平均成功率（%） | 1.0% | 0125；50 个动作；5 h；ReAct | 表 5, 第 15 页 |

事实来源：[表 3, 第 7 页; 表 5, 第 15 页; 表 5, 第 15 页](https://arxiv.org/pdf/2310.03302v2)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

版本归属、指标分母差异与测试集暴露边界，均限制了把 v2 成绩直接外推或与竞赛基准混比。

- **边界与混杂**：Opus 的 37.5% 来自 2024 年 4 月修订稿而非 2023 年初版；平均提升会排除无效提交，与成功率的分母不同；附录 CIFAR-10 轨迹直接反馈测试准确率，不能假定统一隐藏测试隔离；基线选择与任务评测差异也限制了与 Kaggle 奖牌基准的直接对照。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：固定模型、行动数与基线，分别移除日志检索、规划与事实检查，并同时报告成功率、全部尝试的有效提交率与计算费用；任务集规模偏小和基线偏弱是整体均分的主要替代解释。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
