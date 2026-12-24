# Dream-Folding-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-03` · [原始来源](https://arxiv.org/html/2612.05675v1)<br>
> **Claude Code / Claude Fable 5.2 — Open-Book GDT_TS (0–100): 56.9** (闭卷 24.1 同居第一（vs AlphaFold 3 开卷 85.4）)；**Gemini CLI / Gemini 4 Neon — Open-Book GDT_TS (0–100): 55.3** (次佳（闭卷 19.5；GPT-6.2 Sol 开卷 53.3）)<br>
> <sub>表 1：Dream-Folding-Bench 75 个 CASP16 评测单元（3 小时单 CPU、禁止神经网络）上 12 款前沿编程智能体的开卷与闭卷平均 GDT_TS。<em>仅测单链 CASP16（2024）靶标且未测 GPT-6.2 Astra 与开源模型，各模型绑定原生 CLI 框架。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dream-folding-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dream-folding-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-03` |
| **核心考察** | Google Research 推出的 53 项 CASP16 靶标（75 评测单元）蛋白质三维结构预测智能体基准，禁止辅助神经网络并对照开闭卷数据库访问，Claude Fable 5.2 开卷 56.9 / 闭卷 24.1 GDT_TS。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `数据理解与探索` · `数据库与表格` · `代码与研究仓库` · `回答质量` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.05675v1) · [💻 代码](https://github.com/google-research/dream-folding-bench) · [🌐 项目](https://zhengkid.github.io/dream-folding-bench/) · [📊 结构化结果 JSON](../data/results/dream-folding-bench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/004c04098b152f4f68ff5c2f5324e5548c0d0a87) |
| **相关评测** | [FDABench2](fdabench2.md) · [AI4Sci-Bench](ai4sci-bench.md) · [KramaBench](kramabench.md) · [matplotgym](matplotgym.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dream-folding-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dream-folding-bench-light.svg" />
  <img alt="Dream-Folding-Bench 主轨道成绩对比图（Open-Book GDT_TS）" src="../assets/charts/dream-folding-bench-light.svg" width="100%" />
</picture>

<sub>Open-Book GDT_TS · 24 条已记录结果 · 12 个骨干模型 · 已记录最佳：56.9（Claude Code (open-book) / Claude Fable 5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dream-folding-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节及附录 A（含 53 项 CASP16 靶标/75 评测单元构建、开卷数据库与闭卷协议、表 1 十二款前沿编程智能体与 AlphaFold 3 参照主表、表 2 力场 vs Rosetta 反馈消融、模板可得性分层与耗时缩放分析），并核验官方 Google Research GitHub 仓库与项目主页在线可访问；未独立复现实验。

[arXiv:2612.05675v1](https://arxiv.org/html/2612.05675v1) · [Official code](https://github.com/google-research/dream-folding-bench) · [Official project page](https://zhengkid.github.io/dream-folding-bench/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

Dream-Folding-Bench（Google Research）以**通用编程智能体在不借助任何辅助神经网络模型的前提下，独立开展蛋白质三维全原子结构预测与生物数据库分析**为测量对象，在严格防时间泄露的标准化 CASP16 靶标上检验智能体究竟依赖何种物理/同源信息以及能在多大程度上逼近 AlphaFold 3。

- **测量对象与开闭卷双设定**：基准从 CASP16（2024）单链三级结构预测任务中经生物安全审查剔除 7 项后保留 **53 个靶标（对应 75 个官方 CASP16 评测单元）**。每次会话给智能体提供 1 条氨基酸序列、3 小时与 1 物理 CPU 核心（断网、禁止调用或训练任何辅助神经网络），要求输出完整重原子坐标文件 `model.pdb`，期间可调用多视角 3D 渲染器与传统分子力场（或 Rosetta）立体化学/能量反馈。评测分为两轨：**闭卷（Closed-book）**完全屏蔽外部数据库，测纯参数化知识与物理几何建模；**开卷（Open-book）**提供严格截止至靶标发布前的 Protein Data Bank（PDB）结构库、UniRef30/BFD/MGnify 序列库及 HH-suite、MMseqs2、HMMER 检索工具，测生物大数据同源检索与模板建模工作流。
- **相比既有基准**：相比混合多种科学问答或允许任意调用现成预测器的通用科研套件（[HEP-Ex-Bench](hep-ex-bench.md)、[DeltaScience](deltascience.md)）及零星演示案例，Dream-Folding-Bench 用 75 个官方 CASP16 单元、严格时间截断 PDB 镜像、确定性结构几何指标（GDT_TS、TM-score、lDDT）与模板相似度四分层（近模板/远模板/部分模板/无模板），首次把“智能体蛋白折叠”转化为可复现、可与 AlphaFold 3 直接对标的科学数据基准。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Dream-Folding-Bench 在 3 大厂商框架下对 12 款前沿编程智能体开展开卷与闭卷双轨三次重复运行（主表总计超 3,700 场 3 小时靶标会话），并针对能量反馈器与模板可得性做了定量拆解。

- **评测协议与控制**：12 款智能体覆盖 Anthropic 5 款（`Claude Fable 5.2`、`Fable 5.1`、`Opus 5.5`、`Opus 5`、`Sonnet 5.5`，均在 `Claude Code` 最高强度运行）、Google 6 款（`Gemini 4 Neon`、`Argon`、`Carbon`、`Hydrogen`、`3.8 Flash`、`3.1 Pro`，均在 `Gemini CLI` 运行）与 OpenAI 1 款（`GPT-6.2 Sol`，在 `Codex CLI` 最高强度运行）。主实验使用传统分子力场反馈、每设定跑 3 轮（`GPT-6.2 Sol` 闭卷 2 轮），缺失或非法 PDB 计 0 分，汇报 75 个 CASP16 单元均值 ± 标准差；另在 4 款 Claude 模型上对比切换 Rosetta 能量反馈（表 2）。
- **模板分层与外部参照**：通过 MMseqs2 在发布前 PDB 中检索最佳命中，将 53 个靶标分为近模板（4）、远模板（11）、部分模板（16）与无模板（22）四层，并与官方 CASP16 专用神经网络预测器（`Yang-Server` 86.9、`AlphaFold 3` 85.4、`ColabFold` 82.7）同尺度对照。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表1：Dream-Folding-Bench 53 项 CASP16 靶标（75 个官方评测单元，3 小时单 CPU，禁止神经网络，传统力场反馈）上 12 款前沿编程智能体在闭卷与开卷设定的平均 GDT_TS（0–100）、TM-score 与 lDDT（按开卷 GDT_TS 排序；同期 CASP16 专用预测器 AlphaFold 3 开卷 GDT_TS 为 85.4）。

| 模型与框架 | 闭卷 GDT_TS | 闭卷 TM | 开卷 GDT_TS | 开卷 TM | 开卷 lDDT | 双轨均值 GDT_TS |
|---|---|---|---|---|---|---|
| Claude Fable 5.2 (Claude Code) | 24.1 | 0.32 | 56.9 | 0.65 | 55.2 | 40.5 |
| Gemini 4 Neon (Gemini CLI) | 19.5 | 0.26 | 55.3 | 0.64 | 54.1 | 37.4 |
| GPT-6.2 Sol (Codex CLI) | 17.7 | 0.23 | 53.3 | 0.61 | 51.9 | 35.5 |
| Claude Sonnet 5.5 (Claude Code) | 18.4 | 0.25 | 52.7 | 0.60 | 50.9 | 35.5 |
| Claude Opus 5.5 (Claude Code) | 20.3 | 0.27 | 52.5 | 0.60 | 50.8 | 36.4 |
| Claude Opus 5 (Claude Code) | 18.4 | 0.24 | 51.8 | 0.60 | 49.7 | 35.1 |
| Claude Fable 5.1 (Claude Code) | 18.0 | 0.24 | 49.7 | 0.57 | 48.0 | 33.9 |
| Gemini 4 Argon (Gemini CLI) | 14.7 | 0.20 | 46.9 | 0.55 | 45.4 | 30.8 |
| Gemini 4 Carbon (Gemini CLI) | 15.4 | 0.21 | 46.6 | 0.54 | 45.3 | 31.0 |
| Gemini 3.8 Flash (Gemini CLI) | 13.6 | 0.17 | 40.0 | 0.47 | 39.8 | 26.8 |
| Gemini 4 Hydrogen (Gemini CLI) | 5.3 | 0.07 | 36.0 | 0.42 | 34.5 | 20.7 |
| Gemini 3.1 Pro (Gemini CLI) | 9.1 | 0.11 | 32.1 | 0.37 | 31.1 | 20.6 |

结果打破了“通用编程智能体无法做硬核三维结构建模”的固有印象，同时也精准划定了其能力断崖：在开卷设定下，访问生物结构/序列库与检索工具使头部智能体暴涨 30 余分，`Claude Fable 5.2 (Claude Code)` 以 **56.9 GDT_TS**（TM 0.65、lDDT 55.2）领跑全部 12 款智能体，并同步在闭卷设定以 **24.1 GDT_TS** 夺冠（双轨均值 40.5）；`Gemini 4 Neon (Gemini CLI)` 以开卷 **55.3**（闭卷 19.5）紧随其后，`GPT-6.2 Sol (Codex CLI)` 以 **53.3** 居第三，`Claude Sonnet 5.5`（52.7）与 `Opus 5.5`（52.5）居四五位。然而整体仍落后 `AlphaFold 3`（85.4）近 30 分，且模板分层（§4.2）揭示强烈依赖性：在有近同源模板的 4 个靶标上头部智能体可达约 80 GDT_TS 逼近 AlphaFold 3，但在 22 个无模板靶标上均值跌至 AlphaFold 3 的一半以下。此外表 2 证实将反馈器从分子力场换为 Rosetta 仅带来 −1.5 至 +0.7 分波动，且两者在会话内辨别“同智能体两次尝试孰优”时几乎仅略高于随机猜测——说明**缺少有效的中途结构质量校验信号**是核心瓶颈。

[arXiv:2612.05675v1](https://arxiv.org/html/2612.05675v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

Dream-Folding-Bench 为无神经网络辅助的科学结构数据智能体建立了高透明度的标准化基准，但单一科学问题形态、厂商样本不均与时间截断后预训练记忆风险构成解释边界。

- **边界与混杂**：基准聚焦单链蛋白三级结构预测（53 靶标、不含多聚体复合物与配体结合），虽有严格前发布 PDB 镜像截断，但 CASP16 靶标发布于 2024 年，2026 年训练的前沿模型可能已在闭卷或推理中接触过相关序列/文献讨论（不过闭卷 24.1 的低分说明单纯记忆远不足以还原坐标）；评测池含 6 款 Gemini、5 款 Claude、仅 1 款 OpenAI（`GPT-6.2 Sol`，未测 `GPT-6.2 Astra`）且无开源权重模型；同时 `Gemini 4 Hydrogen` 因框架频繁返回空响应导致得分可能被低估，各模型亦绑定在原生 CLI 框架中。
- **未覆盖缺口与下一步**：基准刻意禁止一切神经网络工具与 GPU 算力，尚未衡量“编程智能体编排混合神经+物理科学工具链”的上限，也未覆盖蛋白复合物、RNA 或配体对接；下一步控制应纳入 `GPT-6.2 Astra` 与前沿开源权重智能体、采用 CASP17 等全新发布后靶标消除任何时序记忆疑虑，并增设允许受控调用开源科学模型的对比轨道。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.05675v1](https://arxiv.org/html/2612.05675v1) · [GitHub](https://github.com/google-research/dream-folding-bench) · [Project](https://zhengkid.github.io/dream-folding-bench/)
