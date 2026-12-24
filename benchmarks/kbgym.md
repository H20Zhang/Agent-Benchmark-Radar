# KBGym：训练知识库结构并检验迁移范围

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-22` · [原始来源](https://arxiv.org/abs/2608.21829)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](kbgym.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/kbgym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-22` |
| **核心考察** | 监督式知识库编辑在冻结后对覆盖分层问题的准确率与行动成本。 |
| **评测维度** | `语料状态与反馈` · `文档与语料库` · `回答质量` · `效率与成本` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.21829) · [📊 结构化结果 JSON](../data/results/kbgym.json) · [📚 引用 0](https://www.semanticscholar.org/paper/bdbd0b93dfc71b7bee33381d78350cc841877643) |
| **相关评测** | [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [RAG Collapse](rag-collapse.md) · [AgenticRAGTracer](agenticragtracer.md) · [SearchAuditBench](searchauditbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/kbgym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/kbgym-light.svg" />
  <img alt="KBGym / Training a Knowledge Base 主轨道成绩对比图（Overall F1）" src="../assets/charts/kbgym-light.svg" width="100%" />
</picture>

<sub>Overall F1 · 14 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.908 F1（HippoRAG2-style B3 / GPT-5-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/kbgym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

全文第 I–VIII 节、图 1–4 和表 I–V 均已阅读；所读 PDF 无独立附录。未复现、未进行删边因果消融或跨模型阅读器验证。

[arXiv v1, 2026-08-22](https://arxiv.org/pdf/2608.21829v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比冻结库 RAG 与离线图索引，KBGym 让监督问题驱动知识库结构更新后再冻结交由同一阅读器考试，将可迁移结构质量与重复题收益分开测量，避免把训练题效率自动视为持久通用记忆。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

KBGym 将知识库本身视作可训练对象，区分前向考试与离线整理两个阶段。

- **测量对象与构造**：监督题先由固定阅读器搜索／读取并提交一次答案，之后才揭示标准答案与 F1；独立整理阶段允许增删改文档与链接，考试时冻结知识库并隐藏金标和写工具。
- **合成世界与索引机制**：KBGym 生成 500 人的虚构关系世界（5,864 个初始无链接原子句、10 题类、26 模板），并以官方 PhantomWiki 作外部生成器复核。索引文档仅命名键并链接成员，单次 read 同时返回该文档与全部一跳目标全文；评测联合衡量答案 F1、动作成本与可溯源的结构覆盖／链接质量。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

主运行统一训练器与阅读器主干，其工具计价与四档泛化探针决定了结果解读口径。

- **评测协议与工具计价**：标称 330 题划为 150 训练／100 同模板测试／50 留模板测试／30 评估，主运行实际取 100 训练题重复两轮。训练器与阅读器均为 gpt-5-mini-2025-08-07（温度 0.3、low、每步上限 12,000 输出 token），前向／考试 15 动作、整理 30 动作、FIFO 记忆 30 对；Chroma 默认 ONNX MiniLM 每页 5 篇计 1 动作，`link_many` 至多 40 边亦仅计 1 动作。
- **探针与基线口径**：主梯度基于 6 种双槽模板构造 4 组各 30 题（训练原题、两键见过、仅一键、均未见）；评分用 SQuAD 归一化 token F1（无答案 LLM 裁判），去重写入另设 LLM 防护。B2／B3 仅是 GraphRAG／HippoRAG 风格结构改造（B3 不含 PageRank），不可当作原系统完整复现。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 精度泛化与动作泛化分离

每组30题，同阅读器与15动作上限；F1为0–1，动作比为训练库/平面库、越低越好。训练原题95%bootstrap区间[0.52,0.84]；两键/一键区间含1。未见键0.904在KBGym显著，但外部PhantomWiki不复现。

| 探针组 | 平面库F1 | 训练库F1 | 训练库动作比 |
|---|---|---|---|
| 训练原题 | 0.7 | 0.8 | 0.686 |
| 两键均见过 | 0.6 | 0.767 | 0.935 |
| 仅一键见过 | 0.767 | 0.867 | 1.032 |
| 两键均未见 | 0.833 | 0.833 | 0.904 |

事实来源：表 IV; 节 VII-B · [论文](https://arxiv.org/pdf/2608.21829v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 绝对成绩与结构覆盖

120道梯度题合并，F1为0–1，动作按题平均；覆盖分母5864原始句，至少被一个作者索引直接链接。B3是词法实体中心结构适配而非原始HippoRAG-2完整算法。

| 知识库 | 语料覆盖（%） | 每题动作 | F1 |
|---|---|---|---|
| 平面库 | 0 | 9.8 | 0.725 |
| HippoRAG2风格B3 | 100 | 7.3 | 0.908 |
| 监督训练库 | 27.6 | 8.7 | 0.817 |

事实来源：表 III; 节 VII-B · [论文](https://arxiv.org/pdf/2608.21829v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

监督整理在训练原题上同时提升 F1 并减少动作，但在未见题与绝对成绩上存在明确边界。

- **泛化分离**：训练原题动作比 0.686 且 F1 由 0.700 升至 0.800；未见题精度可随键覆盖延伸，但两键／一键动作比分别为 0.935／1.032，不支持普遍效率泛化。
- **绝对成绩与外推限定**：全 120 题中 B3 绝对 F1 达 0.908、7.3 动作，优于监督库的 0.817、8.7 动作；所谓 1.6 倍／1.8 倍是按已覆盖语料比例归一化的收益（去掉训练原题后动作归一化优势反为 0.6 倍）。约 3,400 题回本仅针对重复已训练分布，400 新题补全覆盖仅是早期斜率外推。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

单种子、合成原子句、动作与 token 成本脱节及多处计数出入约束了结论强度。

- **边界与混杂**：单种子、同族训练／阅读模型、每梯度仅 30 题且合成原子句异于真实文档（官方 PhantomWiki 亦缺离线基线与支持集诊断）。单次一跳 read 可免费展开大量文本，动作节省不等比例转化为 token、延迟或费用；按 27.6% 覆盖归一化未控制覆盖对象难度与建边成本，且持续在线部署、并发维护与动态事实更新均未实测。
- **文本与图表差异**：标称训练 150 题与主运行 100 题两轮须区分；图 2 训练组初始 F1 为 0.633 而表 IV 为 0.700，运行／抽样未对齐。正文分类 287 份新增文档，图 3–4 却标 284 索引并把存活作者文档统称索引（区别于 242 个真正索引）；表 V 称 220 个可评分索引而五类合计 217；KBGym 未见键组 0.904 亦显著，故不能绝对称任何未见题均无节省。
- **未覆盖缺口与下一步**：固定可见 token 与延迟预算，开展多种子与跨模型阅读器测试、删边因果干预，并实际训练更多新键以检验覆盖外推。
<!-- EVIDENCE:limitations:END -->

相关基准：[structmemeval](structmemeval.md) · [snapshot-compatibility-audit](snapshot-compatibility-audit.md)
