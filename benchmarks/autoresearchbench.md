# AutoResearchBench：定位目标论文并发现未知大小的论文集合

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-04 · 论文 v1` · [原始来源](https://arxiv.org/html/2604.25256v1)<br>
> **Claude-Opus-4.6 / ReAct — Deep Research accuracy: 9.39%**；**Gemini-3.1-Pro-Preview / ReAct — Wide Research IoU: 9.31%**<br>
> <sub>表 2 受控 ReAct 比较中的分项最佳；不混入只跑 50 题的端到端系统测试，也不把 IoU 当准确率。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](autoresearchbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/autoresearchbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-04-01†` |
| **核心考察** | 考察科学文献中的目标论文追踪、条件约束、开放集合搜集和停止判断。 |
| **评测维度** | `相关性与召回` · `文档与语料库` · `代码与研究仓库` · `回答质量` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2604.25256) · [💻 代码](https://github.com/CherYou/AutoResearchBench) · [📦 数据](https://huggingface.co/datasets/Lk123/AutoResearchBench) · [📊 结构化结果 JSON](../data/results/autoresearchbench.json) · [📚 引用 14](https://www.semanticscholar.org/paper/86f82b41dab50da936b9454d169a633e9051d361) |
| **相关评测** | [BrowseComp-Plus](browsecomp-plus.md) · [DeepResearch Bench](deepresearch-bench.md) · [MC-Search](mc-search.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/autoresearchbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/autoresearchbench-light.svg" />
  <img alt="AutoResearchBench 主轨道成绩对比图（Deep Research Accuracy）" src="../assets/charts/autoresearchbench-light.svg" width="100%" />
</picture>

<sub>Deep Research Accuracy (%) · 26 条已记录结果 · 13 个骨干模型 · 已记录最佳：9.39%（直连 · Claude Opus 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/autoresearchbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：28 页正文第 1–5 节及附录 A–G，涵盖构造审核、运行与工具细节、完整提示与案例；实际运行分母和审核协议冲突尚未解决。
- **主来源版本**：[arXiv v1, 2026-04-28](https://arxiv.org/pdf/2604.25256v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：与 SAGE 的“目标论文／开放集合”二分法相近，AutoResearchBench 进一步加入对抗难度筛选、无答案题以及同时惩罚漏检与多报的集合交并比（IoU）。
- **测量坐标变化**：它显著提高了学术文献检索约束压力，但摘要化工具接口与有效分母披露缺口仍限制对低分原因的直接归因。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

AutoResearchBench 以超大规模 arXiv 文献库上的精确目标定位（Deep）与未知规模集合发现（Wide）作为双轨测量对象。

- **测量对象与构造**：基于 DeepXiv 超过 300 万篇 arXiv 论文构造 600 道 Deep 题与 400 道 Wide 题。Deep 通过全文细节、引用关系及弱化词面线索定位唯一论文，另改动核心条件生成 60 道无答案题，并筛除 GPT-5.4 改写搜索、Sonnet/Flash 代理及 10 分钟人类检索轻松解出的题目。
- **集合构造与指标**：Wide 从主题候选提炼多重约束并逐篇审核全文，每题标准集合含 2–34 篇（平均 9.23 篇）；Deep 采用预测集合与金标集合完全相等的准确率，Wide 采用逐题集合交并比 IoU 均值，同时惩罚漏检与多报。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 2 与表 3 时，必须保留“仅搜索且返回压缩摘要”的受限工具接口以及与端到端产品轨道的区分。

- **评测协议与循环控制**：主轨道采用单一 `search` 工具的 ReAct 循环（最多 30 轮、11 万 token 软上下文、每轮最多 4,096 新 token、温度 0.6、默认返回 10 篇），经官方 API 或 SGLang 执行；工具错误或上下文／轮次上限均触发终止。
- **关键接口限制**：尽管 DeepXiv 存储全文，代理可见的 `search_evidence` 仅取正文首个可用片段再经辅助 LLM 压缩，且不提供单独的全文打开工具。
- **轨道与采样口径**：端到端商业产品另在随机 50 题子集上评测，不与 600 题主轨道等价；多次采样报告 Deep `pass@k` 与 Wide `oracle best@k`，后者并非无金标可部署选优。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 已报告主轨道成绩与成本

Deep标称600题、Wide400题；具体有效Deep分母未解，数字按原表报告。时间为每题平均秒数，IoU为逐题集合交并比均值×100；共享search-only ReAct但模型推理实现不同。

| 模型 | Deep准确率（%） | Deep秒数 | Wide IoU（%） | Wide秒数 |
|---|---|---|---|---|
| GPT-5.4 | 7.44 | 72.5 | 8.12 | 115.98 |
| Gemini-3.1-Pro-Preview | 7.93 | 1221.4 | 9.31 | 235.3 |

事实来源：表 2；附录表 8–9 · [论文](https://arxiv.org/pdf/2604.25256v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 同框架的文献搜索后端替换

同ReAct与名义600/400题，Deep分母缺口同上；百分数与每题平均调用数。开放网搜为Jina且偏向arXiv，DeepXiv索引和摘要方式不同。

| Gemini-3.1-Pro 后端 | Deep准确率（%） | Wide IoU（%） | Wide调用数 |
|---|---|---|---|
| 开放网页搜索 | 6.82 | 7.37 | 2.92 |
| DeepXiv | 7.93 | 9.31 | 3.49 |

事实来源：表 3 · [论文](https://arxiv.org/pdf/2604.25256v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **低分需限定于受控接口与样本**：主 ReAct 轨道中 `Claude-Opus-4.6` Deep 为 9.39%、`Gemini-3.1-Pro-Preview` Wide IoU 为 9.31%，但独立 50 题产品轨道上 GPT Deep Research 答对 11/50，不能泛称所有系统均低于 10%；同时全文细节题配压缩摘要接口，使低分无法单纯归因于科研推理不足。
- **空集基线与分母核验缺口**：Deep 标称含 10% 无答案题且按集合精确匹配，按公式恒输出空集即得 10%；因原文未报告该基线也未说明主表有效分母，“最高仅 9.39%”的解读必须保留这一核验限定。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：模型与人工筛难使题集刻意对抗特定系统，不代表自然文献检索分布；有限搜索无法形式化证明无答案或集合穷尽，额外预测 96% 无效的人工审核亦缺少样本量；辅助摘要模型、候选累计策略与语料时间边界均影响结果。
- **来源内部冲突**：Deep 标称 600 题（含 60 空集），但 9.39% 等数字不符合单次 600 题二元均值步长；Wide 审核在正文第 2.2.2 节要求三模型全票加全面人工审核，而附录 D.2 写多数票、50% 抽样与 75% 精度阈值；补充池 704 题／4,887 篇到最终 400 题／3,692 篇的转换不足；表间存在冲突（Sonnet Wide 表 2 为 5.83% 对附表 9 为 4.96%，DeepSeek 表 2 为 7.70% 对表 4 为 5.96%，错误分析 Opus 4.5 对主表 4.6），且相关工作称 SAGE“无交互环境”与 SAGE 原文 MCP 实验不符。
- **未覆盖缺口与下一步**：逐题有效分母、空集基线与全文读取对照仍属缺口；下一步应公开逐题分母、空集基线与实际审核流程，在同等预算下引入全文读取工具，并人工复核未入围金标的有效论文。
<!-- EVIDENCE:limitations:END -->

相关基准：[sage](sage.md) · [scholarquest](scholarquest.md)
