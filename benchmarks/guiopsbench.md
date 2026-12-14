# GUIOpsBench：面向四大云管理控制台的 GUI 运维操作基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-28` · [原始来源](https://arxiv.org/html/2611.38462v1)<br>
> **GPT-5.2 (VisionOnly) — VisionOnly Avg SR (%): 13.7%** (纯视觉任务与定位双第一（Box-Hit 19.09%）)；**GPT-5.2 (TrajMAS DOM+SoM) — TrajMAS Avg SR (%): 50.1%** (DOM+SoM 多智能体最高（阿里云 67.9%）)；**Claude-Sonnet-4.5 (TrajMAS) — TrajMAS Avg SR (%): 48.9%** (较纯视觉 2.4% 跃升 20.4 倍（火山 69.2%）)<br>
> <sub>表 I–II，GUIOpsBench 四大云平台控制台在 7 款中档 VLM 上的定位（Box-Hit）与实时任务执行（VisionOnly vs. TrajMAS）均值。<em>评测仅覆盖 7 款中档通用 VLM（未测旗舰推理与专用 GUI 定位模型），且实时执行依赖在线商业云控制台。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](guiopsbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/guiopsbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-11-28` |
| **核心考察** | 面向 AWS、Google Cloud、阿里云与火山引擎四大真实云管理控制台的 GUI 运维基准（21,680 样本 / 101.86 GB），涵盖控制台理解、动作定位与 SOP 实时执行三类任务，揭示 7 款中档 VLM 定位均不足 20%（最高 19.09%）、纯视觉任务成功率最高仅 13.7%，引入 DOM+SoM TrajMAS 升至 50.1%。 |
| **评测维度** | `网页交互执行` · `视觉定位与元素识别` · `环境状态核验` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `确定性指标` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.38462v1) · [📦 数据](https://drive.google.com/drive/folders/158Mzb67Oxt52x2w2OVGVNCv7dRYuxXMu) · [📊 结构化结果 JSON](../data/results/guiopsbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/6fff4784015302a0851a0488442c33a64f5b37bd) |
| **相关评测** | [VisualWebArena](visualwebarena.md) · [DeepWork](deepwork.md) · [OS-Omni](os-omni.md) · [OSWorld 2.0](osworld-2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/guiopsbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/guiopsbench-light.svg" />
  <img alt="GUIOpsBench 主轨道成绩对比图（VisionOnly Avg SR (%)）" src="../assets/charts/guiopsbench-light.svg" width="100%" />
</picture>

<sub>VisionOnly Avg SR (%) · 21 条已记录结果 · 7 个骨干模型 · 已记录最佳：13.7%（VisionOnly (20 steps) / GPT-5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/guiopsbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部正文章节（含云运维工单实证调研、SOP 正向采集 + 启发式反向语义重建双引擎、21,680 样本 / 101.86 GB 数据集统计、表 I–II 的 7 款 VLM 跨四大云控制台定位与实时任务执行对比及有效性威胁分析）；未复现实验。

[arXiv:2611.38462v1](https://arxiv.org/html/2611.38462v1) · [Official dataset](https://drive.google.com/drive/folders/158Mzb67Oxt52x2w2OVGVNCv7dRYuxXMu)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比以日志/指标/API 故障诊断为核心的 AIOps 基准（如 AIOpsLab、OpenRCA、OpsEval）以及以消费级网页或办公软件为主的通用 GUI 基准（如 WebArena、Mind2Web、WorkArena），GUIOpsBench 针对生产云运维中**89% 工单完全在图形控制台完成**的现实（论文对某大型云商两月生产工单的实证统计，90% 受访 SRE 认为日常 GUI 运维自动化同等或更迫切），构建了首个面向**高密度云控制台图表、SOP 流程与跨资源依赖**的真实 GUI 运维基准。

- **21,680 样本（101.86 GB）× 4 大云控制台 × 3 类任务族**：覆盖 **AWS、Google Cloud、Alibaba Cloud 与 Volcengine** 四大真实云控制台（平台分布方差 < 6%，含 48,000+ 截图与 DOM 快照、13,589 步轨迹），分为 **Ops-UI Understanding**（15,284 问答样本，涵盖控制台概览、UI 元素、导航、具体操作与图表数据解读 5 类，20% 人工抽检与专家一致率 96%）、**Ops-Action Grounding**（5,033 定位样本，10K+ 动作前后截图对，严格框内命中 Box-Hit 判分）与 **Ops-Task Completion**（1,363 条端到端轨迹，平均 9.97 步）。
- **正向 SOP + 反向探索双轨数据引擎**：正向流水线从四家官方文档结构化解析 624 个 Task–SOP 对，经拓扑排序解决资源前置依赖后由 4 智能体系统 TrajMAS 在隔离命名空间实时执行，并以保守双阶段核验（仅高置信 Definite Pass 自动放行，其余由 6 位资深 SRE 人工复核，53% 通过）沉淀高质量专家轨迹；反向流水线以 PageRank 阻尼随机游走+视觉差异过滤探索到正向未覆盖的 **7,330 个新控制台状态**（计费面板、定时任务、配额页等），经逆动力学模型重建语义并由 6 位 SRE 人工筛选保留 68%（739 条反向轨迹）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

实验统一评测 **7 款 VLM**（5 款闭源中档模型：GPT-5.2、Claude-Sonnet-4.5、Gemini-3-Flash、GPT-4o、Seed-1.6；2 款开源视觉模型：Qwen3-VL-235B、InternVL-7B；作者说明因顶配推理模型单步延迟超 35s 不满足高频运维需求而选用中档模型），统一采用 greedy decoding（`temperature = 0`），端到端任务通过 Playwright 在真实隔离云控制台执行（每任务上限 20 步），对比两条严格分离的执行设置：

- **VisionOnly（纯截图视觉基线）**：代理仅接收原始控制台截图并直接预测绝对像素坐标执行点击/输入，模拟纯视觉人类运维交互；定位任务采用严格框内命中率（Box-Hit Accuracy）。
- **TrajMAS（DOM + Set-of-Mark 多智能体脚手架）**：通过 Chrome DevTools Protocol（CDP）提取可交互元素框并以 SoM 索引替代坐标预测，由 Controller/Reasoner/Executor/Evaluator 四智能体闭环协作执行。最终任务成功率（SR）由终端云资源状态验证判定，同时报告轨迹级精确率/召回率/F1。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 I–II（GUIOpsBench 四大云平台控制台：Alibaba Cloud、AWS、Google Cloud、Volcengine；7 款 VLM、greedy decoding temperature=0、上限 20 步 Playwright 实时执行）：汇总 Ops-Action Grounding 框内命中率（%，表 I）与 Ops-Task Completion 在纯视觉（VisionOnly）及 DOM+SoM 多智能体（TrajMAS）下的成功率（%，表 II）。

| 模型 | Grounding 均值（%） | VisionOnly SR（%） | TrajMAS 阿里云（%） | TrajMAS AWS（%） | TrajMAS GCP（%） | TrajMAS 火山（%） | TrajMAS 均值 SR（%） |
|---|---:|---:|---:|---:|---:|---:|---:|
| GPT-5.2 | 19.09 | 13.7 | 67.9 | 50.0 | 26.3 | 56.0 | 50.1 |
| Claude-Sonnet-4.5 | 1.07 | 2.4 | 54.8 | 34.4 | 37.0 | 69.2 | 48.9 |
| Gemini-3-Flash | 4.27 | 7.3 | 46.2 | 56.5 | 31.5 | 53.3 | 46.9 |
| Seed-1.6 | 1.60 | 5.3 | 11.4 | 22.6 | 27.8 | 63.6 | 31.4 |
| GPT-4o | 7.69 | 6.6 | 19.6 | 41.9 | 21.1 | 31.4 | 28.5 |
| Qwen3-VL-235B | 2.13 | 3.7 | 13.3 | 21.7 | 18.9 | 53.7 | 26.9 |
| InternVL-7B | 1.19 | 3.7 | 7.8 | 31.8 | 11.8 | 48.5 | 25.0 |

来源：[Table I（Ops-Action Grounding）与 Table II（VisionOnly vs. TrajMAS 任务成功率）](https://arxiv.org/html/2611.38462v1)。

- **纯视觉云控制台定位与执行几乎全面失灵**：在密集的云控制台界面上，所有 7 款 VLM 的 Ops-Action Grounding 均值全部低于 20%——**GPT-5.2** 仅 **19.09%**，其余 6 款跌至 **1.07%–7.69%**；受制于此，VisionOnly 实时任务成功率最高仅 **13.7%**（GPT-5.2），Claude-Sonnet-4.5 仅 2.4%。
- **DOM+SoM 脚手架释放巨大规划潜力但仍远未饱和**：引入 TrajMAS 后，**GPT-5.2** 升至 **50.1%**，**Claude-Sonnet-4.5** 从 2.4% 暴涨 20.4 倍至 **48.9%**（火山引擎达 69.2%），**Gemini-3-Flash** 达 **46.9%**（AWS 56.5%），但 GCP 等复杂多页流程仍仅 11.8%–37.0%，整体仍有逾半数失败。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

GUIOpsBench 首次将真实云控制台运维带入大规模多平台 GUI 评测，但实时云环境与数据生成方式决定了若干使用边界。

- **边界与混杂因素**：第一，被测模型刻意排除了最新旗舰慢思考模型（如 Claude Opus 5.5、GPT-6、Gemini 4）及新一代开源 GUI 专用定位模型（如 UI-Venus-2、Indeed-UI、Holo3），因此 19.09% 定位与 13.7% 纯视觉 SR 仅代表中档通用 VLM 基线；第二，Ops-Task Completion 依赖四大云厂商实时在线控制台与人工初始登录，面临控制台 UI 改版漂移、网络加载波动与账号配额壁垒，难以实现零依赖离线复现；第三，部分 Understanding/Grounding 标签依赖多模型共识与逆动力学重建（20% 人工抽检一致率 96%），仍可能存在残余标注噪声；第四，数据集目前以 Google Drive 文件夹分发，尚缺版本化评测脚本仓库。
- **未覆盖缺口与下一步控制**：后续需要在固定版本快照或自托管云控制台仿真环境上补测专用 GUI 定位模型与旗舰多模态模型，并将高危变更的权限确认、回滚安全与成本/延迟指标纳入联合评分。
<!-- EVIDENCE:limitations:END -->
