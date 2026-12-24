# DRM-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-02` · [原始来源](https://arxiv.org/html/2612.03740v1)<br>
> **DUNE · Qwen-Flash — DerivedUpdate Accuracy (%): 73.6%** (衍生更新最佳（SourceUpdate 84.8%，Avg J 69.2%）)；**A-MEM · Qwen-Flash — DerivedUpdate Accuracy (%): 61.4%** (既有记忆系统衍生更新最佳（Avg J 74.5% 最高）)<br>
> <sub>表3：DRM-Bench 3,200 场景（SE/EP/Tool 三轨等权宏平均），9 套系统共享 Qwen-Flash 骨干、top-10 检索与 GLM-5.3 独立裁判。<em>arXiv v1 尚未提供公开代码/数据链接，仅在单一骨干 Qwen-Flash 与单一裁判 GLM-5.3 上评测两轮合成场景。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](drm-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/drm-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-02` |
| **核心考察** | 通过 3,200 个两会话回写场景（语义 2,400 / 情景 400 / 程序工具 400），类比数据库物化视图增量维护，评测底层源事实变化后记忆系统同步更新衍生结论的能力。 |
| **评测维度** | `状态更新` · `结构化记忆` · `生命周期完整性` · `对话与长期历史` · `文档与语料库` · `离线执行轨迹` · `回答质量` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.03740v1) · [📊 结构化结果 JSON](../data/results/drm-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/a81033447e0f3847e6312791f720aa0b9a2a7be7) |
| **相关评测** | [CoMem](comem.md) · [Revision-Ready Memory](revision-ready-memory.md) · [Beyond Recall](beyond-recall.md) · [HEAMS](heams.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/drm-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/drm-bench-light.svg" />
  <img alt="DRM-Bench 主轨道成绩对比图（DerivedUpdate Accuracy (%)）" src="../assets/charts/drm-bench-light.svg" width="100%" />
</picture>

<sub>DerivedUpdate Accuracy (%) · 27 条已记录结果 · 1 个骨干模型 · 已记录最佳：73.6%（DUNE / Qwen-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/drm-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节衍生记忆维护定义、DRM-Bench 三轨构建与审计（表 1）、图标注一致性（表 2）、主结果（表 3）及多轮/信念修订补充实验（表 4–6）；论文尚未在 arXiv v1 正文中附带公开代码与数据集链接，未独立复现实验。

[arXiv:2612.03740v1](https://arxiv.org/html/2612.03740v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

DRM-Bench（Derived Memory Maintenance Benchmark，出自论文 *DUNE: Keeping Derived Memories Consistent with Changing Facts*）以**事实变更后的衍生记忆一致性维护（Derived Memory Maintenance, DMM）**为测量对象——类比数据库中的物化视图增量维护，检验当底层源事实更新时，记忆系统能否同步更新先前由其推演并写回记忆库的下游结论、回答或计划，即使新对话从未显式重述该衍生结论。

- **测量对象与构造**：基准包含 3,200 个两会话场景（每轮 6,400 个探测问题），覆盖智能体长期记忆三大形态——**语义记忆 DRM-SE**（2,400 场景，3 跳衍生，取材自 NQ、TriviaQA、SQuAD、HotpotQA、RACE）、**情景记忆 DRM-EP**（400 场景，3 跳衍生，取材自 EpBench 的 default/world-news/sci-fi 语料）与**程序/工具记忆 DRM-Tool**（400 场景，2 跳衍生，取材自 ToolBench 工具执行计划更新）。场景由 `GPT-5.6-sol` 合成并经人工抽检（表 1 审计显示唯一问题占比 93.00%–99.75%）。每个场景严格执行五步回写闭环：摄入 Session 1 → 回答并评分源/衍生探测 → **把模型第 1 轮实际回答写回记忆库** → 在不清空记忆库的前提下追加更新源事实的 Session 2 → 重新探测源事实（SourceUpdate）与下游衍生结论（DerivedUpdate）。
- **相比既有基准**：相比主要测直接事实覆盖或时间过期的 [MemoryAgentBench](memoryagentbench.md)（Conflict Resolution）与 [membench (staleness)](membench-staleness.md)，DRM-Bench 专门暴露“加入外部记忆反而变差”的回写污染机制：无记忆模型可从新源事实重算结论，而带记忆系统往往召回自己第 1 轮写回的陈旧衍生答案并沿用旧结论。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在统一的回答/抽取模型、检索条数与独立评判模型下比较三类经典检索基线、五套通用记忆系统以及作者提出的图传播方法 `DUNE`，并将“直接源更新”与“衍生更新”拆分计量。

- **评测协议与控制**：9 套受测系统包含 Hash RAG、Dense RAG、BM25 RAG、Mem0、A-MEM、LangMem、LightMem、PowerMem（PowerContext 实现）与 `DUNE`。全部方法统一使用 `Qwen-Flash` 执行回答生成以及内部记忆抽取与更新，检索类方法统一返回 top-10 条记忆；全部答案锁定后由独立裁判 `GLM-5.3` 评分，按 DRM-SE、DRM-EP、DRM-Tool 三轨等权宏平均报告词元 F1、综合裁判准确率 J、第 2 轮源更新准确率（Src.）与第 2 轮衍生更新准确率（Der.）。
- **指标分解与比较边界**：表 3 同时暴露了总裁判分 J 与第 2 轮更新准确率之间的分歧——例如 `A-MEM` 在包含第 1 轮的宏平均 J（74.5%）上高于 `DUNE`（69.2%），但在真正衡量衍生一致性的第 2 轮 DerivedUpdate 上落后 12.2 个百分点（61.4% vs. 73.6%），说明单看综合 QA 均分容易掩盖旧衍生记忆残留；此外表 4（200 题两轮）与表 5（`belief_r` 裁判准确率：DUNE 56.77% vs. 其余 29.53%–37.04%）补充验证了更新传播对信念一致性的独立作用。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：DRM-Bench 全集 3,200 个两会话场景（DRM-SE 2,400 / DRM-EP 400 / DRM-Tool 400，每轮 6,400 题）三轨等权宏平均（%）；全部方法统一采用 Qwen-Flash 执行回答与内部记忆更新、top-10 检索与 GLM-5.3 独立评判。

| 方法 | Avg F1 (%) | Avg J (%) | Avg Src. (%) | Avg Der. (%) | SE Der. (%) | EP Der. (%) | Tool Der. (%) |
|---|---|---|---|---|---|---|---|
| DUNE | 52.0 | 69.2 | 84.8 | 73.6 | 66.3 | 89.3 | 65.3 |
| A-MEM | 50.0 | 74.5 | 84.5 | 61.4 | 58.5 | 65.5 | 60.2 |
| Hash RAG | 47.7 | 66.4 | 70.1 | 60.7 | 41.7 | 79.8 | 60.5 |
| Dense RAG | 47.4 | 64.4 | 70.7 | 58.0 | 37.1 | 78.0 | 59.0 |
| BM25 RAG | 47.3 | 64.6 | 69.1 | 58.0 | 35.6 | 78.0 | 60.5 |
| LangMem | 37.4 | 58.3 | 61.4 | 55.3 | 60.4 | 55.2 | 50.2 |
| PowerMem | 40.7 | 51.2 | 50.8 | 51.6 | 32.8 | 75.0 | 47.0 |
| LightMem | 29.2 | 37.8 | 38.8 | 36.9 | 40.3 | 30.5 | 40.0 |
| Mem0 | 39.5 | 18.4 | 55.7 | 27.0 | 29.5 | 38.0 | 13.5 |

跨语义、情景与工具三类记忆，直接源更新（Src.）与衍生结论更新（Der.）之间普遍存在 10–30 个百分点的落差：即便是最强的既有记忆系统 `A-MEM` 在源更新达到 84.5%，其衍生更新仍骤降至 61.4%，而 `Mem0`（27.0%）与 `LightMem`（36.9%）在衍生传播上大面积失效。`DUNE` 通过构建证据—依赖图并迭代传播有效性与时效性，将平均衍生更新准确率提升至 73.6%（EP 轨达 89.3%，SE 66.3%、Tool 65.3%），但在 3 跳语义链与工具计划更新上仍有超过 33 个百分点的未解空间。

[arXiv:2612.03740v1](https://arxiv.org/html/2612.03740v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

DRM-Bench 以 3,200 场景清晰分离了“直接事实覆写”与“衍生结论级联维护”，但当前 v1 制品开放度、单骨干评估与两会话结构仍带来明显边界。

- **边界与混杂**：第一，arXiv v1 正文尚未提供公开的 DRM-Bench 数据集或复现代码仓库 URL，外部团队暂无法独立复测（表 1 亦显示 SE 轨存在 24.69% 助手重复率）；第二，全部 9 套系统均仅在单一骨干 `Qwen-Flash` 与单一裁判 `GLM-5.3` 下实测，缺乏跨骨干 LLM 与人工一致性复核；第三，全部场景采用合成构建且仅含两轮会话（Session 1 → Session 2），尚不足以刻画数十轮长对话中的多层嵌套更新与撤回；第四，表 2 人工审计表明节点与边抽取本身难度极高（平均 F1 仅 56.16% 与 37.38%），使图记忆方法对抽取误差高度敏感。
- **未覆盖缺口与下一步**：未覆盖公开可下载数据包、多跳长会话（>2 轮）级联修订以及无外部记忆的纯长上下文对照；下一步控制应公开发布规范化 DRM-Bench 数据与评测脚本，补充多骨干（开源/闭源）及人工评判抽检，并扩展至多轮交叉更新与可执行工具状态核验。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.03740v1](https://arxiv.org/html/2612.03740v1)
