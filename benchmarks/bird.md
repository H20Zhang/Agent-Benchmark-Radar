# BIRD：让 text-to-SQL 真正面对大型、脏的 database content

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **历史论文结果（非首版参考）** · `2023-11-15 · 论文 v3` · [原始来源](https://arxiv.org/html/2305.03111v3)<br>
> **ChatGPT + CoT — Test execution accuracy with evidence: 40.08%**<br>
> <sub>v3 表 2 的 ChatGPT + CoT、给定知识证据、1,789 题测试集结果；不是普通 ChatGPT，也不是摘要中的 GPT-4 54.89%。这是后续版本的选定历史基线，不声称首版最佳。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](bird.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/bird.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · ↗ 过渡 (Transition) · `2023-05†` |
| **核心考察** | 处理大型真实数据库中的脏值、外部知识、复杂 SQL 和执行效率。 |
| **评测维度** | `Text-to-SQL` · `端到端分析` · `数据理解与探索` · `数据库与表格` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2305.03111) · [📊 结构化结果 JSON](../data/results/bird.json) · [📚 引用 1,546](https://www.semanticscholar.org/paper/8f831f341e959955a495730d81996e62c57cc0bd) |
| **相关评测** | [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [FDABench2](fdabench2.md) · [Spider 2.0](spider-2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bird-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bird-light.svg" />
  <img alt="BIRD 主轨道成绩对比图（Execution Accuracy）" src="../assets/charts/bird-light.svg" width="100%" />
</picture>

<sub>Execution Accuracy (%) · 58 条已记录结果 · 15 个骨干模型 · 已记录最佳：83.62%（SiriusAI-SQL） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/bird.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

完整阅读 28 页 v3 的实质正文及附录 A.1–A.7、B.1–B.13，包括提示词、执行与 VES 定义，以及人类评测。

[arXiv 2305.03111v3 · 2023-11-15](https://arxiv.org/pdf/2305.03111v3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

BIRD 评测依赖真实数据库取值的 SQL，并对照有无专家知识证据的影响；EX 比较结果集合（忽略重复行与顺序），VES 在全部问题上平均“正确性乘以参考／预测运行时间比的平方根”，错误输出记零。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：从多个领域收集真实数据库，保留非规范取值和实际规模，人工编写问题、SQL 与外部知识说明并经复核形成参考。
- **评测流程与指标边界**：当用户以业务简称查询统计量时，模型须将简称映射为真实列值、选择过滤与连接并生成 SQLite 查询（给定证据可直接提供映射或计算定义）。VES 仅在结果正确时奖励较快执行并在全部题上聚合，不能单独当作运行速度。
- **相比既有基准**：相比 Spider 主要以新模式上的 SQL 结构为难点，BIRD 新增数据值依据、外部知识与效率坐标；Spider 2.0 则进一步引入文档、项目代码和交互工作流。BIRD 的大数据库不自动等于已测跨系统发现或生产可靠性。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

v3 测试集包含 15 个数据库上的 1,789 道题，在 SQLite 环境下评测多种提示与框架设定。

- **协议与控制**：GPT-4 采用零样本编程提示与温度 0；ChatGPT + CoT 加入一个伪示例。
- **框架预算边界**：DIN-SQL 额外引入检索、示例和自我修正，但原文未完整报告 token 与重试预算。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v3 表 2；SQLite 测试集；EX 的分母为全部 1,789 题。仅前两行在同名模型下直接比较是否提供证据。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| GPT-4 · 无证据 | BIRD 测试集；1,789 题／15 个数据库 | EX（%） | 34.88% | gpt-4-32k；T=0 | 表 2, 第 7 页 |
| GPT-4 · 有证据 | BIRD 测试集；1,789 题／15 个数据库 | EX（%） | 54.89% | gpt-4-32k；T=0 | 表 2, 第 7 页 |
| ChatGPT + CoT | BIRD 测试集；1,789 题／15 个数据库 | EX（%） | 40.08% | gpt-3.5-turbo；有证据；T=0 | 表 2, 第 7 页 |
| GPT-4 + DIN-SQL | BIRD 测试集；1,789 题／15 个数据库 | EX（%） | 55.90% | 有证据；扩展框架 | 表 2, 第 7 页 |

事实来源：[表 2, 第 7 页](https://arxiv.org/pdf/2305.03111v3)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

页首保留的是后续 v3（2023-11-15，不冒充初版）中选取模型的结果：有证据的 ChatGPT + CoT 为 40.08%，既非普通 ChatGPT，也非该版最佳。

- **边界与混杂**：92.96% 的人类参考来自专家纠错前的受训标注者，与模型预算不匹配；EX 忽略顺序与重复行，可能遗漏排序敏感的错误。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：对同题分别提供正确值映射、正确业务规则与两者，保留 GPT-4 有无证据这一较干净对照；同时对排序／重复敏感题增加精确验证，并统一 DIN-SQL 的重试与 token 预算，避免把额外指导或计算误判为框架优势。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
