# StatABench：统计判断、工具执行与分析报告

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-06-22` · [原始来源](https://arxiv.org/abs/2606.22977)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](statabench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/statabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-06-22†` |
| **核心考察** | 同时评估统计知识、工具选择与参数设置，以及开放式建模和报告。 |
| **评测维度** | `端到端分析` · `统计与因果` · `业务语义与交付` · `文档与语料库` · `回答质量` · `轨迹质量` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.22977) · [💻 代码](https://github.com/youxin01/StatABench) · [📊 结构化结果 JSON](../data/results/statabench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/237728a651e017c40279683f250603ee1329c8cd) |
| **相关评测** | [CausalDS](causalds.md) · [DSArena](dsarena.md) · [FDABench2](fdabench2.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/statabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/statabench-light.svg" />
  <img alt="StatABench 主轨道成绩对比图（Accuracy (%)）" src="../assets/charts/statabench-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 8 条已记录结果 · 3 个骨干模型 · 已记录最佳：68.6%（LangChain MCP / GPT-5.1） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/statabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

- **核对范围**：完整阅读 28 页 PDF 正文、附录 A–I、全部提示词、工具函数及两份嵌入的生成报告（文本提取中含多余分页字符，物理 PDF 为 28 页）。

[arXiv 2606.22977v1 · 2026-06-22](https://arxiv.org/pdf/2606.22977v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

StatABench 通过封闭题（Stat-Closed）与开放报告任务（Stat-Open）联合评测统计判断、工具调用与分析写作。Stat-Closed 共 404 题（其中 198 题需调用 35 个函数的工具集完成实践任务，属子集而非额外题库），Stat-Open 含 30 项输出报告的建模任务；封闭题混用直接匹配与语义判断，开放报告采用量表打分而非执行成功标签。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：封闭部分区分概念判断与统计工具实践，开放部分要求选模、分析并形成报告。典型流程是在面对两组样本时检查检验前提、调用统计函数、解释效应量与不确定性，开放报告还须论证方法选择的合理性。
- **诊断与评分权衡**：分轨设计能暴露概念知识与工具落地之间的落差，但也引入开放报告裁判的偏好因素。
- **相比既有基准**：相比 DS-1000 侧重功能代码检查，StatABench 同时覆盖概念选择、统计工具执行与开放报告；而 StatFormBench 则将执行前的问题界定单独拆出。其演化坐标强调统计判断本身，而非仅生成可运行的分析代码。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评测协议

- **推理与工具限制**：评测温度统一设为 0，关闭 Qwen3-8B 的思考模式；每个交互轮次最多允许 5 次工具调用，但整体运行时限未在文中明确。
- **开放任务协议**：Stat-Open 的两个框架均基于 DeepSeek-V3 运行，并由 Gemini 3 Pro 负责自动评审。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v1 表 3–5，印刷页 7–8。封闭结果为题目准确率，开放结果为评审／人工量表分数，不应混合汇总。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| GPT-5.1 + LangChain MCP | Stat-Closed；404 题 | 准确率（%） | 68.6% | T=0；SAToolKit | 表 3, 第 7 页 |
| DeepSeek-V3 + LangChain MCP | 实践子集；198 题 | 准确率（%） | 53.54% | T=0；统一工具集 | 表 4, 第 7 页 |
| DeepSeek-V3 + CrewAI | 实践子集；198 题 | 准确率（%） | 85.35% | T=0；更换框架 | 表 4, 第 7 页 |
| DeepSeek-V3 + MathModelAgent | Stat-Open；30 项任务；人工子集数量不明 | 评审／人工量表均分（0–100） | 61.86 / 61.17 | Gemini 3 Pro；七项指标 | 表 5, 第 8 页 |
| DeepSeek-V3 + LLM-MM-Agent | Stat-Open；30 项任务；人工子集数量不明 | 评审／人工量表均分（0–100） | 54.29 / 52.62 | Gemini 3 Pro；七项指标 | 表 5, 第 8 页 |

事实来源：[表 3, 第 7 页; 表 4, 第 7 页; 表 5, 第 8 页](https://arxiv.org/pdf/2606.22977v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

- **边界与混杂**：实践题与基础题之间的成绩落差来自不同题目集合，不能当作工具使用消融；表 5 的均分直接对 7 项展示指标求平均，而非四个高层维度等权。
- **评审一致性与污染风险**：人工子集规模与评审人数表述不清，MathModelAgent 在“实践科学性”维度的一致度仅 κ = 0.092；扰动筛选同样不能证明数据无污染。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：下一步应将同一统计问题以概念问答、工具执行与开放报告三种形式配对呈现，在固定主干与预算下由独立统计专家盲审前提检验、效应解释与误差控制，以区分差距源于统计知识、工具接口还是报告评分偏好。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
