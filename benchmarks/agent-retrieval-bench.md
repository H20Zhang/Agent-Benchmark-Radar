# Agent Retrieval Bench：检验代码代理下一步该读哪些文件

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-07-27` · [原始来源](https://arxiv.org/abs/2607.24882)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agent-retrieval-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/agent-retrieval-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-07-27†` |
| **核心考察** | 在固定版本的真实代码仓库上，测编码智能体能否找到下一步真正需要的文件，或在缺少本地证据时正确弃答。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `可靠性与鲁棒性` · `文档与语料库` · `代码与研究仓库` · `回答质量` · `检索质量` · `效率与成本` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2607.24882) · [💻 代码](https://github.com/eyuansu62/agent-retrieval-bench) · [📊 结构化结果 JSON](../data/results/agent-retrieval-bench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/5768d95e0c95f00e94bda9d434eca2f1dc0f0714) |
| **相关评测** | [MERRIN](merrin.md) · [LeakDojo](leakdojo.md) · [MC-Search](mc-search.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agent-retrieval-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agent-retrieval-bench-light.svg" />
  <img alt="Agent Retrieval Bench 主轨道成绩对比图（Repository macro Recall@20）" src="../assets/charts/agent-retrieval-bench-light.svg" width="100%" />
</picture>

<sub>Repository macro Recall@20 · 10 条已记录结果 · 已记录最佳：0.6344 Recall@20（Qwen3-Embedding-4B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/agent-retrieval-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

29 页正文第 1–13 节及附录 A–E 全部阅读，包含各样例、检查点与分词器警告、上下文种子干预及封闭工具实验；未复现或独立审查语义标签。

[arXiv v1, 2026-07-27](https://arxiv.org/pdf/2607.24882v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比 RepoBench 的上下文补全与 SWE-bench 的最终修复，本基准将“从工作流信号检索下一步该读文件”独立出来，并引入 token 预算与自然无金标拒答，区分找文件、定位关键行与修好代码三阶段，且不以文件分替代测试通过率。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

Agent Retrieval Bench 专门评测代码代理在写补丁前“下一步应读哪些文件”，涵盖四类工作流任务与两类无金标对照。

- **测量对象与样本组成**：25 个仓库共 427 条样本，含 106 个实现→测试、80 个评论→额外上下文、101 个失败栈→根因源码、58 个锚点修改→连带文件，另加 50 个维护者证实外部解决的自然无金标与 32 个错仓库对照。
- **防泄漏与快照范围**：正例冻结在解决前 base commit，已给文件不计入额外目标，并清除精确金标路径、最终补丁与修复提交等捷径。样本用 271 快照（完整复用清单含 29 仓库 308 快照、约 39.2 万文件与 792 万块，每题仅搜自身快照），工作流证据支持标签但不穷尽所有有用文件。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

静态检索、预算覆盖与上下文种子试点采用各自特定参数与计价规则，复现须完整保留。

- **评测协议与检索设置**：嵌入经 SentenceTransformers 执行 L2 归一化与余弦检索（未加模型推荐查询提示），文件取块最大分且全文件可选；Qwen4B／8B 上限 40,960 token，Jina／Nomic／pplx 为 32,768（pplx 未启 `fix_mistral_regex`，成绩暂定）。BCY 按正则代码 token 贪心装入完整文件、边界截前缀并将路径头计入预算，见到 1 个金标正文 token 即计文件暴露（非模型 token 或读懂文件）。
- **切分、拒答与种子试点**：主表用 345 正例，轨迹／融合／跨度用 287 题；选择拒答按仓库分组 5 折以最大平衡准确率选阈值。45 题种子试点固定 Codex GPT-5.5（最多 16 调用／20 轮／8,000 后续读取 token／单文件 1,200 token，最终提交 3 文件），每样本每组仅 1 条轨迹且未记录温度或种子。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 排行随预算和仓库权重改变

345正例、25仓库，全值0–1；Recall为标准文件召回比例，MRR看首个金标，BCY为8000正则token内金标文件暴露。仓库宏平均先库内平均，再25库等权。

| 检索器 | 样本加权Recall@20 | 样本加权MRR | BCY@8k | 仓库宏平均Recall@20 |
|---|---|---|---|---|
| Qwen3-Embedding-4B | 0.6306 | 0.2379 | 0.3409 | 0.6344 |
| Qwen3-Embedding-8B | 0.7029 | 0.2336 | 0.3732 | 0.6193 |
| RepoMap | 0.6333 | 0.2158 | 0.3788 | 0.4619 |

事实来源：表 4–5 · [论文](https://arxiv.org/pdf/2607.24882v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 自然无金标下阈值拒答的负结果

345正例+50自然无金标题，排除32错库对照后重建5折。0–1比例；成功为无金标正确拒答或正例放行且前20至少命中一标准文件，不是标准文件召回。

| 排序器 | 正例放行率 | 无金标拒答率 | 选择成功率@20 | 始终检索成功率 |
|---|---|---|---|---|
| Lexical | 0.423 | 0.58 | 0.294 | 0.499 |
| Jina-0.5B | 0.377 | 0.94 | 0.334 | 0.489 |
| BM25 | 0.188 | 0.98 | 0.22 | 0.463 |

事实来源：表 19, 仅自然无金标行 · [论文](https://arxiv.org/pdf/2607.24882v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 固定工具策略的上下文种子试验

45题，每任务15题，每组每题单次Codex GPT-5.5轨迹；F1为0–1，其他为每题均值。后续token不含预装种子，不能称总token。仅提交3文件，无编辑/测试动作。

| 种子组 | 最终文件F1 | 工具调用 | 种子后token | 预装种子token |
|---|---|---|---|---|
| 无种子 | 0.3222 | 3.71 | 2137.3 | 0 |
| 随机非金标 | 0.3437 | 8.49 | 3681.7 | 2427.8 |
| RRF | 0.3967 | 5.42 | 1856.7 | 3298.8 |
| 标准文件种子 | 0.6337 | 4.18 | 1736.4 | 1781.3 |

事实来源：表 16 · [论文](https://arxiv.org/pdf/2607.24882v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

排行榜对仓库加权敏感，自然无金标阈值拒答跑输始终检索，而种子试点仍需计入预装开销与统计不确定性。

- **加权与拒答结论**：样本加权 Recall@20 由 Qwen8B（0.7029）领先，但 25 仓库等权后 Qwen4B（0.6344）反超 8B（0.6193）。剔除易分错仓库后仅在自然无金标上校准，三种阈值策略的选择成功率均低于始终检索，不应被混入错仓库的高拒答率掩盖。
- **种子干预边界**：RRF 相比随机上下文提升了最终文件 F1 并减少后续读取，但总读取成本须计入预装种子 token；每组单次轨迹亦不能证明小差值显著或推出修复成功率提升。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

仓库集中度、文件到行级定位的鸿沟与若干辅助标注／装包差异限制了结论外推。

- **边界与混杂**：25 个仓库为有目的挑选（Gin 占正例 25.5%），自动清洗零违规仅针对指定捷径而非无污染或完整语义金标；结果缺多种子区间且未做模型专用提示优化。命中文件仍距关键行甚远（中位证据仅占文件 4.7%），PES 只是首命中延迟上界代理，事后轨迹前缀亦不等同低预算重跑。
- **标签与口径差异**：附录 B 评论样例中 `tokio/src/sync/mpsc/chan.rs` 同时列为必要金标与负干扰项，需核验工件；去补丁通用表述须为 edit2ripple 保留锚点 diff 例外；表 12 跨度诊断沿用旧 8,000 字符装包，不可混入正则 token 预算 BCY；pplx 与高预算下界维持原文限定。
- **未覆盖缺口与下一步**：在可执行修复任务上固定模型、工具、总 token 与采样，配对比较随机、检索与 oracle 种子，联合评测测试通过率与文件／跨度定位。
<!-- EVIDENCE:limitations:END -->

相关基准：[BEIR](beir.md) · [The Recall Trap](recall-trap.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md)
