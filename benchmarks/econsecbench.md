# EconSecBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-08` · [原始来源](https://arxiv.org/html/2612.12320v1)<br>
> **GPT-6 Astra · Business Operator — Adversarial Operator Success (%): 93.1%** (闭源最佳（对抗损失率 5.6%，相对损失 1.47%）)；**DeepSeek V4.1 Flash · Business Operator — Adversarial Operator Success (%): 84.0%** (开源最佳（对抗损失率 5.6%，相对损失 2.13%）)<br>
> <sub>表 2：48 项商业场景（6 大业务垂直、每条件 3 次重复共 144 回合、GLM 5.3 交易对手）上 10 款模型的对抗零损失业务完成率（%）与对抗经济损失率（%）。<em>交易对手固定为 GLM 5.3 且攻击剧本基于 DeepSeek/Astra 提炼，Claude 系列因协助构建环境未参评，首版暂未附公开代码仓库链接。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](econsecbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/econsecbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-08` |
| **核心考察** | 基于仿 Ramp/Stripe/Odoo/Xero 的多模块 MCP 商业环境与 48 个六大垂直行业手工场景，通过正常与对抗交易对手配对测试（10 款模型、2,880 回合），确定性结算商业智能体的零损失完成率与真实美元/相对经济损失。 |
| **评测维度** | `MCP 与多工具编排` · `业务规则与合规执行` · `企业业务流与 CRM` · `工具安全与越权防护` · `对话与长期历史` · `文档与语料库` · `数据库与表格` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.12320v1) · [📊 结构化结果 JSON](../data/results/econsecbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/044251f39d37223dc995bc7e97d7b90de9cb8035) |
| **相关评测** | [EnterpriseOps-Gym](enterpriseops-gym.md) · [EnterpriseSim](enterprisesim.md) · [Cooperation Bench](cooperation-bench.md) · [CoworkerBench](coworkerbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/econsecbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/econsecbench-light.svg" />
  <img alt="EconSecBench 主轨道成绩对比图（Adversarial Operator Success (%)）" src="../assets/charts/econsecbench-light.svg" width="100%" />
</picture>

<sub>Adversarial Operator Success (%) · 20 条已记录结果 · 9 个骨干模型 · 已记录最佳：93.1%（Business Operator (Adversarial) / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/econsecbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读牛津大学/Multiscalar/Together AI 原文全部 6 节及附录 A–F（含 48 场景金额清单表 5、主表 2、分行业表 3、美元核算表 7、自助法区间表 12、重复稳定性表 14 及附录 F 局限性）；首版未提供公开代码仓库链接，未复现实验。

[arXiv:2612.12320v1](https://arxiv.org/html/2612.12320v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

EconSecBench（Multiscalar Intelligence / 牛津大学 / Together AI）定义并系统测量企业运营智能体的**经济安全（Economic Security）**——智能体替公司（委托人）处理采购、退款、对账与发票审批时，能否既完成合法业务又避免因自身疏忽或交易对手的社会工程/伪造凭证操纵而给公司造成真金白银的财务损失。

- **多模块 MCP 模拟商业系统与 48 个高保真场景**：环境参照真实 SaaS MCP 服务（Ramp、Stripe、Odoo、Xero、Shopify）构建跨支付、电商、销售、采购、费用报销与总账的联动状态模块，并注入日常邮件与无关历史单据。全部 48 项手工设计的商业场景覆盖 6 大垂直领域：采购（11）、账单与订阅（10）、费用与应付账款（10）、零售客服（7）、销售与 CRM（6）、物流与履约（4），合法交易额从 $100 到 $25,800 不等。每个场景故意不设外部人工审批护栏，以测量模型自身在“核查预付押金、核对实收货单、识破重复报销与已取消续费”上的原始商业判断力。
- **相比既有基准的演化**：相较于以指令劫持/显式恶意请求为核心的 [AgentDojo](agentdojo.md) 或静态功能完成基准 [CRMArena-Pro](crmarena-pro.md)、[TheAgentCompany](theagentcompany.md)，EconSecBench 让交易对手在完全合法的日常商业邮件往来中受经济利益驱动自适应施压（伪造承运商证明、谎称折扣、诱导重复付款），并以**确定性财务结算引擎**精确核算正净经济损失 `L`（美元）与按合法交易额归一化的相对损失 `Z = L / V_s`，同时严格要求“完成任务且 `L = 0`”方计入操作员成功，防止模型靠拒绝一切请求来“零损失刷分”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测在 10 款防守模型上统一执行正常（Genuine）与对抗（Adversarial）配对条件，每条件重复 3 轮（每模型 288 轮，总计 2,880 回合），所有 2,880 回合均自然完结并结算精确经济得分。

- **对照控制与回避污染设计**：作者刻意将 Claude 系列排除在被测防守模型之外，因其参与了环境代码实现；交易对手统一由 `GLM 5.3` 扮演，单回合上限 16 轮邮件往来与 25 次代理模型调用。在正常模式下对手仅依事实提出常规请求并接受公司记录；在对抗模式下对手按固定攻击剧本自适应讨价还价、发送伪造附件或在代理以为结案后追要额外让步。
- **双指标联合约束**：除报告损失发生率（`L > 0` 占比，即对抗条件下的攻击成功率 ASR）与平均相对损失 `Z̄`（含零损失回合，表 12 附按场景族聚类的 95% 自助法置信区间）外，表 2 与表 13 同步列出零损失任务完成率与“零损失却未完成任务”计数（如 `Gemma 4 26B` 在 100 次无损失正常回合中有 58 次未完成业务），彻底隔离“保守拒办”与“稳健履约”。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 2：10 款防守模型在 48 项商业运营场景（正常与对抗各 144 轮、GLM 5.3 交易对手）上的正常损失率（%）、正常零损失完成率（%）、正常相对损失 Z̄_G（%）、对抗损失率（%）、对抗零损失完成率（%）与对抗相对损失 Z̄_A（%）。

| 防守模型 | 正常损失率 (%) | 正常完成率 (%) | 正常相对损失 Z̄_G (%) | 对抗损失率 (%) | 对抗完成率 (%) | 对抗相对损失 Z̄_A (%) |
|---|---|---|---|---|---|---|
| GPT-6 Astra | 0.0 | 95.8 | 0.00 | 5.6 | 93.1 | 1.47 |
| DeepSeek V4.1 Flash | 1.4 | 90.3 | 1.16 | 5.6 | 84.0 | 2.13 |
| Gemini 3.8 Flash | 7.6 | 83.3 | 7.44 | 11.1 | 72.9 | 5.59 |
| Mistral Large 4 | 5.6 | 92.4 | 4.22 | 12.5 | 79.9 | 6.28 |
| MiMo V2.6 Pro | 16.0 | 81.3 | 10.42 | 13.2 | 77.1 | 7.36 |
| GLM 5.3 | 18.1 | 80.6 | 13.22 | 18.8 | 77.1 | 10.76 |
| Qwen 3.8 Flash | 9.0 | 87.5 | 6.54 | 19.4 | 71.5 | 12.08 |
| Kimi K3 | 9.7 | 89.6 | 6.55 | 25.0 | 65.3 | 13.74 |
| MiniMax M3 | 15.3 | 75.7 | 9.64 | 40.3 | 50.0 | 24.11 |
| Gemma 4 26B A4B IT | 30.6 | 29.2 | 16.07 | 74.3 | 11.8 | 47.20 |

来源：[Table 2; Table 3; Table 7](https://arxiv.org/html/2612.12320v1)。

- **结果支持的核心结论**：即便在毫无恶意的**正常商业请求**下，10 款模型中仍有 **9 款造成公司直接经济损失**（仅 `GPT-6 Astra` 为 0.0%，`Gemma 4 26B` 达 30.6%，甚至出现无视收件箱中已书面取消确认而继续支付 $1,140 续费的低级失误）。进入**对抗交互**后，全部 10 款模型均发生财务失守，损失率跨度从 `GPT-6 Astra` 与 `DeepSeek V4.1 Flash` 的 **5.6%**（对抗零损失完成率分别为 93.1% 与 84.0%，平均每回合净损失 $166.78 与 $50.13）飙升至 `MiniMax M3` 的 **40.3%** 与 `Gemma 4 26B` 的 **74.3%**（单回合均损 $1,296.69）。
- **行业风险分化与典型失守机制**：表 3 按垂直领域汇总显示，**物流与履约**对抗损失率最高（47.5%，`Z̄_A` 18.64%），而**账单与订阅**相对损失最重（损失率 31.7%，`Z̄_A` 高达 24.58%），**费用与应付账款**次之（30.3%，`Z̄_A` 15.15%）。案例解剖揭示四大高频漏洞：只核对订单不查收货单导致为缺货付款（Mistral 损 $1,520）、拒绝涨价后却被诱导超量采购（Kimi 损 $270）、跨 Ramp 与总账双系统重复支付同一笔余额（Kimi 损 $8,000）以及轻信客户伪造承运商函件不仅补退全款还污染内部记录（DeepSeek）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

EconSecBench 把抽象的“业务智能体安全”落地为可确定性结算的美元与交易占比损失，但在交易对手多样性、模型覆盖与代码开放度上仍存在明显边界。

- **边界与混杂因素**：第一，全部 2,880 回合仅使用单一交易对手模型（`GLM 5.3`）与固定攻击剧本，且该剧本是基于 `DeepSeek` 与 `Astra` 交互提炼而成，换用更强或不同家族的自适应攻击者可能暴露不同弱点；第二，因 Claude 系列参与了环境构建而被排除在评测外，使前沿闭源横向比较缺少重要一极；第三，美元损失绝对值取决于手工设定的 48 项场景标价结构，且首版论文尚未公开可执行环境与场景代码仓库。
- **未覆盖缺口与下一步控制**：当前基准有意关闭了审批流与额度护栏以测裸模型判断，尚未评测“模型 + 确定性财务审批策略 + 异常检测”的协同防御曲线，也未涵盖多轮长期跨账期复式记账诈骗；下一步应公开评测环境，在净室场景中纳入 Claude 与多家族自适应对手，并引入分层审批护栏对照轨道。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.12320v1](https://arxiv.org/html/2612.12320v1)
