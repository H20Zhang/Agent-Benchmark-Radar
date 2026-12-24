# CleanBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-11` · [原始来源](https://arxiv.org/html/2612.17791v1)<br>
> **Prompt-tuned LLM Agent · GPT-6-Astra — End-to-End Micro-F1 (%): 73.00%** (P 73.42% / R 72.64% / FPR 0.07%（千表成本 $47.70）)；**GitHub Copilot CLI · GPT-6-Astra — End-to-End Micro-F1 (%): 67.13%** (最高召回 75.86%（Codex CLI 66.13% F1；Excel 41.55% F1）)<br>
> <sub>表 3：CleanBench 全量 1,000 张真实表（1,409 错格、1,178 修复需求）端到端清洗微观 F1（3 次重复均值，Excel 单次）。<em>表格截断至前 100 行且仅限英文，未测试非 OpenAI 闭源或开源模型家族，且 CleanAgent/Cocoon 使用旧版 GPT-4o。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](cleanbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/cleanbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-11` |
| **核心考察** | 基于 1,000 张真实商业智能关系表与电子表格（364,804 单元格、1,409 处人工核验自然错误）构建大规模无监督数据清洗基准，横评 20 余种约束算法、商用工具、LLM 与编程代理。 |
| **评测维度** | `数据代码生成` · `数据理解与探索` · `数据工程与 Warehouse` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.17791v1) · [💻 代码](https://github.com/kckevinchen/cleanbenchfull) · [📊 结构化结果 JSON](../data/results/cleanbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/25969ba68abe1c0f263e52fd90d7291e67cfe92b) |
| **相关评测** | [CSVStorm](csvstorm.md) · [AI4Sci-Bench](ai4sci-bench.md) · [FDABench2](fdabench2.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cleanbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cleanbench-light.svg" />
  <img alt="CleanBench 主轨道成绩对比图（End-to-End Micro-F1 (%)）" src="../assets/charts/cleanbench-light.svg" width="100%" />
</picture>

<sub>End-to-End Micro-F1 (%) · 26 条已记录结果 · 5 个骨干模型 · 已记录最佳：73%（Prompt-tuned LLM Agent / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/cleanbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节与附录 A–F（含表 1 既有数据清洗基准对比、表 2 一千张真实表格标注统计、Good-Turing/Chao1 物种估计停止定理、表 3 二十余种约束/知识库/拼写/商用/LLM/编程代理端到端主结果、表 4 误改与未解拆解、第 5.3–5.4 节规模与成本分析及附录 E–F 双向一致性计分与先知约束上界），并核验官方 GitHub 仓库与 SHA-256 冻结的 Table 3 复现数据 CSV 在线可访问；未独立复现实验。

[arXiv:2612.17791v1](https://arxiv.org/html/2612.17791v1) · [Official code, data & Table 3 bundle](https://github.com/kckevinchen/cleanbenchfull)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CleanBench 以**真实表格中自然发生错误的无监督精确数据清洗（Exact Unsupervised Data Cleaning on Real-World Tables）**为测量对象，直面真实分析表格中“错误极度稀疏（0.39%）”与“充斥合法却罕见的专有名词/编码”两重难题，系统检验传统约束清洗算法、商用表格工具、LLM 清洗工作流与通用编程代理（Codex CLI、Copilot CLI）在端到端检测与修复上的真实精确率—召回率权衡。

- **千表真实采样与物种估计召回—人工精确两阶段标注**：基准随机采自公开商业智能模型（`.pbix`，500 张关系表、142,459 单元格）与电子表格工作簿（`.xlsx`，500 张表、222,345 单元格），每表取前 100 行并保留同源跨表关联，共计 **1,000 张表、364,804 单元格**（表 2）。为突破人工逐格普查高覆盖率的成本瓶颈，作者将“反复提示大模型按拼写、格式及单列/跨列/跨表不一致五类目标扫描表格”建模为生态学物种发现过程，以 **Good–Turing**（未见质量 `≤0.05`）与 **Chao1** 上界（`≤0.05`）自适应停机（预算上限 20 轮，仅 1.2% 预算耗尽表转入全表人工复查），将 364.8k 单元格压缩至 28,745 候选格；随后由人类借助外部检索核验 workbench 逐格裁定，最终确认 **1,409 个真实错误单元格**（分布于 168 张表，832 张表完全干净；关系表错误率 0.24%、电子表格 0.48%）及 **842 个证据不足的豁免歧义单元格**。50 张表（20,990 单元格）的独立无 LLM 全格抽检未发现任何双人确认的漏标错误。
- **相比既有基准**：相比仅含约 10 张单表且大量依赖人工注入规则错误（如 Hospital 反复插入字母 `x`）的传统清洗基准（表 1），以及面向合成脏 CSV 解析或端到端数据湖问答的 [CSVStorm](csvstorm.md)、[KramaBench](kramabench.md) 与 [DAComp](dacomp.md)，CleanBench 首次提供了千表级自然真实错误、双向一致性修复距离计分（附录 E）与跨七大方法谱系的统一可复现基准。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

CleanBench 覆盖 **20 余种代表性系统**并拆解端到端清洗、纯检测与纯修复三类任务，同时记录货币成本与每表耗时以暴露精确率—开销权衡。

- **七大方法家族与统一评估设置**：受测方法横跨（1）8 套约束清洗系统（BigDansing、Holistic、DaisyP、Horizon、Relative Trust、NADEEF、LLUNATIC、UniClean，由 `GPT-5.2` 推断语义约束并人工抽检）；（2）知识库方法 KATARA；（3）拼写检查器 SymSpell、NeuSpell；（4）既有 LLM 清洗工作流 `CleanAgent` 与 `Cocoon`（统一后端 `GPT-4o-2024-11-20`）；（5）商用产品 `Microsoft Excel Clean Data` 与 `Google Sheets Smart Cleanup`；（6）基于 200 张开发表经三代理防泄露闭环自优化提示的 `GPT-4.1`、`GPT-5.2`、`GPT-5.5` 与 `GPT-6-Astra`；以及（7）两款编程代理 `OpenAI Codex CLI 0.158.0` 与 `GitHub Copilot CLI 1.0.88`（均配 `GPT-6-Astra` 低推理档、禁用联网与装包、每表 300 秒上限）。除商用产品单次运行外均执行 3 次重复。
- **双向一致性修复距离与干净格 FPR**：1,409 个错误格中 1,078 格单独计分，另 331 格归入 40 个互不相交的双向一致性组件（总初始修复距离 100），故端到端总召回分母为 `1,178`；改动任意干净格或填入非法值均计入 FP，并单独报告干净单元格误报率 `FPR`（分母 362,393）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 3 与官方复现包 table3_variability.csv：全量 1,000 张真实表格（500 关系表 + 500 电子表格，364,804 单元格、1,409 错误单元格与 842 豁免歧义单元格，召回分母 1,178 项修复需求），报告 3 次重复均值（Excel 与 Google Sheets 为单次运行）的端到端微观精确率 P、召回率 R、F1、干净单元格误报率 FPR（越低越好）及三类错误分项召回率（%）。

| 方法 | Precision (%) | Recall (%) | F1 (%) | FPR (%) | Spelling Rec (%) | Formatting Rec (%) | Inconsistency Rec (%) |
|---|---|---|---|---|---|---|---|
| GPT-6-Astra (Prompt-tuned) | 73.42 | 72.64 | 73.00 | 0.07 | 85.22 | 79.01 | 60.34 |
| GPT-6-Astra (Copilot CLI) | 60.20 | 75.86 | 67.13 | 0.15 | 85.22 | 80.74 | 67.14 |
| GPT-6-Astra (Codex CLI) | 58.85 | 75.47 | 66.13 | 0.16 | 84.77 | 80.86 | 66.60 |
| GPT-5.5 (Prompt-tuned) | 56.77 | 58.69 | 57.66 | 0.13 | 81.32 | 46.17 | 42.86 |
| Microsoft Excel Clean Data | 78.35 | 28.27 | 41.55 | 0.02 | 36.91 | 7.78 | 31.84 |
| GPT-4.1 (Prompt-tuned) | 23.66 | 36.33 | 28.59 | 0.38 | 60.74 | 10.86 | 22.45 |
| GPT-5.2 (Prompt-tuned) | 13.19 | 55.66 | 21.31 | 1.18 | 77.15 | 34.81 | 45.24 |
| Cocoon (GPT-4o) | 6.38 | 37.07 | 10.89 | 1.73 | 56.58 | 18.15 | 29.86 |
| SymSpell | 2.65 | 29.20 | 4.86 | 3.44 | 67.19 | 0.00 | 3.06 |
| NeuSpell | 0.98 | 28.52 | 1.90 | 9.17 | 56.25 | 17.04 | 10.20 |
| UniClean | 0.52 | 0.76 | 0.62 | 0.47 | 0.00 | 0.00 | 1.84 |
| NADEEF | 0.48 | 0.51 | 0.50 | 0.34 | 0.00 | 0.00 | 1.22 |
| CleanAgent (GPT-4o) | 0.25 | 7.13 | 0.48 | 9.30 | 0.00 | 0.37 | 16.94 |
| BigDansing | 0.12 | 0.59 | 0.21 | 1.54 | 0.00 | 0.00 | 1.43 |
| KATARA (KB) | 0.04 | 0.34 | 0.06 | 3.11 | 0.00 | 0.00 | 0.82 |
| Google Sheets Smart Cleanup | 0.00 | 0.00 | 0.00 | 3.04 | 0.00 | 0.00 | 0.00 |

评测彻底推翻了传统合成清洗基准上的方法排序：8 套经典约束清洗算法与知识库方法在真实表上的端到端 `F1` 全部低于 **0.65%**（即便附录 F 赋予“先知级”约束筛选与阈值调优，NADEEF 最高也仅 15.58%）；NLP 拼写检查器因把大量合法专有词判错，FPR 高达 3.44%–9.17%（F1 1.90%–4.86%）；`Microsoft Excel Clean Data` 极为保守（精确率 78.35%、FPR 仅 0.02%，但召回仅 28.27%、F1 41.55%）。代际前沿模型带来阶跃突破，自优化提示的 `GPT-6-Astra` 达到全场最高的 **73.00% ± 1.20% F1**（P 73.42% / R 72.64% / FPR 0.07%），而编程代理 `Copilot CLI`（**67.13% F1**）与 `Codex CLI`（**66.13% F1**）虽将召回与跨列/跨表不一致检测推升至 75.5%–75.9% 与 66.6%–67.1%，却因对干净格过度修改（表 4：534–565 格 vs 提示版 255 格）拖累精确率约 13–15 个百分点。同时成本剪刀差极为悬殊：`GPT-6-Astra` 清洗千表耗资 $47.70（约传统 CPU 算法 180 倍，每表 24.5 秒），5,000 行大表推理成本更飙升至 $6.77/表，且错误分析（图 15）显示 44.2% 漏检源自世界知识缺口、62.0% 误报与 47.0% 漏检源自跨行列推理不足。

[arXiv:2612.17791v1](https://arxiv.org/html/2612.17791v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CleanBench 以千表级真实自然错误与统计学覆率保障重塑了数据清洗评测基线，但百行截断、LLM 辅助候选召回的潜在家族偏差与非对齐提示预算仍是重要边界。

- **边界与混杂**：为便于人工复核，所有表格仅截取前 100 行且排除缺失超 30% 的英文表，未覆盖数万行生产大表中的长程跨行冲突与非英语多语种脏数据；尽管独立 20,990 格盲审未发现双人确认漏标，候选生成阶段依赖大模型反复扫描仍可能对特定模型家族的盲区存在系统性偏置；在方法对比中，自优化提示在 200 张开发表上仅以 `GPT-5.5` 选优并固定迁移至 `GPT-4.1/5.2/6-Astra`，推理档位未完全对齐（GPT-5.2/5.5 为 `none`，GPT-6-Astra 为 `low`），而 `CleanAgent`/`Cocoon` 沿用旧版 `GPT-4o` 且未升级至同代模型；编程代理被禁用联网搜索，限制了外部专有实体核验能力。
- **未覆盖缺口与下一步**：基准聚焦单元格级精确替换（显式排除缺失值填补、模式演化/列拆合重构及需联网核查的实时实体事实），且未覆盖开源权重模型（如 Qwen/DeepSeek/Llama）与交互式人机协同清洗；下一步控制应扩展至全表大行数与多语种真实数据、补齐开源推理模型与同代 `CleanAgent`/`Cocoon` 后端，并评测允许受控外部检索工具的数据清洗代理。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.17791v1](https://arxiv.org/html/2612.17791v1) · [GitHub](https://github.com/kckevinchen/cleanbenchfull)
