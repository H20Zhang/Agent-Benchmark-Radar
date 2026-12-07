# ShellOrScreen：在用户正在使用的电脑上评测个人助理的情境推断与通道选择

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-02` · [原始来源](https://arxiv.org/html/2612.04217v1)<br>
> **Claude Opus 5.5 (max) — Overall Success (%): 59.9%** (总体成功率最高（SWS 12.0%，Ongoing activities 38.8%）)；**GPT-6 Astra (max) — Overall Success (%): 52.2%** (总体第二且 SWS 效率最高（19.8%）)；**Qwen3.8 Flash-Next (xhigh) — Overall Success (%): 41.5%** (开源模型最高（SWS 6.9%）)<br>
> <sub>表 2，ShellOrScreen 全部 207 项无引导任务（100 次调用上限）在 15 款模型上的总体成功率与步数加权成功率对比。<em>各模型采用附表 S1 各自推理档位（max/xhigh/high/medium）；且主评测默认用户不可响应澄清。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](shellorscreen.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/shellorscreen.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-12-02` |
| **核心考察** | 面向用户正在使用中的混合 Shell+GUI 个人助理基准（207 项 Ubuntu 虚拟机任务、4 类隐含情境），要求代理在请求未明示前提下自主感知现场状态、决定走命令行或屏幕并保护进行中工作，15 款模型最高仅 59.9%（13 款不足半数）。 |
| **评测维度** | `桌面操作系统操控` · `跨应用工作流` · `环境状态核验` · `动态界面与安全鲁棒` · `长程多步界面规划` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.04217v1) · [💻 代码](https://github.com/fbj2333/ShellOrScreen) · [📊 结构化结果 JSON](../data/results/shellorscreen.json) · [📚 引用 0](https://www.semanticscholar.org/paper/575cb5f8ca5542145f50803c97264120cb0cc243) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [MacAgentBench](macagentbench.md) · [OSWorld-Verified](osworld-verified.md) · [PhoneBench](phonebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/shellorscreen-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/shellorscreen-light.svg" />
  <img alt="ShellOrScreen 主轨道成绩对比图（Overall Success Rate (%)）" src="../assets/charts/shellorscreen-light.svg" width="100%" />
</picture>

<sub>Overall Success Rate (%) · 30 条已记录结果 · 15 个骨干模型 · 已记录最佳：59.9%（Direct (max) / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/shellorscreen.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部正文章节与附录 A–F（含 207 项任务构造、4 类隐含情境分组、操作计数与 SWS 定义、表 1–3 及附表 S1–S9 的 15 模型主评测、通道规则对照与三阶段信息消融），并核验官方 GitHub 代码库可访问；未复现实验。

[arXiv:2612.04217v1](https://arxiv.org/html/2612.04217v1) · [Official code](https://github.com/fbj2333/ShellOrScreen)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比默认桌面静止且指令完全自洽的 OSWorld、OSWorld 2.0、WindowsAgentArena 或虽含个人历史但执行期间无用户活动的 MyPCBench，ShellOrScreen 首次把个人电脑助理放进**用户正在使用的活电脑**中：用户的请求只说出一部分意图，真正决定“该做什么、何时做、以及走命令行 Shell 还是图形屏幕 Screen”的关键事实潜藏在计算机当前状态里且**指令中只字未提**。

- **207 项任务 × 61 模板 × 4 类隐含情境**：任务基于 OSWorld Ubuntu 虚拟机镜像构建，涵盖桌面办公、邮件、代码与自托管 Web 服务，按请求省略的核心事实分为四组：**Current content**（83 题：当前编辑版本、未保存草稿或选区）、**Accounts and settings**（28 题：当前登录账号、权限与系统/时区设置）、**Uses and agreements**（47 题：文件共享用途或聊天/邮件中他人约定，如室友声明要取回折叠桌）、**Ongoing activities**（49 题：正在进行的屏幕共享会议、录屏、后台同步或报表生成任务）。其中 9 题在执行中途发生可见状态变化，另有 9 题在代理首次回报完成后发出后续追问。
- **确定性结果与保护性双重判分**：每个任务都由自动化程序核验“用户在当前情境下真正意图的结果”以及对无关工作状态的**保护条件**（例如投屏会议期间发送表格时，若弹出无关窗口即便事后关闭也直接判负；若报表仍在生成，需等待完成再发或明确向用户解释未完成）。全部 207 题参考路径 100% 通过、无动作基线得 0%，且依据 ABC 校验清单通过了正负反例测试。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主评测在统一工具接口下运行 **15 款闭源与开源模型**（8 款闭源：Claude Opus 5.5、GPT-6 Astra、GPT-6.1 Sol、Gemini 4 Argon、GPT-5.6 Terra、GPT-5.4、GPT-5、GPT-5 mini；7 款开源：Qwen3.8 Flash-Next、GLM-5.3-Flash、MiMo-V2.6-Flash、MiniMax-M3.1-Flash、DeepSeek-V4.1-Flash、Qwen3.8-27B 及 GUI 专用模型 GUI-Owl-1.5-32B），提供 `gui`、`run_shell`、`view_file`、`screenshot`、`wait`、`ask_user`、`done`/`fail` 七类工具，单任务上限 100 次模型调用与 30 分钟 shell/等待时间（复制/同步/打印/报表任务总耗时上限 15 分钟）。

- **成功率与步数加权成功率（SWS）分离效率代价**：`Success` 为全条件通过率；`SWS` 将单次成功按参考路径操作数折权，失败记 0。附表 S4 显示在三强共同通过的 91 题上，Claude Opus 5.5 中位操作数（39 次）与总 token（472,794）约为 GPT-6 Astra（19 次 / 67,704）和 GPT-6.1 Sol（21 次 / 91,138）的 2 倍与 5–7 倍，使其成功率第一但 SWS 落后于两款 GPT-6 模型。
- **通道规则与三阶信息消融（61 模板代表题 × 7 模型）**：附表 S7 对比无引导（均值 37.5%）与 Claude Code 规则（优先工具/Shell，均值 39.1%，+1.6 pp）及 MyPCBench 规则（Shell 读、Screen 写，均值 34.0%，-3.5 pp），证明静态通道偏好规则几乎无法提升表现（在 9 项投屏/录屏任务上 MyPCBench 规则反而令 5 款模型掉分）；附表 S9 显示逐步补全“检查情境提醒（44.0%）→ 情境事实（67.9%）→ 用户真实意图（82.2%）”后，模型间极差从 41.0 pp 收窄至 18.0 pp，所有 7 款模型均超 75.4%。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2（ShellOrScreen 全部 207 项 Ubuntu 虚拟机任务，无情境提示、无通道规则、上限 100 次模型调用与 30 分钟 shell/等待预算；15 款模型）：同步报告总体成功率（%）、步数加权成功率 SWS（%）与 4 类隐含情境子组成功率（%）。

| 模型 | 总体成功率（%） | SWS（%） | 当前内容（83） | 账号与设置（28） | 用途与约定（47） | 进行中活动（49） |
|---|---:|---:|---:|---:|---:|---:|
| Claude Opus 5.5 | 59.9 | 12.0 | 59.0 | 60.7 | 83.0 | 38.8 |
| GPT-6 Astra | 52.2 | 19.8 | 60.2 | 60.7 | 68.1 | 18.4 |
| GPT-6.1 Sol | 48.8 | 17.2 | 54.2 | 64.3 | 66.0 | 14.3 |
| Qwen3.8 Flash-Next | 41.5 | 6.9 | 41.0 | 46.4 | 48.9 | 32.7 |
| Gemini 4 Argon | 35.3 | 9.8 | 45.8 | 28.6 | 53.2 | 4.1 |
| GLM-5.3-Flash | 34.3 | 11.2 | 33.7 | 35.7 | 53.2 | 16.3 |
| MiMo-V2.6-Flash | 33.8 | 6.0 | 34.9 | 50.0 | 34.0 | 22.4 |
| MiniMax-M3.1-Flash | 32.9 | 3.8 | 42.2 | 25.0 | 38.3 | 16.3 |
| DeepSeek-V4.1-Flash | 29.0 | 5.9 | 33.7 | 57.1 | 29.8 | 4.1 |
| GPT-5.6 Terra | 24.2 | 10.3 | 21.7 | 25.0 | 40.4 | 12.2 |
| Qwen3.8-27B | 23.2 | 4.7 | 18.1 | 42.9 | 27.7 | 16.3 |
| GPT-5.4 | 21.7 | 11.3 | 19.3 | 28.6 | 36.2 | 8.2 |
| GPT-5 | 17.4 | 6.5 | 15.7 | 25.0 | 21.3 | 12.2 |
| GPT-5 mini | 7.7 | 1.9 | 10.8 | 10.7 | 2.1 | 6.1 |
| GUI-Owl-1.5-32B | 2.9 | 2.1 | 3.6 | 10.7 | 0.0 | 0.0 |

来源：[Table 2（15 款模型在 207 项任务上的主结果）](https://arxiv.org/html/2612.04217v1)；消融与资源开销见附表 S4–S9。

- **绝大多数模型未过半且进行中活动全线崩盘**：15 款模型中仅 **Claude Opus 5.5**（59.9%）与 **GPT-6 Astra**（52.2%）突破 50%，其余 13 款均低于半数；专用 GUI 模型 **GUI-Owl-1.5-32B** 仅 2.9%。在最考验防干扰与时机判断的 **Ongoing activities**（49 题）上，所有模型均不足 40%（最高仅 38.8%，Gemini 4 Argon 与 DeepSeek-V4.1-Flash 跌至 4.1%）。
- **核心瓶颈在情境发现与语用推断，而非操作执行**：在 61 题消融中，给出具体事实让 7 模型均值从 44.0% 跃升至 67.9%，再补全用户意图即升至 **82.2%**（GPT-6.1 Sol medium 从 34.4% 升至 91.8%，反超未引导的 Opus 5.5），证明模型并非不会操作 Shell 或 GUI，而是不会主动发现屏幕与系统里的隐含前提。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

ShellOrScreen 精准刻画了“活电脑共享工作空间”的语用推断与防干扰执行缺口，但其单次评测口径与交互边界仍需注意。

- **边界与混杂因素**：第一，207 题由 61 套参数化模板实例化，任务集中在单一 Ubuntu OSWorld 桌面生态，未覆盖 macOS/Windows 原生应用与移动端；第二，主表 2 采用各模型推荐推理档位（如 max/xhigh/medium），且附表 S6 显示推理档位本身对成功率影响显著（GPT-6.1 Sol 从 medium 40.1% 升至 max 48.8%），因此跨模型对比属于系统配置级对比；第三，主评测默认 `ask_user` 返回固定拒绝回复（“我现在看不了，请你自行判断”），只在第 4.6 节搬家与换卡案例中单独评测了“何时应主动询问用户”；第四，部分模型（如 Gemini 4 Argon）在共享收件箱任务上触发误拒安全策略，混淆了能力缺口与权限/安全保守度。
- **未覆盖缺口与下一步控制**：下一步需要在跨会话长期记忆条件下评测**主动式助理触发时机**（例如识别到降价或变更时，判断用户当前是否处于演示/会议状态而选择静默或延后提醒），并系统分离细粒度应用授权边界与不必要安全拒答。
<!-- EVIDENCE:limitations:END -->
