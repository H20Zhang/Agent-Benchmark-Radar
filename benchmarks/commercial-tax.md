# The Commercial Tax：检索成绩的许可与成本条件

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-17` · [原始来源](https://arxiv.org/abs/2608.16096)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](commercial-tax.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/commercial-tax.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-17` |
| **核心考察** | 将嵌入模型分数与许可、查询格式、索引构造和部署成本绑定，审计检索结果的可复现性。 |
| **评测维度** | `相关性与召回` · `轨迹诊断` · `文档与语料库` · `检索质量` · `效率与成本` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.16096) · [💻 代码](https://github.com/Toryx-AI/commercial-tax-multihop-retrieval) · [📦 数据](https://doi.org/10.5281/zenodo.21972866) · [📊 结构化结果 JSON](../data/results/commercial-tax.json) · [📚 引用 0](https://www.semanticscholar.org/paper/dbf7381f90bc0603aa5f16c8e6ebb3c30f5fc8be) |
| **相关评测** | [MC-Search](mc-search.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [ClaimProbe](claimprobe.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/commercial-tax-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/commercial-tax-light.svg" />
  <img alt="The Commercial Tax 主轨道成绩对比图（Recall@5 percent）" src="../assets/charts/commercial-tax-light.svg" width="100%" />
</picture>

<sub>Recall@5 percent (%) · 10 条已记录结果 · 1 个骨干模型 · 已记录最佳：69.79%（Nemotron-3-Embed-8B · [-0.94, +1.43]） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/commercial-tax.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

23 页正文第 1–7 节、利益冲突及附录 A–E 全部阅读，包含统计推断、完整面板、复测、语料规模和回答提示；未复现或独立核验当前许可证与价目。

[arXiv v1, 2026-08-17](https://arxiv.org/pdf/2608.16096v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：该审计沿用 MuSiQue／HippoRAG-2 的固定检索协议，新增许可、格式与成本条件而非新推理题型；它表明同一召回数值必须绑定部署条件才可比较，但尚未评测完整多步 RAG 系统的净效用。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

本工作并非新建问答题集，而是对固定 MuSiQue／HippoRAG-2 协议开展可控检索与披露审计。

- **测量对象与构造**：1,000 道已发布开发题共享 11,656 段 Wikipedia 材料（统一为标题加正文），13 个嵌入模型执行精确余弦穷举，禁用查询分解、改写、重排与图增强。
- **统计与披露样本**：Recall@k 逐题计算找回标准支持段落的比例再平均（非整条推理链全中率）；成对 bootstrap 抽样 10 万次估计差值区间，面板多重比较采用 Holm 校正并给领先模型参考的同时区间。文献披露审计采用有目的滚雪球样本（3 篇依赖 NV-Embed-v2 的系统加 KET-RAG，成本增含 GraphRAG），其缺失计数不可外推至整个领域。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

实验将精确检索、格式调参与历史费率回答成本分开记录，复现时须保留这些不等价边界。

- **评测协议与调参边界**：NV-Embed-v2 择优自 4 种查询指令、Qwen 亦扫描格式，而 Nemotron-8B 与各 API 仅用单配置，置信区间未覆盖不等调参选择偏差；各 API 用非对称查询／文档模式，BGE-M3 仅用稠密模式，精确穷举排除 ANN 损失但不等于生产召回。
- **成本与回答口径**：回答器固定 gpt-4o-mini（温度 0、上限 32 输出 token、每题 1 次），接收前 5 或 10 段并要求无证据时猜测；表 5 仅含 12 模型（索引修正后未重跑 NV 回答）。美元价格取自 2026-07-21 历史费率，构建／嵌入按语料规模外推、回答按查询量外推，且未测全审计系统的查询时检索 LLM 成本。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同协议召回与成对不确定性

1000题、11656段、精确余弦；Recall为逐题标准段落召回均值×100。差值为模型减NV、单位百分点，十万次成对bootstrap；Nemotron p=0.69，Gemini主比较p=0.001未校正。不能用边际区间重叠代替成对检验。

| 嵌入模型 | Recall@5（%） | Recall@10（%） | 相对NV的Recall@5差（点） | 成对95%区间 |
|---|---|---|---|---|
| NV-Embed-v2 | 69.55 | 78.12 | 0 | 参考项 |
| Nemotron-3-Embed-8B | 69.79 | 77.54 | 0.24 | [-0.94, +1.43] |
| Gemini embedding-001 | 67.24 | 76.35 | -2.31 | [-3.71, -0.91] |

事实来源：表 1; 节 4.2–4.3 · [论文](https://arxiv.org/pdf/2608.16096v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 语料格式的配对影响

同1000题与查询配置；Recall单位%，格式差为百分点；次要分析未单独校正。增益和匹配格式重跑漂移是不同量，例如OpenAI重跑漂移−0.54点。

| 嵌入模型 | 标题加正文Recall@5 | 仅正文Recall@5 | 格式增益（点） | 成对95%区间 |
|---|---|---|---|---|
| NV-Embed-v2 | 69.55 | 67.09 | 2.46 | [1.59, 3.35] |
| Nemotron-3-Embed-8B | 69.79 | 67.25 | 2.54 | [1.72, 3.38] |
| text-embedding-3-large | 59.48 | 58.69 | 0.79 | [-0.11, +1.71] |

事实来源：附录 D 表 9–10 · [论文](https://arxiv.org/pdf/2608.16096v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 构建情景与回答成本应分开

前两行由5.64MB语料第三方报告2.30/24.94美元按比例外推，1TB=1048576MB，非实测；后两行是实际token用量乘历史batch费率，不含检索基础设施与模型服务费用。两类不可直接相除成为通用成本倍数。

| 条件 | 美元金额 | 分母与性质 |
|---|---|---|
| GraphRAG低成本构建 | 428000 | 每一二进制 TB；线性外推情景 |
| GraphRAG高性能构建 | 4637000 | 每一二进制 TB；线性外推情景 |
| Nemotron-8B检索，k=5 | 0.058 | 每 1000 条 gpt-4o-mini 回答；batch 费率 |
| Nemotron-8B检索，k=10 | 0.112 | 每 1000 条 gpt-4o-mini 回答；batch 费率 |

事实来源：表 3 与 5；附录 E · [论文](https://arxiv.org/pdf/2608.16096v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

统计检验结果拒绝草率的“零商用税”或“跨库普遍差距”推论，成本数字亦须区分情景与实测。

- **检索差值解释**：Nemotron-8B 减 NV 的 Recall@5 差为 +0.24 点（95% 区间 [-0.94, +1.43]，p=0.69），仅说明本实验未能分开二者，不证明等价或“商用税为零”（最小可检测差约 1.7 点且 ±0.5 点等价检验未过）；2Wiki 试点中 Gemini 减 NV 仅 −0.12 点且不显著，表明 MuSiQue 上 2.31 点差距并不普适。
- **成本边界**：自托管的 0 美元／token 仅指无供应商按 token 收费，不等于零算力、电力、人工或总拥有成本；百万美元图构建数字源自小语料线性情景外推，而非实测生产账单。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

不等调参、单主语料与多处内部表述冲突限制了排名与成本结论的直接外推。

- **边界与混杂**：不等格式搜索、单一主语料、托管漂移与选择性厂商面板限制排名外推（2Wiki 仅三模型试点），bootstrap 仅覆盖题目重采样而非部署域或调参选择。许可证核查归属论文所查模型卡，正式部署须重新核验版本条款；成本漏计电力、运维、人工与查询时检索推理，32-token 短答亦不代表深度研究报告，且 GraphRAG 跨模型费率重建与二进制／十进制单位须区分。
- **内部陈述冲突**：附录 D 开头称全部模型均测仅正文，但表 9 与局限明确 3 个缓存模型缺失（完整格式消融仅 10 个）。主比较未外部预注册，内部 7 月 18／22 日晚于模型 7 月 16 日发布；摘要／引言称厂商中立，方法部分则承认 13 模型中 5 个来自 NVIDIA；回答成本表实为 12 行而非 13 个，且“无证据时猜测”无法排除参数知识对 F1 的贡献。
- **未覆盖缺口与下一步**：使用独立调参集、多个真实领域、固定模型版本与 ANN 实测，联合报告证据召回、回答质量与全口径拥有成本。
<!-- EVIDENCE:limitations:END -->

相关基准：[beir](beir.md) · [bright](bright.md)
