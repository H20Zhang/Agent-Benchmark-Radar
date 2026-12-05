# Aider Polyglot：六语言高难代码编辑与 Diff 格式遵循基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-12-21` · [原始来源](https://aider.chat/2024/12/21/polyglot.html)<br>
> **o1-2024-12-17 (high, diff) — 2-Try Pass Rate: 61.7%** (首版最佳（格式遵循率91.5%）)；**Claude 3.5 Sonnet (2024-10-22, diff) — 2-Try Pass Rate: 45.3%** (首版次佳（格式遵循率100.0%）)<br>
> <sub>Aider 首版发布博客（225 道六语言高难 Exercism 题，2 次尝试 pass_rate_2，覆盖 10 款主流编程模型）。<em>不同模型可选用各自最优编辑格式（diff / diff-fenced / whole），后续榜单亦包含双模型 architect 组合，比较单模型时须剔除双模型项。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](aider-polyglot.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/aider-polyglot.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · ↗ 过渡 (Transition) · `2024-12-21` |
| **核心考察** | 从 C++、Go、Java、JavaScript、Python 与 Rust 六种语言的 697 道 Exercism 题中精选最难的 225 题，联合评测两轮测试修复通过率、代码编辑格式遵循与运行成本。 |
| **评测维度** | `代码生成与算法` · `调试与缺陷修复` · `多语言代码工程` · `代码与研究仓库` · `执行成功` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://aider.chat/2024/12/21/polyglot.html) · [💻 代码](https://github.com/Aider-AI/polyglot-benchmark) · [🏆 榜单](https://aider.chat/docs/leaderboards/) · [📊 结构化结果 JSON](../data/results/aider-polyglot.json) |
| **相关评测** | [Multi-SWE-bench](multi-swe-bench.md) · [LiveCodeBench](livecodebench.md) · [SWE-bench Multilingual](swe-bench-multilingual.md) · [E2E-SWE](e2e-swe.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/aider-polyglot-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/aider-polyglot-light.svg" />
  <img alt="Aider Polyglot 主轨道成绩对比图（Pass Rate 2 (%)）" src="../assets/charts/aider-polyglot-light.svg" width="100%" />
</picture>

<sub>Pass Rate 2 (%) · 16 条已记录结果 · 15 个骨干模型 · 已记录最佳：88%（Aider (diff) + (high) / GPT-5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/aider-polyglot.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已完整阅读 Aider Polyglot 首版官方技术博客（697→225 逆向难度筛选法、六语言分布与首版 10 模型表），并核验官方 polyglot_leaderboard.yml 全部 69 条实时记录；未复现实验。

[Official Launch Post (2024-12-21)](https://aider.chat/2024/12/21/polyglot.html) · [Official Aider Leaderboard](https://aider.chat/docs/leaderboards/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Aider Polyglot 针对原版 133 题纯 Python 编辑基准在 2024 年底突破 84% 迅速饱和的问题，引入**多语言覆盖 + 模型投票逆向难筛 + 真实编辑器补丁格式遵循**的实用代码编辑基准。

- **逆向难度筛选 697 → 225 题**：作者汇总 Exercism 平台上 C++、Go、Java、JavaScript、Python、Rust 六种语言的全部 697 道编程练习，让 7 款 2024 年底主流编程模型（Claude 3.5 Sonnet、Haiku、o1-mini、DeepSeek、GPT-4o、Qwen2.5-Coder-32B、GPT-4o-mini）逐一作答。剔除 7 个模型全对的 258 道简单题后，严格保留“最多被 3 个模型解出”的 225 道最难题（其中 66 题当时 0 模型解出；按语言分布为 JS 49、Java 47、Go 39、Python 34、Rust 30、C++ 26）。
- **联合检验编辑格式与二轮纠错**：不同于只抽一段裸函数的 HumanEval，Aider Polyglot 要求模型通过真实终端配对编程工具 Aider 按结构化编辑协议（如 SEARCH/REPLACE `diff`、`diff-fenced` 或 `whole` 整文件重写）修改源文件；若首轮未通过官方单元测试，则把编译器/测试报错回传给模型进行第二轮修复（`pass_rate_2`），并同步核算全部 225 题的真实 API 成本。
- **相比前代基准的演化**：在函数级算法基准（HumanEval/LiveCodeBench）与重型 Docker 仓库基准（SWE-bench）之间，Aider Polyglot 填补了“轻量多语言 + 真实文件编辑协议 + 成本性价比”这一对 IDE/CLI 编程助手极为关键的过渡维度。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Aider Polyglot 榜单虽然执行环境高度轻量化且可复现，但对比模型时必须注意三项核心实验变量：

- **首轮（Pass 1）与二轮（Pass 2）区分**：所有模型先在无测试报错下生成第 1 轮修改（`Pass 1`），仅失败项获得报错反馈进入第 2 轮（`Pass 2`）。部分强推理模型二轮反弹极其惊人（如 `o4-mini high` 从 `19.6%` 暴涨至 `72.0%`，增幅达 +52.4 pp）。
- **编辑格式与单/双模型控制**：榜单允许每个模型选择其格式最稳的编辑方式（如 Gemini 2.5 Pro 选用 `diff-fenced`，GPT-5 与 Claude 选用 `diff`），且官方 YAML 中混入了 `architect` 双模型组合（如 `o3 (high) + gpt-4.1` 达 `78.2%`），我们的主表已严格剔除双模型项以保证单模型可比性。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 polyglot_leaderboard.yml 单模型评测（225 道六语言高难 Exercism 题），同时汇报首轮通过率（Pass 1）、测试报错修复后二轮通过率（Pass 2）与全套 225 题 API 成本（美元）。

| 模型（编辑格式） | 首轮通过率（%） | 二轮通过率（%） | 总成本（$） |
|---|---|---|---|
| GPT-5 (high, diff) | 52.0 | 88.0 | 29.08 |
| GPT-5 (medium, diff) | 49.8 | 86.7 | 17.69 |
| o3-pro (high, diff) | 43.6 | 84.9 | 146.32 |
| Gemini 2.5 Pro 06-05 (32k think, diff-fenced) | 44.9 | 83.1 | 49.88 |
| o3 (high, diff) | 40.0 | 81.3 | 21.23 |
| Grok-4 (high, diff) | 40.9 | 79.6 | 59.62 |
| DeepSeek-V3.2-Exp (Reasoner, diff) | 39.6 | 74.2 | 1.30 |
| o4-mini (high, diff) | 19.6 | 72.0 | 19.64 |
| Claude Opus 4 (32k think, diff) | 37.3 | 72.0 | 65.75 |

来源：[Aider-AI/aider polyglot_leaderboard.yml (225 tasks, single-model runs)](https://aider.chat/docs/leaderboards/)。

- **九个月内从 61.7% 冲上 88.0%，再次逼近饱和**：2024 年 12 月首版发布时，`o1 (high)` 以 `61.7%` 遥遥领先 `Claude 3.5 Sonnet`（`45.3%`）、`GPT-4o`（`15.1%`）与 `Qwen2.5-Coder-32B-Instruct`（`8.0%`，格式遵循率仅 71.6%）。到 2025 年下半年，`GPT-5 (high)` 已将二轮通过率推至 `88.0%`（首轮 `52.0%`，`$29.08`），`GPT-5 (medium)` 达 `86.7%`（`$17.69`），`o3-pro (high)` 达 `84.9%`（`$146.32`），`Gemini 2.5 Pro 06-05` 达 `83.1%`（`$49.88`），`o3 (high)` 达 `81.3%`——225 题中仅剩 27 题未解，标志着单练习多语言编辑再次迈入饱和区间。
- **性价比前沿的惊人分化**：同期成本差距高达百倍以上——开源权重 `DeepSeek-V3.2-Exp (Reasoner)` 仅花费 **`$1.30`** 便取得 `74.2%` 的二轮通过率，高于耗资 `$65.75` 的 `Claude Opus 4 (32k think)`（`72.0%`）与耗资 `$19.64` 的 `o4-mini (high)`（`72.0%`），凸显了在同等准确率下推理经济性的剧烈演进。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

Aider Polyglot 有效检验了多语言精确文件编辑与报错自修复，但其 88% 高分不能外推至大型代码库架构修改或未知依赖排障。

- **边界与混杂因素**：第一，全部 225 道题均来自公开网站 Exercism，原题解与测试用例长期存在于互联网与训练集中，对 2025–2026 模型存在显著污染风险；第二，每道题仍是单文件/孤立练习级规模，无需跨数百文件定位缺陷或处理复杂构建/数据库环境；第三，模型间选用不同编辑格式（`diff` vs `diff-fenced` vs `whole`）与推理预算，且官方榜单自 2025 年 10 月后更新放缓。
- **未覆盖缺口与下一坐标**：要在多语言维度突破孤立练习饱和并检验真实仓库级能力，需要转向多语言真实 GitHub Issue 基准（Multi-SWE-bench、SWE-bench Multilingual）以及企业级跨文件长程任务（SWE-bench Pro）。
<!-- EVIDENCE:limitations:END -->
