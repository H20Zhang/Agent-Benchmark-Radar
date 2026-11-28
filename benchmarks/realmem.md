# RealMem：持续变化项目对话中的回答一致性

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-01` · [原始来源](https://aclanthology.org/2026.findings-acl.703/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](realmem.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/realmem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-01†` |
| **核心考察** | 跨会话、目标和产物持续变化的项目型长期记忆。 |
| **评测维度** | `状态更新` · `记忆驱动行动` · `对话与长期历史` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.findings-acl.703/) · [💻 代码](https://github.com/AvatarMemory/RealMemBench) · [📊 结构化结果 JSON](../data/results/realmem.json) · [📚 引用 14](https://www.semanticscholar.org/paper/0ae281ed1924a8f79642f0828927790e515f0142) |
| **相关评测** | [LongMemEval](longmemeval.md) · [MemGUI-Bench](memgui-bench.md) · [MEMLENS](memlens.md) · [MemoryAgentBench](memoryagentbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/realmem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/realmem-light.svg" />
  <img alt="RealMem 主轨道成绩对比图（Reported QA Score; rubric 0–3, table scaling unspecified）" src="../assets/charts/realmem-light.svg" width="100%" />
</picture>

<sub>Reported QA Score; rubric 0–3, table scaling unspecified · 5 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.804（Oracle · memory / GPT-4o） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/realmem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读论文集全部 17 页，即第 14349–14365 页：第 1–6 节、局限及附录 A.1–A.6，包括场景定义、补充基线／评判器、人工协议、所提供的完整案例和评分提示；目视核对表 2 并检查评分规则。

[ACL 2026 / 2026-07 / 2026.findings-acl.703](https://aclanthology.org/2026.findings-acl.703.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

RealMem 在持续演化的多项目交错对话中嵌入自然推进查询，检验助手回答能否与最新项目承诺保持一致。

- **测量对象与构造**：由项目蓝图生成事件与交错会话计划，模拟用户只见当前及先前事件，助手结合提取记忆与全局日程推进对话，且记忆提取、去重与日程更新会反馈至后续生成；评测查询在对话进行中提出，而非全部结束后再问（第 3 节）。
- **典型样例**：旅行计划须保持十二天上限同时新增两天西海岸行程，回答必须识别哪些既有安排需要调整而非简单追加目的地（附录 A.5）；评判检查回答与最新相关记忆的一致性，不验证旅行实际执行。

### 测量坐标的演进

- **相比既有基准**：相比 LoCoMo 的静态对话历史与 LongMemEval 的更新题，RealMem 将交错项目状态与自然推进请求作为显式测量对象，HaluMem 则提供记忆一致性的另一参照。
- **未覆盖方向**：下一步应评测计划修订或产物修改的实际执行是否真正遵守当前承诺。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、语料规模与双轨道证据边界界定了表 2 比较（第 5 节；附录 A.1）：

- **规模与题型**：合成语料覆盖 11 个场景、超过 2,000 个会话与 1,415 条查询，其中仅 24 条为时间推理题。
- **评测协议与双轨道**：GPT-4o-mini 提取记忆，GPT-4o-mini 或 GPT-4o 作答，GPT-4o 评判；纯记忆轨道输入前 20 条记忆，会话轨道输入对应前 5 个原始会话（MemoryOS 无会话轨道）。
- **未固定项**：嵌入模型与超参数沿用各自实现，具体解码设置、上下文预算与重复次数未固定列出。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下摘选表 2 事实。各行由 GPT-4o 作答和评判，但记忆与会话轨道提供的证据不同。由于论文未说明如何从 0–3 回答一致性规则映射为主表分数，本表保留原尺度。Oracle 为金标证据对照。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| LightMem / GPT-4o／会话 | RealMem；基准包含 1,415 项评测查询 | 原文 QA Score；规则 0–3 分，表格缩放未说明 | 0.623 | 前 5 个原始会话；GPT-4o 评判 | 表 2, 第 14355 页 (PDF 第 7 页) |
| Mem0 / GPT-4o／会话 | RealMem；基准包含 1,415 项评测查询 | 原文 QA Score；规则 0–3 分，表格缩放未说明 | 0.609 | 前 5 个原始会话；GPT-4o 评判 | 表 2, 第 14355 页 (PDF 第 7 页) |
| Graph Mem / GPT-4o／会话 | RealMem；基准包含 1,415 项评测查询 | 原文 QA Score；规则 0–3 分，表格缩放未说明 | 0.567 | 前 5 个原始会话；GPT-4o 评判 | 表 2, 第 14355 页 (PDF 第 7 页) |
| MemoryOS / GPT-4o／记忆 | RealMem；基准包含 1,415 项评测查询 | 原文 QA Score；规则 0–3 分，表格缩放未说明 | 0.567 | 前 20 条记忆；GPT-4o 评判 | 表 2, 第 14355 页 (PDF 第 7 页) |
| Oracle / GPT-4o／记忆 | RealMem；基准包含 1,415 项评测查询 | 原文 QA Score；规则 0–3 分，表格缩放未说明 | 0.804 | 给定相关金标记忆；并非可部署检索；GPT-4o 评判 | 表 2, 第 14355 页 (PDF 第 7 页) |

来源：[表 2, 第 14355 页 (PDF 第 7 页)](https://aclanthology.org/2026.findings-acl.703.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

优胜方法随回答模型变化，且分数缩放未明与有限人工复核限制了准确率解读与跨轨道排名。

- **胜者反转与口径边界**：表 2 会话轨道胜者取决于回答模型，GPT-4o 下最高为 LightMem 而非正文笼统声称的 Graph Mem；评判规则为 0–3 分但主表小数缩放方式未说明，不能标为已核验准确率百分比。
- **人工核验与任务边界**：人工验证含 30 次四系统比较，两名标注者各做 15 项且重叠关系不清；合成数据比例不能代表真实时间任务频率，基准亦不评测工具执行。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与控制**：公开逐题规则分与归一化公式，跨轨道固定回答模型、嵌入模型与上下文词元数。
- **执行与聚类验证**：以不同顺序回放相同项目修订并评测可执行计划更新，检验已取消要求是否复现，并按用户 / 项目聚类报告不确定性。
<!-- EVIDENCE:next:END -->
