# DDR-Bench：实体驱动的自由数据探索与发现覆盖

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-11-30` · [原始来源](https://arxiv.org/abs/2602.02039)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ddr-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ddr-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2025-11-30†` |
| **核心考察** | 只给实体和数据库元数据，要求智能体自主设定目标、探索、形成假设并发现可核验洞见。 |
| **评测维度** | `Text-to-SQL` · `数据代码生成` · `数据理解与探索` · `业务语义与交付` · `文档与语料库` · `数据库与表格` · `代码与研究仓库` · `回答质量` · `轨迹质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.02039) · [💻 代码](https://github.com/thinkwee/DDR_Bench) · [📦 数据](https://huggingface.co/collections/thinkwee/ddrbench) · [📊 结构化结果 JSON](../data/results/ddr-bench.json) · [📚 引用 6](https://www.semanticscholar.org/paper/20866ffa5645166cb9b7a1d9688ca816d6d15f51) |
| **相关评测** | [DA-Code](da-code.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [Spider 2.0](spider-2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ddr-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ddr-bench-light.svg" />
  <img alt="DDR-Bench 主轨道成绩对比图（Message-wise (%)）" src="../assets/charts/ddr-bench-light.svg" width="100%" />
</picture>

<sub>Message-wise (%) · 7 条已记录结果 · 3 个骨干模型 · 已记录最佳：77.27%（ReAct / Claude Sonnet 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ddr-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

- **核对范围**：完整阅读 37 页 v2 正文与附录 A–I，覆盖全部清单示例、框架消融、交互／洞察／时间图、检查器提示以及所提供的轨迹片段。
- **版本说明**：所核对稿件为 5 月修订版 v2，而非 2 月初版。

[arXiv 2602.02039v2 · 2026-05-15](https://arxiv.org/pdf/2602.02039v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DDR 从单个实体与数据库出发，不向探索过程提供目标清单问题，而是事后用 GPT-5-mini 核查收集到的洞察能否支持隐藏事实。逐轮洞察由同一模型在 agent 轨迹之外另行调用抽取，最终报告则总结完整轨迹。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：代理只获得实体和数据库，自主决定查询方向并积累发现；评测者随后用不可见的事实清单评估覆盖率。典型流程是从某家公司出发查看财务记录，提出异常或趋势假设、执行查询并修正，最终形成有证据支撑的见解。
- **耦合评分链**：由于逐轮洞察需另行调用同一模型抽取、最终报告再概括整条轨迹，最终分数同时耦合了自主探索、见解抽取与裁判检查三个环节。
- **相比既有基准**：相比同样关注主动洞察的 InsightBench，DDR 更明确地将实体起点的自由探索与隐藏事实覆盖、逐轮分析结合在一起，把“回答既定问题”转向“选择值得调查的问题”；但有限清单仍不能穷尽所有有效发现。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评测协议

- **数据规模**：跨 MIMIC、GLOBEM 与 10-K 三个领域，共覆盖 291 个实体与 2,058 个清单项。
- **协议与控制**：ReAct 配置提供 SQL／Python 接口及完整历史；模型通常自行结束探索，但陷入循环的运行会在 100 轮强制截停，并从分析图中排除。
- **未明示参数**：采样配置与上下文上限未在文中明确给出。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v2；下列 10-K 结果按 100 家公司、849 个清单项汇总支持率。逐轮洞察与最终报告分别计分；响应式对照获得显式问题。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Claude 4.5 Sonnet · ReAct | 10-K；100 个实体／849 项 | 逐轮洞察／最终报告支持率（%） | 77.27% / 61.25% | 仅提供实体起点；GPT-5-mini 检查 | 表 2, 第 6 页 |
| DeepSeek-V3.2 · ReAct | 10-K；100 个实体／849 项 | 逐轮洞察／最终报告支持率（%） | 60.66% / 38.16% | 仅提供实体起点；GPT-5-mini 检查 | 表 2, 第 6 页 |
| Qwen3-Next-80B-A3B · 主动探索 | 10-K；100 个实体／849 项 | 逐轮洞察／最终报告支持率（%） | 45.58% / 31.10% | 无显式清单问题 | 表 5, 第 11 页 |
| Qwen3-Next-80B-A3B · 响应式 | 10-K；100 个实体／849 项 | 显式问题支持率（%） | 70.55% | 每个清单项转为用户问题 | 表 5, 第 11 页 |

事实来源：[表 2, 第 6 页; 表 5, 第 11 页](https://arxiv.org/pdf/2602.02039v2)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

- **边界与混杂**：清单覆盖率既不测量全部无依据陈述，也无法穷尽所有有效发现；响应式显式问题对照改变了任务形式，跨训练世代的横向比较仍存在混杂。
- **审查口径与冲突**：幻觉审查衡量的是“事实正确但依据不忠实”的内容，而非所有事实错误；其表格中出现高于 5% 的数值，与正文概括相冲突，且数据污染风险无法排除。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：下一步应固定实体、数据库和预算，配对比较自由探索、完整目标清单与部分清单，单独更换见解抽取器与裁判，并请领域专家审核清单外的新发现与无依据陈述；同时须将强制截停运行纳入统计，避免只看自愿结束的轨迹。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
