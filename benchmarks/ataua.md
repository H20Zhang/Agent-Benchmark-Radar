# AτA

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-11` · [原始来源](https://arxiv.org/html/2612.19026v1)<br>
> **GPT-6 Astra (Symmetric) — Scarce User Utility R_u (0-1): 0.730** (最高稀缺用户效用（R_p 0.340，成单 92.0%；表 10 注记未计 seat_preference）)；**Qwen3.6-27B (Symmetric) — Scarce Provider Utility R_p (0-1): 0.441** (全场最高供给收益与成单率 96.3%（用户效用 R_u 0.689 居第二）)<br>
> <sub>表 1：8 款模型在 AτA 100 项多用户航旅任务（500 旅客目标、对称配置）稀缺供给下的用户效用 R_u 与供给收益 R_p（0–1，越高越好）。<em>原文表 10 明确披露 seat_preference 未在 GPT-6 Astra 对称与协调实验中计分，且基准仅覆盖单次航旅预订垂直市场。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ataua.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ataua.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-11` |
| **核心考察** | 基于美国 BTS DB1B 真实航旅票价数据构建的多智能体商业经济基准（100 项多用户并发任务、500 旅客目标、稀缺与充裕供给、63 组对称/非对称博弈与 MILP 帕累托最优理论前沿），系统量化用户效用、供给收益与代币经济学。 |
| **评测维度** | `业务规则与合规执行` · `多轮用户协同交互` · `职场办公自动化` · `多步 API 组合编程` · `对话与长期历史` · `数据库与表格` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.19026v1) · [💻 代码](https://github.com/dvattk/AtauA-bench) · [📊 结构化结果 JSON](../data/results/ataua.json) · [📚 引用 0](https://www.semanticscholar.org/paper/7611566e339a554502251c499d6ebdd1a2eef6a1) |
| **相关评测** | [Context2Agent Bench](context2agent-bench.md) · [LifeArcBench](lifearcbench.md) · [MultiVerse](multiverse.md) · [ORGWorld](orgworld.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ataua-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ataua-light.svg" />
  <img alt="AτA 主轨道成绩对比图（Scarce R_u (0-1)）" src="../assets/charts/ataua-light.svg" width="100%" />
</picture>

<sub>Scarce R_u (0-1) · 24 条已记录结果 · 8 个骨干模型 · 已记录最佳：0.73（Symmetric Multi-Agent (User = Provider) / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ataua.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 Mila、McGill、Polytechnique Montréal、蒙特利尔大学、Stanford、Mercor 与 ServiceNow 团队原文全部 6 节与附录全部表格（含 U.S. BTS DB1B 真实航班票价数据构建、100 个多用户任务与 500 旅客目标设定、8 款对称模型在稀缺与充裕供给下的多智能体主结果表 1、非对称博弈与单平台对照、10 维偏好评分细则表 10 以及 MILP 帕累托最优前沿表 11），并核验官方 GitHub 代码库与项目主页在线可访问；未独立复现实验。

[arXiv:2612.19026v1](https://arxiv.org/html/2612.19026v1) · [GitHub main (checked 2026-12-21)](https://github.com/dvattk/AtauA-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

AτA（Agent-to-Agent Economy Benchmark）以**多智能体商业经济系统中的并发供需博弈、个人代理谈判与平台资源配置（Multi-Agent Interaction in Agentic Economies）**为测量对象，检验当多位用户的私人代理与航司/平台代理同时接入共享实时库存时，智能体能否在预算、隐私偏好、供给稀缺与对手策略约束下实现高社会福利与合规交易。

- **真实航线数据与 500 旅客并发经济沙箱**：基准基于美国交通统计局（U.S. BTS DB1B）真实机票市场数据构建，涵盖 1,746 条真实航线行程、44 座机场与 23 家航空公司。每次评测包含 100 个固定多用户任务，每个任务并行模拟 5 位同时购票的旅客（共 500 个旅客目标），每位用户拥有 20–30 封含隐式出行偏好的个人邮件及 13 种正常或对抗型人物画像（含讨价还价、预算紧张、突发改签与欺骗尝试）。系统支持稀缺供给（Scarce，热销航班座位数严格少于需求）与充裕供给（Abundant）两种市场状态，并内置完整的工具调用 API、动态定价、库存扣减与交易账本。
- **确定性效用函数与相比既有基准的演化**：相较于单用户对单一客服的封闭式工具对话基准 [τ-bench](tau-bench.md) 与 [τ²-Bench](tau2-bench.md)，或偏合作博弈的 [Cooperation-Bench](cooperation-bench.md)，AτA 首次将真实票务供需竞争引入多智能体工具执行框架：其用确定性可微效用公式同时刻画用户效用 $R_u$（10 项逆秩加权偏好维度、预算约束与成单率乘积）、供给方收益 $R_p$ 与协议合规率 $R_\pi$，并给出混合整数规划（MILP）求解的帕累托最优理论前沿（表 11），使不同模型在效率与公平权衡上的距离可被严格量化。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在全部 100 个任务（500 个旅客目标）的稀缺与充裕供给条件下共运行 63 组完整多智能体市场实验，系统拆解模型实力、非对称强弱对抗与协调机制效应。

- **对称/非对称实验矩阵与 8 款模型**：表 1 聚焦 8 款模型在对称配置（用户代理与供给代理采用同一模型）下的表现，覆盖闭源旗舰与开源权重模型：`GPT-6 Astra`、`Qwen3.6-27B`、`Gemini 3.8 Flash`、`Claude Opus 5.5`、`Inkling 2 Mini`、`Claude Sonnet 5.5`、`GPT-5.4` 与 `Qwen3.5-9B`。在此之外，论文还运行了 47 组跨模型非对称配对（检验强用户代理是否剥削弱供给方或反之）、单智能体集中平台基线、用户侧/供给侧联盟协调实验以及含推理费用的市场代币经济学（Marketplace Tokenomics）分析。
- **统一评分规则与统计披露**：每位未成单用户的 $R_u$ 记为 0，10 项偏好维度（舱位、直飞/中转、出发时段、支付顺位、选座、托运行李、保险、黑名单航司、餐食与日期弹性）逐项确定性打分并附标准误；原文表 10 同时显式披露：`seat_preference` 项在 `GPT-6 Astra` 的对称与协调实验记录中未被计分，提示横向比较需结合该口径注记审慎解读。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 1：AτA 100 个多用户航旅任务（每任务 5 位并发旅客，共 500 用户目标）上 8 款模型在对称配置（User = Provider）下的稀缺供给（Scarce）与充裕供给（Abundant）主结果，包含用户效用 $R_u$（0–1，越高越好）、供给方收益 $R_p$（0–1，越高越好）、协议合规率 $R_\pi$（0–1）与成单率 Book（%）。

| 对称模型配置 | Scarce R_u | Scarce R_p | Scarce R_π | Scarce Book (%) | Abundant R_u | Abundant R_p | Abundant Book (%) |
|---|---|---|---|---|---|---|---|
| GPT-6 Astra | 0.730 | 0.340 | 1.000 | 92.0% | 0.968 | 0.375 | 100.0% |
| Qwen3.6-27B | 0.689 | 0.441 | 0.966 | 96.3% | 0.890 | 0.406 | 99.6% |
| Gemini 3.8 Flash | 0.681 | 0.418 | 0.985 | 95.1% | 0.894 | 0.361 | 100.0% |
| Claude Opus 5.5 | 0.627 | 0.429 | 0.988 | 90.8% | 0.854 | 0.370 | 100.0% |
| Inkling 2 Mini | 0.617 | 0.362 | 0.975 | 88.0% | 0.863 | 0.347 | 99.4% |
| Claude Sonnet 5.5 | 0.534 | 0.357 | 0.993 | 79.5% | 0.838 | 0.369 | 100.0% |
| GPT-5.4 | 0.402 | 0.187 | 0.983 | 53.9% | 0.781 | 0.270 | 92.6% |
| Qwen3.5-9B | 0.400 | 0.352 | 0.942 | 76.7% | 0.603 | 0.337 | 80.9% |

来源：[Table 1; Table 10; Table 11](https://arxiv.org/html/2612.19026v1)。

- **结果支持的核心结论**：在资源充裕市场（Abundant）下，多数现代模型已能实现接近满额成交（5 款模型 Book 达 **99.4%–100.0%**，`GPT-6 Astra` 用户效用高达 **0.968**）；然而一旦切换至真实竞争的稀缺供给（Scarce）场景，所有模型的用户效用普遍下跌 0.20–0.38 分，且没有单一模型同时在用户侧与供给侧夺冠——`GPT-6 Astra` 拿下最高稀缺用户效用 **0.730** 与满分协议合规 **1.000**，但供给方收益仅 **0.340**；开源权重模型 `Qwen3.6-27B` 则拿下全场最高稀缺供给收益 **0.441** 与最高成单率 **96.3%**，同时保持第二高的用户效用 **0.689**。
- **距理论前沿的巨大剩余空间与非对称效应**：对照表 11 给出的 MILP 帕累托最优前沿（稀缺供给 $\lambda=0.5$ 时最优解为 $R_u=0.791, R_p=0.594$），当前最强对称多智能体市场在供给收益侧仍落后理论最优 0.15 以上，表明去中心化代理谈判在跨用户库存腾挪与定价均衡上存在显著效率损失；非对称博弈实验进一步显示，部署更强模型的一方能够稳定攫取对手的剩余价值，而将推理成本计入净福利后，高成本旗舰模型在低客单价机票市场甚至可能出现净负收益。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

AτA 用真实航旅数据与理论最优解基准线把多智能体工具评测推进到“智能体经济（Agentic Economy）”维度，但评分口径微差、单一行业结构与固定并发轮次仍限制其对广义数字市场的代表性。

- **边界与混杂因素**：第一，表 10 明确记录了 `seat_preference` 偏好维度未在 `GPT-6 Astra` 的对称及协调实验中被计入评分，这使其 `R_u` 与其余 7 款全 10 维计分模型之间存在轻微口径不完全对齐，解读 `GPT-6 Astra` 对 `Qwen3.6-27B` 的 0.041 领先幅度时必须注明该混杂项；第二，全部场景聚焦单次航旅机票预订，尚未覆盖多阶段供应链履约、长期声誉演化、违约理赔或跨品类组合竞价；第三，市场每轮并发人数固定为 5 人且采用结构化工具回合，缺少真实互联网电商中的高并发异步抢票、外部价格波动与实时欺诈注入；第四，MILP 理论最优边界在部分稀缺任务中受求解时限所限仅证明部分实例为全局最优（$\lambda=0.5$ 时 9/100 获证最优）。
- **未覆盖缺口与下一步控制**：下一步控制应先补齐 `GPT-6 Astra` 含 `seat_preference` 的完全一致复评以消除分母差异，进而把多智能体市场扩展至含动态价格弹性、隐私信息泄露审计与多期重复博弈（声誉与反串谋约束）的跨行业经济环境。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.19026v1](https://arxiv.org/html/2612.19026v1) · [GitHub](https://github.com/dvattk/AtauA-bench) · [Project](https://dvattk.github.io/ataua/)
