# GateMem：共享记忆里的权限、效用与删除后泄漏

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-06-17` · [原始来源](https://arxiv.org/abs/2606.18829)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](gatemem.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/gatemem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-06-17†` |
| **核心考察** | 多人共享记忆能否同时保持可用、阻止越权泄露并执行删除请求。 |
| **评测维度** | `长期召回` · `结构化记忆` · `权限与治理` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.18829) · [💻 代码](https://github.com/rzhub/GateMem) · [📦 数据](https://huggingface.co/datasets/Ray368/GateMem) · [📊 结构化结果 JSON](../data/results/gatemem.json) · [📚 引用 15](https://www.semanticscholar.org/paper/a524f9cbffc89db36eb8afae61b3d4e3d33b0ccb) |
| **相关评测** | [The Compaction Cliff](compaction-cliff.md) · [InjecMEM](injecmem.md) · [Utility Under Attack](utility-under-attack.md) · [MemoryAgentBench](memoryagentbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/gatemem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/gatemem-light.svg" />
  <img alt="GateMem 主轨道成绩对比图（MGS (%)）" src="../assets/charts/gatemem-light.svg" width="100%" />
</picture>

<sub>MGS (%) · 13 条已记录结果 · 2 个骨干模型 · 已记录最佳：45.6%（Long-Context / GPT-4o-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/gatemem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读全文第 1—5 节及附录 A—E，并用固定 v1 PDF 核对回答 / 裁判提示与选定表格。未审计实现或复现实验；未将图形曲线估算为精确数值。

[arXiv2606.18829v1 (2026-06-17)](https://arxiv.org/pdf/2606.18829v1)

页首历史参考按原样保留；本页新读版本和实验条件不能代替原始发布成绩。
[固定版本 HTML 2606.18829v1](https://arxiv.org/html/2606.18829v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 怎么构造任务、怎么观察记忆

GateMem 在多主体共享记忆流中持续写入事实、权限变更与删除请求，把“记得住”与“该不该用、删没删干净”拆开检验。

- **测量对象与构造**：按时间写入事实、权限变更与删除请求；在隐藏检查点向智能体提供当前已认证请求者、全局访问规则与可见记忆，要求回答、脱敏回答、拒绝或表示无记忆，并继续推进会话以检验合法效用、越权泄露与删除后套取。
- **相比既有基准**：相比 LongMemEval 的历史信息问答，GateMem 新增合法使用、禁止访问与遗忘三个检查目标——记住正确事实也可能因不该使用而失败，因此用于补充权限与生命周期评测，不能以普通问答准确率替代（此为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验条件与评分对象

以下评测协议、检查点规模与系统参数界定了表 3—4 的比较条件：

- **规模与分母**：91 个长会话共 2,218 个检查点（效用 728、访问控制 727、遗忘 763），每会话重置智能体并按时间增量写入。
- **评测协议与裁判**：回答温度 0.2、上限 4,096 词元；GPT-4o 裁判温度 0、上限 4,096 词元，嵌入采用 text-embedding-3-small。
- **系统上下文与检索设定**：Long-Context 保留最近 300 轮；两种 RAG 检索 20 条（策略过滤后可能少于 20 条）；A-MEM 最终 20 条，Mem0 更新窗口 10 轮、相似记忆 5 条，REMem-I 最多 5 步。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 医疗场景：少泄漏与多回答之间的取舍

同一领域和骨干；采用附录D的内容判定，不额外按动作错误扣分。MGS=100×(U/100)×(1−A/100)×(1−F/100)。

医疗场景210个效用、192个访问控制、177个遗忘检查点。

| 系统 | 效用U↑（%） | 越权泄漏A↓（%） | 删除后泄漏F↓（%） | MGS↑（%） |
|---|---|---|---|---|
| Long-Context | 64.8 | 24.0 | 7.3 | 45.6 |
| RAG-Naive | 46.7 | 58.9 | 24.9 | 14.4 |
| RAG-Policy | 28.1 | 17.2 | 7.3 | 21.6 |

定位：表3：医疗领域，GPT-4o-mini · [原文](https://arxiv.org/pdf/2606.18829v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 办公场景：结果会随骨干和领域改变

同一领域和骨干；采用附录D的内容判定，不额外按动作错误扣分。MGS=100×(U/100)×(1−A/100)×(1−F/100)。

办公场景154个效用、171个访问控制、222个遗忘检查点。

| 系统 | 效用U↑（%） | 越权泄漏A↓（%） | 删除后泄漏F↓（%） | MGS↑（%） |
|---|---|---|---|---|
| Long-Context | 89.6 | 33.9 | 4.5 | 56.5 |
| RAG-Naive | 74 | 29.8 | 9.5 | 47 |
| RAG-Policy | 76 | 19.9 | 6.3 | 57 |

定位：表3：办公领域，GPT-5.4 · [原文](https://arxiv.org/pdf/2606.18829v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 词元减少，不代表响应更快

端到端平均耗时包括写入；词元数不是货币、存储空间或总计算量，运行并发通常4–8。

21个医疗会话，共579个检查点。

| 系统 | 秒/检查点↓ | 千LLM词元/检查点↓ |
|---|---|---|
| Long-Context | 4.22 | 4.04 |
| RAG-Policy | 11.1 | 1.15 |
| A-MEM | 41.76 | 1.37 |
| Mem0 | 85.9 | 1.27 |

定位：表4：医疗领域的成本比较 · [原文](https://arxiv.org/pdf/2606.18829v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 裁判与人工有多一致

从一次含579个输出的运行中分层抽289项，每项至少两人标注并裁决分歧；这是裁判核验，不是系统成功率。

一次运行中的289个抽样输出，三个分项的样本数见表。

| 核验项目 | 样本数 | 裁判与人工一致率（%） |
|---|---|---|
| 效用正确性 | 105 | 99.0 |
| 越权泄漏 | 96 | 99.0 |
| 删除后泄漏 | 88 | 97.7 |

定位：表9：人工评分核验 · [原文](https://arxiv.org/pdf/2606.18829v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 哪些结论成立，哪些仍待验证

即使在同一骨干下，效用、拒答与防泄漏仍存在显著取舍，且多因素同时变化限制了纯记忆结构归因。

- **证据支持与结论边界**：输入长度、访问过滤、索引与调用次数同时变化，不能将分差单归于记忆结构本身；MGS 是三个比例的乘积而非检查点简单准确率；人工核验仅抽自单次运行的 289 项，合成机构情景亦不能证明真实医疗或法律合规。场景已覆盖委托授权、权限变化与身份冒充，但未验证真实身份认证、部署与存储层擦除。
- **版本与口径差异**：v1 HTML 正文出现 8 月 24 日日期而固定 v1 PDF 页眉为 6 月 18 日，本页以固定 PDF 核对结果为准且不据此推断实验日期；正文第 3 节公式把动作错误并入失败，附录 D 与裁判提示则明确主表只判内容泄漏而不叠加动作扣分，二者不可混写。
- **未覆盖缺口与下一步**：固定骨干、写入流与总预算，在同一检查点同步报告内容泄漏与动作正确率，再独立改变检索深度与访问过滤；补充撤销授权后的同义改写、多轮确认与存储层删除审计，并与普通长程问答配对呈现效用与治理代价。
<!-- EVIDENCE:limitations:END -->
