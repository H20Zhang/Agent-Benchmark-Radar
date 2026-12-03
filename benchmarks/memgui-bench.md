# MemGUI-Bench：重试、经验与界面记忆怎样区分

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02-03` · [原始来源](https://arxiv.org/abs/2602.06075)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memgui-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memgui-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-02-03†` |
| **核心考察** | 移动端操作中的跨步骤保持、跨应用迁移、跨会话学习和失败恢复。 |
| **评测维度** | `状态更新` · `记忆驱动行动` · `对话与长期历史` · `数据库与表格` · `多模态与 GUI` · `执行成功` · `轨迹质量` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.06075) · [💻 代码](https://github.com/lgy0404/MemGUI-Bench) · [📦 数据](https://huggingface.co/datasets/lgy0404/MemGUI-Bench) · [📊 结构化结果 JSON](../data/results/memgui-bench.json) · [📚 引用 27](https://www.semanticscholar.org/paper/5b037191c54cab52e9df3aadba62c140fdf4a51d) |
| **相关评测** | [AstroMemBench](astromembench.md) · [MemoryDojo](memorydojo.md) · [EAL-Bench](eal-bench.md) · [Agent Memory Bench (coding agents)](agent-memory-bench-coding.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memgui-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memgui-bench-light.svg" />
  <img alt="MemGUI-Bench 主轨道成绩对比图（SR@1 (%)）" src="../assets/charts/memgui-bench-light.svg" width="100%" />
</picture>

<sub>SR@1 (%) · 10 条已记录结果 · 1 个骨干模型 · 已记录最佳：32.8%（M3A / Gemini 2.5 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memgui-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v3 正文第 1—7 节、附录 A.1—A.11 及全部裁判提示；HTML 缺失的提示从 59 页 PDF 补读。长任务目录按单应用至四应用抽查，未逐项执行或重新标注；未审计实现或复现实验。

- [arXiv2602.06075v3 (2026-08-27)](https://arxiv.org/html/2602.06075v3)
- [固定版本 PDF 2602.06075v3](https://arxiv.org/pdf/2602.06075v3)
- [官方来源，2026-09-30 所见内容（可变页面）](https://memgui-bench.github.io/)

页首历史参考按原样保留；本页新读版本和实验条件不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 怎么构造任务、怎么观察记忆

MemGUI-Bench 在可恢复快照的 Android 模拟器中评测跨应用 GUI 执行，重点区分失败后重试、经验复用与界面信息保留。

- **测量对象与构造**：执行真实应用任务并在失败后恢复快照、最多尝试三次，允许保留智能体经验；镜像任务保持相似应用组合但改变具体要求。裁判先审视动作日志与最后三张截图，不确定时生成逐步描述并按需补看历史截图，另按信息单元计算保留率（IRR）。
- **相比既有基准**：相比 LoCoMo 式对话问答，MemGUI-Bench 将记忆需求嵌入应用操作、重试与镜像任务，新增行动执行与经验复用观察点；但视觉感知、动作控制与裁判误差亦同时进入分数，不能直接解释为纯记忆检索进步（此为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验条件与评分对象

以下评测协议、题集分层与步数上限界定了主表与消融条件：

- **规模与分层**：128 题覆盖 26 个应用，按人工路径分为 48 道简单、42 道中等、38 道困难题，按跨应用数量分为单 / 双 / 三 / 四应用 28 / 56 / 34 / 10 题。
- **评测协议与裁判**：工作流系统共用不启用思考模式的 Gemini-2.5-Pro（观察形式与调用数不等），端到端系统使用各自微调模型；主裁判 M2 以 Gemini-2.5-Flash 描述截图、Gemini-2.5-Pro 判分，步数上限为 `floor(1.4 × 人工步数 + 1)`。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 累计成功不能直接当作学习增益

Gemini-2.5-Pro工作流，步数限制；观察格式、记忆与调用数不等。三次结果是累计至少一次成功，不是第三次单次准确率。

SR分母为128题；FRR分母为各系统首次尝试失败的题目。

| 系统 | 首次成功SR@1（%） | 最多三次成功SR@3（%） | 失败恢复FRR（%） |
|---|---|---|---|
| Agent-S2 | 27.3 | 49.2 | 21.5 |
| M3A | 32.8 | 47.7 | 16.3 |
| T3A | 22.7 | 42.2 | 20.7 |

定位：表2与表14：二月快照 · [原文](https://arxiv.org/html/2602.06075v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 40 题消融：移除长期记忆后发生什么

与128题主结果分开；同骨干组件消融，未提供多随机种子区间。

40题：13道简单、19道中等、8道困难题。

| Agent-S2配置 | SR@1（%） | SR@3（%） |
|---|---|---|
| 保留短期和长期记忆 | 27.5 | 45.0 |
| 移除长期记忆 | 17.5 | 25.0 |
| 移除短期和长期记忆 | 5 | 10 |

定位：表3、附录A.9.4 · [原文](https://arxiv.org/html/2602.06075v3)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 主用裁判的可靠性要看本套件

M1全部Gemini-2.5-Pro；主实验M2仅描述器换成Flash。这是成功判定的核验，不是智能体成功率。

256条轨迹，M3A与T3A各128条，每条由三位人工标注者核验。

| 裁判配置 | F1（%） | 精确率（%） | 召回率（%） |
|---|---|---|---|
| M1 | 93.1 | 92.4 | 93.8 |
| M2 | 81.2 | 82.5 | 80.0 |

定位：表1B与表12：裁判核验 · [原文](https://arxiv.org/html/2602.06075v3)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 词元约束是重新判分，不是自适应重跑

每题阈值=人工步数×9507词元；实际消耗估为步数×系统平均每步词元，超限轨迹改判失败，不是新的自适应策略。

128题，按每题人工路径长度设预算。

| 系统 | 步数约束SR@3（%） | 估算词元约束SR@3（%） |
|---|---|---|
| Agent-S2 | 49.2 | 0 |
| M3A | 47.7 | 21.9 |

定位：表5、附录A.9.5 · [原文](https://arxiv.org/html/2602.06075v3)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 哪些结论成立，哪些仍待验证

这是一套可执行界面任务与记忆诊断协议，不能将端到端系统排名直接解读为纯记忆模块排名。

- **证据支持与指标边界**：普通任务仅 13 题且 MTPR 受任务难度混杂；IRR 按 115 题逐题平均，且并非直接测内部记忆（成功任务统一记 100%，未成功且属隐式决策任务记 0%，其余按保留信息单元比例计分）；FRR 以首轮失败题为分母（第 2 / 3 次首次成功权重 1 / 0.5）；裁判提示允许识别不可能任务并说明原因即判成功，且部署裁判 M2 在本套件人工对照 F1 为 81.2%，不可用其他裁判或 SPA-Bench 的 99% 替代。
- **快照、数值与口径冲突**：表 2 标为 2026 年 2 月快照（勿把 v3 修订日期当运行日期）；正文 M3A 每步 5.3 秒与表 13（14.7 秒）、表 14（14.5 秒）冲突；表 1 M2 SPA 成本 0.028 与正文 0.031 不一致；表 1 基线 F1 为 88.2%（正文 92.5% 为表 11 单应用子集）；表 6 / 附录 A.5 称 12 个系统而主表 / 表 7 列 11 个；表 9 百分比属多标签统计而非 128 题占比；9507 词元阈值与所列单步均数不吻合，宜视为作者选定阈值；失败分类分母变动且 Agent-S2 部分幻觉率（58.2 与 66.7）矛盾。
- **未覆盖缺口与下一步**：沿用 40 题消融并增加固定总词元预算的真正重跑；区分同题重试与未见镜像任务迁移，按任务组重置经验池并披露顺序；配合人工复核最终状态与应用状态检查器，分离记忆、视觉、执行与裁判误差，并与 MemoryArena、Mem2ActBench 配对验证。
<!-- EVIDENCE:limitations:END -->
