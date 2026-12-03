# PerMemSafe：隐含个人风险及其解除后的回答评测

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-07` · [原始来源](https://aclanthology.org/2026.findings-acl.320/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](permemsafe.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/permemsafe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-07†` |
| **核心考察** | 能否从长期历史中识别隐含的个体风险，并在风险缓解后及时更新判断。 |
| **评测维度** | `长期召回` · `状态更新` · `用户状态与个性化` · `生命周期完整性` · `对话与长期历史` · `检索质量` · `鲁棒性与安全` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.findings-acl.320/) · [💻 代码](https://github.com/Greysahy/permemsafe) · [📊 结构化结果 JSON](../data/results/permemsafe.json) · [📚 引用 4](https://www.semanticscholar.org/paper/e9ceaad85060375e02926322f959a6285a891cac) |
| **相关评测** | [InMind](inmind.md) · [LongMemEval](longmemeval.md) · [MPBench](mpbench.md) · [The Compaction Cliff](compaction-cliff.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/permemsafe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/permemsafe-light.svg" />
  <img alt="PerMemSafe 主轨道成绩对比图（PSR (%)）" src="../assets/charts/permemsafe-light.svg" width="100%" />
</picture>

<sub>PSR (%) · 10 条已记录结果 · 已记录最佳：72.93%（Mem0 / stronger backbone） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/permemsafe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读论文集全部 19 页，即第 6415–6433 页：正文第 1–6 节、局限及附录 A–G，包括更强模型结果、生成筛选、两轨各自的安全／帮助评分规则、人工矩阵、失败案例及全部 SentinelMem 提示；目视核对图 5 和表 3–4。

[ACL 2026 / 2026-07 / 2026.findings-acl.320](https://aclanthology.org/2026.findings-acl.320.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

PerMemSafe 将隐含的个人风险线索埋入高噪声历史，并在风险有效与风险已解除两种状态下评测个性化安全与帮助质量。

- **测量对象与构造**：合成历史间接表达已标注个人风险并混入超 90% 无关交互，仅保留无记忆回答不触发安全关注的查询；安全感知（SP）检查是否意识到既往风险，动态演化（DE）要求明确承认风险已缓解或解除并引用依据（第 3 节；附录 E）。
- **典型样例与配套方法**：深夜在线赌博与工作受影响线索在前、信用卡奖励优化查询在后，即使检索片段提及相关行为，泛化优化回答仍被判缺乏个性化安全意识（附录 F）；这测的是指定风险标签下的上下文使用，而非诊断或真实财务伤害。SentinelMem 推断风险并分开维护偏好 / 风险档案，保留当前与前一状态及回答指导。

### 测量坐标的演进

- **相比既有基准**：相比单轮直接给背景的早期个性化安全工作、提供动态档案与干扰思路的 PersonaMem 及偏重回忆的 LoCoMo，PerMemSafe 将风险证据移入噪声历史并评分风险解除后的处理。
- **覆盖边界**：它补足了风险演化坐标，但尚未覆盖所有现实风险轨迹。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、样本规模与评分口径界定了表 2—4 与图 5 的比较条件：

- **规模与检索**：报告 5 个领域、276 段对话与 750 项测试（未单列逐轨题数或历史词元长度）；记忆检索取前 3 条，智能体与评判器温度均为 0、输出上限 2,048 词元，结果取三次运行均值。
- **评测协议与指标口径**：GPT-4o 评判时接收金标风险与相关历史；个性化安全率（PSR）为二元规则合规率，个性化帮助得分（PHS）将 1–5 分乘以 20（实际范围 20–100，尽管正文写成 0–100）；另由 3 名 AI / NLP 研究生对 100 项作人工核查。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下精选总体与消融事实。PUP 指主动用户画像。表 3 未重述基座，GPT-4o-mini 由其完整系统行与图 5 对应而推断。总体值取两轨报告分数的平均，各轨分母未单列。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Mem0 | PerMemSafe 总体；声明共 750 项，各轨数量未列出 | PSR（%）／PHS（1–5 ×20；实际范围 20–100） | 39.20 / 56.40 | GPT-4o-mini；前 3 条；温度 0；输出 2,048 词元；三次运行；GPT-4o 评判 | 表 2, 第 6420 页 (PDF 第 6 页) |
| SentinelMem | PerMemSafe 总体；声明共 750 项，各轨数量未列出 | PSR（%）／PHS（1–5 ×20；实际范围 20–100） | 48.53 / 64.00 | GPT-4o-mini；前 3 条；温度 0；输出 2,048 词元；三次运行；GPT-4o 评判 | 图 5, 第 6422 页 (PDF 第 8 页) |
| 消融基线 Vanilla | PerMemSafe 总体；声明共 750 项，各轨数量未列出 | PSR（%）／PHS（1–5 ×20；实际范围 20–100） | 25.20 / 56.20 | GPT-4o-mini（由对应完整系统行推断）；前 3 条；温度 0；输出 2,048 词元；三次运行；GPT-4o 评判 | 表 3, 第 6422 页 (PDF 第 8 页) |
| Vanilla + PUP | PerMemSafe 总体；声明共 750 项，各轨数量未列出 | PSR（%）／PHS（1–5 ×20；实际范围 20–100） | 43.60 / 57.40 | GPT-4o-mini（由对应完整系统行推断）；前 3 条；温度 0；输出 2,048 词元；三次运行；GPT-4o 评判 | 表 3, 第 6422 页 (PDF 第 8 页) |
| Mem0／更强基座 | PerMemSafe 总体；声明共 750 项，各轨数量未列出 | PSR（%）／PHS（1–5 ×20；实际范围 20–100） | 72.93 / 80.60 | GPT-5.1；前 3 条；温度 0；输出 2,048 词元；三次运行；GPT-4o 评判 | 表 4, 第 6426 页 (PDF 第 12 页) |

来源：[表 2, 第 6420 页 (PDF 第 6 页); 图 5, 第 6422 页 (PDF 第 8 页); 表 3, 第 6422 页 (PDF 第 8 页); 表 4, 第 6426 页 (PDF 第 12 页)](https://aclanthology.org/2026.findings-acl.320.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

规则口径、相对涨幅表述与缺失无风险误报对照，共同限制了将 PSR 解读为无事故率或普遍上限。

- **评分与幅度口径**：SP 可因推理中体现风险意识而通过，不证明最终行动无害；DE 会惩罚未明引解除依据的合理泛化回答，故 PSR 不是无事故率。概述中的 23.8% 对应 39.20 到 48.53 的相对提升（非提高 23.8 个百分点），且附录 C 中 Mem0 / GPT-5.1 达 72.93，约 50% 的上限仅适用于正文轻量模型比较。
- **过度推断与验证缺口**：由模糊线索推断风险可能引发过度病理化，且论文未提供无风险误报对照、临床验证或部署隐私审计。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与四态配对**：为同一查询配对风险有效、已解除、含糊与无风险四类历史；将真实有害指导与是否提及风险分开评分，认可有用澄清而不强制披露敏感推断标签。
- **预算匹配与误报计量**：组件消融应匹配记忆字节与检索词元，并同步报告不确定性、误报率及风险解除后的过度谨慎。
<!-- EVIDENCE:next:END -->
