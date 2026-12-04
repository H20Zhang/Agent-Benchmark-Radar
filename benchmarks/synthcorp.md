# SynthCorp：面向企业数据上下文的可控合成基准生成平台

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-11-10` · [原始来源](https://arxiv.org/abs/2611.14765v1)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](synthcorp.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/synthcorp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-10` |
| **核心考察** | 通过模拟业务事件生成数据库与文档，并借助来源日志核验可执行参考程序，构造可控的数据代理基准。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.14765v1) · [📊 结构化结果 JSON](../data/results/synthcorp.json) · [📚 引用 0](https://www.semanticscholar.org/paper/b62e9c47bb960b28c1c728de6334826f9402cf06) |
| **相关评测** | [Spider](spider.md) · [KramaBench](kramabench.md) · [MLE-bench](mle-bench.md) · [BIRD](bird.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/synthcorp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/synthcorp-light.svg" />
  <img alt="SynthCorp 主轨道成绩对比图（Execution accuracy (%)）" src="../assets/charts/synthcorp-light.svg" width="100%" />
</picture>

<sub>Execution accuracy (%) · 3 条已记录结果 · 1 个骨干模型 · 已记录最佳：88.8%（S4 (files + CLI) / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/synthcorp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读原文生成流程、数据上下文评测、结果表与模拟边界讨论，并核对arXiv发布声明；未核实到公开官方工件，未复现实验，也未独立检查图表像素。

[arXiv:2611.14765v1](https://arxiv.org/html/2611.14765v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

SynthCorp 是一套可控的企业级基准生成平台，而非单一固定题集；它通过编译可复用业务事件定义来生成包含历史规则与多源上下文的企业数据环境。

- **测量对象与构造**：平台将业务事件定义编译为模拟程序，调度常规与扰动事件，同步生成关系数据、业务文档与数据目录，并记录操作来源以核对候选参考程序。7 个生成环境覆盖 5 个领域、共 256 项分析任务，规模最大达 1,000 张业务表。
- **规则与溯源边界**：核心难点在于任务可能依赖数据库模式中未体现的历史业务规则；事件日志有助于排查候选参考程序的分歧，但不等同于形式化证明每道题均存在唯一解释。
- **相比既有基准**：相比仅围绕固定数据库模式出题的传统 SQL 基准，SynthCorp 将数据、文档、目录与扰动事件纳入同一可控模拟流水线，突出考察跨数据上下文与历史规则的定位和计算。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评测协议与公平比较

- **模型与重复设置**：评测 3 个启用推理的模型，每题运行 3 次。
- **四种上下文与接口设置**：分别提供仅模式（S1）、模式加 1 篇 BM25 检索文档、配备 7 种目录／搜索／SQL 工具的代理（S3），以及文件系统与命令行环境（S4）；因此跨设置比较同时改变了上下文访问与交互接口。
- **判分与发布状态**：评测器执行提交查询并将参考值匹配至不同输出行，允许额外列、行序变化及浮点舍入。arXiv v1 声明基准即将公开发布，不能将同名无关仓库视作官方实现。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表7：Claude Opus 5.5启用推理，256项任务，每题三次；报告执行准确率（%），均值 ± 标准误。

| 设置 | 执行准确率（%） |
|---|---|
| S1 | 54.6 ± 2.9 |
| S3 | 86.6 ± 1.9 |
| S4 | 88.8 ± 1.7 |

- **结果解读**：所选结果显示在该生成环境中更充分的数据与文档访问带来显著提升，但不能据此孤立归因于搜索策略，因为 S1 缺少包含相关业务规则的文档。S3 与 S4 更接近交互接口比较，但两者的 token 成本仍不相同；报告数值应绑定原始评分器，不能用更宽松的事后人工审计直接替换。

[arXiv:2611.14765v1](https://arxiv.org/html/2611.14765v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制、缺口与下一步控制

- **边界与混杂**：输出约定会实质影响得分——论文失败审计发现部分计算正确但表示方式不同的答案被评分器拒绝，说明语义等价性是需要控制的变量，而非将所有失败改判为正确的理由。此外，模拟数值分布不同于真实企业业务分布；尽管生成流程与来源日志提升了困难案例的可检查性，当同一系统同时构造问题与参考程序时仍需独立验证。
- **未覆盖缺口与下一步**：后续公开发布版本应固定模拟 seed、事件定义、任务版本、模型配置与原始输出；在横向比较代理之前，应显式区分规则未提供、规则未发现、计算错误与输出规范化错误。当前结果属于可控企业评测的早期信号，尚不能证明普遍的真实部署就绪度。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.14765v1](https://arxiv.org/html/2611.14765v1)
