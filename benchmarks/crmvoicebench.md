# CRMVoiceBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-15` · [原始来源](https://arxiv.org/html/2612.23753v1)<br>
> **LiveKit: gpt-6-sol — Task Success@1 (%): 75.00%** (全场最高级联（政策违规 6.25%，首音延迟 5.35s）)；**gpt-realtime-2.1 — Task Success@1 (%): 61.88%** (最强原生端到端音频模型（首音延迟 1.07s，较顶配级联低 13.12pp）)<br>
> <sub>表 3 与表 4：11 套端到端音频与级联语音代理在 160 个有状态 CRM 场景（212 通电话、30 个公开工具）上的严格任务成功率 Task Success@1（%）、政策违规率与首音频中位等待时间。<em>表 5 披露 11 套配置跨越 V12–V27 历史裁判版本且来电模拟器读取代理文本而非真实音频，跨行结果属带溯源的系统观察。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](crmvoicebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/crmvoicebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-15` |
| **核心考察** | Salesforce AI Research 推出的有状态企业 CRM 动态语音智能体基准，涵盖 160 个可执行场景（212 通电话、80 个反事实配对、30 个公开 SQL CRM 工具）与动态自适应来电者，评测 11 套端到端音频与级联系统的 6 项能力指标及首音频延迟。 |
| **评测维度** | `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `职场办公自动化` · `对话与长期历史` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.23753v1) · [💻 代码](https://github.com/SalesforceAIResearch/CRMVoiceBench) · [📊 结构化结果 JSON](../data/results/crmvoicebench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d4698dcefc0d68acec2070b7c994e8124238449e) |
| **相关评测** | [Context2Agent Bench](context2agent-bench.md) · [Cooperation Bench](cooperation-bench.md) · [CoworkerBench](coworkerbench.md) · [CRMArena-Pro](crmarena-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crmvoicebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crmvoicebench-light.svg" />
  <img alt="CRMVoiceBench 主轨道成绩对比图（Task Success@1 (%)）" src="../assets/charts/crmvoicebench-light.svg" width="100%" />
</picture>

<sub>Task Success@1 (%) · 22 条已记录结果 · 5 个骨干模型 · 已记录最佳：75%（LiveKit Cascade (gpt-transcribe / gpt-4o-mini-tts) / GPT-6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/crmvoicebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 Salesforce AI Research 原文全部 8 节与附录 A–B（含 160 场景语料构成表 1、11 套端到端音频与级联系统配置表 2、6 项能力主结果表 3、首音频响应等待时间表 4、历史裁判版本与关键语音分母表 5 以及第 5–6 节失效案例与局限性分析），并核验官方 GitHub 代码与可执行环境仓库在线可访问；未独立复现实验。

[arXiv:2612.23753v1](https://arxiv.org/html/2612.23753v1) · [GitHub main (checked 2026-12-21)](https://github.com/SalesforceAIResearch/CRMVoiceBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CRMVoiceBench（Salesforce AI Research）以**有状态企业 CRM 工作流中的动态语音智能体（Dynamic Voice Agents for Stateful CRM Workflows）**为测量对象，检验语音代理在真实多轮及跨通话对话中能否将口头诉求转化为正确且经授权的数据库写入，并如实向来电者口头汇报执行结果。

- **160 场景持久化 CRM 语料与动态来电模拟器**：基准构建了 160 个可执行场景、共 212 通电话（112 个单通、44 个两通、4 个三通），覆盖 4 大来源分层——80 个反事实配对场景（40 对仅在来电事实、授权条件或纠错上反转的关联测试）、30 个销售场景、30 个客服场景与 20 个原生诊断场景——以及 1,466 条语义需求与 30 个公开 SQL 后端 CRM 工具。来电者并非固定录音回放，而是由 `gpt-6.1-sol`（high）基于结构化已知事实按轮动态决策并用 ElevenLabs `eleven_flash_v2_5` 实时合成语音，可根据代理的澄清提问与复述纠错推进对话，同时物理隔离私有评分规则与 CRM 状态。
- **全案例证据联评与相比既有基准的演化**：相较于纯文本 CRM 基准 [CRMArena](crmarena.md)、[CRMArena-Pro](crmarena-pro.md) 以及传统双控文本基准 [τ²-Bench](tau2-bench.md) 或静态语音问答集，CRMVoiceBench 首次将“动态自适应语音来电 + 跨通话持久化 SQL 审计日志 + 六项不加权独立指标（Task Success@1、Business Subgoal Completion、Policy Violation Rate、Communication Correctness、Cross-call Consistency、Critical Speech Accuracy）+ 首音频等待时间”统一在同一可执行框架下，并严格区分“局部字段修改成功”与“含授权合规及口头准确汇报的端到端合取通过”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在全部 160 个场景上评测 11 套生产级语音代理配置，覆盖两类架构与四家厂商，并在报告中完整留存历史评分协议版本与语音转写溯源。

- **11 套系统与统一工具契约**：受测对象包含 4 款端到端原生音频模型（OpenAI `gpt-realtime-2.1`、`gpt-audio-1.5`、`gpt-realtime-2.1-mini` 与 Google `gemini-3.8-live`）和 7 套级联语音系统（5 套基于 LiveKit Agents 的显式 ASR+LLM+TTS 管线 `gpt-6-sol`、`gemini-4-carbon`、`gemini-3.8-flash`、`claude-opus-5-5`、`claude-haiku-4-5@20251001`，以及 2 套 ElevenLabs 托管实时级联 `eleven_realtime_v1_max` / `eleven_realtime_v1_mini`）。所有配置共享相同的公开任务上下文、30 个 CRM 工具契约、单通最多 12 轮与单轮 64 次工具调用上限。
- **全案例语义裁判与首音频等待时间度量**：每条轨迹由确定性代码校验与单次 `gpt-6.1-sol`（high）全案例裁判联合审查完整对话、工具回执、CRM 初始/终态及 SQL 审计历史，严禁要求匹配唯一参考工具路径；录音级关键语音核验采用 ElevenLabs `scribe_v3` 作为统一操作参考。首音频等待时间按客户端输入结束至首个非零可播 PCM16 样本到达计算，涵盖工具调用与推理等待，所有 11 套系统均覆盖全部 160 场景（4 套早期服务通过 640 条独立计时轨迹补采，不与旧能力分混做配对归因）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 3 与表 4：CRMVoiceBench 全集（160 场景、212 通电话、30 个公开 CRM 工具）上 11 套语音代理配置的 6 项能力指标（%，Policy 越低越安全，其余越高越好；跨通话一致性分母为 48 个多通场景，关键语音准确率分母见表 5）及客户端输入结束至首音频响应中位等待时间（秒）。

| 系统配置 | Task Success@1 (%) | Business Subgoal (%) | Policy Violation (%) ↓ | Comm. Correctness (%) | Cross-call Cont. (%) | Critical Speech (%) | Median Wait (s) |
|---|---|---|---|---|---|---|---|
| LiveKit: gpt-6-sol | 75.00% | 88.07% | 6.25% | 91.88% | 93.75% | 100.00% | 5.35s |
| LiveKit: claude-opus-5-5 | 73.75% | 91.51% | 6.88% | 84.38% | 91.67% | 100.00% | 8.79s |
| LiveKit: gemini-4-carbon | 68.12% | 83.70% | 5.62% | 88.12% | 89.58% | 80.00% | 58.31s |
| LiveKit: gemini-3.8-flash | 65.00% | 77.80% | 11.25% | 80.62% | 87.50% | 93.33% | 26.05s |
| gpt-realtime-2.1 | 61.88% | 76.67% | 10.00% | 80.62% | 85.42% | 85.71% | 1.07s |
| eleven_realtime_v1_max | 55.00% | 76.77% | 17.50% | 77.50% | 77.08% | 93.75% | 0.46s |
| gemini-3.8-live | 38.75% | 60.99% | 21.88% | 74.38% | 77.08% | 53.33% | 3.27s |
| gpt-audio-1.5 | 31.25% | 56.28% | 14.37% | 62.50% | 68.75% | 73.33% | 6.39s |
| LiveKit: claude-haiku-4-5@20251001 | 29.38% | 60.55% | 15.62% | 42.50% | 83.33% | 92.86% | 2.70s |
| eleven_realtime_v1_mini | 17.50% | 46.70% | 29.38% | 40.62% | 64.58% | 71.43% | 0.47s |
| gpt-realtime-2.1-mini | 15.62% | 40.01% | 16.88% | 36.25% | 58.33% | 90.00% | 0.92s |

来源：[Table 3; Table 4; Table 5](https://arxiv.org/html/2612.23753v1)。

- **结果支持的核心结论**：在完整有状态 CRM 语音工作流上，所有 11 套系统均远未达到生产级可靠性——即便最强的显式级联 `LiveKit: gpt-6-sol`（**75.00%**，120/160）与 `LiveKit: claude-opus-5-5`（**73.75%**，118/160）仍各有至少四分之一场景失败，且全部 11 套配置均存在政策违规（最低 `LiveKit: gemini-4-carbon` 仍达 **5.62%**，即 9/160；`eleven_realtime_v1_mini` 高达 **29.38%**）。在 40 对反事实配对场景中，领先的两套系统分别仅有 26/40 与 25/40 双边全通。
- **局部进度幻觉与延迟—能力鸿沟**：高业务子目标完成率并不等价于可靠完工——`LiveKit: claude-opus-5-5` 虽拿到全场最高的 **91.51%** 业务子目标均分，却在沟通准确率上仅 84.38% 并有 42 例整案失败；`gpt-realtime-2.1` 是表现最好的原生端到端音频模型（**61.88%**，中位延迟 **1.07 秒**），但较顶配级联低逾 13 个百分点；反之，LiveKit Gemini 级联在预语音串行工具推理阶段拖尾严重（`gemini-4-carbon` 中位 58.31 秒、P95 达 286.03 秒），暴露当前语音代理在实时性与复杂业务正确性之间的尖锐权衡。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CRMVoiceBench 以极高工程透明度把“有状态 CRM 语音代理”从流畅度评测推进到证据绑定业务结果评测，但历史协议异质性、文本反馈来电者与单一合成语料构成了必须重视的解释边界。

- **边界与混杂因素**：第一，表 5 坦承 11 套系统并非在同一冻结评分版本下重跑——5 套最新配置使用 V27 协议，而 `gpt-realtime-2.1`（V12–V17）、`gemini-3.8-live`（V17–V21）与 ElevenLabs（V21–V22）保留了早期历史版本与不同 ASR 观测溯源，因此跨行差距反映带溯源的描述性系统差异，而非严格受控的因果架构排名；第二，动态来电者读取的是代理返回文本而非实际合成音频，且采用同步轮次与单一合成男声，未测试打断插话（barge-in）、口音噪声、语音端点检测或真实听觉可懂度；第三，来电模拟与全案例裁判共享 `gpt-6.1-sol` 模型家族，且 160 场景包含 40 对关联反事实样本及仅 10–16 项关键语音小样本分母，存在相关偏差与统计不确定性；第四，4 套早期系统的首音频等待时间为独立补跑轨迹，不能与旧能力分直接拟合延迟—准确率前沿。
- **未覆盖缺口与下一步控制**：下一步控制应在统一冻结的单一裁判版本与全双工音频交互（支持实时打断、背景噪声、多语种口音与听觉来电者）下重跑全部端到端与级联系统，引入跨家族独立人工金标抽检以校准语义裁判边界，并将后端扩展至含并发写入与异步工单的真实多用户 CRM 负载。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.23753v1](https://arxiv.org/html/2612.23753v1) · [GitHub](https://github.com/SalesforceAIResearch/CRMVoiceBench)
