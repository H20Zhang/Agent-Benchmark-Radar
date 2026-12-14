# KramaBench：噪声数据湖中的发现、清洗与整合

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-06-06` · [原始来源](https://arxiv.org/abs/2506.06541)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](kramabench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/kramabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · ↗ 过渡 (Transition) · `2025-06-06†` |
| **核心考察** | 在杂乱异构数据湖上完成发现、清洗、整合、分析与建模的端到端管线。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `数据理解与探索` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2506.06541) · [💻 代码](https://github.com/mitdbg/Kramabench) · [📦 数据](https://huggingface.co/datasets/eugenie-y/KramaBench) · [🌐 项目](https://kramabench.org/) · [📊 结构化结果 JSON](../data/results/kramabench.json) · [📚 引用 63](https://www.semanticscholar.org/paper/80ef8f88487dadb5573e16af7d75fec35695955b) |
| **相关评测** | [FDABench2](fdabench2.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [AI4Sci-Bench](ai4sci-bench.md) · [Dream-Folding-Bench](dream-folding-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/kramabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/kramabench-light.svg" />
  <img alt="KramaBench 主轨道成绩对比图（Overall score）" src="../assets/charts/kramabench-light.svg" width="100%" />
</picture>

<sub>Overall score (%) · 24 条已记录结果 · 10 个骨干模型 · 已记录最佳：73.7%（RADAR / DeepSeek-V4-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/kramabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读正文第 1–6 节、伦理与复现声明以及附录 A–H（30 页）；核对表 5 的版面。

[arXiv 2506.06541v3 · 2026-03-05](https://arxiv.org/pdf/2506.06541v3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

KramaBench v3 在六个领域的 1,764 个文件、24 个数据来源上构造 104 个端到端任务与 633 个子任务，重点评测噪声数据湖中的发现、清洗与整合能力。

- **测量对象与构造**：评测同时考察最终答案、代码覆盖关键操作的比例，以及在给定正确文件时完成子任务的能力；输入设置分为 Full（整个文件湖）、Oracle（仅提供正确文件）与 Trimmed（最多上传十个文件）。
- **系统与联网边界**：DS-Guru 先采样每个文件再生成 Python（few-shot 版本据执行错误修复）；smolagents DR 迭代读文件、执行代码并调整计划，Reflexion 另加评估与反思代理。开源实验全程断网，而商业网页工具无法保证完全禁用联网，两类系统不能视为同协议排名。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->相比 DS-1000 提供已有代码与局部上下文、DA-Code 增加交互式分析，KramaBench 将从噪声数据湖发现、清洗并整合输入置于测量中心，新增输入准备与源选择成本坐标，但并未验证跨任务记忆复用。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/pdf/2506.06541v3)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

端到端任务分数由多类混合评分函数汇总并放大到 0–100，不能等同于二元全对率。

- **协议与控制**：精确字符串或数值采用二元匹配，近似数值按相对绝对误差计分，列表按 F1 计分，部分语义匹配依赖 LLM；每题得 0–1 分后再求均值乘 100。非星号结果通常为三次运行的均值与标准差，同系统下的 Full / Oracle 对照比跨框架总榜更适合解释检索影响。
- **预算披露边界**：原文未给出完整统一的代理步数或 token 上限，DS-Guru 的迭代与采样消融另行列出。

[来源](https://arxiv.org/pdf/2506.06541v3)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 相同模型下的输入与框架对照（选取结果）

104 个任务；每题答案分数的均值×100，非二元完成率；三次运行的均值±标准差；开源系统断网；同一行比较 Full 与 Oracle。

| 系统 | 模型 | Full 分数（0–100） | Oracle 分数（0–100） |
| --- | --- | --- | --- |
| DS-Guru few-shot | GPT-o3 | 24.98 ± 1.25 | 43.71 ± 1.94 |
| smolagents DR | Claude-3.7 | 55.83 ± 3.41 | 60.67 ± 1.23 |
| smolagents Reflexion | Claude-3.7 | 55.37 ± 3.36 | 62.81 ± 3.10 |

事实位置：表 5，PDF 第 7 页；评分定义见表 3 和附录 G.1，第 4、29 页 · [来源](https://arxiv.org/pdf/2506.06541v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

同模型 Full / Oracle 对照表明筛出正确文件确有助益，但收益高度依赖框架，且原文多处报告冲突须一并保留。

- **边界与混杂**：Reflexion 在 Full 下与单代理 DR 接近，不足以证明所有多代理设计无效；模糊答案评分、版本间方法变动及人类对照完整题数与裁判模型披露不全均限制了外推。
- **原文数值冲突**：表 5 / 11 的 OpenAI DR 裁剪输入结果为 52.18，正文误写为另一系统的 58.12；“Oracle 只提升 0–7 点”未覆盖 DS-Guru / GPT-o3 的 18.73 点提升；附录表 9 有一行 GPT-o3 与主表不一致；隐去真实名称的输入究竟覆盖 20% 还是全部任务在正文中亦不一致，不据此做精确因果归因。
- **未覆盖缺口与下一步**：固定模型、动作与 token 预算，在 Full / Oracle / 正确中间表三条件下同时比较迭代检索与预构建目录，并记录逐操作错误、增量更新成本与重复任务复用收益。

[来源](https://arxiv.org/pdf/2506.06541v3)
<!-- EVIDENCE:limitations:END -->
