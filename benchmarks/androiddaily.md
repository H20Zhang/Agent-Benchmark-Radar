# AndroidDaily：真实闭源移动应用日常任务的轨迹可验证代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-05-26` · [原始来源](https://arxiv.org/html/2605.27761v1)<br>
> **Gemini 3 Flash — Overall Success Rate: 62.0%** (通用 VLM 及全场最高（2+应用 59.5%）)；**Gemini 3 Pro — Overall Success Rate: 58.6%** (第二高（≤2约束 74.2%，但2+应用降至41.9%）)；**UI-TARS-1.5 — Overall Success Rate: 42.3%** (GUI 专用模型最高（2+应用 24.3%）)<br>
> <sub>表2，AndroidDaily 全部 350 项真实闭源 Android 应用任务（ADB 真机、pass@1、60 步上限、GRADE 自动轨迹核验），对比 12 个通用与专用移动 GUI 代理。<em>商业应用界面持续演化且未报告多种子方差；GRADE 裁判采用 Gemini 3 Pro（表5显示更换为 Seed2.0 Pro/GPT-4o 时与人工一致率分别为 84.19%/65.64%），与榜首 Gemini 3 系列存在同源重叠。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](androiddaily.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/androiddaily.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-05-26` |
| **核心考察** | 面向 94 款高频真实闭源商业 Android 应用的 350 项日常移动代理基准，提出不依赖内部状态探针的 GRADE 三层准则过程裁判（人工一致率 87.37%），量化真机多约束与跨应用执行瓶颈。 |
| **评测维度** | `移动端 GUI 操控` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.27761v1) · [📊 结构化结果 JSON](../data/results/androiddaily.json) · [📚 引用 13](https://www.semanticscholar.org/paper/b9a7ad7589f19f0400ccff85dcecccd0e3c85eb7) |
| **相关评测** | [ProSeek-Bench](proseek-bench.md) · [OS-Omni](os-omni.md) · [AgenticVBench Pro](agenticvbench-pro.md) · [DuplexGUI](duplexgui.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/androiddaily-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/androiddaily-light.svg" />
  <img alt="AndroidDaily 主轨道成绩对比图（Overall Success Rate (%)）" src="../assets/charts/androiddaily-light.svg" width="100%" />
</picture>

<sub>Overall Success Rate (%) · 18 条已记录结果 · 11 个骨干模型 · 已记录最佳：62%（直连 · Gemini 3 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/androiddaily.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文任务构建、GRADE 三层轨迹准则验证机制、真机 ADB 实验设置、表 1–5 及局限性与伦理声明；原文 v1 声明将发布任务定义与评测代码但正文未附公开仓库链接；未复现实验。

[arXiv:2605.27761v1](https://arxiv.org/html/2605.27761v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

AndroidDaily 将移动端 GUI 代理评测从开源工具软件与沙盒模拟器（如 AndroidWorld 的 116 项实用工具任务）推向**真实世界闭源商业生态**，解决了真实商业 App 无法注入内部状态探针而导致长期缺乏自动验证评测的核心难题。

- **经验频次加权的 94 款商业应用与 350 项日常任务**：作者依据应用商店下载排行与活跃统计筛选出 94 款高频闭源商业 Android 应用（中英文双语，覆盖出行、外卖、网购、社交、短视频、文娱与本地生活），按使用频次加权构建 350 项真实任务，划分为信息与决策（Info. & Dec.）、创作与沟通（Crea. & Com.）及执行与操作（Exec. & Ops.）三大类；指令涵盖从精确多约束下单/预订到高度欠指定偏好推断，且包含跨应用协作与金融/服务后果约束。
- **不依赖隐藏内部状态的 GRADE 三层轨迹准则验证器**：针对闭源 App 无法读取后端数据库或完整 UI 树、且同一目标存在多条合法执行路径的问题，作者提出过程感知评估器 **GRADE（Guideline-grounded Reviewer for Automatic Diagnostic Evaluation）**。每项任务由外部可观测三层准则定义：**操作义务（operational obligations）**、**输出质量（output quality）**与**负向约束（negative constraints，含防越权支付/误发消息红线）**。GRADE 由证据提取层与裁决层组成，在 879 条人工审阅轨迹上达到 **87.37%** 人工一致率（表 3，相比仅证据层的 84.76% 显著降低假阳性），在 100 条高难子集上甚至超过单名人类标注员与基准真值的平均一致率（表 4，73% vs 56%–67%）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

所有 12 个模型均在真实物理 Android 设备上通过 ADB 闭环执行（沿用 StepGUI 执行框架），单次会话上限 **60 步交互 / 40 分钟墙钟时间**，报告 `pass@1` 成功率与有效会话的平均单步耗时。

- **真机前置与人机安全兜底**：每次运行前由实验人员预置标准账号与任务前情，并固定受控 APK 版本以缓解商业应用更新漂移；运行期间仅在锁屏或系统异常弹窗时人工复位，且借助负向约束与人工监看防止真实资金支付或误发无关联系人。
- **训练范式分组与裁判敏感度**：表 2 将 12 个模型按训练范式分为 5 个通用 VLM（Gemini 3 Flash/Pro、Seed1.8、Seed2.0 Pro、GLM-4.6V）与 7 个 GUI 专用模型（闭源 UI-TARS-1.5 及开源 Step-GUI、UI-Venus-1.5、GUI-Owl-1.5、MAI-UI-8B），各自采用官方推荐推理协议（无公开协议则先调优）。表 5 对比了 GRADE 内部裁判骨干：Gemini 3 Pro 达 87.37%，Seed2.0 Pro 84.19%、Seed1.8 83.73%、Gemini 3 Flash 80.55%、GPT-4o 仅 65.64%。此外，闭源模型耗时计 API 往返，本地模型计 H20 GPU BF16 推理，两者延迟口径不可直接硬件等价对比。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2（350 项真实闭源 Android 应用任务，真机 ADB 执行，单次 pass@1，最高 60 步 / 40 分钟，GRADE 裁判骨干为 Gemini 3 Pro）：按训练范式对比 5 个通用 VLM 与 7 个 GUI 专用模型，并给出约束数量与跨应用切片成功率及单步平均耗时。

| 模型 | 总体成功率（%） | 单步耗时（s） | 3+约束（%） | 2+应用（%） |
|---|---|---|---|---|
| Gemini 3 Flash | 62.0 | 14.7 | 58.0 | 59.5 |
| Gemini 3 Pro | 58.6 | 30.0 | 50.0 | 41.9 |
| Seed1.8 | 46.3 | 7.9 | 39.4 | 36.5 |
| Seed2.0 Pro | 45.4 | 9.7 | 39.8 | 43.2 |
| UI-TARS-1.5 | 42.3 | 7.0 | 35.8 | 24.3 |
| GLM-4.6V | 33.1 | 19.7 | 27.4 | 23.0 |
| Step-GUI-30A3 | 29.7 | 2.0 | 23.0 | 17.6 |
| Step-GUI-8B | 29.1 | 3.3 | 21.7 | 13.5 |
| UI-Venus-1.5-8B | 22.9 | 4.0 | 18.2 | 8.2 |
| GUI-Owl-1.5-32B-Think | 21.6 | 25.6 | 15.1 | 7.4 |
| GUI-Owl-1.5-8B-Think | 19.0 | 10.6 | 13.3 | 6.8 |
| MAI-UI-8B | 9.7 | 2.6 | 6.6 | 1.4 |

来源：[表 2（主实验结果）](https://arxiv.org/html/2605.27761v1)。

- **通用 VLM 全面领先专用 GUI 模型与“延迟错位”现象**：前四名全由通用前沿 VLM 占据，**Gemini 3 Flash 以 62.0% 夺冠**，甚至在总体（62.0% vs 58.6%）与跨应用任务（59.5% vs 41.9%）上反超更慢的 Gemini 3 Pro（单步 30.0s vs 14.7s），作者将此归因于真机动态界面下的**延迟错位（latency-induced misalignment）**——高推理延迟导致页面状态在等待响应期间发生变化。即便是最强的专用 GUI 代理 UI-TARS-1.5 也仅达 42.3%，其余开源 GUI 专用模型全部低于 30%，在 2+ 跨应用任务上进一步坍塌至 1.4%–17.6%。
- **多约束与长轨迹三大共性失效**：作者从大规模轨迹日志提炼出三大主导失效模式：延迟导致的界面状态错位、长历史记忆诱发的操作死循环，以及专用代理协议对通用视觉推理能力的“协议退化”。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

AndroidDaily 首次以可诊断方式量化了真实商业手机生态的日常执行缺口，但其外部复现性与长期稳定性仍受闭源商业环境制约。

- **边界与混杂因素**：第一，arXiv v1 虽承诺公开任务定义、准则与评测代码，但正文尚未提供可下载的 GitHub/HuggingFace 链接，第三方独立复现门槛偏高；第二，真机单次最长 40 分钟导致所有成绩均为无方差的 `pass@1`，且闭源商业 App 的服务端更新、A/B 实验与个性化推荐使绝对成功率仅代表评测时间窗快照；第三，GRADE 最佳裁判采用 Gemini 3 Pro（87.37% 人工一致率），而总榜前两名恰为 Gemini 3 Flash/Pro，存在潜在同源裁判偏置；第四，各模型沿用各自不同推理协议与混合云端/本地延迟口径，属于端到端系统比较。
- **未覆盖缺口与下一步控制**：后续版本应尽快开放任务与 GRADE 代码仓库，增设非 Gemini 跨家族裁判共识审计，并在代表性子集上报告固定 APK 快照下的多种子方差，同时向企业办公与无障碍移动工作流扩展。
<!-- EVIDENCE:limitations:END -->
