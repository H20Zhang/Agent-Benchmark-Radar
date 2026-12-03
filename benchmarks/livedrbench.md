# LiveDRBench：把证据发现与主张提取同报告写作分开

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2025-08-06 · 论文 v1` · [原始来源](https://arxiv.org/abs/2508.04183v1)<br>
> **OpenAI deep research — Overall F1: 0.55**<br>
> <sub>初始实验中最佳的深度研究系统；在 100 个任务的结构化主张发现上计分，不是报告文风评分。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](livedrbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/livedrbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · ↗ 过渡 (Transition) · `2025-08-06` |
| **核心考察** | 把广泛研究表示为结构化主张发现，以精确率、召回率和 F1 评分，而非评价长报告文风。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2508.04183) · [💻 代码](https://github.com/microsoft/LiveDRBench) · [📦 数据](https://huggingface.co/datasets/microsoft/LiveDRBench) · [📊 结构化结果 JSON](../data/results/livedrbench.json) · [📚 引用 31](https://www.semanticscholar.org/paper/c025deaa6087ba2ee3a8d18ab94a047d233ef6e0) |
| **相关评测** | [BEIR](beir.md) · [KILT](kilt.md) · [RGB](rgb.md) · [BRIGHT](bright.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/livedrbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/livedrbench-light.svg" />
  <img alt="LiveDRBench 主轨道成绩对比图（Category macro F1）" src="../assets/charts/livedrbench-light.svg" width="100%" />
</picture>

<sub>Category macro F1 · 6 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.555 F1（OpenAI Deep Research） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/livedrbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

27 页正文第 1–6 节和附录 A–D 均已阅读，包括全部任务例子、主张匹配与轨迹提示、作者人工重评；未运行代码或核验商业系统内部配置。

[arXiv v1, 2025-08-06](https://arxiv.org/pdf/2508.04183v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比 DeepResearch Bench 的长报告质量评价，LiveDRBench 将输出约束为结构化主张与子主张，把研究中的证据发现与字段提取剥离出来，代价是不直接衡量自由报告的组织与叙述质量。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

LiveDRBench 将 100 道深度研究请求约束为嵌套 JSON 主张与子主张，以便自动核验证据发现与字段提取。

- **测量对象与类别**：100 题覆盖 8 类（材料 17、地学 19、新数据集识别 6、识别与提取 11、同类数据集检索 3、先前研究 17、实体枚举 20、航班调查 7），由作者从论文、审稿意见与调查报告反向构造。
- **递归计分与金标扩充**：标准指标将顶层匹配与递归子主张精度／召回结合后逐题算 F1（找到论文却抽错材料不得同分；另定义取最差子主张的严格变体，但主表用标准版）。作者人工审查所有系统输出并将有效遗漏补入金标再统一重评，虽改善覆盖却非全网穷尽证明。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

商业深度研究界面与搜索 API 在交互方式、思考预算与人工 JSON 解析上存在显著不对称。

- **评测协议与系统配置**：三种 Deep Research 经聊天界面手动运行（澄清问题统一回复继续）；普通搜索模型经 API 运行（o4-mini low、Sonar 推理 medium、Gemini 2.5 Pro 思考预算 128 token／约 30 秒，OpenAI／Perplexity 搜索上下文 medium，其余默认），与商业 DR 并非等算力比较。
- **裁判与汇总口径**：GPT-4o 判主张匹配；NovelDS／Flights 先按主键对齐字典再逐字段打 0–3 分（数值容差 1%），个别 Gemini 长文由人工转为 JSON。主表逐题算 F1 再平均（不可由总平均精度／召回反推）；附录 D 的作者人工重评未报告独立盲审或一致性系数。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 整体成绩与两种平均

100题、8类别；所有分数0–1，越高越好。GPT-4o主张判分；题数加权等价逐题平均，类别宏平均给每类相同权重。商业DR预算不透明且未对齐。

| 系统 | 题数加权精度 | 题数加权召回 | 题数加权F1 | 类别宏平均F1 |
|---|---|---|---|---|
| OpenAI Deep Research | 0.629 | 0.519 | 0.55 | 0.555 |
| Perplexity Deep Research | 0.462 | 0.286 | 0.331 | 0.355 |
| Gemini Deep Research 2.5 Pro | 0.309 | 0.215 | 0.236 | 0.263 |

事实来源：表 2; 节 5.2 · [论文](https://arxiv.org/pdf/2508.04183v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 类别结构与人工重判

材料17题、地学19题；后两列是100题的八类等权宏平均，单位0–1。材料要求嵌套提取而地学不含同样子主张结构，跨类别差异不是纯检索能力差异。作者重判未给独立标注一致性。

| 系统 | 材料F1：GPT-4o | 地学F1：GPT-4o | 宏平均F1：GPT-4o | 宏平均F1：作者 |
|---|---|---|---|---|
| OpenAI Deep Research | 0.314 | 0.721 | 0.555 | 0.556 |
| Perplexity Deep Research | 0.15 | 0.186 | 0.355 | 0.361 |
| Gemini Deep Research 2.5 Pro | 0.022 | 0.316 | 0.263 | 0.261 |

事实来源：表 2; 附录 D 表 11 · [论文](https://arxiv.org/pdf/2508.04183v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

两种聚合方式须严格区分，嵌套联合指标则揭示了单字段检索与完整证据链之间的落差。

- **聚合与嵌套落差**：题数加权 F1 为 0.550／0.331／0.236，八类等权宏平均则为 0.555／0.355／0.263，二者不可混写。OpenAI 在材料题论文名 F1 达 0.735、材料名 0.504，但联合 F1 仅 0.314，说明单字段命中不等同完成研究证据链。
- **重判与轨迹边界**：作者人工重判维持了类别宏平均排序，但不证自动裁判对所有未来系统无偏；轨迹“每来源／回溯 F1”仅为行为代理，非美元、延迟或 token 效率。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

小样本不均衡、商业接口不透明与多处文本数字冲突限制了历史榜单的复用范围。

- **边界与混杂**：8 类样本少且不均（Peer Retrieval 仅 3 题），嵌套结构差异亦改变评分难度；作者身兼构造与重判且金标扩充依赖受测系统产出。商业界面缺乏可复现内部模型、工具与算力预算（非当前产品排名），公开摘要轨迹非完整内部推理，“Live”持续更新历史本次亦未核验。
- **内部差异与提示宽容**：第 4.2.1 节称 SciFacts 为 31 题，表 1 实为 17+19=36 题（全表合计 100）；材料正文给 Perplexity 联合 F1 为 0.158、Gemini 为 0.023，而表 2 为 0.150／0.022（本页按表归属）。附录裁判提示将 CNN 与 ResNet 视为等价，可能抹去关键细节；表 11 作者重判不可静默替换表 2 的 GPT-4o 结果。
- **未覆盖缺口与下一步**：固定版本与算力预算、预注册独立人工裁判、公开逐题输出与新增金标，并测试字段匹配严格度与缺失来源敏感性。
<!-- EVIDENCE:limitations:END -->

相关基准：[deepresearch-bench](deepresearch-bench.md) · [claimprobe](claimprobe.md) · [mr-lhdr](mr-lhdr.md)
