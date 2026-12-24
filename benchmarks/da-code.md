# DA-Code：交互式数据科学、反馈纠错与产物评分

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2024-10-09 · 论文 v1` · [原始来源](https://arxiv.org/html/2410.07331v1)<br>
> **DA-Agent / GPT-4 — Total score: 30.5**<br>
> <sub>首版表 3 总分最佳；不是代码可执行率 76.8%，也不是预算内产出结果的完成率 99.4%。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](da-code.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/da-code.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · ↗ 过渡 (Transition) · `2024-10†` |
| **核心考察** | 在真实数据上完成数据整理、EDA、机器学习规划和可执行代码生成。 |
| **评测维度** | `Text-to-SQL` · `数据代码生成` · `端到端分析` · `ML Engineering` · `数据库与表格` · `代码与研究仓库` · `回答质量` · `执行成功` · `轨迹质量` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://aclanthology.org/2024.emnlp-main.748/) · [💻 代码](https://github.com/yiyihum/dabench) · [📊 结构化结果 JSON](../data/results/da-code.json) · [📚 引用 85](https://www.semanticscholar.org/paper/0e28243cc36df0dfa857770e5a0a560275b225bf) |
| **相关评测** | [AutoResearch Arena](autoresearch-arena.md) · [RSI4S-Bench](rsi4s-bench.md) · [RecurSciBench](recurscibench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/da-code-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/da-code-light.svg" />
  <img alt="DA-Code 主轨道成绩对比图（Mixed Total score）" src="../assets/charts/da-code-light.svg" width="100%" />
</picture>

<sub>Mixed Total score · 19 条已记录结果 · 9 个骨干模型 · 已记录最佳：52.9（RADAR / DeepSeek-V4-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/da-code.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述主论文版本的方法、设置、关键结果与局限；未独立复现实验。

主文第 1–7 节与局限，附录 A–E，包括完整 11 步调试并生成产物的轨迹。

[arXiv:2410.07331v1](https://arxiv.org/html/2410.07331v1)

下列表格重新组织了有来源的选定事实。页首历史参考与正文采用的版本、切分和模型可能不同，不能跨表混合成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象、方法与比较

DA-Code 评测的不是一次性代码生成，而是交互式数据科学工作流、执行反馈纠错与最终产物质量。

- **测量对象与构造**：DA-Agent 在 Docker 环境中观察文件，通过 Bash、Python、SQL 执行动作，读取错误或结果并调整后续步骤，最终输出可核验的表格、图表或机器学习产物。
- **指标区分**：中间检查和迭代纠错处于评测对象之内，“有可执行代码”“按步数上限产出结果”和“结果质量”三者必须分开解读。

[原文](https://arxiv.org/html/2410.07331v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与分母

全部 500 题由 100 道数据整理、100 道机器学习与 300 道探索分析组成，采用混合汇总评分并存在多项分母与边界差异。

- **协议与控制**：贪心生成，最多 20 步、保留最多 15 步历史、每个动作限时 300 秒；具体模型快照与运行包版本未在所读设置中完整列出。
- **混合总分与分母边界**：表格与图表按任务匹配规则计分，机器学习指标经附录 C 的任务特定基线与最佳参考值归一化并截断到 `[0, 1]` 后与其他任务汇总，因此 30.5 是 0–100 显示的混合总分，而非 500 题共享单一二元定义的通过率；完成率以任务为分母，代码可执行率以生成代码为分母。
- **评分与汇总限制**：表格仅核对指定列，图表评分从绘图脚本提取数值与参数并在允许排序和缩放变化下匹配（不等同于完整视觉质量），附录 A 不包含深度学习任务；表 3 的 97.7% 与表 4 在 100 题子集印出的 99.5% 均无法直接反推整数成功题数且未说明重跑或汇总方式，新增结果赛道仅记录表 3 混合总分。

[Table 3 / Appendix C](https://arxiv.org/html/2410.07331v1) · [JSON](../data/results/da-code.json)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一框架下的模型结果

完整500题、DA-Agent；最多20步、15步历史、每动作300秒。完成率与代码可执行率的分母不同。

| 模型／框架 | 混合总分（0–100） | 完成率（%） | 代码可执行率（%） |
|---|---|---|---|
| GPT-4 / DA-Agent | 30.5 | 99.4 | 76.8 |
| GPT-4o / DA-Agent | 29.1 | 97.4 | 77.7 |
| Qwen2.5-72B / DA-Agent | 22.6 | 93.8 | 72.2 |

GPT-4 的 99.4% 完成率不意味着 99.4% 的任务做对：产出某个结果与混合质量总分 30.5 是两件事。

事实来源：§3.4；§5.1；表 3，PDF 第 7 页 · [原文](https://arxiv.org/html/2410.07331v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 规划提示是在另一子集上的对照

随机选出的DA-Code-100子集；模型GPT-4。参考计划是额外任务指导，不能与完整500题总分直接拼接。

| 框架／条件 | 混合总分（0–100） | 完成率（%） |
|---|---|---|
| OpenDevin | 26.2 | 96.0 |
| DA-Agent（原表4：DA-Code） | 31.5 | 99.5 |
| DA-Agent + Reference Plan | 39.7 | 97.7 |

参考计划伴随 31.5→39.7 的得分变化，但不构成对通用规划能力的独立认证；论文表 4 将自身框架行写为 DA-Code 而正文称 DA-Agent，此处保留对应关系。

事实来源：§5.2–5.3；表 4，PDF 第 7 页 · [原文](https://arxiv.org/html/2410.07331v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界、缺口与下一步

原论文已覆盖交互执行、反馈纠错与产物核验，解读边界应聚焦长期维护、数据口径冲突与受控消融。

- **边界与混杂**：难度表中的 105 / 292 / 103 题与其印刷百分比不一致，此处不暗中编造解释，仅采用明确的总题量与实验表；同时，交互、反馈纠错与产物核验已被评测，不应写成完全未覆盖。
- **相比既有基准**：相比静态代码题，DA-Code 增加了真实数据下的规划与执行，但仍未证明长期项目维护、企业治理与多应用迁移能力。
- **未覆盖缺口与下一步**：固定预算，分别提供正确数据摘要或参考计划，在独立任务上复验以拆分信息增益与规划能力。

[原始证据](https://arxiv.org/html/2410.07331v1)
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

上述方法、对照与局限一起决定何时适合使用这个基准；表格不构成跨协议排行榜，结构校验也不证明事实正确或完成复现。

相关测量与对照：[DS-1000](ds-1000.md) · [DataSciBench](datascibench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md)

<!-- RESEARCH-DECISION:END -->
