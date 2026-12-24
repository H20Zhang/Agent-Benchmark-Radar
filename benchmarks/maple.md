# MAPLE：科学论文的多角度检索一致性

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-04` · [原始来源](https://arxiv.org/abs/2608.15624)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](maple.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/maple.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-04` |
| **核心考察** | 针对同一篇论文，按动机、方法、结果等不同研究视角发起查询，评测能否持续将它检索出来。 |
| **评测维度** | `相关性与召回` · `多模态检索` · `文档与语料库` · `数据库与表格` · `多模态与 GUI` · `回答质量` · `检索质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.15624) · [💻 代码](https://github.com/Ggballs/MAPLE) · [📦 数据](https://huggingface.co/datasets/kai-02/MAPLE) · [📊 结构化结果 JSON](../data/results/maple.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d28f6919624b960ad5def90e854a522c55e0af51) |
| **相关评测** | [MC-Search](mc-search.md) · [VisDocAgentBench](visdocagentbench.md) · [MERRIN](merrin.md) · [MuDABench](mudabench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读全部 24 页：第 1–6 节、局限、附录 A–F、查询生成与评判提示，以及表 1–25；目视核对表 5、13。

[arXiv v1, 2026-08-16](https://arxiv.org/pdf/2608.15624v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

MAPLE 从多角度查询指向同一篇科学论文，检验检索器跨方面稳定找回全文的一致性。

- **测量对象与指标口径**：AllAspect 要求某篇论文的所有关联查询均命中，AnyAspect 仅要求命中一次，AspectCoverage 先按篇平均查询命中率再对论文宏平均，并非只检三大类各命中一次（第 4.1 节）。
- **构造与任务形态**：MAPLE-Synth 从 ICLR 2026 论文的 OpenReview 讨论提炼动机、方法与实验要点，结合 LitSearch／PaSa 人工查询池的同类示例，由 GPT-5.4 生成并去上下文化查询。检索对象为完整论文，困难负例经语义搜索与全文相关性筛选，普通负例取自 ACL Anthology；例如同一篇量化论文需在“低比特动机”“具体方法”“有效实验条件”等多条查询下均进入前 20 名。
- **相比既有基准**：相比 LitSearch 将查询连至全文、PaSa 引入研究者式搜索，MAPLE 新增“多查询指向同一篇并要求跨查询一致找回”的坐标；它测检索一致性，不测综述写作或结论真伪，且 AllAspect 会随每篇查询数与难度下降，其与 AnyAspect 的差距不能单独证明模型“不理解论文”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

实验固定近 7.4 万篇科学论文语料，但文本截断上限与重复运行不确定性未完整交代。

- **语料与评测协议**：语料共 73,973 篇论文，含 210 篇目标论文与 23,739 篇挖掘困难负例；2,095 条查询中有 415 条涉及多模态证据。GPT-5.4 生成查询，DeepSeek-V4-Pro 筛选负例。
- **输入与报告边界**：文本按各模型上限截断，多模态模型使用页面截图；具体截断上限、硬件配置与重复运行不确定性未明确报告（第 3–4 节；附录 C、F）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下为精选事实单元格，成绩单位均为百分比。MAPLE-1Q 沿用相同语料、表征和排序流程，只为每篇目标论文抽取一条查询。主评测以目标论文标识判定命中，不使用答案生成评判器。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| GritLM-7B／全部查询命中 | MAPLE；210 篇目标论文 | AllAspect@20（%） | 15.7 | 整体提取文本；按模型上限截断 | 表 5，第 6 页 |
| GritLM-7B／任意查询命中 | MAPLE；210 篇目标论文 | AnyAspect@20（%） | 98.1 | 相同主实验表征 | 表 5，第 6 页 |
| GritLM-7B／查询覆盖 | MAPLE；对 210 篇论文宏平均 | AspectCoverage@20（%） | 61.8 | 论文内查询命中率的平均值 | 表 5，第 6 页 |
| GritLM-7B／MAPLE-1Q | MAPLE-1Q；210 条抽样查询 | Recall@20（%） | 60.00 | 语料、表征与排序流程相同 | 表 6a，第 7 页 |

来源：[表 5，第 6 页; 表 6a，第 7 页](https://arxiv.org/pdf/2608.15624v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

语料来源单一与模型主导的负例／查询生成约束了外推范围，且论文内部存在数字出入。

- **边界与混杂**：仅覆盖录用的 ICLR 2026 论文与生成式查询，摘要重合度过滤不能证明全文必不可少，负例仍依赖模型判断。
- **数据口径差异**：人工示例数量在附录 B（11/33/40）与表 11（48/105/47）之间冲突；摘要中的 15.7% 对应主实验整体表征结果，后续表征实验已达 24.76%（表 13）。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与下一步**：固定每篇论文的查询数与表征预算，对比整体编码与分块编码，并按论文聚类计算自举区间；复核负例并引入独立采集的研究者查询，再判断全查询失败是否反映科学内容理解不足。
<!-- EVIDENCE:next:END -->
