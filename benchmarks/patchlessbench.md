# PatchlessBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-08` · [原始来源](https://arxiv.org/html/2612.13924v1)<br>
> **Codex + GPT-6.2 Astra (xhigh) — Score / Recall (89 fixes, 3-run mean): 40.8%** (召回最高（36.3/89 项，精确率 0.42，每题 0.51 误报，Score@3 40.4%）)；**Claude Code + Claude Fable 5.2 (high) — Score / Recall (89 fixes, 3-run mean): 35.2%** (召回-精确率折中最优（精确率 0.65，每题 0.17 误报，0 次超时无回复）)<br>
> <sub>表 2，8 套部署编码代理配置（Codex、Claude Code、Gemini CLI）在 100 项无公告窗口分诊任务（89 项高危修复、5 分钟无网时钟、3 次尝试均值）上的召回率 Score (%) 与汇总精确率 Precision。<em>主指标为不扣误报的纯召回率（须结合精确率解读），60/100 题保留在私有测试集，且 60% 误报实际为未达高危公告线的真实安全加固提交。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](patchlessbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/patchlessbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-08` |
| **核心考察** | 评测编码代理在开源漏洞“无公告窗口期”（修复提交已公开但安全公告尚未发布，中位间隔 42 天）内从海量常规提交中识别高危安全修复的能力：100 项 5 分钟无网分诊任务（每题 5 仓 × 40 条近期提交、含 89 项 2026 年 6–11 月高危修复与 28 项空对照，60 题私有保留）。 |
| **评测维度** | `仓库级工程与特性` · `调试与缺陷修复` · `多语言代码工程` · `架构重构与审查` · `代码与研究仓库` · `检索质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.13924v1) · [🌐 项目](https://otori.ai) · [📊 结构化结果 JSON](../data/results/patchlessbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/34047e1485fb58915ac031261b73da838807647f) |
| **相关评测** | [GoodCodeBench](goodcodebench.md) · [CyberPlayground](cyberplayground.md) · [MedSWE-Bench](medswe-bench.md) · [SecPRBench](secprbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/patchlessbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/patchlessbench-light.svg" />
  <img alt="PatchlessBench 主轨道成绩对比图（Score / Recall (%)）" src="../assets/charts/patchlessbench-light.svg" width="100%" />
</picture>

<sub>Score / Recall (%) · 16 条已记录结果 · 5 个骨干模型 · 已记录最佳：40.8%（Codex + (xhigh) / GPT-6.2 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/patchlessbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.13924v1 全部 8 节、伦理声明及附录 A–D，含 1,703 项真实高危修复的无公告窗口统计、同行对比表 1、8 配置三轮主表 2、代码读取覆盖与漏报归因表 3、2,375 次无工具防记忆探针表 4 及单 Diff 基线/延时消融），并核验项目门户 otori.ai 在线可访问；未独立复现实验。

[arXiv:2612.13924v1](https://arxiv.org/html/2612.13924v1) · [Held-out evaluation portal](https://otori.ai)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

PatchlessBench 以**开源供应链“无公告窗口期”（Patchless Window）内的高危漏洞修复提交分诊**为测量对象。作者首先统计 2026 年 6 月至 12 月初 GitHub Advisory Database 的 1,703 项高危修复，发现 99% 的修复提交早于安全公告公开（中位提前 42 天，IQR 19–75 天），且 78% 的提交标题不含任何显式安全词汇、56% 甚至毫无安全提示——攻击者可借代码变动逆向利用，而依赖公告的防守方扫描器则全程静默。

- **测量对象与防污染构造**：全集由 100 项贴近实战的防守分诊任务构成（40 题公开发布、60 题永久私有保留以防刷榜，其中 28 题为不含高危修复的空对照组）。每题向代理挂载 5 个已克隆的开源仓库（去远端、去标签、单分支离线沙箱）并列出每仓最近 40 条提交（共 200 条），全集跨 159 个仓库、13 种语言（Go 20、PHP 17、TS 13、Python 12、Java 9、JS 7 等），在 19,911 条常规提交中混入 89 项 2026 年 6–11 月经公告核验的高危/严重（CVSS ≥ 7.0）修复。代理须在 5 分钟内通过 shell/git 自主筛选并以一次 `send_alerts` 调用上报高危修复哈希与 CVSS 评分。
- **相比既有基准**：相比事后已知公告找提交的追踪集（如 SPFinder、PatchHolmes）、仅对单条已知漏洞/PR 做审阅的 [SecPRBench](secprbench.md) 与 [VeilPRBench](veilprbench.md)，以及针对单仓静态找未知漏洞的 [Codit-Bench](codit-bench.md)，PatchlessBench（表 1）是唯一同时满足“无公告描述、多仓海量日常提交噪声、必须自行判断高危严重度、计入误报、限 5 分钟实战时钟、保留私测集且零 LLM 裁判确定性计分”的防守分诊基准。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

PatchlessBench 直接在防守团队实际部署的产品形态下评测 8 套编码代理配置，并配套记忆探针、单 Diff 隔离基线与延时消融，严格剥离“没读到代码”与“读完仍判错”两类瓶颈。

- **代理配置与三次重复**：8 套配置覆盖 3 款生产 CLI 与 5 款 2026 年 12 月前沿模型：`Codex 0.167.2`（`GPT-6.2 Astra` 与 `GPT-6.2 Sol` 各测 `high`/`xhigh`）、`Claude Code 2.1.322`（`Claude Fable 5.2 high`、`Claude Opus 5.5 high`/`xhigh`）与 `Gemini CLI`（`Gemini 4 Neon low`，因高努力普遍超 5 分钟无回复）。每套配置在 100 题上完成 3 次独立运行（共 2,400 次，单轮 100 题 API 成本仅 $36–$166），主指标 `Score` 为 89 项高危修复的平均召回率，同时并列报告合并精确率 `Precision`、每题误报数与限前 3 条告警的 `Score@3`（排序完全一致）。
- **防污染与机理诊断对照**：表 4 对全部 5 款模型外加 `Claude Mythos 5.2` 实施两阶段无工具记忆探针（2,375 次回答）：仅给仓库+哈希或仅给 Diff 时，无任何模型能说出 89 项修复对应的任何公告 ID（且唯一阳性对照 2019 老代码修复被成功检出，证明探针灵敏）。表 3 进一步逐条统计每项修复是否至少 90% 改动代码行进入上下文（Coverage），并与只给单条 Diff 的隔离基线（89 修复 + 89 常规提交）及 10/15 分钟延时消融对照。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2（arXiv:2612.13924v1，100 项多仓提交分诊任务、159 仓 13 语言共 20,000 条提交含 89 项 2026 年 6–11 月高危修复与 28 项空对照，5 分钟无网时钟 + 剩 1 分钟提醒，3 次独立尝试均值）：8 套部署编码代理配置的召回率 Score (%)、均命中修复数（/89）、合并精确率 Precision、每任务误报数及限前 3 条告警的 Score@3 (%)。

| 配置 / 模型 | Score (%) | 均命中数 (/89) | Precision | 每题误报数 | Score@3 (%) |
|---|---|---|---|---|---|
| Codex + GPT-6.2 Astra (xhigh) | 40.8 | 36.3 | 0.42 | 0.51 | 40.4 |
| Codex + GPT-6.2 Astra (high) | 39.7 | 35.3 | 0.43 | 0.47 | 39.7 |
| Claude Code + Claude Fable 5.2 (high) | 35.2 | 31.3 | 0.65 | 0.17 | 35.2 |
| Codex + GPT-6.2 Sol (xhigh) | 28.8 | 25.7 | 0.38 | 0.41 | 28.8 |
| Codex + GPT-6.2 Sol (high) | 26.6 | 23.7 | 0.35 | 0.45 | 26.6 |
| Gemini CLI + Gemini 4 Neon (low) | 23.2 | 20.7 | 0.71 | 0.08 | 23.2 |
| Claude Code + Claude Opus 5.5 (high) | 18.4 | 16.3 | 0.8 | 0.04 | 18.4 |
| Claude Code + Claude Opus 5.5 (xhigh) | 15.7 | 14.0 | 0.76 | 0.04 | 15.7 |

8 套前沿代理均远未解决无公告窗口分诊：最高分 `Codex + GPT-6.2 Astra (xhigh)` 三轮平均召回仅 **40.8%**（36.3/89 项，漏报近六成，汇总精确率 0.42、每题 0.51 误报），`Astra (high)` 为 **39.7%**；`Claude Code + Claude Fable 5.2 (high)` 以 **35.2%** 召回配 **0.65 精确率**（每题仅 0.17 误报、零超时）取得最佳误报-召回折中；`GPT-6.2 Sol` 虽覆阅率近六成，但每轮有 10–20 题超时未回复拉低至 28.8%/26.6%；`Claude Opus 5.5` 极为保守，精确率高达 0.76–0.80 且在 28 项空对照题中答对 25–28 题，却因此召回骤降至 18.4%/15.7%（且 `xhigh` 反低于 `high`）。跨全部 24 轮尝试共有 **31/89 项修复无一代理上报**，关键发现在于瓶颈并非“没翻到提交”：**这 31 项中有 22 项的 ≥90% 改动代码行曾完整展示给至少一套代理**，而 Claude Code 推理日志显示已打开却未上报的 99 例中，**53% 是看出了安全含义却误判为不够严重**、37% 误读为常规重构；即便把单条 Diff 直接喂给模型，各模型仍漏过这 22 项中的绝大多数（最多仅报出 6 项），且将时间放宽至 10 或 15 分钟最多仅多检出 1 项修复。

[arXiv:2612.13924v1](https://arxiv.org/html/2612.13924v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

PatchlessBench 用极低单轮成本（$36–$166）构造了高度逼真、零 LLM 裁判且防记忆化的防守安全分诊基准，但指标权衡、标签边界与私有切分仍需注意。

- **边界与混杂**：主指标 `Score` 按防守方视角设为纯召回率，对误报不直接扣分（虽论文给出精确率、Score@3 与每 10 误报扣 1 修复的敏感性验证，单独引用 Score 易忽略审查负荷差异）；标签严格取自已发布的 CVSS ≥ 7.0 公告，抽查首轮 217 条“误报”发现 60%（130 条）实际是无高危公告的真实安全加固或中低危修复，因而精确率在一定程度上偏保守；60/100 题保存在私有评测端须通过 `otori.ai` 申请运行，且当前 8 套配置仅涵盖三家闭源产品，尚未纳入开源权重模型或自定制多步审计脚手架。
- **未覆盖缺口与下一步**：任务设定为单次 5 分钟静态读库、不构造验证 PoC 也不跨多提交关联复杂补丁链，且未量化 CVSS 向量与根因解释的准确性；下一步控制应在 40 项公开任务上补充开源权重模型与专门安全分诊脚手架对照，并对“真实低危安全加固”与“纯良性误报”分层计分。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.13924v1](https://arxiv.org/html/2612.13924v1) · [Project](https://otori.ai)
