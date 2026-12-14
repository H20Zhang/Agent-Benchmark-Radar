# CCVABench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-09` · [原始来源](https://arxiv.org/html/2612.15236v1)<br>
> **GLM-5.2 · SkillAgent — Cross-SOP R_succ (%): 76.6%** (表 1 多轮主榜最佳（Single-SOP 92.6%）)；**GPT-5.5 · SkillAgent (k=1) — Cross-SOP k=1 R_succ (%): 87.10%** (表 2 单轮扩展最佳（Single-SOP 91.90%）)<br>
> <sub>表 1（主实验多轮均值 ± 标准差，SkillAgent 轻量脚手架，5 款模型）与附录表 2（9 款模型单轮 k=1）在 Cross-SOP 电信客服合规任务上的成功率 R_succ（%）。<em>仅涵盖文本态单一电信领域且主榜多轮评估仅含 5 款开源模型；更换重型脚手架可额外提分约 9pp 但消耗 4.7–5.3 倍词元。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ccvabench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ccvabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-09` |
| **核心考察** | 基于 31 套电信客服有向图标准作业程序（SOP）构建 124 题人工核验中英双语任务（Single-SOP 与 Cross-SOP 均衡），以确定性工具轨迹检查与 LLM 子目标裁判联合评测虚拟客服的任务完成度与流程合规性。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `多轮用户协同交互` · `职场办公自动化` · `对话与长期历史` · `文档与语料库` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.15236v1) · [💻 代码](https://anonymous.4open.science/r/CCVA-70CF/) · [📊 结构化结果 JSON](../data/results/ccvabench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/6a2b163357d37e61ccc17b14826dcea2d041fe1a) |
| **相关评测** | [Context2Agent Bench](context2agent-bench.md) · [CoworkerBench](coworkerbench.md) · [CRM-Agent-Bench](crm-agent-bench.md) · [Cooperation Bench](cooperation-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ccvabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ccvabench-light.svg" />
  <img alt="CCVABench 主轨道成绩对比图（Cross-SOP R_succ (%)）" src="../assets/charts/ccvabench-light.svg" width="100%" />
</picture>

<sub>Cross-SOP R_succ (%) · 14 条已记录结果 · 9 个骨干模型 · 已记录最佳：76.6%（SkillAgent / GLM-5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ccvabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读华为巴黎研究中心原文全部 5 节、局限性及附录 A（含 31 套有向图 SOP 形式化、124 题双语人工核验流水线、表 1 主榜、附录表 2 九模型 k=1 扩展、表 3 错因分布、表 4 跨裁判稳健性与表 5 中英对比），并核验匿名开源代码/任务仓库在线可访问；未复现实验。

[arXiv:2612.15236v1](https://arxiv.org/html/2612.15236v1) · [Anonymous 4open repo (checked 2026-12-14)](https://anonymous.4open.science/r/CCVA-70CF/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CCVABench（Huawei Paris Research Center）针对真实电信呼叫中心虚拟坐席的**多目标冲突**——模型不仅要帮客户解决问题，还必须严格按既定标准作业程序（SOP）执行身份核验、资格检查、强制披露与异常分流，不得因“乐于助人”本能抄近道绕过流程。

- **有向图 SOP 到技能实例化**：领域专家先将 31 套电信业务 SOP（涵盖投诉、常规咨询、交易办理与故障排查）形式化为带正常路径与异常分支（核验失败、权限不足、账户受限、工具报错）的有向图，并封装为 Agent Skills；构造管线再将客户画像与单个 SOP（Single-SOP）或双 SOP 组合（Cross-SOP）实例化为故事线、模拟客户指令、确定性模拟工具返回以及双轨轨迹要求（离散工具调用要求 F 与连续对话子目标要求 G）。所有生成样本均由独立专家四项复核（指令一致性、工具确定性、要求对齐、试跑验证），最终保留 124 道高置信中英双语平行任务。
- **相比既有基准的演化**：相较于以最终数据库状态为单一目标的 [τ-bench](tau-bench.md) 与 [τ²-bench](tau2-bench.md)，或偏重单步规则审批的 [BankGateBench](bankgatebench.md)，CCVABench 将客服明确建模为“任务完成 × 流程合规”的双目标轨迹评测，既通过确定性规则裁判检查工具调用参数与前置顺序，又通过语义裁判评估对话中的授权征询与合规话术，且原生支持单技能到跨技能动态切换（`switch_skill`）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测在统一的轻量脚手架 `SkillAgent` 下对比各骨干模型，并通过跨裁判一致性、中英对照与脚手架消融控制混杂因素。

- **统一轻量脚手架与双裁判评分**：`SkillAgent` 仅在系统提示中提供服务列表、当前激活的 SOP 技能文档与顺序执行规则，通过元工具 `switch_skill(target_skill)` 动态切换上下文，不加外部硬编码状态机，从而把路由、状态跟踪与流程遵守完全交由被测模型承担。交互结束后，规则裁判计算工具合规率 `R_tool`，LLM 裁判计算对话子目标合规率 `R_sgoals`，全满足方计入严格任务合规成功率 `R_succ`。
- **多轮主榜、单轮扩展与稳健性检验**：正文表 1 在 5 款开源模型上执行多轮评估报告均值 ± 标准差；附录表 2 以单轮（`k=1`）扩展纳入 `GPT-5.5`、`Gemini3.5`、`KIMI-K3` 与 `Qwen3.7-Max` 共 9 款模型。表 4 在英文 Cross-SOP 上用 `Gemini 3.1 Pro`、`DeepSeek-V4-Flash` 与 `Qwen3.6-27B` 三套裁判交叉验证，排名完全一致且分差极小（如 `GLM-5.2` 分别为 77.54% / 78.18% / 76.87%）。第 4.3 节进一步对比 `DeepSeek Harness` 与 `SkillAgent`，显示重型脚手架虽将 `DeepSeek-V4-Flash` 提升 9 个百分点至 86.3%，却消耗 5.3 倍输入词元与 4.7 倍输出词元。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 1：SkillAgent 轻量脚手架下 5 款模型在电信客服 124 题双语集上的 Single-SOP 与 Cross-SOP 多轮均值成功率 R_succ（%）、子目标合规率 R_sgoals（%）与工具合规率 R_tool（%）。

| 模型 | Single-SOP R_succ (%) | Single-SOP R_sgoals (%) | Single-SOP R_tool (%) | Cross-SOP R_succ (%) | Cross-SOP R_sgoals (%) | Cross-SOP R_tool (%) |
|---|---|---|---|---|---|---|
| GLM-5.2 | 92.6 | 95.0 | 95.4 | 76.6 | 89.9 | 90.5 |
| DeepSeek-V4-Pro | 82.9 | 87.7 | 89.4 | 72.4 | 86.4 | 86.7 |
| DeepSeek-V4-Flash | 83.2 | 88.4 | 89.3 | 71.4 | 85.4 | 87.1 |
| Qwen3.6-27B | 59.0 | 66.6 | 72.7 | 46.2 | 68.4 | 72.9 |
| Qwen3.6-35B-A3B | 41.9 | 47.0 | 52.4 | 30.2 | 45.4 | 48.3 |

来源：[Table 1; Table 2](https://arxiv.org/html/2612.15236v1)。

- **结果支持的核心结论**：在主表多轮均值评估中，`GLM-5.2` 以 Single-SOP **92.6%**、Cross-SOP **76.6%** 领先，`DeepSeek-V4-Pro`（72.4%）与 `DeepSeek-V4-Flash`（71.4%）紧随其后；在附录表 2 的九模型单轮（`k=1`）扩展中，`GPT-5.5` 在 Cross-SOP 达 **87.10%**（Single-SOP 91.90%），`KIMI-K3` 在 Single-SOP 达 **93.50%** 但跨 SOP 骤降至 73.75%，凸显长轨迹多流程切换对所有模型均构成显著合规压力（各模型 `R_succ` 均明显低于局部指标 `R_sgoals` 与 `R_tool`）。
- **错因分布与中英分化**：表 3 错因拆解表明，**流程级工具调用违规（P-T-Err）占全部失败的平均 56.12%**（远高于一般工具错误 19.53%、流程话术错误 12.44% 与路由错误 11.89%），即模型知道如何调用工具却在未完成前置校验或错误分支下违规触发。表 5 中英对比显示强模型 `GLM-5.2` 双语均衡（Cross-SOP 英文 77.5% vs. 中文 75.6%），而较弱模型 `Qwen3.6-35B-A3B` 在中文场景暴跌（42.9%→17.4%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CCVABench 清晰刻画了客服智能体在“完成任务”与“严守 SOP 流程”间的张力，但任务体量、单领域范围与脚手架设计仍限制了外部推广。

- **边界与混杂因素**：第一，全集仅含 124 题且集中于电信客服单一垂直领域，正文中多轮统计仅覆盖 5 款开源模型，闭源强模型仅在附录表 2 做单轮 `k=1` 运行，方差尚未充分刻画；第二，混合判分存在固有权衡——对话子目标依赖 LLM 裁判可能引入细微偏置，而严格规则工具匹配器可能过度惩罚功能等价的替代路径；第三，主实验受真实延迟约束聚焦轻量 `SkillAgent`，但第 4.3 节已表明脚手架设计可带来约 9 个百分点提分与 5 倍词元开销变化，且代码目前托管在匿名审稿镜像。
- **未覆盖缺口与下一步控制**：当前仅覆盖纯文本交互，尚未纳入真实呼叫中心不可或缺的语音识别噪声、打断与多模态工单凭证；下一步应在正式公开仓库的同时将闭源与主流开源模型纳入统一多轮复测，扩展至航空、金融与电商跨行业 SOP，并补齐端到端语音与多脚手架成本-合规帕累托曲线。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.15236v1](https://arxiv.org/html/2612.15236v1) · [Anonymous Code & Data](https://anonymous.4open.science/r/CCVA-70CF/)
