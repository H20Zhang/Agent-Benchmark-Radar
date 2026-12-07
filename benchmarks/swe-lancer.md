# SWE-Lancer：锚定 100 万美元真实自由职业外包价值的全栈工程基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-02-17` · [原始来源](https://arxiv.org/html/2502.12115v4)<br>
> **Claude 3.5 Sonnet (2024-06-20) — IC SWE (Diamond) Pass@1 / Earned: 26.2% ($58k / $236k)** (IC 编码最佳)；**Claude 3.5 Sonnet (2024-06-20) — Full Combined Pass@1 / Earned: 33.7% ($403k / $1M)** (全量综合最佳（Manager 47.0%）)<br>
> <sub>表1，SWE-Lancer Diamond 开源集（237 项 IC SWE 价值 $236.3k + 265 项 SWE Manager 价值 $264.5k）与 Full 完整集（1,488 项价值 $1M），单次尝试 Pass@1（启用 User Tool）。<em>全部任务均来自单一商业仓库 Expensify，且附录表 11 的开源模型（DeepSeek-R1 3.8%、Llama 3.3 70B 4.6%）直接沿用闭源默认脚手架，作者明确提醒可能存在脚手架欠激发。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-lancer.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-lancer.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · ↗ 过渡 (Transition) · `2025-02-17` |
| **核心考察** | 基于 Expensify 全栈仓库 1,488 项真实 Upwork 外包任务（总报酬 100 万美元，开源 Diamond 502 题），通过端到端 Playwright 测试与技术方案评审直接衡量真实经济价值。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `调试与缺陷修复` · `架构重构与审查` · `网页与实时搜索` · `代码与研究仓库` · `执行成功` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2502.12115) · [💻 代码](https://github.com/openai/preparedness/tree/main/project/swelancer) · [📊 结构化结果 JSON](../data/results/swe-lancer.json) · [📚 引用 154](https://www.semanticscholar.org/paper/431b9e03d31a98ed424c5e4b2e3a5e5d570be96b) |
| **相关评测** | [MergeReady-Bench](mergeready-bench.md) · [SWE-GPU-Bench](swe-gpu-bench.md) · [WideSWE](wideswe.md) · [Multi-SWE-bench](multi-swe-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-lancer-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-lancer-light.svg" />
  <img alt="SWE-Lancer 主轨道成绩对比图（IC SWE Diamond Pass@1 (%)）" src="../assets/charts/swe-lancer-light.svg" width="100%" />
</picture>

<sub>IC SWE Diamond Pass@1 (%) · 17 条已记录结果 · 5 个骨干模型 · 已记录最佳：26.2%（SWE-Lancer Scaffold / Claude 3.5 Sonnet） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-lancer.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文 v4 全文（Expensify/Upwork 采集与百名工程师审核流程、Playwright 端到端验收、表 1–11 与第 4 节局限），并核验 OpenAI Preparedness 官方代码库；未复现实验。

[arXiv:2502.12115v4](https://arxiv.org/html/2502.12115v4) · [Official code](https://github.com/openai/preparedness/tree/main/project/swelancer)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

SWE-Lancer 由 OpenAI 发布，首次将软件工程评测的度量单位从抽象题数升级为**真实劳动力市场成交金额（100 万美元）**，并将全栈端到端验收与技术管理决策同时纳入评测对象。

- **1,488 项真实 Upwork 商业任务与百名工程师核验**：任务全部源自上市公司 Expensify 的真实全栈开源应用（JavaScript/TypeScript）在 Upwork 平台公开发布并实际支付报酬的 1,488 项自由职业外包需求，涵盖 764 项独立开发任务（`IC SWE`，总值 `$414,775`，涵盖 15 分钟 Bug 修复至数周级新特性，平均修改 55 行、最多 1,812 行与 39 文件）与 724 项技术经理任务（`SWE Manager`，总值 `$585,225`，在多个真实自由职业者提交的技术方案中评审选出最优方案）。团队组织 100 名专业工程师三审筛选（$5,000 以上高价任务由 10 名资深工程师专项复核），并公开发布了价值 `$500,800` 的 `SWE-Lancer Diamond` 子集（237 项 IC SWE + 265 项 Manager）。
- **Playwright 端到端验收与 `User Tool`**：不同于沿用仓库已有单元测试的 SWE-bench，SWE-Lancer 由专业工程师为每道 IC SWE 任务手工编写并三审验证 **Playwright 浏览器端到端（E2E）测试**，真实模拟用户登录、交易、附件下载等全链路行为；同时为智能体配备本地 `User Tool`（运行 Playwright 复现操作并输出文本轨迹与截图，但不泄露通过与否）。
- **相比前代基准的演化**：SWE-Lancer 首次打通“代码补丁→应用行为 E2E 验收→真实市场定价加权”，并揭示了“写代码实现（IC）”与“评判技术方案（Manager）”两条能力的巨大分化。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SWE-Lancer 在无互联网连接的隔离 Docker 容器中运行（清除 GitHub 远程及未来提交以防作弊），并规定单次尝试（`pass@1`）以贴合真实接单约束。

- **默认脚手架与工具耗时控制**：模型使用统一基础脚手架浏览仓库、编辑文件、执行命令并按需调用 `User Tool`。论文第 3.7 节指出 `User Tool` 单次执行耗时长达 **90–120 秒**，强模型能正确设置超时等待反馈（关闭 `User Tool` 会使 `o1 High` 从 `16.5%` 降至 `13.1%`），而弱模型常因不耐等待直接放弃工具。
- **开源模型脚手架适配警示**：附录 A.15（表 11）在 `DeepSeek-R1` 与 `Llama 3.3 70B` 上直接复用了针对 OpenAI/Anthropic 设计的同一套 Python 块指令脚手架，作者明确提醒两款开源模型在 IC SWE 上的极低得分（`3.8%` / `4.6%`）很大程度受限于指令格式失配与脚手架欠激发。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 1 与附录表 11：SWE-Lancer Diamond 开源集（237 项 IC SWE 价值 $236.3k，启用 User Tool；265 项 SWE Manager 价值 $264.5k）的单次尝试 Pass@1（%）与实得报酬率（%）。

| 模型 | IC SWE Pass@1（%） | IC 报酬率（%） | Manager Pass@1（%） | Diamond 综合报酬率（%） |
|---|---|---|---|---|
| Claude 3.5 Sonnet | 26.2 | 24.5 | 44.9 | 41.5 |
| o1 (High) | 16.5 | 12.1 | 41.5 | 33.1 |
| GPT-4o | 8.0 | 6.0 | 37.0 | 27.7 |
| Llama 3.3 70B | 4.6 | 1.9 | 40.4 | 24.8 |
| DeepSeek-R1 | 3.8 | 1.6 | 40.4 | 24.8 |

来源：[Table 1 & Appendix Table 11 (SWE-Lancer Diamond, Pass@1)](https://arxiv.org/html/2502.12115v4)。

- **IC 编码全线低于 30%，远离百万美元目标**：在公开 `IC SWE (Diamond)`（237 题，`$236k`）上，表现最强的 `Claude 3.5 Sonnet` 也仅解决 `26.2%`（赚取 `$58k`，报酬率 `24.5%`），领先 `o1 (High)`（`16.5%`、`$29k`、`12.1%`）近 10 个百分点；`GPT-4o` 仅得 `8.0%`（`$14k`）。按任务性质分解（表 3），`Claude 3.5 Sonnet` 在 Bug 修复达 `28.4%`，但在新特性开发上骤降至 `14.3%`（`o1` 仅 `4.8%`，`GPT-4o` `0.0%`）。在完整 1,488 题 `$1M` 池中，`Claude 3.5 Sonnet` 综合仅赚得 `$403k`（`33.7%`），且其中 `$314k` 来自管理评审而非直接编码（IC Full 仅 `$89k / $415k`，`21.1%`）。
- **“会评审却写不对”的能力剪刀差**：所有模型在 `SWE Manager` 方案选择上的通过率均接近甚至数倍于 `IC SWE`（如 `Claude 3.5 Sonnet` `44.9%` vs `26.2%`，`o1 High` `41.5%` vs `16.5%`，`DeepSeek-R1` 更是 `40.4%` vs `3.8%`），说明大模型已具备相当的架构鉴别与代码定位速度，但往往无法彻底定位跨组件根因从而交付完整端到端修复。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

SWE-Lancer 首次把 SWE 能力映射到真实外包报酬，但受单一仓库结构与自由职业任务分布制约，不宜将报酬率线性外推为全行业软件工程师替代率。

- **边界与混杂因素**：第一，1,488 项任务全部来自单一商业仓库 Expensify，约 75% 为客户端应用逻辑与 UI/UX，基础设施/DevOps 占比不足 0.5%（表 6）；第二，任务以纯文本形式输入，剥离了真实 Upwork Issue 常附带的屏幕录屏，且模型无法像人类外包者那样向客户追问澄清；第三，Expensify 历史 Issue（2023–2024）公开托管于 GitHub，虽表 4 截断前后分析未见明显污染红利，但对 2025–2026 新模型仍需严格断网与防泄漏审计；第四，单次 `pass@1` 存在运行方差且开源模型受默认脚手架掣肘。
- **未覆盖缺口与下一坐标**：突破单一仓库与缺乏基础设施任务的局限，直接指向多公司商业私有仓库的 SWE-bench Pro、跨语言多仓库的 Multi-SWE-bench，以及专注真实 Linux 系统配置与 DevOps 的 Terminal-Bench。
<!-- EVIDENCE:limitations:END -->
