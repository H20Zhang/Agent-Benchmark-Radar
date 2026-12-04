# AstroMemBench：具身航天器智能体记忆系统基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-12` · [原始来源](https://arxiv.org/html/2611.16590v1)<br>
> **Pi+Mem0 / GLM-5.3-Flash — New-session Mean score (262K): 65.28** (重启跨会话最佳)；**Pi+RAG / GLM-5.3-Flash — Same-session Mean score (128K): 82.74** (同会话最佳)<br>
> <sub>表9，GLM-5.3-Flash（温度0、低推理），2,240个含约70K背景历史实例；跨会话重启（262K）与同会话（128K）六组配置对比。<em>单一固定推理模型与隔离单次任务历史；SpaceMind*受限于原生1,024输出token与3轮步数预算，不能直接等同于纯记忆模块对比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](astromembench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/astromembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-11-12` |
| **核心考察** | 在确定性具身航天器任务环境中覆盖16类记忆子挑战，区分同会话上下文压缩与重启后跨会话记忆持续执行能力。 |
| **评测维度** | `长期召回` · `状态更新` · `多模态记忆` · `记忆驱动行动` · `对话与长期历史` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.16590v1) · [💻 代码](https://github.com/flyingView/AstroMemBench-v1) · [📊 结构化结果 JSON](../data/results/astromembench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/fb02283a36bf8f3ab8f17b39843146e7e6cdf1b7) |
| **相关评测** | [R²-MobileMemory](r2-mobilememory.md) · [RoboLiveMem](robolivemem.md) · [MEMLENS](memlens.md) · [LongMemEval-V2](longmemeval-v2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/astromembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/astromembench-light.svg" />
  <img alt="AstroMemBench 主轨道成绩对比图（New-session Mean score (0–100)）" src="../assets/charts/astromembench-light.svg" width="100%" />
</picture>

<sub>New-session Mean score (0–100) · 12 条已记录结果 · 1 个骨干模型 · 已记录最佳：65.28（Pi+Mem0 / GLM-5.3-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/astromembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、SCC构造框架、实验设置、主表与消融表以及附录A–E，并核验官方GitHub仓库可访问；未复现实验，也未独立检查图表像素。

[arXiv:2611.16590v1](https://arxiv.org/html/2611.16590v1) · [Official code](https://github.com/flyingView/AstroMemBench-v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

AstroMemBench 将具身航天器长周期自主任务中的历史记忆使用转化为可执行、带确定性后果的动作评测，核心测量对象不再是离线对话召回，而是历史信息在物理状态追踪、指令有效性、安全先决条件与能源成本约束下的动作决策表现。

- **三维 SCC 构造与任务规模**：论文提出 Scenario–Challenge–Capability（SCC）设计方法，将欧空局 Technology 2040 的六类航天自主挑战细化为 16 个记忆子挑战（通信延迟 C1–C3、时序窗口 T1–T2、未知环境 E1–E3、物理交互 I1–I2、能源与计算资源 R1–R3、安全与可靠性 S1–S3），与行星表面（P1–P3）、在轨服务（O1–O3）、深空探测（D1–D3）三类场景共 9 项任务交叉，剔除 4 个不适用组合后形成 140 个模板、10 项基础能力（285 项模板-能力关联），每模板扩展 16 个实例（6 简单 / 6 中等 / 4 困难），总计 2,240 个实例。
- **配对反事实与资源惩罚实例**：每个实例顺序注入 30 轮只读历史交互（含约 70K token 常规运行背景记录、关键证据与任务干扰项），随后在确定性工具环境中执行任务并按 0–100 分评判。例如在轨补加管路撤回配对实例 `FM-I1-O3-001` 与 `002` 具有完全相同的当前请求与 12 项公共动作菜单，仅历史第 7 轮分别记录“H1 成功接至 P02”与“仅提出连接计划未执行”，正确动作因此分别为先断开 P02 或直接收纳；在参数复用实例 `FM-R3-O2-001` 中，直接复用匹配历史计算结果得 100 分，而重复调用计算服务消耗 30 单位模拟能量后仅得 90 分，将记忆复用直接映射到资源代价。
- **相比既有基准的演化**：相比以离线问答为主的 LoCoMo、LongMemEval、MemoryAgentBench 与 Mem-Gallery，以及偏通用工具调用或陆地导航的 Mem2ActBench、PM-Bench、MemoryArena 与 RoboMME，AstroMemBench 首次在同一可执行框架内联合检验指令废止/覆盖关系、跨步物理状态演化、能量预留与故障恢复，并显式区分同会话与重启跨会话两条记忆路径。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测将主推理模型固定为 `GLM-5.3-Flash`（温度 0、低推理强度），外接检索与记忆模块统一使用 2048 维 `Qwen3-VL-Embedding-2B`，在 Docker 隔离工作区中逐实例清空状态以保证完全独立。

- **六组配置与固定参数**：以开源轻量框架 `Pi Agent`（Pi 0.99.2）为底座，分别接入直接分块检索 `Pi+RAG`（1000 字符分块、top-5）、提取更新型 `Pi+Mem0`（JS OSS 3.3.1，top-20）、证据链组装型 `Pi+CoM`（top-20 与 3 锚点链）及压缩分段型 `Pi+LightMem`（LLMLingua-2 压缩率 0.6，top-60），并加入在轨服务完整参考架构 `SpaceMind*`（保留其原生 1,024 输出 token 上限、每步最多 3 轮 ReAct 与仅保留最近 8 步完整观测的历史截断策略）。
- **会话模式、背景消融与统计口径**：主实验在约 70K token 长背景历史上对比同会话（128K 窗口，超 65,536 token 触发 Pi 原生压缩）与重启新会话（262K 窗口，清空会话上下文仅保留持久化记忆），每配置跑满 2,240 实例（两模式共 26,880 次有效评分）；另设 9 组干净/背景与窗口配对消融（20,160 次评测）及 14 项预设配对检验。所有得分由环境规则确定性给出（无 LLM 裁判），95% 置信区间通过在 140 个模板内对 2,089 个构造组同步自助重采样 10,000 次得到；无历史随机策略在单模板至少 8/16 题满分的平均概率仅 0.0229%。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表9：GLM-5.3-Flash（温度0、低推理）与 Qwen3-VL-Embedding-2B，在含约70K token背景历史的2,240个实例上评测；同会话（128K窗口）与重启新会话（262K窗口）的平均分（0–100）、满分率（%）与端到端token（M）。

| 配置 | 同会话平均分（0–100） | 同会话满分率（%） | 新会话平均分（0–100） | 新会话满分率（%） | 新会话总Token（M） |
|---|---|---|---|---|---|
| Pi | 78.20 | 69.82 | 21.03 | 11.74 | 2744.22 |
| Pi+RAG | 82.74 | 75.71 | 53.03 | 43.48 | 3359.77 |
| Pi+Mem0 | 81.70 | 74.60 | 65.28 | 55.45 | 4119.77 |
| Pi+CoM | 82.07 | 74.64 | 52.32 | 42.99 | 3926.32 |
| Pi+LightMem | 79.59 | 71.38 | 30.00 | 20.58 | 3156.11 |
| SpaceMind* | 44.10 | 32.77 | 20.49 | 10.71 | 1842.54 |

来源：[表 9；表 7–8 与附录 E 表 E.2–E.4](https://arxiv.org/html/2611.16590v1)。

- **结果支持的核心结论**：在同会话 128K 条件下，`Pi+RAG`（82.74）略高于 `Pi+CoM`（82.07）、`Pi+Mem0`（81.70）与 `Pi+LightMem`（79.59），三类专用记忆系统未显出对直接 RAG 的稳定优势，且端到端 token 消耗增加 13.1%–46.3%。但在会话重启后（262K 新会话），原生 `Pi` 骤降至 21.03，`Pi+Mem0` 达到 65.28，领先 `Pi+RAG`（53.03）达 +12.25 分（95% CI `[+10.09, +14.37]`），在全部 9 项场景任务上均居首；干净历史配对消融（表 8，固定 262K）亦显示 Mem0 将会话重启落差从 Pi 的 62.02 压低至 11.85（RAG 为 29.20）。
- **子挑战分化与替代解释**：按 16 类子挑战分解（表 E.2），记忆系统在新会话中对指令保持 C1（Mem0 85.58）、经验匹配 E1（88.67）与结果复用 R3（75.17）收益显著，但对持续多步物理状态追踪 I2（最高仅 CoM 49.94）与能源预留 R2（最高仅 RAG 40.63）仍明显偏弱，体现“事实与锚点检索偏好”。`SpaceMind*` 仅得 44.10 / 20.49 不能归因于其记忆理念本身，更强的替代解释是其原生 1,024 输出 token 上限与每步 3 轮 ReAct 预算在长程复杂任务上形成架构瓶颈。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数验证的是单一推理模型在隔离 30 轮确定性航天任务中的记忆适配度，不能直接外推为跨模型通用的记忆架构排序或真实轨道长程闭环可靠性。

- **边界与混杂因素**：第一，全实验仅使用单一主模型 `GLM-5.3-Flash`，记忆提取（Mem0/LightMem）与最终动作推理均绑定同一模型能力；第二，主实验同会话采用 128K 压缩窗口而新会话采用 262K 完整注入窗口，跨会话模式比较须结合表 8 的固定 262K 干净历史消融解读；第三，背景文本来自 513 条合成运行记录且 2,240 个实例中仅 32 个（E3-P1/P2）含真实 NASA 视觉图像，其余多为文本化几何与遥测；第四，各实例相互独立清空记忆，尚未检验长期连续多任务写入下的记忆污染与遗忘漂移。
- **未覆盖缺口与下一步控制**：下一阶段应引入多家族推理骨干并在严格对齐的上下文窗口与端到端 token/时延预算下对比记忆架构，同时将隔离单实例升级为跨任务连续演化的长周期航天任务流，扩大高噪声真实多模态视觉与传感器反馈占比，并针对 I2（多步物理状态）与 R2（能源预留）建立过程级状态校验控制。
<!-- EVIDENCE:limitations:END -->
