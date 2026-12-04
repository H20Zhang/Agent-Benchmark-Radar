# DC-Bench：决策关键型智能体记忆基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.01503v1)<br>
> **Full history / Qwen3.8-27B — L2 Paired accuracy: 41.7%** (参考上限)；**DC-Ledger / Qwen3.8-27B — L2 Paired accuracy: 37.5%** (最优记忆方法)；**Magentic-One / Qwen3.8-27B — L2 Paired accuracy: 27.9%** (最优既有方法)<br>
> <sub>表2，800组反事实轨迹对（500 Web、100 Desktop、100 Mobile、100 Tool use），动作与记忆写入固定为 Qwen3.8-27B，L1 信息读取器固定为 Qwen3.5-9B。<em>所有轨迹对均在合成受控环境与固定离线历史下运行，且单模型绑定，不能直接外推为跨骨干模型或在真实动态界面中的端到端在线成功率。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dc-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dc-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 通过 800 组反事实轨迹对（共享相同任务与当前观测，仅在早期决策关键信息上局部变化），分层评测智能体记忆的信息可恢复性（L1）与下一步动作决策使用（L2）。 |
| **评测维度** | `长期召回` · `状态更新` · `结构化记忆` · `记忆驱动行动` · `网页与实时搜索` · `多模态与 GUI` · `离线执行轨迹` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.01503v1) · [💻 代码](https://github.com/dc-bench-memory/dc-bench) · [📦 数据](https://huggingface.co/datasets/dc-bench-memory/dc-bench) · [🌐 项目](https://dc-bench-memory.github.io/) · [📊 结构化结果 JSON](../data/results/dc-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/dff6057770bebd86fffbc6438911a66eaab1791a) |
| **相关评测** | [AstroMemBench](astromembench.md) · [R²-MobileMemory](r2-mobilememory.md) · [RoboLiveMem](robolivemem.md) · [LongMemEval-V2](longmemeval-v2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dc-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dc-bench-light.svg" />
  <img alt="DC-Bench 主轨道成绩对比图（L2 Paired accuracy (%)）" src="../assets/charts/dc-bench-light.svg" width="100%" />
</picture>

<sub>L2 Paired accuracy (%) · 30 条已记录结果 · 1 个骨干模型 · 已记录最佳：41.7%（Full history / Qwen3.8-27B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dc-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、反事实配对构造准则、实验协议、表 1–9 与局限性讨论，并核验官方项目页、GitHub 仓库与 HuggingFace 数据集均可访问；未复现实验，也未逐条人工抽查全部 800 组原始轨迹。

[arXiv:2612.01503v1](https://arxiv.org/html/2612.01503v1) · [Official code](https://github.com/dc-bench-memory/dc-bench) · [Official dataset](https://huggingface.co/datasets/dc-bench-memory/dc-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

DC-Bench（Decision-Critical Memory Benchmark）将智能体记忆的测量对象从“能否复述历史细节”严格收紧为“是否保留并实际使用了会改变下一步正确动作的决策关键信息”。

- **反事实配对构造与任务覆盖**：基准跨 8 个参照主流评测设计的交互领域（5 个 Web 领域 Northwind/Railplan/Tabletop/Gatefold/Carousel 共 500 对，Desktop 领域 Deskflow 100 对，Mobile 领域 PocketFlow 100 对，Tool use 领域 RetailDesk 100 对），围绕 420 项任务构造 800 组轨迹对（1,600 条历史）。同一轨迹对共享完全相同的任务指令与当前观测，仅在较早步骤局部修改一项事实或动作结果（错点、失败动作、遗漏步骤、观测变化，各 200 对），且该修改因果地决定下一步正确动作必须不同。
- **双层评测与严格成对计分**：同一份已构建的记忆同时接受两级检验——L1（信息可恢复性）由固定读取器回答关键事实，L2（决策使用）由固定策略在不知道 L1 问题的情况下基于任务规则、记忆与当前观测选择下一步动作。两级均采用成对准确率（Paired accuracy）：只有当一对轨迹的两条历史全部答对时才计分，彻底消除“忽略历史、永远选默认动作”可骗取 50% 单条正确率的漏洞（表 5 验证无历史基线 L2 严格为 0.0%）。
- **相比既有基准的演化**：相比以离线对话问答为主的 LoCoMo、LongMemEval 与 MemoryAgentBench，以及不强制控制反事实动作依赖的 Mem2ActBench、MemoryArena 与 DolphinBench，DC-Bench 首次在跨 Web/桌面/移动/工具调用四类载体上系统验证“改变早期记忆条目是否必然翻转最优动作”，并暴露了“信息可恢复不等于策略能正确用于决策”的显著落差。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测在所有 800 组轨迹对上固定模型与两级评测接口，隔离记忆方法差异与策略模型波动。

- **固定模型与受控变量**：所有需要 LLM 写入或更新记忆的方法以及 L2 动作策略均固定使用 `Qwen3.8-27B`；L1 信息恢复读取器固定使用 `Qwen3.5-9B` 且接收完全相同的已保存记忆（方法在建库阶段看不到 L1 问题）。外部检索类方法（BM25、Dense、MemGPT、Mem0）统一使用策略仅基于任务与当前观测生成的同一检索查询（不看历史与 L1 问题），且均在无额外训练条件下比较。
- **12 类既有方法与参考上限**：对比 5 种规则截断窗口（Agent-S3、WebVoyager、SteP、MindAct、WebArena）、3 种上下文内记忆（ReSum、ACON、Magentic-One 任务账本）与 4 种外部记忆（BM25、Dense、MemGPT、Mem0），并给出 Full history（中位 17.6k token）与 Recent steps（6k 预算）参考线以及作者提出的免训练账本方法 DC-Ledger。另在 AppWorld 142 个全通过运行任务上报告外部端到端对照（表 9）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：DC-Bench 全部 800 组轨迹对（Web 500、Desktop 100、Mobile 100、Tool use 100）上的成对准确率（%）；写入与 L2 策略固定为 Qwen3.8-27B，L1 读取器固定为 Qwen3.5-9B，中位提示词长度为决策点总 token 数。

| 方法 | L1 成对准确率（%） | L2 成对准确率（%） | Web L2（%） | Desktop L2（%） | Mobile L2（%） | Tool L2（%） | 中位 Token |
|---|---|---|---|---|---|---|---|
| Full history | 76.0 | 41.7 | 50.8 | 18.0 | 31.0 | 31.0 | 17.6k |
| DC-Ledger | 64.6 | 37.5 | 42.8 | 36.0 | 23.0 | 27.0 | 5.7k |
| Magentic-One | 54.2 | 27.9 | 29.0 | 30.0 | 16.0 | 32.0 | 4.8k |
| MemGPT | 57.5 | 26.4 | 33.6 | 17.0 | 6.0 | 20.0 | 6.8k |
| ACON | 53.9 | 23.1 | 29.2 | 15.0 | 6.0 | 18.0 | 3.0k |
| Agent-S3 | 40.7 | 20.1 | 23.8 | 16.0 | 13.0 | 13.0 | 3.9k |
| Recent steps (6k) | 46.8 | 18.9 | 20.2 | 27.0 | 3.0 | 20.0 | 6.6k |
| ReSum | 42.6 | 14.0 | 17.4 | 9.0 | 0.0 | 16.0 | 2.9k |
| WebVoyager | 28.7 | 9.8 | 11.8 | 7.0 | 5.0 | 7.0 | 2.7k |
| Mem0 | 28.0 | 8.1 | 9.0 | 7.0 | 6.0 | 7.0 | 1.3k |
| BM25 retrieval | 18.6 | 6.8 | 7.0 | 9.0 | 6.0 | 4.0 | 2.6k |
| Dense retrieval | 20.4 | 6.2 | 6.0 | 6.0 | 7.0 | 7.0 | 2.4k |
| SteP | 25.9 | 4.1 | 5.4 | 2.0 | 4.0 | 0.0 | 1.5k |
| MindAct | 6.0 | 1.1 | 1.6 | 0.0 | 0.0 | 1.0 | 0.8k |
| WebArena | 1.1 | 1.1 | 1.8 | 0.0 | 0.0 | 0.0 | 0.8k |

来源：[表 2 与表 3、表 5、表 8](https://arxiv.org/html/2612.01503v1)。

- **结果支持的核心结论**：在 12 种既有记忆与截断方法中，L1 最高仅 `MemGPT`（57.5%），L2 最高仅 `Magentic-One`（27.9%）；主流事实抽取/检索方案在决策关键任务上大幅退化（`Mem0` L2 仅 8.1%，`Dense retrieval` 6.2%，`BM25` 6.8%）。即便提供完整历史（Full history，17.6k token），L2 成对准确率也仅 41.7%，说明“全上下文喂入”远未解决决策记忆问题。`DC-Ledger` 在约三分之一 token（5.7k）下达到 64.6% L1 与 37.5% L2，在 Desktop 上甚至反超 Full history（36.0% vs 18.0%）。
- **单条计分错觉与可恢复—可用鸿沟**：表 3 显示 `SteP` 单条历史 L2 准确率看似有 46.4%，但成对准确率暴跌至 4.1%，因为其在 79.2% 的样本对中对两条反事实历史输出了完全相同的动作；此外在 L1 两历史均被读取器答对的样本中，策略仍分别有 52.8%（Full history）与 59.4%（DC-Ledger）在 L2 选错至少一次动作，直接证明信息留存并不自动转化为正确决策。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数刻画的是单一开放权重模型在离线固定合成轨迹上的单步决策记忆保真度，不能直接等同于真实动态应用中的在线多步探索能力或跨模型家族稳健排名。

- **边界与混杂因素**：第一，全部记忆写入与 L2 动作决策均绑定单一模型 `Qwen3.8-27B`，L1 绑定 `Qwen3.5-9B`，不同骨干模型对结构化账本与摘要的利用效率可能重排方法次序；第二，评测使用预先录制的固定文本序列化历史，未检验记忆错误如何在真实闭环交互中引发级联探索偏差，且桌面与移动端序列包含带名称的元素标签，降低了视觉定位噪声；第三，唯一正确动作依赖公开的环境约定（如按顺序完成未竟要求与最短路径），虽经多轮自动与人工校验，仍可能把其他合理路径判错；第四，AppWorld 外部对照仅覆盖五方法全部跑通的 142 题，且不能证明 DC-Bench 分数单调预测端到端任务完成率。
- **未覆盖缺口与下一步控制**：下一阶段应引入多家族强推理与多模态骨干模型复测方法排序，将离线固定历史升级为在线交互式反事实环境（包含真实 DOM/截图噪声与无预标元素名），并进一步把单步决策点扩展至跨多轮累积状态变更与冲突覆盖的闭环执行评测。
<!-- EVIDENCE:limitations:END -->
