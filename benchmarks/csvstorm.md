# CSVStorm

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-08` · [原始来源](https://arxiv.org/html/2612.13274v1)<br>
> **Hybrid Parser / GPT-5.6 Sol — Exact Reconstruction Accuracy (%): 84.1%** (17系统最佳（中位 3.43s，总成本 $3.58；CleverCSV 55.1%）)；**Hybrid Parser / GPT-5.6 Luna — Exact Reconstruction Accuracy (%): 79.7%** (次佳且仅 $0.84（生成解析代码最佳 75.4%，全智能体 73.9%）)<br>
> <sub>表 1：CSVStorm 68 份异常 CSV 与 1 份对照文件的整表精确重建准确率（%），覆盖 12 组智能体配置与 5 套传统解析器。<em>全部 68 变体由单一源表派生且仅含 6 份复合错误，模型未覆盖 Claude/Gemini 家族，最高分已达 84.1%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](csvstorm.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/csvstorm.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-08` |
| **核心考察** | CIDR 2027 推出的 69 份脏乱 CSV 整表语义重建基准，对比传统解析器与三类智能体解析架构，揭示非崩溃率掩盖的静默摄取错误（混合解析 84.1% vs CleverCSV 55.1%）。 |
| **评测维度** | `数据代码生成` · `数据理解与探索` · `数据工程与 Warehouse` · `文档与语料库` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.13274v1) · [💻 代码](https://github.com/utndatasystems/csvstorm) · [📦 数据](https://huggingface.co/datasets/csvstorm/csvstorm) · [🌐 项目](https://github.com/utndatasystems/agentic-parsing) · [📊 结构化结果 JSON](../data/results/csvstorm.json) · [📚 引用 0](https://www.semanticscholar.org/paper/c01245c5ad91b01199610e47483ae41d8df39aff) |
| **相关评测** | [CleanBench](cleanbench.md) · [FDABench2](fdabench2.md) · [AI4Sci-Bench](ai4sci-bench.md) · [DataTrace](datatrace.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/csvstorm-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/csvstorm-light.svg" />
  <img alt="CSVStorm 主轨道成绩对比图（Exact Reconstruction Accuracy）" src="../assets/charts/csvstorm-light.svg" width="100%" />
</picture>

<sub>Exact Reconstruction Accuracy (%) · 17 条已记录结果 · 3 个骨干模型 · 已记录最佳：84.1%（Hybrid Parser / GPT-5.6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/csvstorm.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节及完整表格（含 CSVStorm 68 份异常与 1 份对照文件六类错误构造、三类智能体解析架构、表 1 十七套系统精确整表重建与 Pollock 分对比、表 2 混合解析器时延与成本、错误分项与全生成模式失败分析），并核验官方 GitHub 与 HuggingFace 仓库在线可访问；未独立复现实验。

[arXiv:2612.13274v1](https://arxiv.org/html/2612.13274v1) · [Official benchmark repo](https://github.com/utndatasystems/csvstorm) · [Official agent code](https://github.com/utndatasystems/agentic-parsing) · [Official dataset](https://huggingface.co/datasets/csvstorm/csvstorm)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CSVStorm（纽伦堡理工大学数据系统组，已被 CIDR 2027 录用）以**面向真实脏乱 CSV 文件的整表语义重建（Holistic Semantic Reconstruction）**为测量对象，突破传统数据摄取基准仅检查“解析器是否崩溃或能否恢复部分单元格”的浅层标准，将 CSV 摄取重定义为依据文件内部上下文推理并精确恢复人类意图关系表的智能体数据工程问题。

- **测量对象与污染变体构造**：基准由 1 份无污染源表与据此派生的 **68 份真实异常 CSV 文件**（合计 69 份，含 62 份单类错误、4 份双错误叠加与 2 份三错误叠加，外加大文件与空文件等运维规模压力用例）构成，覆盖六大真实错误类别——元数据前导块、多行/层级表头、模式漂移、尾注与复合语义破坏。所有文件均配备人工核验真值表，主指标要求**整表完全精确重建准确率（Exact Reconstruction Accuracy, %）**，并与非崩溃率（SuT Success）及传统部分单元重叠分（Pollock Score）并列对比。
- **相比既有基准**：相比仅关注方言探测与部分单元格容错的传统 Pollock 解析器鲁棒性基准，以及以清洗后表或代码片段为起点的 [DAComp](dacomp.md) 与 [dfArena](dfarena.md)，CSVStorm 专门攻克数据工程流水线最上游的“不崩溃却静默读错表”盲区，并横向拆解混合解析（确定性解析+局部 LLM 修复）、端到端全 LLM 重建与文件专用解析代码生成三种智能体范式。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

CSVStorm 在同一 69 文件集合上横向评测 5 套经典确定性解析器与 3 类智能体解析架构 × 4 款模型（共 17 套受测系统），同时记录中位/总耗时与 API 成本。

- **评测协议与系统矩阵**：传统基线包含 `CleverCSV`、`DuckDB-Auto`、`PyCSV`，以及给定文件格式元数据的神谕辅助基线 `DuckDB-Explicit*` 与 `Pandas*`；三类智能体架构（`Hybrid Parser`、`Generated Parser Code`、`Full Agentic Parsing`）分别搭载 `GPT-5.6 Sol`、`GPT-5.6 Luna`、`GPT-5.4 Mini` 与本地 `Qwen3.5 0.8B`（运行于 RTX PRO 6000 Blackwell）。主表汇报三项并列指标以剥离“表面健壮”与“真正正确”：非崩溃完成率（SuT Success %）、Pollock 部分分（0–10）与整表精确重建准确率（Accuracy %）。
- **经济学与成本核算**：表 2 按 2026-07-29 标准 API 定价统计混合解析器在全集 69 份文件上的中位耗时与总费用（`GPT-5.6 Sol` 中位 3.43 秒、总计 $3.58；`GPT-5.6 Luna` 中位 6.10 秒、总计 $0.84；`GPT-5.4 Mini` 总计 $0.56）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表1：CSVStorm 全量 69 份文件（68 份异常 CSV + 1 份无污染对照）上 12 套智能体解析配置（3 架构 × 4 模型）与 5 套传统解析器基线的非崩溃率 SuT Success（%）、Pollock 部分分与整表精确重建准确率 Accuracy（%）；带 * 基线为给定文件格式元数据的神谕辅助设置。

| 架构与模型/基线 | 非崩溃率 SuT (%) | Pollock 分 | 整表精确准确率 (%) |
|---|---|---|---|
| Hybrid · GPT-5.6 Sol | 100.0 | 9.94 | 84.1 |
| Hybrid · GPT-5.6 Luna | 100.0 | 9.93 | 79.7 |
| Generated Parser Code · GPT-5.6 Sol | 100.0 | 9.82 | 75.4 |
| Full Agentic · GPT-5.6 Sol | 98.6 | 9.57 | 73.9 |
| Hybrid · GPT-5.4 Mini | 100.0 | 9.82 | 68.1 |
| Generated Parser Code · GPT-5.6 Luna | 98.6 | 9.70 | 59.4 |
| Full Agentic · GPT-5.6 Luna | 89.9 | 8.67 | 59.4 |
| CleverCSV (Baseline) | 100.0 | 8.67 | 55.1 |
| DuckDB-Explicit* (Baseline) | 100.0 | 9.31 | 43.5 |
| Full Agentic · GPT-5.4 Mini | 53.6 | 5.21 | 37.7 |
| Generated Parser Code · GPT-5.4 Mini | 97.1 | 8.44 | 34.8 |
| DuckDB-Auto (Baseline) | 98.6 | 8.21 | 34.8 |
| Pandas* (Baseline) | 98.6 | 8.08 | 34.8 |
| Hybrid · Qwen3.5 0.8B | 97.1 | 8.15 | 30.4 |
| PyCSV (Baseline) | 98.6 | 8.76 | 10.1 |
| Full Agentic · Qwen3.5 0.8B | 26.1 | 1.79 | 4.3 |
| Generated Parser Code · Qwen3.5 0.8B | 8.7 | 0.42 | 1.4 |

结果清晰揭示传统解析基准严重高估了真实数据摄取可靠性：`DuckDB-Explicit*` 与 `PyCSV` 虽然非崩溃率分别高达 100.0% 与 98.6%（Pollock 分 9.31 与 8.76），但整表精确重建率分别骤降至 **43.5%** 与 **10.1%**；最强传统基线 `CleverCSV` 也仅 **55.1%**，且所有传统解析器在多错误复合文件上全部得 0%，在表头与模式布局类错误上仅 0%–28.6%。引入大语言模型语义推理后，**混合解析架构全面领先**：`Hybrid · GPT-5.6 Sol` 以 **84.1%** 登顶（中位耗时 3.43 秒、总成本 $3.58），`Hybrid · GPT-5.6 Luna` 以 **79.7%** 居次（仅 $0.84）；相比之下，生成文件专用代码（`GPT-5.6 Sol` 75.4%）受限于样本外漏检，而端到端全 LLM 重建（`GPT-5.6 Sol` 73.9%）不仅在所有大文件上因输出长度限制彻底失败，还频繁擅自规范化原始数值（如把 `2` 改成 `2.0`）甚至在空表上凭空捏造 `Name,Age,Occupation` 幻觉记录。

[arXiv:2612.13274v1](https://arxiv.org/html/2612.13274v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CSVStorm 精准填补了“脏数据语义摄取”的数据工程评测空白，但单一基础表派生规模、有限模型家族与 84.1% 的较高基线得分限制了长期区分度。

- **边界与混杂**：全部 68 份异常 CSV 均从同一份基础源表受控派生（仅含 6 份双/三错误复合文件），规模偏小且缺乏真实跨行业野生数据湖中更极端的编码冲突、多表混排与模糊业务语义（作者亦指出存在多真值解释需求）；受测模型仅覆盖 OpenAI 三款（`GPT-5.6 Sol`/`Luna`、`GPT-5.4 Mini`）与极小的 `Qwen3.5 0.8B`，缺失 Anthropic Claude、Google Gemini 与中等规模开源权重（如 7B–32B）参照；同时最强混合解析器已达 84.1%（跨越 80% 高分线），意味着单错误子集已趋饱和，未来区分度高度依赖扩展复合语义错误与大规模真实表。
- **未覆盖缺口与下一步**：基准尚未覆盖多文件关系型 CSV 群组联合摄取、流式增量脏数据修复、多合理真值集合评分以及非 CSV 半结构化格式（Excel 多表/JSONL/定宽文本）；下一步控制应扩充多源野生企业 CSV 与高阶复合错误集、补充跨厂商中等规模开源模型，并评测面向歧义文件的显式拒识（abstention）能力。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.13274v1](https://arxiv.org/html/2612.13274v1) · [Benchmark GitHub](https://github.com/utndatasystems/csvstorm) · [Agent GitHub](https://github.com/utndatasystems/agentic-parsing) · [HuggingFace](https://huggingface.co/datasets/csvstorm/csvstorm)
