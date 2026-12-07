# MEMLENS：受控历史长度下的视觉记忆准确率

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-05-14` · [原始来源](https://arxiv.org/abs/2605.14906)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memlens.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memlens.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-05-14†` |
| **核心考察** | 在 32K 到 256K 的多模态多会话历史中进行提取、更新、时间推理和拒答。 |
| **评测维度** | `长期召回` · `状态更新` · `多模态记忆` · `记忆驱动行动` · `对话与长期历史` · `代码与研究仓库` · `多模态与 GUI` · `回答质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.14906) · [💻 代码](https://github.com/xrenaf/MEMLENS) · [📦 数据](https://huggingface.co/datasets/xiyuRenBill/MEMLENS) · [📊 结构化结果 JSON](../data/results/memlens.json) · [📚 引用 12](https://www.semanticscholar.org/paper/c868704871d238746bbb3b6c3b5549979558d41b) |
| **相关评测** | [AstroMemBench](astromembench.md) · [WorldMemArena](worldmemarena.md) · [R²-MobileMemory](r2-mobilememory.md) · [RoboLiveMem](robolivemem.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memlens-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memlens-light.svg" />
  <img alt="MEMLENS 主轨道成绩对比图（Reported overall accuracy (%), 32K）" src="../assets/charts/memlens-light.svg" width="100%" />
</picture>

<sub>Reported overall accuracy (%), 32K · 44 条已记录结果 · 17 个骨干模型 · 已记录最佳：58.68%（直连 · Qwen3.5-122B-A10B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memlens.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读全部 63 页，包括正文第 1–5 节及附录 A–I，覆盖所有已刊提示、视觉案例、适配器说明、评判审查、共有子集结果、错误分类和局限；核对第 32 页为空白页，并目视检查表 16／21。不声称已审计未刊辅助提示或已复现代码。

[arXiv v1 / 2026-05-14](https://arxiv.org/pdf/2605.14906v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

MEMLENS 将固定视觉问题与证据会话嵌入受控加长的带时间戳历史中，考察视觉记忆在长度扩展下的准确率衰减。

- **测量对象与构造**：先选定图像再生成对话，并抽象实体名称使纯文本难以独立确定视觉指代对象；题目覆盖提取、跨会话综合、时间推理、四步更新与拒答（第 3 节）。这是冻结历史上的离线问答，而非在线写入 / 删除测试。
- **典型样例**：帽子偏好案例以连续图片承载变化的喜好，最终图片决定当前答案，只记住早先喜欢的帽子即答错（图 14）。

### 测量坐标的演进

- **相比既有基准**：相比提供五类能力框架的 LongMemEval、多模态长度计量参照 MMLongBench 以及跨会话先例 LoCoMo / Mem-Gallery，MEMLENS 增加证据图片移除对照与共有长度条件。
- **比较范围**：所比较的是具体部署系统流程，而非仅改变单一架构组件的隔离实验。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、题集划分与系统输入界面界定了表 13—16 的可比范围：

- **规模与共有子集**：全集 789 题；直接视觉语言模型测 32K / 64K / 128K，7 个记忆智能体使用种子 42 分层抽样的固定 195 题子集（延伸至 256K），表 16 在相同题号重算直接模型成绩。
- **输入界面差异**：纯文本智能体接收 BLIP-2 图片描述，M3-Agent 接收会话拼接图，M2A / M3C 保留嵌入；原生图片词元计量、解码温度与各智能体检索预算未完整列出。
- **评测协议与裁判**：Qwen3-VL-235B-A22B-Instruct 作二元评判（辅以独立模型与人工审查）；超过 500 个解析词的输出自动计零，普通 / 思考模式生成上限分别为 2,048 / 16,384 词元。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

精选数值保留论文报告尺度。不能把 789 题行与 195 题行当作同分母直接排名。图片消融和确定性重评分是诊断对照，不是额外排行榜单元格。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Qwen3.5-122B-A10B／直接输入 | MEMLENS 全集；789 题 | 原文总体准确率（%），32K／128K | 58.68 / 45.50 | 原始交错图文；Qwen3-VL-235B 评判 | 表 13, 第 49 页 |
| Qwen3-VL-8B (I)／直接输入 | 固定共有子集；195 题 | 原文总体准确率（%），32K／128K | 50.77 / 34.36 | 原始图片；相同子集／评判器，输入界面不同于记忆智能体 | 表 16, 第 50 页 |
| Mem0 / Qwen3-8B | 固定共有子集；195 题 | 原文总体准确率（%），32K／128K | 31.79 / 30.26 | BLIP-2 图片描述；FAISS；作答时无原始像素 | 表 14, 第 49 页 |
| GPT-5.4／证据图片消融 | 634 道图片必需／图片辅助题 | 原文准确率（%），保留／移除图片 | 93.13 / 1.74 | 金标证据事实；无干扰历史；并非长上下文准确率 | 表 3, 第 6 页 |
| 全部评测配置／封闭答案审查 | 12,234 个模型与题目配对，32K | 准确率（%），模型评判／确定性规则 | 42.3 / 37.8 | 混合全集／子集配置；仅可确定性评分答案 | 表 12, 第 39 页 |

来源：[表 13, 第 49 页; 表 16, 第 50 页; 表 14, 第 49 页; 表 3, 第 6 页; 表 12, 第 39 页](https://arxiv.org/pdf/2605.14906v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

证据消融范围有限、多因素耦合与表格汇总不一致，共同限制了纯架构归因和排行榜稳健性结论。

- **消融与归因边界**：证据图片消融覆盖 634 题而非全部 789 题，且输入为孤立金标事实而非完整历史；适配损失、检索、基座与后训练同时变化，分差与错误标签均不能隔离单一因果贡献，且 M3-Agent 作答时可重看拼接图，与“所有智能体均失去像素访问”的说法不符。
- **汇总与评判偏差**：表 21 与附录 G.6 使用非固定主表分数，表 14 / 16 部分类别分无法重建所声明总分；评判规则会改变封闭答案排名并过度给分（故“排行榜顺序不变”过强），四个长度点亦不足以证明连续记忆安全性。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与口径统一**：先统一逐题输出、分母与所有汇总分，再在共有 195 题上固定检查点与作答预算，仅切换原始像素、固定图片描述与可检索原图指针。
- **检索与成本审计**：按全部所需会话审查检索而非以召回率 0.5 为阈值，并同步报告精确匹配、模型 / 人工分歧、写入成本与保留字节数。
<!-- EVIDENCE:next:END -->
