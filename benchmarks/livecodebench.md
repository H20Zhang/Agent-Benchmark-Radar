# LiveCodeBench：防污染时间戳与四维能力算法编程基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-03-12（v2：2024-06-06）` · [原始来源](https://arxiv.org/html/2403.07974v2)<br>
> **GPT-4o (2024-05-13) — Code Generation Pass@1: 41.90%** (表3代码生成最佳)；**GPT-4o (2024-05-13) — Self-Repair Pass@1: 49.10%** (表4自修复最佳)<br>
> <sub>论文 v2 表 3–6，覆盖 2023-05 至 2024-05 的防污染时间窗评测（代码生成 511 题/无污染子窗 349 题，Pass@1，T=0.2，n=10 样本）。<em>原论文 v2 评估于推理模型（o1/o3/R1）出现之前；后续官方榜单 v6 已扩展至 1,055 题且时间窗不同，切勿将不同截止日期窗口的 Pass@1 直接混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](livecodebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/livecodebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🏛️ 基石 (Foundation) · `2024-03-12` |
| **核心考察** | 从 LeetCode、AtCoder 与 CodeForces 持续采集带发布时间戳的竞赛题，围绕代码生成、自修复、代码执行与测试输出预测四类场景提供防污染算法评测。 |
| **评测维度** | `代码生成与算法` · `调试与缺陷修复` · `测试生成与验证` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2403.07974) · [💻 代码](https://github.com/LiveCodeBench/LiveCodeBench) · [📦 数据](https://huggingface.co/datasets/livecodebench/code_generation_lite) · [🏆 榜单](https://livecodebench.github.io/leaderboard.html) · [📊 结构化结果 JSON](../data/results/livecodebench.json) · [📚 引用 2,940](https://www.semanticscholar.org/paper/afe0998d191f3ea8490c7df100a3ffc5dcc62c5e) |
| **相关评测** | [CyberPlayground](cyberplayground.md) · [KernelQuest](kernelquest.md) · [MedSWE-Bench](medswe-bench.md) · [PatchBench](patchbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/livecodebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/livecodebench-light.svg" />
  <img alt="LiveCodeBench 主轨道成绩对比图（Pass@1 (%)）" src="../assets/charts/livecodebench-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 18 条已记录结果 · 12 个骨干模型 · 已记录最佳：80.18%（Direct (High) / o4-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/livecodebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文全文（四类评测场景、竞赛采集与防污染分析、表 1–6 及第 7 节局限），并核验官方 GitHub 与 livecodebench.github.io 实时原始 JSON（1,055 题）；未复现实验。

[arXiv:2403.07974v2](https://arxiv.org/html/2403.07974v2) · [Official code](https://github.com/LiveCodeBench/LiveCodeBench) · [Official Leaderboard v6](https://livecodebench.github.io/leaderboard.html)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

LiveCodeBench 针对 HumanEval 与 MBPP 静态题集严重污染且仅考察单向“自然语言→代码”的缺陷，开创了**按竞赛发布时间戳动态切片防污染**与**四维综合代码能力评测**的现代范式。

- **带时间戳的持续题流**：从 LeetCode、AtCoder 与 CodeForces 持续收集公开竞赛题，并记录每道题的准确发布日期（v2 论文含 511 题、平均每题 17.0 条测试；官方实时榜单至 v6 已累积至 1,055 题，覆盖 2023-05 至 2025-04）。通过仅截取模型知识截止日之后的题目窗口，可直接暴露潜在数据污染（论文图 1 清晰展示 DeepSeek-Instruct 在 2023-09 之后、GPT-4o 在 2023-11 之后成绩骤降的污染断崖）。
- **超越生成的四维能力场景**：除标准代码生成（Code Generation）外，基准还构造了错误反馈自修复（Self-Repair，将执行报错/超时/错答回传模型修复）、代码执行推演（Code Execution，479 个真实人类解样本，测试无/含 CoT 的输出预测）以及测试输出预测（Test Output Prediction，442 题，解耦测试输入与断言输出）。
- **相比前代基准的演进**：相比静态且饱和的 HumanEval/MBPP 与无时间戳防污染控制的 APPS，LiveCodeBench 将“时间防污染”确立为动态评测一等公民，直接启发了 SWE-bench-Live、EvoBrowseComp 等跨领域活水基准。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

LiveCodeBench 的比较有效性高度依赖**严格对齐题目时间窗**与明确披露测试时推理算力。

- **原论文评测协议**：涵盖 18 个基座模型与 34 个指令微调模型（1.3B–70B 及闭源 API），使用零样本提示（基座模型配 1-shot），每题采样 `n=10`（`T=0.2`、`top_p=0.95`）计算无偏 `Pass@1`；LeetCode 采用函数签名接口，AtCoder/CodeForces 采用标准输入输出 `stdin/stdout`。
- **榜单时间窗与算力混杂控制**：官方榜单允许交互切换时间窗口（如全量 1,055 题 vs v6 近窗 2024-08 至 2025-05 的 454 题）。不同模型在全量窗与近窗之间普遍相差 **7–14 个百分点**，既有新题难度分布变化也包含旧题记忆污染，因此跨模型比较必须锁定完全一致的时间窗并显式标注推理档位（如 `High` vs `Medium`）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 livecodebench.github.io v6 原始评测数据：对比 2024-08 至 2025-05 防污染窗口（454 题）与全量题库（1,055 题）的 Pass@1（%）。

| 模型 | v6 防污染窗 Pass@1（454题，%） | 全量题库 Pass@1（1,055题，%） |
|---|---|---|
| o4-mini (High) | 80.18 | 87.30 |
| o3 (High) | 75.77 | 84.74 |
| o4-mini (Medium) | 74.23 | 84.45 |
| Gemini-2.5-Pro-06-05 | 73.57 | 84.27 |
| DeepSeek-R1-0528 | 73.06 | 84.36 |
| EXAONE-4.0-32B | 70.04 | 80.88 |
| OpenReasoning-Nemotron-32B | 69.80 | 80.96 |
| o3-mini (High) | 67.40 | 77.73 |
| Qwen3-235B-A22B | 65.86 | 80.38 |

来源：[livecodebench.github.io/performances_generation.json (Release v6: n=454 Aug 2024–May 2025 vs n=1,055 All)](https://livecodebench.github.io/leaderboard.html)。

- **推理模型改写算法编程上限**：在 2024 年 6 月原论文 v2 表 3 中，非推理旗舰 `GPT-4o` 仅得 `41.90%`（`GPT-4-Turbo` `41.10%`、`Gemini 1.5 Pro` `33.00%`、`Claude 3 Opus` `32.80%`；Hard 题普遍低于 5%）。进入长思维链推理时代后，v6 防污染窗（454 题）迅速被推高至 `o4-mini (High)` `80.18%`、`o3 (High)` `75.77%`、`Gemini-2.5-Pro-06-05` `73.57%` 与开源权重 `DeepSeek-R1-0528` `73.06%`，甚至 32B 推理蒸馏模型 `EXAONE-4.0-32B`（`70.04%`）与 `OpenReasoning-Nemotron-32B`（`69.80%`）亦逼近 70%。
- **时间窗落差与四维分化**：上表所有模型在全量 1,055 题上的成绩均比 v6 防污染近窗高出 `7.1–14.5` 个百分点（如 `Qwen3-235B-A22B` `80.38%` vs `65.86%`），印证若不按时间戳过滤将严重高估真实泛化能力。原论文表 4–6 还表明，报错反馈自修复可使 `GPT-4o` 从 `41.90%` 升至 `49.10%`，而 CoT 对代码执行推演的增益极为悬殊（`GPT-4o` 从 `39.10%` 跃升至 `91.00%`）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

LiveCodeBench 80% 的成绩证明推理模型在单文件 Python 竞赛算法题上已接近高水平竞技能力，但仍不能代表真实工程中的多库调用、跨文件维护或终端系统排障。

- **边界与混杂因素**：第一，原论文第 7 节明确指出按较新模型截止日期切片会导致样本量收缩并引入约 `1–1.5%` 的自助抽样方差，且官方公开 JSON 停留在 2025 年 4 月题目（v6），对 2025 年下半年及 2026 年新模型已重新面临公开竞赛站污染风险；第二，所有代码生成题仅使用 Python 单语言且无外部第三方库依赖；第三，竞赛风格偏向纯算法技巧而非 API 组合、工程可读性或架构设计。
- **未覆盖缺口与下一坐标**：竞赛算法之外的缺口由库调用驱动的 BigCodeBench、多语言代码编辑的 Aider Polyglot，以及持续更新的仓库级活水基准 SWE-bench-Live 与更难的 ICPC/IOI 级 LiveCodeBench Pro 共同承接。
<!-- EVIDENCE:limitations:END -->
