# WebArena：自托管可复现网页智能体基石环境

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2023-07-25` · [原始来源](https://arxiv.org/html/2307.13854)<br>
> **GPT-4 (CoT, no UA hint) — Overall SR: 14.41%** (可达 13.02% / 不可达 44.44%)；**Human — Overall SR: 78.24%** (人类参考上限)<br>
> <sub>表2，WebArena 全部 812 题端到端任务成功率（SR %），基于无障碍树（AXTree）观测对比 CoT 与不可达提示（UA Hint）组合；人类基线为 78.24%。<em>官方实时榜单后期突破 86% 多含站点定制记忆、代码执行或 MCP/API 混合脚手架，与原论文零样本纯浏览器代理协议已发生显著漂移。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](webarena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/webarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🏛️ 基石 (Foundation) · `2023-07-25` |
| **核心考察** | 基于自托管 Docker 真实开源网站（电商、GitLab、论坛、CMS 与地图）构建的 812 题可复现网页智能体基准，以程序化后端状态与功能正确性检查确立现代在线评测标准。 |
| **评测维度** | `网页交互执行` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `回答质量` · `执行成功` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2307.13854) · [💻 代码](https://github.com/web-arena-x/webarena) · [🌐 项目](https://webarena.dev/) · [🏆 榜单](https://docs.google.com/spreadsheets/d/1M801lEpBbKSNwP-vDBkC_pF7LdyGU1f_ufZb_NWNBZQ/edit?usp=sharing) · [📊 结构化结果 JSON](../data/results/webarena.json) · [📚 引用 2,681](https://www.semanticscholar.org/paper/e41482f4ee984f17382f6cdd900df094d928be06) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [OS-Omni](os-omni.md) · [WorkArena++](workarena-plus-plus.md) · [MyPCBench](mypcbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/webarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/webarena-light.svg" />
  <img alt="WebArena 主轨道成绩对比图（Success Rate (%)）" src="../assets/charts/webarena-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 18 条已记录结果 · 10 个骨干模型 · 已记录最佳：86.1%（Narada AI Code） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/webarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 ICLR 2024 原文环境架构、812 题任务标注、程序化评测函数、表 1–6 主结果与错误分析，并核验官方 GitHub 与实时 Google Sheet 排行榜（2026-12-05）；未复现实验。

[arXiv:2307.13854v4](https://arxiv.org/html/2307.13854) · [Official code](https://github.com/web-arena-x/webarena) · [Official WebArena Leaderboard (2026-12-05)](https://docs.google.com/spreadsheets/d/1M801lEpBbKSNwP-vDBkC_pF7LdyGU1f_ufZb_NWNBZQ/edit?usp=sharing)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

WebArena（Zhou et al., ICLR 2024）通过自托管 Docker 容器部署了 4 个功能完备的开源真实网站应用——电商（OneStopShop / Magento）、代码协作（GitLab）、社交论坛（Postmill / Reddit 克隆）与电商后台 CMS，并配套自托管 OpenStreetMap、离线英文 Wikipedia 与便签/计算器工具，构建了 812 项（源自 241 个参数化模板）可完全重置的长程网页任务。

- **功能正确性评测范式**：与 Mind2Web 逐动作比对离线轨迹不同，WebArena 只考察最终功能结果是否正确：信息查询类任务（`r_info`）通过 `exact_match`、`must_include` 或 `GPT-4` `fuzzy_match` 比对答案；导航与内容/配置修改类任务（`r_prog`）通过后端数据库查询、API 调用或页面 JS 定位器程序化核验真实状态变化（如新帖是否发到指定板块、GitLab 仓库状态是否更新），并显式纳入“不可达任务”（Unachievable）考察拒答诚实性。
- **相比既有基准的演化**：WebArena 同时克服了 MiniWoB++ 的玩具化与 Mind2Web 的离线单路径局限，允许代理自由探索、多标签页协作与试错恢复，成为 2023–2026 年整个自主网页智能体社区的基准坐标系。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

WebArena 的公平比较必须严格区分原论文受控基线、官方实时自报排行榜以及 BrowserGym 统一脚手架三条口径。

- **观测与提示控制**：原论文基线采用浏览器无障碍树（AXTree）+ URL 文本观测与 12 类 Playwright 动作，每任务按 30 步预算运行，并在表 2 中显式消融了是否给出不可达提示（`UA Hint`）——加上提示后 `GPT-4` 不可达任务识别率从 44.44% 飙升至 77.78%，但可达任务反而从 13.02% 降至 8.63%（过度拒答导致总分反跌至 11.70%）。
- **官方榜单与脚手架混杂**：官方 Google Sheet 排行榜（2026-12-05 已收录 55 条提交）汇集了纯浏览器代理、混合 API/代码执行代理（如 `GUI-API Hybrid`、`Claude Code + GBOX MCP`、`Narada AI Code`）以及站点知识自适应代理（如 `ColorBrowserAgent`）。相比之下，ServiceNow BrowserGym 榜单在统一通用脚手架下测试纯浏览器控制（如 `GenericAgent / Claude 3.7 Sonnet` 44.6%、`A3-Qwen3.5-9B` 42.1%），两类分数绝不可直接混排比较底层模型能力。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：WebArena 全部 812 项任务上的端到端成功率（SR %），拆分可达任务（SR_AC）与不可达任务（SR_UA）；基于自托管 Docker 网站与无障碍树观测，比较是否启用 CoT 与不可达提示（UA Hint）。

| 模型与提示配置 | 总成功率 SR（%） | 可达任务 SR_AC（%） | 不可达任务 SR_UA（%） |
|---|---|---|---|
| text-bison-001 (CoT + UA hint) | 5.05 | 4.00 | 27.78 |
| GPT-3.5 (no CoT + UA hint) | 6.41 | 4.90 | 38.89 |
| GPT-3.5 (CoT + UA hint) | 8.75 | 6.44 | 58.33 |
| GPT-4 (CoT + UA hint) | 11.70 | 8.63 | 77.78 |
| GPT-3.5 (no CoT, no UA hint) | 5.10 | 4.90 | 8.33 |
| GPT-3.5 (CoT, no UA hint) | 6.16 | 6.06 | 8.33 |
| GPT-4 (CoT, no UA hint) | 14.41 | 13.02 | 44.44 |
| Human | 78.24 | 77.30 | 100.00 |

来源：[Table 2 (Section 5)](https://arxiv.org/html/2307.13854)。

- **发布期与三年跃迁**：发布时最强的 `GPT-4 (CoT, no UA hint)` 仅完成 **14.41%**（远低于人类 78.24%），且在 61 个有成功记录的模板中仅 4 个模板达到 100% 稳定通过。随后三年官方实时榜单经历爆炸式攀升：`OpenAI Operator`（58.1%，2025-01）、`IBM CUGA`（61.7%，2025-02）、`Claude Code + GBOX MCP`（68.0%，2025-10）、`ColorBrowserAgent`（71.2%，2025-12）、`OpAgent`（71.6%，2026-01）、开源权重 `WebTactix / DeepSeek-V3.2`（**74.3%**，2026-02），直至 `Narada AI Code` 在 2026-09 达到 **86.1%**，已正式跨越 80% 饱和线与人类基线（78.24%）。
- **结论边界**：需警惕 86.1% 代表的是允许代码/工具增强的完整系统上限，而标准化纯浏览器通用框架（BrowserGym）上仍处于 40%–45% 区间，且社区后续审计（如 WebArena-Verified）也暴露原评测器存在字符串匹配过严或假阴性。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

WebArena 已从“未解基石”步入“固定四站饱和”阶段，高分系统常受益于针对 4 个静态网站的深度工程与工具外挂。

- **边界与混杂因素**：第一，任务几乎全可通过纯文本无障碍树完成，未能测试图像理解与视觉定位；第二，仅 4 个固定自托管网站容易诱发站点专用提示词、工作流记忆或直接代码/API 绕过 GUI；第三，部分信息检索题依赖 `GPT-4` `fuzzy_match` 或固定关键词匹配，随评审模型退役产生漂移，且缺少时间动态性；第四，单模板多实例间存在显著方差。
- **未覆盖缺口与下一坐标**：视觉密集网页推理应转向 **VisualWebArena**（仍处 54% 爬坡区），开放动态互联网泛化应转向 **Online-Mind2Web**，企业复杂流程推理应转向 **WorkArena++**，而跨软件桌面操控应转向 **OSWorld-Verified**。
<!-- EVIDENCE:limitations:END -->
