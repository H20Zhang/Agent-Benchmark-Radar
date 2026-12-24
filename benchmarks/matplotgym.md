# matplotgym

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-05` · [原始来源](https://arxiv.org/html/2612.08586v1)<br>
> **Plain-text sandbox agent / GPT-6 Astra — Mean Figure Score (0–100): 58.0** (学科等权 57.0；可靠解出 26/668 题（3.9%）)；**Plain-text sandbox agent / Claude Opus 5 — Mean Figure Score (0–100): 56.5** (次佳（Sonnet 5 为 56.1 且可靠解出最高 34/668 题即 5.1%）)<br>
> <sub>表 5：matplotgym 全量 668 项科学图复现任务（每题 3 次尝试）在 6 项确定性程序化检查下的 0–100 均分与 3/3 ≥95 可靠解出题数。<em>Physics 与 ML 合计占 60%，开源权重在 bf16/fp8 服务栈间分差达 9.1 分，且预印本尚未附公开代码与数据仓库链接。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](matplotgym.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/matplotgym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-05` |
| **核心考察** | 从 11 个科学领域 265 篇已发表论文的原始数据与绘图脚本提炼的 668 项科学图复现基准，采用 6 项确定性程序化检查（无 VLM 裁判），最强模型均分仅 58.0/100 且稳定复现率 ≤5.1%。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `数据理解与探索` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.08586v1) · [📊 结构化结果 JSON](../data/results/matplotgym.json) · [📚 引用 0](https://www.semanticscholar.org/paper/4ec6c50b7c56e949730e53988ce91b8e7f1f8164) |
| **相关评测** | [AI4Sci-Bench](ai4sci-bench.md) · [FDABench2](fdabench2.md) · [KramaBench](kramabench.md) · [Dream-Folding-Bench](dream-folding-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/matplotgym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/matplotgym-light.svg" />
  <img alt="matplotgym 主轨道成绩对比图（Mean Figure Score (0–100)）" src="../assets/charts/matplotgym-light.svg" width="100%" />
</picture>

<sub>Mean Figure Score (0–100) · 18 条已记录结果 · 9 个骨干模型 · 已记录最佳：58（Plain-text sandbox agent / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/matplotgym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 9 节与附录表格（含表 1 六项分析/视觉决策权重、表 3 三种 VLM 裁判对比、表 4 八项效度门禁、表 5 九款模型 668 题主结果、表 6 失分归因与表 7–8 十一学科细表及讨论局限）；原文未公开独立代码仓库链接，未独立复现实验。

[arXiv:2612.08586v1](https://arxiv.org/html/2612.08586v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

matplotgym 以**从科研原始数据与科学论断出发独立构图并编写可执行可视化代码**为测量对象，专门剥离单纯的绘图语法熟练度，转而考察模型是否真正理解数据筛选、聚合统计、视觉编码与面板对比决策。

- **测量对象与筛选管线**：作者从超过 70,000 篇带代码仓库的 arXiv 与 PubMed Central 论文出发，经过宽松开源许可门禁（MIT/Apache/BSD/CC0）、可执行绘图脚本筛选、懒人基准下限门禁、无答案泄露静态扫描与神谕可解门禁（仅约 1% 候选论文通过），最终精选出 265 篇论文、11 个科学领域的 **668 项图复现任务**。模型仅接收原始数据文件与论文中该图支撑的科学论断（不给原图、不给绘图脚本），在沙箱内编写并运行 Python 绘图代码。评分完全确定且无任何模型裁判参与：重跑提交脚本后，按六项加权程序化检查打 0–100 分——**D1 数据选择（0.37）**、**D2 视觉编码（0.21）**、**D3 统计叠加层（0.15）**、**D4 面板结构（0.10）**、**D5 坐标轴变换（0.10）**与**D6 系列覆盖（0.07）**，完全忽略配色、字体、图例位置等外观样式。
- **相比既有基准**：相比仅测单步库调用的 [DS-1000](ds-1000.md)、以通用数据分析为主的 [DA-Code](da-code.md) 以及依赖视觉语言模型审美打分的图表评测（表 3 证实无参考 VLM 裁判 AUC 仅 0.57–0.62，给程序化得分 <25 的错误图打满分比例高达 62%），matplotgym 首次以作者真实发表代码与数据作为确定性程序化真值，直接定位“选错数据子集或聚合口径”这一核心科学数据分析短板。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

matplotgym 在统一纯文本沙箱交互协议下对 9 款闭源与开源权重模型执行全量 668 题 × 3 次尝试（共计 18,036 次打分回合），并进行了作者回访效度核验与严格防作弊审计。

- **评测协议与防作弊控制**：9 款模型（5 款闭源 `GPT-6 Astra`、`Claude Opus 5`、`Claude Sonnet 5`、`GPT-5.5`、`GPT-5.1`、`Claude Haiku 4.5`——共 6 款闭源及 3 款开源权重 `gpt-oss-120b`、`Qwen3.8-27B`、`Gemma 4 31B`）全部采用相同纯文本交互协议，托管模型走厂商 API、开源模型走 OpenRouter。评测仅对提交代码在独立事后环境中重跑打分，避免伪造静态图片或篡改 matplotlib（首版 171 题 6,147 回合全量审计零泄露、5,983 份可读脚本零篡改）。每题汇报全集均分（Mean ± SE）、十一学科等权均分（Bal.）、**严格解出题数（Solved：3 次尝试全部 ≥95 分，避免 best-of-3 奖励高方差模型）**与三轮总 API 成本下界。
- **作者效度校验**：原文邀请原论文作者复核 15 条论断与评分权重（13/15 确认，2 条过强表述已修订，权重排序与作者错误严重度判断完全一致），并发现非原作者专家互相打分一致性极低（Cohen κ ≈ 0.04），证明以原作者发表决策作参考是最具辩护力的方案。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表5：matplotgym 全量 668 项科学图复现任务（265 篇论文、11 个科学领域，每题 3 次尝试，共 18,036 回合）上 9 款模型的 0–100 确定性均分（Mean ± SE）、学科等权均分（Bal.）、三次全达 ≥95 分的可靠解出题数（Solved）及三轮单题 API 成本下界（USD）。

| 模型 | 均分 (Mean ± SE) | 学科等权均分 | 可靠解出题数 (Solved) | 三轮单题成本 |
|---|---|---|---|---|
| GPT-6 Astra | 58.0 ± 0.9 | 57.0 | 26 | $0.519 |
| Claude Opus 5 | 56.5 ± 0.7 | 56.2 | 1 | $0.435 |
| Claude Sonnet 5 | 56.1 ± 1.0 | 54.6 | 34 | $0.118 |
| GPT-5.5 | 55.9 ± 0.8 | 54.1 | 4 | $0.392 |
| GPT-5.1 | 51.3 ± 0.9 | 49.0 | 22 | $0.075 |
| gpt-oss-120b | 50.7 ± 1.0 | 48.3 | 27 | $0.008 |
| Qwen3.8-27B | 49.3 ± 1.0 | 45.9 | 12 | $0.042 |
| Gemma 4 31B | 44.1 ± 1.1 | 41.8 | 27 | $0.009 |
| Claude Haiku 4.5 | 31.8 ± 0.9 | 30.2 | 9 | $0.441 |

matplotgym 的得分分布揭示了当前前沿模型在科学数据表征上的显著天花板：头名 `GPT-6 Astra` 全集均分仅 **58.0 ± 0.9**（学科等权 57.0），紧随其后的 `Claude Opus 5`（56.5）、`Claude Sonnet 5`（56.1）与 `GPT-5.5`（55.9）紧密咬合，在所有 11 个单独学科中头名与次名均未达统计显著差异（p > 0.05，表 7）。更严峻的是，没有任何一款模型能在超过 **5.1%** 的任务上实现三次全达 ≥95 分的稳定复现（`Claude Sonnet 5` 最多仅 34/668 题，`GPT-6 Astra` 26 题，而 `Claude Opus 5` 均分虽居第 2 但因跨次方差或边界扣分仅 1 题三次全过 95）。开源权重模型表现亮眼，`gpt-oss-120b`（50.7，成本 $0.008/题）以约 1/65 的成本追平 `GPT-5.1`（51.3）。跨 18,036 回合的失分拆解（表 6）指出：**43% 的全部失分来自 D1 数据选择（选错行、过滤条件或聚合方式）**，21% 来自脚本崩溃或未产出图（2,218 回合），14% 来自 D2 图表编码错误——证明即使把科学结论直接告诉模型，模型依然缺乏从原始数据中提炼对应统计证据的扎实能力。

[arXiv:2612.08586v1](https://arxiv.org/html/2612.08586v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

matplotgym 以 100% 确定性程序化评分回避了 VLM 裁判偏置，但单一参考构图假设、学科严重偏斜、构建模型同源性及推理服务栈敏感性均对绝对分数造成混杂。

- **边界与混杂**：每题仅以原作者单一发表图为真值，虽不评判外观并给相近编码部分分，但合理但布局不同的多面板科学图仍会扣分；领域分布严重倾斜，Physics（203 题）与 ML & systems（203 题）合计占 60%，而临床信息学与医学影像各仅 8 题不足以独立排序；任务筛选与神谕测试本身使用了 `Claude Sonnet 5` 与 `Claude Opus 5`（两者同时在评测榜中），虽仅按方差与可解性筛选但无法完全排除选择偏置；此外作者实测同一开源权重在本地 bf16 vLLM 与网关 fp8 之间分差高达 **9.1 分**（大于前四名总差距），且推理模型隐藏思维词元未计入成本下界；同时预印本尚未附公开数据/代码下载仓库链接，且未纳入 Gemini 家族与最新 `GPT-6.2`/`Claude 5.2` 代际模型。
- **未覆盖缺口与下一步**：基准要求模型在已知论断下作图，尚未测“无预设论断的探索性数据发现作图”、多参考等价可视化集合评分，以及 R/ggplot2/交互式可视化生态；下一步控制应公开发布评测集与评分器代码、固定开源模型推理精度栈、补齐 Gemini 及最新前沿模型，并支持区分核心拟合曲线与辅助参考线的细粒度叠加层评分。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.08586v1](https://arxiv.org/html/2612.08586v1)
