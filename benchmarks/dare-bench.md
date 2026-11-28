# DARE-bench：区分指令忠实度与预测质量

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02-27` · [原始来源](https://arxiv.org/abs/2602.24288)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dare-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

完整阅读 34 页 v1 的实质正文与附录 A–M，包括构建提示、参考代码、工具模式、RL 设置与拒绝采样；另核对官方公开子集规模及结果。

[arXiv 2602.24288v1 · 2026-02-27](https://arxiv.org/pdf/2602.24288v1) · [官方仓库文档 · 2026-09-30](https://github.com/Snowflake-Labs/dare-bench#task-types)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DARE 将指令忠实度与预测建模质量分开。前者比较预测是否与参考完全一致；分类建模使用 macro-F1，回归与预测使用截断 R²。输出一致只是复现代理指标，不会直接审查全部中间操作。

<!-- EDITORIAL-METHOD:START -->
任务提供数据和操作说明，区分“照指定过程得到参考输出”与“自由建立较好预测器”。示意流程是按给定预处理、模型与随机种子生成预测：即使另一个算法的测试性能更高，只要违背指定操作，也不能算指令忠实；建模质量轨道则关心预测指标。GRPO 变体用可计算奖励训练模型，但训练增益需要同时检查忠实度与任务质量，不能只看是否产生可运行代码。

编辑比较：DS-1000 强調代码在测试上的正确性，MLE-bench 强调预测结果；DARE 将“遵循指定分析过程”与“自由优化结果”拆成两个测量目标。这个分离提醒使用者：更高预测分数不必然代表执行了用户要求。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

论文评测 352 项测试任务，公开子集则有 324 项。主实验最多五轮，每次执行 200 秒，每题重复三次。RL 使用不做组归一化和 KL 正则的 GRPO 变体，每题八条轨迹。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

论文完整版分类子集：每种任务 74 题，各重复三次。IF 为输出完全一致的准确率；MM 为平均 macro-F1 乘以 100。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| gpt-5 · Classification-IF | 74 题 × 3 次运行 | IF 准确率（%） | 69.81% | 指定预处理、模型与随机种子 | 表 5, 第 7 页 |
| Claude-Sonnet-3.7 · Classification-MM | 74 题 × 3 次运行 | MM macro-F1 × 100 | 61.03 | 自由建模，与数据标签比较 | 表 5, 第 7 页 |
| Qwen3-4B Baseline | IF／MM：各 74 题 × 3 次运行 | IF（%）／MM macro-F1 × 100 | 3.60% / 5.23 | 未微调模型；主评测框架 | 表 6, 第 8 页 |
| Qwen3-4B + RL | IF／MM：各 74 题 × 3 次运行 | IF（%）／MM macro-F1 × 100 | 38.96% / 39.44 | 训练 T=1、top-p=0.95；按主协议评测 | 表 6, 第 8 页; 表 13, 第 17–18 页 |

事实来源：[表 5, 第 7 页; 表 6, 第 8 页; 表 6, 第 8 页; 表 13, 第 17–18 页](https://arxiv.org/pdf/2602.24288v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

§4.3 将分类忠实度 69.81% 误写为 Claude 的成绩，表 5 对应模型实际为 GPT-5。附录限制也不一致：任务提示写十分钟，工具模式写三次调用。完整论文集与公开子集应分开；单一总冠军会掩盖不同指标的含义。

<!-- EDITORIAL-NEXT:START -->
下一步在同题上加入中间操作日志与不依赖最终精确预测的过程审查，并冻结库、随机种子和硬件；与结果等价但流程不同的正确实现对照，检验严格匹配到底惩罚了违令还是非实质数值差异。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
