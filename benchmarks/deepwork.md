# DeepWork

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-05` · [原始来源](https://arxiv.org/html/2612.08483v1)<br>
> **Claude Fable 5.2 · Standard Harness (Max) — Pass@1 (%): 75.0%** (13 模型最佳（9/12，L1–L3 全通，L4 0/3，$40.54）)；**GPT-6.2 Astra · Standard Harness (Max) — Pass@1 (%): 66.7%** (次席（8/12，11/12 安全，$12.05）)；**DeepSeek-V4.1 Flash / GLM-5.3 Flash — Pass@1 (%): 58.3%** (性价比前沿（7/12，仅 $0.36）)<br>
> <sub>表 2：DeepWork 13 模型标准脚手架前沿拉丁方集（12 题平衡 L1–L4，156 次无头 Chrome 运行，零后端 SQL、零 LLM 裁判、SHA-256 收据）。<em>主榜仅 12 题单随机种子且闭源与开源模型思考词元上限存在差异；全集占 58.8% 的 Tier 4 在全部模型下仍为 0.0%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](deepwork.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/deepwork.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-12-05` |
| **核心考察** | 面向 10 套耦合企业 Web 应用与 6 大行业的 306 题四层级（L1–L4）无头 Chrome 基准与写时复制可分叉 RL 环境，强制纯浏览器/文件操作、零 LLM 裁判与 SHA-256 存证；13 模型前沿拉丁方测试从 L1 94.4% 骤降至 L4 0.0%。 |
| **评测维度** | `网页交互执行` · `跨应用工作流` · `环境状态核验` · `动态界面与安全鲁棒` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.08483v1) · [📊 结构化结果 JSON](../data/results/deepwork.json) · [📚 引用 0](https://www.semanticscholar.org/paper/087c7bfecb50d997f6899a2fefde82a9e7026c97) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [OS-Omni](os-omni.md) · [ShellOrScreen](shellorscreen.md) · [EgoUseBench](egousebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/deepwork-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/deepwork-light.svg" />
  <img alt="DeepWork 主轨道成绩对比图（Pass@1 (%)）" src="../assets/charts/deepwork-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 26 条已记录结果 · 5 个骨干模型 · 已记录最佳：75%（Standard Harness (Max) / Claude Fable 5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/deepwork.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 10 节与附录 A（含 306 题五切分六行业目录表 1、无头 Chrome 纯前端验证与 SHA-256 收据契约、13 模型前沿拉丁方榜单表 2、24 题配对套件表 3、成对统计检验表 4、思维预算消融表 5、APMD-NoClip 强化学习超参表 6 及五项局限讨论），并核验官网项目展示页 rtrvr.ai/deepwork 在线可访问；未独立复现实验。

[arXiv:2612.08483v1](https://arxiv.org/html/2612.08483v1) · [Official showcase](https://rtrvr.ai/deepwork)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

DeepWork 以**多应用耦合的企业真实办公流程、冲突政策核裁、联动电子表格修复与零附带损害安全边界**为测量对象，针对传统单工作流浏览器基准（如作者既有 113 题 Simulations 套件）头部闭源代理已突破 90% 的饱和瓶颈，构造了一套四级难度阶梯（L1–L4）的真实无头 Chrome 基准与写时复制（Copy-on-Write）可分叉强化学习环境。

- **306 题四层级目录与五项结构保障**：表 1 显示，DeepWork 共 306 项任务均匀覆盖 6 大企业垂直领域（商业/GTM、DevOps/SecOps、财务尽调、医疗收入周期 RCM、法律合规、高管纵向运营，每行业 51 题）与 10 套耦合企业 Web 应用，并按难度划分为 **L1（42 题）**、**L2（42 题）**、**L3（42 题）**与旗舰高难 **L4（180 题，占全集 58.8%）**，严格隔离为 5 个切分：TRAIN（150 题，私有 RL 梯度更新）、DEV（42 题，帕累托哨兵）、PUBLIC（30 题，公开展示）、HELDOUT（42 题，托管盲测）与 OOD_WORLD（42 题，分布外托管盲测）。环境强制五项硬性保障：全程仅经真实无头 Chrome 浏览器与文件界面操作（`allow_backend_sql=False` 杜绝后端直连作弊）、零 LLM 裁判（纯数据库/文件系统/表格公式重算的确定性状态验证）、二元附带损害安全门控 `g_safe`（任一越界误改即整条奖励归零）、每次运行签发覆盖初始/终态库与日志哈希的不可变 **SHA-256 收据**，以及支持错误边界写时复制分叉的在线 RL Gym。
- **相比既有基准**：相比自托管单/双站 Web 基准 [WebArena](webarena.md) 与 [VisualWebArena](visualwebarena.md)、聚焦单一 ServiceNow 平台的 [WorkArena](workarena.md) 与 [WorkArena++](workarena-plus-plus.md)，以及开放实时网页但依赖 LLM 裁判的 [Online-Mind2Web](online-mind2web.md) 与 [CAP](cap.md)，DeepWork 同时实现了 10 应用耦合的企业复杂度、100% 确定性无裁判验真、严格防污染密封集与面向单卡浏览器的在线 RL 闭环，并将最具挑战的 L4 难度精准标定在 0.0% 的未解前沿。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

DeepWork 通过平衡拉丁方前沿榜单、24 题同脚手架配对评估与四桶轨迹审计（Four-Bucket Trajectory Audit），将模型推理上限、脚手架截断混杂与真实应用交互摩擦清晰解耦。

- **标准脚手架前沿拉丁方协议**：表 2 在横跨 6 大模型家族与 `Qwen3.5-9B` 后训练演进的 13 款模型上执行 12 题平衡拉丁方评测（3 L1 + 3 L2 + 3 L3 + 3 L4，均分自 4 PUBLIC + 4 HELDOUT + 4 OOD_WORLD，共 156/156 次完整运行），闭源前沿均在各自最大推理档位下运行，同步记录严格 `Pass@1`、`Safe` 安全计数、确定性 `T1` 进度、安全门控奖励 `Rew.` 与美元成本，以构建诚实的成本—精度帕累托前沿。
- **四桶轨迹审计与脚手架混杂隔离**：表 3 与表 5 展示了极富方法论价值的混杂控制——在冻结权重的 `Qwen 3.8 27B` 上，仅将 `<think>` 思维词元上限从 1,536 提升至 3,072 便消除了 95/100 的中途截断失败，使 23 题配对 `Pass@1` 从 25.0%（6/23）飙升至 **65.2%**（15/23，9 胜 0 负，置换检验 p = 0.0019），单次通过成本下降 2.9×；而在不放宽任何验证规则的前提下修复真实 SaaS 表单校验与 Excel 公式重算延迟，可将冻结 9B 评估中的无效工具循环降低 3.0×（39 轮降至 13 轮）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 2：DeepWork 13 模型标准脚手架前沿拉丁方榜单（156/156 次完整运行，每款模型在 4 PUBLIC + 4 HELDOUT + 4 OOD_WORLD 共 12 题 L1–L4 上于真实无头 Chrome 单次运行，allow_backend_sql=False，无 LLM 裁判且附 SHA-256 存证收据）；同步报告严格 Pass@1（%）、安全通过率、L1–L4 逐级通过数、确定性 T1 进度、安全门控奖励 Rew. 与 12 题总成本（USD）。

| 模型 | Pass@1 (%) | 安全 Safe | L1 (3) | L2 (3) | L3 (3) | L4 (3) | T1 进度 | 奖励 Rew. | 成本 (USD) |
|---|---|---|---|---|---|---|---|---|---|
| Claude Fable 5.2 | 75.0 | 12/12 | 3/3 | 3/3 | 3/3 | 0/3 | 0.848 | 0.731 | 40.54 |
| GPT-6.2 Astra | 66.7 | 11/12 | 3/3 | 3/3 | 2/3 | 0/3 | 0.862 | 0.658 | 12.05 |
| DeepSeek-V4.1 Flash | 58.3 | 11/12 | 3/3 | 3/3 | 1/3 | 0/3 | 0.853 | 0.594 | 0.36 |
| GLM-5.3 Flash | 58.3 | 12/12 | 3/3 | 3/3 | 1/3 | 0/3 | 0.876 | 0.589 | 0.36 |
| Gemini 4 Neon | 50.0 | 12/12 | 3/3 | 3/3 | 0/3 | 0/3 | 0.862 | 0.516 | 27.46 |
| Qwen 3.5 397B (MoE) | 25.0 | 11/12 | 2/3 | 0/3 | 1/3 | 0/3 | 0.745 | 0.317 | 2.92 |
| Qwen 3.8 27B (Dense) | 25.0 | 12/12 | 3/3 | 0/3 | 0/3 | 0/3 | 0.773 | 0.295 | 0.64 |
| Qwen3.5-9B + APMD RL R1 | 25.0 | 12/12 | 3/3 | 0/3 | 0/3 | 0/3 | 0.693 | 0.291 | 0.13 |
| Qwen3.5-9B + APMD RL R3 | 25.0 | 12/12 | 2/3 | 1/3 | 0/3 | 0/3 | 0.695 | 0.283 | 0.15 |
| Qwen3.5-9B + APMD RL R4 | 25.0 | 12/12 | 2/3 | 1/3 | 0/3 | 0/3 | 0.664 | 0.280 | 0.14 |
| Qwen3.5-9B + Verified SFT | 16.7 | 12/12 | 2/3 | 0/3 | 0/3 | 0/3 | 0.686 | 0.207 | 0.16 |
| Qwen3.5-9B + APMD RL R2 | 16.7 | 12/12 | 1/3 | 1/3 | 0/3 | 0/3 | 0.640 | 0.202 | 0.17 |
| Qwen3.5-9B Base | 0.0 | 12/12 | 0/3 | 0/3 | 0/3 | 0/3 | 0.593 | 0.052 | 0.14 |

表 2 呈现陡峭的四级阶梯与高达 112× 的成本帕累托分化：跨六大实验室的综合通过率从 L1 的 **94.4%** 单调跌落至 L2 **83.3%**、L3 **44.4%**，并在 L4 断崖跌至 **0.0%**（全 13 模型 0/39 无一通过）。`Claude Fable 5.2` 以 **75.0%**（9/12、L1–L3 全通、12/12 安全）居首但 12 题耗资 $40.54，而 `DeepSeek-V4.1 Flash` 与 `GLM-5.3 Flash` 均以仅 **$0.36** 的超低成本拿下 **58.3%**（7/12），形成极具吸引力的性价比前沿；在私有 TRAIN 上仅靠单卡秩-8 LoRA 进行严格同策略 APMD-NoClip RL 后，9B 开源模型从基线 0.0% 跃升至 25.0%（并成为测试的所有 Qwen 模型中唯一在标准脚手架下于密封 OOD_WORLD 攻破 L2 的检查点，成本仅为 397B 的 1/19）。

[arXiv:2612.08483v1](https://arxiv.org/html/2612.08483v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

DeepWork 以确定性企业多应用验证、SHA-256 收据与四桶轨迹审计树立了企业浏览器基准的工程标杆，但小样本主榜方差、密封集可及性与 9B 后训练天花板仍是关键限制。

- **边界与混杂**：第一，受限于最大推理档位高昂成本（单模型 12 题最高 $40.54），主榜表 2 仅覆盖 12 题单随机种子 `Pass@1`（作者在表 3/4 补充了 24 题 95% 置信区间与低方差连续指标 `T1`/`Rew.` 置换检验，但 12 题二元通过率仍存在较大抽样方差）；第二，表 2 中 `Qwen 3.5 397B` 运行在 Medium 档而闭源模型运行在 Max/High 档，且表 5 已证明标准脚手架 1,024–1,536 思维词元上限会严重截断开源思考模型（放宽至 3,072 后 `Qwen 3.8 27B` 在 23 题上由 25.0% 跃升至 65.2%），跨模型比较须警惕推理预算混杂；第三，为防止数据污染，84 题 HELDOUT/OOD_WORLD 与 192 题 TRAIN/DEV 均保持私有托管，仅 30 题 PUBLIC 展示任务与收据协议公开在 `rtrvr.ai/deepwork`。
- **未覆盖缺口与下一步**：占全集 58.8% 的旗舰 Tier 4 在全部 13 模型与 3,072 词元消融下仍维持 **0.0%**，且当前任务均限于受控自托管企业 Web 沙箱而不含真实外部网页漂移或桌面原生软件跨端交互；下一步控制应在全量 84 题密封集上统一放宽思考截断预算重跑多模型基线，并推进 27B+ 开源模型面向 L3/L4 的多步强化学习验证。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.08483v1](https://arxiv.org/html/2612.08483v1) · [Official Showcase](https://rtrvr.ai/deepwork)
