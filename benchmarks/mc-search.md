# MC-Search：联合评估跨模态检索计划与证据路径

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02-22` · [原始来源](https://arxiv.org/abs/2603.00873)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mc-search.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mc-search.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-02-22†` |
| **核心考察** | 考察多模态搜索规划、模态选择、逐跳证据检索和长链推理一致性。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `迭代式搜索` · `多模态检索` · `轨迹诊断` · `语料状态与反馈` · `文档与语料库` · `代码与研究仓库` · `多模态与 GUI` · `回答质量` · `检索质量` · `轨迹质量` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2603.00873) · [💻 代码](https://github.com/YennNing/MC-Search) · [📦 数据](https://huggingface.co/datasets/YennNing/MC-Search) · [📊 结构化结果 JSON](../data/results/mc-search.json) · [📚 引用 18](https://www.semanticscholar.org/paper/45bce40ccf1997b960f08fc1f03d276ff3128c34) |
| **相关评测** | [MERRIN](merrin.md) · [VisDocAgentBench](visdocagentbench.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [InSite-Bench](insite-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mc-search-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mc-search-light.svg" />
  <img alt="MC-Search 主轨道成绩对比图（Answer F1）" src="../assets/charts/mc-search-light.svg" width="100%" />
</picture>

<sub>Answer F1 · 4 条已记录结果 · 2 个骨干模型 · 已记录最佳：45.7 F1（Search-Align / Qwen2.5-VL-7B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mc-search.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：35 页正文第 1–6 节及附录 A–P，包括训练、软 HPS、top-k、裁判验证及全部提示；公式 5 与表 4 经图像核验。
- **主来源版本**：[arXiv 2603.00873v1，2026-03-01；PDF 标注 ICLR 2026](https://arxiv.org/pdf/2603.00873v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较纯文本多跳问答，MC-Search 将中间推理步骤扩展到文本与图像跨模态检索，并显式标注 5 类路径拓扑。
- **测量坐标变化**：模态路由选择与跳级证据路径成为直接评分对象，而不只看最终答案；过程监督训练增益仍需独立切分与等价路径核验。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

MC-Search 将跨模态检索规划、模态选择与逐跳证据链恢复作为核心测量对象。

- **测量对象与构造**：从 Wikipedia 同页或相关页的图文知识簇生成约 2.1 万条问题，覆盖纯文本链、图像起始链、文本起始链、图文并行分叉与多图分叉五类拓扑。
- **HAVE 验链与筛选**：HAVE 逐跳删除证据以检验答案 F1 下降，若无直接贡献再核查中间实体是否引导后续子问题以保留导航步；经 `Qwen2.5-VL-7B` 初筛、Gemini-Pro 压缩修订与 Gemini-Flash 复核后保留 3,333 题（平均 3.79 跳）。
- **交互与过程监督**：智能体每轮在文本查文本、文本查图与以图查图之间择一本地检索、产出中间答案并决定继续或停止；`Search-Align` 则将筛后链转为对话式过程监督用于微调开放模型。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 3 与附录表 13 时，需固定知识库规模、拓扑分母以及尚待披露的训练／验证切分细节。

- **语料与五类拓扑**：知识库含 389,750 张图像与 784,473 条文本；五拓扑分别为纯文本 945、图像起始 1,306、文本起始 169、图文并行 680、多图分叉 233 题。
- **评测协议与指标**：主实验每轮 `top-1` 检索并共享提示（最大迭代数与解码参数未完整列出，闭源思考预算取默认）；答案 F1 为 token 重叠 × 100，`HPS` 为找回标准步骤证据的去重比例 × 100，`RD` 为预测与标准步数差的绝对值（区别于带符号 `ΔStep`）；另由 `Gemini-2.5-Pro` 按 0–5 分评估答案、实体覆盖、连贯性与步骤对齐。
- **训练与切分缺口**：`Search-Align` 基于 LlamaFactory 在 4 × A100 训练（InternVL 学习率 `1e-5` 训 1 轮，Qwen `1e-4` 训 2 轮）；论文虽提及 validation split，但未明确公开训练／评测划分规模与防泄漏去重协议。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 图像起始链的过程监督结果

图像起始链类别共1306题；具体训练/验证分母未给出。top-1；F1/HPS为0–100分，RD为平均绝对步数差。结果是原表报告，不宣称已核验无泄漏。

| Qwen2.5-VL-7B 条件 | 答案F1 | HPS | RD |
|---|---|---|---|
| 原模型 | 26.3 | 16.51 | 4.04 |
| 过程监督微调 | 45.7 | 33.59 | 0.7 |

事实来源：表 3；附录 I · [论文](https://arxiv.org/pdf/2603.00873v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 严格证据身份与语义匹配

纯文本类别945题，表中具体评测子集规模未重述；HPS为找回标准步骤证据比例×100，软匹配阈值降低会提高得分，不等于新增真实检索能力。

| Gemini-2.5-Pro 纯文本匹配规则 | HPS |
|---|---|
| 严格匹配 | 21.59 |
| 相似度至少0.85 | 41.26 |

事实来源：附录 J 表 13 · [论文](https://arxiv.org/pdf/2603.00873v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **过程监督收益受切分披露制约**：在图像起始链上，`Qwen2.5-VL-7B` 经 `Search-Align` 后答案 F1 由 26.3 升至 45.7、HPS 由 16.51 升至 33.59、RD 由 4.04 降至 0.7，但因训练／验证划分未公开，仍待无泄漏核验；且微调并非提升全部过程指标（InternVL 纯文本 HPS 由 21.81 降至 20.54，尽管 F1 提高）。
- **HPS 对证据身份严格度高度敏感**：`Gemini-2.5-Pro` 在纯文本链上从严格匹配（21.59）放宽至相似度 ≥ 0.85（41.26）几乎翻倍，表明许多“失分”来自标准证据 ID 不一致而非事实完全错误。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：多阶段筛选依赖少数模型家族，且为保证唯一链而删去同簇替代证据，会惩罚开放搜索中的合理等价路径；HAVE 阈值、训练／评测隔离与完整检索参数均待代码核验；人工审核与跨裁判重判均只覆盖 100 条 Gemini-Pro 样本，无法保证跨生成器公平性。
- **来源内部冲突**：表 4 中 InternVL 图像覆盖分子 `977 + 7 = 984` 却在整体写 861 且部分比例不符；Qwen 多图对齐后 `top-1` HPS 在表 3 为 38.01 而在表 14 为 41.20；Gemini-Flash 严格 HPS 在表 13 与主表不一致；Golden F1 仅是金标条件结果而非数学上界；五拓扑完备性仅在线性或单分叉假设下成立；正文“固定两跳普遍优于单跳”在表 5/6 存在反例。
- **未覆盖缺口与下一步**：透明切分、等价替代路径集合与实测算力成本仍属缺口；下一步应公开训练／评测划分及替代证据集，在匹配预算下验证跨域迁移，并补充 token、延迟与人工证据充分性评估。
<!-- EVIDENCE:limitations:END -->

相关基准：[merrin](merrin.md) · [visdocagentbench](visdocagentbench.md)
