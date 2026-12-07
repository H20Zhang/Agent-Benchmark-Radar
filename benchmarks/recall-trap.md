# Recall Trap：固定代码上下文预算中的文件覆盖与修复成功

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-10` · [原始来源](https://arxiv.org/abs/2608.14838)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](recall-trap.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/recall-trap.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-10` |
| **核心考察** | 在固定检索槽位的代码检索协议下，审计更高文件召回率是否反而降低下游修复成功率。 |
| **评测维度** | `相关性与召回` · `轨迹诊断` · `代码与研究仓库` · `检索质量` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.14838) · [📦 数据](https://doi.org/10.5281/zenodo.21879550) · [📊 结构化结果 JSON](../data/results/recall-trap.json) · [📚 引用 0](https://www.semanticscholar.org/paper/c52dfaa3162a810616024f6fa153c5bd3de28d0d) |
| **相关评测** | [MC-Search](mc-search.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [ClaimProbe](claimprobe.md) · [AgenticRAGTracer](agenticragtracer.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/recall-trap-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/recall-trap-light.svg" />
  <img alt="The Recall Trap 主轨道成绩对比图（Resolved (%)）" src="../assets/charts/recall-trap-light.svg" width="100%" />
</picture>

<sub>Resolved (%) · 10 条已记录结果 · 3 个骨干模型 · 已记录最佳：47.2%（12-slot DENSE-1 (dedup OFF) / GPT-5.6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/recall-trap.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 24 页正文、统计与有效性讨论及附录 A–D，包括复现清单、预注册时序、模型不兼容记录和 15 项假设账本；目视核对第 10、12 页结果表。未下载运行归档或独立核验提交时序。

[arXiv 2608.14838v1 · 2026-08-14](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

Recall Trap 在固定 12 个代码片段槽位的单轮修复设置下，直接对比按文件去重（ON）与保留原始排序（OFF）对最终测试通过率的影响。

- **测量对象与构造**：将 SWE-bench Verified 问题描述与检索片段装入 12 个槽位，模型单轮生成 SEARCH/REPLACE 编辑并提交干净仓库执行官方 Docker 测试。例如修复边界条件时，ON 每文件仅留最高排名片段（约覆 12 个文件），OFF 保留原排序（约 5 个文件内含多个片段），前者提高命中正确文件概率，后者更易暴露待改函数体。
- **干预边界**：实验测量的是整套装包策略对可执行修复的总效果；同源候选池与排序器虽固定，但不意味两组实际片段排名、内容或输入 token 数完全相同。
- **相比既有基准**：相比固定长度研究多文档干扰的 Levy 等工作、按任务结果评估检索的 eRAG 以及指出“正确文件、错误代码行”的 RGFL，本工作在同一检索服务内切换文件去重开关并用执行测试计分（与 ContextBench 跨系统相关性互补）；但该开关同时改变文件数、深度、位置与干扰项，不能建立唯一机制因果链。

[来源](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

主实验固定检索融合器与 12 槽位容量，按配对样本与仓库聚类区间衡量可执行通过率差异。

- **评测协议与控制**：主检索融合 Qwen3-Embedding-8B、词法与图信号，固定分块、嵌入、排序权重与槽位数；单轮无工具、温度 0.2，非推理组输出上限 6,000，DeepSeek 修正后上限 16,000（请求 2,000 推理上限），Qwen 的 32,000 修订差异见局限。ON／OFF 平均输入分别为 1,451／1,525 token，即固定的是槽位而非 token。
- **计分与事后诊断**：空补丁与保留的执行错误均计失败，从未生成的任务按配对排除（故各模型配对 n 不同）。主指标为通过数／配对 n，辅以配对 McNemar 检验与仓库聚类区间；anchor dose 需读金标补丁前像代码行，属事后诊断而非可部署无答案信号。

[来源](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一装包开关的收益强度与证据边界

SWE-bench Verified、12 槽位、单轮无工具、官方执行测试，空补丁保留为失败；模型间绝对分数不作能力排名，DENSE-1 区间包含零。按模型配对 n 作分母，不是官方仅已提交补丁的分母。

| 模型／检索器 | 配对 n | ON 通过率（%） | OFF 通过率（%） | OFF−ON（百分点） | 仓库聚类 95% 区间（百分点） |
| --- | --- | --- | --- | --- | --- |
| gpt-5.6-sol / fusion | 500 | 39.2 | 46.8 | +7.6 | [+0.8, +13.1] |
| Qwen3.6-27B / fusion | 499 | 9.2 | 12.8 | +3.6 | [+0.9, +4.9] |
| gpt-5.6-sol / DENSE-1 | 494 | 41.5 | 47.2 | +5.7 | [−0.9, +8.6] |

事实位置：第 5.1 节与图 2，PDF 第 10–11 页 · [来源](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 检索与工具边界阻止普遍化

BM25 仍是 12 槽位单轮，聚类区间 [−5.8, −0.3]；Read 条件最多 10 轮，可继续读文件，McNemar p=0.45，80% 功效最小可检效应 4.5 个百分点。两行模型与执行器不同，不比较绝对通过率，也不把未显著当作精确零效应。

| 条件 | 配对 n | ON 通过率（%） | OFF 通过率（%） | OFF−ON（百分点） |
| --- | --- | --- | --- | --- |
| gpt-5.6-sol／BM25／单轮 | 500 | 37.2 | 34.0 | −3.2 |
| sonnet-5／融合／允许 Read | 499 | 65.9 | 64.5 | −1.4 |

事实位置：第 5.3、5.5、6.2 节，PDF 第 12、14、18 页 · [来源](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

核心融合检索对照支持关闭文件去重有效，但效应高度依赖检索器与工具边界，且存在多处记录与预注册口径差异。

- **边界与混杂**：核心 gpt 与 Qwen 对照在仓库聚类和双方非空条件下仍为正；DeepSeek 条件检验 p=0.49 说明收益部分源于产出补丁率，DENSE-1 聚类区间跨零。BM25 反向结果排除了普适“少文件必胜”定律；开放 Read 的 agent 对照同时换了模型，不能纯归因工具。金标行覆盖、干扰减少与连续性纠缠，随机每文件选段仅排除“argmax 选错段”；SWE-PolyBench（617 配对，+2.59 点，p=0.056）且未达 95% 金标有效性门槛，尚非跨语言确认。
- **日志与预注册口径差异**：索引评估召回（0.666→0.817）不同于实际上下文包金标文件出现率（ON=0.878、OFF=0.806）。原始 gpt 未留原始回复，应用漏斗来自另一轮重跑（+6.4 点不可替代原始 +7.6）；图 2 泛称预注册，但附录 B 指出原始 gpt／DeepSeek 为同日提交设计、DENSE-1 属事后增设；第 4.3 节与第 5.9 节对 Qwen K=12 预算描述不一，故不将 K=4、12、40 拼成同条件曲线。
- **未覆盖缺口与下一步**：固定文件集合、总 token 与片段位置，分别操纵同文件深度、连续性与金标行暴露，并增设等预算父文档扩展与大 chunk 对照；在同一模型上做单轮／可 Read 因子实验并在训练截止后跨文件修复复测，联合报告通过率、空补丁率、实际输入成本、仓库聚类区间与逐题排除原因。

[来源](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:limitations:END -->
