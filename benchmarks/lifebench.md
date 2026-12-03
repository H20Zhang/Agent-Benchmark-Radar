# LifeBench：合成多源生活记录的长期记忆评测

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-03 · 论文 v1` · [原始来源](https://arxiv.org/html/2603.03781v1)<br>
> **MemOS / GPT-5.1-Mini — Overall accuracy: 55.22%**<br>
> <sub>首版 4.3 节整体准确率最佳；GPT-5.1-Mini 同时承担记忆、回答与判分，原始 2,003 题。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](lifebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/lifebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-03†` |
| **核心考察** | 多源长期轨迹中的事件、语义、习惯和程序性记忆。 |
| **评测维度** | `长期召回` · `代码与研究仓库` · `多源与异构数据` · `回答质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2603.03781) · [💻 代码](https://github.com/1754955896/LifeBench) · [📊 结构化结果 JSON](../data/results/lifebench.json) · [📚 引用 12](https://www.semanticscholar.org/paper/33284572e05aa5a0426c54312abdbc26738a0255) |
| **相关评测** | [LongMemEval-V2](longmemeval-v2.md) · [CAME-Bench](came-bench.md) · [MEMLENS](memlens.md) · [WorldMemArena](worldmemarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lifebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lifebench-light.svg" />
  <img alt="LifeBench 主轨道成绩对比图（Judged accuracy (%)）" src="../assets/charts/lifebench-light.svg" width="100%" />
</picture>

<sub>Judged accuracy (%) · 4 条已记录结果 · 1 个骨干模型 · 已记录最佳：55.22%（MemOS · overall / GPT-5.1-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/lifebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读全部 28 页：第 1–5 节与附录 A–H，包括合成算法、质量规则、错误案例、伦理边界及所提供的完整数据结构和月报样例；目视核对图 7、9。

[arXiv v1 / 2026-03-04](https://arxiv.org/pdf/2603.03781v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

LifeBench 通过合成跨来源的年度手机与生活记录，检验长期记忆系统能否在异质日志中完成事实提取、时间更新与习惯推断。

- **测量对象与构造**：DeepSeek-R1 将带调查先验的人物设定扩展为年度情节、嵌套事件、日常活动与手机记录，由另一智能体验证时间、地点与行程可行性后生成题目；覆盖信息提取、多跳推理、时间更新、习惯／偏好推断与拒答，并在生成题目后补充手机记录以填补证据缺口（第 3.2.5 节）。这属于受控合成问答，尚未验证真实用户的个性化效用。
- **典型样例**：询问用户首次独立照顾邻居的猫时的状态时，参考答案区分最初的紧张、生疏与后来的信心，仅找回事件本身仍可能遗漏所需心理状态（表 4）。

### 测量坐标的演进

- **相比既有基准**：相比以对话历史为中心的 LoCoMo、LongMemEval 以及加入应用日志的 Mem-Pal，LifeBench 将可观察证据扩展为密集、异质的生活记录，使跨来源聚合与习惯推断成为显式测量对象。
- **未覆盖方向**：下一步需在较少脚本化的记录上检验时间一致性与可修正个性化，而非仅拉长合成历史。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议与分母界定了主实验条件（第 4.2 节；附录 H.5）：

- **数据规模**：10 名合成用户各覆盖一年，共 2,003 题（517 道选择题、1,486 道短答题）。
- **评测协议与模型**：GPT-5.1-Mini 同时承担记忆、作答与判分，嵌入采用 text-embedding-3-small；结构化记录转为兼容 LoCoMo 的文本摘要，不输入作为参考的月度总结。
- **未明确项**：检索上限、温度、重复次数与精确写入时间截断均未明确报告。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下摘选图 7 数值。准确率为 GPT-5.1-Mini 按 LoCoMo 提示判定正确的题目百分比；分母来自表 2。各系统使用相同的所列基础模型与文本化记录。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| MemOS / GPT-5.1-Mini／整体 | LifeBench v1；2,003 题 | 评判准确率（%） | 55.22 | text-embedding-3-small；同模型判分 | 图 7, 第 8 页; 表 2, 第 6 页 |
| Hindsight / GPT-5.1-Mini／整体 | LifeBench v1；2,003 题 | 评判准确率（%） | 40.99 | 相同所列模型、嵌入与评判器 | 图 7, 第 8 页; 表 2, 第 6 页 |
| Hindsight / GPT-5.1-Mini／ND | LifeBench v1 非陈述性记忆切片；429 题 | 评判准确率（%） | 50.35 | 习惯、技能、情绪与偏好；相同评判器 | 图 7, 第 8 页; 表 2, 第 6 页 |
| MemOS / GPT-5.1-Mini／ND | LifeBench v1 非陈述性记忆切片；429 题 | 评判准确率（%） | 47.32 | 相同非陈述性记忆切片与评判器 | 图 7, 第 8 页; 表 2, 第 6 页 |

来源：[图 7, 第 8 页; 表 2, 第 6 页](https://arxiv.org/pdf/2603.03781v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

总分排名掩盖了子切片反转，且模型共用、预处理与缺失消融共同限制了架构级归因。

- **切片反转与归因边界**：非陈述性记忆切片上 Hindsight 反超 MemOS；作答与判分共用同一模型、叠加摘要预处理，限制了结论归因（合成历史生成器则使用另一模型），且第 4.3 节架构解释缺少组件匹配消融。
- **人群与成本边界**：人物设定集中于中国成年人，合成健康记录明确不是临床数据；图 9 仅提供粗粒度单用户成本估计，并非标准化延迟。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与控制**：执行并公布时间截断规则；固定检索词元预算，对比原始记录、给定摘要与来源打乱的摘要。
- **评分与可修正性验证**：引入独立盲评与按用户聚类的不确定性区间，并检验显式纠正后习惯推断是否仍然有效。
<!-- EVIDENCE:next:END -->
