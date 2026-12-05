# ToolBench (ToolLLM)：大规模真实 RapidAPI 工具调用与多步规划先驱基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2023-07-31` · [原始来源](https://arxiv.org/html/2307.16789)<br>
> **GPT-4 / DFSDT — Avg Pass Rate: 71.1%** (表 4 闭源最佳)；**ToolLLaMA / DFSDT-Retriever — Avg Pass Rate: 67.3%** (表 4 开源微调最佳)；**ChatGPT / ReACT — Avg Pass Rate: 40.2%** (基线参考)<br>
> <sub>表 4，6 组泛化测试子集（I1-Inst/Tool/Cat、I2-Inst/Cat、I3-Inst）平均 Pass Rate 与相对 ChatGPT-ReACT 的 Win Rate，ToolEval（ChatGPT 裁判）评测。<em>依赖实时外部 RapidAPI 可用性与 ChatGPT 自动裁判，后期外部接口失效会造成跨时期复现漂移，不可与离线确定性基准直接横比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](toolbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/toolbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🧩 先驱 (Precursor) · `2023-07-31` |
| **核心考察** | 在 49 个类别的 16,464 个真实 RapidAPI 接口上评测大模型多工具检索、多步调用与决策树规划能力，采用 ToolEval 通过率与胜率打分。 |
| **评测维度** | `函数与 API 调用` · `多步 API 组合编程` · `网页与实时搜索` · `多源与异构数据` · `回答质量` · `执行成功` · `轨迹质量` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2307.16789) · [💻 代码](https://github.com/OpenBMB/ToolBench) · [📊 结构化结果 JSON](../data/results/toolbench.json) · [📚 引用 2,758](https://www.semanticscholar.org/paper/0bfc804e31eecfd77f45e4ee7f4d629fffdcd628) |
| **相关评测** | [MCP-Atlas](mcp-atlas.md) · [ComplexFuncBench](complexfuncbench.md) · [MCP-Bench](mcp-bench.md) · [DynamicMCPBench](dynamicmcpbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/toolbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/toolbench-light.svg" />
  <img alt="ToolBench (ToolLLM) 主轨道成绩对比图（Average Pass Rate (%)）" src="../assets/charts/toolbench-light.svg" width="100%" />
</picture>

<sub>Average Pass Rate (%) · 19 条已记录结果 · 5 个骨干模型 · 已记录最佳：71.1%（DFSDT / GPT-4） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/toolbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、RapidAPI 采集与 DFSDT 路径标注、实验设置、表 1–6 以及附录 A.1–A.8，并核验官方 GitHub 仓库可访问；未复现实验，也未逐一探测全部 RapidAPI 实时端点。

[arXiv:2307.16789](https://arxiv.org/html/2307.16789) · [Official code](https://github.com/OpenBMB/ToolBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

ToolBench（ToolLLM）是工具调用智能体领域的先驱基准，它将测量对象从单工具、静态模拟 API 扩展为万级真实世界 RESTful API 上的多步检索、规划与调用执行，奠定了早期工具学习数据构造与自动评测范式。

- **万级真实 API 规模与三级指令构造**：作者从 RapidAPI Hub 过滤采集了覆盖 49 个类别、3,451 个工具的 **16,464** 个真实可用 RESTful API，并通过 ChatGPT 生成约 20 万条指令-API 对（单工具 I1 共 87,413 条、同类别多工具 I2 共 84,815 条、跨类别同集合 I3 共 25,251 条），再用深度优先决策树搜索（DFSDT）在真实 API 调用反馈中标注出 **126,486** 条有效推理轨迹（累计 469,585 次真实 API 调用，平均 4.0 步推理）。
- **分级泛化评测矩阵**：测试划分为 6 个子集，分别衡量未见指令（I1-Inst、I2-Inst、I3-Inst）、未见工具（I1-Tool）与未见类别（I1-Cat、I2-Cat）三个层级的泛化能力，并配套训练基于 Sentence-BERT 的神经 API 检索器（平均 NDCG@5 达 84.9，显著超越 BM25 的 17.0 与 text-embedding-ada-002 的 45.4）。
- **相比既有基准的演进意义**：相较于仅覆盖 3 类 ML Hub 且无真实调用的 APIBench（Gorilla）、仅 53 个接口的 API-Bank 与纯模拟环境的 ToolAlpaca，ToolBench 首次证明 7B 开源模型（ToolLLaMA-2-7B，经位置插值扩展至 8,192 上下文）通过真实轨迹微调与 DFSDT 搜索可逼近当时闭源 GPT-4 的工具调用水平；它所暴露的外部 API 衰减与裁判噪声问题，直接催生了后续 StableToolBench、BFCL 与 AppWorld 等离线确定性基准。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验对比了闭源模型（GPT-4、ChatGPT、Text-Davinci-003、Claude-2）与开源模型（Vicuna、Alpaca、基于 LLaMA-2-7B 微调的 ToolLLaMA），并考察单路径 ReACT 与树搜索 DFSDT 两种推理算法对多步 API 调用的增益。

- **候选 API 供应与检索设定**：主表除 `ToolLLaMA + DFSDT-Retriever` 使用神经 API 检索器动态召回候选工具外，其余所有模型均提供每条指令对应的 Oracle 真实候选 API 子集，使主对比侧重执行规划而非大规模检索本身；同时论文在表 5 进行了 APIBench（HuggingFace/TorchHub/TensorHub）的零样本跨分布泛化检验。
- **ToolEval 自动评估协议**：由于 RapidAPI 返回结果随时间变化且合法路径不唯一，论文采用基于 ChatGPT 的两项指标：（1）**Pass Rate（通过率）**先判别指令可解性，再判断模型是否在有限步数预算内调用 `Finish with Final Answer` 并完成目标；（2）**Win Rate（胜率）**将待测轨迹与 `ChatGPT-ReACT` 轨迹成对输入裁判模型比较优劣。在 300 条人工抽样校验中，ToolEval 与人工标注在通过率上一致率为 87.1%、胜率一致率为 80.3%。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 4：6 组泛化子集（I1-Inst/Tool/Cat、I2-Inst/Cat、I3-Inst）上的 ToolEval（ChatGPT 裁判）平均 Pass Rate（%）与相对 ChatGPT-ReACT 的平均 Win Rate（%）；除 DFSDT-Retriever 外均提供 Oracle 候选 API 集合。

| 系统 / 模型 | I1-Inst Pass (%) | I2-Inst Pass (%) | I3-Inst Pass (%) | 平均 Pass (%) | 平均 Win (%) |
|---|---|---|---|---|---|
| GPT-4 + DFSDT | 60.0 | 79.5 | 71.0 | 71.1 | 70.4 |
| ToolLLaMA + DFSDT-Retriever | 64.0 | 81.5 | 65.0 | 67.3 | 63.1 |
| ToolLLaMA + DFSDT | 57.0 | 77.0 | 66.0 | 66.7 | 60.0 |
| ChatGPT + DFSDT | 54.5 | 75.0 | 62.0 | 64.8 | 64.3 |
| GPT-4 + ReACT | 53.5 | 67.0 | 47.0 | 57.2 | 64.4 |
| Text-Davinci-003 + DFSDT | 43.5 | 37.0 | 46.0 | 43.1 | 46.3 |
| ChatGPT + ReACT | 41.5 | 42.5 | 22.0 | 40.2 | — |
| ToolLLaMA + ReACT | 25.0 | 30.5 | 25.0 | 29.0 | 47.0 |
| Claude-2 + DFSDT | 20.5 | 17.0 | 28.0 | 22.6 | 43.5 |
| Vicuna / Alpaca (ReACT & DFSDT) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

来源：[Table 4](https://arxiv.org/html/2307.16789)。

- **核心对比支持的结论**：推理搜索策略的增益远大于单纯更换底层模型：引入 DFSDT 回溯搜索后，ChatGPT 平均通过率从 ReACT 的 40.2% 跃升至 64.8%（+24.6 个百分点），GPT-4 从 57.2% 升至 71.1%（+13.9 个百分点），最难的跨类别多工具子集 I3-Inst 上 ChatGPT 更由 22.0% 提升至 62.0%。通用对话微调模型 Vicuna 与 Alpaca 在两种策略下均为 0.0%，而经 ToolBench 微调的 7B `ToolLLaMA + DFSDT` 达到 66.7%，接入检索器后在 I1-Inst（64.0%）与 I2-Inst（81.5%）甚至高于 Oracle 子集设置（作者归因于检索器引入了替代可用 API）。
- **替代解释与裁判偏差**：`ToolLLaMA + DFSDT` 虽然通过率（66.7%）高于 `ChatGPT + DFSDT`（64.8%），但相对 `ChatGPT-ReACT` 的胜率（60.0%）却低于后者（64.3%），反映出 ChatGPT 裁判对同族输出风格的潜在偏好，且 DFSDT 依赖多分支展开带来的调用成本远高于单路径 ReACT。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

ToolBench 历史价值在于打开大规模真实工具调用赛道，但其分数仅代表 2023 年特定 RapidAPI 快照与 ChatGPT 裁判下的查询求解表现，不能直接外推为长期可复现的跨时代工具能力标尺。

- **核心边界与混杂因素**：第一，**外部 API 衰减（API Rot）**——RapidAPI 第三方接口频繁下线、限流或变更返回格式，导致原版测试集在发布数月后即出现大量不可达错误（直接催生了缓存/模拟接口的 StableToolBench）；第二，**LLM 裁判偏差**——ToolEval 绑定 ChatGPT 既作数据生成者又作评测裁判，存在同族偏好与“误判不可解”噪声；第三，**任务形态局限**——几乎全为单轮只读信息查询，不涉及数据库写状态变更、副作用审计、业务策略合规或多轮用户协同。
- **未覆盖缺口与下一坐标**：后续基准必须消除外部在线服务漂移与单裁判噪声，转向自包含确定性沙箱、抽象语法树/数据库终态程序化校验与多轮有状态交互（正是 BFCL、WorkBench、τ-bench 与 AppWorld 随后补齐的核心坐标）。
<!-- EVIDENCE:limitations:END -->
