# WindowsWorld：面向职业跨应用工作流的过程感知 Windows GUI 代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-04-30` · [原始来源](https://arxiv.org/html/2604.27776v1)<br>
> **Gemini-3-flash-preview (Hybrid) — Final completion S_final: 20.44%** (全表最佳（中间检查点 S_int 50.32%）)；**Agent-S3 / Gemini-3-flash-preview — Final completion S_final: 17.13%** (代理框架最佳（S_int 42.42%）)<br>
> <sub>表2，WindowsWorld 全部 181 项任务（L1–L4），对比 5 个基础模型 × 3 种观测模态与 3 组代理框架配置。<em>不同观测模态（纯截图/混合/SoM）与外置 UI-TARS-1.5-7B 定位器对各模型影响悬殊，且较严的 15–40 步上限与统一 PyAutoGUI 包装会压低原生坐标输出格式不匹配的模型表现。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](windowsworld.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/windowsworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-04-30` |
| **核心考察** | 面向真实职业跨应用工作流的 Windows 桌面过程感知基准，覆盖 17 款生产力软件、16 类职业画像与 181 项 L1–L4 任务（77.9% 跨应用），以平均每题 4.97 个中间检查点定位早期失效与不可行任务幻觉。 |
| **评测维度** | `桌面操作系统操控` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `文档与语料库` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2604.27776v1) · [💻 代码](https://github.com/HITsz-TMG/WindowsWorld) · [📊 结构化结果 JSON](../data/results/windowsworld.json) · [📚 引用 10](https://www.semanticscholar.org/paper/1b4ceeae1abfbb14c2f68321389980fca7667e91) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [AgenticVBench Pro](agenticvbench-pro.md) · [MacAgentBench](macagentbench.md) · [MyPCBench](mypcbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/windowsworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/windowsworld-light.svg" />
  <img alt="WindowsWorld 主轨道成绩对比图（Final Completion S_final (%)）" src="../assets/charts/windowsworld-light.svg" width="100%" />
</picture>

<sub>Final Completion S_final (%) · 13 条已记录结果 · 5 个骨干模型 · 已记录最佳：20.44%（Hybrid (Shot+A11y) / Gemini 3 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/windowsworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文任务分层设计、16 类职业画像与半自动构建管线、实验设置、表 1–8（含人工验证 VLM 裁判表 7）及局限性章节，并核验官方 GitHub 仓库可访问；未复现实验。

[arXiv:2604.27776v1](https://arxiv.org/html/2604.27776v1) · [Official code](https://github.com/HITsz-TMG/WindowsWorld)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

WindowsWorld 相比 WindowsAgentArena（0% 跨应用）与 OSWorld Windows 子集（仅 49 题、27.4% 跨应用），将 Windows 桌面 GUI 代理评测从“单应用原子命令 + 终态二值打分”推进到“面向真实职业的多应用条件工作流 + 过程检查点诊断”，弥补了复杂跨软件协同与过程可解释性上的双重空白。

- **四级复杂度与 16 类职业画像**：作者以 16 种跨行政、商业、创意、技术与通用用户职业画像引导多智能体生成任务与关联文件，再由 4 名研究生逐条人工校验与精修，形成 181 项覆盖 17 款常用 Windows 生产力软件的任务（77.9% 涉及两款及以上应用）。任务按认知难度分为四级：L1 单应用复杂操作、L2 多应用线性工作流、L3 含条件判断与跨软件推理的多应用动态流程、L4 刻意不可行任务（如失效 URL、缺失文件或强制认证）。
- **灵活过程检查点体系**：针对高难任务终态成功率接近零而失去区分度的痛点，WindowsWorld 为每项 L1–L3 任务设计平均 4.97 个功能性过程检查点，在不锁死单一固定轨迹的前提下同时度量中间进展 `S_int` 与终态完成率 `S_final`。在 100 道分层抽样任务（518 个检查点）上，VLM 过程裁判与人类标注员的检查点一致性达到 Cohen's `κ = 0.8668`（`S_int` Pearson `r = 0.9108`），终态一致性 `κ = 0.8271`。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

所有任务在隔离 Windows 虚拟机中以纯 GUI 交互执行（禁止调用内部 API 或特权系统接口）。最大步数按难度阶梯固定：L1 为 15 步、L2 为 25 步、L3 为 40 步、L4 为 20 步。

- **观测模态与动作接口控制**：5 个通用多模态模型（Gemini-3-flash-preview、Gemini-3-pro-preview、GPT-5.2、Claude-Sonnet 4.5、Qwen3-vl-plus）统一采用 `PyAutoGUI` 16 项键鼠与终止动作，并系统对比三种观测输入：纯截图（Screenshot）、截图+可访问性树（Hybrid）以及 Set-of-Marks（SoM）。另测两类专用代理框架（Agent-S3 与工业界 UiPath Screen Agent，均搭配 `UI-TARS-1.5-7B` 视觉定位器，其中 UiPath 采用 OSWorld `Computer_13` 动作空间）。
- **多维切分与语言消融**：除主表难度分级外，论文还在表 3(b) 对比中英文指令（英文 `S_final` 20.00% 略高于中文 17.13%），并在表 4 给出 L2–L3 可行多应用任务的“首次失败检查点分布”，揭示超过半数失败集中于前 2 个检查点 `c_1`–`c_2`。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2（181 项任务，固定步数上限 L1=15 / L2=25 / L3=40 / L4=20）：纯模型使用统一 PyAutoGUI 动作空间对比 Hybrid（截图+可访问性树）与纯截图；Agent-S3 与 UiPath 集成 UI-TARS-1.5-7B 视觉定位器。

| 模型 / 配置 | 中间检查点得分 S_int（%） | 终态成功率 S_final（%） | L1 终态（%） | L3 终态（%） | L4 不可行（%） |
|---|---|---|---|---|---|
| Gemini-3-flash-preview (Hybrid) | 50.32 | 20.44 | 35.90 | 14.00 | 16.67 |
| Gemini-3-pro-preview (Hybrid) | 38.80 | 14.77 | 41.94 | 6.52 | 0.00 |
| Qwen3-vl-plus (Hybrid) | 19.37 | 4.97 | 7.69 | 10.00 | 0.00 |
| GPT-5.2 (Hybrid) | 6.62 | 1.12 | 2.56 | 0.00 | 8.33 |
| Claude-Sonnet 4.5 (Hybrid) | 5.84 | 0.55 | 0.00 | 0.00 | 8.33 |
| Gemini-3-flash-preview (Screenshot) | 43.58 | 17.13 | 38.46 | 8.00 | 0.00 |
| Agent-S3 / Gemini-3-flash-preview | 42.42 | 17.13 | 30.77 | 10.00 | 8.33 |
| Agent-S3 / Qwen3-vl-plus | 33.47 | 7.18 | 17.95 | 2.00 | 16.67 |
| UiPath / Gemini-3-flash-preview | 14.96 | 4.64 | 3.03 | 0.00 | 50.00 |

来源：[表 2 与表 4、表 7](https://arxiv.org/html/2604.27776v1)。

- **结果支持的核心结论**：所有参评模型在跨应用 Windows 职业任务上的终态成功率均低于 21%——最佳配置 `Gemini-3-flash-preview (Hybrid)` 虽然中间检查点得分达到 50.32%，但终态完成率骤降至 20.44%（L1 35.90% 跌至 L3 14.00%），30 个百分点的落差直接证明代理能推进局部步骤却难以在跨应用切换中把控全局状态。接入 `Agent-S3 + UI-TARS-1.5-7B` 可将 `Qwen3-vl-plus` 的纯截图 `S_int` 从 17.22% 拉升至 33.47%（终态从 0.55% 升至 7.18%）。
- **模态分化与 L4 幻觉风险**：结构化可访问性树（Hybrid）最稳定；SoM 视觉叠加反而干扰多数 VLM 空间推理。GPT-5.2 与 Claude-Sonnet 4.5 在统一 PyAutoGUI 纯截图/Hybrid 包装下终态接近零分（0.00%–1.78%），强烈提示原生坐标范式与外置脚本动作包装之间的失配。同时，UiPath 在 L4 不可行任务上得 50.00% 并非源于精准拒答，而是因其整体倾向提前判定失败。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

WindowsWorld 成功揭示了跨应用 Windows 桌面的过程级断层，但在评分自动化、接口公平性与工具覆盖上仍有清晰边界。

- **边界与混杂因素**：第一，GPT-5.2 与 Claude-Sonnet 4.5 在统一 PyAutoGUI 包装下几乎得零分（`S_final ≤ 1.78%`），说明表 2 强受制于外置动作格式与低步数预算（L1=15 至 L3=40），不能等价于各模型原生计算机操控接口的上限；第二，过程检查点评分依赖全轨迹人工审核基准与 VLM 裁判（`κ=0.8668`），难以直接支撑高频在线 RL 训练；第三，当前仅面向单一语言 Windows 系统界面，尚未纳入 CLI 或 MCP 混合工具路径。
- **未覆盖缺口与下一步控制**：后续评测应允许各模型调用官方原生坐标/点击协议并拉长步数上限以分离“包装失配”与“跨应用推理瓶颈”，同时构建确定性进程/文件系统钩子替代部分 VLM 过程裁判，并引入多语言 Windows UI 与混合 CLI/MCP 工具对照。
<!-- EVIDENCE:limitations:END -->
