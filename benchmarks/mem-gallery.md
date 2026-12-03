# Mem-Gallery：多会话图文记忆的组织与更新

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-01-07` · [原始来源](https://aclanthology.org/2026.acl-long.1892/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mem-gallery.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mem-gallery.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-01-07` |
| **核心考察** | 多模态长期对话中的记忆抽取、适应、推理和知识管理。 |
| **评测维度** | `结构化记忆` · `多模态记忆` · `记忆驱动行动` · `对话与长期历史` · `多模态与 GUI` · `回答质量` · `效率与成本` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.acl-long.1892/) · [💻 代码](https://github.com/YuanchenBei/Mem-Gallery) · [📊 结构化结果 JSON](../data/results/mem-gallery.json) · [📚 引用 67](https://www.semanticscholar.org/paper/c69c7ab705735b24903511d62fad8110699f708a) |
| **相关评测** | [WorldMemArena](worldmemarena.md) · [MemEye](memeye.md) · [MEMLENS](memlens.md) · [AstroMemBench](astromembench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mem-gallery-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mem-gallery-light.svg" />
  <img alt="Mem-Gallery 主轨道成绩对比图（Mean answer F1 (0–1)）" src="../assets/charts/mem-gallery-light.svg" width="100%" />
</picture>

<sub>Mean answer F1 (0–1) · 23 条已记录结果 · 5 个骨干模型 · 已记录最佳：0.7202 F1（MemGPT / Gemini 2.5 Flash-Lite） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mem-gallery.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读论文集全部 35 页，即第 40750–40784 页：第 1–5 节、局限及附录 A.1–A.10，包括完整任务定义、基线实现、指标、全部检索／骨干模型表和三个图示案例；目视核对表 4、12 及视觉推理案例。

[ACL 2026 / 2026-07 / 2026.acl-long.1892](https://aclanthology.org/2026.acl-long.1892.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

Mem-Gallery 将多会话图文对话按轮次累积，检验多模态记忆在视觉检索、测试时示例学习与知识纠正上的综合表现。

- **测量对象与构造**：由人工设计故事与重组后的 MMRC 会话构成长篇图文对话并标注支持轮次；记忆逐轮累积后回答覆盖提取 / 适应、推理与知识管理的九类任务，其中测试时学习指利用新示例而不更新模型参数（第 3 节；附录 A.3）。
- **典型样例**：要求将新狗照片与先前提及的朋友宠物比较时，UniversalRAG 找回了 Cairn Terrier 线索却在最终比较中与之自相矛盾，说明证据召回成功不等于视觉推理成功（图 17）。

### 测量坐标的演进

- **相比既有基准**：相比 LoCoMo 的多会话文本对话与 MMDU / MMRC 的局部多模态对话（兼供部分构造材料），Mem-Gallery 将跨会话保留与视觉搜索、新示例及纠正整合在一起。
- **未覆盖方向**：下一步应在相同证据预算下分离感知损失、记忆损失与检索后的推理失败。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、数据规模与模型设定界定了主表比较范围（附录 A.2、A.5）：

- **规模与分母**：20 个对话场景含 240 个会话、3,962 轮、1,003 张历史图像与 1,711 对问答；文本方法接收 GPT-5.1 生成的图像描述。
- **评测协议与检索**：MemEngine 固定随机种子、温度为 0，采用 GME-Qwen2-VL-2B-Instruct 嵌入并默认检索前 10 项；开放骨干通过 A100 上的 vLLM 运行，其余方法沿用原实现，具体上限与重复次数未说明。
- **评分方式**：F1 为归一化词元重合的逐题均值，另用 Qwen-2.5-72B-Instruct 按 0 至 1 五档评分。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下为精选事实单元格。答案 F1 对 1,711 对问答取平均。检索召回对 1,527 个有支持证据的问题平均其找回线索比例，排除 184 个拒答问题；该分母由表 8 与表 16 的排除规则计算得到。所选 F1／召回值不使用模型评判器。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| A-Mem / Qwen-2.5-VL-7B | Mem-Gallery；1,711 对问答 | 平均答案 F1（0–1） | 0.6228 | 适用时取前 10 项；GPT-5.1 图像描述 | 表 4, 第 40756 页 (PDF 第 7 页) |
| MuRAG / Qwen-2.5-VL-7B / K=10 | Mem-Gallery；1,711 对问答 | 平均答案 F1（0–1） | 0.6966 | 前 10 项多模态记忆；相同嵌入模型 | 表 4, 第 40756 页 (PDF 第 7 页) |
| MemGPT / Gemini-2.5-Flash-Lite | Mem-Gallery；1,711 对问答 | 平均答案 F1（0–1） | 0.7202 | 文本记忆配 GPT-5.1 描述；原生记忆控制 | 表 12, 第 40776 页 (PDF 第 27 页) |
| MuRAG / Gemini-2.5-Flash-Lite | Mem-Gallery；1,711 对问答 | 平均答案 F1（0–1） | 0.7155 | 前 10 项多模态记忆 | 表 12, 第 40776 页 (PDF 第 27 页) |
| MuRAG / Qwen-2.5-VL-7B / K=20 | Mem-Gallery；1,711 对问答 | 平均答案 F1（0–1） | 0.6884 | 前 20 项；相同语料与回答模型 | 表 15, 第 40780 页 (PDF 第 31 页) |
| MuRAG／线索召回 / K=10 | Mem-Gallery；1,527 个有证据问题（计算所得） | 平均 Recall@10（0–1） | 0.8601 | 标注线索条目；不含拒答题 | 表 16, 第 40781 页 (PDF 第 32 页) |
| MuRAG／线索召回 / K=20 | Mem-Gallery；1,527 个有证据问题（计算所得） | 平均 Recall@20（0–1） | 0.9228 | 相同线索协议；扩大检索数 | 表 16, 第 40781 页 (PDF 第 32 页) |

来源：[表 4, 第 40756 页 (PDF 第 7 页); 表 12, 第 40776 页 (PDF 第 27 页); 表 15, 第 40780 页 (PDF 第 31 页); 表 16, 第 40781 页 (PDF 第 32 页)](https://aclanthology.org/2026.acl-long.1892.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

骨干模型相关的排名反转与未匹配的图像词元预算，使单一模态记忆优劣或纯架构归因均难以成立。

- **反转与预算边界**：Gemini-2.5-Flash-Lite 下 MemGPT 反超 MuRAG，否定了“描述文本记忆普遍更差”的结论；相同检索条数不等于相同图像词元或计算预算，完整记忆基线亦会截断，且增大 K 提升召回率未必提高答案 F1。
- **评判与外推局限**：评判规则奖励自信表达并惩罚部分保留语气或赘述，引入文风敏感性且缺少独立人工评判校准；合成对话结果不能代替部署或行动安全证据。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与感知隔离**：提供标注线索对应原图并匹配图像描述词元预算，分离感知损失与检索损失。
- **对照与统计报告**：在固定骨干下交叉比较上述条件与记忆更新方式，按对话报告答案 F1、线索召回及纠正成功率的不确定性，并计入完整图像与写入成本。
<!-- EVIDENCE:next:END -->
