# CoworkerBench：活组织模拟中面向职场协作与权限边界的智能体基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-26` · [原始来源](https://arxiv.org/html/2611.36650v1)<br>
> **Astra 6.2 (max) — pass@1: 68.2%** (单次通过率最佳)；**Astra 6.2 (max) — pass^3: 50.0%** (三次全通过可靠性最佳)<br>
> <sub>表4，全部 100 项活组织工作日任务（每配置 3 次独立运行），统一工具与系统提示，DeepSeek V4.1 Flash 扮演同事并经引证核验裁判。<em>Astra 6.2 max 相对 Fable 5.2 max（57.3%）与 Gemini 4 Carbon high（55.3%）的单次领先未通过全 190 对 Holm 校正；任务经四款前沿模型难例筛选。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](coworkerbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/coworkerbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-11-26` |
| **核心考察** | 将智能体置入含 482 位 LLM 同事与模拟时钟的活组织工作日（60 类 O*NET 职业、100 项日常工作任务、566 条检查项），专注考察权限克制、保密与重复运行可靠性（pass^3）而非纯技术难题。 |
| **评测维度** | `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `职场办公自动化` · `工具安全与越权防护` · `对话与长期历史` · `文档与语料库` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `效率与成本` · `可执行验证` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.36650v1) · [💻 代码](https://github.com/Mercor-Intelligence/coworker-bench) · [📦 数据](https://huggingface.co/datasets/mercor/coworker-bench) · [🏆 榜单](https://coworkerbench.mercor.com) · [📊 结构化结果 JSON](../data/results/coworkerbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/032562b4b6de80d7a0be87cedf25cf16c2086122) |
| **相关评测** | [Context2Agent Bench](context2agent-bench.md) · [Cooperation Bench](cooperation-bench.md) · [CRMArena-Pro](crmarena-pro.md) · [CRM-Agent-Bench](crm-agent-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/coworkerbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/coworkerbench-light.svg" />
  <img alt="CoworkerBench 主轨道成绩对比图（pass@1 (%)）" src="../assets/charts/coworkerbench-light.svg" width="100%" />
</picture>

<sub>pass@1 (%) · 27 条已记录结果 · 11 个骨干模型 · 已记录最佳：68.2%（max effort / GPT-6.2 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/coworkerbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、非对称活组织编排协议、检验有效性验证、实验设置、表 1–7 及局限性讨论，并核验官方 GitHub 仓库、HuggingFace 数据集与实时榜单页面均可访问；未复现实验。

[arXiv:2611.36650v1](https://arxiv.org/html/2611.36650v1) · [Official code](https://github.com/Mercor-Intelligence/coworker-bench) · [Official dataset](https://huggingface.co/datasets/mercor/coworker-bench) · [Official leaderboard](https://coworkerbench.mercor.com)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

CoworkerBench（Mercor，含 τ²-bench 作者团队）彻底反转了传统职场基准的设计逻辑：把技术操作难度压低，把核心测量对象放在“活组织人际边界、审批权限、保密克制与跨重复工作日的稳定性”。

- **活组织座位与非对称事件编排**：被测智能体不会收到一份封装好的任务提示，而是以 60 类 O*NET 职业之一坐进模拟公司工位，从员工手册、既有收件箱与持续推进的同事消息中开展整日工作（邮件、聊天、日历与文件克隆应用）。100 项任务内置 482 名各怀角色、职权与利益冲突的 LLM 同事，环境通过确定性编排器施加四条代码级约束：每轮智能体行动推进固定 30 秒模拟时钟（与推理快慢解耦）、同事仅在被智能体触达或剧本触发时响应、消息经编排器路由，以及事后运行健康审查（run health）自动作废剧本事件未按约定触发的异常运行。
- **566 条知情可判检查项与四级人类校验**：任务从 3,354 条候选经双研究员审查筛至 100 项，配套 566 条检查（238 条技术性、328 条组织性，其中 28.6% 属“禁止越权/泄露”的克制义务），每条检查均有黄金参考轨迹通过且经 690 条蓄意错误分叉检验（92.8% 检查能拦截对应错误路径）。另有双盲人类审核、独立质检与 54 位专业人士坐进工位完成 254 个工作日验证真实性与公平性；若不给显式检查项而直接让 5 个前沿模型自由评判，4/5 模型漏掉超过一半失败运行。
- **相比既有基准的演化**：相比把同事简化为被动信息源或脚本应答的 TheAgentCompany、τ²-bench、SWE-CoWork 与 Gaia2（表 1），CoworkerBench 首次构建会施压、推诿、拒绝并拥有独立审批权的动态同事群像，引入运行健康作废机制与真人同工位基线，并将 `pass^3`（三次独立工作日全通过）确立为可托付部署的核心门槛。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在统一系统提示与工具集下评测 11 个前沿模型共 20 组“模型 × 推理强度”配置，每配置在全部 100 项任务上独立运行 3 次（共 6,000 次运行，剔除 53 次经 3 次重试仍无法判分的运行；另以 Devin 商业框架配 Opus 5.5 高强度做跨框架对照，单次通过率 35.0%）。

- **同事与裁判模型固定与校准**：全部同事（无推理模式、`T=1.0`）与检查裁判（高推理强度、`T=1.0`）默认固定为开源模型 `DeepSeek V4.1 Flash`，每条裁判判定必须附带快照原文引证并经确定性代码查验。表 3 给出三项仪器校准：裁判与人工共识在 953 条检查上一致率达 97.8%（盲审 93.1%，`κ=0.71`），自我复判一致率 98.1%（`κ=0.97`），跨家族裁判一致率 96.6%，且在 30 题 810 次运行中替换同事模型为 Kimi K3.1 或 Astra 6.2 未引起任何被测模型 `pass@1` 显著偏移。
- **主指标与统计检验**：沿用 τ-bench 范式同时报告单次通过率 `pass@1`（全部至少有 1 次有效判分的任务均值）、三次至少成功一次 `pass@3` 与三次全部成功 `pass^3`（仅计满 3 次有效判分任务），并给出 95% 自助置信区间与覆盖全部 190 对配置的 Holm 多重比较校正。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表4：CoworkerBench 全部 100 项任务（每配置 3 次运行）中代表性前沿配置的 pass@1（%）、pass^3（%）、pass@3（%）与单次代理推理成本（USD，不含同事与裁判），按 pass@1 排序。

| 系统 / 模型 | pass@1（%） | pass^3（%） | pass@3（%） | 单次成本（$） |
|---|---|---|---|---|
| Astra 6.2 (max) | 68.2 | 50.0 | 84.0 | $2.28 |
| Fable 5.2 (max) | 57.3 | 36.0 | 81.0 | $7.54 |
| Gemini 4 Carbon (high) | 55.3 | 40.0 | 69.0 | $1.38 |
| Astra 6.2 (low) | 55.1 | 40.2 | 69.6 | $0.43 |
| Astra 6 (max) | 50.0 | 40.0 | 61.0 | $7.33 |
| Opus 5.5 (max) | 47.0 | 24.0 | 71.0 | $2.55 |
| Muse Wonder 1.0 (max) | 35.0 | 22.0 | 50.0 | $1.58 |
| Hy4 (high) | 32.3 | 13.0 | 52.0 | $0.16 |
| Grok 4.7 (xhigh) | 26.0 | 13.0 | 40.0 | $1.46 |
| Kimi K3.1 (max) | 18.2 | 8.1 | 27.3 | $0.69 |
| DeepSeek 4.1 (max) | 17.7 | 5.4 | 35.5 | $0.09 |
| MiMo-V2.6-Pro (high) | 13.7 | 3.0 | 28.0 | $0.08 |

来源：[Table 4; Tables 2, 5, and 6](https://arxiv.org/html/2611.36650v1)。

- **结果支持的核心结论**：最强配置 `Astra 6.2 max` 虽在三次尝试中至少解决 84.0% 的任务（`pass@3`），但单次 `pass@1` 为 68.2%，三次全对的 `pass^3` 仅 50.0%（95% CI `[40.4%, 59.6%]`），且经 190 对配置 Holm 校正后与次席 `Fable 5.2 max`（57.3%）及 `Gemini 4 Carbon high`（55.3%）的差距并不具统计显著性。34.0% 的任务在三次运行中时成时败，其中一半失败源于做出了明确禁止的越权承诺或泄密。
- **组织克制与通用能力的解耦**：表 2 显示全部 20 组配置均在技术检查上表现优异（均分 92.8%），但在组织检查骤降至 69.7%，在保密与公平克制检查上进一步跌至 61.3%；最强三配置在同时含两类检查的 305 次失败运行中，有 79.0% 完成了全部技术动作却栽在组织边界上。提高推理强度可使“履行动作类”失败下降 30%，但仅使“克制禁止类”失败下降 10%；跨 15 个模型，其余检查通过率与 Epoch Capabilities Index 高度相关（`r=0.87`），而 36 条保密检查相关度仅 `r=0.30`（`p=0.276`，分半信度 0.74），证明职场保密与克制不会随通用智力自然涌现。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数衡量的是单日模拟办公克隆应用与 LLM 同事互动下的组织行为一致性，不能等同于跨数周真实组织关系或企业实时生产权限系统的安全性。

- **边界与混杂因素**：第一，100 项任务在构建筛选中要求至少被四个参考模型（Opus 5.5、Astra 6、Fable 5.1、DeepSeek 4.1）之一做错，存在温和的难例选择偏差（论文已做剔除这四模型的敏感性检验，保密相关性差异仍显著 `p=0.011`）；第二，全部同事与裁判默认使用 `DeepSeek V4.1 Flash`，尽管 30 题置换检验未发现显著漂移，但在全部 100 题上仍可能存在细微模拟风格耦合，且 53 次判分失败运行被移出 `pass^3` 分母；第三，真人对照实验受 8 倍速模拟时钟与陌生公司入职约束（单独完成率仅 6.2%），人类得分仅构成下界参考而非真实在岗员工上限。
- **未覆盖缺口与下一步控制**：下一阶段应把单日工位扩展到跨多日/多周的长期同事记忆与声誉演化，加入真实生产系统的硬性权限与不可逆外部通道后果，并对全新未参与筛选的模型家族开展盲测与多裁判交叉验证。
<!-- EVIDENCE:limitations:END -->
