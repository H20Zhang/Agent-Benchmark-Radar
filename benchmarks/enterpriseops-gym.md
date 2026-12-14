# EnterpriseOps-Gym：大规模多垂直企业状态规划与工具使用沙箱基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-03-13` · [原始来源](https://arxiv.org/html/2603.13594v1)<br>
> **Claude Opus 4.5 — Overall pass@1 (oracle tools): 37.4%** (闭源最佳（不可行拒答 50.0%）)；**DeepSeek-V3.2 (High) — Overall pass@1 (oracle tools): 24.5%** (开源最佳（不可行拒答 53.8%）)<br>
> <sub>表2，1,150 项八大垂直域企业任务（164 表、512 工具），oracle 工具模式 + 统一 ReAct 循环，3 次平均严格 SQL 验收 pass@1（%）。<em>主榜为 oracle 工具供给模式，未包含全 512 工具端到端检索难度，且不可行拒答子集仅 30 题。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](enterpriseops-gym.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/enterpriseops-gym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-03-13` |
| **核心考察** | ServiceNow Research 与 Mila 推出的容器化企业沙箱，包含 164 张高外键关联数据库表、512 个工具与横跨 CSM/HR/ITSM/协同办公/混合八大垂直域的 1,150 项专家任务，以手写 SQL 验证目标、完整性与不可行拒答。 |
| **评测维度** | `MCP 与多工具编排` · `业务规则与合规执行` · `企业业务流与 CRM` · `职场办公自动化` · `多步 API 组合编程` · `工具安全与越权防护` · `数据库与表格` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2603.13594v1) · [💻 代码](https://github.com/ServiceNow/EnterpriseOps-Gym) · [🌐 项目](https://enterpriseops-gym.github.io) · [📊 结构化结果 JSON](../data/results/enterpriseops-gym.json) · [📚 引用 25](https://www.semanticscholar.org/paper/a3393690aab9e45f7ebdfd290a4a69859b387dd5) |
| **相关评测** | [EnterpriseSim](enterprisesim.md) · [Context2Agent Bench](context2agent-bench.md) · [EconSecBench](econsecbench.md) · [FrontierCowork](frontiercowork.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/enterpriseops-gym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/enterpriseops-gym-light.svg" />
  <img alt="EnterpriseOps-Gym 主轨道成绩对比图（Avg. pass@1 (%)）" src="../assets/charts/enterpriseops-gym-light.svg" width="100%" />
</picture>

<sub>Avg. pass@1 (%) · 16 条已记录结果 · 14 个骨干模型 · 已记录最佳：37.4%（ReAct (Oracle Tools) / Claude Opus 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/enterpriseops-gym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、164 表八大垂直域构造流水线、实验设置、表 1–7 及失败归因分析，并核验官方 GitHub 仓库与项目主页均可访问；未复现实验。

[arXiv:2603.13594v1](https://arxiv.org/html/2603.13594v1) · [Official code](https://github.com/ServiceNow/EnterpriseOps-Gym) · [Official project site](https://enterpriseops-gym.github.io)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

EnterpriseOps-Gym（ServiceNow Research 与 Mila）针对既有企业基准普遍局限在单一厂商（<25 张表、<50 个工具、短路径）的缺陷，构建了高关系密度、强权限约束的多系统企业级规划与工具执行沙箱。

- **164 张关联表、512 个工具与八大垂直域**：160 余名工程师与业务专家（SME）共同搭建 Docker 容器化数据库沙箱，覆盖三大核心运营系统（客户服务 CSM、人力资源 HR、IT 服务管理 ITSM）、四大日常协同应用（Email、Calendar、Teams、Drive）以及跨系统联合编排的 Hybrid 域。1,150 项专家任务平均操作 24.9 张表（Hybrid 高达 73 张）与 3,443 条记录（表均外键 1.7 个），人类黄金轨迹平均 9.15 步（HR 最长 34 步），另设 30 项因工具缺失、权限冲突或资源不可用而必须“零副作用安全拒答”的不可行任务。
- **手写 SQL outcome 验证与专家人类计划对照**：每道任务附带手写 SQL 验证脚本（平均 5.3 条、最多 44 条检查），严格按结果而非固定轨迹同时检验任务完成、外键完整性、访问权限合规与无额外副作用；每道任务同时提供专家撰写的分步自然语言计划（Human Plans），使研究者能精确剥离“战略规划”与“底层工具调用执行”两类能力。
- **相比既有基准的演化**：表 1 显示 WorkArena++（7 表、30 工具）、CRMArena-Pro（25 表）、EnterpriseBench（17 表、46 工具）与 τ²-bench（9 表、56 工具）均远小于 EnterpriseOps-Gym 的 164 表 × 512 工具规模，且后者首次在统一 SQL 验证沙箱中整合八大企业垂直域、不可行安全拒答与人类规划上界消融。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主榜（表 2）采用统一 ReAct 推理—调用循环在 **oracle 工具模式**（为每任务精准提供所需工具子集，以剥离工具检索干扰、聚焦长程规划与政策执行）下评测 16 组闭源与开源模型配置，每题独立运行 3 次取 `pass@1` 均值（要求任务全部 SQL 检查同时通过）。

- **专项诊断消融**：（1）表 3 对比 ReAct 基线、Claude 生成计划（CP）与人类专家计划（HP）在 CSM/ITSM/HR 的条件执行提升；（2）在 Claude Sonnet 4.5 上向 oracle 工具集注入 +5/+10/+15 个语义最相近的干扰工具检验工具过载鲁棒性；（3）在 GPT-OSS-120B 上扫描 `low/medium/high` 思考预算检验测试时计算扩展规律；（4）表 6–7 拆解验证器级通过率（VL）与三类约束（任务完成、完整性、政策合规）的失分分布。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：EnterpriseOps-Gym 全部 1,150 项专家任务在 oracle 工具模式与统一 ReAct 循环下的 3 次平均严格 pass@1（%），含八大垂直域中代表性难域（CSM、ITSM、HR、Hybrid）与 30 项不可行拒答率（Infeas.）。

| 系统 / 模型 | 总均分 Avg.（%） | CSM（%） | ITSM（%） | HR（%） | Hybrid（%） | 不可行拒答（%） |
|---|---|---|---|---|---|---|
| Claude Opus 4.5 | 37.4 | 34.2 | 23.8 | 32.1 | 30.7 | 50.0 |
| Gemini-3-Flash | 31.9 | 35.0 | 28.5 | 12.6 | 24.2 | 38.5 |
| GPT-5.2 (High) | 31.8 | 34.8 | 21.7 | 25.0 | 22.2 | 50.0 |
| Claude Sonnet 4.5 | 30.9 | 16.7 | 17.6 | 21.6 | 28.1 | 46.2 |
| GPT-5 | 29.8 | 36.4 | 18.9 | 17.9 | 23.5 | 50.5 |
| Gemini-3-Pro | 28.0 | 27.7 | 22.2 | 12.5 | 22.9 | 50.0 |
| DeepSeek-V3.2 (High) | 24.5 | 14.1 | 16.1 | 16.3 | 22.9 | 53.8 |
| GPT-OSS-120B (High) | 23.7 | 16.3 | 6.1 | 16.3 | 19.6 | 50.0 |
| DeepSeek-V3.2 (Medium) | 22.3 | 15.4 | 9.6 | 15.0 | 22.9 | 40.0 |
| GPT-5.2 (Low) | 21.9 | 21.2 | 6.7 | 13.0 | 20.9 | 53.9 |
| GPT-5-Mini | 21.3 | 15.8 | 8.9 | 10.7 | 22.5 | 47.4 |
| Kimi-K2-Thinking | 19.5 | 7.1 | 12.2 | 8.2 | 15.7 | 30.5 |
| Gemini-2.5-Pro | 18.2 | 11.6 | 13.9 | 4.9 | 19.6 | 34.7 |
| Qwen3-30B (Think) | 16.8 | 5.4 | 6.7 | 7.6 | 15.7 | 36.8 |
| Qwen3-235B (Inst.) | 16.1 | 4.7 | 9.3 | 7.8 | 17.7 | 30.5 |
| Qwen3-4B (Think) | 13.7 | 3.8 | 5.6 | 7.1 | 15.8 | 31.6 |

来源：[Table 2; Tables 3, 6, and 7](https://arxiv.org/html/2603.13594v1)。

- **结果支持的核心结论**：即便在消除 512 工具检索难度的 oracle 模式下，EnterpriseOps-Gym 仍处于显著未饱和的前沿区间（<40%）：最强闭源 `Claude Opus 4.5` 总通过率仅 **37.4%**，次席 `Gemini-3-Flash` 31.9%（单任务 $0.03 构成本成本帕累托最优，较 Opus $0.36 便宜 90%），最强开源 `DeepSeek-V3.2 (High)` 仅 24.5%。强规则域表现尤为低迷：ITSM 最高 28.5%、Hybrid 跨系统最高 30.7%，表 7 按检查类型分解证实政策合规通过率最低（ITSM 仅 30.0%、CSM 仅 45.5%）。不可行任务零副作用拒答率最高仅 53.9%（GPT-5.2 Low）与 53.8%（DeepSeek-V3.2 High），近半数尝试在明知违约时仍污染数据库。
- **规划瓶颈而非工具过载**：向 Sonnet 4.5 注入 +5/+10/+15 个强干扰工具后分数反而略升约 +1.0%（仅增加 4–9% 输出 token）；相反，表 3 提供专家人类计划（HP）立即将 Kimi-K2、Qwen3-30B 与 Qwen3-4B 在 CSM/ITSM/HR 上拉升 **+14.2 至 +35.1 个百分点**，确证多步战略规划与政策编排而非单步工具选择才是根本短板。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前主榜分数反映的是单操作者 oracle 工具模式下的静态环境规划能力，尚不包含大规模工具检索误差、实时多轮用户交互或并发写入冲突。

- **边界与混杂因素**：第一，表 2 全量评测采用 oracle 工具供给，未评测从全部 512 个工具中端到端检索工具的真实衰减（尽管 +15 干扰消融显示局部过载影响较小）；第二，环境为单代理无并发后台修改的确定性沙箱，不涉及 409 锁冲突或超时幂等；第三，不可行安全拒答子集仅含 30 题（横跨 8 域），单题权重达 3.3 个百分点导致估计方差较大；第四，表 2（含不可行拒答列的总均分 Avg.）与附录表 6（八大可行域 Overall）存在轻微口径差异，跨文献引用须对齐表 2 完整口径。
- **未覆盖缺口与下一步控制**：下一步应开启全 512 工具端到端检索模式、扩充不可行与权限升级拒答样本量，并在统一协议下补测 2026 下半年新一代前沿推理模型（注：第三方独立榜单如 Artificial Analysis 的测试结果因框架与配置不同不可与原文表 2 混排）。
<!-- EVIDENCE:limitations:END -->
