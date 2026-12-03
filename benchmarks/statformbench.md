# StatFormBench：执行前的统计问题与变量角色界定

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-02` · [原始来源](https://arxiv.org/abs/2609.01982)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](statformbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/statformbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-09-02` |
| **核心考察** | 在执行分析之前，测统计问题的粗细类别选择、相关变量识别及变量角色分配。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.01982) · [💻 代码](https://github.com/THU-CongLab/StatFormBench) · [📦 数据](https://huggingface.co/datasets/THU-CongLab/StatFormBench) · [📊 结构化结果 JSON](../data/results/statformbench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/d22cdb6b40b1785f7f59ad63e7d9284244c5f7a2) |
| **相关评测** | [MLE-bench](mle-bench.md) · [Spider](spider.md) · [BIRD](bird.md) · [MLAgentBench](mlagentbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/statformbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/statformbench-light.svg" />
  <img alt="StatFormBench 主轨道成绩对比图（Fine ACC (%)）" src="../assets/charts/statformbench-light.svg" width="100%" />
</picture>

<sub>Fine ACC (%) · 10 条已记录结果 · 2 个骨干模型 · 已记录最佳：72%（Zero-shot formulation / Gemini 3.1 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/statformbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

- **核对范围**：完整阅读 20 页 v2（9 月 5 日修订稿）及附录 A–E，包括处理流程、完整类别与提示词、完全匹配验证、来源分解与全部补充结果图。

[arXiv 2609.01982v2 · 2026-09-05](https://arxiv.org/pdf/2609.01982v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

StatFormBench 在编写分析代码之前独立评测统计问题类别、所需变量及其角色界定。变量仅在序列化值完全一致时计为匹配（不做语义归一化）；JCV 对逐样本变量集合重叠率取平均，VRI 对参考变量中同时被找回且角色分配正确的比例取平均。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：输入为统计问题叙述与必要的数据摘要，要求直接输出分析类别、相关变量与变量角色（如在组间差异案例中选定检验类型、列出变量并区分响应与分组角色）。参考标签来自教材与案例库中的既有解答并映射至统一分类层级；即便下游代码能顺利运行，前期角色设错仍意味着分析目标已偏离。
- **相比既有基准**：相比覆盖统计工具与报告的 StatABench 以及按最终答案判分的分析基准，StatFormBench 将“执行前是否选对问题与变量”拆出作为独立诊断坐标，但不替代后续参数估计、代码执行或科学解释。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评测协议

- **样本构成**：完整零样本评测涵盖 1,013 个样本，包括 629 道教材题与 384 个案例库样本。
- **输入形式与未定参数**：案例输入采用带模拟预览的数据摘要，而非完整原始数据集；论文未固定采样参数、上下文／token 上限与重复运行次数。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v2；主指标为百分比或平均比例乘以100。定义提示行报告百分点变化。审查分母为60个选定案例，并非1,013。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Gemini 3.1 Pro · 零样本 | 1,013 个样本 | 细类 ACC／JCV／VRI（%） | 72.0 / 61.5 / 63.1 | 统一问题表述提示 | 表 1, 第 6 页 |
| Claude Opus 4.6 · 零样本 | 1,013 个样本 | 细类 ACC／JCV／VRI（%） | 69.5 / 63.2 / 66.2 | 统一问题表述提示 | 表 1, 第 6 页 |
| Gemini 3.1 Pro · 类别定义 | 1,013 个样本；相对零样本变化 | Δ 细类 ACC／JCV／VRI（百分点） | +3.8 / -0.7 / -0.9 | 加入分类定义 | 表 3, 第 8 页 |
| Claude Opus 4.6 · 匹配审查 | 60 个抽样案例，来自 387 个困难教材案例 | 含 ≥1 个匹配引发错误的输出（%） | 11.7% (7/60) | 人工审查；非总体代表样本 | 表 6, 第 18 页 |

事实来源：[表 1, 第 6 页; 表 3, 第 8 页; 表 6, 第 18 页](https://arxiv.org/pdf/2609.01982v2)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

- **边界与混杂**：细分类别准确率与变量重叠／角色识别的最高分分属不同模型；在提示中加入类别定义虽提升分类准确率，却未同步改善 JCV 与 VRI。
- **审查样本与外推限制**：序列化匹配引发的误差仅在 60 个选定困难教材案例上人工审查，不能直接推广为全基准错误率；依赖已解题来源、类别分布不平衡与翻译案例亦限制了向真实开放咨询场景的外推。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：下一步应在同一批样本与固定类别定义下引入人工确认的同义变量匹配，对照严格序列化匹配与语义匹配，再接入统一统计执行器检验问题界定的改进是否切实转化为下游分析结果提升。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
