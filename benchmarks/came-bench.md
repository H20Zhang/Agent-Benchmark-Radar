# CAME-Bench：重复实体与变化目标下的记忆检索

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-01-15` · [原始来源](https://aclanthology.org/2026.findings-acl.584/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](came-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/came-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-01-15†` |
| **核心考察** | 相同实体在不同目标段反复出现时，能否找回与当前意图相符的证据。 |
| **评测维度** | `长期召回` · `代码与研究仓库` · `回答质量` · `检索质量` · `轨迹质量` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.findings-acl.584/) · [💻 代码](https://github.com/Seattleyrz/contextual-intent) · [📦 数据](https://huggingface.co/datasets/Seattleyrz/CAME-Bench) · [📊 结构化结果 JSON](../data/results/came-bench.json) · [📚 引用 10](https://www.semanticscholar.org/paper/9211f5e2e3c9bddd21a3fde10b946b9638352c4b) |
| **相关评测** | [LongMemEval-V2](longmemeval-v2.md) · [MemoryArena](memoryarena.md) · [SCALE-QA](scale-qa.md) · [AMA-Bench](ama-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/came-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/came-bench-light.svg" />
  <img alt="CAME-Bench 主轨道成绩对比图（Answer-set macro-F1 (0–1), S）" src="../assets/charts/came-bench-light.svg" width="100%" />
</picture>

<sub>Answer-set macro-F1 (0–1), S · 45 条已记录结果 · 4 个骨干模型 · 已记录最佳：0.844 F1（STITCH / GPT-5-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/came-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读论文集全部 35 页，即第 12008–12042 页：第 1–7 节、局限及附录 A–K，包括构建、金标审查、检索诊断、成本、稳健性、全部十二段提示和两个轨迹展示；目视核对主结果／消融表及检索提示。

[ACL 2026 / 2026-07 / 2026.findings-acl.584](https://aclanthology.org/2026.findings-acl.584.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

CAME-Bench 在重复实体与交错目标高频干扰的合成对话中，检验记忆检索能否准确定位当前情境下有效的证据。

- **测量对象与构造**：封闭世界实体组成符号行动计划后再生成对话，并通过间接指代与分割话轮增加难度，评测状态修订、情境特定事实、多跳指代与综合回答（第 3 节；附录 A）。例如旅行展示中，两个早餐候选间穿插午餐与晚餐讨论，后续用序数指代询问第二个早餐地点而非最近提及的任意餐厅（附录 J）。
- **配套方法（STITCH）**：在线推断主题范围、事件与实体类型标签，消解指代并写入简短笔记，检索时优先按标签重合度排序、再按语义相似度次级排序（标签由模型推断而非基准提供金标意图）。

### 测量坐标的演进

- **相比既有基准**：相比提供更新与长历史参照的 LongMemEval 及社交对话迁移参照 LoCoMo，CAME-Bench 强化重复实体与交错目标干扰，把情境有效证据使用作为核心坐标。
- **任务边界**：基准不执行实际预订，也不直接评测删除或修复策略。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、轨迹分档与评判设定界定了表 1—2 的比较条件：

- **规模与长度分档**：14 条合成轨迹含 373 题，小 / 中 / 大规模分别为 6 / 6 / 2 条轨迹（平均长 2.3 万 / 13.7 万 / 40.8 万词元）；人工验证仅覆盖 4 条小规模轨迹。
- **评测协议与预算**：检索系统统一使用中等推理强度的 GPT-5-mini 与 4,096 词元证据上限；STITCH 每 50 步初始化 / 更新标签，考虑 5 个事件标签，截断前取 40 条片段。
- **评分规则**：GPT-4.1-mini 在温度 0、top_p=0.9 下评判；单答案采用宽松包含判定，集合题匹配候选并按题宏平均 F1。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

精选的是终端回答 F1，而非检索召回率或完整排行榜。完整上下文行采用不同输入预算；消融行保留 STITCH 执行框架。分数为按题宏平均，不是整条轨迹全对的比例。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| STITCH / GPT-5-mini | CAME-Bench 小／中／大；144／168／61 题 | 答案集合宏平均 F1（0–1），小／中／大 | 0.844 / 0.682 / 0.592 | GPT-5-mini 中等推理；检索上限 4,096 词元；GPT-4.1-mini 评判 | 表 1, 第 12014 页 (PDF 第 7 页) |
| Secom / GPT-5-mini | CAME-Bench 小／中／大；144／168／61 题 | 答案集合宏平均 F1（0–1），小／中／大 | 0.501 / 0.114 / 0.236 | GPT-5-mini 中等推理；检索上限 4,096 词元；GPT-4.1-mini 评判 | 表 1, 第 12014 页 (PDF 第 7 页) |
| STITCH／去除主题范围 | CAME-Bench 小／中／大；144／168／61 题 | 答案集合宏平均 F1（0–1），小／中／大 | 0.463 / 0.257 / 0.213 | GPT-5-mini 中等推理；检索上限 4,096 词元；GPT-4.1-mini 评判 | 表 2, 第 12014 页 (PDF 第 7 页) |
| STITCH／去除指代消解重写 | CAME-Bench 小／中／大；144／168／61 题 | 答案集合宏平均 F1（0–1），小／中／大 | 0.578 / 0.489 / 0.404 | GPT-5-mini 中等推理；检索上限 4,096 词元；GPT-4.1-mini 评判 | 表 2, 第 12014 页 (PDF 第 7 页) |
| GPT-5-mini／完整上下文 | CAME-Bench 小／中／大；144／168／61 题 | 答案集合宏平均 F1（0–1），小／中／大 | 0.804 / 0.566 / 0.212 | 400K 词元窗口；超限时截去最早内容；相同评判器 | 表 1, 第 12014 页 (PDF 第 7 页) |

来源：[表 1, 第 12014 页 (PDF 第 7 页); 表 2, 第 12014 页 (PDF 第 7 页)](https://aclanthology.org/2026.findings-acl.584.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

跨表数值不一致、大规模样本簇极少以及共同设计的合成环境，限制了幅度宣称与普适检索因果解释。

- **计算与表格冲突**：大规模差距为 0.592 − 0.236 = 0.356 F1（即 35.6 个百分点），正文“相对提升 100%”无法由这些单元格重建；表 9 中 GPT-5-mini STITCH 中 / 大规模分数亦不同于表 1—2 且未解释运行差异。
- **样本簇、归因与成本边界**：大规模仅含 2 条轨迹簇，且各长度组并非同题逐步加噪；消融仅支持共同设计合成场景内的组件贡献；写入词元表未明示按步还是按轨迹计量，不能据此认定总部署成本。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与受控对比**：固定实体与答案证据，只交换当前目标与干扰距离；在匹配写入 / 查询预算下比较推断标签、金标标签与向量检索，并审查 50 步缓冲区内的在线可见范围。
- **统计与执行扩展**：增加独立轨迹并按轨迹聚类估计置信区间，进一步检验检索能否支撑可执行的计划修订。
<!-- EVIDENCE:next:END -->
