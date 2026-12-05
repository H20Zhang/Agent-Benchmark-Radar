# AssistantBench：耗时真实开放网页助手任务过渡基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-07-22` · [原始来源](https://arxiv.org/html/2407.15711)<br>
> **SPA → CB / Claude 3.5 Sonnet — Test Accuracy: 26.4%** (表 7 最佳集成（纯 SPA 12.9%）)；**SPA → CB / GPT-4 Turbo — Test Accuracy: 25.2%** (表 1 最佳集成（纯 SPA 11.1%）)；**SeeAct / GPT-4 Turbo — Test Accuracy: 4.1%** (基线网页智能体)<br>
> <sub>原文表 1 与表 7，181 题隐藏 Test 集上闭卷模型、检索增强模型、网页智能体（SeeAct / SPA）及回退集成（→CB）的 Accuracy（%）。<em>Princeton HAL 排行榜（o3 Medium 38.81%）仅评测 33 题公开 Validation 集，与 181 题隐藏 Test 集严格不可混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](assistantbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/assistantbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · ↗ 过渡 (Transition) · `2024-07-22` |
| **核心考察** | 用 214 项覆盖 258 个真实网站、需人工耗时数分钟的跨站点综合查询任务（33 验证 + 181 隐藏测试）与自动类型化评分器评测网页与工具助手。 |
| **评测维度** | `函数与 API 调用` · `职场办公自动化` · `网页与实时搜索` · `多源与异构数据` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2407.15711) · [💻 代码](https://github.com/oriyor/assistantbench) · [📦 数据](https://huggingface.co/datasets/AssistantBench/AssistantBench) · [🌐 项目](https://assistantbench.github.io/) · [🏆 榜单](https://huggingface.co/spaces/AssistantBench/leaderboard) · [📊 结构化结果 JSON](../data/results/assistantbench.json) · [📚 引用 206](https://www.semanticscholar.org/paper/2026c795a2c0ea07d860bc01843c01f02ed16faf) |
| **相关评测** | [GAIA](gaia.md) · [MCP-Universe](mcp-universe.md) · [MCP-Bench](mcp-bench.md) · [AppWorld](appworld.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/assistantbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/assistantbench-light.svg" />
  <img alt="AssistantBench 主轨道成绩对比图（Test Accuracy (%)）" src="../assets/charts/assistantbench-light.svg" width="100%" />
</picture>

<sub>Test Accuracy (%) · 20 条已记录结果 · 10 个骨干模型 · 已记录最佳：26.4%（SPA → Closed-book / Claude 3.5 Sonnet） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/assistantbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、任务采集与自动评分设计、表 1–12 与第 9 节局限性讨论，并核验官方项目页、HuggingFace 榜单与 Princeton HAL 第三方验证集复现表（15 个模型）；未复现实验。

[arXiv:2407.15711](https://arxiv.org/html/2407.15711) · [Official project site](https://assistantbench.github.io/) · [Princeton HAL Validation Audit (verified 2026-12-05)](https://hal.cs.princeton.edu/assistantbench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

AssistantBench（Tel Aviv / UPenn / AI2 / UW / Princeton）聚焦于**耗时、多站点、需人工浏览数分钟才能聚合验证的真实生活与商业调研任务**，是连接通用搜索助手与长程开放网页工作流的关键过渡基准。

- **214 项跨 258 个真实网站的自动可验任务**：全集包含 **33** 道公开 Validation 题与 **181** 道隐藏答案 Test 题（Easy 9、Medium 56、Hard 116），覆盖 525+ 个真实网页与 258+ 个站点（房产交易记录、地图距离与营业时间、流媒体评分与片长、物流比价、股票/ETF 收益等）。每道题均配有验证 URL 与分步人工解法，并严格筛选时间稳定性（Static / Stable / Unlikely to change）。
- **类型化自动评分器与精度-作答率解耦**：针对字符串（词级 F1 及列表对齐）、数值（数量级对数部分分，偏差达一个数量级记零）与 JSON 字典三类结构化输出设计无 LLM 裁判的自动评分器，同时分离报告总 Accuracy、作答率（Answer Rate）、已作答精度（Precision）与精确匹配（EM），防止模型靠盲猜拉高分数。
- **相比既有基准的演进意义**：相较于单站点/模拟网站的 WebArena/Mind2Web 以及偏知识型冷门线索的 GAIA，AssistantBench 首次大规模度量“跨多真实商业网站收集、筛选与计算”的端到端成本（表 6 显示 SPA 平均每题耗时耗费达 $2.472，是闭卷的 350 倍以上）与工具检索失灵。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

论文在 181 题隐藏 Test 集上系统对比了四类范式：闭卷语言模型（CB-Inst / CB-1S）、搜索检索增强模型（RALM-Inst / RALM-1S）、交互式网页智能体（SeeAct 与作者提出的 See-Plan-Act 架构 SPA）以及“网页智能体失败后回退闭卷”的集成方案（→CB），均在 `GPT-4 Turbo`（表 1）与 `Claude 3.5 Sonnet`（表 7）双骨干上验证。

- **严格隔离 181 题 Test 与 33 题 HAL Validation 轨道**：官方 HuggingFace Spaces 隐藏 Test 提交记录位于受限私有仓库，而 Princeton HAL（`hal.cs.princeton.edu/assistantbench`）使用统一 `Browser-Use` 框架公开复现了 15 款 2025 年推理模型在 **33 题公开 Validation 集**上的成绩与总美元成本。本 Radar 严格以 181 题隐藏 Test 集为主轨道，将 HAL 33 题 Validation 复现单独置于辅助轨道，杜绝跨分集混排。
- **误差归因协议**：论文表 4 对网页智能体失败样本做人工归因，显示导航错误（SPA 36.7%、SeeAct 63.6%）、页面定位接地失败（23.3% / 18.2%）与反爬/技术错误（16.7% / 9.1%）构成绝大多数失分，而 RALM 80% 错误源于检索失败（其中 38.5% 需要地图/筛选器等网页工具而非纯文本搜索）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

原文表 1（GPT-4 Turbo）与表 7（Claude 3.5 Sonnet）：AssistantBench 181 题隐藏 Test 集上的 Accuracy、Answer Rate（%）、Precision 与 Exact Match（EM）。

| 系统 / 模型 | Accuracy (%) | Answer Rate (%) | Precision (%) | EM (%) |
|---|---|---|---|---|
| SPA → CB (Claude 3.5 Sonnet) | 26.4 | 81.8 | 32.2 | 13.8 |
| SPA → CB (GPT-4 Turbo) | 25.2 | 91.7 | 27.5 | 9.9 |
| SeeAct → CB (GPT-4 Turbo) | 23.4 | 89.5 | 26.1 | 9.4 |
| RALM-Inst → CB (Claude 3.5 Sonnet) | 22.5 | 79.6 | 28.3 | 8.3 |
| Closed-book 1-shot (GPT-4 Turbo) | 22.2 | 89.5 | 24.8 | 8.3 |
| Closed-book 1-shot (Claude 3.5 Sonnet) | 21.9 | 76.2 | 28.8 | 6.6 |
| SPA web agent (Claude 3.5 Sonnet) | 12.9 | 34.3 | 37.7 | 8.8 |
| SPA web agent (GPT-4 Turbo) | 11.1 | 35.9 | 30.9 | 5.5 |
| SeeAct web agent (GPT-4 Turbo) | 4.1 | 15.5 | 26.3 | 2.2 |
| SeeAct web agent (Claude 3.5 Sonnet) | 2.2 | 13.8 | 15.8 | 1.7 |

来源：[Table 1 (GPT-4 Turbo) & Table 7 (Claude 3.5 Sonnet)](https://arxiv.org/html/2407.15711)。

- **核心对比支持的结论**：在 181 题隐藏 Test 集上，所有 2024 基线均未突破 **26.4%** Accuracy：纯交互式网页智能体因导航与接地脆弱表现惨淡（`SeeAct` 仅 4.1% / 2.2%，`SPA` 仅 11.1% / 12.9%），甚至远低于纯闭卷 1-shot（22.2% / 21.9%），尽管 `SPA` 在作答精度（37.7%）上优于闭卷（28.8%）。只有将 `SPA` 与闭卷回退结合（`SPA → CB`）才能在 `Claude 3.5 Sonnet` 上达到 **26.4%**（EM 13.8%）与 `GPT-4 Turbo` 上达到 **25.2%**（Hard 子集仍仅 12.4%）。
- **2025 前沿推理模型在 HAL 33 题验证集上的进展与成本峭壁**：在 Princeton HAL 独立复现的 33 题 Validation 轨道上，`Browser-Use + o3 Medium` 达到 **38.81%**（总成本 $15.15），`GPT-5 Medium` 达 **35.23%**（$41.69），`o4-mini Low` 达 **28.05%**（$9.22），而高推理强度的 `Claude Opus 4.1 High` 耗费高达 **$779.72** 却仅得 13.75%，凸显开放网页多步浏览至今仍是高度未饱和的 Frontier 难题。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

AssistantBench 精准揭示了开放网页长程调研任务的顽固难度，但其依赖实时外部网页与较小验证集规模，解读分数时必须严控时间漂移与分集边界。

- **核心边界与混杂因素**：第一，**实时网页反爬与内容衰减**——Zillow、TripAdvisor、航司与地图站点持续收紧 CAPTCHA/反爬拦截并更新页面结构，使不同日期运行的 Browser-Use 或 SPA 分数混入大量技术失败（论文中已占 16.7%）；第二，**验证集样本偏小且公开**——HAL 第三方榜单仅含 33 题，单题波动即超 3 个百分点；第三，**排除强时变与可写操作**——第 9 节指出，诸如“今年剩余低价演唱会门票”等实时动态查询及下单/预约等有状态写操作被剔除以维持自动可验证性。
- **未覆盖缺口与下一坐标**：未来开放网页助手评测需要在可复现代理快照或动态刷新真值管道下，同时检验多工具 API/MCP 协同（如 MCP-Universe）与带副作用控制的可写网页执行。
<!-- EVIDENCE:limitations:END -->
