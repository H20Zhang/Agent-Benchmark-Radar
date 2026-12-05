# SWE-bench：仓库级真实 GitHub Issue 修复评测基石

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2023-10-10` · [原始来源](https://arxiv.org/html/2310.06770v3)<br>
> **Claude 2 (BM25, v1) — % Resolved (Full 2,294): 1.96%** (首版 BM25 最佳)；**Claude 3 Opus (BM25, v3) — % Resolved (Full 2,294): 3.79%** (v3 论文表5最佳)<br>
> <sub>原论文第1节与表5（BM25 检索，2,294 题完整测试集；v1 首版最佳 Claude 2 为 1.96%，v3 增补 Claude 3 Opus 达 3.79%；Oracle 文件检索下 Claude 2 达 4.80%）。<em>原论文仅评测无交互 RAG/BM25 单轮补丁生成，未包含后续的多步终端执行智能体（如 SWE-agent、OpenHands）；后续人工审计表明原始测试集存在大量欠规格与过严测试样本。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🏛️ 基石 (Foundation) · `2023-10-10` |
| **核心考察** | 从 12 个主流开源 Python 仓库提取 2,294 个真实 GitHub Issue 与 PR 补丁任务，通过 fail-to-pass 与 pass-to-pass 单元测试执行奠定仓库级软件工程评测基石。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `调试与缺陷修复` · `代码与研究仓库` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2310.06770) · [💻 代码](https://github.com/SWE-bench/SWE-bench) · [📦 数据](https://huggingface.co/datasets/princeton-nlp/SWE-bench) · [🏆 榜单](https://www.swebench.com/) · [📊 结构化结果 JSON](../data/results/swe-bench.json) · [📚 引用 5,337](https://www.semanticscholar.org/paper/94a5f96308729e31c1ffbc0f0618db87795092fe) |
| **相关评测** | [SWE-bench Multilingual](swe-bench-multilingual.md) · [SWE-bench Verified](swe-bench-verified.md) · [SWE-Lancer](swe-lancer.md) · [SWE-bench-Live](swe-bench-live.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-light.svg" />
  <img alt="SWE-bench 主轨道成绩对比图（% Resolved）" src="../assets/charts/swe-bench-light.svg" width="100%" />
</picture>

<sub>% Resolved · 19 条已记录结果 · 11 个骨干模型 · 已记录最佳：52.62%（Sonar Foundation Agent / Claude Opus 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文全文（三阶段构建流水线、表 2–18 与第 7 节讨论），并核验官方 GitHub 仓库与 swebench.com 实时榜单 JSON；未复现实验。

[arXiv:2310.06770v3](https://arxiv.org/html/2310.06770v3) · [Official code](https://github.com/SWE-bench/SWE-bench) · [Official Leaderboard](https://www.swebench.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

SWE-bench 首次把代码评测的测量对象从几行自包含函数升级为**真实大型开源仓库的端到端 Issue 修复**，奠定了现代软件工程智能体（SWE Agent）评测的基石坐标系。

- **三阶段自动化挖掘流水线**：作者从 12 个高星 Python 仓库（Django、SymPy、scikit-learn、Sphinx、Matplotlib 等，仓库规模数万至八十万行代码）抓取 93,139 条合并 PR，经“关联真实 Issue 且改动测试文件”的属性过滤缩减至 11,407 条，再在隔离环境中应用测试补丁与参考补丁执行验证，要求至少存在 1 条从失败转为通过的 `FAIL_TO_PASS` 测试且全部 `PASS_TO_PASS` 回归测试不破坏，最终沉淀出 2,294 个测试实例（另含 6 个仓库 225 个开发实例与 300 题 Lite 子集）。
- **任务形式与评测指标**：模型接收原始 GitHub Issue 文本及该 PR 合并前的 `base_commit` 完整代码库，输出标准 `.patch` 补丁；评测引擎重置仓库、应用隐藏测试补丁与预测补丁并运行项目测试框架，仅当补丁成功应用且所有 `FAIL_TO_PASS` 与 `PASS_TO_PASS` 测试全部通过才计为解决（`% Resolved`）。
- **相比既有基准的演进**：相比 HumanEval、MBPP 等孤立函数合成基准以及仅靠相似度评分的 RepoBench，SWE-bench 首次要求跨文件检索定位、理解复杂框架语义并交付可通过真实回归测试的可执行补丁，直接催生了 SWE-agent、OpenHands、AutoCodeRover、Agentless 等整代代码智能体架构。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SWE-bench 的评测历经“单轮检索补丁生成”到“多步交互式终端智能体”的协议演进，官方完整 Test 榜单与原论文结果之间存在显著控制变量差异。

- **原论文无交互基线（表 5 与附录表 18）**：原论文将任务设为单轮检索生成（BM25 截断至 13k/27k/50k 上下文或给定金补丁改动文件的 Oracle 检索），且发现增大 BM25 噪声上下文反而导致 Claude 2 从 1.96% 跌至 1.22%（表 2），同时有大量模型补丁甚至无法通过 `git apply`（表 5 中 GPT-4-turbo 仅 26.90% 可应用）。
- **实时 Test 榜单协议**：swebench.com 完整 Test 榜单允许任意开源或闭源智能体在 Docker 沙箱中执行搜索、编辑与运行测试，但各提交在模型组合（如 SAGE 混合 Claude 4.5 Sonnet 与 GPT-5）、尝试次数（`1` 次 vs `2+` 次多次采样重排）以及是否经官方团队复核轨迹（`checked=True`）上均未统一，因而只能做系统级进展观测，不能直接归因于单一底层模型。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 swebench.com Full Test 榜单（完整 2,294 个 Python Issue 实例，按 % Resolved 排序）；各系统脚手架与尝试次数不同，原论文表 5 BM25 基线（1.97%–3.79%）单独分析。

| 系统 / 模型 | 完整集解决率（%） | 尝试次数 | 官方复核 |
|---|---|---|---|
| Sonar Foundation Agent + Claude 4.5 Opus | 52.62 | 1 | — |
| Salesforce AI Research SAGE (bash-only) | 44.25 | 2+ | — |
| Atlassian Rovo Dev (2025-06-05) | 41.98 | 1 | — |
| Amazon Q Developer Agent (v20250405-dev) | 37.10 | 2+ | — |
| SWE-agent 1.0 (Claude 3.7 Sonnet) | 33.83 | 1 | Yes |
| OpenHands + CodeAct v2.1 (Claude 3.5 Sonnet) | 29.38 | 1 | Yes |
| AutoCodeRover-v2.0 (Claude 3.5 Sonnet) | 24.89 | 1 | — |
| SWE-agent + Claude 3.5 Sonnet | 18.13 | 1 | Yes |

来源：[Official swebench.com Test Leaderboard (leaderboards.json, n=2,294) + Paper Table 5](https://www.swebench.com/)。

- **两年内从 1.96% 跃升至 52.62% 的范式跨越**：2023 年首版论文 BM25 设定下最高仅 `Claude 2` 的 `1.96%`（v3 表 5 增补 `Claude 3 Opus` 为 `3.79%`，`GPT-4-turbo` `1.31%`，`SWE-Llama 13B` `0.70%`；Oracle 检索最高 `Claude 2` `4.80%`）。引入交互式终端与定位修复脚手架后，官方 Test 完整集一路攀升：`SWE-agent + Claude 3.5 Sonnet` 达 `18.13%`、`OpenHands + CodeAct v2.1` 达 `29.38%`、`SWE-agent 1.0 + Claude 3.7 Sonnet` 达 `33.83%`，至 2025 年底 `Sonar Foundation Agent + Claude 4.5 Opus` 在单次尝试下达到 `52.62%`。
- **52.62% 远低于 Verified（79.2%）的关键解释**：完整 2,294 题上的上限显著低于 SWE-bench Verified，主因并非仅仅任务更长，而是 OpenAI 与原作者联合人工审计发现原始完整集中有高达 **68.3%** 的样本存在欠规格描述（38.3%）或过严/不公平单元测试（61.1%），导致大量语义正确的补丁被判失败；与此同时，Lite（300 题）榜单也已升至 `60.33%`（`ExpeRepair-v1.0 + Claude 4 Sonnet`），但仍受子集偏简单与历史仓库静态性限制。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

原始 SWE-bench 完整集虽然奠定了仓库级评测范式，但其 2,294 题的原始分数同时受制于噪声下压、Python 单语言局限与静态仓库数据污染，已不再适合作为单一模型的精确标尺。

- **边界与混杂因素**：第一，未经人工筛选的原始完整集中大量测试绑定了 PR 讨论中才出现的私有错误信息或实现细节，压低真实能力上限；第二，全部 12 个仓库均为历史开源 Python 项目（大量 Issue 形成于 2023 年前），且 2% 的 Issue（Matplotlib 高达 32%）含图片但纯文本协议不可见；第三，执行通过并不等价于代码可维护性或性能（附录 C.7 发现模型补丁常引入更高圈复杂度）。
- **未覆盖缺口与下一坐标**：围绕上述缺陷，SWE-bench 直接分化出四条清晰的下一代坐标：人工清洗与统一 Bash 协议（SWE-bench Verified）、多模态前端视觉（SWE-bench Multimodal）、多语言覆盖（Multi-SWE-bench 与 SWE-bench Multilingual）以及持续更新防污染与企业长程任务（SWE-bench-Live、SWE-bench Pro）。
<!-- EVIDENCE:limitations:END -->
