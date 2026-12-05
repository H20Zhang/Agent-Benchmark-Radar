# SWE-rebench V2 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-02-27（arXiv v2 修订核验）` · [原始来源](https://arxiv.org/html/2602.23866v2)<br>
> **mini-SWE-agent + Claude Opus 4.5 — Overall pass@1 (300 tasks, 5 langs): 25.2%** (pass@3 32.7%（Py 36.1% / Rust 28.9% / JS 26.7% / Scala 19.4% / Go 15.0%）)；**mini-SWE-agent + GLM-4.7 — Overall pass@1 (300 tasks, 5 langs): 21.3%** (开源权重最高（pass@3 26.7%）)<br>
> <sub>表 6，5 语言 300 题诊断切分（Py/JS/Go/Rust/Scala 各 60 题，统一 mini-SWE-agent，3 次采样）Overall pass@1 与 pass@3（%）。<em>仅评测 20 语言中的 5 语言且固定轻量 mini-SWE-agent 脚手架，且公开 32K 数据集兼具 RL 训练用途，存在未来污染风险。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-rebench-v2.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-rebench-v2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-02-27` |
| **核心考察** | 语言无关自动化构建的 20 语言超大规模容器化 SWE 任务库与诊断体系（32,079 个带预构建镜像的稳定任务 + 120,000+ PR 任务，附 A/B* 混杂诊断标签）。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `多语言代码工程` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.23866v2) · [📊 结构化结果 JSON](../data/results/swe-rebench-v2.json) · [📚 引用 48](https://www.semanticscholar.org/paper/8bff3fa8e598b9d0d48aec015965a0c752327792) |
| **相关评测** | [SWE-bench-Live](swe-bench-live.md) · [SWE-bench Pro](swe-bench-pro.md) · [Multi-SWE-bench](multi-swe-bench.md) · [SWE-bench Multilingual](swe-bench-multilingual.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-rebench-v2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-rebench-v2-light.svg" />
  <img alt="SWE-rebench V2 主轨道成绩对比图（Overall pass@1 (%)）" src="../assets/charts/swe-rebench-v2-light.svg" width="100%" />
</picture>

<sub>Overall pass@1 (%) · 14 条已记录结果 · 7 个骨干模型 · 已记录最佳：25.2%（mini-SWE-agent / Claude Opus 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-rebench-v2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2602.23866v2 摘要、语言无关自动化采集与交互式环境安装合成管线、3 次稳定性验证与三裁判清晰度集成过滤、实例级 A/B1/B2/B3 诊断标签、表 1–7 全部评测与 5 语言 300 题诊断实验、局限及伦理边界），并核验 HuggingFace 官方数据集页面在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2602.23866v2`）：[arXiv HTML v2](https://arxiv.org/html/2602.23866v2) / [arXiv v2](https://arxiv.org/abs/2602.23866v2) / [arXiv v1](https://arxiv.org/abs/2602.23866v1)
  - 官方数据集（`Official dataset`）：[HuggingFace nebius/SWE-rebench-V2](https://huggingface.co/datasets/nebius/SWE-rebench-V2)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
SWE-rebench V2 的核心测量对象与基础贡献在于：**构建跨 20 种编程语言、具备可复现预构建 Docker 镜像和实例级混杂诊断标签的超大规模 SWE 评测与强化学习（RL）环境体系**。相比主要聚焦 Python 且依赖人工编写安装脚本的前身 SWE-bench / SWE-rebench V1，V2 提出了一套完全**语言无关的自动化环境合成管线**：(1) 利用交互式 `mini-SWE-agent` 配合 `Qwen3-Coder-480B` 自动探索任意语言仓库并合成安装与测试脚本；(2) 执行 **3 次重复稳定性验证**（确保补丁前失败、补丁后全通且无随机抖动）；(3) 采用由 `gpt-oss-120b`、`GLM-4.7` 与 `DeepSeek-V3.2` 组成的三模型集成裁判对问题清晰度与测试过严程度进行自动标注（并与人工 SWE-bench Verified 标注对齐校验）；(4) 随每个实例附带 `Code A`（干净可解）与 `Code B1/B2/B3`（规格模糊、测试过严、环境噪音）诊断元数据，使研究者在评测或 RL 训练中可以直接分离任务难度与环境噪音。

这套管线最终产出了 **32,079 个带预构建 Docker 镜像（总计 26.36 TiB）的稳定容器化任务**（横跨 20 种语言、3,617 个仓库），并额外发布超过 120,000 个基于 PR 描述生成的带安装脚本与 Fail-to-Pass 测试扩展任务。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **数据规模与语种**：主库 32,079 个全容器化稳定任务（20 语言、3,617 仓库、26.36 TiB Docker 镜像）+ 120,000+ PR 派生任务。
- **5 语言 300 题诊断评测协议（表 6）**：为了严格评估多语言泛化，作者抽取 Python、JavaScript、Go、Rust、Scala 各 60 题（共 300 题），固定单一轻量脚手架 `mini-SWE-agent`，每款模型独立运行 3 次计算无偏 `pass@1` 与 `pass@3`。
- **诊断标签有效性校验（表 7）**：额外抽取 60 题按语言与修改规模匹配的 `Code A` 与 `Code B*` 对照集，验证五款模型在 `Code A` 上 `pass@1` 为 14.0%–28.0%，而在 `Code B*` 上骤降至 0.0%–6.0%，定量证明自动诊断元数据确实隔离了环境/规格缺陷。
- **结构化结果轨道划分**：`data/results/swe-rebench-v2.json` 以表 6 的 `Overall pass@1 (%)` 为主轨道，将同组配对的 `Overall pass@3 (%)` 置于独立辅助轨道。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2602.23866v2](https://arxiv.org/html/2602.23866v2)，表 6（5 语言 300 题诊断基线）与表 7（A vs B* 标签验证）。
- 实验条件：表6（arXiv:2602.23866v2，5 语言 300 题诊断切分：Python/JS/Go/Rust/Scala 各 60 题，统一 mini-SWE-agent 脚手架，每模型独立运行 3 次）：7 款前沿与开源模型在各语言及整体上的 pass@1（%）与 pass@3（%）。

| 模型 | Py (%) | JS (%) | Go (%) | Rust (%) | Scala (%) | Overall pass@1 (%) | Overall pass@3 (%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `Claude Opus 4.5` | 36.1 | 26.7 | 15.0 | 28.9 | 19.4 | 25.2 | 32.7 |
| `GLM-4.7` | 27.2 | 26.1 | 17.2 | 24.4 | 11.7 | 21.3 | 26.7 |
| `MiniMax-M2.1` | 26.1 | 26.1 | 15.6 | 20.6 | 7.8 | 19.2 | 27.0 |
| `Gemini 3 Flash` | 25.6 | 25.0 | 11.7 | 21.1 | 7.2 | 18.1 | 27.7 |
| `DeepSeek-V3.2` | 23.3 | 24.4 | 12.2 | 21.7 | 5.6 | 17.4 | 25.0 |
| `GPT-5.2 (medium)` | 20.6 | 24.4 | 11.1 | 21.7 | 7.2 | 17.0 | 25.0 |
| `gpt-oss-120b` | 8.9 | 13.3 | 9.4 | 9.4 | 2.8 | 8.8 | 14.3 |

核心实证信号：
1. **跨语言存在陡峭鸿沟，整体仍处低分前沿区（最高 25.2%）**：在 5 语言 300 题上，`Claude Opus 4.5` 以 **25.2%** `pass@1`（32.7% `pass@3`）领先，开源权重模型 `GLM-4.7`（**21.3%**）与 `MiniMax-M2.1`（**19.2%**）紧随其后并超越 `Gemini 3 Flash`（18.1%）、`DeepSeek-V3.2`（17.4%）与 `GPT-5.2 (medium)`（17.0%）。
2. **中低资源/强类型生态严重掉队**：所有模型在 Python（20.6%–36.1%）和 JS（24.4%–26.7%）上明显强于 Go（11.1%–17.2%）和 Scala（5.6%–19.4%）；除 `Claude Opus 4.5` 在 Scala 达到 19.4% 外，其余模型均跌破 12%，暴露出高资源语言训练偏差。
3. **3× 采样增益稳定但远未逼近天花板**：从 `pass@1` 到 `pass@3` 各模型普遍提升 5.4–9.6 pp（如 `Gemini 3 Flash` 从 18.1% 升至 27.7%），但即使三次采样最高也仅 32.7%。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：表 6 的 300 题结果是面向 5 种语言与轻量 `mini-SWE-agent` 脚手架的**受控多语言诊断基线**，**不能**代表完整 20 语言 32,079 题全量分布或商业重型脚手架（Claude Code / Codex）下的绝对上限；同时其核心定位兼具“RL 训练环境语料库”与“评测基准”双重属性，未来存在被直接纳入公开训练集的污染风险。
- **主要混杂因素**：(1) 三裁判清晰度过滤器虽然在精密度上较高（0.75–0.83），但召回率偏低（表 4/5 显示单模型召回仅 0.10–0.24），意味着部分 `B*` 噪音实例仍可能漏进训练集或评测集；(2) `GPT-5.2` 在表 6 中使用 `medium` 推理预算且固定在 `mini-SWE-agent` 下，未必反映其原生 Codex 脚手架表现；(3) 26.36 TiB 镜像存储体量对普通学术团队全量拉取构成显著基础设施门槛。
- **还没有覆盖与下一步控制**：下一步需要划分严格时间隔离的“永不入训”私密多语言评测切分、扩展诊断实验至其余 15 种语言（含 C/C++/Java/PHP/Ruby），并补测 2026 下半年新一代前沿推理模型（可与 [SWE-Bench Pro V2](swe-bench-pro-v2.md) 和 [E2E-SWE](e2e-swe.md) 交叉对照）。
<!-- EVIDENCE:limitations:END -->
