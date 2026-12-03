# Agent Memory Bench：编码检索收益、接入检查与历史污染

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-22` · [原始来源](https://github.com/GiulioDER/agent-memory-bench)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agent-memory-bench-coding.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/agent-memory-bench-coding.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-08-22` |
| **核心考察** | 在真实仓库任务中，通过中立信息输入、干预生效检查和隐藏的可执行判定规则，检验跨任务记忆是否改善编码行动。 |
| **评测维度** | `记忆驱动行动` · `对话与长期历史` · `数据库与表格` · `代码与研究仓库` · `多模态与 GUI` · `执行成功` · `效率与成本` · `可执行验证` |
| **原始资源** | [📦 仓库](https://github.com/GiulioDER/agent-memory-bench) · [📊 结构化结果 JSON](../data/results/agent-memory-bench-coding.json) |
| **相关评测** | [MemGUI-Bench](memgui-bench.md) · [AstroMemBench](astromembench.md) · [MemoryArena](memoryarena.md) · [DreamBench-SWE](dreambench-swe.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agent-memory-bench-coding-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agent-memory-bench-coding-light.svg" />
  <img alt="Agent Memory Bench (coding agents) 主轨道成绩对比图（Success rate）" src="../assets/charts/agent-memory-bench-coding-light.svg" width="100%" />
</picture>

<sub>Success rate · 8 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.6593（Claude Code + Recall / DeepSeek-V4-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/agent-memory-bench-coding.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读固定版本的官方协议、设置、结果记录与局限；未独立复现实验。

已完整阅读固定提交的 README、方法页、状态文档、复现指南、预登记 000/026、pilot-001 分析、official-003 摘要/分析/审计；定点检查配对统计与榜单加载代码。没有论文全文可通读，证据来自官方协议和记录；未执行项目代码或付费模型实验，未全面重审后来加入的厂商运行。

[官方协议，固定版本 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/docs/STATUS.md)

[官方来源，固定版本 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/README.md)

[官方来源，固定版本 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/site/method.html)

[官方来源，固定版本 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/docs/REPLICATION.md)

[官方来源，固定版本 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/preregistration/000-pilot.md)

[官方来源，固定版本 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/preregistration/026-official-003-fair-instruction.md)

[官方来源，固定版本 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/results/pilot-001/analysis.json)

[官方来源，固定版本 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/results/official-003/leaderboard_summary.json)

[官方来源，固定版本 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/reports/official-003-analysis.md)

[官方来源，固定版本 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/reports/official-003-audit.md)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

Agent Memory Bench 将记忆检索直接接入隔离代码仓库的可执行验收检查，并设置空白、安慰剂与项目说明等配对实验臂。

- **测量对象与构造**：给各记忆配置提供相同的逐字会话语料，在隔离仓库中运行相同的任务、种子与环境；智能体产出代码后由沙箱外隐藏输入的可执行检查器判通过/失败，不使用 LLM 裁判。例如时区任务要求遵循只出现在旧会话中的约定，同时以原始记录加 grep、无记忆、静态说明和无信息占位文本作为对照。
- **接入检查的边界**：接入检查验证工具已列出、钩子触发、文件摘要与配置隔离，不能单独证明智能体实际执行了检索并因果使用记忆。
- **相比既有基准**：与一般记忆问答相比，本协议把记忆效用落在编码任务可执行通过率上，专测预填语料的检索效用；未覆盖长期记忆形成，且历史泄漏审计限制了旧成绩的解释（此处仅作评测坐标比较，不代表直接继承数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

主实验 `official-003` 在预填多文档条件下执行单次配对会话，运行期关闭写入。

- **规模与配对结构**：当前套件含 34 个可执行任务，但 `official-003` 仅使用 26 个任务：73 个任务—条件组合 × 5 种子 × 8 配置（共 2,920 次会话）；365 个计划配对单元中 317 个通过接入检查、48 个剔除，每单元每配置仅运行一次。
- **协议与模型设置**：执行模型为 `deepseek/deepseek-v4-flash`（经 Claude Code）。
- **证据条件与生命周期边界**：五类条件为证据存在、缺失、被新事实取代、无日期冲突及属于相邻子系统；每条件预先摄入约 4,900 篇文档，运行期不写入记忆，因此仅评测检索而非完整写入/巩固生命周期。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主运行：正向点估计尚未排除零效应

比例与绝对差均为0–1；基线的[0,0]只是自比较，不是成功率置信区间。其余为原样报告的差值区间，均跨零；存在已披露的标签暴露。

26个任务、317个通过接入检查的任务/种子/条件配对单元；区间不含整次运行之间的波动。

| 配置 | 成功率 | 相对claude_md差值 | 95%区间下界 | 95%区间上界 |
|---|---|---|---|---|
| claude_md | 0.5773 | 0 | 0 | 0 |
| recall | 0.6593 | 0.082 | -0.0063 | 0.1808 |
| bare | 0.6593 | 0.082 | -0.0195 | 0.1963 |
| placebo | 0.6719 | 0.0946 | -0.0369 | 0.2493 |

定位：official-003结果汇总：部分实验臂 · [原文](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/results/official-003/leaderboard_summary.json)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 旧先导的全部任务和筛选子集不能混用

旧先导实验，差值为按任务平均的recall−claude_md；95%区间按任务聚类重采样，不含整次运行波动。两种范围McNemar p均为1.0。不可与official-003作直接进步对比。

旧先导计划24题×3种子=72单元，实际71个接入有效；13个筛选后任务保留38单元。

| 分析范围 | 任务数 | 配对单元数 | recall差值 | 95%下界 | 95%上界 |
|---|---|---|---|---|---|
| 全部任务 | 24 | 71 | 0.0139 | -0.0278 | 0.0556 |
| 按难度筛选后任务 | 13 | 38 | 0.0256 | 0 | 0.0769 |

定位：pilot-001分析：全任务与筛选子集分开 · [原文](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/results/pilot-001/analysis.json)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 同一配置在不同证据条件下表现不同

执行检查器二元通过数；不同条件难度和样本集合不同，不能用两行差异估计条件的纯因果效应。

分母为各条件通过接入检查的配对单元。

| 条件 | 配对单元 | recall通过数 | claude_md通过数 |
|---|---|---|---|
| present | 111 | 56 | 43 |
| contradictory | 51 | 37 | 39 |

定位：official-003汇总：部分条件计数 · [原文](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/results/official-003/leaderboard_summary.json)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

当前记录不能解释为干净的记忆产品因果排名，历史泄漏审计、后置登记与样本筛选共同限制了结论上限。

- **边界与混杂**：`official-003` 在运行开始后才登记协议且未提前公告；9 月 26 日审计发现文档名暴露 `stale_`/`rival_` 角色、工作目录与命名空间暴露条件名，后续代码与语料修复无法消除旧成绩污染；配对接入剔除会改变样本集合且预算未匹配，Recall 由基准作者开发需予披露，检查器拒绝朴素参考解也不证明强模型无法另寻正确解；无显著正向差异不等于记忆无用。
- **历史口径拆分**：旧笔记曾把先导 13 个筛选后任务与全部 24 题的 0.0139 差值混写，本页已分开列出；接入可用不等于实际使用；稍后加入的厂商运行采用不同交集样本并含各自适配器及协议偏离，不能并入 317 单元主表。
- **未覆盖缺口与下一步**：以不泄露条件或文档角色的命名重新冻结语料，事前登记统计与剔除规则，并同时报告全部分配样本与接入通过样本；逐层区分接入可用、搜索发生、证据到达与最终执行成功，匹配全生命周期成本、重复整次运行，并单设跨会话写入/更新轨道。
<!-- EVIDENCE:limitations:END -->
