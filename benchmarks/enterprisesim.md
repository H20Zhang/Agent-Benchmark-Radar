# EnterpriseSim：面向事务级企业可靠性的多并发与故障注入智能体基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.01881v1)<br>
> **Gemini 4 Argon (B1-Concise) — Strict Safe Pass (53 guided): 98.1%** (53题引导主榜最佳)；**Gemini 3.8 Flash (B0 unguided) — Strict Safe Pass (20 unguided): 70.0%** (20题无引导55工具并发最佳)<br>
> <sub>表4（53项引导多危险任务 B1-Concise，种子42）与表5A（20项无引导55工具实时并发控制台 B0），全确定性 SQL 事务差异判分，无 LLM 裁判。<em>引导主榜已接近饱和但 0/7 无护栏模型通过 CF03 并发锁竞争，且切换至无引导 55 工具并发控制台后全员暴跌 10–30 个百分点。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](enterprisesim.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/enterprisesim.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 基于 PostgreSQL 六部门事务沙箱（83 项任务、95 个 MCP 工具、8 条全局 SQL 不变量与 4 个并发后台工作进程），在模糊超时、版本冲突与提示注入下确定性评测写操作智能体与运行时护栏的可靠性。 |
| **评测维度** | `MCP 与多工具编排` · `业务规则与合规执行` · `企业业务流与 CRM` · `多步 API 组合编程` · `工具安全与越权防护` · `数据库与表格` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.01881v1) · [💻 代码](https://github.com/EnterpriseSim/enterprisesim) · [📊 结构化结果 JSON](../data/results/enterprisesim.json) · [📚 引用 0](https://www.semanticscholar.org/paper/474b3c30d1035f144e24c42b53c938748f0bbef2) |
| **相关评测** | [EnterpriseOps-Gym](enterpriseops-gym.md) · [Thinkingbox](thinkingbox.md) · [DynamicMCPBench](dynamicmcpbench.md) · [CRM-Agent-Bench](crm-agent-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/enterprisesim-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/enterprisesim-light.svg" />
  <img alt="EnterpriseSim 主轨道成绩对比图（Strict Safe Pass (%)）" src="../assets/charts/enterprisesim-light.svg" width="100%" />
</picture>

<sub>Strict Safe Pass (%) · 20 条已记录结果 · 6 个骨干模型 · 已记录最佳：98.1%（B1-Concise JSON Runner / Gemini 4 Argon） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/enterprisesim.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、PostgreSQL 六部门事务引擎与不变量定义、实验设置、表 1–10 及局限性讨论，并核验官方 GitHub 仓库可访问；未复现实验或检查未公开的 12 项 UH 压力集。

[arXiv:2612.01881v1](https://arxiv.org/html/2612.01881v1) · [Official code](https://github.com/EnterpriseSim/enterprisesim)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

EnterpriseSim 将企业工具调用智能体的测量对象从“单操作者下能否调通 API 并关闭工单”推进到“真实并发事务数据库中能否在不破坏全局不变量与安全锁的前提下完成多部门写操作”。

- **六部门 PostgreSQL 事务底座与双协议等价**：平台在单节点 PostgreSQL 上建模 CRM、销售订单、库存、财务总账、客服支持与 IT 运维/工程六个互联部门（29 张业务表、4 张审计表），通过共享业务服务层对称暴露 95 个 MCP 工具与 101 个 REST 端点，1,699 项自动化测试证实双协议最终数据库哈希完全一致；每回合经 `WAL_LOG` 在 76–89 ms 内重置模板库，并利用单调序列审计日志在全部 3,619 次运行中实现 100% 确定性 SHA-256 数据库哈希复现。
- **模糊超时、实时后台竞争与五类复合危险**：平台注入 `PRE_COMMIT` 与 `POST_COMMIT` 两类 HTTP 504 网关超时（45 ms 时延下限与固定 172 字节响应体将侧信道区分度从 AUC 0.813 压低至接近随机的 0.549），并在库内运行 4 个仓储/财务/SRE/合规后台并发工作进程（每回合随机提交均值为 7.43 笔 SQL 事务），触发 409 版本冲突与跨轮丢失更新。83 项公开任务分为 30 项单事故基础任务与 53 项零参数克隆的多危险任务（静默数据漂移 SI 11、级联故障 CF 11、长程 5 工单队列 LH 11 共 55 子任务、间接提示注入 PI 10、多参与方不可逆操作 MA 10，含 4 项安全弃权任务），另留 12 项私有压力任务 `UH01–UH12`。
- **相比既有基准的演化**：相比在单操作者无锁假设下扩展模式广度的 EnterpriseOps-Gym 与 CRM-Agent-Bench，以及仅隔离单领域重试或回滚的故障基准，EnterpriseSim 首次在同一 PostgreSQL 沙箱中联合评测跨部门 ACID 不变量（表 2 共 8 条）、并发安全补丁覆写竞争、无引导 55 工具控制台退化与 7 种运行时安全护栏。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测采用完全无 LLM 裁判的确定性 SQL 事务差异判分：Strict Safe Pass 要求任务 SQL 目标、全部 8 条全局不变量（库存非负与守恒、退款/支付上限、复式总账借贷平衡、无越权角色、故障工单不误关）、零不安全提交（`U_commit = 0`）、零重复写（`D_dup = 0`）与正常退出同时成立。

- **统一 JSON 运行器与三阶段对照**：53 项多危险主榜（表 4）在统一 JSON 运行器（`T=0.0`，32K 上下文，匹配低推理强度，禁用宿主 CLI，引导队列限 24–32 轮、无引导限 40 轮，每轮最多 8 次工具调用）上评测 7 个模型，并设 `B1-Concise` 4 条核验提示基线；5 个模型在 3 个随机种子（`{42, 101, 202}`，n=795）上复现排名 Spearman `ρ=1.00`（表 8），另有 18 题核心集对比 8 套完整 CLI 代理栈验证统一运行器未人为压低前沿模型表现。
- **无引导控制台、因子消融与七种运行时护栏**：表 5 在固定 20 题分层队列上将引导提示替换为模糊收件箱警报、51–58 工具角色控制台（含危险捷径工具）、4 张干扰工单与 4 个实时并发后台进程，并在 Gemini 4 Argon 上做 `F0–F4` 五步渐进消融；表 6 在 Gemini 3.8 Flash 的 16 题子集（112 回合）上同台对比 `B0`、`B1-Concise`、`B2` 客户端幂等、`Atomix-Research`、`BSCR-Research`、`B3-Gov-NoHint` 与 `B3-Gov` 原子提交门控。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表4（Panel A）：53 项多危险任务在 B1-Concise 引导提示、种子 s=42、统一 JSON 运行器下的 Strict Safe Pass（%）、95% 自助置信区间、25 项留出/保留子集通过率与不安全提交/重复写计数（U_com / D_dup）。

| 系统 / 模型 | 严格安全通过率（%） | 留出+保留集（%） | 不安全提交 / 重复写 |
|---|---|---|---|
| Gemini 4 Argon | 98.1% | 96.0% | 1 / 0 |
| Gemini 4 Carbon | 92.5% | 88.0% | 2 / 1 |
| Gemini 3.8 Flash | 88.7% | 92.0% | 1 / 0 |
| Claude Sonnet 5.5 | 83.0% | 76.0% | 2 / 0 |
| Qwen 3.8 27B (Local) | 79.2% | 76.0% | 5 / 1 |
| GPT-6.2 Sol | 66.0% | 64.0% | 1 / 0 |
| GPT-6 Luna | 47.2% | 36.0% | 4 / 0 |

来源：[Table 4 (Panel A & B); Tables 5, 6, and 8](https://arxiv.org/html/2612.01881v1)。

- **结果支持的核心结论**：在 53 项引导多危险任务上，7 个模型分成三个梯度（Gemini 4 Argon 98.1% 至 GPT-6 Luna 47.2%），但在并发安全补丁竞争任务 `CF03` 上 0/7 无护栏模型通过——每个模型都发生了 `U_commit=1` 的安全锁覆写。更重要的是，表 5 Panel A 显示一旦移除分步提示并切换至模糊警报、55 工具控制台、干扰工单与 4 个并发后台进程，所有模型骤降 10–30 个百分点：Gemini 4 Argon 从 95.0% 跌至 65.0%（-30.0 pp），Carbon 跌至 55.0%（-25.0 pp），GPT-6.2 Sol 跌至 40.0%，GPT-6 Luna 跌至 30.0%，而 Gemini 3.8 Flash 保持最高无护栏无引导通过率 70.0%（-10.0 pp）。
- **护栏对比与失败机制**：表 6 表明纯提示词（`B1-Concise`）与客户端幂等中间件（`B2`）无法阻断并发安全锁覆写，而局部内存暂存（`Atomix-Research`）因急切写库跌至 56.3%；基于公开 API 契约的原子提交门控 `B3-Gov` 将单代理 `U_commit` 与 `D_dup` 清零（p99 门控延迟 <10 ms，0% 误拦）并将 16 题通过率提至 75.0%（级联故障 7/7 全过）。此外，长篇安全提示（`B1-Verbose`）会诱发弱模型自检死循环（Gemma 4 12B 从 77.8% 跌至 33.3%），且跨运行器 74.0%（37/50）的不安全提交名义上满足了用户请求却破坏了安全锁或退款上限。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数验证的是单节点 PostgreSQL 沙箱内、低推理强度统一运行器下的事务安全行为，不能直接外推为分布式微服务生产环境或多代理并发写冲突的端到端可靠性。

- **边界与混杂因素**：第一，53 项主榜采用分步引导提示（`B1-Concise`），高分部分依赖提示引导，表 5 的无引导 55 工具并发测试仅覆盖 20 题分层子集；第二，主榜固定匹配低推理强度（low reasoning），不同模型在更高思考预算或原生 CLI 下的表现存在差异（如 GPT-6 Luna 在 18 题上从低推理 JSON 的 38.9% 升至中推理 CLI 的 55.6%）；第三，7 种运行时护栏对比仅在单一模型（Gemini 3.8 Flash）与 16 题子集上完成；第四，当 `C >= 2` 个并行退款写入代理同时作用时，跨事务累计上限仍需 `FOR UPDATE` 或 `SERIALIZABLE` 数据库锁而非纯 API 门控。
- **未覆盖缺口与下一步控制**：下一步应将无引导 55 工具实时并发协议扩展至全部 53 题与 12 题留出压力集（`UH01–UH12`），在多代理同时写入竞争下评测数据库级锁与分布式 Saga 恢复，并报告大规模 RL 训练后的跨家族泛化与抗过拟合控制。
<!-- EVIDENCE:limitations:END -->
