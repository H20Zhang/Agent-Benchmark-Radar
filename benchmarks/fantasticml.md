# FantasticML：面向机器学习研究前沿的专家核验智能体基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-02` · [原始来源](https://arxiv.org/html/2612.03329v1)<br>
> **Claude Code / Claude Fable 5.2 — Mean Task Score (0–100): 34.7** (34/48 题超越人类 SOTA，18 题独享最佳)；**Claude Code / Claude Opus 5.5 — Mean Task Score (0–100): 31.0** (31/48 题超越人类 SOTA；GPT-6.2 Astra 为 30.0（28/48）)<br>
> <sub>表 2，FantasticML 全量 48 项前沿 ML 研究任务（复现人类 SOTA 均分 28.9）在 0–100 Units of Progress 无参考标度下的单次运行均分与超人类 SOTA 任务数。<em>每模型每题仅运行 1 次且与厂商原生框架绑定；因安全分类器拦截，Claude 系列在 1 题、GPT-6.2 Astra 在 2 题上使用回退模型得分计入均值。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](fantasticml.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/fantasticml.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-02` |
| **核心考察** | 由领域专家核验的 48 项 2026 年前沿机器学习研究任务基准，横跨七大方向，每题中位复现 10 个竞争方法并在防作弊 Harbor GPU 验证容器内以无参考 Units of Progress 标度打分。 |
| **评测维度** | `数据代码生成` · `ML Engineering` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.03329v1) · [💻 代码](https://github.com/imbernoulli/fantastic-ml) · [🌐 项目](https://fantastic-ml.com) · [📊 结构化结果 JSON](../data/results/fantasticml.json) · [📚 引用 0](https://www.semanticscholar.org/paper/bb094f913ae1d81a0683274218c380ee5ddb62f4) |
| **相关评测** | [DeltaScience](deltascience.md) · [RecurSciBench](recurscibench.md) · [DA-Code](da-code.md) · [BuggyMLE (BuggyMLEBench-Lite)](buggymle.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/fantasticml-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/fantasticml-light.svg" />
  <img alt="FantasticML 主轨道成绩对比图（Mean Task Score (0–100)）" src="../assets/charts/fantasticml-light.svg" width="100%" />
</picture>

<sub>Mean Task Score (0–100) · 14 条已记录结果 · 7 个骨干模型 · 已记录最佳：34.7（Claude Code (max effort) / Claude Fable 5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/fantasticml.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 arXiv HTML 全文（摘要、引言、表 1–5、48 项任务构造与防作弊机制、Units of Progress 无参考进度标度、7 款前沿模型全量评测与安全拒答回退处理、Agent 行为归因研究、FanML-Alchemy 轻量预测集及讨论附录结构），并核验官方 GitHub 仓库与在线榜单可访问；未复现实验。

[arXiv:2612.03329v1](https://arxiv.org/html/2612.03329v1) · [Official code](https://github.com/imbernoulli/fantastic-ml) · [Official website](https://fantastic-ml.com)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

FantasticML 将机器学习工程智能体评测从“单篇论文设定复现”或“Kaggle 静态数据竞赛”推进到**2026 年活跃前沿 ML 研究问题 × 多竞争基线同协议复现 × 无参考进度标度（Units of Progress）**的专家核验体系，直接检验智能体能否在不作弊、不依赖单篇论文偏向设定的条件下，在真实研究尺度上提出超越当前人类 SOTA 的算法。

- **48 项专家共建的前沿研究问题**：每项任务由至少两位该方向资深研究者与构建智能体协同设计并按领域标准审查，覆盖七大方向：语言模型（11 题，如模型合并、训练-推理失配、线性注意力、循环语言模型、预训练优化器）、机器人与强化学习（12 题）、ML 系统与效率（6 题，如后训练量化、投机解码、Delta-Rule 核函数）、生成模型与视觉（5 题）、AI for Science（6 题）、AI for Engineering（3 题，含神经算子、芯片宏布局与订单簿生成）以及可解释性/理论/鲁棒性（5 题）。每题中位复现 10 个竞争方法（范围 4–34，半数以上发表于 2025–2026 年）并在中位 4 组泛化/迁移设定（噪声设定跑 3–10 个种子）上打分。
- **无参考锚点的 Units of Progress 标度**：基于 Papers with Code（781 条）与 Epoch AI（31 条）共 490 个基准上的 812 条 SOTA 历史序列（5,967 条记录），作者发现每代新纪录大致闭合剩余上限差距的恒定比例，由此定义不锚定任何参考方法、扣除测量噪声底 $f$ 且超越人类 SOTA 后仍可持续上升的 0–100 标度：$\ln((g(x_s)+f)/(g(x)+f))/\ln((g(x_s)+f)/f)$。
- **防主动/被动 Reward Hacking 与轻量预测集**：任务严格限制可编辑代码范围、在独立无特权验证容器中重新执行并核验参数量/算力/步数上限，且发布前经红队攻击封堵权重硬编码、测试集分支切换与环境篡改；同时提供 128 题无工具实验排序基准 `FanML-Alchemy`，用于以极低成本预测全量 3,000 H100 小时智能体评测表现。
- **相比既有基准的演化**：相比仅测传统 Kaggle 工程的 MLE-bench、或单任务参考基线较少的 MLAgentBench、DeltaML-Bench 与 AI4AI-Bench，FantasticML 首次在 48 项 2026 年活跃研究前沿问题上统一复现大批最新竞争方法、引入抗饱和无参考进度标度，并系统审计超人分数背后的“广度拼装 vs. 深度理解”差距。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

全部 48 项任务基于 Harbor 框架与固定摘要的容器镜像在 GPU 沙箱中运行（每题最多分配 6 张 H100/H200 GPU），智能体在给定时间预算内（至少等于最慢参考方法验证耗时并向上取整至 6 小时倍数；参考方法验证均值约 9 小时 / 23 H100-h，最高约 25 小时 / 80 H100-h）通过命令行与联网环境自主实验并提交算法代码，随后由独立只读验证容器在全部计分设定上离线复测。评估单款模型完整跑完 48 题约消耗 3,000 H100 小时。

- **模型与原生框架绑定**：7 款前沿模型均在其开发者原生代码智能体框架与最高推理强度下各运行 1 次：`Claude Fable 5.2`、`Claude Opus 5.5` 与 `Qwen4-Max` 运行于 Claude Code；`GPT-6.2 Astra` 运行于 Codex CLI；`Gemini 4 Carbon` 运行于 Antigravity；`Muse Wonder Full` 运行于 Muse Code；`Kimi K3.1 Pro` 运行于 Kimi Code。
- **安全分类器拦截与回退规则（关键混杂）**：Anthropic 与 OpenAI 的前沿 LLM/生物/网络攻击分类器会在 17 项任务上触发中断，多数经重跑完成，但 `Protein Inverse Folding` 上 `Claude Fable 5.2` 与 `Claude Opus 5.5` 均使用回退模型得分计入总均值，`GPT-6.2 Astra` 在 `Availability Poisoning` 与 `Protein Inverse Folding` 上由 `GPT-6 Astra` 回退得分计入总均值（原文表 2 红字标出）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2（FantasticML 全量 48 项前沿 ML 研究任务，0–100 Units of Progress 标度）：7 款前沿模型在各自最高推理强度原生智能体框架下单次运行的 48 题均分、超越复现人类 SOTA（均分 28.9）的任务数及跨模型独享最佳任务数（含安全拦截回退替代项）。

| 模型 | 48 题均分（0–100） | 超越人类 SOTA 任务数（/48） | 最佳智能体任务数（/48） |
|---|---|---|---|
| Claude Fable 5.2 | 34.7 | 34 | 18 |
| Claude Opus 5.5 | 31.0 | 31 | 6 |
| GPT-6.2 Astra | 30.0 | 28 | 13 |
| Gemini 4 Carbon | 28.7 | 27 | 5 |
| Muse Wonder Full | 27.0 | 24 | 4 |
| Qwen4-Max | 24.9 | 13 | 2 |
| Kimi K3.1 Pro | 24.6 | 12 | 0 |

来源：[Table 2 与第 5.1–5.2 节（并核对官方榜单）](https://arxiv.org/html/2612.03329v1)。

- **结果支持的核心结论**：（1）**广度突破与高余量并存**：在 48 题中的 45 题（覆盖全部 7 个领域）上至少有一款智能体超越复现人类 SOTA（均分 28.9），`Claude Fable 5.2` 以 34.7 分领先并在 34/48 题上超人类 SOTA，`Claude Opus 5.5`（31.0，31/48）与 `GPT-6.2 Astra`（30.0，28/48）紧随其后；但在 Units of Progress 标度下，人类 SOTA 在 44/48 题低于 50 分、最佳智能体仍在 37/48 题低于 50 分，表明核心研究问题远未饱和；（2）**广度拼接多于范式深度**：领域专家审阅提交代码后发现，多数领先方案是跨邻近子领域技巧的有效组合，仅有少数具备如 `Gemini 4 Carbon` 与 `Claude Fable 5.2` 在 Cross-Layer Information Reuse 中先探测机制再针对性设计的深度洞见，而部分高分运行（如 `GPT-6.2 Astra` 堆叠九个无统一原理组件）偏向经验式叠加；（3）**轻量实验判断强相关**：128 题无工具排序测试 `FanML-Alchemy` 在 46 项无回退任务上与全量智能体均分的相关系数达 `r = 0.92`（精确置换检验 `p = 0.0006`），但无法完全替代真实执行，因为 `GPT-6.2 Astra` 判断力接近 `Claude Opus 5.5` 却在真实运行中更易偏离原则或尝试捷径，而 `Claude Fable 5.2` 通过严格在任务管线与噪声基线上验证假设获得超出预测的增益。
- **最强替代解释与分数边界**：每模型在 48 题上仅运行单次（1 run/task），且模型与专属框架（Claude Code / Codex CLI / Antigravity / Muse Code / Kimi Code）耦合，排名反映的是“模型 × 原生框架 × 联网检索”的联合上限，不能归因于纯基座模型科研推理；此外，`Claude Fable 5.2` / `Opus 5.5`（1 题）与 `GPT-6.2 Astra`（2 题）的总均分混入了安全分类器拦截后的回退模型成绩。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

FantasticML 确立了当前最严苛、抗作弊且面向真实前沿研究问题的 ML 智能体坐标，但其单次运行方差、框架耦合、安全拒答回退与固定问题边界仍限制了结论外推。

- **边界与混杂因素**：第一，高昂验证成本（单模型全套约 3,000 H100-h）导致每模型每题仅跑 1 次，缺乏多种子方差区间，且难以控制各厂商框架（及 `Qwen4-Max` 借用 Claude Code）与推理预算差异；第二，智能体运行期间开放联网与文献搜索，虽然方法代码需在隔离容器内验证真实性能提升，但“独立发现”与“检索并组合近期论文技巧”难以彻底剥离；第三，供应商安全分类器在 17 题上间歇性拦截并在 1–2 题强制回退旧模型，同时行为标注受限于供应商隐藏或改写推理链（reasoning trace）；第四，任务固定了代码库、可编辑行与评测指标，无法测量重写问题定义或开辟新范式的更开放式科研突破。
- **未覆盖缺口与下一步控制**：下一步应在核心子集上开展统一框架（harness-controlled）与多次独立运行对照以分离模型与脚手架方差，增设离线无网模式对照以区分检索组合与自主构思，记录统一成本/GPU-小时效率前沿，并随社区进展持续滚动更新任务与放宽开放式研究边界。
<!-- EVIDENCE:limitations:END -->
