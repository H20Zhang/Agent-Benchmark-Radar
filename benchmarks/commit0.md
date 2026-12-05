# Commit0：从零构建完整开源软件库的交互式长程工程基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-12-02` · [原始来源](https://arxiv.org/html/2412.01769v1)<br>
> **SDE-I (Stage 3) / Claude 3.5 Sonnet — Commit0-Lite Unit Test Pass Rate: 29.30%** (表1受控代理最佳（$99.39）)；**OpenHands (deep integration) — Commit0-Lite / All Pass Rate: 42.95% / 15.25%** (第5节独立智能体最佳)<br>
> <sub>表1与第5节，Commit0-Lite（16个Python库）与 Commit0-All（54个Python库）单元测试通过率，对比三阶段 SDE-I 代理与深度集成版 OpenHands。<em>o1-preview 因单阶段成本高达 $105.92–$913.35 跳过了 Stage 2 静态分析；OpenHands 实验额外向代理暴露了单元测试 ID 列表与测试命令，不可与 SDE-I 混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](commit0.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/commit0.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · ↗ 过渡 (Transition) · `2024-12-02` |
| **核心考察** | 移除 54 个 Python 开源库的全部核心实现，仅保留公共 API 骨架、PDF 规格文档与完整测试套件，检验智能体从 commit 0 构建整库并借助测试/静态分析迭代修复的能力。 |
| **评测维度** | `仓库级工程与特性` · `测试生成与验证` · `架构重构与审查` · `文档与语料库` · `代码与研究仓库` · `执行成功` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2412.01769) · [💻 代码](https://github.com/commit-0/commit0) · [🌐 项目](https://commit-0.github.io/) · [📊 结构化结果 JSON](../data/results/commit0.json) · [📚 引用 71](https://www.semanticscholar.org/paper/f93b19c880c8e98fb8f49556fb65f6d0c7aa8d72) |
| **相关评测** | [MergeReady-Bench](mergeready-bench.md) · [SWE Refactor Bench](swe-refactor-bench.md) · [SWE-Lancer](swe-lancer.md) · [TestSuiteBench](testsuitebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/commit0-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/commit0-light.svg" />
  <img alt="Commit0 主轨道成绩对比图（Unit Test Pass Rate (%)）" src="../assets/charts/commit0-light.svg" width="100%" />
</picture>

<sub>Unit Test Pass Rate (%) · 11 条已记录结果 · 8 个骨干模型 · 已记录最佳：29.3%（SDE-I (Stage 3) / Claude 3.5 Sonnet） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/commit0.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文全文（AST 清空库构造、三阶段 SDE-I 代理、表 1–7、OpenHands 评测与局限章节），并核验官方 GitHub 与文档站可访问；未复现实验。

[arXiv:2412.01769v1](https://arxiv.org/html/2412.01769v1) · [Official code](https://github.com/commit-0/commit0)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Commit0 跳出了 SWE-bench“在成熟代码库上打局部补丁”的范式，首次将评测推向**超越单个资深工程师人工工作量但仍可严格自动验证的“从零（commit 0）整库生成”**任务。

- **AST 系统化清空与超长文档规格**：作者选取覆盖机器学习、网络、数据库与数据可视化等领域的 54 个成熟 Python 库（及 16 库轻量版 `Commit0-Lite`），利用 Python `ast` 语法树解析源码，保留带 docstring 的公共函数签名并将其函数体全部替换为 `pass`，同时彻底删除所有私有辅助函数；另将各项目官方文档递归抓取为统一 PDF 规格（最小逾 1 万 token，最长高达 30 万 token，含图表）。
- **三类交互式反馈环境**：由于单轮生成整库几乎不可能成功，Commit0 构建了可复现 Docker 执行环境，支持代理在提交代码前交互获取三类反馈：单元测试报错与调用栈（`pytest`）、静态分析与类型/代码规范检查（lint/typecheck）以及测试覆盖率反馈；同时屏蔽原始 GitHub 仓库联网以防直接抄袭。
- **相比前代基准的演进**：相比单函数合成（HumanEval、BigCodeBench）与局部 Issue 补丁（SWE-bench），Commit0 首次要求智能体规划跨文件模块依赖拓扑、消化数十万字规格并在成百上千条单元测试（如 `babel` 5,663 条、`marshmallow` 1,229 条）下完成长周期迭代工程。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Commit0 同时评测了受控三阶段参考代理 `SDE-I` 与通用强交互代理 `OpenHands`，二者在环境信息接入深度与成本预算上存在明显差异。

- **SDE-I 三阶段受控实验（表 1 与表 3）**：Stage 1 按模块生成初始实现（附录表 7 显示按模块填充 17.80% 明显优于逐 `pass` 填充 12.42%）；Stage 2 接入静态分析/lint 反馈修订；Stage 3 接入单元测试失败日志迭代调试。全过程显式记录每阶段 API 费用（`$1.99` 至 `$913.35`）。
- **OpenHands 深度集成实验（第 5 节）**：作者向 OpenHands 额外暴露单元测试 ID 列表、静态分析命令与测试命令以检验强自主调试循环的上限，因此 OpenHands 的 `42.95%`（Lite）/ `15.25%`（All）成绩代表“更强代理循环 + 更深测试工具集成”的系统上限，不可直接等同于表 1 SDE-I 排行。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 1：Commit0-Lite（16 个 Python 开源库）在 SDE-I 三阶段（初稿→静态分析→单元测试反馈）下的单元测试通过率（%）与 API 成本（美元）；o1-preview 因高成本跳过 Stage 2。

| 模型（SDE-I 代理） | Stage 1 通过率（%） | Stage 2 通过率（%） | Stage 3 通过率（%） | Stage 3 成本（$） |
|---|---|---|---|---|
| Claude 3.5 Sonnet | 17.80 | 18.79 | 29.30 | 99.39 |
| DeepSeek-V2.5 | 16.55 | 11.61 | 25.43 | 26.41 |
| OpenAI o1-preview | 17.34 | — | 21.46 | 913.35 |
| Codestral | 6.34 | 6.34 | 7.41 | 1.99 |
| Llama-3.1-405B-Instruct | 8.08 | 1.76 | 4.95 | 29.10 |
| Llama-3.1-70B-Instruct | 7.10 | 1.83 | 2.49 | 24.82 |
| Llama-3.1-8B-Instruct | 6.03 | 0.23 | 0.37 | 2.77 |

来源：[Table 1 (SDE-I Stages 1–3 on Commit0-Lite, 16 libraries)](https://arxiv.org/html/2412.01769v1)。

- **整库从零生成依然极端困难，且静态分析反馈出现反直觉退化**：在 `Commit0-Lite`（16 库）受控 `SDE-I` 表 1 中，最佳模型 `Claude 3.5 Sonnet` 最终仅通过 `29.30%` 的单元测试（花费 `$99.39`），`DeepSeek-V2.5` 以约四分之一成本（`$26.41`）达到 `25.43%`，而 `o1-preview` 耗资高达 `$913.35` 仅达 `21.46%`（且被迫跳过 Stage 2）。更耐人寻味的是，全部开源权重模型在进入 Stage 2 静态分析修改后通过率反而大幅倒退（如 `Llama-3.1-405B` 从 `8.08%` 跌至 `1.76%`、`DeepSeek-V2.5` 从 `16.55%` 跌至 `11.61%`），表 4 定性案例揭示模型为迎合类型注解 lint 警告强行把 `yield` 改为 `yield None` 反而破坏了生成器契约。
- **全量 54 库与库级高度分化**：扩展至全部 54 个库（表 3），`SDE-I` 仅得 `4.24%–6.12%`，即便深度集成 `OpenHands` 也仅通过 `15.25%`（`Commit0-Lite` 为 `42.95%`，例如 `TinyDB` 从 SDE-I 的 64 条升至 174 条）。表 2 显示 `Claude 3.5 Sonnet` 在 `cachetools`（179/215）与 `deprecated`（151/171）等小库表现尚可，但在 `babel`（0/5,663）、`jinja`（0/851）、`minitorch`（0/230）与 `voluptuous`（0/149）上完全归零。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

Commit0 揭示了大模型在从零架构整库时的真实瓶颈，但受限于测试驱动理想假设与既有知名库记忆混杂，不能将通过率简单等同于真实绿地项目工程能力。

- **边界与混杂因素**：第一，54 个库全部为 Python 知名开源项目（如 `jinja`、`pyjwt`、`marshmallow`），模型预训练语料已大量见过原库代码，存在显著“默写熟悉库”与“陌生库归零”的记忆混杂；第二，Commit0 假设存在完备且静态冻结的数百页规格书与全套现成单元测试，而真实从零研发往往伴随需求模糊、测试缺失与接口演进；第三，纯靠单元测试通过率无法检验生成代码的可读性、可维护性与安全漏洞；第四，论文尚停留在 2024 年底模型快照，缺少 2025–2026 前沿代理的系统更新。
- **未覆盖缺口与下一坐标**：后续工作一方面需评测多语言及非 Python 生态的仓库工程（Multi-SWE-bench、SWE-bench Pro），另一方面需构造全新私有/防记忆规格与需求演化型特征开发评测（如 FeatureBench 与真实端到端自由职业任务 SWE-Lancer）。
<!-- EVIDENCE:limitations:END -->
