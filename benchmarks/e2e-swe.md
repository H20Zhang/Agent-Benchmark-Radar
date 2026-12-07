# E2E-SWE 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-09-29` · [原始来源](https://arxiv.org/html/2609.38335v1)<br>
> **Simple ReAct + Claude Opus 5 (xhigh) — Pass@1 (186 tasks, 4 runs): 67.7%** (25 题触发 >50% 12-gram 包含度；Claude Fable 5 为 65.3%（30 题）)；**Simple ReAct + GPT-5.6 Sol (max) — Pass@1 (186 tasks, 4 runs): 61.2%** (0 题触发 >50% 12-gram 包含度，且仅消耗 92.6k 输出 token)<br>
> <sub>表 2，186 项跨 11 语言从零构建完整仓库任务（统一极简 ReAct 智能体、4 轮独立运行）Pass@1（%）。<em>表 3 12-gram 审计显示 Anthropic 旗舰在 24–30 题上存在 >50% 参考代码包含，而 OpenAI/Meta/Google/Zhipu 为 0 题。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](e2e-swe.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/e2e-swe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-09-29` |
| **核心考察** | Meta FAIR 推出的 11 语言 186 项离线从零构建完整软件仓库基准（中位数 7,360 行代码、仅 2.2% 缺陷率），附 12-gram 代码包含度污染审计。 |
| **评测维度** | `代码生成与算法` · `仓库级工程与特性` · `多语言代码工程` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.38335v1) · [💻 代码](https://github.com/facebookresearch/E2E-SWE) · [📊 结构化结果 JSON](../data/results/e2e-swe.json) · [📚 引用 1](https://www.semanticscholar.org/paper/bd9f959eeb018277b91227f79f00bd0b3a0cca44) |
| **相关评测** | [NL2Repo-Pro](nl2repo-pro.md) · [LSCBench](lscbench.md) · [SWE-bench Pro](swe-bench-pro.md) · [SWE Refactor Bench](swe-refactor-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/e2e-swe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/e2e-swe-light.svg" />
  <img alt="E2E-SWE 主轨道成绩对比图（Pass@1 (%)）" src="../assets/charts/e2e-swe-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 26 条已记录结果 · 13 个骨干模型 · 已记录最佳：67.7%（Simple ReAct (xhigh) / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/e2e-swe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2609.38335v1 摘要、Meta FAIR 11 种编程语言 13 大功能类别 186 项从零构建全仓任务设计与 Harbor 离线洁净容器重评分架构、静态+轨迹审计将影响结果的任务缺陷压降至 2.2%、表 2 13 款旗舰模型 4 轮平均 Pass@1、表 3 12-gram 代码包含度污染审计、表 4 NL2Repo-Bench 104 题横向对照及局限），并核验官方 GitHub 仓库在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2609.38335v1`）：[arXiv HTML](https://arxiv.org/html/2609.38335v1) / [arXiv Abstract](https://arxiv.org/abs/2609.38335v1)
  - 官方任务与 Harbor 评测代码（`Official code`）：[GitHub facebookresearch/E2E-SWE](https://github.com/facebookresearch/E2E-SWE)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
E2E-SWE（Meta FAIR）的测量对象是**依据长篇自然语言软件规格说明书，在完全空白的离线工作区内从零构建一整个可编译、可安装、通过全部隐藏测试套件的真实软件仓库**。相比在既有代码上局部修补的 SWE-bench / [SWE-Bench Pro V2](swe-bench-pro-v2.md) 或只做单特性剥离的 [FeatureBench](featurebench.md)，E2E-SWE 将智能体置于完整的“绿地（greenfield）系统架构与实现”压力下：基准覆盖 **11 种编程语言与 13 大功能类别**的 **186 个真实仓库任务**，参考仓库中位数规模高达 **7,360 行代码、46 个源文件、38 条隐藏行为测试与 16.9K 字符规格说明书**。

尤为可贵的是 Meta FAIR 在评测卫生与污染透明化上设立的新标杆：(1) 经过静态审核与轨迹抽检双轮治理，将真正会翻转评分结果的任务/测试缺陷率严格压低至 **2.2%**；(2) 所有评测使用 **Harbor 离线空目录 + `setup.sh` 洁净容器重评分**；(3) **首次系统披露 12-gram 代码包含度（Code Containment）审计（表 3）**，直接定量揭示了哪些旗舰模型的“从零重写”实则夹杂了高度雷同的参考仓库记忆背诵！
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **极简统一脚手架**：全部 13 款 2026 前沿模型共享同一套极简 ReAct 终端智能体（无专有 CLI 技巧加持）、4 小时单题时间上限，并独立运行 **4 轮聚合计算 `Pass@1 (%)`**，保证完全公平的骨干模型横向对照（仅 `Claude Fable 5` 因 `xhigh` 频繁触及 128K 输出上限改用 `high` 档）。
- **外部跨基准对照（表 4）**：作者在同一套极简 ReAct 框架下同步评测了 104 题 `NL2Repo-Bench`，验证两套绿地建仓基准的排序一致性，同时展示 `NL2Repo-Bench` 仅 7.7%–22.1% 的极低绝对分与 E2E-SWE 11.7%–67.7% 的清晰梯度分层。
- **结构化结果轨道划分**：`data/results/e2e-swe.json` 主轨道收录表 2 全部 13 款前沿模型在 E2E-SWE 186 题上的 4 轮聚合 `Pass@1 (%)`；并将作者在同一极简脚手架下同步测得的表 4 `NL2Repo-Bench (104 tasks)` 对照结果独立保存于辅助轨道，供方法学跨基准参照。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2609.38335v1](https://arxiv.org/html/2609.38335v1)，表 2（E2E-SWE 186 题主结果）、表 3（推理分布与 12-gram 污染审计）与表 4（NL2Repo-Bench 对照）。
- 实验条件：表2 与表3（arXiv:2609.38335v1，186 项跨 11 语言从零构建完整软件仓库任务，中位数 7,360 LoC / 46 文件 / 38 隐藏测试 / 16.9K 字符规格，统一极简 ReAct 智能体、4 小时离线空工作区预算、4 轮独立运行聚合）：13 款 2026 前沿模型的主指标 Pass@1（%）、平均交互轮次、平均输出 Token（k）及 12-gram 代码包含度超 50% 的任务数（>50% count）。

| 模型（推理档位） | Pass@1 (%) | 平均轮次 | 输出 Token (k) | 12-gram >50% 题数 |
| --- | ---: | ---: | ---: | ---: |
| `Claude Opus 5 (xhigh)` | 67.7% | 120.2 | 263.2 | 25 |
| `Claude Fable 5 (high)` | 65.3% | 56.3 | 175.1 | 30 |
| `GPT-5.6 Sol (max)` | 61.2% | 67.7 | 92.6 | 0 |
| `Claude Opus 4.8 (xhigh)` | 51.9% | 87.6 | 208.5 | 24 |
| `GPT-5.6 Terra (max)` | 51.8% | 71.9 | 116.7 | 0 |
| `GPT-5.5 (xhigh)` | 46.1% | 59.5 | 117.9 | 0 |
| `Muse Spark 1.3 (max)` | 45.2% | 98.1 | 157.0 | 0 |
| `Claude Sonnet 5 (xhigh)` | 43.1% | 176.6 | 231.0 | 2 |
| `Kimi K3 (high)` | 42.3% | 94.9 | 170.6 | 4 |
| `Gemini 3.8 Flash (high)` | 36.7% | 141.2 | 165.8 | 0 |
| `Claude Opus 4.6 (high)` | 22.6% | 219.6 | 120.4 | 0 |
| `GLM-5.2 (high)` | 22.2% | 137.7 | 191.4 | 0 |
| `Gemini 3.6 Flash (high)` | 11.7% | 85.1 | 114.5 | 0 |

核心实证发现与污染警示：
1. **从零构建完整 7K-LoC 仓库已达 67.7%，但距饱和仍有 32+ pp 空间**：`Claude Opus 5 (xhigh)` 以 **67.7%** 领先，`Claude Fable 5 (high)` 达 **65.3%**，`GPT-5.6 Sol (max)` 以极省的 92.6k 输出 token 拿到 **61.2%**；次梯队为 `Claude Opus 4.8`（51.9%）与 `GPT-5.6 Terra`（51.8%），`GPT-5.5`（46.1%）、`Muse Spark 1.3`（45.2%）、`Claude Sonnet 5`（43.1%）与开源权重第一 `Kimi K3`（**42.3%**）构成中坚，跨代进步跨度高达 56 pp（对比 `Gemini 3.6 Flash` 11.7%）。
2. **12-gram 污染审计揭示惊人记忆分化（表 3）**：在 186 题中，**`Claude Fable 5` 有 30 题（13 题 >75%）、`Claude Opus 5` 有 25 题（10 题 >75%）、`Claude Opus 4.8` 有 24 题（8 题 >75%）** 触发了 >50% 的 12-gram 参考代码逐字包含，峰值达 97.8%–98.5%！`Kimi K3` 有 4 题超 50%；而 **`GPT-5.6 Sol`、`GPT-5.6 Terra`、`GPT-5.5`、`Muse Spark 1.3`、`Gemini 3.8 Flash` 与 `GLM-5.2` 全部为 0 题超 50%**（最高仅 11%–30%）。这意味着榜单前两名与 `GPT-5.6 Sol` 之间 4–6.5 pp 的领先优势中，存在可观的公开开源仓库记忆红利。
3. **推理结构分化**：`Claude Fable 5` 与 `Kimi K3` 呈现高度集中的前期大规划（单步峰值思考占总推理 52.2% / 55.9%，出现在第 2–3 轮），而 `GPT-5.6 Sol` 仅用 47.9k 总推理 token（不到 `Opus 5` 180.1k 的 1/3）即实现 61.2% 无高污染通过率。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：E2E-SWE 在极简统一 ReAct 脚手架下高精度衡量了“按 16.9K 字符详尽规格从零构建单仓库开源工具”的能力，但**不能**代表模糊真实产品需求下的架构权衡，也**不能**把受 12-gram 记忆影响的分数直接等同于纯净泛化能力。
- **主要混杂因素**：(1) **非对称开源仓库记忆污染**——表 3 实证 13–30 题上 Anthropic 家族与 Kimi K3 出现 >50%–98% 12-gram 代码复现，而 OpenAI/Meta/Google/Zhipu 为 0 题，直接混杂顶部排名解读；(2) `Claude Fable 5` 受限于 128K 输出截断而使用 `high` 而非 `xhigh`；(3) 16.9K 字符规格说明书由参考仓库反推生成，较真实绿地需求更详尽且隐含接口结构；(4) 2.2% 残余缺陷率虽极低但仍设下约 97.8% 软上限。
- **还没有覆盖与下一步控制**：Meta FAIR 公开 12-gram 审计极具示范价值——下一步应发布严格隔离的“零高包含度（clean subset）”或完全私有原创参考仓库切分，并结合 [TestSuiteBench](testsuitebench.md) 评估智能体是否不仅能写实现、也能为规格写出高杀伤力的验证测试套件。
<!-- EVIDENCE:limitations:END -->
