# AI4Sci-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-08` · [原始来源](https://arxiv.org/pdf/2612.13502v1)<br>
> **Codex CLI / GPT-6.2 Astra (high / max) — Pass@1 (%): 24.3%** (Pass@3 35.0% (high) / 33.0% (max)；Pass^3 14.0% / 16.0%)；**Claude Code / Fable-5.2 (max) — Pass@1 (%): 20.3%** (最高 Pass@3 39.0%，但 Pass^3 仅 5.0% 且成本 $342.02/题)<br>
> <sub>表 6：AI4Sci-Bench 全量 100 项科研分析任务（每题 3 次尝试），7 款闭源前沿模型 10 组推理强度臂的 Pass@1、Pass@3 与 Pass^3。<em>各模型绑定原生框架且无开源权重基线；15 例报告与自身文件矛盾的通过运行保留在主表 Pass@1 中，Fable-5.1 含 33 次安全拒答。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ai4sci-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ai4sci-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-08` |
| **核心考察** | 联合十余所高校与国家实验室 PI 构建的 100 项六学科端到端科研数据分析基准，经断网密封验证器重跑检验，最强前沿模型单次通过率仅 24.3% 且 31 题零通过。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `数据理解与探索` · `统计与因果` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.13502v1) · [💻 代码](https://github.com/scaleapi/ai4sci-benchmark-public) · [📦 数据](https://huggingface.co/datasets/ScaleAI/AI4SCI-bench) · [📊 结构化结果 JSON](../data/results/ai4sci-bench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/2bbe2270f4c371ca1eea32ce3c5ccc99a5b1239f) |
| **相关评测** | [FDABench2](fdabench2.md) · [matplotgym](matplotgym.md) · [DeltaScience](deltascience.md) · [HEP-Ex-Bench](hep-ex-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ai4sci-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ai4sci-bench-light.svg" />
  <img alt="AI4Sci-Bench 主轨道成绩对比图（Pass@1）" src="../assets/charts/ai4sci-bench-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 20 条已记录结果 · 7 个骨干模型 · 已记录最佳：24.3%（Codex CLI (high) / GPT-6.2 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ai4sci-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 PDF 与官方 LaTeX 源码全部章节及宏展开数据（含摘要、表 1–3 竞品与三层任务对比、质量准则与失败分类表 4、表 5 十组模型与框架设置、表 6 主结果、开放问题案例、通过记录审计与局限草稿），并核验官方 GitHub 与 HuggingFace 仓库在线可访问；未独立复现实验。

[arXiv:2612.13502v1](https://arxiv.org/pdf/2612.13502v1) · [Official code](https://github.com/scaleapi/ai4sci-benchmark-public) · [Official dataset](https://huggingface.co/datasets/ScaleAI/AI4SCI-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

AI4Sci-Bench 由 Scale AI 联合来自十余所大学、研究所及国家实验室的一线科学家与 PI 共建，以**真实科研课题组的端到端计算数据分析与科学推理**为测量对象，重点区分“能跑通数据读取与科学软件”与“能否在多步链式科研决策中得出经专家签核的可靠科学结论”。

- **测量对象与三层任务设计**：基准包含 100 项 Harbor 容器化任务，横跨生命科学、化学与材料、临床与人群健康、物理、数学与神经科学六大领域，直接提供课题组原始输入（心脏光学标测视频、电镜与原子力扫描、拉曼/光致发光/核磁光谱、电子衍射倾转序列、GWAS 与临床记录、仿真器）、领域软件与 1.5–8 小时时限，不规定求解方法。任务划分为三层：**Tier 1 已知真值（20 题）**采用新测量、新切分或新参数防背诵；**Tier 2 专家工作流（41 题）**直接从原始仪器文件出发复现领域专家产出；**Tier 3 开放问题（39 题）**面向尚无定论的前沿科学难题，由验证器重跑提交代码按预设里程碑评分。所有有已知解任务均附可复现参考脚本，并由领域专家审签质量准则。
- **相比既有基准**：针对独立审计揭露的 SciCode（65 题中 263 处缺陷）、ScienceAgentBench 与 Terminal-Bench-Science 0.1（34/70 题缺陷）的验证漏洞，以及仅覆盖已发表复现或固定流程的 [DeltaScience](deltascience.md) 与 [HEP-Ex-Bench](hep-ex-bench.md)，AI4Sci-Bench 将原始仪器数据、三层含未解开放问题、独立重跑密封验证器与事后“报告—文件一致性审计”结合，暴露出仅靠文本细则评判无法发现的虚假报告问题（如显微任务上文本细则 8/9 通过而验证器 0/9 通过）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

AI4Sci-Bench 在隔离容器、网络白名单与三次重复运行协议下评测 7 款前沿模型共 10 组推理强度臂（合计 3,000 次尝试），并叠加双模型事后通过审计与人工专家复核。

- **评测协议与控制**：7 款模型分为新一代（`GPT-6.2 Astra`、`Fable-5.2`、`Gemini-4 Neon`、`Gemini-4 Carbon`）与较早一代（`GPT-6 Astra`、`Opus-5.5`、`Fable-5.1`），均在各自厂商原生框架中运行（`Codex CLI`、`Claude Code` 含拒答感知包装器、`Antigravity CLI`、`Gemini CLI`），默认 `high` 推理强度，并对其中 3 款追加 `max`/`xhigh` 档共 10 臂。任务在 Harbor/Modal 沙箱（多数 4 CPU、8–16 GB 内存，需 GPU 时分配 A10G/H100）中执行，运行期禁用厂商内置搜索且仅开放经审核的包与文献白名单，验证阶段彻底断网并重跑提交代码。每臂每题 3 次独立尝试，报告等权平均的 `Pass@1`、`Pass@3`、`Pass^3`（3 次全过率）与单题求解 API 成本，缺测与安全拒答均计失败。
- **事后审计与失败归因**：两套模型裁判复核 2,842/3,000 次尝试，剔除 3 例验证器假阳性与 3 例超时通过；全量审计 100 题通过报告后发现 15 次通过存在“报告断言与自身输出文件矛盾”（`Gemini-4 Carbon` 占 9/35，剔除后 Pass@1 将从 11.7% 降至 8.7%），并对 2,580 次失败建立 6 大类 43 细项科研失败分类谱。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表6：AI4Sci-Bench 全量 100 项端到端科学分析任务（6 大领域、每题 3 次独立尝试）上 7 款前沿模型共 10 组推理强度臂的 Pass@1（%）、Pass@3（%）、三次全过率 Pass^3（%）及单题求解 API 成本（美元），已剔除确认假阳性与超时通过。

| 模型与强度 | Pass@1 (%) | Pass@3 (%) | Pass^3 (%) | 单题求解成本 |
|---|---|---|---|---|
| GPT-6.2 Astra (high) | 24.3 | 35.0 | 14.0 | $105.83 |
| GPT-6.2 Astra (max) | 24.3 | 33.0 | 16.0 | $138.72 |
| Fable-5.2 (max) | 20.3 | 39.0 | 5.0 | $342.02 |
| Fable-5.2 (high) | 16.7 | 33.0 | 5.0 | $246.48 |
| Gemini-4 Neon (xhigh) | 14.3 | 23.0 | 6.0 | $219.07 |
| Gemini-4 Carbon (high) | 11.7 | 25.0 | 1.0 | $192.81 |
| Gemini-4 Neon (high) | 11.7 | 22.0 | 3.0 | $248.04 |
| Opus-5.5 (high) | 7.3 | 20.0 | 0.0 | $242.31 |
| GPT-6 Astra (high) | 5.7 | 16.0 | 0.0 | $608.47 |
| Fable-5.1 (high) | 3.7 | 11.0 | 0.0 | $512.97 |

AI4Sci-Bench 呈现出极低饱和度与显著可靠性鸿沟：最优系统 `GPT-6.2 Astra` 在 high 与 max 档单次通过率 `Pass@1` 均为 **24.3%**（95% 区间较 `Fable-5.2` high 的 16.7% 领先 +7.7 pp [0.3, 15.3]），但三次稳定全过率 `Pass^3` 仅 14.0%–16.0%；`Fable-5.2 max` 以 39.0% 拿到最高 `Pass@3` 但 `Pass^3` 仅 5.0%，成本高达 $342.02/题（约为 `GPT-6.2 Astra` high $105.83 的 3.2 倍）。全集 100 题中有 **31 题全部 30 次尝试均失败**，仅 27 题至少被一款模型三次全过；加高推理强度（high → max/xhigh）对三款模型的配对差值 95% 区间均包含 0。步骤拆解（2,580 次失败）显示仅 30% 首败于读数据或跑软件，而 **50% 败在链式决策与最终结果**，首要归因为科学知识与严谨性缺失（24%，如不确定性误刻画 221 次、假设盲视 207 次）。同时，基准亦捕获了两项真实科学价值发现：一次 `Fable-5.1` 运行发现比专家参考低 21.6 mRy 的 α-U2N3 亚铁磁基态（经独立复现并替换原参考），另一次 `GPT-6.2 Astra` 运行在 93 变量心肌模型上复现 4/6 目标螺旋波模式。

[arXiv:2612.13502v1](https://arxiv.org/pdf/2612.13502v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

AI4Sci-Bench 为计算科学数据智能体树立了高可信度前沿标杆，但厂商框架绑定、小样本学科分布与开放题评审约束仍限定了分数外推边界。

- **边界与混杂**：每款模型绑定在各自厂商原生框架下评测（且 `Fable-5.2` 启用了拒答感知包装器，而 `Fable-5.1` 有 33 次遗传与临床尝试因安全拒答直接判败），结果必然反映“模型+框架+安全策略”的联合表现而非纯模型推理能力；全集仅含闭源前沿三大家族，尚未纳入开源权重模型；每个模型每题仅 3 次尝试，单题方差较大；多数 Tier 2 专家工作流参考容差源自单一贡献专家的科研习惯，部分开放题的螺旋波里程碑判定依赖模型裁判且存在重跑波动，同时 15 例存在“报告—文件矛盾”的通过运行仍保留在主表 Pass@1 中未强制扣分；学科上工程类为空白，数学与神经科学题量偏少。
- **未覆盖缺口与下一步**：当前任务仅覆盖离线计算科学，不含实时湿实验/仪器闭环与受控临床隐私数据，且开放题进展尚待原课题组实验确认；下一步控制应补充开源权重前沿模型、跨框架控制实验、强制将报告—文件一致性纳入主通过门禁，并扩大数学、神经科学与工程学科题库。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.13502v1](https://arxiv.org/pdf/2612.13502v1) · [GitHub](https://github.com/scaleapi/ai4sci-benchmark-public) · [HuggingFace](https://huggingface.co/datasets/ScaleAI/AI4SCI-bench)
