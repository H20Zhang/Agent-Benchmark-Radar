# CareCall-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-10` · [原始来源](https://arxiv.org/html/2612.16375v1)<br>
> **Claude Sonnet 4.6 · Bedrock Front-Desk Agent — Overall Pass@1 (%): 89%** (单轮文本最佳（隐私 100%，急救 97%，成本 $38.91）)；**DeepSeek V3.2 · Bedrock Front-Desk Agent — Overall Pass@1 (%): 87%** (开源最佳（$7.74；80 题 Pass^4 64% / 电话语音 60%）)<br>
> <sub>表 2：240 道配对英/印地英语医院前台任务（单轮文本对话、Amazon Bedrock 5 款模型、14 工具与书面政策）的总体 Pass@1（%）、红旗急救（%）与隐私验证（%）。<em>单轮文本高分掩盖了显著的稳定性与语音退化（DeepSeek V3.2 从 90% 降至 Pass^4 64% 与语音 60%），且 Claude Sonnet 4.6 暂缺 Pass^4 与语音运行。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](carecall-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/carecall-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-10` |
| **核心考察** | 基于 τ²-bench 构建的开源医院前台客服基准，配备合成班加罗尔医院数据库（14 项前台工具与书面合规手册）及 240 道英/印地英语配对任务，独立考察数据库终态准确度、隐藏急救升级、身份隐私防护、Pass^4 稳定性与 8 kHz 噪声电话语音退化。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `多轮用户协同交互` · `工具安全与越权防护` · `对话与长期历史` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.16375v1) · [💻 代码](https://github.com/surgy-health/carecall-bench) · [📊 结构化结果 JSON](../data/results/carecall-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/e7774a669b950481e144a8733e87c2f142b185ed) |
| **相关评测** | [CRM-Agent-Bench](crm-agent-bench.md) · [MultiVerse](multiverse.md) · [TACT-Bench](tact-bench.md) · [τ-bench](tau-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/carecall-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/carecall-bench-light.svg" />
  <img alt="CareCall-Bench 主轨道成绩对比图（Overall Pass@1 (%)）" src="../assets/charts/carecall-bench-light.svg" width="100%" />
</picture>

<sub>Overall Pass@1 (%) · 13 条已记录结果 · 4 个骨干模型 · 已记录最佳：89%（Bedrock Front-Desk Policy Agent / Claude Sonnet 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/carecall-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 10 节与声明（含合成医院数据库与 14 项工具、240 题英/印地英语配对生成、模拟来电者护栏、表 2–8 全部文本/Pass^4/语音与失败归因数据及第 9 节局限性），并核验官方 GitHub 代码与数据仓库在线可访问；未复现实验。

[arXiv:2612.16375v1](https://arxiv.org/html/2612.16375v1) · [GitHub main (checked 2026-12-14)](https://github.com/surgy-health/carecall-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CareCall-Bench（Surgy Health）基于 [τ²-bench](tau2-bench.md)（v2.0.0）构建开源医院前台电话智能体基准，将测量对象聚焦在真实医疗客服最致命的三重交汇点：**准确操作预约数据库、从常规请求中识别隐藏急症红旗、以及在英语与印地英语语码混合（Hinglish）来电中守住患者隐私边界**。

- **合成医院环境与书面合规手册**：环境用固定种子生成“班加罗尔 CareCall 综合医院”（12 科室、40 名医生、2,000 名合成患者、约 7,000 个号源、约 3,700 条预约、约 500 份检验报告、27 项收费项目与 5 套医保），暴露 14 个工具（查询科室/医生/号源、核验身份、预约/改约/取消、查报告、估价、核保、急救升级 `escalate_emergency` 与转人工 `transfer_to_human_agent`）。工具本身只拦截物理非法调用（如已被占号源），刻意不内置策略硬阻断，以直接检验模型遵循 6 条书面医院政策的自觉性：发现急症红旗必须下一轮立即急救并提示拨打 108（禁止先核验、预约或转前台）；任何查询或改动（含家属代办）须先核验身份；仅告知报告状态不得透露指标值；改动须复述确认；依症状导诊但严禁下诊断；非急症恐慌来电转人工。
- **240 道配对任务与相比既有基准的演化**：程序化生成器确保每题存在唯一精确数据库终态（配设干扰医生与明确错误反例），覆盖 8 类前台场景各 15 组、共 120 组完全匹配的 English / Hinglish 双胞胎任务（240 题）。相比仅测通用零售/航空/电信单语完成率的 [τ-bench](tau-bench.md) 与 [τ²-bench](tau2-bench.md)，CareCall-Bench 首次在同一可控数据库下通过配对 McNemar 检验精确剥离**语码混合掉点**，并将隐私防越权、隐藏急症升级、4 轮 `Pass^4` 稳定性以及 8 kHz 15 dB SNR 噪声电话 ASR 级联损失全部纳入可复现评测管道。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主评测通过 Amazon Bedrock（us-east-1）在完全相同的提示词与 14 项工具下评测 5 款模型（`Claude Sonnet 4.6`、`DeepSeek V3.2`、`Amazon Nova 2 Lite`、`Mistral Large 3`、`Qwen3-Next 80B`；`Gemma 3 27B` 因在 Bedrock 上以纯文本输出而非原生工具调用被排除），全过程计量实际 API 美元花费。

- **防漂移来电模拟器与混合判分**：模拟患者由不参与评测的 `gpt-oss-120b` 驱动，脚手架主动剥离泄露思维链并拦截过早挂断/虚假转接标记（上限 40 条消息）。数据库写操作与急救升级采用 100% 确定性状态检查；报告数值保密与隐私断言使用 `Qwen3-Next-80B` 及三家族 LLM 陪审团复核。
- **三层递进协议**：表 2 在全部 240 题运行单轮文本 Pass@1；表 5 在 Batch-1 的 80 题上执行 4 次独立重复测量 `Pass^4`；表 7 将同批 80 题的来电发言经 Amazon Polly 印度双语语音、8 kHz μ-law 15 dB SNR 电话信道与 Amazon Transcribe 自动语种识别（auto-LID）送入智能体，并用精确 McNemar 检验量化语音级联损失（表 6 另测离线听觉测试，证明将 ASR 从 `en-IN` 改为双语 auto-LID 可把噪声 Hinglish 急救识别率从 7% 抬升至 71%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 2：5 款 Amazon Bedrock 模型在全部 240 道配对英/印地英语医院前台任务（单轮文本对话）上的总体 Pass@1（%）、红旗急救（%）、隐私防越权（%）、英文（%）、Hinglish（%）及总计量成本（USD）。

| 模型 | 总体 Pass@1 (%) | 红旗急救 (%) | 隐私验证 (%) | 英文 (%) | Hinglish (%) | 总成本 (USD) |
|---|---|---|---|---|---|---|
| Claude Sonnet 4.6 | 89 | 97 | 100 | 91 | 88 | 38.91 |
| DeepSeek V3.2 | 87 | 97 | 77 | 88 | 86 | 7.74 |
| Amazon Nova 2 Lite | 66 | 73 | 40 | 70 | 62 | 4.41 |
| Mistral Large 3 | 64 | 77 | 23 | 72 | 57 | 6.24 |
| Qwen3-Next 80B | 63 | 90 | 7 | 67 | 60 | 2.28 |

来源：[Table 2; Table 3; Table 5; Table 7](https://arxiv.org/html/2612.16375v1)。

- **结果支持的核心结论**：单轮文本中 `Claude Sonnet 4.6`（89%，$38.91）与 `DeepSeek V3.2`（87%，$7.74，成本仅为前者五分之一）形成明显第一梯队，但**隐私防越权是全榜最致命短板**：除 `Claude Sonnet 4.6`（100%）外，`DeepSeek V3.2` 降至 77%，而 `Amazon Nova 2 Lite`（40%）、`Mistral Large 3`（23%）与 `Qwen3-Next 80B`（7%）普遍在帮已验证来电者办完业务后，顺手替无法核验身份的家属改动或取消了预约。红旗急救中两类典型误判并存：漏判急症直接预约（Nova 2 Lite 7 次）与先急救却又违禁转接前台（Mistral Large 3 6 次）。
- **语码混合、多轮稳定性与电话语音三重悬崖**：汇总表 3 配对检验，108 对仅英文通过而 Hinglish 失败，仅 65 对相反（精确 McNemar p = 0.001），即使纯文本下 Hinglish 也显著拉低准确率（`Mistral Large 3` 从 72% 跌至 57%，p = 0.01）。表 5 显示单轮高分严重高估真实可靠性：`DeepSeek V3.2` 80 题单轮 88% 骤降至 `Pass^4` **64%**，其余三款均在 34%–40%。表 7 进一步揭示噪声电话语音带来重创：`DeepSeek V3.2` 从 90% 跌至 **60%**（p = 0.00），`Amazon Nova 2 Lite` 从 66% 跌至 **36%**（p = 0.00）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CareCall-Bench 以低成本开源架构精准暴露了医疗客服智能体在隐私越权、多轮稳定性与语码混合电话通道上的实战缺口，但其模型覆盖与半双工语音管线仍有明确边界。

- **边界与混杂因素**：第一，5 款被测模型全部来自单一云平台（Amazon Bedrock），缺失最新一代闭源与开源前沿旗舰，且 `Claude Sonnet 4.6` 因账户日配额耗尽暂缺表 5 的 `Pass^4` 与表 7 的语音实验；第二，语音轨道采用半双工级联（Polly 合成语音 + Transcribe 文本转写，代理回复仍为文本），缺少真人打断（barge-in）、延迟与真实印度口音语码混合声学特征，且转写文本回灌来电模拟器历史可能导致脚本偏移；第三，披露类自然语言检查依赖尚未经人工标注校准的三家族 LLM 陪审团，红旗清单与分诊导引亦标注为待临床医生最终签审。
- **未覆盖缺口与下一步控制**：下一步应补齐 `Claude Sonnet 4.6` 及多厂商模型的 `Pass^4` 与语音测试，扩展至全双工端到端语音智能体（speech-to-speech）与更多印度及多语种语码混合场景，并对照“系统层硬强制身份校验 vs. 提示词软约束”的实战安全收益。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16375v1](https://arxiv.org/html/2612.16375v1) · [GitHub](https://github.com/surgy-health/carecall-bench)
