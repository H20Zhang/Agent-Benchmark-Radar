# HealthOpsBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-03` · [原始来源](https://arxiv.org/html/2612.06078v1)<br>
> **Gemini 4 Neon · Antigravity CLI — Combined Completion (%): 46.7%** (综合最佳（部分分 0.74，理赔 91.7%，PA GUI 38.6%）)；**Claude Opus 5.5 · Claude Code — Combined Completion (%): 42.1%** (次席（部分分最高 0.75，FHIR 转诊 51.9%）)；**GPT-6.2 Astra · Codex CLI — PA EHR-GUI Completion (%): 43.9%** (19 项 EHR 屏幕+门户计算机操控最佳（综合 39.6%）)<br>
> <sub>表 1.2：HealthOpsBench 全 40 项门诊神经科行政任务（每题 3 次运行，四类工作流等权，xhigh 推理，1,800 秒时限），6 款前沿模型在原生脚手架下的综合完成率。<em>样本仅 40 项精选高难神经科病例且各模型采用各自原生 CLI 脚手架；完整脱敏 EHR 沙箱未公开下载。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](healthopsbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/healthopsbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-12-03` |
| **核心考察** | 基于真实脱敏美国门诊神经科记录构建的 40 项医疗行政计算机操控基准，覆盖远程桌面 EHR 与支付方门户事先授权（19 题，占 50% 权重）、本地理赔与 FHIR 转诊，并设 EHR 屏幕 vs. API 消融隔离 GUI 失分（最高综合 46.7%）。 |
| **评测维度** | `桌面操作系统操控` · `网页交互执行` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `文档与语料库` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.06078v1) · [📊 结构化结果 JSON](../data/results/healthopsbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/a331e0edccaea8cf0abd5bd0d64e47f5b5d7f4aa) |
| **相关评测** | [OS-Omni](os-omni.md) · [OSWorld 2.0](osworld-2.md) · [OS-Marathon](os-marathon.md) · [MyPCBench](mypcbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/healthopsbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/healthopsbench-light.svg" />
  <img alt="HealthOpsBench 主轨道成绩对比图（Combined Completion Rate (%)）" src="../assets/charts/healthopsbench-light.svg" width="100%" />
</picture>

<sub>Combined Completion Rate (%) · 12 条已记录结果 · 6 个骨干模型 · 已记录最佳：46.7%（Antigravity CLI / Gemini 4 Neon） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/healthopsbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 8 节与附录 A–B（含 40 项门诊神经科行政任务结构表 1.1、6 模型综合与分环境主表 1.2、既有医疗代理基准对比表 2.1、证据与输出要求表 3.1–3.3、19 项事先授权 EHR 屏幕 vs. API 计算机操控消融表 7.1、四类代表病例剖析及范围局限讨论），并核验项目主页 kairosagents.ai/research/healthopsbench 在线可访问；未独立复现实验。

[arXiv:2612.06078v1](https://arxiv.org/html/2612.06078v1) · [Official project page](https://kairosagents.ai/research/healthopsbench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

HealthOpsBench 以**真实美国门诊神经科医疗行政运营中的跨界面证据核对与计算机操控交接任务**为测量对象，填补了医疗代理评测长期聚焦临床问答却忽视诊所运营（事先授权、理赔裁决与转诊分流）的空白，并通过受控的“EHR 远程桌面屏幕 vs. 同源 API”消融首次在真实医疗工作流中定量剥离了 GUI 计算机操控瓶颈。

- **源自真实诊所脱敏记录的 40 项任务**：基准基于真实门诊神经科的脱敏运营记录构建 40 项高难行政任务（表 1.1），横跨四类核心工作流（综合分等权各占 25%）：（1）**传真事先授权（6 题）**与（2）**支付方门户事先授权（13 题）**——合计 19 题（占综合分 **50%** 权重），代理必须在复刻的远程桌面电子病历（EHR，含人口学、病程记录、预约与文档管理扫描件界面，复现真实加载延迟、多窗口与打印导出对话框）中翻找冲突记录、导出就诊记录，并在浏览器端 `RxAccess` 支付方门户填写表单、提交审核并把回执归档回病历；（3）**理赔裁决（12 题）**——在本地文件系统中核查跨 18 个月逾 55,000 行回款清单与 17,000+ 条账单备注，判定提交或暂缓理赔；（4）**转诊接收（9 题）**——通过 FHIR 兼容服务器与 MCP 工具分流转诊。每题均面向真实下一岗人员所需的交付物（完整传真包、有理有据的理赔决策、归档的门户裁决或转诊单）执行确定性文档与记录变更核验。
- **相比既有基准**：表 2.1 对比表明，既有医疗代理基准多停留在静态临床问答或纯 API 模拟，而通用桌面/办公基准如 [OSWorld 2.0](osworld-2.md)、[WindowsWorld](windowsworld.md) 与 [DeepWork](deepwork.md) 缺乏医疗领域特有的高风险多源证据冲突（例如药物清单写预防用药而最新医生方案写按需急性用药、或跨 5.5 万行医保回款记录隐藏的诊所注册拒付码 CO-299）。HealthOpsBench 不仅在真实脱敏医疗记录上评测端到端交付，还专门设计第 7 节 **EHR 屏幕 vs. API 消融**，证明界面操作与临床行政推理各自造成的失分份额。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

HealthOpsBench 在 6 款前沿模型及其原生编码/桌面代理脚手架上执行多次重复试验，同时在第 7 节冻结全部任务指令、支付方门户与评分器，仅将 EHR 病历访问方式由远程桌面切换为等价 API 以隔离计算机操控代价。

- **统一资源与重复试验控制**：6 款前沿模型分别运行于各自原生脚手架——`Gemini 4 Neon`（`Antigravity CLI 1.5.16`）、`Claude Opus 5.5` 与 `DeepSeek V4.1 Flash`（`Claude Code 2.1.308`）、`GPT-6.2 Astra`（`Codex CLI 0.169.0`）、`GPT-6 Luna`（`Codex CLI 0.163.0`）与 `Grok 4.7`（`Grok Build`）；全部设定为 `xhigh` 推理档位、单次 1,800 秒时限、禁用外部互联网仅开放环境与模型 API，且每题重复 **3 次**（每模型 120 次主运行；PA 工作站配 2 CPU / 2 GB 内存并提供桌面交互、截图、PDF 与导入导出目录）。
- **第 7 节计算机操控受控消融**：5 款模型在全部 19 项 PA 任务上各重跑 3 次（共 285 次 API 尝试对比 285 次屏幕尝试），API 仅暴露屏幕可见的结构化字段（保留缺失值与冲突条目、不提供全文检索），从而干净分离出纯 GUI 操作的失分。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 1.2：HealthOpsBench 全部 40 项美国门诊神经科行政任务（每题 3 次运行共 120 次/模型，xhigh 推理档位、1,800 秒时限，四类工作流等权合成 Combined）；同步报告综合完成率（%）与平均部分得分（0–1），以及 19 项远程桌面 EHR/支付方门户事先授权（PA GUI，占 50% 权重）、12 项本地理赔文件与 9 项 FHIR 转诊的完成率（%）。

| 模型 | 综合完成率 (%) | 综合部分分 (0–1) | PA 计算机操控 (19, %) | 理赔文件 (12, %) | FHIR 转诊 (9, %) |
|---|---|---|---|---|---|
| Gemini 4 Neon | 46.7 | 0.74 | 38.6 | 91.7 | 29.6 |
| Claude Opus 5.5 | 42.1 | 0.75 | 24.6 | 80.6 | 51.9 |
| GPT-6.2 Astra | 39.6 | 0.70 | 43.9 | 50.0 | 44.4 |
| DeepSeek V4.1 Flash | 23.8 | 0.38 | 1.8 | 55.6 | 37.0 |
| GPT-6 Luna | 22.2 | 0.50 | 0.0 | 66.7 | 22.2 |
| Grok 4.7 | 21.3 | 0.33 | 0.0 | 44.4 | 40.7 |

表 1.2 展现出鲜明的未饱和前沿与跨环境领跑易主：没有任何模型在所有环境中通吃——`Gemini 4 Neon` 以 **46.7%** 综合完成率（理赔文件 91.7% 遥遥领先）居首，`Claude Opus 5.5` 以 42.1% 紧随（FHIR 转诊 51.9% 与综合部分分 **0.75** 最高），而 `GPT-6.2 Astra` 虽总分第三（39.6%），却在最考验计算机操控的 19 项远程桌面 EHR + 支付方门户 PA 任务上以 **43.9%**（部分分 0.79）夺冠；反观 `DeepSeek V4.1 Flash`（1.8%）、`GPT-6 Luna`（0.0%）与 `Grok 4.7`（0.0%）几乎无法通过桌面屏幕完成 PA。第 7 节（表 7.1）计算机操控消融进一步揭示因果机制：将 EHR 屏幕替换为等价 API 后，5 款模型的总完成尝试从 61/285 跃升至 103/285——原先在屏幕下 0/57 的 `GPT-6 Luna` 与 `Grok 4.7` 双双跃升至 12/57（部分分由 0.31→0.55 与 0.08→0.65），`Gemini 4 Neon` 由 22/57 升至 32/57（56.1%），但即便是无屏幕障碍的 API 臂，最强完成率仍停在 **56.1%**（传真 PA 仅 6/90），证明临床规则核裁与计算细节同样构成深层瓶颈。

[arXiv:2612.06078v1](https://arxiv.org/html/2612.06078v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

HealthOpsBench 首次在真实脱敏专科运营记录上量化了“医疗行政推理 × EHR 计算机操控”的双重障碍，但任务规模、脚手架耦合与私有数据边界限定了外推结论。

- **边界与混杂**：第一，全集仅含 40 项精选高难门诊神经科病例（其中传真 PA 仅 6 题、转诊仅 9 题），按四类工作流等权加权会放大 6 题传真 PA 的单项方差，且任务专门按难度筛选，不代表诊所日常工单的自然分布；第二，不同模型绑定不同编码/桌面脚手架（`Antigravity CLI`、`Claude Code`、`Codex CLI`、`Grok Build`，且 `Codex CLI` 在两款 GPT 模型间版本号亦有差异 0.169.0 vs. 0.163.0），环境分组同时改变任务内容与交互界面；第三，支付方门户裁决与医生回复均为场景化模拟响应，通过评测不代表真实医保赔付率、人力节时或可自主临床部署；第四，官网仅开放 4 个代表病例说明页，完整脱敏病历环境与评测代码尚未开源。
- **未覆盖缺口与下一步**：当前局限于美国单专科（神经科）静态单次工单交接，未涵盖跨专科、多日异步电话/传真追访以及安全隐私越权防护；下一步控制应在统一桌面脚手架下复测各骨干模型以剥离 harness 混杂，扩充至多专科代表性抽样规模，并构建合规合成可公开复现的 EHR 桌面沙箱。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.06078v1](https://arxiv.org/html/2612.06078v1) · [Official Project Page](https://kairosagents.ai/research/healthopsbench)
