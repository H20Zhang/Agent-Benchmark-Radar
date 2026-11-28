# TML-Bench：短时预算下的自动建模与预测交付

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-03-05` · [原始来源](https://arxiv.org/abs/2603.05764)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](tml-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

完整阅读 19 页 v1 与附录 A–F，包括计分、框架运行与竞赛规模；逐一检查全部结果图。

[arXiv 2603.05764v1 · 2026-03-05](https://arxiv.org/pdf/2603.05764v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

TML-bench 在较短的 agent 执行期限内测量预测质量。Kilo Code 离线运行，检查预测文件，再于结束后评测隐藏留出集。主汇总为每个模型选择各竞赛中归一化成绩最好的预算。

<!-- EDITORIAL-METHOD:START -->
每个竞赛给出训练数据和测试输入，代理在离线环境中建立模型并写出规定预测文件；截止后才由隐藏留出集评分。示意流程是载入表格、建立训练／验证划分、在有限时间内选择预处理和算法、输出所有测试行的预测。短截止时间同时测建模质量、工具执行速度及能否及时交付；作者的成功运行中位数把“交付可靠性”与“成功交付后的质量”分开了。

编辑比较：MLE-bench 的长时竞赛流程是相近参照，TML-Bench 将墙钟时间收紧为显式主变量。它改变的是短时可交付建模的测量条件，不是把较高归一化分数直接解释为更强通用科研能力。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

每项成绩取最早五次成功运行的中位数，不是五次总尝试。主比较只纳入覆盖全部 12 种设置的模型。1,200 秒条件额外强调 XGBoost，因此预算与提示同时变化。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v1 §3.6；采用隐藏留出集的原生指标，每格取五次成功运行的中位数。期限约束 agent 阶段，不含后续计分。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| MiniMax-M2.1-TEE · 240 s | 客流预测；10,289 条留出记录 | RMSE ↓ | 0.066846 | Kilo Code；240 s | 第 3.6 节, 第 6 页; 表 2, 第 19 页 |
| MiniMax-M2.1-TEE · 600 s | 客流预测；10,289 条留出记录 | RMSE ↓ | 0.065770 | Kilo Code；600 s | 第 3.6 节, 第 6 页; 表 2, 第 19 页 |
| MiniMax-M2.1-TEE · 1200 s | 客流预测；10,289 条留出记录 | RMSE ↓ | 0.065489 | Kilo Code；1200 s；XGBoost 提示 | 第 3.6 节, 第 6 页; 表 2, 第 19 页 |
| GPT OSS120B TEE · 1200 s | 银行客户流失；3,000 条留出记录 | AUC ↑（0–1） | 0.928000 | Kilo Code；1200 s；XGBoost 提示 | 第 3.6 节, 第 6 页; 表 2, 第 19 页 |

事实来源：[第 3.6 节, 第 6 页; 表 2, 第 19 页](https://arxiv.org/pdf/2603.05764v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

MiniMax-M2.1-TEE 领先的是相对的最佳预算汇总，不是准确率，也不代表固定预算下处处领先。仅从成功运行中取中位数，使该分数不包含完成可靠性。论文未提供精确硬件及 token 使用量，时间扩展结果也不能单独归因于更多计算。

<!-- EDITORIAL-NEXT:START -->
下一步固定提示、硬件和网络条件，只改变截止时间；将超时、无效提交全部纳入分母，并给成功条件下的质量作补充。这样可分离 XGBoost 指导、时间增加与筛选成功样本带来的效果。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
