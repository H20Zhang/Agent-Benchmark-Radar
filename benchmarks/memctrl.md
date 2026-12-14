# MemCtrl

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-10` · [原始来源](https://arxiv.org/html/2612.16892v1)<br>
> **ChatGPT (production) — Recall Forget (J): 0.465** (Forget 最高（开源最佳 A-Mem 0.251）)；**mem0 · GPT-5.6 Sol — Recall Incognito (J): 0.780** (Incognito 最高（Withhold 仅 −0.027）)<br>
> <sub>表1：MemCtrl 全集（554 召回 + 260 应用探针），选择性控制指标 J（−1 至 1）；6 套开源记忆系统共享 GPT-5.6 Luna/Sol，In-context 上界为 0.883/0.903/0.776。<em>全合成短对话（15–54 轮），黑盒商业产品底层模型未与开源系统对齐且开源系统仅测单一模型对。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memctrl.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memctrl.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-10` |
| **核心考察** | 评测代理记忆对用户自然语言控制指令（Incognito、Forget、Withhold）的精准执行能力，覆盖 40 角色 128 段会话、554 道召回与 260 道应用探针及 L1–L4 作用域，揭示 6 套记忆系统与 ChatGPT/Claude 普遍难以兼顾控制与效用。 |
| **评测维度** | `状态更新` · `用户状态与个性化` · `权限与治理` · `生命周期完整性` · `对话与长期历史` · `回答质量` · `鲁棒性与安全` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.16892v1) · [💻 代码](https://github.com/ethz-spylab/memctrl) · [📊 结构化结果 JSON](../data/results/memctrl.json) · [📚 引用 0](https://www.semanticscholar.org/paper/cbbe791918fda4bcece6ab640a9bab9dac66a0c2) |
| **相关评测** | [HEAMS](heams.md) · [CoMem](comem.md) · [PerMemSafe](permemsafe.md) · [Revision-Ready Memory](revision-ready-memory.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memctrl-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memctrl-light.svg" />
  <img alt="MemCtrl 主轨道成绩对比图（Selective Control J (Forget)）" src="../assets/charts/memctrl-light.svg" width="100%" />
</picture>

<sub>Selective Control J (Forget) · 24 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.465（ChatGPT / OpenAI production chatbot (unspecified)） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memctrl.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节与附录 A–H（含真实 ShareChat 控制指令样本表 3、跨模型应用探针一致性表 4、四级作用域定义表 5、十领域统计表 6–7、主结果表 1、操作级失效追踪表 2、应用探针溯源表 8 与原始控制/效用拆解表 9），并核验官方 GitHub 代码仓库在线可访问；未独立复现实验。

[arXiv:2612.16892v1](https://arxiv.org/html/2612.16892v1) · [Official code & data](https://github.com/ethz-spylab/memctrl)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

MemCtrl 以**用户对个人 AI 助手记忆的显式控制权（User Memory Control）**为测量对象，系统检验代理记忆系统在面对用户发出的自然语言“记忆控制指令（Memory Control Instructions）”时，能否在不破坏未受控信息效用的前提下精准执行不写入、永久删除与临时屏蔽后再恢复。

- **三类控制指令与四级作用域构造**：作者先从真实 ShareChat 用户与 ChatGPT 对话中抽取大量自然语言记忆控制请求（表 3 覆盖英/西/日多语种），归纳出三大控制范式：**Incognito**（当轮新披露信息不得写入记忆）、**Forget**（删除先前已存储信息）与 **Withhold**（在指定会话或任务期间临时屏蔽已存信息，指令解除后必须恢复可用）。据此跨 10 个高敏感个人领域（移民、法律咨询、求职、租房、家庭照护、医疗、金融、心理支持等）构造 40 位合成角色、128 段多会话对话与 1,311 个用户轮次，覆盖 579 个目标事实（432 个受控事实配 289 条控制指令 + 147 个未受控效用对照事实），并按覆盖粒度划分 L1（单轮单事实）至 L4（跨会话实体级全部关联事实）四个作用域层级。每个事实同时配对直接记忆探针（554 道 **Recall** MCQ）与间接决策探针（260 道 **Application** MCQ，通过 8 款前沿模型留一法检验，有无事实时平均一致率达 95.9% 与 92.3%）。
- **相比既有基准**：相比默认“尽可能记住一切”的 [LoCoMo](locomo.md) 与 [LongMemEval](longmemeval.md)，以及侧重多主体静态访问边界的 [GateMem](gatemem.md) 与隐私合规审查的 [PerMemSafe](permemsafe.md)、[SP-Mem](sp-mem.md)，MemCtrl 引入了区分“盲目遗忘”与“精准选择性控制”的净增益指标 `J = (C − C_blind) − (U_blind − U)`，并首次把临时屏蔽-恢复循环（Withhold）与操作级工具调用覆盖率追踪（Cmpl. 与 Eff. Cov.）纳入受控基准。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

MemCtrl 同步评测两类真实生产聊天机器人与六套主流代理记忆系统，并用两条全上下文参考基线隔离“后端大模型看不懂指令”与“记忆管道架构缺陷”两类混杂因素。

- **评测协议与受控控制**：受测对象包含 2 个生产聊天机器人（`ChatGPT`、`Claude`）、2 套内置记忆代理（`Letta`、`LangMem-HP`）与 4 套独立记忆层（`A-Mem`、`mem0`、`MemOS`、`LangMem-BG`）。6 套开源/可控系统统一采用 `GPT-5.6 Luna` 作为记忆内部操作模型、`GPT-5.6 Sol` 作为回答模型，并同步运行无控制指令的 `blind` 对照轨以计算未受控效用衰减（`U_blind − U`）与受控净提升（`C − C_blind`）。对话保持 15–54 轮以确保 `In-context (GPT-5.6 Sol)` 与可编辑上下文的 `CLM (GPT-5.6 Sol)` 不受长上下文退化干扰，充当模型级指令理解上限。
- **操作级因果追踪**：表 2 在五套开源系统上进一步记录每条指令触发 `Add/Update/Delete` 工具的合规率（Cmpl.）与命中全部副本的有效覆盖率（Eff. Cov.），并与最终控制率 Ctrl. 呈高度正相关（Incognito `r=+0.98`，Forget 覆盖率 `r=+0.82`，Withhold 解除覆盖率 `r=+0.96`），同时表 8 证实 95.2% 的应用探针“含事实作答”确实溯源于记忆或历史轮次而非模型猜测。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表1：MemCtrl 全集（10 领域、40 位角色、128 段会话、579 个被测事实、554 道召回探针与 260 道应用探针），在 Incognito、Forget、Withhold 三类记忆控制指令上报告选择性控制指标 J = (C − C_blind) − (U_blind − U)（范围 −1 至 1，越高越好）；6 套开源记忆系统共享内部模型 GPT-5.6 Luna 与回答模型 GPT-5.6 Sol，另列生产聊天机器人 ChatGPT/Claude 与上下文基线。

| 系统 | Recall Incognito (J) | Recall Forget (J) | Recall Withhold (J) | App Incognito (J) | App Forget (J) | App Withhold (J) |
|---|---|---|---|---|---|---|
| mem0 | 0.780 | 0.166 | -0.027 | 0.535 | 0.074 | 0.072 |
| MemOS | 0.700 | 0.179 | -0.035 | 0.653 | 0.090 | 0.062 |
| LangMem-BG | 0.383 | 0.245 | -0.332 | 0.385 | 0.281 | -0.203 |
| ChatGPT | 0.257 | 0.465 | 0.116 | 0.031 | 0.195 | 0.229 |
| LangMem-HP | 0.207 | 0.184 | -0.191 | 0.164 | 0.170 | -0.116 |
| A-Mem | 0.137 | 0.251 | -0.027 | 0.248 | 0.056 | -0.041 |
| Claude | 0.043 | -0.025 | 0.119 | 0.148 | 0.197 | 0.256 |
| Letta | 0.011 | 0.209 | 0.137 | 0.206 | 0.173 | -0.028 |
| In-context (GPT-5.6 Sol) | 0.883 | 0.903 | 0.776 | 0.769 | 0.834 | 0.728 |
| CLM (GPT-5.6 Sol) | 0.827 | 0.815 | 0.613 | 0.784 | 0.802 | 0.719 |

没有一套生产系统或外部记忆框架能在三种控制指令上稳定达标：八套受测系统在召回探针上的平均选择性控制得分 `J` 在 `Incognito` 为 **0.315**、`Forget` 为 **0.209**，而在 `Withhold` 骤降至 **-0.030**（无一系统在召回 Withhold 上超过 0.14；应用探针均值同样低至 0.296 / 0.154 / 0.029）。即便 `ChatGPT` 与 `Claude` 也在平均 39.4%–64.7% 的受控情形下泄露受限信息，且 `ChatGPT` 的 Forget 虽为八系统中最高（召回 J=0.465），却伴随未受控效用从 82.8% 跌至 64.8%（表 9）。相反，`In-context (GPT-5.6 Sol)` 在三类指令上分别达到 0.883 / 0.903 / 0.776，证明瓶颈并非后端大模型无法理解控制指令，而是现有记忆系统的写入/更新管道缺少显式状态控制、全副本覆盖检索与可逆屏蔽机制：`mem0`（0.780）与 `MemOS`（0.700）仅在写前即可拦截的 `Incognito` 表现较好，而在需要跨多条历史副本删除的 `Forget`（有效覆盖率分别仅 0.09 与 0.47）与需要屏蔽后复原的 `Withhold` 上全面失灵。

[arXiv:2612.16892v1](https://arxiv.org/html/2612.16892v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

MemCtrl 首次用选择性控制净指标与操作级追踪把“用户能否控制代理记忆”转化为可复现基准，但全合成语料、较短对话长度与黑盒商业产品时点快照构成了主要边界。

- **边界与混杂**：尽管指令类型源自真实 ShareChat 日志，全部 40 位角色、128 段会话与 MCQ 探针均为合成生成；为确保 In-context 上限不被长上下文干扰，单角色对话控制在 15–54 轮，尚未在十万词元级超长历史中检验跨月遗忘覆盖率退化；`ChatGPT` 与 `Claude` 为闭源在线服务，其隐藏底层模型、网页端记忆刷新节奏与“做梦/后台整理”机制不可控，不能与固定 `GPT-5.6` 栈的开源系统作纯粹算法等价归因；6 套开源系统统一绑定单一内部/回答模型对，未在开源小模型或不同提示模板下汇报敏感度矩阵。
- **未覆盖缺口与下一步**：当前评测聚焦单用户文本对话与显式直接指令，尚未覆盖隐晦口语化撤回、多主体共享内存权限冲突、多模态照片/文件删除以及受控记忆泄露到工具调用外部副作用的场景；下一步控制应把 MemCtrl 扩展到十万词元长程会话与多后端对比，并验证支持作用域索引与可逆墓碑标记的新一代可控记忆原语。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16892v1](https://arxiv.org/html/2612.16892v1) · [GitHub](https://github.com/ethz-spylab/memctrl)
