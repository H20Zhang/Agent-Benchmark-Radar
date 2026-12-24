# DSAEval：持续会话中的多模态数据科学

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-01-20` · [原始来源](https://arxiv.org/abs/2601.13591)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dsaeval.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dsaeval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-01-20†` |
| **核心考察** | 在表格、图像与文本数据上进行连续多轮数据科学项目，并综合评价推理、代码和结果。 |
| **评测维度** | `端到端分析` · `对话与长期历史` · `文档与语料库` · `数据库与表格` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `执行成功` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2601.13591) · [💻 代码](https://github.com/AMA-CMFAI/DSAEval) · [📊 结构化结果 JSON](../data/results/dsaeval.json) · [📚 引用 11](https://www.semanticscholar.org/paper/4085251a5d889f7673af3bcfe0df3d35d462bbe3) |
| **相关评测** | [FDABench2](fdabench2.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) · [KramaBench](kramabench.md) · [FDABench](fdabench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dsaeval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dsaeval-light.svg" />
  <img alt="DSAEval 主轨道成绩对比图（Mean overall score (0–10)）" src="../assets/charts/dsaeval-light.svg" width="100%" />
</picture>

<sub>Mean overall score (0–10) · 6 条已记录结果 · 4 个骨干模型 · 已记录最佳：8.164（DSAEval notebook agent / Claude Sonnet 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dsaeval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

- **核对范围**：完整阅读 35 页 v3 正文与附录 A–K，覆盖验证流程、全部提示、完整代码与报告示例、所有评审表、完整权重扫描与错误审查。
- **版本修订**：v3 共评测 13 个模型，而非旧笔记所记录的 11 个。

[arXiv 2601.13591v3 · 2026-09-07](https://arxiv.org/pdf/2601.13591v3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DSAEval 使用持久化、多问题 notebook 会话并输出结构化报告，衡量多模态数据科学分析能力。总分按 0.3 / 0.3 / 0.4 综合推理、代码与结果，再平均 Claude-Haiku-4.5 和 GPT-5.1 的评审；该分数是量表评分，不是执行成功百分比。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：问题按数据集组织为持续 notebook 会话，前面生成的数据对象与分析可被后续问题复用；输出不只短答案，还包括推理、代码与结果报告。典型流程是先清洗数据并作图，再回答依赖前一步处理的统计问题，最后解释结论。
- **观测与评分机制**：多模态配置允许模型查看图像输出，纯文本配置只能利用对应文本信息，因此比较涉及可用观测差异而非单一答案格式；双裁判分别评估推理、代码和结果后再组合计分。
- **相比既有基准**：相比 DS-1000 的独立代码片段与 DA-Code 的单任务流程，DSAEval 新增累积式多问题上下文、图像反馈与报告式评分。该坐标不能直接与二元执行成功率比较，也不等同于长期跨项目记忆。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评测协议

- **语料规模**：包含 641 题与 285 个数据集。
- **协议与预算**：单次会话最多 20 轮，每轮执行超时 1 小时，评测环境提供 4 张 A100 80 GB GPU。
- **评审校准**：三位博士候选人基于 Gemini-3-Pro 的完整日志校准裁判，未覆盖全部 agent 风格。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v3 双评审协议，分数范围 0–10。CV 行在同一模型下比较关闭／启用图像观察，论文未明确这些类别的样本数。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Claude-Sonnet-4.5 · 总体 | 641 个分配任务；缺失输出规则不清楚 | 平均总分（0–10） | 8.164 | 采用正文报告值；双评审 | 第 5 节, 第 7 页 |
| MiMo-V2-Pro · 总体 | 641 个分配任务；缺失输出规则不清楚 | 平均总分（0–10） | 7.912 | 相同会话预算；双评审 | 第 5 节, 第 7 页 |
| Qwen3-VL-30B · CV | CV 子集；配对任务数未明确 | 文本 → 多模态（0–10）；相对增益；差值的 90% CI | 4.07 → 4.53; +11.30%; [0.0, 0.9] | 10,000 次配对 bootstrap 重采样 | 表 2, 第 6 页; 第 4.1 节, 第 7 页 |
| GPT-5-nano · CV | CV 子集；配对任务数未明确 | 文本 → 多模态（0–10）；相对增益；差值的 90% CI | 5.53 → 5.88; +6.33%; [-0.3, 0.9] | 10,000 次配对 bootstrap 重采样 | 表 2, 第 6 页; 第 4.1 节, 第 7 页 |

事实来源：[第 5 节, 第 7 页; 表 2, 第 6 页; 第 4.1 节, 第 7 页](https://arxiv.org/pdf/2601.13591v3)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

- **边界与混杂**：多模态提升表现为相对变化，但部分配对置信区间包含零；无效输出的处理规则未完整说明，且正文报告的 Claude 总分 8.164 与附录两位评审汇总均值略有差异。
- **污染与真值风险**：公开来源污染以及一个时间序列参考划分矛盾仍是主要风险；评审者之间一致不能证明参考真值无误。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：下一步应固定同一会话与预算，对图像观察、文本替代描述及会话状态重置做配对干预，并将自动数值校验与独立盲审并列评分，以检验多模态增益究竟源于更正分析错误，还是迎合报告裁判偏好。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
