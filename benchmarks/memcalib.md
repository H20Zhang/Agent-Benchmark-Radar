# MemCalib：命题影响强度与双向误差

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-21` · [原始来源](https://arxiv.org/abs/2609.24259)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memcalib.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memcalib.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-09-21` |
| **核心考察** | 对上下文中每条记忆命题，测它是否按当前问题所需被忽略、局部使用或作为决定性约束。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.24259) · [📦 数据](https://huggingface.co/datasets/ZiLaotou/MemCalib) · [🌐 项目](https://quark-medical.github.io/MemCalib-Project/) · [📊 结构化结果 JSON](../data/results/memcalib.json) · [📚 引用 3](https://www.semanticscholar.org/paper/75e5962fc293704efa13f2a16c27176b0dc4455c) |
| **相关评测** | [LoCoMo](locomo.md) · [LongMemEval](longmemeval.md) · [MemoryAgentBench](memoryagentbench.md) · [MPBench](mpbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memcalib-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memcalib-light.svg" />
  <img alt="MemCalib 主轨道成绩对比图（SCS mean）" src="../assets/charts/memcalib-light.svg" width="100%" />
</picture>

<sub>SCS mean · 24 条已记录结果 · 10 个骨干模型 · 已记录最佳：46.25（直连 · GPT-5.6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memcalib.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v2 正文第 1—5 节与附录 A—J，包括公式、归一化与投影、构造、完整双向结果、迁移、消融、裁判提示和人工审核；PDF 补读归因案例。未估算曲线、独立重证公式或复现实验。代码入口 404，数据 README 访问 401 后停止，未核验可执行评分器。

[arXiv 2609.24259v2 (2026-09-22)](https://arxiv.org/html/2609.24259v2)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

MemCalib 将已供给模型的复合记忆拆成原子命题，针对当前问题按三档目标影响等级分别量化“过用”与“少用”两类双向误差。

- **测量对象与分级机制**：每条原子命题按当前问题标为 `Ignore`（不留特定痕迹）、`Bound`（局部支持）或 `Control`（约束核心结论）；例如无关技术问答中旧饮食偏好应 `Ignore`，相关背景作 `Bound`，明确交付语言限制则 `Control` 输出。模型仍见自然段记忆，裁判在输出后逐命题判定实际影响；此处“校准”指影响等级匹配而非置信概率校准，而 `MemCalib-RL` 是另提的分通道奖励分配训练法（非第二个基准）。
- **相比既有基准**：与 RPEval 的 `Ignore/Support/Dominate` 偏好分级相比，MemCalib 将测量粒度细化到同一复合记忆块中的原子命题，并扩展至健康、一般助手与编码语言三域，重点新增双向误差严重度（而非首次提出选择性记忆使用）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

评测在 15,000 个样本（234,220 条命题）上采用三级有序距离与指数衰减计分，单次一级误差即令样本 SCS 减半。

- **规模与划分**：健康 7,500 例、助手与编码各 3,750 例；84.3% 命题目标为 `Ignore`，每例含 6—63 条命题；公开划分训练 13,500 / 测试 1,500（训练内留 1,500 验证，SFT 用 12,000，其余训练法共用 4,000 冷启动加 8,000 训练）。
- **协议与解码**：测试关闭思考模式、温度与 `top-p` 均为 1、3 个随机种子，主裁判为 DeepSeek-V4-Pro。
- **计分公式**：将 A/B/C 映射为 0/1/2，`O` 与 `U` 分别累计过用与少用等级距离；`SCS` 为逐回答 `2^-(O+U)` 均值、`Exact` 要求全命题零误差、`sMOS`/`sMUS` 为 `1 - 2^-O` 与 `1 - 2^-U` 均值，均缩放至 0—100 报告。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 总体分数掩盖不同方向的错误

同一1500题测试和主裁判。SCS/严重度为0—100分，Exact为回答级比例；Qwen3-8B过用较少却少用更多。大小、代际与结构同时变化，不是参数量的孤立因果实验。

每种子1500测试样本；三个种子的均值与标准差。

| 模型 | SCS均值 | SCS标准差 | Exact（%） | 过用严重度 | 少用严重度 |
|---|---|---|---|---|---|
| GPT-5.6-SOL | 46.25 | 0.6 | 28.4 | 38.45 | 22.92 |
| Qwen3-8B | 31.17 | 0.21 | 15.29 | 37.19 | 45.66 |
| Qwen3.5-35B-A3B | 26.54 | 0.28 | 12.24 | 64.76 | 19.93 |

定位：表1：部分原始模型的误差画像 · [原文](https://arxiv.org/html/2609.24259v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 训练比较必须同时读过用和少用

Qwen3-8B，主裁判DeepSeek-V4-Pro。GRPO比冷启动减少少用却增加过用；MemCalib-RL两方向都改善，但SFT的过用严重度仍更低，所以不是每一指标都胜出。三种子标准差不是置信区间。

每种子1500留出样本，训练集与初始化见上文。

| 方法 | SCS均值 | SCS标准差 | Exact（%） | 过用严重度 | 少用严重度 |
|---|---|---|---|---|---|
| 冷启动 | 51.98 | 1.24 | 33.87 | 21.97 | 33.41 |
| SFT | 65.72 | 0.64 | 49.49 | 13.58 | 24.04 |
| GRPO | 67.61 | 0.71 | 52.18 | 23.91 | 11.27 |
| MemCalib-RL | 79.54 | 0.77 | 67.89 | 14.98 | 6.81 |

定位：表2与表9：Qwen3-8B部分训练配置 · [原文](https://arxiv.org/html/2609.24259v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 自然分布一致率不能代表难边界

同一名盲于模型裁判结果的人工标注者，逐命题使用相同rubric。自然样本127个Ignore全部一致；压力样本按九种目标—实际组合分层，Bound/Control边界出现26次互换。不能只引用96.7%代表所有边界。

150个自然抽样、150个压力分层的回答—命题判定；Wilson区间。

| 抽样方式 | 一致数 | 样本数 | 一致率（%） | 95%下限 | 95%上限 |
|---|---|---|---|---|---|
| 自然分布 | 145 | 150 | 96.7 | 92.4 | 98.6 |
| 压力分层 | 111 | 150 | 74.0 | 66.4 | 80.4 |

定位：附录C：自然与压力分层人工审核 · [原文](https://arxiv.org/html/2609.24259v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 外部迁移的总体提升仍伴随少用增加

无额外训练；RPEval显式多偏好子集，每个偏好单独提供。Macro要求一个回答所有偏好都使用正确，Micro按偏好计数。总体提升同时伴随UPB恶化，不能声称跨域两方向都改善。

150问题，三个采样种子；逐偏好分母随题变化，原表未单列总数。

| Qwen3-8B配置 | 全部偏好正确Macro（%） | 逐偏好正确Micro（%） | 少用偏差UPB（%） |
|---|---|---|---|
| 原始模型 | 19.78 | 61.98 | 3.53 |
| MemCalib-RL | 33.78 | 78.12 | 8.84 |

定位：表11：RPEval部分迁移结果 · [原文](https://arxiv.org/html/2609.24259v2)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

“痕迹即影响”的评分定义、主裁判贯穿全流程、未对齐的训练成本以及当前不可达的代码/数据入口，共同限定了结论外推。

- **边界与混杂**：评分仅看输出中的可见命题痕迹（显式反驳或警告也至少判 `Bound`，故反驳 `Ignore` 命题会被记过用，不代表轻信错误或行为不安全）；健康样本占半数且目标等级主要由模型生成复核，不保证临床正确或代码可执行；消融似然只是词元归因代理（人工 Top-3 命中仅要求前三句有一句相关，非 99% 词元因果定位准确）。
- **裁判、训练成本与访问状态**：主裁判参与构造审核、SFT 筛选、奖励与测试，换 Qwen 裁判后 Qwen3-8B MemCalib-RL 的 SCS 从 79.54 降至 72.19（排序相关不等于绝对分一致）；训练增益以冷启动为参照且跨规模混用全参数与 LoRA，缺少全流程等计算成本表；2026-09-30 核查时论文所列 GitHub 入口返回 404、Hugging Face 公开 README 返回 401（仅记录访问状态，不推断从未存在）。
- **未覆盖缺口与下一步**：保留双向指标与既有裁判/消融对照，补充按命题数分层的成绩、全 `Ignore` 与理想相关命题对照，以及多标注者对 `Bound`/`Control` 和安全纠错的独立审核；匹配训练计算后再比较算法，并在真实检索与行动流水线上检验最终效用。
<!-- EVIDENCE:limitations:END -->
