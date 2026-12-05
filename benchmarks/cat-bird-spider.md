# CAT-BIRD & CAT-Spider：上下文库一致性修复与距离受控 Text-to-SQL 泛化评测

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-19` · [原始来源](https://arxiv.org/html/2611.26775v1)<br>
> **Top-3 Retrieved (Word Overlap) / Gemini-3.8-Flash — CAT-BIRD d2 Execution Accuracy: 87.0%** (较无上下文 +10.5 pp；d0 99.0%, d1 90.0%, d3 79.0%, dmax 77.0%)；**Top-3 Retrieved (Word Overlap) / Claude-Sonnet-5 — CAT-BIRD d2 Execution Accuracy: 86.0%** (较无上下文 +7.5 pp；d0 96.7%, d1 90.0%, d3 77.0%, dmax 76.0%)<br>
> <sub>表 4，CAT-BIRD 1,097 道距离受控 SQL 探针（d0=397, d1=200, d2=200, d3=100, dmax=200）在检索增强与库微调范式下的执行准确率（%）。<em>v1 论文承诺开源但尚无公开仓库链接；Gemini-3.8-Flash 与 Claude-Sonnet-5 同时参与探针生成校验与检索评测，且词重叠 Top-3 检索混杂了召回率与推理泛化。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](cat-bird-spider.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/cat-bird-spider.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-19` |
| **核心考察** | 面向上下文感知 Text-to-SQL 的上下文库一致性审计框架（BHI 与语义单元 ACN 评分器）及距离受控泛化阶梯基准（CAT-BIRD 1,097 题、CAT-Spider 953 题，d0 至 dmax），用于解耦表层记忆复述与跨逻辑组合泛化。 |
| **评测维度** | `Text-to-SQL` · `业务语义与交付` · `数据库与表格` · `检索质量` · `执行成功` · `鲁棒性与安全` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.26775v1) · [📊 结构化结果 JSON](../data/results/cat-bird-spider.json) · [📚 引用 0](https://www.semanticscholar.org/paper/92a551022d0dfe3fb174420cf525ca7b4d8957ac) |
| **相关评测** | [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.md) · [BIRD-Persona](bird-persona.md) · [LOCuST](locust.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cat-bird-spider-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cat-bird-spider-light.svg" />
  <img alt="CAT-BIRD &amp; CAT-Spider 主轨道成绩对比图（Execution Accuracy (%)）" src="../assets/charts/cat-bird-spider-light.svg" width="100%" />
</picture>

<sub>Execution Accuracy (%) · 52 条已记录结果 · 4 个骨干模型 · 已记录最佳：87%（Top-3 Retrieved (Word Overlap) / Gemini 3.8 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/cat-bird-spider.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 与 PDF（摘要、语义单元 ACN 定义、20,568 对蒸馏评分器、BHI 银行健康度审计与双轨清洗协议、上下文示例对照实验、CAT 距离受控探针构建、表 1–4 及附录 A–G），并核验原文可复现声明已承诺开源但 v1 尚无公开仓库链接；未复现实验。

[arXiv:2611.26775v1](https://arxiv.org/html/2611.26775v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

CAT-BIRD 与 CAT-Spider 在企业级上下文感知 Text-to-SQL 中引入了两个此前被标准基准掩盖的新测量对象：**（1）上下文库跨条目业务约定冲突（context bank rot）**，以及**（2）按语义距离严格分层的记忆复述 vs. 组合泛化阶梯（CAT）**。

- **语义单元 ACN 评分器与库健康指数（BHI）**：原文将查询-SQL 语义拆分为原子逻辑单元，训练 20,568 对（208 库）蒸馏 Qwen3.6-27B 成对评分器预测一致度 $\hat{\alpha}$、冲突度 $\hat{\beta}$ 与新颖度 $\hat{\omega}$（留出 BIRD-dev 上 $\hat{\alpha}$ Spearman 0.970、$\hat{\beta}$ AUC 0.982；真实对上 0.855 / 0.872）。全库两两扫描导出 BHI：BIRD-train 86.8、BIRD-dev 88.6、Spider-train 87.4，而高复杂度 LiveSQLBench 跌至 66.1。双轨清洗协议在 BIRD-train 上删除的条目与独立专家审计 BIRD-Platinum 的重合度达 92.4%，并在 SFT 上带来 +2.6 pp 平均增益；受控上下文对照中，一致示例相对相反约定示例在成对测试提升 +13.3 pp、在库外测试提升 +29.8 pp。
- **距离受控泛化阶梯（CAT-BIRD / CAT-Spider）**：基于清洗后的上下文库，CAT 按与最近库条目的重叠度 $\hat{\alpha}$ 将探针严格划分为五档：$d_0$（同义复述，$\hat{\alpha}\ge 0.70$）、$d_1$（微调组合，$[0.55, 0.85)$）、$d_2$（约半数新逻辑，$[0.35, 0.55)$）、$d_3$（高新颖逻辑，$[0.15, 0.35)$）及 $d_{\max}$（未见数据库的真实考题），并通过难度筛选使无上下文基线在 CAT-BIRD 上保持近乎平坦（74.0%–78.0%），从而让检索或 SFT 在不同距离上的增量直接反映真实泛化而非题目难易差异。
- **相比既有基准的演化**：相比 `BIRD`、`Spider`、`BIRD-Persona`（用户措辞画像）与 `BIRD-Fanout-GrainTraps`（连接扇出陷阱），CAT 首次在企业级历史问答库/语义层背景下直接量化“上下文污染代价”和“从查表记忆滑落到跨逻辑组合泛化的衰减曲线”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

CAT-BIRD 包含 1,097 道探针（$d_0=397, d_1=200, d_2=200, d_3=100, d_{\max}=200$），依托清洗后 1,501 条覆盖 14 个数据库的上下文库；CAT-Spider 包含 953 道探针（$d_0=314, d_1=200, d_2=149, d_3=90, d_{\max}=200$），依托 1,833 条覆盖 42 个数据库的库。全部 SQL 在真实 SQLite/PostgreSQL 上按执行准确率（EX%）确定性评分。

- **主轨道选择与对比设置**：本雷达选用 `cat-bird-d2-accuracy`（$n=200$，约半数新逻辑）作为主轨道，以避开 $d_0$ 档 98%–99% 的表层记忆饱和，又能最尖锐地分离检索增益与 SFT 过拟合退化；其余 $d_0/d_1/d_3/d_{\max}$ 与 CAT-Spider $d_2$ 各自保留在独立非混合轨道。
- **两条范式对照**：前沿闭源模型（`Gemini-3.8-Flash`、`Claude-Sonnet-5`）对比无上下文与词重叠 Top-3 检索；开源模型（`Gemma-4-12B`、`Qwen2.5-7B`）对比 Base、20 epoch 上下文库 LoRA SFT（不给检索上下文），且 `Qwen2.5-7B` 额外配备规模与分布匹配的无库对照 SFT，用于剥离通用 BIRD 风格微调收益。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 4（CAT-BIRD 共 1,097 题，基于清洗后 1,501 条/14 库上下文库；d0=397, d1=200, d2=200, d3=100, dmax=200，无上下文基线跨距离难度匹配；微调模型为第 20 epoch 无检索上下文）：各距离档位执行准确率（%）。

| 模型与系统 | d0（%） | d1（%） | d2（%） | d3（%） | dmax（%） |
|---|---|---|---|---|---|
| Gemini-3.8-Flash (Top-3 retrieved) | 99.0 | 90.0 | 87.0 | 79.0 | 77.0 |
| Gemini-3.8-Flash (No context) | 76.8 | 78.0 | 76.5 | 76.0 | 74.0 |
| Claude-Sonnet-5 (Top-3 retrieved) | 96.7 | 90.0 | 86.0 | 77.0 | 76.0 |
| Claude-Sonnet-5 (No context) | 75.8 | 76.5 | 78.5 | 78.0 | 71.0 |
| Gemma-4-12B (Base) | 71.8 | 67.5 | 73.0 | 65.0 | 69.0 |
| Gemma-4-12B (Bank SFT) | 98.0 | 75.0 | 58.0 | 62.0 | 57.0 |
| Qwen2.5-7B (Bank SFT) | 92.4 | 55.0 | 45.5 | 41.0 | 48.0 |
| Qwen2.5-7B (No-bank control SFT) | 54.4 | 39.5 | 36.5 | 40.0 | 46.0 |
| Qwen2.5-7B (Base) | 48.4 | 35.5 | 40.0 | 37.0 | 33.5 |

来源：[Table 4 (CAT-BIRD); Section 6 & Appendix F (CAT-Spider)](https://arxiv.org/html/2611.26775v1)。

- **结果支持的核心结论**：（1）**检索增益随语义距离单调衰减**：在几乎持平的无上下文基线下，Top-3 检索在 $d_0$ 上将 `Gemini-3.8-Flash` 与 `Claude-Sonnet-5` 分别拉升 +22.2 与 +20.9 pp（99.0% / 96.7%），在 $d_2$ 保留 +10.5 与 +7.5 pp（87.0% / 86.0%），到 $d_3$ 衰减至仅 +3.0 与 -1.0 pp，说明当前上下文检索主要帮助中近距离组合而非远距离新逻辑；（2）**强基座库微调出现严重记忆退化**：`Gemma-4-12B` 经 20 epoch Bank SFT 后 $d_0$ 飙升至 98.0%（+26.2 pp），但在 $d_2$ 上较 Base 暴跌 -15.0 pp（73.0%→58.0%）、在 $d_{\max}$ 暴跌 -12.0 pp（69.0%→57.0%），揭示传统随机划分基准会把“死记库条目的灾难性遗忘”伪装成高分；（3）**弱基座仍从库微调获益**：`Qwen2.5-7B` 的 Bank SFT 在 $d_2$ 相对无库对照 SFT 保持 +9.0 pp 净优势（45.5% vs 36.5%），并在 CAT-Spider $d_2$ 上复现类似趋势（51.0% vs 42.3%）。
- **最强替代解释**：表 4 检索管线仅使用简单词重叠 Top-3 召回器，当距离增至 $d_3$ 时，增益消失混杂了“未召回相关约定条目”与“召回后无法泛化推理”两种机制；同时 `Gemma-4-12B` 未配备与 Qwen 同等的无库对照 SFT 臂，且固定 20 epoch 属于强记忆区。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

CAT-BIRD 与 CAT-Spider 精准揭示了上下文库污染与“$d_0$ 记忆幻觉”，但开源落地进度、生成-评测耦合与检索器设计仍构成清晰边界。

- **边界与混杂因素**：第一，论文可复现声明明确承诺发布 CAT 流水线、CAT-BIRD/CAT-Spider 基准、蒸馏评分器权重与清洗台账，但截至 v1 尚无公开 GitHub/HuggingFace 链接；第二，`Gemini-3.8-Flash` 与 `Claude-Sonnet-5` 既参与探针生成与质量校验又作为核心被测模型，且缺乏独立人类专家对合成探针的黄金抽审；第三，CAT-BIRD 的平坦无上下文基线依赖事后筛选构造，且在 CAT-Spider 的 $d_2/d_3$ 上未能拉平；第四，$d_3$ 组样本量偏小（$n=100$，二项 95% 置信区间约 $\pm 8$ pp），全部实验为单一种子。
- **未覆盖缺口与下一步控制**：下一步应尽快公开数据集、评分器权重与清洗日志，在未参与探针生成的异构模型家族上复测，增加 Oracle 上界召回与稠密检索对照以拆分召回误差与推理泛化误差，并补充早停/正则化 SFT 与人类黄金抽检。
<!-- EVIDENCE:limitations:END -->
