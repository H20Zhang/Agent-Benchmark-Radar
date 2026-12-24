# SWE-sweep-GUI

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-15` · [原始来源](https://arxiv.org/html/2612.23840v1)<br>
> **Codex CLI · GPT-6.2-Astra (max) — Overall Discovery Rate (2,312 bugs): 13.06%** (全场最高（Sys & Data 21.90%，中位 2.4h / 320 步；low 仅 2.47%）)；**Claude Code · Claude Opus 5.5 (max) — Overall Discovery Rate (2,312 bugs): 7.61%** (Claude Code 最高（开源最佳 Kimi K3.1 Pro 3.59%，21 配置合并仅 ~22%）)<br>
> <sub>表 2，11 款前沿模型 21 组配置在全部 110 款 Linux 桌面应用与 2,312 个历史缺陷上的 6 小时无源码黑盒总发现率 (%)。<em>GPT 用 Codex CLI、其余用 Claude Code 存在脚手架耦合，主分仅计参考缺陷召回率且依赖冻结 LLM 报告匹配裁判。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-sweep-gui.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-sweep-gui.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-15` |
| **核心考察** | 面向 110 款成熟 Linux 桌面 GUI 软件与 2,312 个历史复现缺陷的无源码 6 小时自主黑盒测试基准；11 款前沿模型 21 组配置中最佳 GPT-6.2-Astra (max) 仅发现 13.06% 缺陷、多数低于 5%，信息阶梯消融证实核心瓶颈在于自主设计触发场景及 GUI 精细操控与视听感知。 |
| **评测维度** | `调试与缺陷修复` · `测试生成与验证` · `代码与研究仓库` · `多模态与 GUI` · `检索质量` · `执行成功` · `轨迹质量` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.23840v1) · [💻 代码](https://github.com/Einsia/SWE-sweep-GUI) · [📦 数据](https://huggingface.co/datasets/Einsia/SWE-sweep-GUI) · [📊 结构化结果 JSON](../data/results/swe-sweep-gui.json) · [📚 引用 0](https://www.semanticscholar.org/paper/88606dc7daae457dd063bf687b8243919036f694) |
| **相关评测** | [CyberPlayground](cyberplayground.md) · [VeilPRBench](veilprbench.md) · [LiveCodeBench](livecodebench.md) · [MedSWE-Bench](medswe-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-sweep-gui-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-sweep-gui-light.svg" />
  <img alt="SWE-sweep-GUI 主轨道成绩对比图（Discovery Rate (%)）" src="../assets/charts/swe-sweep-gui-light.svg" width="100%" />
</picture>

<sub>Discovery Rate (%) · 11 条已记录结果 · 10 个骨干模型 · 已记录最佳：13.06%（Codex CLI (max) / GPT-6.2 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-sweep-gui.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.23840v1 全部 5 节及附录 A 分类法，含 110 款桌面软件与 2,312 个历史缺陷构成表 1、11 模型 21 配置主结果表 2、24 题信息阶梯消融表 3、人机裁判 Dice 一致性验证表 4 及功能契约/症状/复现路径/能力四维标注表 5–8），并核验官方 GitHub 代码仓库与 Hugging Face 数据集在线可访问；未独立复现实验。

[arXiv:2612.23840v1](https://arxiv.org/html/2612.23840v1) · [Official benchmark & Harbor harness](https://github.com/Einsia/SWE-sweep-GUI) · [Official Hugging Face dataset](https://huggingface.co/datasets/Einsia/SWE-sweep-GUI)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

SWE-sweep-GUI 以**编码代理对真实桌面 GUI 软件的长程黑盒自主测试与缺陷发现能力（Long-Horizon Autonomous GUI Software Testing）**为测量对象：在不提供源代码、也不提供任何缺陷线索的条件下，要求代理仅凭已编译运行的软件与用户手册，在 6 小时内自主决定测什么、怎么测、如何判定行为异常，并提交结构化缺陷报告。

- **真实历史快照峰值选型与四维缺陷标注**：作者在 Linux 桌面环境中构建并筛选 **110 款成熟开源 GUI 应用**（GitHub 中位星标 2,950，均衡分布于工程与科学计算 26 款 / 555 缺陷、图形与多媒体 28 款 / 505 缺陷、办公与文档 28 款 / 736 缺陷、系统与数据管理 28 款 / 516 缺陷，涵盖 LibreCAD、ParaView、Godot Engine、HandBrake、Zotero、KeePassXC、DB Browser for SQLite 等）。沿用 SZZ 算法回溯历史修复提交，为每款应用锁定**历史共存缺陷数量峰值处的精确 commit SHA** 与对应版本用户手册，并在 Linux 实机逐条复现确认 **2,312 个参考缺陷**（91.7% 源自真实 Issue/PR/Commit/论坛记录）。表 5–8 对全部 2,312 个缺陷进行四维细粒度标注：11 类功能契约、9 类症状（仅 6.1% 为崩溃，27.6% 为错误结果、24.4% 为操作失效、24.0% 为数据缺失、17.0% 为渲染/音频瑕疵）、4 类复现路径（33.0% 纯 GUI、41.1% GUI+脚本混合）与 7 项测试能力（80.5% 需输入设计、48.7% 需数据验证、33.5% 需状态跟踪、24.5% 需精细 GUI 操控、23.0% 需视听感知）。
- **相比既有基准**：相比事先给出缺陷描述的 [SWE-bench](swe-bench.md)、[SWE-bench Multimodal](swe-bench-multimodal.md) 与 [TestSuiteBench](testsuitebench.md)，以及直接开放源码供白盒审阅的 SWE-sweep / [CyberPlayground](cyberplayground.md)，或聚焦合成网页与预设操作路径的 GUI 导航基准，SWE-sweep-GUI 首次把评估焦点从“按既定目标执行测试/修已知 Bug”转向“在成熟真实桌面软件中无源码自主设计测试场景并发现未知缺陷”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SWE-sweep-GUI 通过 Harbor 隔离虚拟机执行、统一八字段缺陷报告规范与经过人机一致性校验的语义裁判，将开放式长程黑盒测试转化为可量化比较的发现率指标。

- **6 小时隔离黑盒协议与主指标**：每项任务在断网 Harbor Linux 虚拟机中禁止访问源码与反编译，提供最高 **6 小时**自主探索预算（主配置中位耗时 2.4–5.4 小时、320–660 次工具调用）。代理按统一八字段格式（标题、环境前提、复现步骤、预期行为及依据、实际行为、用户影响、可复现性）提交缺陷报告，主指标为**总缺陷发现率 DR = Σ K_a / 2,312**（及四大领域分项发现率）。
- **模型覆盖与裁判一致性校验**：表 2 在全部 110 款应用上评测 **11 款前沿模型、21 组“模型 × 脚手架 × 推理努力”配置**（共 2,310 次 6 小时运行；GPT 系列用 Codex CLI，其余 8 款模型用 Claude Code；5 款模型同时测试 low / high / max 推理努力梯度）。表 4 在抽样的 40 份报告、413 个参考缺陷上检验裁判信度：三名人类标注员间微平均 Dice 为 **95.24%–98.41%**，`GPT-6-Sol` 与人类一致率达 **94.57%–95.66%**，`Claude Opus 5.5` 与人类一致率达 **94.45%–96.03%**，双 LLM 裁判间一致率为 92.32%。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2（arXiv:2612.23840v1，全部 110 款成熟 Linux 桌面 GUI 应用与 2,312 个复现历史参考缺陷，无源码断网黑盒 6 小时自主测试预算）：11 款前沿模型主配置（最高评测推理努力）在工程科学（555）、图形多媒体（505）、办公文档（736）、系统数据管理（516）四大领域与全局总发现率（%）。

| 模型配置 | 脚手架 | Eng. & Sci. (%) | Graph. & Media (%) | Office & Docs (%) | Sys. & Data (%) | Overall (%) |
|---|---|---|---|---|---|---|
| GPT-6.2-Astra (max) | Codex CLI | 11.71 | 11.09 | 9.24 | 21.90 | 13.06 |
| GPT-6.2-Sol (max) | Codex CLI | 7.21 | 7.72 | 8.02 | 22.29 | 10.94 |
| Claude Opus 5.5 (max) | Claude Code | 5.05 | 4.95 | 4.62 | 17.25 | 7.61 |
| Claude Sonnet 5.5 (max) | Claude Code | 3.60 | 4.36 | 2.45 | 9.69 | 4.76 |
| Kimi K3.1 Pro (max) | Claude Code | 2.16 | 2.57 | 2.17 | 8.14 | 3.59 |
| Tencent HY4 (high) | Claude Code | 2.52 | 1.98 | 1.90 | 7.17 | 3.24 |
| DeepSeek-V4.1-Flash-1017 (max) | Claude Code | 3.24 | 1.78 | 1.22 | 4.65 | 2.60 |
| Qwen4 Max (xhigh) | Claude Code | 1.80 | 1.39 | 1.36 | 4.26 | 2.12 |
| Doubao-Seed-Evolving-1105 (high) | Claude Code | 0.72 | 0.99 | 1.22 | 3.68 | 1.60 |
| GPT-6-Luna (max) | Codex CLI | 0.36 | 0.79 | 0.41 | 3.10 | 1.08 |
| GLM 5.3 Flash (max) | Claude Code | 0.90 | 0.20 | 0.82 | 2.13 | 0.99 |

SWE-sweep-GUI 暴露出极深的前沿能力鸿沟：即便最强配置 `GPT-6.2-Astra (max)` 6 小时全量探索也仅发现 **13.06%** 的参考缺陷，`GPT-6.2-Sol (max)` 为 **10.94%**，`Claude Opus 5.5 (max)` 为 **7.61%**，其余 8 款模型全部低于 **5%**；即便合并全部 21 组配置的发现结果也仅覆盖约 **22%** 的参考缺陷，近八成真实缺陷从未被任何代理触及。更高推理努力单调抬升发现率（如 `GPT-6.2-Astra` 从 low 2.47% → high 8.35% → max 13.06%，`Claude Sonnet 5.5` 从 0.61% → 2.25% → 4.76%），但时长并非唯一因素（`GPT-6.2-Astra` 中位仅耗时 2.4 小时即居首，而耗时 5.4 小时、600+ 次调用的开源配置仍低于 4%）。两项关键诊断阐明了核心短板：（1）**信息阶梯消融（表 3，24 个目标缺陷）**显示，开放测试仅发现 4.2%（`GPT-6.2-Astra` 1/24）与 0.0%（`Opus 5.5`），告知待测功能模块仅升至 **25.0% / 16.7%**，唯有直接给出具体触发场景后才跃升至 **91.7% / 70.8%**，证实真正瓶颈在于**自主设计暴露缺陷的测试场景**；（2）**能力剖面（第 3.3 节）**显示所有代理擅长通过文件/数据库校验发现产物缺陷（`GPT-6.2-Astra` 数据验证类达 19.5%），却在精细 GUI 操控（6.7%）与视听渲染感知（7.7%）上全面疲软。

[arXiv:2612.23840v1](https://arxiv.org/html/2612.23840v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

SWE-sweep-GUI 用 110 款真实成熟桌面软件与 2,312 个历史缺陷建立了极具区分度的“测试设计”前沿基准，但脚手架分组、LLM 匹配裁判与仅计参考缺陷召回构成主要边界。

- **边界与混杂**：主榜中 GPT 系列运行在 `Codex CLI` 而其余 8 款模型全部运行在 `Claude Code`，脚手架与模型家族耦合；此外不同模型支持的最高推理档位不完全对齐（`max` vs `xhigh` vs `high`）；主指标仅统计命中已收录 2,312 个历史参考缺陷的**召回率（Discovery Rate）**，未将代理额外报告的未收录新缺陷或误报率/精确率纳入主分；尽管表 4 在 40 份样本上证实 LLM 裁判与人类 Dice 一致率达 94.5%–96.0%，全量 2,310 次 6 小时运行的自动匹配仍依赖冻结 LLM 裁判且存在约 4%–8% 边界分歧；单配置每应用仅测 1 次，且历史开源 Issue 无法绝对排除模型对知名项目的先验记忆。
- **未覆盖缺口与下一步**：当前评测聚焦单机离线 Linux 开源桌面软件、以纯文本报告交付，尚未衡量测试报告的误报率（Precision）与可自动执行复现脚本率，也未覆盖 Windows/macOS/移动端闭源软件、联网多用户并发状态及“发现 → 提交复现脚本 → 验证修复”的端到端 QA 闭环；下一步控制应在统一 GUI 脚手架下补测精确率-召回率权衡与可执行复现验证，并引入新版本软件防污染时间切分。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.23840v1](https://arxiv.org/html/2612.23840v1) · [GitHub](https://github.com/Einsia/SWE-sweep-GUI) · [Dataset](https://huggingface.co/datasets/Einsia/SWE-sweep-GUI)
