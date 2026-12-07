# BrowseComp-PlusCM：将检索问题投射到独立大语料

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时结果（历史参考，非最佳声明）** · `2026-08-18 · 论文 v1 快照` · [原始来源](https://arxiv.org/abs/2608.20317)<br>
> **Independent 553M-document corpus / GPT-5.6 Sol — Answer accuracy: 80.7%** (跨语料回答准确率)<br>
> <sub>保留原始轨道中的指定结果，不把不同指标、子集或系统拼成一个榜首。<em>来自此前保存的原论文结果记录，仅作历史参考；本次未重跑实验，也不声明当前最佳。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](browsecomp-plus-cm.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/browsecomp-plus-cm.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-18` |
| **核心考察** | 在独立构建的 5.53 亿文档 ClimbMix 语料中，测多跳证据发现、答案正确率、证据召回与工具调用。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `迭代式搜索` · `轨迹诊断` · `文档与语料库` · `网页与实时搜索` · `代码与研究仓库` · `回答质量` · `检索质量` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.20317) · [💻 代码](https://github.com/castorini/cmass) · [📦 数据](https://huggingface.co/datasets/castorini/cmass) · [📊 结构化结果 JSON](../data/results/browsecomp-plus-cm.json) · [📚 引用 4](https://www.semanticscholar.org/paper/73a1e136f0cd192cd654364386d81e0b0e61995f) |
| **相关评测** | [MC-Search](mc-search.md) · [MERRIN](merrin.md) · [CompareDR](comparedr.md) · [AgenticRAGTracer](agenticragtracer.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/browsecomp-plus-cm-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/browsecomp-plus-cm-light.svg" />
  <img alt="BrowseComp-Plus_CM 主轨道成绩对比图（Evidence recall）" src="../assets/charts/browsecomp-plus-cm-light.svg" width="100%" />
</picture>

<sub>Evidence recall (%) · 11 条已记录结果 · 3 个骨干模型 · 已记录最佳：21.4%（PIIKA + Pyserini BM25 / GPT-5.6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/browsecomp-plus-cm.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

20 页正文第 1–7 节与附录 A–B 全部阅读，包括失败案例、语料重复分析及完整评测／裁判提示；未运行管线，未查看未公开逐跳标签。

[arXiv v1, 2026-08-20](https://arxiv.org/pdf/2608.20317v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：该基准直接将 BrowseComp-Plus 问题投射至独立的 ClimbMix 大语料，仅保留全部事实跳均有支持的子集；相比围绕问题选文档的既有谱系，它转向“先有语料再筛可落地问题”，同时改变了筛选偏差与相关集合分母。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

BrowseComp-PlusCM 保留原多跳问题，将其所需事实跳投射到独立构造的 5.53 亿文档语料上。

- **测量对象与构造**：独立语料 ClimbMix 含约 5.53 亿文档、标称 4,000 亿 token（Llama-2 分词实测 4,106 亿 token，Lucene 索引 559 GB）。GPT-5.5／Codex 借助原答案和支持材料拆解原子事实，并用 BM25 搜索与全文读取逐跳落地（原材料仅作提示）。
- **筛选漏斗与相关性集合**：830 题先筛出 326 道可答题，再要求必要跳与确认性冗余跳全部落地仅剩 65 题；经独立 PIIKA／GPT-5.5 给定证据答对与作者核查日期等细节后保留 57 题。Opus 5 合并候选、剔除无支持关联并扩展完全重复及近重复文档，形成每题 qrels 并集。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

实验在原约 10 万文档库与 ClimbMix 上配对评测相同 57 题，但部分执行与裁判细节未完全披露。

- **评测协议与模型**：PIIKA 通过 Pyserini BM25 与全文工具访问语料，对比 GPT–5.6 Sol（max）、Gemma 4 31B IT 与 Qwen 3.5 9B；闭卷在执行层禁用全部工具。GPT 裁判仅判答案语义等价，精确裁判版本、统一绝对 token／调用上限与采样设置未完整给出。
- **指标与重跑口径**：Recall 按搜索结果曾展示的相关文档比例逐题平均，不等同于实际读取、使用或逐跳覆盖。统计仅纳入完成运行（GPT 在 ClimbMix 最初 3 题未完成，同设置重跑均错，最终 46/57）；构造近失题曾加深至 k=500，不可视作统一评测调用深度。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同题跨语料结果

相同57题，GPT为max推理；准确率为最终答案正确比例，召回是各语料自身qrels的逐题宏平均，分母不同。调用为平均检索调用次数；只纳入完成运行，无置信区间。

| 模型／语料 | 准确率（%） | qrel召回（%） | 每题调用数 |
|---|---|---|---|
| GPT–5.6 Sol / BrowseComp-Plus | 86.0 | 84.3 | 60.2 |
| GPT–5.6 Sol / ClimbMix | 80.7 | 21.4 | 98.3 |
| Gemma 4 31B IT / BrowseComp-Plus | 26.3 | 24.9 | 24.5 |
| Gemma 4 31B IT / ClimbMix | 15.8 | 2.8 | 23.4 |

事实来源：表 1; 节 6 · [论文](https://arxiv.org/pdf/2608.20317v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 闭卷成功与投射筛选效应

执行层禁用检索及所有工具，只有问题；同一答案等价裁判。两个列分母分别830和57，不是独立随机同分布集合。正确并不证明记忆过该题原文。

| 模型 | 全部830题准确率（%） | 投射57题准确率（%） |
|---|---|---|
| GPT–5.6 Sol (max) | 46.1 | 70.2 |
| Gemma 4 31B IT | 0.8 | 1.8 |
| Qwen 3.5 9B | 0.1 | 0.0 |

事实来源：表 2 · [论文](https://arxiv.org/pdf/2608.20317v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

跨语料配对展示了召回分母变化与高闭卷先验的叠加效应，因此不能把准确率或召回波动直接归因于语料规模。

- **召回分母变化**：最强模型准确率从 86.0% 降至 80.7%、qrel 召回从 84.3% 降至 21.4%、调用从 60.2 增至 98.3，但 ClimbMix 每题相关集合更大且冗余不均，62.9 点召回落差不等同于等量必要证据丢失。
- **筛选与闭卷混杂**：该模型在 57 题闭卷即达 70.2%（远高于 830 题的 46.1%），最终答对不证明检索到证据，提示“禁用内部知识”亦不能保证执行；结论限于此 57 题强筛选子集与 BM25，不可外推至一般语料规模效应。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

强筛选小样本、冗长不均的相关并集与多处文本细节错位限制了当前结论的因果解释力。

- **边界与混杂**：57 题样本量小且缺置信区间，构造与验证共享模型家族，作者复核缺标注一致性；词面搜索与预算未找到某跳不证明 5.53 亿文档确实缺失。347 个题目—跳对中 40 个仅 ≤ 2 篇支持，而约 1/4 超 40 篇，并集召回偏向冗余跳且逐跳标签未公开；语料独立于问题亦不等同无预训练污染或自然网页分布。
- **文本与因果表述差异**：正文工具名 get_document 与附录 read_document 命名不一，精确 schema 须核验代码；独立验证为 GPT-5.5（65 题），主评测为 GPT–5.6 Sol（57 题），结论中“同一强模型全对”的 oracle 配置未完全对齐。将原 BrowseComp-Plus“前 5 篇 512-token 前缀 86.5% 含答案”推演为“13.5% 必需证据被截断”超出原审计因果强度，且闭卷正确无法区分整题记忆、事实学习与先验推断。
- **未覆盖缺口与下一步**：在受控语料规模与配平预算下比较稠密／混合检索，报告必要跳覆盖、引用支持率与闭卷增益，并提供可独立审计的隐藏标签评分服务。
<!-- EVIDENCE:limitations:END -->

相关基准：[browsecomp-plus](browsecomp-plus.md) · [livebrowsecomp](livebrowsecomp.md)
