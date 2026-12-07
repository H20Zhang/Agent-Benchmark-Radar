# ComplexFuncBench：128K 长上下文多步约束函数调用基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-01-17` · [原始来源](https://arxiv.org/html/2501.10132)<br>
> **Claude-3.5-Sonnet — Overall Success: 61.00%** (Call Acc 79.27% / Cross 57.00%)；**GPT-4o — Overall Success: 60.50%** (Call Acc 80.55% / Cross 42.75%)；**GLM-4-Long — Overall Success: 57.10%** (Call Acc 76.35% / Cross 40.50%)<br>
> <sub>原文表 2，12 款 128K 上下文模型在 1,000 样本上的总体任务成功率（Overall Success %），贪心解码（max_tokens=2048）。<em>评测基于真实在线旅行 API 返回的大体积 JSON，且最终回复完整度/正确性由 GPT-4o 裁判打分（0–2）；Llama-3.1 全系在长上下文多步工具调用中出现极低成功率（0.10%–4.00%）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](complexfuncbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/complexfuncbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · ↗ 过渡 (Transition) · `2025-01-17` |
| **核心考察** | 清华 THUDM 发布的 128K 长上下文复杂函数调用基准，包含 1,000 条真实旅行预订多步 API 样本，重点检验约束推理、超长加密参数回填与跨领域组合调用。 |
| **评测维度** | `函数与 API 调用` · `多步 API 组合编程` · `文档与语料库` · `网页与实时搜索` · `回答质量` · `执行成功` · `轨迹质量` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2501.10132) · [💻 代码](https://github.com/THUDM/ComplexFuncBench) · [📊 结构化结果 JSON](../data/results/complexfuncbench.json) · [📚 引用 67](https://www.semanticscholar.org/paper/3898d9cd946fd5bbc4ee50ce2a71834d9e2663fd) |
| **相关评测** | [MCP-Bench](mcp-bench.md) · [MCP-Atlas](mcp-atlas.md) · [ToolBench (ToolLLM)](toolbench.md) · [DynamicMCPBench](dynamicmcpbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/complexfuncbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/complexfuncbench-light.svg" />
  <img alt="ComplexFuncBench 主轨道成绩对比图（Overall Success (%)）" src="../assets/charts/complexfuncbench-light.svg" width="100%" />
</picture>

<sub>Overall Success (%) · 24 条已记录结果 · 12 个骨干模型 · 已记录最佳：61%（Native FC (greedy) / Claude 3.5 Sonnet） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/complexfuncbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文数据构造、13 类复杂参数定义、ComplexEval 自动评测流水线、表 1–5 与附录 B 实验设定，并核验官方 GitHub 仓库可访问；未复现实验。

[arXiv:2501.10132](https://arxiv.org/html/2501.10132) · [Official code](https://github.com/THUDM/ComplexFuncBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

清华大学 THUDM 发布的 ComplexFuncBench 精准切中真实生产 API 调用中被早期短文本基准忽略的痛点——**超长真实 JSON 返回载荷（高达 128K tokens）、多步隐式约束筛选与不透明长参数值精确回填**。

- **五类真实预订场景与 1,000 条人工校验样本**：数据集对接真实在线旅行 API，覆盖 **Hotels（150）、Flights（150）、Car Rental（150）、Attraction（150）与 Cross-domain（400）** 共 1,000 题（表 3：平均 3.26 步、5.07 次函数调用）。表 4 梳理了 13 类真实复杂参数：模型不仅要从冗长返回中精确复制数十至上百字符的 Base64 `token`、`key`、`slug`、`id` 与嵌套多程航段 `legs`，还需先调取过滤器字典将“泳池+免费 Wi-Fi”等自然语言约束推理映射为 `facility::433, facility::107` 等隐式参数代码。
- **ComplexEval 自动评测框架**：面对真实多步动态返回，ComplexEval 通过**动态更新标准调用链（Golden Function Call Updating）**解决前置检索结果变化导致的后续参数漂移，同时结合精确匹配与 LLM 语义匹配计算端到端任务成功率（Overall Success）与步级调用准确率（Call Acc），并由 GPT-4o 对最终自然语言回复做 0–2 分完整度与正确性打分。
- **相比既有基准的演化**：它把函数调用评测从 BFCL v1/v2 的短参数 AST 匹配推进到“128K 长上下文检索 × 多步约束规划 × 真实 API 载荷解析”的交叉地带，预演了后来 MCP-Universe 中工具返回撑爆上下文的核心难题。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

表 2 统一选取 12 款支持 128K 上下文窗口的模型（5 款闭源：`Claude-3.5-Sonnet/Haiku`、`GPT-4o`、`GPT-4-Turbo`、`GLM-4-Long`；7 款开源：`Qwen2.5-7B/72B`、`GLM-4-9B`、`Mistral Large 2`、`Llama-3.1-8B/70B/405B`），全部采用贪心解码、单步最大输出 2,048 tokens、`tool_choice='auto'`。

- **单域与跨域双层观察**：400 条 Cross-domain 样本要求串联多个服务（平均 3.50 步、6.00 次调用，例如先查航班落地机场再按落地时间 1 小时后订接机与附近酒店），是区分顶尖模型的最大分水岭。
- **双轨指标拆分**：我们以端到端总体成功率（Overall Success %）作为主轨道，步级调用准确率（Call Acc %）列为辅助轨道，防止高达 ~80% 的单步准确率掩盖链式错误放大效应。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2：12 款 128K 模型在 1,000 条样本上的总体成功率（Overall Success %）、步级调用准确率（Call Acc %）、400 条跨域子集成功率（Cross %）及 GPT-4o 评定回复正确性（0–2）。

| 系统 / 模型 | 总成功率 (%) | 步级调用准确率 (%) | 跨域成功率 (%) | 回复正确性 (0–2) |
|---|---|---|---|---|
| Claude-3.5-Sonnet | 61.00 | 79.27 | 57.00 | 1.85 |
| GPT-4o | 60.50 | 80.55 | 42.75 | 1.75 |
| GLM-4-Long | 57.10 | 76.35 | 40.50 | 1.74 |
| GPT-4-Turbo | 49.50 | 71.38 | 41.75 | 1.81 |
| Claude-3.5-Haiku | 45.80 | 69.50 | 38.00 | 1.71 |
| Qwen2.5-72B | 40.10 | 58.32 | 31.50 | 1.75 |
| Mistral Large 2 | 20.10 | 48.78 | 10.50 | 1.00 |
| GLM-4-9B | 9.40 | 27.97 | 2.00 | 1.03 |
| Qwen2.5-7B | 5.00 | 18.19 | 4.50 | 1.47 |
| Llama-3.1-405B | 4.00 | 11.87 | 1.00 | 0.30 |
| Llama-3.1-70B | 2.70 | 8.17 | 1.50 | 0.36 |
| Llama-3.1-8B | 0.10 | 1.34 | 0.00 | 0.09 |

来源：[Table 2](https://arxiv.org/html/2501.10132)。

- **核心对比支持的结论**：端到端总体成功率上，`Claude-3.5-Sonnet` 以 **61.00%** 微弱领先 `GPT-4o`（**60.50%**），`GLM-4-Long` 达 **57.10%** 位居第三。但细看子项呈现明显互补：`GPT-4o` 在四个单域（Hotels 70.00%、Attraction 82.00%）和步级 Call Acc（**80.55%** vs. 79.27%）上高于 `Claude-3.5-Sonnet`，却在最难的 400 条跨域任务上跌至 **42.75%**，落后 `Claude-3.5-Sonnet`（**57.00%**）逾 14 个百分点。
- **开源模型长上下文工具调用断层**：开源阵营仅 `Qwen2.5-72B`（**40.10%**）和 `Mistral Large 2`（**20.10%**）勉强可用，10B 以下模型全部低于 10%（`GLM-4-9B` 9.40%、`Qwen2.5-7B` 5.00%）；令人震惊的是 `Llama-3.1` 全系在长上下文原生函数调用下几乎彻底失效（405B 仅 **4.00%**、70B **2.70%**、8B **0.10%**），暴露当时开源长文本模型在超长 JSON 工具返回中保持结构化输出格式的严重短板。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

ComplexFuncBench 精准揭示了长上下文真实 API 载荷对函数调用的毁灭性放大效应，但其垂直范围与在线 API 依赖构成重要使用限制。

- **核心边界与混杂因素**：第一，**单一旅行预订垂直域**——全部 1,000 题源自同类旅行/酒店/租车接口，无法替代跨行业、代码或企业内部系统评测；第二，**真实在线 API 时效漂移**——尽管 ComplexEval 引入标准调用动态更新机制，外部接口停服、限流或数据结构变更仍会影响长期复现性；第三，**LLM 裁判偏差**——部分非严格匹配步骤及最终回复打分依赖 GPT-4o，存在潜在同族偏好；第四，**静态论文快照**——截至 2026 年底无持续维护榜单覆盖 2025–2026 推理旗舰模型。
- **未覆盖缺口与下一坐标**：后续工作应将长上下文载荷挑战迁移到可本地复现的多服务器生态（MCP-Universe、MCP-Bench），并结合确定性执行环境校验端到端副作用。
<!-- EVIDENCE:limitations:END -->
