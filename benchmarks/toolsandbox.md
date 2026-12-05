# ToolSandbox：有状态隐式依赖与里程碑过程评分交互式工具基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-08-08` · [原始来源](https://arxiv.org/html/2408.04682)<br>
> **GPT-4o-2024-05-13 — Avg Similarity Score: 73.0** (1,032 场景默认提示（SD 84.0 / II 42.0）)；**Claude-3-Opus-20240229 — Avg Similarity Score: 69.2** (1,032 场景默认提示（SD 74.5 / II 57.3）)；**GPT-3.5-Turbo-0125 — Avg Similarity Score: 65.6** (1,032 场景默认提示（SD 82.6 / II 22.3）)<br>
> <sub>原文表 5，13 款闭源与开源模型在 1,032 个场景上的默认提示平均里程碑相似度得分（0–100，越高越好）。<em>表 9 显示加入 ReAct 提示仅带来微小提升（GPT-4o 73.0→73.6）；另外“信息不足（II）”子项中极弱模型可能因直接不调用工具而获得虚高分数，须结合总分与 SD/C 子项共同解读。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](toolsandbox.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/toolsandbox.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · ↗ 过渡 (Transition) · `2024-08-08` |
| **核心考察** | 苹果推出的 1,032 个有状态对话工具场景基准，以隐式状态依赖、参数规范化、信息不足拒答与里程碑/雷区 DAG 过程匹配度系统评测多轮工具调用。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `多轮用户协同交互` · `多步 API 组合编程` · `对话与长期历史` · `数据库与表格` · `执行成功` · `轨迹质量` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2408.04682) · [💻 代码](https://github.com/apple/ToolSandbox) · [📊 结构化结果 JSON](../data/results/toolsandbox.json) · [📚 引用 447](https://www.semanticscholar.org/paper/7738e909d563d84fbd4ab5cb6aacf62c84fe2ab9) |
| **相关评测** | [τ-Knowledge](tau-knowledge.md) · [τ²-Bench](tau2-bench.md) · [CRM-Agent-Bench](crm-agent-bench.md) · [Thinkingbox](thinkingbox.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/toolsandbox-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/toolsandbox-light.svg" />
  <img alt="ToolSandbox 主轨道成绩对比图（Average Milestone Similarity (0–100)）" src="../assets/charts/toolsandbox-light.svg" width="100%" />
</picture>

<sub>Average Milestone Similarity (0–100) (%) · 20 条已记录结果 · 13 个骨干模型 · 已记录最佳：73%（Default Prompting / GPT-4o） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/toolsandbox.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文设计机制（状态数据库、消息总线、里程碑/雷区 DAG）、表 1–11 与第 7 节局限性，并核验官方 Apple GitHub 仓库可访问；未复现实验。

[arXiv:2408.04682](https://arxiv.org/html/2408.04682) · [Official code](https://github.com/apple/ToolSandbox)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Apple 提出的 ToolSandbox 是从静态函数调用走向真实个人助理执行环境的关键过渡基准：它首次将**有状态工具执行、跨工具隐式状态依赖、在线动态用户模拟，以及面向任意轨迹的里程碑/雷区（Milestone & Minefield）DAG 过程评分**统一在同一评测架构中。

- **隐式状态依赖与四类真实挑战**：沙箱内置基于 SQLite 的本地设备世界状态（通讯录、短信、提醒事项与 Wi-Fi/蜂窝/低电量/定位设置）及 34 个工具，构造 1,032 个人工编写场景（表 4：平均 13.9 轮对话、3.80 次工具调用）。除单/多工具调用与单/多轮用户交互外，重点考察三类难题：**状态依赖（SD，192 例）**——工具调用受隐式前置设备状态制约（如蜂窝和 Wi-Fi 均关闭时必须先开启网络才能发送消息或查询天气）；**参数规范化（C，472 例）**——将相对时间、地名或称谓转换为严格时间戳、经纬度或联系人 ID；**信息不足（II，224 例）**——识别缺失条件并主动向用户追问或拒答。
- **Milestone & Minefield DAG 动态轨迹匹配**：不同于只比对最终数据库状态的 τ-bench 或静态 AST 的 BFCL，ToolSandbox 为每个场景定义由必达中间/终点状态节点构成的里程碑 DAG $G_{M+}$ 以及禁止触发的雷区状态 $M_-$，在轨迹快照序列上求解最优匹配得分（0–100），既允许不同合理执行路径，又能精确惩罚破坏顺序或触发副作用的中间错误。
- **相比既有基准的演进增量**：它填补了“无状态 REST 列表（ToolBench/BFCL v1）”与“粗粒度终态哈希（τ-bench）”之间的过程测量空白，并系统引入干扰工具数量（0/3/10 DT）与工具名/参数扰动（TNS/TDS/ADS/ATS）鲁棒性测试。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

表 5 在全部 1,032 个场景上评测了 13 款模型（7 款闭源：GPT-4o、GPT-4-0125-Preview、GPT-3.5-Turbo、Claude-3 Opus/Sonnet/Haiku、Gemini-1.5-Pro；以及 Gemini-1.0-Pro 与 5 款开源模型：Hermes-2-Pro-Mistral-7B、Mistral-7B-Instruct-v0.3、Command-R/R+、Gorilla-Openfunctions-v2），采用统一消息总线与 GPT-4o 驱动的在线用户模拟器（最大 30 轮）。

- **模拟器误差与提示消融校准**：表 2–3 专门量化了用户模拟器自身可靠性——加入知识边界提示与示例后，模拟器在 4 次重复试验中仍存在约 **8.0%** 的总误差（6.4%–7.2% 幻觉 + 0.9%–1.4% 指令违背）。表 9 对 4 款闭源旗舰对比默认提示与 ReAct 提示，发现 ReAct 仅带来微弱收益（`GPT-4o` 73.0 → 73.6、`Claude-3-Opus` 69.2 → 69.3），说明多轮环境反馈本身已充当外部推理循环。
- **开源接口能力差异**：表 10 指出 `Gorilla-Openfunctions-v2` 与 HuggingFace 权重版 `Command-R/R+` 当时缺乏消费工具返回结果的对话模板，导致平均轮数耗尽至 24.2–30.0 轮（表 11），在状态依赖（SD）上几乎归零（0.0–4.0）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 5：13 款模型在 1,032 个有状态对话场景上的默认提示平均相似度（Avg）、隐式状态依赖（SD）、参数规范化（C）与信息不足（II）分项得分（0–100）。

| 系统 / 模型 | 总均值 (Avg) | 状态依赖 (SD) | 参数规范化 (C) | 信息不足 (II) |
|---|---|---|---|---|
| GPT-4o-2024-05-13 | 73.0 | 84.0 | 76.6 | 42.0 |
| Claude-3-Opus-20240229 | 69.2 | 74.5 | 71.1 | 57.3 |
| GPT-3.5-Turbo-0125 | 65.6 | 82.6 | 70.4 | 22.3 |
| GPT-4-0125-Preview | 64.3 | 69.2 | 65.2 | 33.6 |
| Claude-3-Sonnet-20240229 | 63.8 | 84.5 | 65.5 | 44.2 |
| Gemini-1.5-Pro-001 | 60.4 | 70.5 | 51.6 | 76.2 |
| Claude-3-Haiku-20240307 | 54.9 | 69.5 | 54.4 | 39.4 |
| Gemini-1.0-Pro | 38.1 | 39.3 | 18.2 | 65.5 |
| Hermes-2-Pro-Mistral-7B | 31.4 | 27.1 | 19.9 | 48.3 |
| Mistral-7B-Instruct-v0.3 | 29.8 | 19.5 | 6.1 | 76.8 |
| C4AI-Command-R-v01 | 26.2 | 3.1 | 18.0 | 47.8 |
| Gorilla-Openfunctions-v2 | 25.6 | 0.0 | 8.9 | 69.2 |
| C4AI-Command R+ | 24.7 | 4.0 | 19.4 | 35.3 |

来源：[Table 5](https://arxiv.org/html/2408.04682)。

- **核心对比支持的结论**：在 1,032 个场景总均值上，`GPT-4o-2024-05-13` 以 **73.0** 位居第一，`Claude-3-Opus`（**69.2**）与 `GPT-3.5-Turbo`（65.6）紧随其后；然而即便最强的闭源模型距离满分仍有 27 分缺口，而当时开源模型整体落在 **24.7–31.4**，与闭源阵营拉开逾 40 分断层。
- **能力维度分化与“信息不足”反常现象**：在状态依赖（SD）与参数规范化（C）上，`GPT-4o`（84.0 / 76.6）与 `Claude-3-Sonnet`（84.5 / 65.5）显著领先；但在信息不足（II）子项上，`GPT-4o` 骤降至 **42.0**（`GPT-3.5-Turbo` 仅 **22.3**），反映其过度自信、倾向臆造参数强行调用，而 `Gemini-1.5-Pro`（**76.2**）与 `Claude-3-Opus`（**57.3**）则更善于识别缺失条件。值得注意的是，`Mistral-7B`（76.8）与 `Gorilla-v2`（69.2）在 II 上的高分很大程度上源于工具调用能力本身薄弱而“被动不触发雷区”，绝不能脱离总分单独解读。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

ToolSandbox 在过程轨迹评分与隐式状态依赖设计上极具启发性，但作为 2024 年 8 月静态快照存在明确扩展与解耦边界。

- **核心边界与混杂因素**：第一，**人工里程碑标注难以规模化**（原文第 7 节）——为每个场景手写必达中间里程碑与雷区依赖对 34 个工具细节的深度人工迭代，难以低成本拓展到数百个企业 API；第二，**8% 模拟器噪声与接口模板差异**——用户模拟器偶发幻觉会直接污染单次轨迹，且早期开源模型缺乏 tool-role 模板使其表现被低估；第三，**II 指标与能力坍塌混淆**——完全拒绝调用工具的弱模型在信息不足题上反而得高分。
- **未覆盖缺口与下一坐标**：后续评测（如 BFCL v3/v4、τ²-Bench、AppWorld 与 MCP-Universe）需在保持严格状态核验的同时，覆盖百级以上跨应用 API、真实 MCP 服务器与用户侧共同操作工具的双控场景。
<!-- EVIDENCE:limitations:END -->
