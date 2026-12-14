# SmartGridBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.00963v1)<br>
> **Verified Plan-Execute MCP (Cell Z · Llama-3.1-8B) — Judge Pass (%): 55.5%** (7 组最高通过率（86/155，均分 0.599）)；**Verified PE + Self-Ask MCP (Cell ZS · Llama-3.1-8B) — Judge Pass (%): 51.6%** (最高均分 0.620（80/155；对照直接 AaT 43.2%、MCP AaT 36.8%）)<br>
> <sub>表 3：冻结后 31 项核心变压器运维场景 × 5 轮重复（每组 155 次评判轨迹，执行器固定为 Llama-3.1-8B-Instruct）上 7 种传输与编排单元的评判通过率（%）与均分。<em>主矩阵仅评测 Llama-3.1-8B-Instruct 且采用单一 LLM 裁判、未报告置信区间；合成 DGA 数据分布与真实电网样本仍有偏差。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](smartgridbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/smartgridbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 面向智能电网电力变压器运维的 AssetOpsBench 扩展基准（36 项验证场景、IoT/FMSR/TSFM/WO 四工具域、2,420 条评判轨迹），将 MCP 协议传输开销与编排架构（Agent-as-Tool vs Plan-Execute/验证/Self-Ask）正交解耦并评测四级失效缓解阶梯。 |
| **评测维度** | `MCP 与多工具编排` · `企业业务流与 CRM` · `职场办公自动化` · `多步 API 组合编程` · `数据库与表格` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.00963v1) · [💻 代码](https://github.com/HPML6998-S26-Team13/hpml-assetopsbench-smart-grid-mcp) · [📦 数据](https://huggingface.co/datasets/garn-garn/smartgridbench-review-artifact) · [📊 结构化结果 JSON](../data/results/smartgridbench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/0cd732e2364d7be10f0208c89bde9860b7fce183) |
| **相关评测** | [MS-Eval](ms-eval.md) · [EnterpriseOps-Gym](enterpriseops-gym.md) · [Context2Agent Bench](context2agent-bench.md) · [EnterpriseSim](enterprisesim.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/smartgridbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/smartgridbench-light.svg" />
  <img alt="SmartGridBench 主轨道成绩对比图（Judge Pass (%)）" src="../assets/charts/smartgridbench-light.svg" width="100%" />
</picture>

<sub>Judge Pass (%) · 8 条已记录结果 · 2 个骨干模型 · 已记录最佳：55.5%（Verified Plan-Execute MCP (Cell Z) / Llama 3.1 8B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/smartgridbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 SmartGridBench 原文全部 10 节与附录 A–C（含四工具域表 1、双轴实验单元表 2、31 场景核心质量表 3、A100 延迟队列表 4、四级失效缓解阶梯表 5、第 5.3 节 70B 补充组、第 6 节 MAST 失效审计及第 7 节局限性），并核验 GitHub 代码仓与 HuggingFace 审稿数据集在线可访问；未复现实验。

[arXiv:2612.00963v1](https://arxiv.org/html/2612.00963v1) · [GitHub repository (checked 2026-12-14)](https://github.com/HPML6998-S26-Team13/hpml-assetopsbench-smart-grid-mcp) · [HuggingFace review artifact (checked 2026-12-14)](https://huggingface.co/datasets/garn-garn/smartgridbench-review-artifact)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

SmartGridBench（哥伦比亚大学，获 IBM Research AssetOpsBench 团队指导）面向**智能电网电力变压器诊断与运维工作流**，着力回答多数工具智能体榜单混为一谈的系统归因难题：工业多工具智能体的质量与时延变化，究竟源于 **MCP 协议传输层**、**编排架构（Agent-as-Tool vs. Plan-Execute）**，还是**推理增强与证据核算机制**？

- **四工具域与许可洁净合成变压器机群**：基准将公开变压器数据集统一关联到共享的合成 `transformer_id` 主键，令智能体能在单条轨迹内围绕同一资产协同调用四大工具域（表 1）：`IoT`（遥测与资产元数据）、`FMSR`（溶解气体分析 DGA 与 IEC/IEEE 故障模式推理）、`TSFM`（退化与异常时序预测）以及 `WO`（维修工单创建与优先级排序）。全部 36 项验证场景（31 项人工编写 + 5 项经人工处置与边界审查后晋升的生成场景，另有 10 项近似重复生成候选被拒及 5 项负向 schema 测试夹具）同时通过**进程内直接 Python 工具**与 **MCP 服务器**两套表面暴露。
- **双轴正交对照与相比既有 MCP 基准的演化**：不同于只测单次 MCP 工具调用准确率的 [MCP-Universe](mcp-universe.md)、[MCP-Bench](mcp-bench.md) 或 [MCP-Atlas](mcp-atlas.md)，SmartGridBench 以 `Cell B`（Agent-as-Tool MCP 基线）为共享锚点，在实验 1 中固定编排方式对比直接调用（`A`）、标准 MCP（`B`）、优化 MCP 传输（`C`）与优化推理服务栈（`D`）；在实验 2 中固定 MCP 协议对比 Agent-as-Tool（`B`）、Plan-Execute（`Y`）、带验证 Plan-Execute（`Z`）及其 Self-Ask 变体（`YS`/`ZS`），并将全部日志、延迟、裁判记录与失败分类（1,276 条论文级失败记录对齐 MAST 失效分类）纳入同一可审计产物契约。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SmartGridBench 通过分层证据队列、固定证据注册表门禁与分离样本披露，防止不同规模实验结果混排误导结论。

- **核心矩阵、延迟队列与 70B 补充组**：所有论文表格均由 `evidence_registry.csv` 从 3,716 条总评测记录中筛选出的 **2,420 条论文级评判轨迹**生成。主质量矩阵（表 3）在冻结后的 31 项人工核心场景上每组运行 5 次（每组 155 次轨迹），执行器固定为 A100 上的 `Llama-3.1-8B-Instruct`，裁判统一采用 watsonx 托管的 `Llama-4-Maverick-17B-128E-Instruct (FP8)`，沿 AssetOpsBench 六维细则（任务完成、数据检索准确度、泛化结果验证、工具顺序、清晰度与无幻觉）逐项打分（每满足一维得 1/6，得分 ≥ 0.6 即至少满足 4 维判为通过）。延迟对比（表 4）严格限定于硬件和计时产物对齐的最终 6 场景 × 5 轮 A100 队列（每组 30 轨迹）；Hosted-70B（`Llama-3.3-70B-Instruct`）仅作为小样本复核补充（AaT 45 轨迹、PE 系 75 轨迹），不与 8B 矩阵混排。
- **失败审计与四级缓解阶梯**：作者对 46 条按实验单元与自动标签分层的失败轨迹执行人工核查（42 条确认、1 条建议重标、3 条证据薄弱；具 MAST 标签样本中 34 条属任务验证失效、9 条属多代理编排失效），并在 15 场景 × 5 轮（75 轨迹/档）上评估基线 → 证据守卫（evidence guard）→ 修复（repair）→ 故障风险裁决（adjudication）四级缓解阶梯（表 5）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 3：冻结后 31 项核心智能电网变压器运维场景 × 5 次重复（每组 155 次评判轨迹，执行模型固定为 Llama-3.1-8B-Instruct，裁判为 Llama-4-Maverick-17B-128E-Instruct FP8，6 维得分 ≥0.6 计通过）上 7 种传输/编排架构的评判均分与通过率（%）。

| 架构单元 | 轴向定位 | 评判轨迹数 | 评判均分 | 通过数 | Judge Pass (%) |
|---|---|---|---|---|---|
| Z (Verified Plan-Execute MCP) | Orchestration | 155 | 0.599 | 86 | 55.5 |
| ZS (Verified PE + Self-Ask MCP) | Follow-on | 155 | 0.620 | 80 | 51.6 |
| YS (Plan-Execute + Self-Ask MCP) | Follow-on | 155 | 0.606 | 78 | 50.3 |
| Y (Plan-Execute MCP) | Orchestration | 155 | 0.582 | 76 | 49.0 |
| A (Agent-as-Tool Direct) | Transport | 155 | 0.474 | 67 | 43.2 |
| C (Agent-as-Tool Optimized MCP) | Transport | 155 | 0.473 | 61 | 39.4 |
| B (Agent-as-Tool MCP Baseline) | Shared Anchor | 155 | 0.442 | 57 | 36.8 |

来源：[Table 3; Table 4; Table 5](https://arxiv.org/html/2612.00963v1)。

- **协议传输与编排策略的核心实证分离**：第一，将直接 Python 工具切换为 MCP 标准化表面（`A → B`）并未带来质量增益，反而使通过率从 **43.2% 降至 36.8%**（均分 0.474 → 0.442），并在表 4 匹配队列中将 p50 延迟由 8.51s 推高至 12.22s；优化 MCP 传输（`C`）仅追回均分（0.473）却未追回通过率（39.4%）。第二，在同样使用 MCP 的前提下，将编排由 Agent-as-Tool 换为 Plan-Execute 系列显著拉升通过率：`Verified Plan-Execute (Z)` 拿下最高通过率 **55.5%**（86/155，+18.7 pp 于锚点 `B`），代价值是 p50/p95 延迟飙升至 37.92s / 94.93s；叠加 `Self-Ask` 在 `ZS` 上取得最高均分 **0.620**，却反而把通过率压低至 51.6%。
- **70B 复核与四级缓解的反直觉警示**：托管 `Llama-3.3-70B-Instruct` 补充组在 `ZS` 上最高仅达均分 0.644、通过率 **52.0%**（39/75），说明单靠扩大模型参数无法替代扎实的工具接地与验证；表 5 四级缓解阶梯进一步揭示“检测不等于提分”——只有 `ZS` 轨道上的 `repair` 带来微弱正增益（36/75 → 37/75，+1 pass），而 `evidence guard` 与 `adjudication` 因暴露未决证据冲突使两轨道通过数反降 1–9 次（如 `YS` 裁决档由 40/75 跌至 31/75）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

SmartGridBench 为工业 MCP 系统的延迟—质量—审计权衡提供了高度透明的工程样本，但数据真实度、模型覆盖面与统计不确定度仍限制其直接作为通用模型榜单使用。

- **关键局限与混杂因素**：第一，合成变压器机群虽通过 IEC/IEEE 范围校验，但独立统计真实性检验表明其小规模合成 DGA 分布尚未匹配真实已标注 DGA 样本分布，因此仅具操作合理性而非真实现网分布保真度；第二，核心 155 轨迹矩阵仅固定评测单一小模型 `Llama-3.1-8B-Instruct`，70B 仅做 45/75 轨迹小样本补充，且缺乏闭源或最新开源前沿模型对照，因此尚不能排除“强推理模型在 MCP 直接工具上差距收窄”的交互效应；第三，全部通过判定依赖单一 LLM 裁判（`Llama-4-Maverick-17B-128E-Instruct`）而非电网工程师全量真值验收，且论文仅报告重复均值与通过数，未给出置信区间或显著性检验，延迟结论也仅基于 6 个场景。
- **未覆盖缺口与下一步控制**：基准当前不含真实电网告警噪声、并发多资产抢修调度与不可逆停电操作安全拦截；下一步控制应在完整 36 场景（及扩容后基于真实现网统计分布校准的 DGA 语料）上横向评测多款前沿与开源模型、引入带置信区间的跨家族裁判及领域工程师盲审校准，并将 A100 延迟剖析扩展至全场景集。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.00963v1](https://arxiv.org/html/2612.00963v1) · [GitHub Repo](https://github.com/HPML6998-S26-Team13/hpml-assetopsbench-smart-grid-mcp) · [HuggingFace Artifact](https://huggingface.co/datasets/garn-garn/smartgridbench-review-artifact)
