# MS-Eval：面向 MCP 密集工作场景的子代理委派与编排质量基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-10-16` · [原始来源](https://arxiv.org/html/2610.22869v1)<br>
> **GLM-5.3 (MAD-SAE Spec) — MAD-SAE Quality (MSQ): 24.6%** (8模型实用变体最高（F1_hit 51.1%）)；**Qwen-3.8-Max (MAD-SAE Spec) — MAD-SAE Quality (MSQ): 22.7%** (8模型实用变体次高（ΔSR +10.2 pp）)<br>
> <sub>表1(b)（MS-Eval 166 项 MCP 密集工作任务、Kimi-Code 受控框架、MAD-SAE Spec 变体）上 8 个前沿模型的综合质量指数 MSQ（%）及表 1(a) Oracle 参考上界。<em>即便注入黄金委派先验的 Oracle 上界也仅达 39.1% MSQ；全部评测运行在 Kimi-Code 单一受控框架内。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ms-eval.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ms-eval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-10-16` |
| **核心考察** | 从 Toolathlon-Gym 覆盖 8 大 MCP 密集工作场景中精炼并标注 166 项含最优委派先验的任务（89 项需委派、77 项无需委派），在受控 Kimi-Code 框架下系统对比单代理与四类主从委派范式（Gen/Spec/Plan-1st/Oracle），以 MSQ 指数联合量化委派恰当性与相对单代理的净效用。 |
| **评测维度** | `MCP 与多工具编排` · `企业业务流与 CRM` · `职场办公自动化` · `多步 API 组合编程` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2610.22869v1) · [💻 代码](https://github.com/LINs-lab/MS-Eval) · [📊 结构化结果 JSON](../data/results/ms-eval.json) · [📚 引用 1](https://www.semanticscholar.org/paper/54a99df071dfd2b6880e3ed75d6c3c578283d54d) |
| **相关评测** | [SmartGridBench](smartgridbench.md) · [EnterpriseOps-Gym](enterpriseops-gym.md) · [Context2Agent Bench](context2agent-bench.md) · [FrontierCowork](frontiercowork.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ms-eval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ms-eval-light.svg" />
  <img alt="MS-Eval 主轨道成绩对比图（MAD-SAE Quality MSQ (%)）" src="../assets/charts/ms-eval-light.svg" width="100%" />
</picture>

<sub>MAD-SAE Quality MSQ (%) · 20 条已记录结果 · 7 个骨干模型 · 已记录最佳：24.6%（MAD-SAE (Spec · Kimi-Code) / GLM-5.3） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ms-eval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 MAD-SAE 范式与四类变体定义、166 题委派先验标注、Kimi-Code 受控运行框架、MSQ 指标公式、表 1–10（含变体对照、8 模型 Spec 全榜、定价与案例归因统计），并核验官方 GitHub 仓库可访问；未复现执行。

[arXiv:2610.22869v1](https://arxiv.org/html/2610.22869v1) · [Official code and evaluation kit](https://github.com/LINs-lab/MS-Eval)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

MS-Eval 瞄准现代编程与办公代理框架（Claude Code、Codex、Cursor、Kimi-Code）广泛采用却长期缺乏定量评测的运行时范式——**主代理委派与子代理执行（MAD-SAE）**——检验多代理并行分治在真实 MCP 密集工作流中究竟带来净收益还是额外开销。

- **166 项 MCP 密集任务与黄金委派先验**：基准从 Toolathlon-Gym 本地部署的 MCP 与数据库环境中精选并校准 166 项长程任务，覆盖学习管理系统（LMS）、企业数仓（EDW）、电商、股市、铁路、视频平台、学术研究与餐饮 8 大真实场景，并为每题人工标注黄金委派先验（何时发起并行波次、委派何种只读/可写子代理及拆分粒度），将全集划分为 **89 项需委派任务（`D_need`）**与 **77 项单代理已足够高效的任务（`D_no-need`）**。
- **相比既有基准的演化与 MSQ 综合指数**：相比只算成功率的 MultiAgentBench 或仅测短程推理的单多代理对比，MS-Eval 在同一 Kimi-Code 运行器中同时衡量**委派恰当性（DA）**——漏委派率 `UDR`、过委派率 `ODR` 及经 24 类语义标签与二分图最大匹配计算的波次子代理命中 `F1_hit`——与相对单代理基线的三项归一化**编排效用（OU）**：任务成功率 `U_p`、关键路径步数效率 `U_e` 与 API 计费成本 `U_c`（50% 为与单代理持平，低于 50% 即负收益），最终合成 `MSQ = F1_hit × (U_p + U_e + U_c) / 3`，使高编排效用唯有建立在合理委派之上才获满分。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

所有实验在统一修改的开源 Kimi-Code 运行器上执行，禁用内置技能与宿主终端（终端按任务经受控本地模拟 MCP 提供），主代理与每个隔离上下文子代理均配置 128K 上下文、100 步交互上限与 7,200 秒预算，并限制 `AgentSwarm` 最多 128 并发子代理、连续 6 次重复调用即熔断。

- **四类 MAD-SAE 变体与 8 前沿模型受控对比**：表 1(a) 在 DeepSeek-V4-Flash-0731 上头对头比较 `Gen`（通用 Planner/Explorer/Coder）、`Spec`（领域专业化 4 只读 + 2 可写子代理 + Planner）、`Plan-1st`（强制先调 Planner）与注入黄金先验的 `Oracle` 上界；表 1(b) 与表 6 在最佳实用变体 `Spec` 下横评 6 个开源模型（GLM-5.3、Qwen-3.8-Max、DeepSeek-V4-Flash-0731、Kimi-K3、GLM-5.3-Flash、MiniMax-M3）与 2 个闭源模型（GPT-5.6-Sol、Claude-Sonnet-5），全部基于 `Toolathlon-Gym` 可执行判分与表 3 公开 API 单价计算 `U_c`，并由 DeepSeek-V4.1-Flash 执行 `F1_hit` 语义打标。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表1(b)：8 个前沿模型在最优实用变体 MAD-SAE (Spec) 下于 MS-Eval 166 项 MCP 密集工作任务上的漏委派率（UDR↓）、过委派率（ODR↓）、子代理命中 F1_hit（↑）、编排效用均值 Avg.（↑）与综合质量指数 MSQ（↑）。

| 系统 / 模型 | UDR↓ | ODR↓ | F1_hit↑ | 效用均值↑ | MSQ↑ |
|---|---|---|---|---|---|
| GLM-5.3 | 8.9% | 64.9% | 51.1% | 48.0% | 24.6% |
| Qwen-3.8-Max | 15.7% | 59.7% | 47.6% | 47.6% | 22.7% |
| DeepSeek-V4-Flash-0731 | 16.8% | 57.1% | 47.4% | 43.8% | 20.8% |
| Kimi-K3 | 50.5% | 16.8% | 34.1% | 52.6% | 17.9% |
| GLM-5.3-Flash | 26.9% | 50.6% | 37.0% | 45.8% | 16.9% |
| GPT-5.6-Sol | 7.8% | 93.5% | 41.0% | 38.0% | 15.6% |
| Claude-Sonnet-5 | 39.3% | 29.8% | 31.4% | 42.3% | 13.2% |
| MiniMax-M3 | 79.7% | 9.0% | 15.5% | 41.0% | 6.3% |

来源：[Table 1(b) (Model Comparison with Spec) & Table 1(a) / Table 6](https://arxiv.org/html/2610.22869v1)。

- **结果支持的核心结论**：在变体对比中，领域专业化 `Spec` 以 20.8% MSQ 显著优于过于保守的 `Gen`（11.6%，UDR 52.8%）与过度委派的 `Plan-1st`（17.6%，ODR 61.0%），而即便注入黄金先验的 `Oracle` 也仅达 **39.1% MSQ**（U_p 49.6%、U_e 53.5%、U_c 23.6%），揭示了“额外成本换并行效率而非必然换高准确率”的本质权衡。在 8 模型 `Spec` 横评中，开源模型包揽前五名：GLM-5.3 以最高 `F1_hit`（51.1%）与 24.6% MSQ 登顶，Qwen-3.8-Max（22.7%，全集 `ΔSR +10.2 pp`）居次，Kimi-K3（17.9%）是唯一同时在性能（U_p 56.4%）、效率（U_e 50.3%）与成本（U_c 50.9%，单题省 $0.4 且 `ΔSR +10.2 pp`）全面击败单代理的模型。
- **闭源模型“双输”与案例归因**：两款闭源模型在受控 Kimi-Code 框架下均遭遇负效用——GPT-5.6-Sol 过委派率高达 **93.5%**（几乎在所有无需委派题上仍启动子代理），单题多花 $4.2 却使全集成功率骤降 **-21.7 pp**（MSQ 15.6%）；Claude-Sonnet-5 全集成功率下降 -4.2 pp（MSQ 13.2%）。全量 1,328 例配对解剖（625 受益 vs 703 受损，表 5–6）进一步表明：48.8%（305 例）的收益其实来自主代理独立求解（MAO），真正由子代理贡献的收益源于上下文卸载（148 例）与并行化（129 例），而失败主要来自冗余委派（124 例）与子代理错误向上传播（占成功转失败的半数以上）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MS-Eval 首次把主从多代理编排的“该不该委派、委派是否划算”量化为可复现的受控指标，但当前结论与单一运行框架及特定计费口径高度耦合。

- **边界与混杂因素**：第一，所有实验均基于 Kimi-Code 框架与统一系统提示词运行，未验证闭源模型在其原生深度调优框架（如 Claude Code、Codex）下是否仍出现 93.5% 过委派或 -21.7 pp 成功率下滑；第二，闭源阵营仅测 GPT-5.6-Sol 与 Claude-Sonnet-5 两款模型，且 `U_c` 对表 3 官方 API 定价（如 GPT-5.6-Sol 高档位输出 $30/M vs GLM-5.3-Flash $0.5/M）高度敏感；第三，`F1_hit` 依赖单一 LLM 语义打标器（DeepSeek-V4.1-Flash 24 标签）且主榜未报告绝对单代理基准成功率数字（表 6 仅给出 `ΔSR`）；第四，近半数（48.8%）的“Spec 受益案例”实际未调用子代理，说明 MAD-SAE 提示词本身改变了单代理行为。
- **未覆盖缺口与下一步控制**：下一步应在 Claude Code、Codex 与 Cursor 原生框架上做跨框架交叉对照，公开绝对 SA/Spec 成功率、引入多人审校的 `F1_hit` 标定，并解耦“委派提示词效应”与“真实多代理并行增益”。
<!-- EVIDENCE:limitations:END -->
