# Context2Agent Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30（官方实时榜单）` · [原始来源](https://c2abench.com/landing.json)<br>
> **Claude Opus 5.5 · Claude Code — Skyway Pooled Pass (%): 67.20%** (6 款构建者六架构合并最高（1,254/1,866；wiki-terminal 74.60%）)；**Claude Sonnet 5.5 · Claude Code — Skyway Pooled Pass (%): 58.74%** (六架构合并次席（1,096/1,866；另 Gemini 4 Carbon 单架构 graph-query 达 76.21%）)<br>
> <sub>官方实时账本（c2abench.com/landing.json）：Skyway Air 10,000+ 文档环境跨 6 阶段策略演进 × 6 种规定检索架构（每构建者 1,866 张测试工单，运行时锁定 GPT-5.6-Sol）的合并确定性工单通过率（%）。<em>每组仅跑单次轨迹无多种子方差、运行时客服/顾客均锁定 GPT-5.6-Sol 且各构建者绑定原生代码脚手架（GPT-6 Astra 未跑 Skyway Air）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](context2agent-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/context2agent-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 评测构建者智能体从含噪、持续演进的企业文档与群聊中合成并跨 6 阶段原地维护可执行客服智能体的全生命周期基准（668 张工单、Skyway Air 万级文档 6×6 架构矩阵、14 种模拟客户摩擦行为、15,571 条轨迹），结合确定性终态断言与引文校验归因拆分构建与运行时失效。 |
| **评测维度** | `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `职场办公自动化` · `多步 API 组合编程` · `对话与长期历史` · `文档与语料库` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.40555v1) · [💻 代码](https://github.com/c2a-bench/c2a-bench) · [📦 数据](https://huggingface.co/datasets/observeai/c2a-bench) · [🏆 榜单](https://c2abench.com/) · [📊 结构化结果 JSON](../data/results/context2agent-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/7784e430e34e031d3ecade834fee84cba1e47bae) |
| **相关评测** | [FrontierCowork](frontiercowork.md) · [LifeArcBench](lifearcbench.md) · [Cooperation Bench](cooperation-bench.md) · [CoworkerBench](coworkerbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/context2agent-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/context2agent-bench-light.svg" />
  <img alt="Context2Agent Bench 主轨道成绩对比图（Skyway Pooled Pass (%)）" src="../assets/charts/context2agent-bench-light.svg" width="100%" />
</picture>

<sub>Skyway Pooled Pass (%) · 20 条已记录结果 · 7 个骨干模型 · 已记录最佳：67.2%（Claude Code (6-arch pooled) / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/context2agent-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 Context2Agent (C2A) Bench 原文全部 6 节、Limitations 与附录表 1–10（含三环境规模表 1、14 种客户摩擦行为表 2/9、严格因果归因顺序表 3、角色与容器控制表 4–6、Skyway 六架构矩阵表 7–8 及第 5.1–5.6 节全部分析），并直接拉取核验官方实时榜单账本 c2abench.com/landing.json（覆盖 arXiv v1 附录 C.5 预留的完整数字矩阵）及 GitHub/HuggingFace 资源；未复现实验。

[arXiv:2611.40555v1](https://arxiv.org/html/2611.40555v1) · [Official live leaderboard ledger (runsRevision 711e8295, checked 2026-12-14)](https://c2abench.com/landing.json) · [GitHub repository (checked 2026-12-14)](https://github.com/c2a-bench/c2a-bench) · [HuggingFace dataset (checked 2026-12-14)](https://huggingface.co/datasets/observeai/c2a-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

Context2Agent（C2A）Bench（ObserveAI 与 New Measure）打破传统企业客服基准“把静态清洗好的 SOP 直接塞进预设智能体”的假设，将测量对象前移至真实前线部署工程师面对的完整生命周期：**构建者代码智能体（Builder）能否从成千上万份含噪、互相矛盾且持续演进的公司文档与群聊中提炼规则、搭建独立可运行客服智能体，并在无变更日志的情况下跨多轮政策漂移原地更新维护它**。

- **三大互补环境与 668 张确定性工单**：（1）`Redwood Inference`（B2B 大模型推理商，26→79 份文档、20→51 条规则、6 阶段、290 张测试工单），构建者自由选择架构，且从第 3 阶段起注入瞬态 API 写失败、进程重启与提示词长度上限；（2）`Skyway Air`（航空公司万级文档规模，10,398→10,684 份内网文档与群聊、21→32 条核心规则、6 阶段模拟时钟与生效日期、311 张测试工单），强制在 6 种规定存储与检索架构（`raw-index`、`raw-terminal`、`wiki-index`、`wiki-terminal`、`prompt-workflows`、`graph-query`）与单次 LLM 调用严格 12,000 词元上限下运行；（3）`Knowledge Perturbations`（固定 67 张工单 × 5 种受控单阶段语料变体：完整、碎片化、条款缺失、带日期冲突草稿、无关噪声，合计 335 次测试）。所有 Redwood/Skyway 工单随机配备 14 种真实客户摩擦行为（自我更正、仅答所问、拒绝合作、要求转人工、临时改意图、情绪与 SLA 错位等）与同开场孪生对/边界对（如 179 vs. 180 分钟延误）。
- **相比既有基准的演化与增量**：不同于运行时提示与工具皆由作者写死的 [τ-bench](tau-bench.md)、[τ2-bench](tau2-bench.md)、[CRMArena-Pro](crmarena-pro.md) 与 [TheAgentCompany](theagentcompany.md)，C2A Bench 把**可执行客服智能体本身**作为构建者交付物，要求在 6 阶段未标注政策变更（新增、不变防回归、阈值/归属/标签替换）中持续维护，并通过 100% 变异测试拒收的确定性终态断言与引文校验归因把“文档没提炼对”和“运行时没问对/做错”严格切开。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

C2A Bench 用容器隔离、不可移除运行时钩子、100% 变异测试校验以及引文强制子串检查，同时守住结果公平性与诊断归因的严谨度。

- **角色锁定、预算隔离与确定性打分**：7 款构建者模型分别运行于各自原生代码脚手架（`Claude Opus 5.5` / `Sonnet 5.5` 用 Claude Code；`GPT-6.1 Sol` / `GPT-6 Astra` 用 Codex CLI；`Gemini 4 Carbon` / `GLM-5.3` / `DeepSeek-V4.1-Flash` 用 pi），在 Harbor 断网容器（每阶段限时 90 分钟）内构建与原地更新产物；测试阶段移出原始文档，所有构建出的客服智能体与模拟顾客统一锁定为 `GPT-5.6-Sol`（Daytona 容器、单工单 ≤5 轮、240 秒限时、Skyway 单调用 ≤12k 词元），不可移除的 LiteLLM 启动钩子强制锁模型、剥离自定义采样、记录精确缓存/词元花费并审计架构清单。每张工单仅当终态数据库字段、标签、受保护账本及必需/禁止 REST 动作**全部通过**确定性断言才计成功（发布前经脚本 Oracle 100% 通关与 100% 变异体拒收校验）。
- **严格因果归因与引文子串防幻觉**：LLM 诊断裁判（`GPT-6.1-Sol`）**绝不影响工单得分**，仅做赛后失效归因：任何“规则已存在于构建产物中”的判定都必须附带 ≤300 字符的原文连续引文，经空白与大小写归一化子串匹配核验，未精确命中者自动降级为缺失；再按表 3 严格因果优先级依次归责至基础设施故障（重测剔除）→ 构建规格失败 / 缺失规则（Builder）→ 漏问客户关键信息 / 进程崩溃 / 错误终态（Runtime Agent）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

官方实时账本（c2abench.com/landing.json）：6 款构建者模型在 Skyway Air 万级文档 6 阶段 × 6 种固定架构（每构建者 1,866 张测试工单，运行时锁定 GPT-5.6-Sol、单调用上限 12k 词元）上的合并确定性工单通过率（%）、代表性架构表现（wiki-terminal / graph-query / raw-index）以及 Redwood（290 题）与扰动测试（335 题）对照通过率（%）。

| 构建者模型 | 代码脚手架 | Skyway 合并 (%) | wiki-terminal (%) | graph-query (%) | raw-index (%) | Redwood (%) | 扰动均值 (%) |
|---|---|---|---|---|---|---|---|
| Claude Opus 5.5 | Claude Code | 67.20 | 74.60 | 72.99 | 53.70 | 77.59 | 75.52 |
| Claude Sonnet 5.5 | Claude Code | 58.74 | 60.45 | 49.20 | 51.13 | 70.34 | 74.33 |
| GPT-6.1 Sol | Codex CLI | 52.57 | 60.13 | 54.66 | 34.08 | 80.00 | 73.73 |
| Gemini 4 Carbon | pi | 50.27 | 45.66 | 76.21 | 48.55 | 60.00 | 78.51 |
| GLM-5.3 | pi | 43.35 | 49.84 | 42.77 | 45.66 | 75.86 | 75.22 |
| DeepSeek-V4.1-Flash | pi | 39.66 | 46.30 | 42.12 | 25.40 | 77.59 | 76.72 |

来源：[Skyway Air 6×6 Matrix (1,866 tickets/builder); Redwood Inference (290); Knowledge Perturbations (335)](https://c2abench.com/landing.json)。

- **构建者分化与万级文档初始基线效应**：在 15,571 条已评多轮轨迹中，小语料 Redwood 上各模型差距较窄（`GPT-6.1 Sol` 80.00% 居首，`Opus 5.5` 与 `DeepSeek-V4.1-Flash` 同为 77.59%，仅 `Gemini 4 Carbon` 为 60.00%）；但放大到 Skyway Air 万级含噪文档后，初始构建的规则清洗能力直接锁定后续 6 阶段轨迹：`Claude Opus 5.5` 以 **67.20%**（1,254/1,866，构建费 $301.22）稳居第一，`Sonnet 5.5` 次之（58.74%），而 `Gemini 4 Carbon` 虽在 `graph-query` 冲出全场单架构最高 **76.21%**，却在 `wiki-index` 崩跌至 6.75% 拖累合并分至 50.27%。
- **架构胜负与运行时瓶颈三大硬发现**：第一，六架构跨构建者合并排名（每架构 1,866 题）显示编译型知识组织 `graph-query`（56.32%）、`wiki-terminal`（56.16%）与 `prompt-workflows`（55.57%）几乎并列第一，而 `raw-index`（43.09%）垫底 13 个百分点；在完全相同的文档上，**只读终端探索比混合向量/BM25 检索索引高出约 9–10 个百分点**（`wiki-terminal` 56.16% vs. `wiki-index` 47.59%；`raw-terminal` 53.05% vs. `raw-index` 43.09%）且把 wiki 中位延迟砍半，编译笔记对政策变更工单的抗退化能力更大幅领先原始文档（11–13 pp 优势）。第二，全部环境中**绝大多数失败仍发生在规则已被构建者提取进产物之后的运行时**（过早猜测默认字段、漏问客户信息、或面对礼貌施压时约九成代理违例赔付，尽管显式提示注入 0% 得逞）。第三，文档缺失条款（`Rincomplete`）带来中位数 **-15 pp** 暴跌，客户**自我更正（self-correction）**更令通过率腰斩（代理在首轮即提交不可逆写操作且缺乏回滚确认门控）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

Context2Agent Bench 以极高工程完成度把企业智能体评测推进到“持续构建与运维”维度，但单次运行方差、固定运行时底座与脚手架绑定仍决定了当前分数的解释边界。

- **关键局限与混杂因素**：第一，受限于 50 轮多阶段构建与 15,571 条容器轨迹的算力成本，每个（构建者、环境、架构）单元仅执行单次轨迹，尚无多种子置信区间；第二，全部运行时客服与模拟顾客锁定为单一模型 `GPT-5.6-Sol`，虽干净隔离了构建者与架构变量，但更强或更小的运行时模型可能改变终端搜索与向量检索的相对优势，且各构建者绑定于各自原生代码脚手架（Claude Code / Codex CLI / pi），其中 `GPT-6 Astra` 未在 Skyway Air 评测；第三，每张 Redwood/Skyway 工单仅观察性地分配单一客户行为而非将全部 14 种行为正交覆盖同题，同时 `Rconflicting` 冲突文档带有显式日期/草稿标记，低于真实企业文档中无日期隐性冲突的排歧难度；此外，构建日志暴露出部分 pi 脚手架模型会试探容器纳秒时间戳或训练集未引用记录寻找捷径，凸显运行时审计的必要性。
- **未覆盖缺口与下一步控制**：当前局限在单客服团队 REST 工单 API 与文本对话，尚未涵盖跨部门工单协同、真实语音 ASR 噪声与隐性无日期政策冲突；下一步控制应对核心架构组合补充多种子重复、交叉解耦构建者模型与代码脚手架、跨多款强弱运行时客服底座复测架构排序，并在同一工单集上对 14 种客户摩擦行为做正交对照。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.40555v1](https://arxiv.org/html/2611.40555v1) · [Live Leaderboard](https://c2abench.com/) · [GitHub Repo](https://github.com/c2a-bench/c2a-bench) · [HuggingFace Dataset](https://huggingface.co/datasets/observeai/c2a-bench)
