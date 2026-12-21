# SWE-Bench Mobile 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-02-10` · [原始来源](https://arxiv.org/html/2602.09540v1)<br>
> **Cursor + Claude Opus 4.5 — Task Success Rate (50 tasks): 12.0%** (Test Pass 28.1%，$3.50/题；与 Cursor+Sonnet 4.5、Codex+GLM-4.6 并列最高)；**Codex + GLM-4.6 — Task Success Rate (50 tasks): 12.0%** (Test Pass 19.6%，$1.30/题（最高性价比）)<br>
> <sub>表 5，50 项工业级 iOS 多模态研发任务（449 条测试）上 22 组智能体×模型配置的任务成功率（%）。<em>采用静态 unified-diff 意图断言评分而不编译运行 iOS 应用，且 50 题规模下每题对应 2.0 pp 波动。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-bench-mobile.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-bench-mobile.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-02-10` |
| **核心考察** | 基于小红书约 5GB 生产级 Swift/Obj-C iOS 仓库的托管式多模态移动开发基准（50 项含 PRD 与 Figma 的任务、449 条静态 diff 意图断言测试）。 |
| **评测维度** | `仓库级工程与特性` · `多语言代码工程` · `架构重构与审查` · `代码与研究仓库` · `多模态与 GUI` · `执行成功` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.09540v1) · [🌐 项目](https://swebenchmobile.com/) · [📊 结构化结果 JSON](../data/results/swe-bench-mobile.json) · [📚 引用 14](https://www.semanticscholar.org/paper/0bc543b5df20a19ab3820f91df9b0ed96129770f) |
| **相关评测** | [SpaghettiCodeBench](spaghetticodebench.md) · [Spec2Repo](spec2repo.md) · [GoodCodeBench](goodcodebench.md) · [NL2Repo-Pro](nl2repo-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-mobile-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-mobile-light.svg" />
  <img alt="SWE-Bench Mobile 主轨道成绩对比图（Task Success Rate (%)）" src="../assets/charts/swe-bench-mobile-light.svg" width="100%" />
</picture>

<sub>Task Success Rate (%) · 44 条已记录结果 · 8 个骨干模型 · 已记录最佳：12%（Codex / GLM-4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-bench-mobile.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（摘要、小红书工业级 iOS 仓库任务构建、多模态 PRD/Figma 输入格式、基于统一 diff 静态意图断言的 pytest 评测流程、图 4–8 与表 3–5 全部 22 组配置成绩与成本耗时、12 种提示策略消融、失效案例分析及局限），并核验官方托管主页在线可访问（原文所附 github.com/realtmxi/mobile-bench 返回 HTTP 404 已剔除）；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2602.09540v1`）：[arXiv HTML](https://arxiv.org/html/2602.09540v1) / [arXiv Abstract](https://arxiv.org/abs/2602.09540v1)
  - 官方托管榜单与评测主页（`Official portal`）：[swebenchmobile.com](https://swebenchmobile.com/)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
SWE-Bench Mobile 的测量对象是**超大规模工业级移动端生产代码库上的多模态特性研发能力**。相比 SWE-bench 等以中等规模纯文本 Python 开源库为核心的前身评测，SWE-Bench Mobile 直接取材于小红书约 5GB、数十万行规模的 Swift/Objective-C 混合 iOS 生产仓库，将真实产品研发流程中的三项硬约束一次性拉入基准：(1) **多模态需求输入**——平均 450 词的中文/英文产品需求文档（PRD），70% 任务附带 Figma 视觉设计稿，92% 任务附带参考截图；(2) **跨模块多文件协同修改**——平均每次任务涉及 4.2 个文件、需兼顾 Objective-C `@objc` 桥接与 MVVM/Provider 等内部架构规范；(3) **托管式私密防污染发布**——代码库不公开发布，通过官方托管平台评测以避免训练数据泄露。

然而必须明确一个关键的方法学边界：受限于大型私有 iOS 工程的 Xcode/模拟器构建依赖，SWE-Bench Mobile 的自动评分器**并不编译或运行 iOS 应用**，而是针对智能体生成的统一 `git diff` 文本执行 449 条人工编写的 pytest 静态结构与意图断言测试（平均每题 9.1 条）。这意味着它直接测的是“大规模多模态代码定位、架构合规与补丁覆盖完整度”，而非运行时 UI 渲染正确性。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **评测规模与构成**：50 项真实生产 iOS 功能与架构改造任务，共 449 条测试用例（均 9.1 条/题），覆盖数据管理、架构重构、配置变更、手势交互与媒体处理等移动端核心场景。
- **对比矩阵**：共测 22 组智能体×模型配置，横跨 3 套商业闭源脚手架（`Cursor`、`Codex`、`Claude Code`）与 1 套开源终端脚手架（`OpenCode`），以及 8 款骨干模型（Claude Opus 4.5、Claude Sonnet 4.5、Claude Haiku、GLM-4.6、GLM-4.7、GPT-5、GPT-5.1、GPT-5.2、Gemini 3 Pro）。
- **双指标与消融设计**：主指标为 `Task Success Rate (%)`（单题全部测试通过才算成功），辅以 `Test Pass Rate (%)`（449 条单测的细粒度通过率）、单题美元成本与耗时；此外在 `Claude Code + GLM-4.6` 上系统评测了 12 种提示策略（表 4）。
- **结构化结果轨道划分**：`data/results/swe-bench-mobile.json` 主轨道收录表 5 全部 22 组配置的 `Task Success Rate (%)`，并将同表配对的 `Test Pass Rate (%)` 保留在独立辅助轨道以便区分“部分进展”与“完整交付”。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2602.09540v1](https://arxiv.org/html/2602.09540v1)，表 5（完整 22 组结果）、表 3（成本耗时）与表 4（提示词消融）。
- 实验条件：表5（arXiv:2602.09540v1，小红书生产级 iOS Swift/Obj-C 仓库 50 项真实需求、449 条意图断言测试）：22 组主流商业与开源智能体×模型配置中代表性前沿组合的任务全通率（Task Success %）、测试通过率（Test Pass %）、单题 API 成本（$/task）与耗时（min）。

| 智能体 + 模型 | 任务成功率 (%) | 测试通过率 (%) | 成本 ($/task) | 耗时 (min) |
| --- | ---: | ---: | ---: | ---: |
| `Cursor + Claude Opus 4.5` | 12.0% | 28.1% | $3.50 | 15.0 |
| `Cursor + Claude Sonnet 4.5` | 12.0% | 26.7% | $2.00 | 14.2 |
| `Codex + GLM-4.6` | 12.0% | 19.6% | $1.30 | 13.3 |
| `Codex + Claude Sonnet 4.5` | 10.0% | 28.1% | $2.50 | 12.5 |
| `Claude Code + GLM-4.6` | 10.0% | 26.7% | $1.30 | 11.7 |
| `Claude Code + Claude Sonnet 4.5` | 10.0% | 24.7% | $2.00 | 13.3 |
| `Codex + GPT-5` | 10.0% | 21.4% | $1.50 | 10.0 |
| `Cursor + GPT-5.2` | 8.0% | 27.4% | $1.80 | 20.0 |
| `Claude Code + Claude Opus 4.5` | 8.0% | 21.8% | $4.00 | 15.0 |
| `OpenCode + GLM-4.6` | 8.0% | 17.8% | $0.13 | 32.5 |
| `OpenCode + Claude Opus 4.5` | 2.0% | 12.0% | $9.33 | 8.2 |

核心实证发现：
1. **工业级移动开发远未饱和（天花板仅 12.0%）**：全部 22 组配置中最高任务成功率仅为 **12.0%**（6/50），由 `Cursor + Claude Opus 4.5`、`Cursor + Claude Sonnet 4.5` 与 `Codex + GLM-4.6` 并列取得；其中 `Codex + GLM-4.6` 单题成本仅 $1.30，不到 `Cursor + Opus 4.5`（$3.50）的一半。
2. **脚手架差异高达 6 倍**：同一模型 `Claude Opus 4.5` 在 `Cursor` 上获得 **12.0%**，在 `Claude Code` 为 8.0%，在 `Codex` 为 4.0%，在开源 `OpenCode` 上骤降至 **2.0%**（6× 差距，且成本反升至 $9.33/题）；`Sonnet 4.5` 也有 3× 差距（12.0% vs 4.0%）。
3. **跨文件复杂度悬崖与简洁提示胜出**：修改 1–2 个文件的任务成功率为 18%，但 7+ 文件骤降至 2%；表 4 显示简洁的 “Defensive Programming” 提示在 `Claude Code + GLM-4.6` 上将测试通过率推升至 26.7%（较基线 19.3% 高 7.4 pp），反超冗长复杂的多步清单提示。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与最核心效度警告**：因为评测基于**静态 unified-diff 文本断言而非编译运行**，它无法捕获 Swift 语法拼写错误（例如原文失败案例中 `defalut` 参数拼写错但仍通过 4/5 静态断言）、类型检查失败、内存泄漏或真实 iOS 界面渲染错位；因此分数反映的是“代码修改意图覆盖度”，**不能**等同于可编译上线的移动端交付率。
- **主要混杂因素**：(1) 全量仅 50 题（1 题对应 2.0 pp 跳动），导致前三名 12.0% 与次席 10.0% 仅差 1 题，统计置信区间宽；(2) 单一企业（小红书）单一平台（iOS Swift/Obj-C）私有仓库，外部独立研究者无法本地复现或检查测试用例细节；(3) 原文给出的 GitHub 开发工具包链接返回 404，评测依赖托管服务可用性；(4) `Claude Code + Claude Haiku` 在表 5 中未标明具体版本号（4.5 或 3.5）。
- **还没有覆盖与下一步控制**：下一步亟需引入真实的 Xcode 编译与 iOS Simulator/Android Emulator 运行时端到端测试、扩充任务规模至 200+ 题并纳入 Android/Kotlin 跨平台对照，同时补测 2026 新一代多模态代码模型（可与 [FeatureBench](featurebench.md) 及 [E2E-SWE](e2e-swe.md) 对照观察跨文件开发瓶颈）。
<!-- EVIDENCE:limitations:END -->
