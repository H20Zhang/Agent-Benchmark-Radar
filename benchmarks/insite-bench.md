# InSite-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.02456v1)<br>
> **Claude Code · DS-V4.1-Flash — Overall Judge Accuracy: 87.53%** (最高 Judge 与 EM（76.43% EM，总成本 $82.10）)；**Codex · GPT-6.1-Sol — Overall Judge Accuracy: 86.41%** (Codex 组最高（71.07% EM，Spatial & 3D 达 80.51%）)<br>
> <sub>表1：InSite-Bench 全部 802 道任务（145 个真实网站、4 大类），All-in-One Sandbox 禁用联网搜索工具并启用 Bash+Web Fetch+browser-use，GPT-5.6-Terra (high) 评审（精确匹配自动得分）。<em>主表 1 中 OpenAI 模型运行于 Codex 而其余模型运行于 Claude Code（表 4 显示脚手架差异可达 9.25 个百分点），且评测依赖实时第三方网站。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](insite-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/insite-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 在 145 个真实网站的 802 道任务上给定起始 URL 与站点边界，将“找到来源之后的多模态站内证据获取”从开放网页搜源中剥离评测。 |
| **评测维度** | `迭代式搜索` · `多模态检索` · `轨迹诊断` · `网页与实时搜索` · `多模态与 GUI` · `回答质量` · `检索质量` · `轨迹质量` · `效率与成本` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.02456v1) · [📦 数据](https://huggingface.co/datasets/John1208/InSite-Bench) · [📊 结构化结果 JSON](../data/results/insite-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/c1d1f7388d4015c7a565899668d97491dddd189e) |
| **相关评测** | [MC-Search](mc-search.md) · [StreamDR](streamdr.md) · [CruxSearch](cruxsearch.md) · [MERRIN](merrin.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/insite-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/insite-bench-light.svg" />
  <img alt="InSite-Bench 主轨道成绩对比图（Overall Judge (%)）" src="../assets/charts/insite-bench-light.svg" width="100%" />
</picture>

<sub>Overall Judge (%) · 30 条已记录结果 · 15 个骨干模型 · 已记录最佳：87.53%（Claude Code · DS-V4.1-Flash / DeepSeek-V4.1-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/insite-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文任务定义 3.1、评测协议 4.1、主结果表 1、工具/技能/脚手架/裁判消融表 2–5 及附录 S1–S3，并核对 Hugging Face 数据集链接；未复现实验。

[arXiv:2612.02456v1](https://arxiv.org/html/2612.02456v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

InSite-Bench 把搜索代理工作流拆解为“找到来源”与“获取站内证据”两段，并将后者——**站点边界内的多模态证据获取（In-Site Multimodal Evidence Acquisition）**——设为独立测量对象，覆盖 145 个真实网站的 802 道任务。

- **测量对象与构造**：每题给定三元组 `(q, u_0, S)`（问题、起始 URL、允许访问的站点边界），禁用开放网页搜索工具并用 hook 约束越界访问，迫使代理在站内深入交互获取证据。任务涵盖四大类：Data & Work（188 题：文档、交互表格、仪表盘、幻灯片、PDF）、Media & Games（268 题：音视频、互动游戏界面）、Spatial & 3D（118 题：3D 模型查看器、地图/街景、虚拟漫游、NASA Eyes 等交互仿真）与 Info & Services（228 题：金融、教育、体育、新闻、医疗等）。
- **相比既有基准**：BrowseComp、SearchAuditBench 等端到端基准把“搜源”与“站内读证”混在一起，难以定位代理找到正确网页后仍答错的根因。InSite-Bench 轨迹诊断表明，代理常已抵达正确页面却未能检查决定性视角、音视频片段或交互控件。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

全部任务在统一 All-in-One Sandbox（4 核 CPU、8 GiB 内存、单任务 3,600 秒执行上限）中运行，启用 Bash + Web Fetch + `browser-use` 技能并禁用外部网页搜索，同时通过表 2–5 系统量化工具、脚手架与裁判敏感度。

- **评测协议与控制**：同时报告严格归一化精确匹配（EM）与 GPT-5.6-Terra (high) 评审准确率（EM 自动计对）。表 5 跨 6 组裁判配置（含 DS-V4.1-Flash、GPT-6.1-Sol、GPT-6-Astra）检验了一致率达 97.09%–99.42%，表 2 显示关闭工具时 DS-V4.1-Flash 的 Judge 准确率仅 26.50%，启用全套工具后升至 87.75%。
- **脚手架与成本边界**：主表 1 中 12 个模型使用 Claude Code 2.1.195，3 个 OpenAI 模型使用 Codex 0.153.4。表 4 在 400 题子集上对比四种脚手架（Pi、Codex、OpenCode、Claude Code）表明脚手架影响巨大：GPT-6.1-Sol 在 Codex 达 85.75% 而在 Claude Code 仅 76.50%（差 9.25 pp）；总 API 成本更横跨 $22.73（MiMo-V2.6-Flash）至 $2,474.91（GPT-5.6-Sol）超百倍。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表1：InSite-Bench 全部 802 道任务（145 个真实网站，Data & Work 188、Media & Games 268、Spatial & 3D 118、Info & Services 228），All-in-One Sandbox 启用 Bash + Web Fetch + browser-use 且禁用开放网页搜索；EM 自动判对，非精确匹配由 GPT-5.6-Terra (high) 判定，同时报告总推理成本（USD）。

| 代理 / 模型 | 脚手架 | Overall EM (%) | Overall Judge (%) | Cost (USD) |
|---|---|---|---|---|
| Claude Code · DS-V4.1-Flash | Claude Code | 76.43 | 87.53 | 82.10 |
| Codex · GPT-6.1-Sol | Codex | 71.07 | 86.41 | 353.28 |
| Claude Code · Hy4 | Claude Code | 74.94 | 85.54 | 127.45 |
| Claude Code · MiniMax M3.1 Flash | Claude Code | 65.59 | 82.17 | 117.03 |
| Claude Code · GLM-5.3-FlashX | Claude Code | 69.33 | 81.30 | 191.21 |
| Claude Code · MiMo-V2.6-Pro | Claude Code | 71.82 | 81.17 | 56.38 |
| Codex · GPT-6-Astra | Codex | 67.08 | 80.30 | 1975.25 |
| Codex · GPT-5.6-Sol | Codex | 69.45 | 78.80 | 2474.91 |
| Claude Code · MiMo-V2.6-Flash | Claude Code | 64.46 | 74.81 | 22.73 |
| Claude Code · DeepSeek-V4-Pro | Claude Code | 63.09 | 74.19 | 557.08 |
| Claude Code · Qwen3.8-flash | Claude Code | 62.97 | 74.06 | 41.54 |
| Claude Code · Qwen3.8-max | Claude Code | 64.34 | 73.32 | 349.70 |
| Claude Code · Claude Sonnet 5.5 | Claude Code | 63.72 | 71.82 | 717.43 |
| Claude Code · GLM-5.3 | Claude Code | 60.60 | 70.95 | 949.24 |
| Claude Code · Claude Haiku 5.5 | Claude Code | 51.87 | 64.59 | 247.07 |

DeepSeek-V4.1-Flash（Claude Code）以 87.53% Judge 准确率、76.43% EM 与仅 $82.10 总成本同时领先精度与性价比；GPT-6.1-Sol（Codex）以 86.41% Judge 居次并在 Spatial & 3D 类别以 80.51% EM 拔得头筹；开源新模型 Hy4（85.54%）与 MiniMax M3.1 Flash（82.17%）也均超过多款高价闭源模型。

[arXiv:2612.02456v1](https://arxiv.org/html/2612.02456v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

InSite-Bench 成功剥离了站内多模态取证能力并揭示了成本与脚手架的巨大分歧，但实时第三方网站依赖与未公开评测代码限制了即时复现。

- **边界与混杂**：145 个真实网站属于外部实时页面，页面改版、动态数据更新或反爬限制会造成跨时间漂移；主表 1 未将全部 15 模型统一在单一脚手架下测试（Claude Code vs. Codex），且各模型 API 评测日期与峰值定价口径不同；此外截至 v1 预印本，仅数据集在 Hugging Face 公开，完整评测脚手架代码尚未开源。
- **未覆盖缺口与下一步**：该基准不评估“无预设 URL 的开放搜源”阶段，且允许代理用脚本解析或转录绕过视觉感知，未强制区分纯代码抽取与真实视觉理解；下一步应开源完整沙箱评测脚本、归档关键静态/录屏站点快照并在单一统一脚手架下复测所有主力模型。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.02456v1](https://arxiv.org/html/2612.02456v1) · [Hugging Face Dataset](https://huggingface.co/datasets/John1208/InSite-Bench)
