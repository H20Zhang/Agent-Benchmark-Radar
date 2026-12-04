# CESS：审计深度研究中的证据选择偏差

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-30` · [原始来源](https://arxiv.org/abs/2609.39026v1)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](cess-evidence-selection.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/cess-evidence-selection.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-09-30` |
| **核心考察** | 审计自适应选择的证据能否代表固定文献池，区分候选池证据方向估计与搜索策略配对干预的效应。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.39026v1) · [📊 结构化结果 JSON](../data/results/cess-evidence-selection.json) · [📚 引用 1](https://www.semanticscholar.org/paper/527d415968a102ee2b3f2061b62f4d9618f10f96) |
| **相关评测** | [BEIR](beir.md) · [KILT](kilt.md) · [RGB](rgb.md) · [BRIGHT](bright.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cess-evidence-selection-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cess-evidence-selection-light.svg" />
  <img alt="CESS / Evidence-selection audit 主轨道成绩对比图（MAE）" src="../assets/charts/cess-evidence-selection-light.svg" width="100%" />
</picture>

<sub>MAE ↓ · 4 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.2287 MAE（CESS / Qwen2.5-32B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/cess-evidence-selection.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与发布状态

已阅读全文并核对关键结果；未独立复现实验。

2026-10-02（Asia/Shanghai）阅读 arXiv:2609.39026v1 正文第 1–6 节、附录 A–G，并用 PDF 核对关键结果。作者实现、具体样本清单及轨迹日志的公开获取方式尚未核实；本条收录的是论文定义的诊断协议，而非已确认可直接复跑的软件包。[原文](https://arxiv.org/html/2609.39026v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 什么变得可以测量

即使引用全部准确，代理也可能因先读到支持材料而停止检索反例，使已读子集偏离候选池整体方向。

- **测量对象与估计机制**：CESS 固定文献池与证据方向分数，搜索前先预测候选池每篇文献的方向并取均值，再用已读文献实际分数与预测值之差，按已记录的文献选择概率与继续搜索概率加权校正，并对短轨迹施加收缩以压低波动。
- **统计与因果边界**：原始估计量的无偏性依赖正确概率与正概率覆盖，收缩与截断后的实用版本不自动继承无偏性，不可达文献只能以区间处理。其目标是候选池编码的平均证据方向（非报告正确率或客观真相）；评估更换搜索策略的效果须另做“均匀／代理选择 × 固定／自适应停止”的配对干预，不可用两个校正估计值之差替代。[第 2–3 节，公式 1–10；附录 B](https://arxiv.org/html/2609.39026v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 标签、采样与控制条件

公开实验用固定文献池替换搜索工具，并明确规定截断、收缩与方向分类阈值。

- **数据标签与公开代理协议**：MS2 使用数据集结果方向、PERSPECTRUM 使用支持／反对标签，均按文献等权汇总（不代表证据质量或效应大小）。公开实验以 Qwen2.5-32B-Instruct 替换 Open Deep Research 的搜索工具，排序分支共享起点、首查询与抽样随机数、后续查询允许分化并通过缓存固定重复输入；每条轨迹均跑满 4 次搜索，故不检验提前停止校正，比较须固定池、标签、概率日志、截断／收缩顺序并保留题级相关性。[附录 A.1–A.2、D、F](https://arxiv.org/html/2609.39026v1)
- **收缩与阈值口径**：两张结果表的 CESS 均以全候选池预测均值为锚点、λ=0.5，先将原始序贯估计截断至 [-1, 1] 再向预测均值收缩；方向分类按 ±0.05 区分正／中／负向。十轮表普通收缩基线在独立 267 调参题的五轮运行上选定 α=0.75，十轮评测保持不变并向调参集均值收缩。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 两次选择下的候选池估计

36个PERSPECTRUM任务、两种排序、三个配对种子，共216条四次搜索轨迹；本表评价前两次选择。MAE与排序敏感度无量纲，方向错误为比例；均越低越好。

| 方法 | MAE | 排序敏感度 | 方向错误比例 |
|---|---:|---:|---:|
| 已读文献均值 | 0.5727 | 0.5849 | 0.4907 |
| CESS | 0.2287 | 0.0746 | 0.3102 |

这是受控池估计收益，不能换算为报告正确率。[表 3；附录 D](https://arxiv.org/html/2609.39026v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 更强基线揭示误差与稳定性的取舍

另一组最长十轮的PERSPECTRUM实验：267个调参问题、36个评估问题，汇总论文指定模型、控制器和停止条件。排序敏感度S先平均重复运行再比较排序，不能与上一表直接比较；各列均越低越好。

| 方法 | MAE | 排序敏感度S | 方向不一致比例 |
|---|---:|---:|---:|
| 已读均值向调参集均值收缩 | 0.2427 | 0.2393 | 0.3893 |
| CESS | 0.3103 | 0.1608 | 0.5208 |

普通收缩误差更低，CESS 排序敏感度更低。表 11 的 28 种匹配敏感度设置中，CESS 误差较低 3 种、未检出差异 15 种、较高 10 种；设置相互相关且区间未作多重比较校正，不能视作 28 次独立胜负。[附录 F 表 8、公式 16；附录 G 表 11](https://arxiv.org/html/2609.39026v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 谱系、复现缺口与下一步

CESS 为深度研究补充了上游证据代表性诊断，但代码与日志尚未公开验证，且误差与稳定性之间存在取舍。

- **相比既有基准**：相比 DeepResearch Bench 的报告评价，本协议增加“上游证据是否代表固定候选池”的诊断坐标，并与 ClaimProbe 的写作忠实度审计互补（不声称直接派生）；`map_delta=early_signal`，单项工作不足以改写持久演进主干。
- **边界与复现缺口**：协议依赖已知候选池、准确概率与标签，且预测器、收缩与截断均影响结果；附录 A.2 将部分划分与调参细节指向实现，但实现代码、精确任务清单、提示词、预测器拟合、轨迹日志以及 token 成本／延迟／重试条件均未完整核实——可确认公式诊断，尚不能确认可精确复跑的完整发布。
- **未覆盖缺口与下一步**：公开固定池、标签与逐轮概率日志，配平预测器与收缩调参预算，在同题上分别验证池估计误差与选择／停止干预效应并单列零概率覆盖，切勿将更稳定的估计等同于更正确的报告。[第 3 节；附录 A.2、D、F–G](https://arxiv.org/html/2609.39026v1)
<!-- EVIDENCE:limitations:END -->
