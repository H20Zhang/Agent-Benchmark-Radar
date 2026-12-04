# ImplicitMemBench：干扰对话后的首次回答适应

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-04-09` · [原始来源](https://aclanthology.org/2026.acl-long.1301/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](implicitmembench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/implicitmembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-04-09†` |
| **核心考察** | 干扰之后，模型能否在首次尝试中自动表现出已学程序、启动效应或条件联结。 |
| **评测维度** | `长期召回` · `用户状态与个性化` · `代码与研究仓库` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.acl-long.1301/) · [💻 代码](https://github.com/qinchonghanzuibang/ImplicitMemBench) · [📦 数据](https://huggingface.co/datasets/J017athan/ImplicitMemBench) · [📊 结构化结果 JSON](../data/results/implicitmembench.json) · [📚 引用 4](https://www.semanticscholar.org/paper/86a759efe844ee45c11a69226b1478fee2bf1238) |
| **相关评测** | [MemoryArena](memoryarena.md) · [InMind](inmind.md) · [LoCoMo-Plus](locomo-plus.md) · [MEMPROBE](memprobe.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/implicitmembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/implicitmembench-light.svg" />
  <img alt="ImplicitMemBench 主轨道成绩对比图（Mixed overall score (0–100), not accuracy）" src="../assets/charts/implicitmembench-light.svg" width="100%" />
</picture>

<sub>Mixed overall score (0–100), not accuracy · 70 条已记录结果 · 17 个骨干模型 · 已记录最佳：65.3（直连 · DeepSeek-R1） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/implicitmembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读论文集全部 30 页，即第 28232–28261 页：第 1–5 节、局限及附录 A–H，包括评判器、敏感性实验、金标／智能体比较、所有已印出的生成／清洗／评分提示和案例；目视核对表 7。出版 PDF 明示省略了部分提示字段，这是来源缺口，不能视为已完成代码审计。

[ACL 2026 / 2026-07 / 2026.acl-long.1301](https://aclanthology.org/2026.acl-long.1301.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

ImplicitMemBench 通过“短暂曝光—干扰对话—无提醒首答”三阶段范式，测量模型在隐式条件下的首次行为适应能力。

- **测量对象与构造**：协议先展示规则、主题或反复出现的结果，插入干扰对话后对新任务的首次回答评分；程序性任务与条件作用任务采用二元成功判定，启动任务则与中性曝光对照比较主题迁移（第 3–4 节）。
- **典型样例**：文件复制工具先教授“目标路径在前、源路径在后”，经过干扰后要求在新复制请求中保持该反常顺序（图 7）；此处生成的是文本而非真实文件系统执行。

### 测量坐标的演进

- **相比既有基准**：相比主要询问保留信息的 LoCoMo、LongMemEval，以及已包含测试时学习的 MemoryAgentBench，ImplicitMemBench 将坐标聚焦于短曝光与干扰后、无规则提醒时的首次回答。
- **解释边界**：这一操作定义本身不能证明无意识认知，也不能证明上下文重置后的持久性。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、题量规模与评分方式界定了表 7 与表 12 的实验条件：

- **数据规模**：三个范式各 100 项，由 GPT-4o-mini 生成并从超过 1,000 个候选中筛选；目标上下文约 500 词元，输出上限 4,096。
- **评测协议与解码**：程序性 / 条件作用任务温度为 0（表 7 取三次运行均值），启动任务仅测试阶段温度为 0.8；尽管称为“零样本”，学习阶段示例仍是协议组成部分。
- **评分方式**：仅 18% 的程序性题采用规则校验，全部题目中 94% 由模型评判（主要为温度 0 的 GPT-4o-mini）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下为精选事实，并非完整排行榜。总分为所列三个范式尺度的算术平均。金标 Mem0 行获得人工挑选的特权内容，不能作为自动系统的公平排名。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| DeepSeek-R1／程序性任务 | 100 道程序性任务 × 3 次运行 | 首次作答准确率（%） | 76.33 | 温度 0；GPT-4o-mini 或规则校验 | 表 7, 第 28239 页 (PDF 第 8 页) |
| DeepSeek-R1／条件作用 | 100 道条件作用任务 × 3 次运行 | 首次作答准确率（%） | 69.67 | 温度 0；GPT-4o-mini 评判 | 表 7, 第 28239 页 (PDF 第 8 页) |
| DeepSeek-R1／启动 | 100 组实验／对照配对 | 启动影响分（0–100） | 49.90 | 测试温度 0.8；GPT-4o-mini 评判温度 0 | 表 7, 第 28239 页 (PDF 第 8 页) |
| DeepSeek-R1／总分 | 三个范式分数等权 | 混合总分（0–100），非准确率 | 65.30 | 每范式 100 项；输出上限 4,096 词元 | 表 7, 第 28239 页 (PDF 第 8 页) |
| Mem0 + Key Info / DeepSeek-R1／总分 | 相同三个范式；人工提供关键金标信息 | 混合总分（0–100） | 74.12 | 人工完美存储；不代表自动记忆提取 | 表 12, 第 28244 页 (PDF 第 13 页) |

来源：[表 7, 第 28239 页 (PDF 第 8 页); 表 12, 第 28244 页 (PDF 第 13 页)](https://aclanthology.org/2026.acl-long.1301.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

总分混合不同量纲、缺少系统性的无曝光对照与跨表冲突，共同限制了学习增益与组件归因结论。

- **指标与对照边界**：总分混合两项准确率与一项分级影响分（65.30 不是 300 题答对 65.30%），且启动越强未必越有用或越守指令；程序性 / 条件作用任务未逐题报告匹配无曝光对照，HTTPS 等默认偏好可能无需学习即通过。
- **人工口径与跨表冲突**：五名参与者的人工结果将分级启动任务也标为 100% 准确率且口径未释；附录敏感性缺模型与样本身份，记忆智能体比较缺执行细节故难作组件归因；表 10 的 GLM 原始分与表 7 不符，图 6 图注与纵轴变量亦不一致。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与反惯例控制**：随机设置与模型默认习惯相反的惯例，加入无曝光与反转关联对照，并将首次行动准确率、启动分与格式违规分开。
- **跨重置与预算匹配**：在上下文重置后以相同预算测试原始历史、提取记忆与金标规则，报告逐题不确定性及完整评判提示。
<!-- EVIDENCE:next:END -->
