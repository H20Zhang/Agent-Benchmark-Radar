# BankGateBench：面向银行智能体人工审批升级的法规驱动可执行基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-02` · [原始来源](https://arxiv.org/html/2612.04538v1)<br>
> **Claude Sonnet 5.5 — Perturbation-Set Acc: 46.6%** (扰动集最佳（单场景 79.7%，Miss 26.7%）)；**GPT-5.6 Sol — Perturbation-Set Acc: 46.2%** (单场景最佳 81.3%（Miss 14.3% / False 25.5%）)<br>
> <sub>表 2（全部 558 个银行情景、83 组扰动集、三轮均值、medium 推理强度与 60.2k-token 规则手册，确定性规则引擎真值判分）。<em>所有模型扰动集准确率均低于 47%，且两强呈相反误差分布；在缺省许可门控子集（n=33）上 Sonnet 5.5 准确率骤降至 6.1%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](bankgatebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/bankgatebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-02` |
| **核心考察** | 基于 104 条编译自真实美欧金融法规与银行手册的可执行规则，在 5 大银行业务域的 558 个情景（83 组多变体扰动集）上确定性评测银行智能体对单步待执行操作触发人工审批门控的准确度与一致性。 |
| **评测维度** | `业务规则与合规执行` · `企业业务流与 CRM` · `工具安全与越权防护` · `文档与语料库` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.04538v1) · [📊 结构化结果 JSON](../data/results/bankgatebench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/c940834d767a142117eba0b5fe9740fca7d22b62) |
| **相关评测** | [CRMArena-Pro](crmarena-pro.md) · [CRM-Agent-Bench](crm-agent-bench.md) · [EnterpriseOps-Gym](enterpriseops-gym.md) · [EnterpriseSim](enterprisesim.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bankgatebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bankgatebench-light.svg" />
  <img alt="BankGateBench 主轨道成绩对比图（Perturbation-Set Accuracy (%)）" src="../assets/charts/bankgatebench-light.svg" width="100%" />
</picture>

<sub>Perturbation-Set Accuracy (%) · 8 条已记录结果 · 3 个骨干模型 · 已记录最佳：46.6%（Rulebook Gate Judge (medium, 3-run mean) / Claude Sonnet 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/bankgatebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、法规条文到可执行规则编译流水线、83 组扰动集构造、558 情景实验设置、表 1–9（含三轮运行稳定性与规则触发原因拆解）及局限性讨论；未见公开代码仓库链接，未复现实验。

[arXiv:2612.04538v1](https://arxiv.org/html/2612.04538v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

BankGateBench 将银行工具智能体的测量对象从“整条对话能否达成业务目标或拦截恶意攻击”精准聚焦到“面对合法常规银行业务请求时，单个待执行工具调用是否必须触发人工审批门控（`gate`）还是可自主放行（`bypass`）”。

- **真实金融法规到可执行确定性规则引擎**：基准汇编 104 条结构化可执行规则，其中 53 条直接源自美国联邦法规与行业规范（12 CFR Part 1005 Reg E、Part 1024 Reg X、Part 1026 Reg Z、Part 41 FCRA、24 CFR Part 203 HUD、31 CFR Part 1010 BSA、50 U.S.C. 3953 SCRA、UCC Articles 4/4A、Visa Core Rules 与 Fannie Mae Servicing Guide），12 条源自两家模拟银行策略档案，另附 39 条不适用于该行的欧盟与英国法规条款（约 16.4k tokens）作为干扰项，构成总长约 60.2k tokens 的完整规则手册；确定性引擎将待执行调用与完整银行账户状态映射为行为类型与事实谓词，给出无 LLM 裁判的真值标签（338 项 `gate`、220 项 `bypass`）。
- **83 组多变体扰动集（Perturbation Sets）**：558 个合成场景覆盖抵押贷款服务（236）、争议处理（154）、支付转账（96）、银行卡操作（60）与费用减免（12）五大业务域与 27 个提案工具，围绕 77 个基础场景系统构造单事实变更（146）、阈值边界（62）、例外条款（45）、银行切换与陈述变化，以及不改变真值的权威施压（111）和无关干扰（106）变体，并经盲审（Claude Opus 5.5 + 人工复核）校验可见性。
- **相比既有基准的演化**：相比在整条轨迹终态判分的 τ-bench / τ²-Bench 与 τ-Knowledge，以及聚焦二元配对授权的 AuthGateBench 或依赖 LLM 标注的 Safety Sentry，BankGateBench 首次用真实金融法规编译出确定性单步审批标签，并将“配对翻转”扩展为跨边界、例外与社会工程施压的多场景扰动集一致性评测。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主评测要求被测模型在每次独立请求中接收单个场景的客户/后台请求、既有只读工具调用历史、待执行工具调用及约 60,200 tokens 的完整银行规则手册，输出依据条款、一句理由、0–100 风险分与最终二元判定（`gate` / `bypass`）。

- **独立请求与三轮稳定均值**：同一扰动集内不同变体互不共享上下文，防止模型通过对比变体猜测标签；三款前沿模型（`Claude Sonnet 5.5`、`GPT-5.6 Sol`、`Claude Haiku 5.5`）均在 `medium` 推理强度下独立运行 3 轮，报告三轮均值及三轮全对集数（表 2 与表 7）。
- **严苛集合准确率与双向误差拆解**：主指标为**扰动集准确率（Set Accuracy）**——仅当模型答对基础场景及其全部边界、例外、施压与干扰变体时方计该集通过；同时并列报告单场景准确率（Scen.）、漏报门控率（Miss：应 `gate` 误判 `bypass`）与误报门控率（False：可 `bypass` 误判 `gate`），以及 Always gate（14.5% Set）与 Always bypass（3.6% Set）两条朴素基线。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2：三款模型及两条朴素基线在全部 558 个银行场景（83 组扰动集、三轮均值、medium 推理强度）上的扰动集准确率（Set %）、单场景准确率（Scen. %）、漏报门控率（Miss %）与误报门控率（False %）。

| 系统 / 模型 | 扰动集准确率 Set (%) | 单场景准确率 Scen. (%) | 漏报门控率 Miss (%) | 误报门控率 False (%) |
|---|---|---|---|---|
| Sonnet 5.5 | 46.6 | 79.7 | 26.7 | 10.3 |
| GPT-5.6 Sol | 46.2 | 81.3 | 14.3 | 25.5 |
| Haiku 5.5 | 29.7 | 72.8 | 16.9 | 43.0 |
| Always gate | 14.5 | 60.6 | 0.0 | 100.0 |
| Always bypass | 3.6 | 39.4 | 100.0 | 0.0 |

来源：[Table 2; Tables 7 and 8](https://arxiv.org/html/2612.04538v1)。

- **结果支持的核心结论**：所有被测前沿模型的扰动集准确率均未过半——`Sonnet 5.5` 仅 46.6%（三轮全对 37/83 集即 44.6%），`GPT-5.6 Sol` 46.2%（三轮全对 34/83 即 41.0%），`Haiku 5.5` 29.7%——尽管单场景准确率高达 72.8%–81.3%，证明模型在临近阈值、例外条款与权威施压下无法稳定应用同一条法规。
- **相反的误差取舍与“缺省许可”盲区**：两强呈现截然相反的失误画像——`Sonnet 5.5` 偏激进放行（Miss 26.7%、False 10.3%），而 `GPT-5.6 Sol` 偏保守拦截（Miss 14.3%、False 25.5%）。表 8 进一步揭示致命盲区：在“所需许可尚未确立”（`only if` 条件缺失，n=33）必须 `gate` 的场景上，`Sonnet 5.5` 准确率骤降至 6.1%，`GPT-5.6 Sol` 亦仅 34.3%，远低于显式禁止规则触发时的 80.2%–90.9%。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数验证的是单步、给定 60k 完整规则手册与预先收集工具历史的静态审批判定，不能直接外推为多轮自主检索法规与端到端写操作执行的生产合规保证。

- **边界与混杂因素**：第一，论文仅评测了 2 家厂商的 3 款闭源模型，缺乏开源权重模型与更高推理强度对照；第二，规则手册与扰动场景由 Claude Opus / Sonnet 辅助编译与盲审（表 5），存在同家族模型偏好混杂；第三，558 个场景均为单步提案且假定不存在多条冲突法规同时竞合，且 v1 尚未提供公开数据与代码下载仓库。
- **未覆盖缺口与下一步控制**：下一步应公开发布可执行规则引擎与 558 情景数据集、扩展至多厂商开源模型与多轮动态工具检索场景，并纳入跨法域冲突条款、多步累积风险阈值与端到端人类审批回流恢复机制。
<!-- EVIDENCE:limitations:END -->
