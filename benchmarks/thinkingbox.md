# Thinkingbox：面向有状态企业工作流重复可靠性的 MCP 沙箱与基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-08-20` · [原始来源](https://arxiv.org/html/2608.19741v1)<br>
> **GPT-5.4 — pass@1 (N=20 avg): 65.36%** (单次均分最佳（pass@20=91.12%）)；**GPT-5.4 — pass^20 (20/20 strict): 25.25%** (20次全过可靠性最佳)<br>
> <sub>表4与表11，507 项五域有状态 MCP 业务任务（每题 N=20 次独立试验，T=1.0、medium 推理，终端数据库状态与副作用核验）。<em>代理固定于 T=1.0 与 medium 推理，且用户模拟器与 30 题回复裁判固定为 GPT-5.4-mini；T=1.0 会放大 pass^20 衰减。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](thinkingbox.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/thinkingbox.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-08-20` |
| **核心考察** | 微软等推出的 MCP 兼容工具—代理—用户交互沙箱与 507 项有状态业务工作流基准（零售、差旅、车险、数字银行 IT、咨询 IT/HR 五大域），通过每题 N=20 次重复试验与终端副作用核验揭示“偶然成功与稳定可靠”的巨大鸿沟。 |
| **评测维度** | `MCP 与多工具编排` · `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `多步 API 组合编程` · `对话与长期历史` · `数据库与表格` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.19741v1) · [💻 代码](https://github.com/microsoft/thinkingbox) · [📊 结构化结果 JSON](../data/results/thinkingbox.json) · [📚 引用 9](https://www.semanticscholar.org/paper/80fe8a01cb89f44051c54f0097cbe0ad979ef82b) |
| **相关评测** | [MultiVerse](multiverse.md) · [Context2Agent Bench](context2agent-bench.md) · [EnterpriseSim](enterprisesim.md) · [Cooperation Bench](cooperation-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/thinkingbox-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/thinkingbox-light.svg" />
  <img alt="Thinkingbox 主轨道成绩对比图（pass@1 (%)）" src="../assets/charts/thinkingbox-light.svg" width="100%" />
</picture>

<sub>pass@1 (%) · 24 条已记录结果 · 12 个骨干模型 · 已记录最佳：65.36%（Thinkingbox Sandbox / GPT-5.4） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/thinkingbox.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、POMDP 形式化、五域任务与副作用核验设计、实验参数（表 9–10）、主榜与 20 次重复可靠性表（表 4、表 5、表 11–13），并核验微软官方 GitHub 仓库可访问；未复现实验。

[arXiv:2608.19741v1](https://arxiv.org/html/2608.19741v1) · [Official code](https://github.com/microsoft/thinkingbox)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Thinkingbox 与 Thinkingbox-bench（微软联合匹兹堡大学、西北大学与加州大学欧文分校）针对“一次偶然跑通 ≠ 生产可靠”的痛点，提供可复用 MCP 工具—代理—用户交互沙箱与高重复次数的有状态业务工作流基准。

- **五域 507 项有状态 MCP 工作流与副作用为中心判分**：基准覆盖零售电商（98 题）、差旅酒店（104 题）、汽车保险（100 题）、数字银行内部 IT 支持（104 题）与咨询公司 IT/HR 支持（101 题）共 47 个后端系统、103 张表与 163 个 MCP 读写工具（表 2）。用户目标拆分为开场请求与仅在代理主动追问时才披露的私有事实集；每次尝试结束后，沙箱抽取终端数据库状态与全部副作用（`477` 题纯数据库状态检查 + `30` 题附加二值回复合规量表），按合取条件拒绝遗漏、错误实体或越权连带修改，同时允许不同合法调用路径通过。
- **20 次高重复可靠性与弱裁判反证**：不同于单次或 3 次测试，主实验对每道题执行 `N=20` 次独立重置试验，并排衡量单次均分 `pass@1`、至少成功一次 `pass@20` 与全部 20 次皆过 `pass^20`。表 12 的回溯消融更是揭示惊人漏洞：在被可执行数据库检查判负的全部失败试验中，**84.86%** 表面正常终止，**80.88%** 成功发起了状态变更工具调用，高达 **67.24%** 连最后一次工具返回也无显式报错——证明仅看回复或工具返回码完全无法替代终端状态与副作用核验。
- **相比既有基准的演化**：表 1 对比显示，BFCL/ToolBench 缺乏有状态后端与对话，MCP-Atlas 缺乏多轮用户交互与副作用验证，AppWorld 缺乏多轮用户，而 τ-bench/τ²-bench 未通过 MCP 协议暴露多系统跨企业域；Thinkingbox 在同一既可评测又可作 RL 奖励回路的 MCP 沙箱中统一了上述全部维度。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主榜（表 4 与表 11）在完全相同的 Thinkingbox 沙箱、系统提示、领域政策、MCP 工具定义与可执行验证器下评测 12 款闭源与开源模型（表 11 另附 Qwen3-8B 与 MiniMax-M2.5 参考），每题均执行 `N=20` 次独立重置试验（约 10,140 次/模型）。

- **固定推理与模拟参数（表 9–10）**：Azure API 闭源与云端模型统一采用 `temperature=1.0`、`medium` 推理强度、`max_completion_tokens=4096`、`top_p=1.0`、600 秒超时；本地 Qwen 系列由 vLLM 托管（65,536 上下文、`qwen3` 推理解析器、`qwen3_coder` 工具解析器）。模拟用户固定为 `GPT-5.4-mini`（`T=0.3`、无推理），30 题回复量表裁判固定为 `GPT-5.4-mini`（`T=0.0`）。注：`o3-pro` 行因 636 次系统/框架报错试验被剔除而具有变动分母。
- **失败签名确定性归因**：表 5 基于消息、工具调用/返回与终止标记，将每次失败轨迹确定性归入四类互斥主导签名：工具使用与错误恢复失败（均值 77.5%）、错误状态更新（12.1%）、用户解决不完整（7.9%）与漏发改库动作（2.5%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表4与表11：Thinkingbox-bench 全部 507 项有状态业务任务（5 大领域，每题 N=20 次独立试验，T=1.0、medium 推理，GPT-5.4-mini 用户模拟器与终端状态核验）上的微平均 pass@1（%）、20/20 全通过 pass^20（%）与至少一次通过 pass@20（%）。

| 系统 / 模型 | pass@1（%） | pass^20（%） | pass@20（%） | 车险 Auto（%） |
|---|---|---|---|---|
| GPT-5.4 | 65.36% | 25.25% | 91.12% | 62.65% |
| Claude Sonnet 4.6 | 58.45% | 20.12% | 88.56% | 58.20% |
| GPT-5.2 | 46.28% | 8.68% | 84.81% | 22.40% |
| DeepSeek-V4-Pro | 43.26% | 3.55% | 84.62% | 29.65% |
| Claude Opus 4.6 | 37.91% | 13.81% | 70.02% | 14.65% |
| Kimi-K2.6 | 37.66% | 3.16% | 84.22% | 24.50% |
| GLM-5.1 | 33.19% | 2.76% | 69.82% | 25.70% |
| Qwen3.6-27B | 32.94% | 2.37% | 78.50% | 29.00% |
| o3-pro | 20.60% | 1.65% | 61.54% | 2.96% |
| Grok-4.3 | 14.38% | 0.00% | 45.96% | 2.60% |
| Qwen3.5-9B | 5.41% | 0.03% | 30.77% | 0.45% |
| Mistral-Large-3 | 4.66% | 0.00% | 25.44% | 1.30% |

来源：[Table 4 & Table 11; Table 5 and Table 12](https://arxiv.org/html/2608.19741v1)。

- **结果支持的核心结论**：最强模型 `GPT-5.4` 虽然在 20 次尝试内至少跑通 91.12% 的任务（`pass@20`）且 `pass@1` 达 **65.36%**（95% CI `[62.23%, 68.51%]`），但在要求 20 次全部成功的 `pass^20` 上暴跌至仅 **25.25%**（仅 128/507 题每次皆对）；次席 `Claude Sonnet 4.6` 为 58.45% `pass@1` / 20.12% `pass^20`。开源模型呈现更悬殊的发现—可靠性剪刀差：开源第一 `DeepSeek-V4-Pro`（43.26% `pass@1`）与 `Kimi-K2.6`（37.66%）虽各有 ~84% `pass@20`，但 `pass^20` 仅 3.55% 与 3.16%。
- **领域断崖与工具恢复失能**：车险理赔（均分 ~23%）远难于零售（~52%），呈现剧烈域内反差——如 `Claude Opus 4.6` 零售达 74.90% 却在车险骤降至 14.65%（表 4）。表 5 揭示 77.5% 的失败集中在工具报错或前置条件不满足后的恢复失效（GPT-5.4 高达 89.6%），而 12.1% 属工具成功返回却写入错误实体/状态的静默损坏（o3-pro 达 27.8%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数衡量的是 `temperature=1.0`、中等推理强度与单一合成用户模拟器下的单操作者业务工作流重复可靠性，不能直接等同于低温确定性部署或真实多并发企业系统表现。

- **边界与混杂因素**：第一，全部主实验将代理温度固定为 `T=1.0` 且推理强度锁定 `medium`，随机采样高温会放大 `pass^20` 衰减幅度（论文未给 `T=0.0` 对照）；第二，模拟用户（`T=0.3`）与 30 题回复裁判均固定为 `GPT-5.4-mini`，存在与同家族 `GPT-5.4` 的潜在交互协同优势；第三，`o3-pro` 剔除了 636 次系统/框架报错试验导致有效分母不等，且 `Qwen3.5-9B` 在表 4（5.41%）与表 11（5.84%）存在细微口径差异；第四，业务后端为合成单操作者世界，不含并发锁冲突。
- **未覆盖缺口与下一步控制**：下一步应补充 `T=0.0` 与高推理强度消融以区分采样噪声与真实政策脆弱性，交叉替换多家族用户模拟器，并利用沙箱内置奖励回路验证 RL 后训练能否同步拉升 `pass^20` 而不产生奖励黑客。
<!-- EVIDENCE:limitations:END -->
