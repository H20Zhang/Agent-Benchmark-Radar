# MBPP：众包入门级 Python 程序合成与断言测试先驱基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2021-08-16` · [原始来源](https://arxiv.org/html/2108.07732v1)<br>
> **Google 137B LM (2-shot) — Problems Solved (pass@80): 59.0%** (表1少样本最高)；**Google 137B LM (Edited 100) — Problems Solved (pass@80): 79%** (表2人工清洗子集对比原题63%)<br>
> <sub>表1与第4节，500道MBPP测试集，137B通用语言模型在T=0.5下生成80个样本的任意通过率（pass@80，2-shot 59.0%、3-shot 58.4%、最优提示59.6%）。<em>原论文报告 80 样本任意通过率而非贪婪 Pass@1，且单样本通过率仅 15.14%–16.77%；切勿将原始 500 题 pass@80 与现代 Sanitized MBPP 贪婪 Pass@1 直接比较。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mbpp.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mbpp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🧩 先驱 (Precursor) · `2021-08-16` |
| **核心考察** | 由 974 道众包入门级 Python 编程题组成，每题配有自然语言描述与 3 条断言测试，系统检验少样本/微调代码合成、提示清晰度敏感性与人机协作纠错。 |
| **评测维度** | `代码生成与算法` · `代码与研究仓库` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2108.07732) · [💻 代码](https://github.com/google-research/google-research/tree/master/mbpp) · [🏆 榜单](https://evalplus.github.io/leaderboard.html) · [📊 结构化结果 JSON](../data/results/mbpp.json) · [📚 引用 5,277](https://www.semanticscholar.org/paper/a38e0f993e4805ba8a9beae4c275c91ffcec01df) |
| **相关评测** | [HumanEval](humaneval.md) · [LiveCodeBench](livecodebench.md) · [E2E-SWE](e2e-swe.md) · [FeatureBench](featurebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mbpp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mbpp-light.svg" />
  <img alt="MBPP 主轨道成绩对比图（Pass@1 (%)）" src="../assets/charts/mbpp-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 16 条已记录结果 · 8 个骨干模型 · 已记录最佳：95.5%（直连 · o1-preview） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mbpp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文全文（数据集构造、244M–137B 缩放实验、表 1–6 与第 9 节局限讨论），并核验官方代码目录与 EvalPlus 统一榜单 JSON；未复现实验。

[arXiv:2108.07732v1](https://arxiv.org/html/2108.07732v1) · [Official code](https://github.com/google-research/google-research/tree/master/mbpp) · [EvalPlus Leaderboard](https://evalplus.github.io/leaderboard.html)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

MBPP（Mostly Basic Programming Problems）由 Google Research 在 HumanEval 后一个月发布，将通用自然语言预训练模型（而非纯代码微调模型）的程序合成、代码执行推演与人机多轮对话纠错纳入同一执行验证框架。

- **众包规模与显式划分**：基准包含 974 道面向入门级程序员的 Python 短函数题，划分为 500 道测试题、374 道微调训练集、90 道验证集与 10 道少样本提示样例，每题提供自然语言任务描述、参考程序以及 3 条 `assert` 断言测试用例；作者还构建了 23,914 道 MathQA-Python 题目用于对比。
- **从一次性合成到人机对话与语义执行探测**：除标准程序合成外，论文在第 5 节评测了最多 5 轮自然语言人工反馈下的交互式修复（4 轮人类提示即可把单样本解决率从 30% 提至 65% 以上），并在第 6 节检验 137B 模型直接预测程序执行输出的能力，揭示模型虽能生成正确代码却难以精确模拟执行语义（表 5 仅 15.6%–28.8%）。
- **相比既有基准的演化**：与同月略早发布的 HumanEval（164 道专家手写题、无官方训练集）相比，MBPP 将题量扩大近 6 倍并提供显式 train/val/test 划分以支持微调与少样本对比，同时系统验证了 BLEU 分数与功能正确性几乎无关（第 4.7 节），推动社区彻底转向执行测试评测。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

MBPP 的历史分数与现代榜单存在两处关键协议分叉：题集版本（原始 500 题 vs 人工清洗 Sanitized 子集）以及采样与测试强度。

- **原论文协议（2021）**：使用 244M 至 137B 通用稠密 Transformer，在少样本提示（0–3 shot）或 374 题小步长微调（100 步）下，以温度 `T=0.5` 每题采样 **80 次**，报告“80 样本中至少 1 个通过 3 条断言”的题目解决率与单样本通过率。
- **Sanitized 子集与 EvalPlus 协议**：因原始众包题存在大量歧义与隐含函数名约定，作者发布人工核验清洗版（Sanitized MBPP），EvalPlus 进一步选取其中 378 题并采用统一贪婪解码 `Pass@1`，同时以 35 倍测试扩增构造 `MBPP+` 检测模型是否仅靠硬编码或浅层匹配蒙混过 3 条断言。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

EvalPlus 统一贪婪解码 Pass@1（Sanitized MBPP 378 题基础断言测试与 35 倍增强测试 MBPP+）；原论文表 1–2 的 137B 80 样本通过率在分析中单独给出。

| 模型 | MBPP Base Pass@1（%） | MBPP+ Pass@1（%） |
|---|---|---|
| o1-preview | 95.5 | 80.2 |
| o1-mini | 93.1 | 78.8 |
| Qwen2.5-Coder-32B-Instruct | 90.5 | 77.0 |
| Gemini 1.5 Pro (002) | 89.7 | 74.6 |
| DeepSeek-Coder-V2-Instruct | 89.4 | 75.1 |
| Claude 3.5 Sonnet (2024-06) | 89.4 | 74.3 |
| Claude 3 Opus | 89.4 | 73.3 |
| DeepSeek-V2.5 | 87.6 | 74.1 |

来源：[EvalPlus standardized Sanitized MBPP & MBPP+ leaderboard (results.json) + Austin et al. Tables 1–2](https://evalplus.github.io/leaderboard.html)。

- **基础断言高度饱和，但 35 倍增强测试暴露巨大落差**：在 EvalPlus 统一榜单的 Sanitized MBPP Base 上，`o1-preview`（`95.5%`）、`o1-mini`（`93.1%`）与 `Qwen2.5-Coder-32B-Instruct`（`90.5%`）均已突破 90%；但一旦切换至 `MBPP+`，所有模型骤降 **13.5–16.1 个百分点**（如 `o1-preview` 从 `95.5%` 跌至 `80.2%`，`Claude 3 Opus` 从 `89.4%` 跌至 `73.3%`），跌幅显著高于 HumanEval 到 HumanEval+，直接坐实原题仅 3 条 `assert` 的严重假阳性问题。
- **原论文关键发现与提示噪声证据**：2021 年原论文表 1 显示 137B 通用模型在 2-shot/3-shot 下 `pass@80` 达 `59.0%`/`58.4%`（0-shot 仅 `43.2%`），但单样本通过率仅 `15.14%–16.77%`；表 2 更在 100 道配对题上证明，仅经人工消除歧义编辑后，137B 模型的解决率就从 `63%` 飙升至 `79%`（68B 从 `48%` 升至 `61%`，8B 从 `35%` 升至 `45%`），揭示了众包规格噪声对分数的巨大混杂。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MBPP 的高分仅反映模型对简短单函数 Python 语法与常见面试式操作（如字符串处理、列表排序）的掌握，无法衡量真实多库工程、长程调试或系统级架构能力。

- **边界与混杂因素**：第一，原版每题仅 3 条 `assert` 断言，极易发生断言过拟合（原论文第 4.5 节即明确指出该现象，EvalPlus 亦证实 14–16 个百分点虚高）；第二，原始众包表述含糊且常将函数签名藏在测试用例中，不同论文混用原始 500 题、Sanitized 427 题或 EvalPlus 378 题会导致不可比；第三，自 2021 年公开以来污染严重且题目偏短小简单。
- **未覆盖缺口与下一坐标**：MBPP 留下的核心缺口推动了两条演化路线：一是函数级向复杂多库组合与防污染动态题集升级（BigCodeBench、LiveCodeBench），二是跳出孤立函数走向真实仓库级补丁生成与测试验证（SWE-bench 家族）。
<!-- EVIDENCE:limitations:END -->
