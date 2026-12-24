# GoodCodeBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-04` · [原始来源](https://arxiv.org/html/2612.07307v4)<br>
> **mini-swe-agent + Claude Fable 5.2 — Resolved (3/3 Judge, N=100): 72.0%** (13 款模型最佳（Gate 1 98%、LOFO 72%，仍失败 26/98 绿测补丁）)；**mini-swe-agent + GPT-6.1 Terra — Resolved (3/3 Judge, N=100): 71.0%** (第二名（Gate 1 98%、LOFO 82%；开源最佳 Kimi-K3 38.0%）)<br>
> <sub>表 2，13 款前沿模型在统一离线 mini-swe-agent 容器与 100 项真实 PR 可维护性任务上的 Gate 1 绿测通过率与三家族 3/3 一致通过率 Resolved (%)。<em>三家族 3/3 一致通过机制缺少大规模人工维护者金标校准，GPT-6 Astra 单独否决 233/1,172 份绿测补丁且上游参考提交偶含附带修改。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](goodcodebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/goodcodebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-04` |
| **核心考察** | 面向 91 个开源仓、13 种语言与 7 条离线 Docker 流水线的 100 项真实 PR 可维护性评审任务（Pass-to-Pass），以编译测试门禁（Gate 1）、三家族参考引导裁判团（Gate 2）与静态复杂度/克隆遥测揭示“90.2% 绿测试通过却有 51.4% 评审失败”的绿测试陷阱。 |
| **评测维度** | `仓库级工程与特性` · `调试与缺陷修复` · `多语言代码工程` · `架构重构与审查` · `代码与研究仓库` · `回答质量` · `执行成功` · `轨迹质量` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.07307v4) · [💻 代码](https://github.com/PeiYangLiu/GoodCodeBench) · [📦 数据](https://hub.docker.com/r/ttv56/goodcodebench) · [📊 结构化结果 JSON](../data/results/goodcodebench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d62476acdbea9e8555b487331d3e791f31381f4d) |
| **相关评测** | [PatchlessBench](patchlessbench.md) · [CyberPlayground](cyberplayground.md) · [NL2Repo-Pro](nl2repo-pro.md) · [SpaghettiCodeBench](spaghetticodebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/goodcodebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/goodcodebench-light.svg" />
  <img alt="GoodCodeBench 主轨道成绩对比图（Resolved (%)）" src="../assets/charts/goodcodebench-light.svg" width="100%" />
</picture>

<sub>Resolved (%) · 26 条已记录结果 · 13 个骨干模型 · 已记录最佳：72%（mini-swe-agent / Claude Fable 5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/goodcodebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.07307v4 全部 8 节、局限与伦理声明及附录 A，含 91 仓 13 语言任务构成表 1、13 模型 1,300 次运行主表 2、绿测试陷阱四类典型失效表 3、三家族裁判投票分布表 4 及 LOFO 偏倚审计），并核验官方 GitHub 与 Docker Hub 镜像在线可访问；未独立复现实验。

[arXiv:2612.07307v4](https://arxiv.org/html/2612.07307v4) · [Official code & data](https://github.com/PeiYangLiu/GoodCodeBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

GoodCodeBench 以**真实开源 Pull Request 中的 Pass-to-Pass 可维护性重构（Repository-Level Maintainability Resolution）**为测量对象：当分支原本已经编译通过且测试全绿时，维护者仍常要求解耦模块、收敛 API、消除重复或简化逻辑，而现有仅看“红测变绿”的基准完全无法捕捉这类结构性工程质量。

- **测量对象与防泄露构造**：全集精选 2022–2026 年 91 个开源仓库的 100 个真实 PR（其中 27 项来自 2025–2026 年），横跨 13 种语言与 7 条离线 Docker 执行流水线（86% 为 C/C++、Rust、JVM、C#、Go 等静态类型系统代码），覆盖模块化（33%）、API 设计（25%）、重复消除（20%）、复杂度（18%）、可测性（3%）与可读性（1%）六大类。每个任务定格在评审前提交 `s`（删除后续 Git 历史、标签、reflog 与远端，禁用网络 `network=none`），仅向代理提供简短的原始人工评审意见（中位 322.5 字符）与允许修改的生产文件范围；对 23 项涉及签名变更的任务，仅白名单允许机械同步测试调用点并校验最低执行测试数以杜绝删测作弊。
- **相比既有基准**：相比面向 Fail-to-Pass 修缺陷的 [SWE-bench](swe-bench.md)，单语言或规则挖掘的 [SWE Refactor Bench](swe-refactor-bench.md) 与 [RepoClean](repoclean.md)，以及偏静态评审质量或通用合并门禁的 [FineCR](finecr.md) 与 [MergeReady-Bench](mergeready-bench.md)，GoodCodeBench 首次在 13 种语言离线真实构建环境中，以“可执行绿测门禁 + 含下游调用者与人类参考提交的三家族 LLM 评审团 + 静态复杂度/克隆遥测”三阶段流水线系统量化**绿测试陷阱（Green-Test Trap）**。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

GoodCodeBench 将 13 款主流闭源与开源模型置于完全统一的离线脚手架与三阶段验证管道下，并专门检验了 LLM 裁判的长度偏倚与同家族偏袒。

- **统一离线执行与三阶段评测**：13 款模型（8 闭源、5 开源权重）均运行于统一离线 `mini-swe-agent` Docker 容器，使用各自最高原生推理努力与 200 步上限，共 1,300 次完整轨迹。**Gate 1** 验证非空合规 diff、离线编译与已有测试全过且不低于最低测试数；**Gate 2** 将通过 Gate 1 的 1,172 份补丁匿名打包（含原始评审、改动前全文、候选 diff、测试计数、AST 提取的未改动下游调用者以及仅裁判可见的人类后续提交），交由跨三大家族的裁判团（`GPT-6 Astra`、`Claude Fable 5.2`、`Gemini 4 Carbon`）独立审查四项布尔标准与 5 分质量分（需 `decision="pass"`、四项全真且 `quality_score >= 4`），仅三票全过计为 `Resolved`；**Axis 3** 在 1,137 份支持语言绿测补丁上运行 Lizard 与 Pygments 计算圈复杂度与 Type-1 克隆率变化。
- **裁判偏倚与污染控制**：针对裁判单家偏袒（如 `Claude Fable 5.2` 对自身绿测补丁通过率 100.0%、`Gemini 4 Carbon` 92.7% 且二者均显著偏好更长 diff，Spearman ρ=+0.178/+0.188），3/3 全票一致阻断了全部 10 例单独自批；留一家族验证（LOFO）确认排名稳定（`Fable 5.2` 维持 72%）。时间污染检验显示全部 13 模型得分与 PR 年份无显著相关（Holm 校正 p > 0.11，`GPT-6 Astra` 在 2025–2026 PR 达 70.4% vs. 2022–2024 的 69.9%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2（arXiv:2612.07307v4，N=100，计数即百分比，* 为开源权重模型）：13 款模型在统一离线无网 mini-swe-agent Docker 容器（最多 200 步、最高推理努力）中解决真实 PR 可维护性评审意见，统计 Gate 1 绿测通过率、三家族参考引导裁判团（GPT-6 Astra、Claude Fable 5.2、Gemini 4 Carbon）3/3 一致通过率 Resolved (%)、绿测转化率（Res. / Gate 1）与去同家族裁判分数（LOFO）。

| 配置 / 模型 | Gate 1 (%) | Resolved (%) | 95% CI | Res. / Gate 1 (%) | LOFO (%) |
|---|---|---|---|---|---|
| Claude Fable 5.2 | 98 | 72 | [63, 81] | 73.5% | 72 |
| GPT-6.1 Terra | 98 | 71 | [62, 80] | 72.4% | 82 |
| GPT-6 Astra | 97 | 70 | [61, 79] | 72.2% | 84 |
| GPT-6.1 Sol | 97 | 69 | [60, 78] | 71.1% | 84 |
| Grok-4.7 | 94 | 49 | [39, 59] | 52.1% | 49 |
| Gemini 4 Carbon | 96 | 46 | [36, 56] | 47.9% | 46 |
| GPT-6 Luna | 96 | 40 | [30, 50] | 41.7% | 61 |
| Kimi-K3 * | 93 | 38 | [29, 48] | 40.9% | 38 |
| GLM-5.3 * | 78 | 33 | [24, 42] | 42.3% | 33 |
| DeepSeek-V4.1-Flash-1017 * | 96 | 28 | [20, 37] | 29.2% | 28 |
| Gemini 3.8 Flash | 97 | 26 | [18, 35] | 26.8% | 27 |
| Qwen3.8-27B * | 75 | 24 | [16, 33] | 32.0% | 24 |
| Gemma-4-31B-IT * | 57 | 4 | [1, 8] | 7.0% | 4 |

在 1,300 次运行中，高达 **90.2%（1,172/1,300）** 的补丁通过 Gate 1 保持编译与已有测试全绿（13 款模型中有 10 款绿测率达 93%–98%），但其中 **51.4%（602/1,172）** 落入绿测试陷阱而未能通过三家族可维护性评审，全集总解决率仅 **43.8%（570/1,300）**。第一梯队四强集中在 **69%–72%**，由 `Claude Fable 5.2`（72%）与 `GPT-6.1 Terra`（71%）领跑，紧随 `GPT-6 Astra`（70%）与 `GPT-6.1 Sol`（69%），但即便四强也有超四分之一绿测补丁评审失败；开源权重阵营则明显断层，最佳 `Kimi-K3`（38%）与 `GLM-5.3`（33%）落后第一梯队 31–34 个百分点（Holm-McNemar p ≤ 9.0×10⁻⁵），而 `Gemini 3.8 Flash` 与 `DeepSeek-V4.1-Flash-1017` 尽管绿测高达 97%/96%，可维护性解决率却仅 26%/28%。按类别看，跨文件协调要求高的 API 设计（36.6%）与模块化（42.4%）远难于局部去重（53.1%）与降复杂度（47.9%）；表 3 归纳出四类绿测伪成功模式：半途迁移、套壳保留旧耦合、未测缓存/边缘路径静默回归与过度重构引发附带破坏。静态指标亦显示已解决补丁降复杂度与降克隆更优，但单纯缩减代码长度可被博弈（`GLM-5.3` 降函数长度最猛却仅解 33%）。

[arXiv:2612.07307v4](https://arxiv.org/html/2612.07307v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

GoodCodeBench 以可复现离线镜像与三家族参考引导评审把代码可维护性拉进硬核实证赛道，但裁判阈值分化、上游提交噪声与局部 PR 尺度仍构成关键解释边界。

- **边界与混杂**：三家族裁判在 1,172 份绿测补丁上总体一致率 66.9%（388 份分歧中 `GPT-6 Astra` 独占 233 次单票否决，导致移除 Astra 后 OpenAI 模型 LOFO 得分骤升 11–21 分），且缺乏跨全量候选补丁的多人维护者金标校准，无法精确拆分严格否决中的真阳性与过严假阴性；参考引导所用的上游人类后续提交有时混杂附带清理或隐含评论上下文，可能让严格裁判误罚合理替代方案；Gate 1 依赖既有仓库测试，对并发竞争、C++/Rust 内存模型与尾部延迟仍缺乏动态验证；全集 100 题仅在单脚手架 `mini-swe-agent` 下单次运行。
- **未覆盖缺口与下一步**：当前任务聚焦单轮局部 PR 评审，未覆盖跨季度架构迁移、破坏性公有 API 演进或多轮人机评审拉锯；下一步控制应引入盲审人类维护者校准子集定量估计裁判假阴性率、结合差分模糊测试与回归单测合成补齐未测路径，并扩展多脚手架对比。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.07307v4](https://arxiv.org/html/2612.07307v4) · [GitHub](https://github.com/PeiYangLiu/GoodCodeBench) · [Docker Hub](https://hub.docker.com/r/ttv56/goodcodebench)
