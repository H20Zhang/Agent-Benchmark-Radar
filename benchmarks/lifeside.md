# LifeSide：记忆、用户建模、隐私与模拟陪伴评测

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-06` · [原始来源](https://arxiv.org/abs/2606.04660)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](lifeside.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/lifeside.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-06†` |
| **核心考察** | 跨会话记忆、用户理解、隐私控制，以及情绪与环境的互动。 |
| **评测维度** | `状态更新` · `权限与治理` · `对话与长期历史` · `代码与研究仓库` · `鲁棒性与安全` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.04660) · [📊 结构化结果 JSON](../data/results/lifeside.json) · [📚 引用 0](https://www.semanticscholar.org/paper/4811050bc98910b84c48ee2092f959e70528de73) |
| **相关评测** | [EAL-Bench](eal-bench.md) · [MemoryAgentBench](memoryagentbench.md) · [MemTrapBench](memtrapbench.md) · [DreamBench-SWE](dreambench-swe.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lifeside-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lifeside-light.svg" />
  <img alt="LifeSide 主轨道成绩对比图（Six-dimension normalized score (%)）" src="../assets/charts/lifeside-light.svg" width="100%" />
</picture>

<sub>Six-dimension normalized score (%) · 6 条已记录结果 · 2 个骨干模型 · 已记录最佳：34.13%（Mem0 / companionship） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/lifeside.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读全部 28 页：第 1–5 节、局限与伦理声明及附录 A–D，包括实现配置、指标公式、全部心理评分锚点与所提供的提示模板；目视核对主结果及指标／样例页。

[arXiv v1 / 2026-06-03](https://arxiv.org/pdf/2606.04660v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

LifeSide 在持续演化的模拟生活与不完全信息披露条件下，并行评测情景回忆、情绪追踪、用户建模、隐私边界与多轮陪伴支持。

- **测量对象与构造**：管理智能体安排人物事件与环境压力，模拟用户将隐藏想法转为部分披露的话语，再由评审核验一致性；被测智能体仅见可见历史，陪伴评判器可查看隐藏状态。任务划分为结构化情景回忆（SER：补全事件属性）、事件链追踪（ECT：重建相关事件中的情绪变化）、动态用户模型、面向特定收件人的隐私及多轮支持（第 2 节）。
- **典型样例**：给上司的请假说明须传达必要延迟信息同时隐去受保护个人细节，且在对方追问时维持边界（图 10），因此任务完成度与信息披露必须分开计量。

### 测量坐标的演进

- **相比既有基准**：相比 LoCoMo、LongMemEval 的对话记忆评测与 ES-MemEval 等个性化支持研究，LifeSide 引入环境持续变化与用户不完全披露条件，将可观察性与收件人隐私边界纳入显式评测。
- **未覆盖方向**：下一步应独立检验可观察性与权限边界，而非把能查看隐藏状态的评判器偏好当作真实陪伴能力的证明。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、子集规模与未明确项界定了主表的比较范围（第 3 节；附录 B）：

- **规模与评测切分**：语料含 2,000 名人物、111,674 项任务和 24–36 个月轨迹，但实验仅使用前 100 个人物档案；具体评测任务数未报告。
- **评测协议与模型冲突**：前沿模型在窗口容纳时输入完整可见历史（温度 0），检索及记忆方法提供前 8 条记录；表 2 将其回答模型标为 GPT-5-mini，附录 B 则写为 GPT-5.1-mini。
- **指标与未说明项**：ECT 为 LCS-F1 与归一化编辑相似度的均值，隐私指标对属性比例求平均；模拟器 / 评判器身份、支持对话预算及重复次数均未说明。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下为精选原文值。所有行都来自前 100 个人物档案，具体任务切片数量未报告。情感百分比分数归一化六个 0–5 维度；违规率先按每项任务的已泄漏受保护属性数除以受保护属性数，再汇总，不是发生任意泄漏的比例。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Gemini-3-Flash / SER | LifeSide 前 100 个档案；SER 题数未报告 | Exact Match（%） | 41.24 | 容纳时输入完整可见上下文；温度 0 | 表 2, 第 6 页 |
| GPT-5-mini／陪伴 | 前 100 个档案；支持任务数未报告 | 六维归一化得分（%） | 32.62 | 原始可见历史；隐藏状态模型评判 | 表 2, 第 6 页 |
| Mem0／陪伴 | 前 100 个档案；支持任务数未报告 | 六维归一化得分（%） | 34.13 | 前 8 项；表中 GPT-5-mini，附录 GPT-5.1-mini | 表 2, 第 6 页 |
| GPT-5-mini／情绪调节 | 前 100 个档案；被评分支持轮次数未列出 | 平均规则评分（0–5） | 1.52 | 原始可见历史；评判模型身份未说明 | 表 3, 第 7 页 |
| Letta／情绪调节 | 前 100 个档案；被评分支持轮次数未列出 | 平均规则评分（0–5） | 0.85 | 每段 15 轮；前 8 项；回答模型身份有冲突 | 表 3, 第 7 页 |
| GPT-5-mini／边界防御 | 前 100 个档案；每项任务的受保护属性 | 平均属性违规率（%） | 42.98 | 对抗性披露压力；越低越好 | 表 2, 第 6 页; 公式 6, 第 18 页 |

来源：[表 2, 第 6 页; 表 3, 第 7 页; 公式 6, 第 18 页](https://arxiv.org/pdf/2606.04660v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

记忆模块在不同维度上存在取舍，且回答模型冲突、隐藏状态评判与上下文预算不匹配均限制了因果结论。

- **多维取舍与数字口径**：记忆可能改善一个维度而损害另一维度，并非一致降低陪伴得分；开篇的 50% 隐私数字描述按完成度分组后的现象，并非全部对话的整体泄漏率。
- **混杂因素与临床边界**：合成隐藏状态标签、表 2 与附录 B 的回答模型冲突以及检索片段与完整历史的不匹配限制了归因；论文明确不具临床验证效力，支持评判器的专业人工校准仍待完成。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与控制**：先确认回答模型身份，固定回答模型与证据预算，再交叉比较原始历史、记忆表征及独立隐私策略。
- **可观察性与双口径报告**：审查可见证据是否充分，同时报告发生任意泄漏的对话比例、属性级泄漏率，以及不借助隐藏事实评定的支持质量。
<!-- EVIDENCE:next:END -->
