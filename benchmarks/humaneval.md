# HumanEval：手写 Python 单函数代码生成的功能正确性先驱基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2021-07-07` · [原始来源](https://arxiv.org/html/2107.03374v2)<br>
> **Codex-12B — Pass@1: 28.81%** (表1零样本最佳)；**Codex-12B — Pass@100: 72.31%** (表1百样本最佳)<br>
> <sub>表1与图1，164道手写Python单函数题，无偏pass@k（nucleus sampling top-p=0.95，T*=0.2用于pass@1、T*=0.8用于pass@100）。<em>监督微调变体 Codex-S-12B 在图1中达 37.7% Pass@1；默认每题仅平均 7.7 条单元测试，后续 EvalPlus 扩充测试后可暴露约 5–10 个百分点虚高。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](humaneval.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/humaneval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🧩 先驱 (Precursor) · `2021-07-07` |
| **核心考察** | 通过 164 道手写 Python 单函数编程题、沙箱单元测试执行与无偏 pass@k 估计量，评测代码模型依据文档字符串生成功能正确代码的基础能力。 |
| **评测维度** | `代码生成与算法` · `代码与研究仓库` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2107.03374) · [💻 代码](https://github.com/openai/human-eval) · [🏆 榜单](https://evalplus.github.io/leaderboard.html) · [📊 结构化结果 JSON](../data/results/humaneval.json) · [📚 引用 13,251](https://www.semanticscholar.org/paper/acbdbf49f9bc3f151b93d9ca9a06009f4f6eb269) |
| **相关评测** | [MBPP](mbpp.md) · [LiveCodeBench](livecodebench.md) · [E2E-SWE](e2e-swe.md) · [FeatureBench](featurebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/humaneval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/humaneval-light.svg" />
  <img alt="HumanEval 主轨道成绩对比图（Pass@1 (%)）" src="../assets/charts/humaneval-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 22 条已记录结果 · 14 个骨干模型 · 已记录最佳：96.3%（直连 · o1-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/humaneval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文全文（评测框架、无偏 pass@k 推导、表 1–3 与第 6 节局限分析），并核验官方 GitHub 仓库与 EvalPlus 统一榜单原始 JSON；未复现实验。

[arXiv:2107.03374v2](https://arxiv.org/html/2107.03374v2) · [Official code](https://github.com/openai/human-eval) · [EvalPlus Leaderboard](https://evalplus.github.io/leaderboard.html)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

HumanEval 将代码大模型的评测核心从表面文本相似度（如 BLEU、精确匹配）转向**可执行的功能正确性**，奠定了此后整个 Coding & SWE 基准谱系的测量范式。

- **手写防泄漏题集与任务构造**：OpenAI Codex 论文针对 GitHub 语料预训练容易直接背诵公开竞赛解的问题，专门手工编写了 164 道自包含 Python 编程题。每道题包含函数签名、自然语言文档字符串（常附输入输出示例）、参考实现与单元测试（平均每题 7.7 条测试），考察语言理解、基础算法与简单数学逻辑。
- **无偏 `pass@k` 统计估计量**：论文指出直接计算 $1 - (1 - \hat{p})^k$ 存在高方差与偏差，因而提出从 $n \ge k$ 个生成样本中统计正确数 $c$ 并按 $1 - \binom{n-c}{k}/\binom{n}{k}$ 计算无偏 `pass@k`，并将生成代码放入隔离沙箱（禁止网络与文件系统破坏）执行验证。
- **相比前代基准的谱系演化**：相比早期基于 GitHub 语料表面匹配的代码补全/翻译基准（如 CodeXGLUE）或依赖公开竞赛站点的 APPS，HumanEval 以极简可复现的函数级执行验证确立了通用代码生成基准的第一代坐标系，直接催生了 MBPP、EvalPlus（HumanEval+）、BigCodeBench 与 LiveCodeBench 等后续演化。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

HumanEval 评测在原始论文与后续标准化榜单中存在明确的解码与测试协议差异，对比分数时必须固定同一协议框架。

- **原论文采样协议（2021）**：原论文将函数头、签名与文档字符串拼接为提示词，使用 nucleus sampling（top-p=0.95）生成样本并在遇到 `\nclass`、`\ndef`、`\n#`、`\nif`、`\nprint` 等停止符时截断；同时按 $k$ 调优采样温度（`pass@1` 使用 $T^*=0.2$，`pass@100` 使用 $T^*=0.8$，监督微调版 Codex-S 使用 $T^*=0$ 与 $T^*=1$）。
- **现代统一榜单协议（EvalPlus）**：现代模型普遍采用贪婪解码（temperature=0）报告 `Pass@1`，且由于不同指令模型输出的 Markdown 代码块与辅助解释格式差异极大，EvalPlus 通过统一代码抽取清洗与相同沙箱实现跨模型公平对比，并额外提供测试数放大 80 倍的 `HumanEval+` 以检验边界条件过拟合。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

EvalPlus 统一贪婪解码评测（164 题原始 HumanEval 单元测试与 80 倍增强测试 HumanEval+）；原论文表 1 历史基线（2021，T=0.2）在文末单独对比，不混排。

| 模型 | HumanEval Base Pass@1（%） | HumanEval+ Pass@1（%） |
|---|---|---|
| o1-preview | 96.3 | 89.0 |
| o1-mini | 96.3 | 89.0 |
| GPT-4o (2024-08) | 92.7 | 87.2 |
| Qwen2.5-Coder-32B-Instruct | 92.1 | 87.2 |
| DeepSeek-V3 | 91.5 | 86.6 |
| GPT-4-Turbo (2024-04) | 90.2 | 86.6 |
| DeepSeek-V2.5 | 90.2 | 83.5 |
| Gemini 1.5 Pro (002) | 89.0 | 79.3 |

来源：[EvalPlus standardized HumanEval & HumanEval+ leaderboard (results.json) + Codex Table 1](https://evalplus.github.io/leaderboard.html)。

- **从 2021 起步到现代饱和的跨代跃迁**：2021 年原论文表 1 中，`Codex-12B` 零样本仅达 `28.81%` Pass@1（`46.81%` Pass@10、`72.31%` Pass@100；监督微调版 `Codex-S-12B` 为 `37.7%` Pass@1，远高于同期 `GPT-J 6B` 的 `11.62%` 与 `GPT-Neo 2.7B` 的 `6.41%`）。而在 EvalPlus 统一榜单上，`o1-preview` 与 `o1-mini` 已达 `96.3%` Base Pass@1，`GPT-4o`（`92.7%`）、`Qwen2.5-Coder-32B-Instruct`（`92.1%`）与 `DeepSeek-V3`（`91.5%`）均突破 90%，164 题中仅剩个位数差异，区分度已高度饱和。
- **弱测试虚高与替代解释**：对比同表 `HumanEval Base` 与 `HumanEval+` 两列可见，测试强度提升 80 倍后几乎所有前沿模型都下降 3.6–9.7 个百分点（如 `o1-preview` 从 `96.3%` 降至 `89.0%`，`Gemini 1.5 Pro` 从 `89.0%` 降至 `79.3%`），证明原始每题 7.7 条测试无法充分拦截边界条件缺陷，且高分本身混杂了公开题目进入预训练/后训练语料的污染效应。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

HumanEval 的分数上限仅证明模型能够完成简短、无外部依赖的孤立 Python 函数补全，不能用来外推真实软件工程能力或前沿推理模型的相对强弱。

- **边界与混杂因素**：第一，164 题体量过小，单题即占 `0.61%`，模型间 1–2 个百分点的差距缺乏统计稳定性；第二，自 2021 年公开以来该题集已在互联网与训练语料中广泛流传，数据污染与模板过拟合难以排除；第三，所有题目均不依赖第三方库、跨文件上下文、终端交互或多步调试（原论文第 6 节的合成链实验亦表明 Codex 随文档指令链长度增加呈指数退化）。
- **未覆盖缺口与下一坐标**：HumanEval 留下的空白直接指向四个后续坐标：更严格的防污染时间窗竞赛题（LiveCodeBench）、真实第三方库调用组合（BigCodeBench）、多语言多轮代码编辑（Aider Polyglot）以及全仓库可执行 Issue 修复与系统运维（SWE-bench 系列与 Terminal-Bench）。
<!-- EVIDENCE:limitations:END -->
