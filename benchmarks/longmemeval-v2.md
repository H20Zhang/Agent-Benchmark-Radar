# LongMemEval-V2：工作流和文件工具怎样帮助找回行动历史

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-05` · [原始来源](https://arxiv.org/abs/2605.12493)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](longmemeval-v2.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/longmemeval-v2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-05†` |
| **核心考察** | 大量网页智能体轨迹中的环境状态、操作流程和易错点。 |
| **评测维度** | `长期召回` · `状态更新` · `多模态记忆` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `检索质量` · `轨迹质量` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.12493) · [💻 代码](https://github.com/xiaowu0162/LongMemEval-V2) · [📊 结构化结果 JSON](../data/results/longmemeval-v2.json) · [📚 引用 46](https://www.semanticscholar.org/paper/0a664e226ad908e615063af230a87cfeaeee5d94) |
| **相关评测** | [LifeTrail](lifetrail.md) · [OmniMemBench](omnimembench.md) · [AstroMemBench](astromembench.md) · [R²-MobileMemory](r2-mobilememory.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/longmemeval-v2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/longmemeval-v2-light.svg" />
  <img alt="LongMemEval-V2 主轨道成绩对比图（Accuracy）" src="../assets/charts/longmemeval-v2-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 34 条已记录结果 · 3 个骨干模型 · 已记录最佳：81.37%（OPS-Agentic-Memory-v1 / GPT-5.4-mini + DeepSeek-V4-Pro (agent controller); Qwen3.5-9B (fixed reader)） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/longmemeval-v2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读正文第 1—6 节与附录 A—E，包括标注、评分细则、全部列出的控制器 / 沙箱提示、消融、案例和局限。表格已核对，未独立测量截图像素或曲线，也未运行代码。

[arXiv 2605.12493v1 (2026-05-12)](https://arxiv.org/html/2605.12493v1)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

LongMemEval-V2 将长期记忆问答扩展至大规模网页操作轨迹，并对比基于检索池与基于文件工作流的证据搜集方案。

- **测量对象与构造**：依次写入预收集网页轨迹，先搜集紧凑多模态证据，再交由固定读取器回答 451 道题，分别检验静态状态、动态变化、工作流、陷阱与错误前提识别；其中 AgentRunbook-R 使用状态 / 事件 / 笔记池，AgentRunbook-C 则通过清单、流程指引与检查脚本搜索文件。
- **相比既有基准**：相比原版 LongMemEval 的对话记忆问答，LongMemEval-V2 将核心证据转向用户—智能体工具调用历史，并比较文件 / 编码工具与检索式工作流；它并非简单拉长原版历史，新题目与控制器设置使跨版本分数不能直接相减（此为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

以下评测协议、历史档位与模型配置界定了主实验的可比范围：

- **历史档位**：Small 为各域共享 100 条轨迹、约 25M tokens；Medium 每题约 500 条轨迹、约 115M tokens。
- **读取与控制器协议**：固定读取器为 Qwen3.5-9B（上限 200K tokens，温度 0.6、top-p 0.95）；R 控制器为开启思考的 Qwen3.5-9B 配 Qwen3-Embedding-8B，编码控制器为 Codex 0.117.0 中的 GPT-5.4-mini xhigh，查询并发上限为 3。
- **评分规则**：结构化答案采用匹配评分，陷阱与错误前提题由 GPT-5.2 medium 评判。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主表比较同时包含控制器差异

共用回答器与上下文上限，但控制器模型随方案变化；C对Codex是更接近匹配的控制器比较。延迟仅为查询阶段，不是全生命周期成本。

每档451题，主结果包含前提错误题。

| 系统 | Small准确率（%） | Small查询延迟（秒） | Medium准确率（%） | Medium查询延迟（秒） |
|---|---|---|---|---|
| RAG: query→slice+notes | 51.0 | 0.2 | 45.9 | 0.3 |
| AgentRunbook-R | 58.6 | 26.9 | 57.0 | 25.8 |
| Codex | 69.9 | 177.2 | 68.7 | 185.8 |
| AgentRunbook-C | 74.9 | 108.3 | 70.1 | 139.9 |

定位：表2：主要方法 · [原文](https://arxiv.org/html/2605.12493v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 辅助函数的收益并非所有切分都一致

同一编码控制器；去掉辅助函数降低Small成绩，却略提高Medium，不能声称全面有益。

同一编码控制器与各档451题。

| 配置 | Small准确率（%） | Medium准确率（%） |
|---|---|---|
| AgentRunbook-C | 74.9 | 70.1 |
| AgentRunbook-C without workflow | 70.1 | 64.1 |
| AgentRunbook-C without helper functions | 71.4 | 71.8 |

定位：表2：编码控制器消融 · [原文](https://arxiv.org/html/2605.12493v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 理想证据试验采用不同题集和回答方式

直接QA，不是主实验的上下文收集任务；同时改变证据选择与笔记，不能作为主分数的硬上限。

排除前提/弃答题的先导子集；表中未报告精确题数，不能视为完整451题主结果。

| 模型 | 直接理想轨迹（%） | 理想片段加笔记（%） |
|---|---|---|
| Qwen3.5-9B (thinking) | 59.6 | 82.5 |
| GPT-5.4-mini (medium) | 65.3 | 86.3 |

定位：图4的先导实验、附录B · [原文](https://arxiv.org/html/2605.12493v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

文件工作流脚手架改善了所测准确率与查询延迟取舍，但未检验实时任务执行或终身更新收益，且样本筛选与输入元数据仍需审计。

- **证据支持与结论边界**：AgentRunbook-C 保留原始轨迹并执行证据搜集（最多选 20 个状态、返回 200K 词元上下文），而非将全档案压缩为摘要；题目经筛选使强模型无历史时出错，不能外推至自然请求分布；UNKNOWN 记 0，陷阱题只需一条正确且无矛盾见解，前提题亦接受说明无法核验实时实例。
- **统计与元数据混杂**：表 1 历史规模上限为 498 会话而正文称约 500 会话，不应表述为每题恰有 500 会话；两档均值 72.5 / 69.3 / 48.5 分别对应 C、Codex、slice+notes（48.5 并非全部 RAG 上限，AgentRunbook-R 为 57.8）；查询模板含 `question_type` 与 `original_goals` 元数据，归因前须确认各基线输入权限一致。
- **未覆盖缺口与下一步**：在同一控制器与成本预算下比较 R 与 C，分别计量写入、查询与读取成本；保持 Small / Medium 证据种子一致并拓展新环境，再加入有 / 无历史的可执行后续任务。
<!-- EVIDENCE:limitations:END -->
