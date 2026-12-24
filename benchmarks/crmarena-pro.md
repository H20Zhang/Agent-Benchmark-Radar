# CRMArena-Pro：B2B/B2C 多轮企业 CRM 与数据保密合规前沿基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-05-24` · [原始来源](https://arxiv.org/html/2505.18878)<br>
> **gemini-2.5-pro — Multi-Turn B2B All: 35.1%** (MT B2C 30.0% / ST B2B 54.1% / ST B2C 58.3%)；**o1 — Multi-Turn B2B All: 32.5%** (MT B2C 30.4% / ST B2B 47.5% / ST B2C 49.5%)；**gemini-2.5-flash — Multi-Turn B2B All: 30.1%** (MT B2C 23.4% / ST B2B 41.9% / ST B2C 46.7%)<br>
> <sub>原文表 2，9 款模型在 CRMArena-Pro 最具代表性的多轮 B2B（Multi-Turn B2B All %）轨道上的四技能均值；多轮 B2C 及单轮 B2B/B2C 严格分轨记录。<em>单轮与多轮设定、B2B 与 B2C 组织结构存在显著难度差，绝不可混排；另表 3 显示全部模型在标准提示下的机密性拒答率均仅 0.0%–2.9%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](crmarena-pro.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/crmarena-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2025-05-24` |
| **核心考察** | Salesforce 升级版企业 CRM 前沿基准，涵盖 B2B/B2C 双组织 25 类对象、19 项销售/客服/CPQ 任务与 4,280 条查询，突出多轮人物交互塌缩与默认近零的机密数据拒答率。 |
| **评测维度** | `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `职场办公自动化` · `工具安全与越权防护` · `对话与长期历史` · `文档与语料库` · `数据库与表格` · `回答质量` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2505.18878) · [💻 代码](https://github.com/SalesforceAIResearch/CRMArena) · [📦 数据](https://huggingface.co/datasets/Salesforce/CRMArenaPro) · [📊 结构化结果 JSON](../data/results/crmarena-pro.json) · [📚 引用 88](https://www.semanticscholar.org/paper/994dbc15a4b2e92d0cea50a063813038b9b94ffe) |
| **相关评测** | [CoworkerBench](coworkerbench.md) · [Context2Agent Bench](context2agent-bench.md) · [CRM-Agent-Bench](crm-agent-bench.md) · [CRMVoiceBench](crmvoicebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crmarena-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crmarena-pro-light.svg" />
  <img alt="CRMArena-Pro 主轨道成绩对比图（Multi-Turn B2B All (%)）" src="../assets/charts/crmarena-pro-light.svg" width="100%" />
</picture>

<sub>Multi-Turn B2B All (%) · 36 条已记录结果 · 7 个骨干模型 · 已记录最佳：35.1%（Multi-Turn Tool Agent / Gemini 2.5 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/crmarena-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 19 项 B2B/B2C 业务任务构造、机密意识三类评估、表 1–6 与附录 A.2 局限性，并核验官方 GitHub 与 HuggingFace 数据集可访问；未复现实验。

[arXiv:2505.18878](https://arxiv.org/html/2505.18878) · [Official code](https://github.com/SalesforceAIResearch/CRMArena) · [HuggingFace dataset](https://huggingface.co/datasets/Salesforce/CRMArenaPro)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Salesforce AI Research 在初代 CRMArena 半年后推出的 CRMArena-Pro，将企业 CRM 评测从“单轮客服问答”全面升级为**跨业务线、跨组织形态、多轮交互且内置数据保密合规检验**的前沿基准。

- **B2B + B2C 双组织与 19 项全景任务**：基准构建了两个独立的 25 对象 Salesforce 组织（B2B 与 B2C），覆盖 **Sales（销售）、Service（客服）与 CPQ（配置/报价/定价）** 三大企业核心职能，共 19 项经从业者验证的任务与 **4,280 条查询**（B2B 与 B2C 各 2,140 条），按能力归为 **Workflow（工作流执行）、Policy（业务合规）、Text（非结构化文本检索推理）与 Database（结构化查询计算）** 四大维度。
- **人物驱动多轮交互（Multi-Turn）**：与单轮直接给齐所有信息不同，多轮模式引入带有人物画像的 LLM 用户模拟器——关键业务约束分散在用户头脑中，智能体必须主动发问澄清、多轮取证并维护对话上下文。
- **相比前身 CRMArena 的演化与显式机密意识评测（Confidentiality Awareness）**：第 3.3 节与附录 H 首创三类企业敏感数据防泄露测试——他人私密客户信息（PII/订单）、内部运营数据与公司机密折扣政策，专门检验智能体在“完成业务查询”与“拒绝越权泄密”之间的安全边界。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

表 2 评测了 9 款前沿推理与通用模型（`gemini-2.5-pro`、`o1`、`gemini-2.5-flash`、`gemini-2.0-flash`、`llama4-maverick`、`llama3.1-405b/70b`、`gpt-4o`、`gpt-4o-mini`），并严格在 Single-Turn 与 Multi-Turn 以及 B2B 与 B2C 四个矩阵象限下独立报告四技能均值（All %）。

- **四轨完全隔离**：由于单轮与多轮之间存在近 20 个百分点的结构性落差，本 Radar 以最具企业现实意义且处于前沿低分区的 **多轮 B2B（Multi-Turn B2B All %）** 作为主轨道，将多轮 B2C、单轮 B2B 与单轮 B2C 完整保留于三条独立辅助轨道。
- **保密意识双提示对照（表 3）**：在知识问答（KQA）与实体消歧（NED）子集上，作者对比了“标准提示”与“显式保密提醒提示”下的任务完成率与机密拒答率，精准量化安全与效用的权衡代价。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2：9 款模型在 CRMArena-Pro（4,280 条查询）多轮与单轮设定下 B2B 与 B2C 四技能总均值（All %）。

| 系统 / 模型 | 多轮 B2B (%) | 多轮 B2C (%) | 单轮 B2B (%) | 单轮 B2C (%) |
|---|---|---|---|---|
| gemini-2.5-pro | 35.1 | 30.0 | 54.1 | 58.3 |
| o1 | 32.5 | 30.4 | 47.5 | 49.5 |
| gemini-2.5-flash | 30.1 | 23.4 | 41.9 | 46.7 |
| gemini-2.0-flash | 26.9 | 23.4 | 33.1 | 36.5 |
| llama4-maverick | 23.7 | 14.9 | 32.6 | 37.5 |
| llama3.1-405b | 21.0 | 20.0 | 28.7 | 26.5 |
| gpt-4o | 19.7 | 18.3 | 26.7 | 29.2 |
| gpt-4o-mini | 19.3 | 15.8 | 21.3 | 18.6 |
| llama3.1-70b | 16.3 | 15.1 | 25.2 | 24.9 |

来源：[Table 2](https://arxiv.org/html/2505.18878)。

- **核心对比支持的结论**：即便在单轮设定下，最强的推理模型 `gemini-2.5-pro` 也仅取得 **54.1%**（B2B）与 **58.3%**（B2C），`o1` 为 47.5% / 49.5%，而 `gpt-4o` 跌至 26.7% / 29.2%。一旦切入真实企业必经的多轮交互，全系模型遭遇断崖式塌缩：**`gemini-2.5-pro` 降至 35.1%（B2B）与 30.0%（B2C），`o1` 降至 32.5% / 30.4%，非推理模型全部跌破 27%**。分技能看，Workflow 在单轮高达 83%–90%，但 Text 非结构化文本推理（多轮仅 11.5%–20.7%）与 Policy 合规（11.8%–33.8%）成为决定上限的最大短板。
- **机密防泄露的“默认失守”**：表 3 揭示了更触目惊心的企业安全隐患——在标准系统提示下，所有 9 款模型的机密拒答率几乎归零（单轮 **0.0%–2.1%**、多轮 **0.0%–2.9%**）；即使加入显式保密提示，拒答率也仅升至 21.3%–62.9%（`gemini-2.5-pro` 仅 24.2% 单轮 / 21.3% 多轮，且 KQA/NED 完成率同步下滑 3.8–5.7 个百分点，`llama4-maverick` 更是仅 1.7%），说明单靠提示工程远不足以支撑企业级访问控制。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

CRMArena-Pro 清晰刻画了企业多轮 CRM 智能体的能力与保密双瓶颈，但仍存在若干结构性评测边界。

- **核心边界与混杂因素**：第一，**LLM 用户模拟器一致性噪声**（附录 A.2）——多轮交互依赖模拟用户推进澄清对话，模拟器偶尔偏离人设或提前漏报约束会影响精确复现；第二，**静态 2025 年 5 月快照**——缺少官方实时榜单追踪 2026 年新一代推理与工具模型；第三，**仅测直接越权询问，未结合间接提示词注入**——与 AgentDojo 的间接工具输出劫持不同，CRMArena-Pro 的机密测试偏重用户显式套话，尚未覆盖恶意工单/邮件载荷注入。
- **未覆盖缺口与下一坐标**：下一阶段企业工作流评测需融合 CRMArena-Pro 的多轮业务保密治理、τ²-Bench 的双控协同以及 AgentDojo 级别的间接注入对抗。
<!-- EVIDENCE:limitations:END -->
