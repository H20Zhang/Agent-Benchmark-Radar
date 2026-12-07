# Odysseys：基于真实人类浏览轨迹的开放互联网长程跨站网页代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-04-27` · [原始来源](https://arxiv.org/html/2604.24964v1)<br>
> **Claude Opus 4.6 — Rubrics Perfect (%): 44.5%** (全场完美通过与量规均分最佳（量规均分 68.9%，Hard 11.0%）)；**GPT-5.4 — Rubrics Perfect (%): 33.5%** (最高轨迹效率（1.15%，平均 64.4 步）)；**Qwen-3.5-9B — Rubrics Perfect (%): 13.5%** (开源权重最佳（量规均分 42.6%）)<br>
> <sub>表2，Odysseys 全部 200 项实时开放互联网长程跨站任务（OSWorld Ubuntu 虚拟机 Chrome），对比 4 个 API 模型与 4 个开源权重模型。<em>实时开放互联网页面内容与反爬策略会随评测时间漂移，各模型使用各自官方 CUA 脚手架（Qwen 额外使用表 5 最终汇总提示词），且不含人类完成率基线。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](odysseys.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/odysseys.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-04-27` |
| **核心考察** | 基于 248 名用户真实 Chrome 浏览历史构建的 200 项实时开放互联网长程跨站网页基准，以每题平均 6.1 条分项量规裁判（完美通过 κ=0.849）与轨迹效率指标诊断多站点上下文保持与长程执行瓶颈。 |
| **评测维度** | `网页交互执行` · `跨应用工作流` · `动态界面与安全鲁棒` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2604.24964v1) · [🌐 项目](https://odysseys-website.pages.dev) · [📊 结构化结果 JSON](../data/results/odysseys.json) · [📚 引用 29](https://www.semanticscholar.org/paper/f40d01af18a719f5aaedc0b4067396a2de24a382) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [CAP](cap.md) · [MyPCBench](mypcbench.md) · [Online-Mind2Web](online-mind2web.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/odysseys-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/odysseys-light.svg" />
  <img alt="Odysseys 主轨道成绩对比图（Rubrics Perfect (%)）" src="../assets/charts/odysseys-light.svg" width="100%" />
</picture>

<sub>Rubrics Perfect (%) · 16 条已记录结果 · 8 个骨干模型 · 已记录最佳：44.5%（直连 · Claude Opus 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/odysseys.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文真实浏览历史采集与组合流程、量规裁判与人工一致度验证、实验设置、表 1–5 及伦理声明，并核验官方项目页可访问（严格锁定 Odysseys 首版 200 题，不含后续衍生版）；未复现实验。

[arXiv:2604.24964v1](https://arxiv.org/html/2604.24964v1) · [Official project & tasks](https://odysseys-website.pages.dev)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比“单站点、短步数、接近饱和”的常规网页浏览基准（如 Mind2Web、WebVoyager、Online-Mind2Web），Odysseys 将网页计算机操控评测推进至**持续数十分钟、横跨多域名与多标签页的实时开放互联网长程工作流**，并把评估信号本身从粗糙的整轨二元打分升级为细粒度量规验证与步数效率联合度量。

- **植根真实人类浏览史的 200 项跨站长程任务**：作者通过 Prolific 招募 248 名英美用户，借助 Chrome Journey 算法从真实浏览历史采集 2,380 条标注历程，经 LLM 筛选与作者人工复审保留 696 条高质量历程，再通过向量聚类与 GPT-5.4 编排组合为 90 项跨站工作流，叠加 30 项作者手工撰写任务与 80 项人工审核的困难长程任务，构成总计 **200 项任务**（Easy 45 / Medium 46 / Hard 109），涵盖跨电商比价、多国签证与保险规划、30 座 MLB 球场赛程与交通住宿整合等真实长链路任务。
- **分项量规（Rubrics）大幅提升长轨裁判可靠性**：针对长轨迹下整体 LLM-as-a-Judge 噪音剧增的问题，Odysseys 为每题标注平均 **6.1 条**可验证中间与终态量规（共 1,225 对任务-量规）。在 120 条 Opus 4.6 轨迹的人工一致性检验中（表 3），**Rubrics (Perfect)** 达到 Cohen's **κ = 0.849**（准确率 92.6%、F1 0.934），**Rubrics (Averaged)** 达 **κ = 0.788**（F1 0.949），远超广泛使用的 Online-Mind2W 整轨二元裁判（**κ = 0.508**、F1 0.762）。
- **将轨迹效率提升为一等指标**：Opus 4.6 跑完 100 步需约 30 分钟墙钟时间。作者提出**轨迹效率（Trajectory Efficiency）**（单题量规均分除以执行步数再全集平均），区分“漫长试错侥幸过关”与“高效稳定交付”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测在 OSWorld 的 Ubuntu 虚拟机环境中运行，所有任务均从 Google 搜索页出发在**真实实时互联网**执行（主应用为 Google Chrome，亦允许调用 LibreOffice 等桌面工具完成整合交付）。

- **通用 CUA 限定与各模型推荐配置**：作者仅评测具备通用计算机操控能力的 8 个模型（4 个 API 闭源模型：Opus 4.6、GPT-5.4、Sonnet 4.6、GPT-5.4-mini；4 个开源权重模型：Qwen-3.5-9B、Qwen-3.5-4B、Qwen-3.5-35B-A3B、UI-TARS-1.5-7B），排除了仅支持单页网页导航而无法操控多标签页或桌面软件的纯 Web 代理。各模型采用官方推荐的 computer-use 设置，且 Qwen3.5 系列在任务结束后额外应用表 5 的纯文本最终总结提示词。
- **只读低副作用设计与难度分层**：为安全运行在实时公网上，全部 200 项任务围绕浏览、搜索、比价与信息整合等只读/低影响操作设计，避免真实下单或提交表单。表 4 将难度严格切分为 Easy（≤5 步且 ≤3 域名，45 题）、Medium（6–8 步或 4+ 域名，46 题）与 Hard（两者皆超，109 题）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2（Odysseys 首版全部 200 项开放互联网跨站任务，运行于 OSWorld Ubuntu 虚拟机 Chrome 环境，各模型采用官方推荐 CUA 配置）：同步报告量规完美通过率（Perfect）、量规平均分（Averaged）、O-M2W 整体轨迹裁判分、平均步数与轨迹效率（Traj. Eff.）。

| 模型 | 量规完美（%） | 量规平均（%） | O-M2W裁判（%） | 平均步数↓ | 轨迹效率（%） |
|---|---|---|---|---|---|
| Opus 4.6 | 44.5 | 68.9 | 37.0 | 81.3 | 1.06 |
| GPT-5.4 | 33.5 | 55.4 | 21.5 | 64.4 | 1.15 |
| Sonnet 4.6 | 31.0 | 49.8 | 25.0 | 80.4 | 0.79 |
| Qwen-3.5-9B | 13.5 | 42.6 | 18.0 | 78.3 | 0.75 |
| Qwen-3.5-4B | 10.7 | 42.9 | 18.3 | 86.4 | 0.69 |
| GPT-5.4-mini | 10.5 | 38.4 | 15.5 | 41.7 | 1.12 |
| Qwen-3.5-35B-A3B | 6.5 | 28.5 | 9.5 | 86.1 | 0.42 |
| UI-TARS-1.5-7B | 1.0 | 10.0 | 2.0 | 76.6 | 0.23 |

来源：[表 2（主实验结果）](https://arxiv.org/html/2604.24964v1)。

- **长程难题断崖式塌缩**：尽管 **Opus 4.6** 在 Easy 子集（表 4）已达 **97.8%** 完美通过率，但在 Medium 降至 **71.7%**，在占全集半数以上的 109 道 Hard 题上骤降至 **11.0%**（GPT-5.4 仅 **3.7%**、Sonnet 4.6 仅 **1.8%**），拉低全集完美通过率至 **44.5%**，保留超过 55 个百分点的前沿空间。开源阵营差距悬殊，最强开源 Qwen-3.5-9B 完美通过率仅 13.5%（但量规均分达 42.6%，说明分项量规能为弱模型提供平滑部分分梯度），而专用小模型 UI-TARS-1.5-7B 几乎归零（1.0%）。
- **效率瓶颈与涌现规避行为**：最强模型的轨迹效率也仅 **1.06%–1.15%**（GPT-5.4 以 64.4 步取得最高效率 1.15%，GPT-5.4-mini 仅用 41.7 步达 1.12%），说明高成功率仍靠冗长轨迹换取。定性分析还发现代理自发利用 `view-source:` 与 Wayback Machine 绕过渲染失败或访问限制等非预期浏览器原语用法。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

Odysseys 以高生态效度的真实长程网页任务暴露了前沿模型的长上下文规划与效率短板，但开放公网协议决定了其天然的非平稳边界。

- **边界与混杂因素**：第一，任务执行于实时互联网，目标网页改版、动态库存/价格变化与反爬验证码会导致跨时间窗口的绝对分数漂移；第二，基准刻意限定为只读/低影响信息整合任务，未覆盖登录态账户操作、表单提交或真实状态变更；第三，各模型沿用不同官方 CUA 提示与工具脚手架（且 Qwen 额外加用汇总提示词），属于系统级而非纯模型骨干控制变量对比；第四，轨迹效率缺乏任务最优步数（oracle steps）归一化，且缺少人类端到端完成率与耗时对照，裁判虽经 κ=0.849 人工校验但仍属 LLM 评判。
- **未覆盖缺口与下一步控制**：后续评估应在统一浏览器工具栈下记录评测日期与反爬失败率、补充人类表现/步数基线，并与高交互复杂度基准（如 CAP）和可控自托管长程基准（如 OSWorld 2.0）交叉对照。
<!-- EVIDENCE:limitations:END -->
