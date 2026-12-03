# RAGTruth：定位检索增强回答中的局部幻觉

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2024-01` · [原始来源](https://arxiv.org/abs/2401.00396)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ragtruth.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ragtruth.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · ↗ 过渡 (Transition) · `2024-01†` |
| **核心考察** | RAG 输出中的样例级、词级幻觉和依据错误。 |
| **评测维度** | `文档与语料库` · `代码与研究仓库` · `回答质量` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2401.00396) · [📊 结构化结果 JSON](../data/results/ragtruth.json) · [📚 引用 547](https://www.semanticscholar.org/paper/cfce709a65f90312d2bdc1a6cf0380c19becf694) |
| **相关评测** | [BrowseComp-Plus](browsecomp-plus.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [DAS-Bench / DAS-Eval](das-bench.md) · [DeepResearch Bench](deepresearch-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ragtruth-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ragtruth-light.svg" />
  <img alt="RAGTruth 主轨道成绩对比图（Overall F1）" src="../assets/charts/ragtruth-light.svg" width="100%" />
</picture>

<sub>Overall F1 (%) · 15 条已记录结果 · 5 个骨干模型 · 已记录最佳：84.8%（SOPO-4B (Socratic Guided Policy Optimization) / Qwen3-4B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ragtruth.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：全文第 1–7 节及附录 A–C 的样例和生成／检测提示；表 5–6 经图像核对。
- **主来源版本**：[arXiv v1；PDF 页眉为 2023-12-31](https://arxiv.org/pdf/2401.00396v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：与 RGB 的受控上下文压力测试相比，RAGTruth 直接在人类标注的真实模型自然回答中定位局部无依据片段。
- **测量坐标变化**：评测重点从整题答案正确率转向词／跨度级幻觉定位与检测器质量；文中的候选回答筛选实验仍不同于主动补搜或内容修订。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

RAGTruth 以自然 RAG 回答中的局部幻觉识别与字符跨度定位为核心测量对象。

- **测量对象与构造**：基于 2,973 个输入由 6 个模型生成 17,838 条自然回答，人工按明显矛盾、隐晦矛盾以及明显／隐晦无依据引入四类标注局部幻觉。
- **边界标签控制**：错误拒答单独标注，JSON 空值误作 `false` 的情形也可独立纳入或排除。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

复现或解读表 5–7 时，需区分来源实例与回答条数分母，并保留字符级跨度评测口径。

- **测试分母与微调设置**：测试集包含 450 个来源实例（每任务 150 个），每个实例对应 6 个模型回答，不能误称仅有 450 条回答；微调检测器为 Llama2-13B LoRA（学习率 `3e-4`、训练 3 轮、4 块 A100）。
- **评测协议与指标定义**：回答级 F1 判定整条回答是否存在幻觉，跨度 F1 按字符重叠计算，而非词元或整段精确匹配。
- **基线对照细节**：SelfCheck 对照使用其余 5 个模型的回答，而非同一模型的重复采样。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 检测与局部定位分开

450 个测试来源实例，每任务 150 个、每实例有多个模型回答；F1 单位百分数，回答级按是否有幻觉，跨度级按字符重叠计算。

| 方法 | 回答级 F1 | 字符跨度 F1 |
|---|---|---|
| GPT-4-turbo prompt | 68.3 | 32.7 |
| Finetuned Llama2-13B | 80.7 | 54.8 |

事实来源：表 5–6 · [论文](https://arxiv.org/pdf/2401.00396v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 筛选减少幻觉但可能损失覆盖

Llama 2-7B／Mistral 7B 的成对候选，450 个来源实例；返回数单位为条，幻觉率分母为该行实际返回回答数。

| 筛选规则 | 返回回答数 | 返回回答中的幻觉率 |
|---|---|---|
| 随机选择 | 450 | 55.1 |
| 选择检测到的幻觉跨度最少者 | 450 | 43.1 |
| 仅保留未检出幻觉者 | 326 | 23.9 |

事实来源：表 7，节 6.3 · [论文](https://arxiv.org/pdf/2401.00396v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **局部定位显著难于整答判别**：无论提示 GPT-4-turbo（68.3 对 32.7）还是微调 Llama2-13B（80.7 对 54.8），字符跨度 F1 均明显低于回答级 F1。
- **筛选降幻觉伴随覆盖率损失**：论文展示的是候选回答筛选而非主动补搜或修订；仅保留未检出幻觉的策略只返回 326/450 题，低幻觉率（23.9%）必须与覆盖率一并审视。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：v1 版本未提供充分的人工标注一致性量化，且任务类型与 6 个生成器共同限定了评测分布。
- **来源内部冲突**：微调检测器的字符跨度 F1 在表 6 中为 54.8，而第 6.2 节正文写作 48.4（本文按表归属保留）；表 7 另一组由 10.4 降至 5.3 被称下降 41%，而按展示舍入值计算约为 49%，差异尚未解决。
- **未覆盖缺口与下一步**：未见生成器迁移与主动修复后的信息完整性仍属缺口；下一步应留出生成器与领域，并对比修复后回答的完整度而非单纯删去可疑输出。
<!-- EVIDENCE:limitations:END -->

相关基准：[ragbench](ragbench.md) · [claimprobe](claimprobe.md)
