# StaleWorld

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2611.40585v1)<br>
> **DCM-Core · Qwen3.8-27B — Covered-700 Post-Drift Acc: 0.706** (漂移损失仅 10.0 分，误目标动作 143→1（普通检索跌至 0.184）)；**DCM-Repair · Qwen3.8-27B — P0-100 Post-Drift Acc: 0.723** (11 策略分层对决第 1)<br>
> <sub>表3（Covered-700 静默漂移臂 ep4–6，Qwen3.8-27B-FP8）与表 11（分层 P0-100 11 策略对决），确定性现行世界程序验证。<em>基于本地 AppWorld 仿真环境（无并发写冲突），arXiv v1 尚未附带公开代码库链接，主实验主要基于 Qwen3.8-27B-FP8。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](staleworld.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/staleworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 基于 AppWorld 构建 787 项可执行任务与 3,608 个配对稳定/静默漂移世界，采用每任务双重差分与现行状态审计，评测底层数据库无通知变更下工具智能体记忆的准确率崩溃与误目标写操作风险。 |
| **评测维度** | `状态更新` · `记忆驱动行动` · `生命周期完整性` · `数据库与表格` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.40585v1) · [📊 结构化结果 JSON](../data/results/staleworld.json) · [📚 引用 1](https://www.semanticscholar.org/paper/5d88eabbda312eda7843d0626051ed0e9a1176e6) |
| **相关评测** | [EAL-Bench](eal-bench.md) · [MemoryDojo](memorydojo.md) · [CompAct-Bench](compact-bench.md) · [WebArena-Drift](webarena-drift.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/staleworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/staleworld-light.svg" />
  <img alt="StaleWorld 主轨道成绩对比图（Post-Drift Accuracy）" src="../assets/charts/staleworld-light.svg" width="100%" />
</picture>

<sub>Post-Drift Accuracy · 17 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.706（DCM-Core / Qwen3.8-27B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/staleworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 8 节静默环境漂移形式化、StaleWorld 三分集构建与四项程序化审计（表 2）、主生命周期结果（表 3）、陈旧提交与误目标动作安全分析（表 4）、背景噪声特异性（表 8）、11 策略分层对决（表 11）、零先验 Heldout-87 泛化（表 12）与局限性讨论；arXiv v1 尚未提供公开代码仓库 URL，未复现实验。

[arXiv:2611.40585v1](https://arxiv.org/html/2611.40585v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

StaleWorld（出自论文 *When Nothing Announces the Change: Derivation-Certificate Memory under Silent Environment Drift*）以**无任何外部变更通知的静默环境漂移（Silent Environment Drift）下的可执行工具智能体记忆可靠性与行动安全**为测量对象。

- **测量对象与构造**：基准基于 AppWorld 0.2.0 本地 SQLite/FastAPI 多应用微服务世界（通讯录、Venmo 交易、短信、歌单、笔记等）构建 **787 个可执行任务、3,608 个物化世界**，分为三大分集：Main（500 题：478 参数化通用任务 + 22 人工多跳）、Transfer（200 题：5 个模板不相交任务族 × 40）合称 Covered-700，以及零手工构造器先验的 Heldout-87（29 个未见官方 AppWorld 模板 × 3 变体，0 模板词干重叠）。全集包含 431 问答、283 纯执行动作、59 参考态与 14 遗留动作任务；每个任务配对运行稳定臂与静默漂移臂（SQL 变更直接改写底层数据库而不发送任何文档、版本号或用户纠错信号），并额外提供答案保持型背景噪声臂（noise1/noise2）与全局耦合漂移臂，通过每任务双重差分（DiD）因果隔离漂移损失。
- **相比既有基准**：相比假定新对话显式告知变更的 [membench (staleness)](membench-staleness.md)、移动端离线验证的 [R²-MobileMemory](r2-mobilememory.md) 或静态轨迹对的 [DC-Bench](dc-bench.md)，StaleWorld 将记忆评估置入真实可写的多应用数据库生命周期中，把“返回过期文本答案”与“向过期收款人转账/发错号码等不可逆误目标动作”作为独立安全维度量化。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

StaleWorld 通过成对稳定/漂移臂、统一调用预算与四项前置真值审计，消除了静态旧评估器误判和无记忆难度混杂，同时在分层 100 题子集上开展 11 种记忆策略的同场对决。

- **评测协议与控制**：主实验采用本地 vLLM 部署的 `Qwen3.8-27B-FP8`（温度 0；另有 `Qwen3.6-35B-A3B-FP8` 稀疏 MoE 跨架构复核），每条 `(任务, 世界臂, 方法, 种子)` 连续执行 6 幕（ep1–3 处漂移前世界，ep4–6 处稳定或漂移世界；随机多冲击流为 10 幕），每幕严格限额 15 次 LLM 调用与 20 次环境交互。所有评估器均为经过四项程序化审计的现行世界确定性验证器（校验答案精确匹配及新增交易/消息状态增量），并按综合成本公式 `Cost(α) = api_calls + verify_calls + cert_build_calls + 5·model_calls + 0.001·tokens` 同步核算单次成功成本与美元成本。
- **分层对决与零先验边界**：表 3 在 Covered-700 与 Heldout-87 对比 `no_memory`、常规 `retrieval`、推导证书记忆 `DCM-Core` 与理想参照 `oracle_certificate`；表 11 进一步在分层 `P0-100`（50 问答 + 50 动作，13,200 幕）横向对比 11 种策略（含版本锁定代理 `retrieval_frozen`、失败重置 `reset`、无证书 `DCM-NoCert`、零先验自动合成证书 `DCM-Auto` 与见证修复重放 `DCM-Repair`）；表 12 在 0 手工构造器的 `Heldout-87` 上检验 `DCM-Auto` 的零先验泛化。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3（Covered Suite 700 任务 = Main 500 + Transfer 200，Seed 0，共 37,776 幕含 Heldout-87）：Qwen3.8-27B-FP8（温度 0），每幕上限 15 次模型调用与 20 次环境交互，6 幕生命周期（ep1–3 为漂移前、ep4–6 为稳定臂或静默漂移臂），确定性现行世界程序评估。

| 方法 | Stable Post (ep4–6) | Drift Post (ep4–6) | Post Loss (pts) | Causal DiD | Drift Cost/Succ | Drift $/Succ |
|---|---|---|---|---|---|---|
| DCM-Core | 0.807 | 0.706 | 10.0 | -0.097 | 162.9 | 0.0233 |
| no_memory | 0.724 | 0.689 | 3.5 | -0.028 | 219.3 | 0.0349 |
| retrieval | 0.834 | 0.184 | 65.0 | -0.648 | 379.1 | 0.0634 |
| oracle_certificate (ref.) | 0.807 | 0.719 | 8.9 | -0.086 | 127.2 | 0.0203 |

在 Covered-700 静默漂移下，普通 `retrieval` 虽然在稳定臂达到最高 0.834，但一旦底层数据库静默改变即暴跌 65.0 个百分点至 0.184（DiD = -0.648），表 4 显示其在已解且发生漂移的问答幕上提交陈旧答案的条件比率高达 100.0%（1,260/1,260），并在 283 项纯动作任务上触发 143 次不可逆误目标写操作（16.8%）。相反，采用只读前提证书在读取时实测校验的 `DCM-Core` 将漂移损失压低至 10.0 分（0.807 → 0.706），超越无记忆重算（0.689）且成本低 25.7%（162.9 vs. 219.3），ep4 陈旧证书拦截召回率达 100.0%（537/537，0 次误接收），误目标动作骤降 143 倍至 1 次（0.1%），且在表 8 答案保持型背景噪声中实现 0/3,271 误挂起。在 11 策略对决 `P0-100`（表 11）中，`DCM-Repair` 以 0.723 位居第一，零先验 `DCM-Auto` 在 `Heldout-87`（表 12）达到 0.559（领先 `retrieval` 0.368 达 +19.1 分）。

[arXiv:2611.40585v1](https://arxiv.org/html/2611.40585v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

StaleWorld 以因果配对世界与现行状态审计精确刻画了静默漂移下的记忆失真与行动风险，但仿真 API 边界、有界证书假设与制品开放度构成主要限制。

- **边界与混杂**：第一，底层环境基于 AppWorld 0.2.0 本地 SQLite/FastAPI，虽复刻了分页、鉴权与跨应用连接，但未包含真实生产 REST API 的网络抖动、限流、非幂等读副作用与幕内并发写冲突；第二，紧凑的 k-horizon 边界证书仅在有界秩扰动下可靠，对抗式深跳 SQL 改写需要退回 O(M) 全表扫描证书，而 `DCM-Auto` 的 LLM 合成只读校验仍偶发漏检次要前提（ep4 漏检 3/48）；第三，表 11 中的既有机制对照（如 `retrieval_frozen`、`reset`）属于同底座算法代理，而非外部多智能体原版代码库复现；第四，arXiv v1 尚未公开 StaleWorld 与 DCM 代码仓库链接，且主实验主要集中在 Qwen3.8/3.6 两个开源模型上。
- **未覆盖缺口与下一步**：尚未覆盖跨家族闭源/开源前沿模型矩阵、并发多写者与非幂等只读接口以及真实外部 SaaS 漂移；下一步控制应公开发布 StaleWorld 基准镜像与评估脚本，纳入多家族模型对比与原生外部记忆框架接入，并增加幕内并发漂移与不可逆副作用成本建模。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.40585v1](https://arxiv.org/html/2611.40585v1)
