# SWE-bench Multimodal：前端视觉软件仓库的多模态 Issue 修复基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-10-04` · [原始来源](https://arxiv.org/html/2410.03859v1)<br>
> **SWE-agent M + GPT-4o — % Resolved (Test 517): 12.2%** (表3并列最佳（$2.94/题）)；**SWE-agent Base + Claude 3.5 Sonnet — % Resolved (Test 517): 12.2%** (表3并列最佳（$1.52/题）)<br>
> <sub>表3，517 道 SWE-bench Multimodal 测试实例，对比 SWE-agent（Base/JS/M）、Agentless JS 与 RAG 在 GPT-4o 和 Claude 3.5 Sonnet 上的解决率与单题成本。<em>原论文测试时前沿视觉语言模型与 JS 工具链均较弱，SWE-agent M 增加浏览器截图工具后未显著超越纯文本 Base（12.2% vs 12.2%）；后续专用视觉修复系统已提升至 35.98%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-bench-multimodal.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-bench-multimodal.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · ↗ 过渡 (Transition) · `2024-10-04` |
| **核心考察** | 面向 17 个前端 JavaScript/TypeScript 视觉软件仓库的 619 个含图 GitHub Issue（测试集 517 题），检验多模态代码智能体跨语言与视觉缺陷定位修复能力。 |
| **评测维度** | `Issue 修复与补丁` · `调试与缺陷修复` · `多语言代码工程` · `代码与研究仓库` · `多模态与 GUI` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2410.03859) · [💻 代码](https://github.com/SWE-bench/SWE-bench) · [📦 数据](https://huggingface.co/datasets/SWE-bench/SWE-bench_Multimodal) · [🏆 榜单](https://www.swebench.com/) · [📊 结构化结果 JSON](../data/results/swe-bench-multimodal.json) · [📚 引用 284](https://www.semanticscholar.org/paper/1d59c7a29723aa56271ff0252b79fb378655cf21) |
| **相关评测** | [SWE-bench Multilingual](swe-bench-multilingual.md) · [PatchBench](patchbench.md) · [SWE-bench-Live](swe-bench-live.md) · [SWE-Bench Pro V2](swe-bench-pro-v2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-multimodal-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-multimodal-light.svg" />
  <img alt="SWE-bench Multimodal 主轨道成绩对比图（% Resolved）" src="../assets/charts/swe-bench-multimodal-light.svg" width="100%" />
</picture>

<sub>% Resolved · 15 条已记录结果 · 7 个骨干模型 · 已记录最佳：35.98%（Codefuse_Pycfuse_SVR / o3） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-bench-multimodal.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文全文（17 个 JS 仓库采集流水线、图像必要性人工验证、表 1–16 与附录 E 局限），并核验官方 swebench.com Multimodal 实时榜单 JSON；未复现实验。

[arXiv:2410.03859v1](https://arxiv.org/html/2410.03859v1) · [Official code](https://github.com/SWE-bench/SWE-bench) · [Official Multimodal Leaderboard](https://www.swebench.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

SWE-bench Multimodal（SWE-bench M）直击原始 SWE-bench“纯 Python + 纯文本”的双重盲区，将仓库级软件工程评测首次延伸至**含视觉资产的前端 JavaScript/TypeScript 多文件类型生态**。

- **17 个用户态前端仓库与多模态筛选**：团队从 17 个主流视觉与前端开源项目（涵盖 IBM Carbon、Google Lighthouse、OpenLayers、Chart.js、p5.js、Prettier、Highlight.js、Quarto、Scratch GUI、WordPress Calypso 等）爬取 134,866 条 PR，经转换、执行验证、稳定性（flakiness）过滤与人工筛查，沉淀出 619 个含嵌入式图片/截图的实例（12 个测试仓库共 517 题，5 个开发仓库共 100 题）。与原始 SWE-bench 不同，28% 的参考补丁需同时修改两种及以上文件类型（JS、TS、JSX、SCSS、HTML、CSS），且包含英/中文混合 Issue。
- **视觉必要性验证与前端工具链**：作者对 100 题抽样进行三人难度与图像必要性标注（Fleiss' kappa = 0.78），并在附录表 14 中扩展 Chrome 网页预览与截图工具（`open_webpage`、`screenshot`、`open_image`），验证智能体能否结合视觉呈现定位 UI/渲染缺陷。
- **相比前代基准的演化**：当 SWE-bench Lite 解决率在 2024 年升至 43% 时，论文第 3.1 节揭露大量主流 SWE 脚手架（Agentless、AutoCodeRover、Moatless）硬编码了 Python AST 符号解析而根本无法直接迁移到 JS 生态，从而开启了“多语言 + 多模态”软件工程泛化评测的过渡阶段。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SWE-bench Multimodal 的评测结合了视觉输入与真实 JS 测试框架，不同系统的多模态接入策略差异显著。

- **原论文五套基线与图像消融**：论文表 3 在 517 道测试集上对比了 `SWE-agent`（Base、JS 适配、M 多模态浏览器工具）、`Agentless JS` 与 `RAG` 搭配 `GPT-4o (2024-08-06)` 和 `Claude 3.5 Sonnet (2024-06-20)`，并同时报告 `% Resolved` 与单题平均 API 成本（`$0.15–$3.11`）。表 4–6 在开发集上通过“提供 vs 屏蔽图片”对照实验验证视觉信号贡献。
- **实时榜单协议**：`swebench.com` Multimodal 榜单固定 517 道公开测试题、单次尝试（`Attempts = 1`），多数领先提交已通过官方轨迹复核（`checked = True`），但各系统在是否启用浏览器实时渲染复现（如 GUIRepair、OpenHands-Versa）及底层视觉语言模型上不尽相同。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 swebench.com Multimodal 榜单，517 道跨 12 个前端 JavaScript 仓库的多模态测试实例（单次尝试）；原论文表 3（12.2% 基线）与有无图像消融（表 4–6）在正文对照分析。

| 系统 / 模型 | 测试集解决率（%） | 官方复核 | 日期 |
|---|---|---|---|
| GUIRepair + o3 | 35.98 | Yes | 2025-07-01 |
| Codefuse_Pycfuse_SVR + o3 | 35.98 | Yes | 2025-11-17 |
| Refact.ai Agent + Claude 4 Sonnet | 35.59 | — | 2025-06-11 |
| OpenHands-Versa + Claude 4 Sonnet | 34.43 | Yes | 2025-05-28 |
| GUIRepair + o4-mini | 33.85 | Yes | 2025-05-31 |
| OpenHands-Versa + Claude 3.7 Sonnet | 31.33 | Yes | 2025-05-09 |
| GUIRepair + GPT-4.1 | 31.14 | Yes | 2025-05-31 |
| GUIRepair + GPT-4o | 30.37 | Yes | 2025-05-31 |
| Agentless Lite + Claude 3.5 Sonnet | 25.34 | Yes | 2025-02-26 |
| SWE-agent Multimodal + GPT-4o | 12.19 | Yes | 2024-10-06 |

来源：[swebench.com Multimodal Leaderboard (leaderboards.json, n=517 test tasks)](https://www.swebench.com/)。

- **从 12.2% 翻三倍至 35.98%，但仍是未解前沿（<50%）**：2024 年 10 月原论文表 3 中，最高分仅 `12.2%`（`SWE-agent M + GPT-4o` `$2.94`/题与 `SWE-agent Base + Claude 3.5 Sonnet` `$1.52`/题并列），无交互的 `Agentless JS`（`3.1%–6.2%`）与 `RAG`（`5.0%–6.0%`）近乎失效。引入面向视觉/前端的专用修复脚手架与强推理视觉模型后，官方榜单升至 `35.98%`（`GUIRepair + o3` 与 `Codefuse_Pycfuse_SVR + o3` 并列），`Refact.ai + Claude 4 Sonnet`（`35.59%`）与 `OpenHands-Versa + Claude 4 Sonnet`（`34.43%`）紧随其后；对比 `GUIRepair + GPT-4o`（`30.37%`）相对原论文 `SWE-agent M + GPT-4o`（`12.19%`）高达 `+18.18 pp` 的同模型增益，可见多模态前端脚手架设计带来决定性突破。
- **视觉信息的因果增益与局限**：原论文表 4–6 显示在开发集上向 `SWE-agent JS + Claude 3.5 Sonnet` 提供图片可将解决率从 `13.0%` 提至 `16.0%`，在人工标注“图像必需”子集上更是从 `8.8%` 翻倍至 `17.6%`（而在非必需子集上附加图片反而从 `22.2%` 降至 `11.1%`），揭示多余视觉上下文亦可能分散代码定位注意力。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

SWE-bench Multimodal 证实当前智能体在视觉前端工程上仍远未成熟（上限 35.98%），但评测本身仍局限于 JavaScript 单元测试验证。

- **边界与混杂因素**：第一，全部 17 个仓库均为 JavaScript/Web 生态，未覆盖移动端（iOS/Android）、桌面 GUI（C++/Rust）或数据可视化 Python 视觉故障；第二，所有任务仍仅通过仓库既有自动化单元测试判定对错，无法直接检验渲染像素、布局美观性或动画交互（而许多真实前端 Bug 缺乏像素级单元测试）；第三，榜单最新提交多停留在 2025 年中后期（o3/Claude 4 Sonnet 一代），尚未覆盖 2026 年最新原生多模态旗舰模型。
- **未覆盖缺口与下一坐标**：多模态软件工程的下一步一方面需扩展至跨语言真实仓库（SWE-bench Multilingual、Multi-SWE-bench），另一方面需结合端到端浏览器 Playwright 交互验收（如 SWE-Lancer 的全栈 E2E 测试与 Web/OS GUI 智能体基准）。
<!-- EVIDENCE:limitations:END -->
