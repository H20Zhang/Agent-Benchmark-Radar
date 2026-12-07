# DARE-bench：区分指令忠实度与预测质量

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02-27` · [原始来源](https://arxiv.org/abs/2602.24288)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dare-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dare-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-02-27†` |
| **核心考察** | 用可验证真值同时评估机器学习建模效果与对指定数据科学流程的遵循。 |
| **评测维度** | `数据代码生成` · `ML Engineering` · `文档与语料库` · `代码与研究仓库` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.24288) · [💻 代码](https://github.com/Snowflake-Labs/dare-bench) · [📊 结构化结果 JSON](../data/results/dare-bench.json) · [📚 引用 5](https://www.semanticscholar.org/paper/c3a6d001f6970d3c53c4d7b21a0218e727a38ac9) |
| **相关评测** | [FantasticML](fantasticml.md) · [DA-Code](da-code.md) · [BuggyMLE (BuggyMLEBench-Lite)](buggymle.md) · [DeltaScience](deltascience.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dare-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dare-bench-light.svg" />
  <img alt="DARE-bench 主轨道成绩对比图（IF accuracy (%)）" src="../assets/charts/dare-bench-light.svg" width="100%" />
</picture>

<sub>IF accuracy (%) · 6 条已记录结果 · 3 个骨干模型 · 已记录最佳：69.81%（DARE-bench agent / GPT-5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dare-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

- **核对范围**：完整阅读 34 页 v1 实质正文与附录 A–M，覆盖构建提示、参考代码、工具模式、RL 设置与拒绝采样，并核对官方公开子集规模及结果。

[arXiv 2602.24288v1 · 2026-02-27](https://arxiv.org/pdf/2602.24288v1) · [官方仓库文档 · 2026-09-30](https://github.com/Snowflake-Labs/dare-bench#task-types)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DARE 将指令忠实度（IF）与预测建模质量（MM）拆为两套独立指标：前者检查预测是否与参考输出完全一致；后者在分类建模中采用 macro-F1，在回归与预测任务中采用截断 R²。输出一致属于复现代理指标，并不直接审查全部中间步骤。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：任务给定数据与操作说明，区分“严格按指定预处理、模型与随机种子复现参考输出”与“自由构建高预测质量模型”。即使另一算法在测试指标上更高，只要违背指定流程仍不计入指令忠实；建模质量轨道则直接评测预测性能。
- **训练信号解释**：GRPO 变体使用可计算奖励训练模型，但评估训练增益须同时检视忠实度与建模质量，不能只看是否产出可运行代码。
- **相比既有基准**：相比 DS-1000 强调代码测试正确性与 MLE-bench 强调预测结果，DARE 显式拆分“遵循指定分析过程”与“自由优化预测结果”两个测量目标，说明更高的预测分数并不自动代表忠实执行了用户指令。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评测协议

- **数据规模**：论文完整版评测 352 项测试任务，公开子集包含 324 项任务。
- **协议与预算**：主实验最多 5 轮交互，每次执行限时 200 秒，每题重复 3 次。
- **强化学习设置**：RL 训练采用去除组归一化与 KL 正则的 GRPO 变体，每题采样 8 条轨迹。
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

- **边界与混杂**：正文 §4.3 将分类忠实度 69.81% 误归给 Claude，而表 5 对应模型实为 GPT-5；附录限制亦存在冲突——任务提示写 10 分钟，工具模式写 3 次调用。
- **口径分离**：完整论文集与公开子集必须分开报告；合并为单一总冠军会掩盖 IF 与 MM 两类指标的不同含义。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：下一步应在同一批任务上加入中间操作日志与不依赖最终精确预测的过程审查，并冻结软件库版本、随机种子与硬件环境；通过与结果等价但流程不同的正确实现对照，检验严格输出匹配究竟惩罚了违背指令还是非实质数值差异。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
