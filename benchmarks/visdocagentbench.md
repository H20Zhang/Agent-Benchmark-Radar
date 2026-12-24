# VisDocAgentBench：跨页证据驱动的视觉文档检索

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-18` · [原始来源](https://arxiv.org/abs/2608.17889)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](visdocagentbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/visdocagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-18` |
| **核心考察** | 在统一页面排序协议下，比较静态排序模型与迭代视觉／OCR 智能体的视觉文档检索。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `多模态检索` · `文档与语料库` · `数据库与表格` · `代码与研究仓库` · `多模态与 GUI` · `检索质量` · `效率与成本` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.17889) · [💻 代码](https://github.com/hulx2002/VisDocAgentBench) · [📦 数据](https://huggingface.co/datasets/hulx2002/VisDocAgentBench) · [📊 结构化结果 JSON](../data/results/visdocagentbench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/c82c8f676c2bfd0e1c39bfb7cc167a3c317b4a94) |
| **相关评测** | [MC-Search](mc-search.md) · [MERRIN](merrin.md) · [Agent Retrieval Bench](agent-retrieval-bench.md) · [DocsQA](docsqa.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/visdocagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/visdocagentbench-light.svg" />
  <img alt="VisDocAgentBench 主轨道成绩对比图（Overall R@1 (%)）" src="../assets/charts/visdocagentbench-light.svg" width="100%" />
</picture>

<sub>Overall R@1 (%) · 5 条已记录结果 · 2 个骨干模型 · 已记录最佳：67.5%（直连 · Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/visdocagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 30 页正文及附录 A–H，涵盖路径构建、全文审查、全部工具与排序协议、资源、分层结果、完整成功／失败轨迹和许可；目视核对表 3、5 与图 3。未复现实验或重新审计 100 篇源文档。

[arXiv 2608.17889v1 · 2026-08-18](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

VisDocAgentBench 以跨页隐含语义桥构造视觉文档检索路径，让静态检索器与多步 agent 在统一页面排名终点上可比。

- **测量对象与构造**：从 10 个主题各选 10 篇 2026 年论文渲染 2,375 页（2,324 个正文页用于造题）。GPT-5.5 提取查询锚点、隐藏语义桥与视觉目标描述，结合嵌入候选与 VLM 复核生成直接、单桥、双桥路径；1,522 条候选经一名作者与独立 AI 在全文上下文均打分 ≥ 60/100 后，保留每级 40 题、共 120 个唯一目标。
- **隐桥查询与消歧边界**：查询保留关系但隐藏桥实体、标题、页号与精确图注（如先识别任务失败分类，再找对应名称的黄色示例页），仅靠终点外观易命中相似错页；全文检查与强检索器前 10 负例审查降低了多解风险，但非全库穷举人工标注。
- **相比既有基准**：相比 MMDocIR／IRPAPERS 的页面检索与 ViDoRAG 的最终问答，本基准统一了静态排序器与迭代 agent 的页面排名接口，并将潜在证据路径、发现、查看和最终排序分开记录；但仅含 6 条跨文档路径，尚不能作为成熟的大规模跨文档评测。

[来源](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

实验区分一次性静态排序与 12 步工具迭代，统一按前 10 已发现页面的目标排名计分。

- **评测协议与双路线索引**：静态检索一次排名全库页面；agent 最多执行 12 步单操作，必要时追加一次只排序调用。视觉路线用 Qwen3-VL-Embedding-8B，OCR 路线用 PaddleOCR-VL-1.6 后接 Qwen3-Embedding-8B；两者均可每批查看最多 10 页并裁剪，搜索仅返回不含文档身份的句柄与分数（无摘要）。
- **评分口径与模型设置**：最终提交最多 10 个不同已发现页面（候选充足时须恰好 10 个）；R@1、R@10、MRR@10 分别计唯一目标排第一、进前十和截断倒数排名均值，无效输出计零且 rationale 不评分。支持的模型推理强度为 medium，开源 Qwen3.5-397B-A17B 用 16 张 A100 BF16 并对照开关 thinking。

[来源](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 直接匹配到双桥检索的差距

全部分母 120；L1／L3 各 40。Nemotron 是一次静态 MaxSim 排名，另两者为相同视觉索引上的 12 步 agent；并非等计算量。agent 的第一名准确率更高，不表示其前十覆盖对每个静态检索器都更高。

| 视觉检索系统 | 全部 R@1（%） | L1 R@1（%） | L3 R@1（%） | 全部 R@10（%） |
| --- | --- | --- | --- | --- |
| Nemotron ColEmbed | 40.00 | 97.50 | 2.50 | 70.00 |
| GPT-5.6-sol | 61.67 | 85.00 | 40.00 | 68.33 |
| Claude Opus 5 | 67.50 | 92.50 | 47.50 | 75.00 |

事实位置：表 3、12，PDF 第 9、23 页 · [来源](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 支持页使目标更容易进入候选，但排序仍有损失

相同 40 道 L3 查询、语料和 12 步工具预算；干预先加入无角色标签的金标准支持页。R@10 增加 22.50 个百分点，R@1 只增加 5.00，分别代表覆盖与最终排序，不能当成回答准确率。

| GPT-5.6-sol／视觉 L3 条件 | R@1（%） | R@10（%） | MRR@10（%） |
| --- | --- | --- | --- |
| 标准初始化 | 40.00 | 52.50 | 43.36 |
| 预先提供全部支持页 | 45.00 | 75.00 | 55.19 |

事实位置：表 5，PDF 第 11 页 · [来源](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

视觉索引与多步迭代在深层路径上展现优势，但索引模型差异、工具副作用与条件漏斗口径限制了直接外推。

- **边界与混杂**：同 planner 下视觉检索普遍胜过 OCR 索引，但两索引模型不同，且移除裁剪反而将视觉 R@1 从 61.67 提至 64.17，不能泛称每种视觉工具都有益；agent 增益亦伴随额外推理与输入成本。提供金标支持页能提覆盖却不保证排第一；仅 120 条英文科学文档题、作者主导构造、无重复区间与仅 6 条跨文档案例限制外推，且公开标注许可不等同全部源文档可再分发。
- **对照与统计澄清**：“OCR-Text”仅指全库搜索表示，两条 agent 路线均可查看图像与裁剪，并非纯文本与视觉模型的隔离实验。图 3 是以已发现／已查看目标为条件的漏斗，其 OCR 末端 42 例不同于表 3 全量 120 题中排第一的 44 例；支持页干预免费预给金标内容，等步数不等于等 token 或信息预算，且闭源模型温度、输出上限与重复区间未完整给出。
- **未覆盖缺口与下一步**：配平 planner、实际 token／图像预算与候选暴露量，对照视觉、OCR 与混合索引；分列未发现、发现未查看、已查看但排序错三类错误，为支持页干预增设等信息量非金标对照，并扩展跨文档、表单与多语种样本后报告多随机种子配对区间。

[来源](https://arxiv.org/pdf/2608.17889v1)
<!-- EVIDENCE:limitations:END -->
