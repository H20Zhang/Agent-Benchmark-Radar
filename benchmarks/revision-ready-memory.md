# Revision-Ready Memory

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-10` · [原始来源](https://arxiv.org/html/2612.16362v1)<br>
> **Summary (120-char) · DeepSeek-Flash — Counterfactual Revision (%): 88** (压缩条件最佳（30-char 骤降至 57%，配置类 14%）)；**Writer (frozen ledger) · Qwen3-4B — Rule Identity (%): 94** (400 题隐藏探针审计（0% 错规则蒙对，Selector 仅 65%）)<br>
> <sub>表1：Latent Premise 200 题四领域压缩记忆反事实修正（DeepSeek-Flash，未压缩完整轨迹 91%）；表 3 隐藏探针规则同一性审计（400 题）。<em>模板化合成算子文法在未见算子下规则同一性归零，GSM8K 自然语言试点中裸账本（26%）反低于原文（40%）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](revision-ready-memory.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/revision-ready-memory.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-10` |
| **核心考察** | 评测压缩后的推理工作记忆在前提变更时能否正确重算并保留原计算规则，包含 200 题四领域召回-修正分离集、100 题等长笔记消融与 400 题隐藏探针规则同一性审计，揭示 98% 召回或答题率下潜藏的规则坍缩。 |
| **评测维度** | `状态更新` · `结构化记忆` · `生命周期完整性` · `对话与长期历史` · `离线执行轨迹` · `回答质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.16362v1) · [💻 代码](https://github.com/Dongwu259/revision-ready-memory) · [📊 结构化结果 JSON](../data/results/revision-ready-memory.json) · [📚 引用 0](https://www.semanticscholar.org/paper/06a58cb5785163c8ba025947c8f1d17054da1d7c) |
| **相关评测** | [CoMem](comem.md) · [DRM-Bench](drm-bench.md) · [HEAMS](heams.md) · [DejaVuBench](dejavubench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/revision-ready-memory-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/revision-ready-memory-light.svg" />
  <img alt="Revision-Ready Memory 主轨道成绩对比图（Counterfactual Revision (%)）" src="../assets/charts/revision-ready-memory-light.svg" width="100%" />
</picture>

<sub>Counterfactual Revision (%) · 12 条已记录结果 · 3 个骨干模型 · 已记录最佳：88%（Summary (120-char budget) / DeepSeek-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/revision-ready-memory.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 10 节与附录 A–B（含 200 题召回与修正分离表 1、100 题等长笔记格式配对消融表 2、400 题隐藏探针规则同一性审计表 3、歧义表达与提问实验第 7 节及 GSM8K 自然推演与边界第 9 节），并核验官方 GitHub 可复现代码与数据仓库在线可访问；未独立复现实验。

[arXiv:2612.16362v1](https://arxiv.org/html/2612.16362v1) · [Official code & data](https://github.com/Dongwu259/revision-ready-memory)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

Revision-Ready Memory（基准名亦称 **Latent Premise**）以**代理自身推理轨迹经预算压缩后，在前提发生变动时能否正确重算结果并保留原计算规则（Revision-Readiness & Rule Identity）**为测量对象，正面质疑当前上下文压缩与工作记忆基准只考“能否复述旧结论”的评估范式。

- **四阶段诊断与规则同一性审计**：主基准包含 200 道跨四领域（`planning`、`logic`、`configuration`、`persona`）的 6 轮脚本：第 1 轮模型基于长文档推导出三个量并输出推演过程，随后删除原始文档模拟上下文压缩，仅保留压缩记忆；第 2–5 轮测单个与全量结论召回（Recall），第 6 轮修改一个前提参数要求基于记忆重算（Counterfactual Revision），并统计沿用过期旧值的陈旧复用率（stale）。为定位笔记缺失要素，第 5 节构建 100 道等长（125–133 字符）配对计划题比较“仅存选中值”“+比较子句”“带标注操作数规则”三种笔记格式。针对“错误公式碰巧在当前修正下蒙对答案”的测量漏洞，第 6 节在 400 道配对题上提出**规则同一性（Rule Identity）审计**：把记忆存储的表达式在两个隐藏前提（分别使实际价低于/高于上限）上执行，二者均与真规则吻合才算真正保留了原计算规则。
- **相比既有基准**：相比评估上下文压缩后下游任务率的 [CompAct-Bench](compact-bench.md)、测试外部事实更新的 [MemoryAgentBench](memoryagentbench.md) 或评估派生声明一致性的 [DRM-Bench](drm-bench.md) 与 [DC-Bench](dc-bench.md)，Revision-Ready Memory 专门瞄准**模型自写推演笔记中的“中间量折叠失真”**，并用隐藏前提双探针把“答对新值”与“真保留了依赖规则”严格拆开。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

所有实验均采用贪婪解码并在固定官方开源仓库（MIT 代码 + CC BY 4.0 数据 + Zenodo 归档 + 冻结模型输出 `reproduce.sh`）下受控运行，严格隔离 Turn-5 召回、Turn-6 反事实修正与独立干净对话 T7 三类终点而不混池计分。

- **多实验受控设计**：表 1（200 题）在 `DeepSeek-Flash` 上比较 5 种记忆留存条件：`Full trace`（完整推演约 380 字符）、`Summary, 120-char budget`（约 90 字符）、`Summary, 30-char budget`（约 32 字符）、`RAG (top-2 sentences)` 与 `None`；另有独立 100 题三随机种子复核验证方差极小（完整轨迹 81.3±1.7%，32 字符摘要 26.0±1.4%，召回恒为 100±0%）。表 2（100 题等长配对）在 `DeepSeek-Flash`、`Qwen3-4B` 与 `Qwen3-1.7B` 三款阅读器上持有完全相同的操作数、算术与字符预算。表 3（400 题隐藏探针审计）在闭合文法内对比真值账本上界 `Oracle rule`、经 LoRA (r=8) 训练的 `Writer, frozen ledger`（`Qwen3-4B` 阅读器）与从观测值枚举匹配表达式的 `Grammar selector`（`DeepSeek-Flash`）。
- **边界对照实验**：第 7 节构建 150 道歧义题与 150 道非歧义题检验“用规则集显式保留歧义 + 过滤式单问澄清”的恢复率；第 9 节更主动在 219 道 GSM8K 真实自然推演题上开展反向边界验证，检验结构化账本脱离模板文法后的真实表现。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表1：Latent Premise 200 题四领域基准（planning、logic、configuration、persona；DeepSeek-Flash 贪婪解码），对比 5 种首轮推演压缩记忆在 Turn-5 召回准确率（%）与 Turn-6 反事实前提修正准确率（%）上的分离效应，并附近似笔记字符长度。

| 记忆形式 | 约计字符数 | 召回率 (%) | 反事实修正 (%) |
|---|---|---|---|
| Full trace | 380 | 100 | 91 |
| Summary, 120-char budget | 90 | 100 | 88 |
| RAG (top-2 sentences) | — | 70 | 64 |
| Summary, 30-char budget | 32 | 98 | 57 |
| None | 0 | 0 | 28 |

表 1 清晰展示了召回与修正的剧烈脱节：32 字符摘要把 Turn-5 召回率维持在 **98%**，却使反事实前提修正暴跌 34 个百分点（从完整轨迹的 **91%** 跌至 **57%**），在公式密集的 `configuration` 子集上更从 96% 断崖式跌至 **14%**（因摘要将 `RPM/4` 提前折叠为常量 `120` 丢弃了输入依赖）。表 2 的等长配对消融定位了关键缺失要素：在 `Qwen3-4B` 阅读器上，将笔记写为“带标注操作数的规则形式”（133 字符）把修正准确率从选中值形式（125 字符）的 **58%** 推升至 **98%**（+40 百分点，95% CI [+30, +50]），仅附带比较子句无任何准确率提升（仍 58%，但把陈旧旧值复用从 20% 降至 2%）。表 3 的 400 题隐藏探针审计进一步打破了“答案准确即规则保留”的错觉：`Grammar selector` 修正答对率高达 **98%**，但规则同一性仅 **65%**——整整 **33%** 的“正确答案”其实源自错误规则；相反，转录类型化账本的 `Writer, frozen ledger` 规则同一性达 **94%**（答案 86%，0% 错规则蒙对，接近 Oracle 的 100% / 91%）。在 150 道歧义题上，保留规则集并提一个经确定性验证的区分问题达到 100% 恢复，远高于强行猜测（4B 36% / Flash 48%）。

[arXiv:2612.16362v1](https://arxiv.org/html/2612.16362v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

Revision-Ready Memory 精准揭示了“高召回不等于可修正、高答题准确率不等于规则保真”的两层评测盲区，但高度模板化合成构造、闭合算子文法与自然推演边界实验表明其结论目前仅在受控范围内成立。

- **边界与混杂**：作者在第 9 节坦诚披露了强边界：在 219 道 GSM8K 自然数学题试点中，隐藏原题后，机械提取账本（26%）与强模型符号改写（23%）反而明显落后于保留原始自然语言解题文本（40%，4B 阅读器下三者均仅 5%–6%），因为裸方程丢失了代入所需的单位与指代语境；闭合文法训练的写入器在未见算子（如 `max`）上规则同一性直接归零（0%），且在双等值费率配对区分测试中仍有 32/100 对写出可执行但绑定错字段的依赖；此外主表 1 为单模型（`DeepSeek-Flash`）单种子运行，表 3 两条路径源自不同轨迹不可作跨实验排名，E8 修正器测试集 346 条提示中有 137 条与训练集重合（非重合 209 条为 209/209）。
- **未覆盖缺口与下一步**：当前基准未覆盖开放世界无固定文法的复杂代码/多步代理推演日志，也未检验多轮长程交互中模型如何自发发现歧义而非依赖预设语法候选集；下一步控制应在带自然语言指代与单位注释的半结构化混合笔记上复测 GSM8K 及真实多步工具代理推演轨迹，并扩展至多前沿模型家族对照。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16362v1](https://arxiv.org/html/2612.16362v1) · [GitHub](https://github.com/Dongwu259/revision-ready-memory)
