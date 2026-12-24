# Bright-Pro：从文档相关性走向推理要点覆盖

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **历史论文结果（首版归属待核验）** · `2026-05-05 · 历史论文快照` · [原始来源](https://arxiv.org/abs/2605.04018)<br>
> **BGE-Reasoner-8B — α-nDCG@25: 68%** (静态检索 · Overall α-nDCG@25)<br>
> <sub>保留原始轨道中的指定结果，不把不同指标、子集或系统拼成一个榜首。<em>来自此前保存的原论文结果记录，仅作历史参考；本次未重跑实验，也不声明当前最佳。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](bright-pro.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/bright-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-04-30†` |
| **核心考察** | 考察推理密集型检索、推理要点覆盖，以及检索器在静态与智能体搜索中的实际效用。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `迭代式搜索` · `文档与语料库` · `代码与研究仓库` · `检索质量` · `确定性指标` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.acl-long.1705/) · [💻 代码](https://github.com/yale-nlp/Bright-Pro) · [📦 数据](https://huggingface.co/datasets/yale-nlp/Bright-Pro) · [📊 结构化结果 JSON](../data/results/bright-pro.json) · [📚 引用 13](https://www.semanticscholar.org/paper/7da6291b9b411f15ea5a37ffea1dd21a7a44c08b) |
| **相关评测** | [BRIGHT](bright.md) · [MC-Search](mc-search.md) · [BEIR](beir.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bright-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bright-pro-light.svg" />
  <img alt="Bright-Pro 主轨道成绩对比图（α-nDCG@25）" src="../assets/charts/bright-pro-light.svg" width="100%" />
</picture>

<sub>α-nDCG@25 (%) · 43 条已记录结果 · 2 个骨干模型 · 已记录最佳：68%（BGE-Reasoner-8B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/bright-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：ACL 版 31 页正文、局限及附录 A–H，涵盖全部指标、解码设置、7 领域样例、结果表及 5 种轨迹案例。
- **主来源版本**：[ACL 2026 会议版，第 36776–36806 页；未宣称与 arXiv 首版相同](https://aclanthology.org/2026.acl-long.1705.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：Bright-Pro 延续 BRIGHT 的推理型相关性，进一步将每个问题拆分为带权重的互补推理要点，并同时评测覆盖度与端到端生成质量。
- **测量坐标变化**：评测对象从“找到单篇相关文档”扩展为“多篇证据组合能否覆盖所需全部方面”，因此静态排序与代理最终回答质量可能出现排序反转。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

Bright-Pro 以多方面互补推理要点的检索覆盖与代理答案质量作为核心测量对象。

- **测量对象与构造**：对 BRIGHT 的 7 个 StackExchange 领域重新审计证据，由专家将每条查询拆为互补推理要点并赋 1–5 分重要性权重后归一化；删除弱相关证据、合并同源重复段落、补找新材料，再由第二位同领域专家复核。
- **静态与代理双协议**：739 题静态检索采用 `α = 0.5` 的 α-nDCG 惩罚同一要点的重复命中，并计算加权要点召回率；175 题代理评测每轮返回 5 段，对比固定 1–3 轮与自适应停止两类协议。
- **合成训练数据**：另构造 14 万条 `RTriever-Synth` 查询束（正例 + 缺失关键要点的近主题负例），实际训练每步仍采样 1 正 1 负以 LoRA 微调 `Qwen3-Embedding-4B`。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 2–4 时，必须严格区分 739 题静态全集与 175 题代理子集，以及两款代理后端的输出上限差异。

- **评测协议与截断**：静态集 739 题，代理子集固定 175 题（每领域 25 题）；每次搜索返回 5 段，每段按 `Qwen3-0.6B` 分词器截断至 2,048 token，不提供全文读取工具。
- **模型配置**：`GPT-5-mini-08-07` 使用 medium 推理，单轮与最终输出上限分别为 30,000／10,000 token；`Qwen3.5-122B-A10B-GPTQ-Int4` 运行于 vLLM 0.19.1，上限分别为 25,600／12,800 token；固定协议为 1–3 轮，自适应上限 100 轮。
- **裁判与折扣指标**：GPT-5 同时生成参考答案并担任裁判——要点覆盖 0/0.5/1 加权平均得 `w` 并映射 `round(4w + 1)` 评完整性，整体质量 1–5 分；AER 逐题定义为 `质量 × exp[-0.05(R − 1)]`。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 静态排名与固定三轮答案排名

静态为 739 题、α-nDCG×100；固定三轮为 175 题、GPT-5-mini，每轮 top-5；整体质量为 GPT-5 裁判的 1–5 分均值。两协议不能做纵向数值增益。

| 检索器 | 静态 α-nDCG@25 | 三轮 α-nDCG@15 | 三轮整体质量 |
|---|---|---|---|
| BGE-Reasoner-8B | 68.0 | 63.04 | 4.31 |
| DIVER-4B-1020 | 63.7 | 51.56 | 4.16 |
| DIVER-4B | 59.9 | 53.08 | 4.29 |
| RTriever-4B | 55.3 | 50.79 | 4.25 |

事实来源：表 2 与表 3 · [论文](https://aclanthology.org/2026.acl-long.1705.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 自适应质量与搜索轮数

固定 175 题、GPT-5-mini；轮数为每题平均，质量为 1–5 分，AER 为逐题质量按 exp[-0.05(R−1)] 折扣后平均，不能由表中均值直接重算。

| 检索器 | 平均搜索轮数 | 整体质量 | AER |
|---|---|---|---|
| BGE-Reasoner-8B | 5.1 | 4.43 | 3.65 |
| GTE-7B | 6.67 | 4.51 | 3.44 |
| BM25 | 5.73 | 4.42 | 3.53 |

事实来源：表 4；公式 1 · [论文](https://aclanthology.org/2026.acl-long.1705.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **静态领先不保证代理端同序**：`DIVER-4B-1020` 的静态 α-nDCG@25（63.7）高于 `DIVER-4B`（59.9），但在 GPT-5-mini 固定三轮下回答质量反而更低（4.16 对 4.29）。
- **质量与轮数必须并列审视**：自适应模式下，`GTE-7B` 质量高于 `BGE-Reasoner-8B`（4.51 对 4.43），却因平均多搜约 1.57 轮（6.67 对 5.10）导致 AER 更低（3.44 对 3.65）；AER 是按轮数折扣的合成指标，不等于实测 token、美元或延迟。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：739 题静态集与 175 题代理子集分母不同，静态 `@25` 与累计 `@5/@10/@15` 不可作直接差值；人工 `κ = 0.742` 仅核验 50 题要点权重，40 题参考检查由单名作者完成，不能替代独立人工裁判核验；专家扩展的要点也可能偏向宽泛作答。
- **来源内部冲突**：论文宣称相对 `Qwen3-Embedding-4B` 基座大幅提升，但所读结果表仅含 `Qwen3-8B` 而缺未微调 4B 对照；两代理后端的单轮与最终输出上限并不一致；正文“领先 4–14 分”无法涵盖表 2 中 68.0 对 49.5 的 18.5 分差；旧记录中 2,763 要点与 5,272 标准段落并非论文表直接给出的精确总数，尚待数据集核验。
- **未覆盖缺口与下一步**：未微调 4B 基座对照、配对置信区间与实测算力成本仍属缺口；下一步应补齐 4B 原始基座与等训练预算消融，报告配对区间，替换外部裁判并实测 token、延迟与重复检索开销。
<!-- EVIDENCE:limitations:END -->

相关基准：[bright](bright.md) · [claimprobe](claimprobe.md)
