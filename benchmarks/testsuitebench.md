# TestSuiteBench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-10-09` · [原始来源](https://arxiv.org/html/2610.13065v1)<br>
> **Claude Opus 5 (vendor harness) — Mutation Score M (165 apps): 55.5%** (测试合法率 V 96.1%，同规格实现 R 91.8%，$10.56/题)；**GPT-6 Astra (vendor harness) — Mutation Score M (165 apps): 50.1%** (测试合法率 V 94.3%，同规格实现 R 92.7%，$2.18/题（成本低 4.8×）)<br>
> <sub>表 2，165 个编译型 CLI 开源应用从纯自然语言规格生成完整测试套件的定向变异杀死率 M（%）与同规格实现通过率 R（%）。<em>采用各厂商推荐脚手架且推理成本相差超 300 倍，且仅覆盖 6 款模型与命令行 CLI 形态。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](testsuitebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/testsuitebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-10-09` |
| **核心考察** | ETH Zurich SRI 面向 165 个 Rust/Go/C/C++ CLI 应用的仓库级规格到测试套件基准，以定向单需求变异杀死率 M 对照实现通过率 R 量化“能写却测不出”的断层。 |
| **评测维度** | `仓库级工程与特性` · `多语言代码工程` · `测试生成与验证` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2610.13065v1) · [💻 代码](https://github.com/eth-sri/testsuitebench) · [🌐 项目](https://testsuitebench.com/) · [📊 结构化结果 JSON](../data/results/testsuitebench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/e74c822b27bbf5768e04009150ca159c2a9e99a0) |
| **相关评测** | [MedSWE-Bench](medswe-bench.md) · [SWE Refactor Bench](swe-refactor-bench.md) · [Spec2Repo](spec2repo.md) · [MergeReady-Bench](mergeready-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/testsuitebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/testsuitebench-light.svg" />
  <img alt="TestSuiteBench 主轨道成绩对比图（Mutation Score M (%)）" src="../assets/charts/testsuitebench-light.svg" width="100%" />
</picture>

<sub>Mutation Score M (%) · 12 条已记录结果 · 6 个骨干模型 · 已记录最佳：55.5%（Vendor harness / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/testsuitebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2610.13065v1 摘要、ETH Zurich SRI 165 个 Rust/Go/C/C++ 编译型 CLI 应用的规格反演精炼与单需求定向变异体构造、表 2 全部 6 款前沿模型的变异杀死率 M / 测试合法率 V / 同规格实现参考通过率 R / 成本与耗时、给出参考可执行程序消融、表 4 自主执行与变异体生成行为分析及局限），并核验官方 GitHub、HuggingFace 集合与项目主页在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2610.13065v1`）：[arXiv HTML](https://arxiv.org/html/2610.13065v1) / [arXiv Abstract](https://arxiv.org/abs/2610.13065v1)
  - 官方代码与变异体评测框架（`Official code`）：[GitHub eth-sri/testsuitebench](https://github.com/eth-sri/testsuitebench)
  - 官方数据集集合（`Official dataset`）：[HuggingFace eth-sri/testsuitebench](https://huggingface.co/collections/eth-sri/testsuitebench)
  - 官方项目主页（`Project page`）：[testsuitebench.com](https://testsuitebench.com/)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
TestSuiteBench（ETH Zurich SRI）揭示了全自动软件研发在 2026 年底最隐蔽的“阿喀琉斯之踵”：**前沿编码智能体已经能够按规格写出高分软件，却无力写出足以验证该软件的强测试套件（agents can build software they cannot verify）**。相比仅聚焦单 Issue 回归补丁测试的前身基准（如 SWT-Bench、TestGenEval、SWE-Mutation），TestSuiteBench 将评测对象提升至**仓库级规格到完整测试套件生成（spec-to-test-suite）**：智能体仅拿到一份详尽的自然语言软件规格说明书 `S`（无参考源码），必须从零撰写覆盖全应用行为边界的自动化黑盒测试套件。

数据集涵盖 **165 个真实编译型开源 CLI 应用**（Rust、Go、C、C++），中位数规模达 **5,635 词规格说明、679 条参考测试与 67 个定向变异体**（均 74 个变异体/应用，其中 73% 的变异体仅能被单条参考测试杀死，确保高辨别力）。作者利用智能体迭代暴露并修正规格歧义，使所有需求按构造均可检验，进而用三个正交指标同时解剖模型能力：
1. **Validity Score `V`（%）**：生成的测试在真实参考可执行程序上是否全部合理通过（不乱报错）；
2. **Mutation Score `M`（%）**：生成的测试套件能有效杀死多少个违背单一规格要求的定向变异体（真实检错杀伤力）；
3. **Implementation Reference Pass `R`（%）**：同一智能体按同一份规格 `S` 自己写出应用实现后，通过隐藏参考测试套件的比例。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **无网隔离与厂商原生脚手架**：全部 165 个应用在断网、禁用 CLI 搜索工具的 Docker 容器内执行，采用各模型默认推理强度与厂商推荐脚手架（6 小时单题上限）。
- **“写实现 vs 写测试”同规格配对实验**：同一组 6 款前沿模型（`Claude Opus 5`、`GPT-6 Astra`、`Gemini 3.8 Flash`、`GPT-5.6 Sol`、`DeepSeek V4 Flash`、`GPT-5.6 Luna`）在完全相同的规格文档 `S` 上分别执行“生成测试套件”与“从零实现应用”，直接消除“模型没读懂规格”这一替代解释。
- **结构化结果轨道划分**：`data/results/testsuitebench.json` 以核心测试验证杀伤力 `Mutation Score M (%)` 为主轨道，将同组配对的 `Implementation Reference Pass R (%)` 独立保存于辅助轨道，直观量化两者高达 **36–49 个百分点**的能力鸿沟。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2610.13065v1](https://arxiv.org/html/2610.13065v1)，表 2（6 款前沿模型测试生成与代码实现配对评测）及表 4（智能体测试调试行为统计）。
- 实验条件：表2（arXiv:2610.13065v1，165 个编译型 Rust/Go/C/C++ CLI 开源应用，中位数 5,635 词规格 / 679 条参考测试 / 67 个定向变异体，断网 Docker 容器、厂商推荐脚手架、6 小时上限）：6 款前沿模型从纯规格生成完整测试套件的变异杀死率 M（%）、测试合法率 V（%）、同规格代码实现参考测试通过率 R（%）、单题成本（USD）与耗时（min）。

| 模型（厂商推荐脚手架） | 变异得分 M (%) | 合法率 V (%) | 实现通过率 R (%) | 单题成本 ($) | 耗时 (min) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `Claude Opus 5` | 55.5% | 96.1% | 91.8% | $10.56 | 37.0 |
| `GPT-6 Astra` | 50.1% | 94.3% | 92.7% | $2.18 | 12.4 |
| `Gemini 3.8 Flash` | 37.9% | 88.2% | 86.2% | $1.63 | 9.3 |
| `GPT-5.6 Sol` | 37.7% | 94.4% | 86.9% | $0.89 | 8.2 |
| `DeepSeek V4 Flash` | 28.6% | 78.1% | 66.8% | $0.14 | 19.0 |
| `GPT-5.6 Luna` | 19.3% | 74.1% | 65.4% | $0.03 | 4.0 |

核心实证发现：
1. **“能写 92% 正确实现，却仅测出 50%–55% 缺陷”的惊人断层**：`Claude Opus 5` 与 `GPT-6 Astra` 依据同一规格从零写出的应用分别通过 **91.8%** 与 **92.7%** 的参考测试（`R`），且其所写测试的合法率高达 **96.1%** 与 **94.3%**（`V`），证明模型几乎完全读懂了规格；然而它们的测试套件变异杀死率 `M` 却分别只有 **55.5%**（$10.56/题，37 分钟）与 **50.1%**（$2.18/题，12.4 分钟），其余 4 款模型更是全部跌破 40%（`Gemini 3.8 Flash` 37.9%、`GPT-5.6 Sol` 37.7%、`DeepSeek V4 Flash` 28.6%、`GPT-5.6 Luna` 19.3%）。
2. **即便直接提供参考可执行程序也无法填平缺口**：消融实验表明，即使向智能体额外提供可运行的参考二进制程序让其边跑边写测试，变异杀死率依然显著低于上限，说明瓶颈根植于智能体缺乏系统化边界条件列举与对抗性思维。
3. **测试自校验行为决定杀伤力（表 4）**：`Claude Opus 5` 在 149 个任务中主动执行自己的测试并在 33 个任务中自行构造变异体检验测试强度，而 `GPT-5.6 Sol` 仅在 4 个任务中执行且 0 次构造变异体，解释了二者 17.8 pp 的变异得分差距。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：TestSuiteBench 精准量化了**无源码黑盒规格到编译型 CLI 应用完整测试套件的边界覆盖与变异杀伤能力**，但**不能**代表白盒单元测试（可读取源码覆盖分支）、GUI/分布式并发协议测试或安全漏洞审计（见 [SecPRBench](secprbench.md)）的表现。
- **主要混杂因素**：(1) **厂商脚手架耦合**——每款模型运行在各自默认推荐脚手架下（例如 `Opus 5` 耗时 37 min / $10.56 vs `GPT-5.6 Sol` 8.2 min / $0.89），部分变异得分差来自脚手架是否鼓励多轮写-测迭代；(2) 仅覆盖 6 款模型（未含 `Claude Fable 5`、`Kimi K3`、`Qwen 3.8 Max`、`GLM 5.3` 等主要开源权重旗舰）；(3) 全部 165 个任务均为命令行 CLI 应用（通过 stdin/stdout/exit code 交互），不含持久化数据库或长生命周期网络服务；(4) 规格由现有开源应用提炼而成，参考实现本身可能位于预训练语料内（尽管测试套件必须独立编写并击杀定向变异体）。
- **还没有覆盖与下一步控制**：下一步需要在统一脚手架与等预算条件下补测主流开源权重模型与 `Claude Opus 5.5` / `GPT-6.2`，将规格到测试生成推广至有状态服务/Web API，并把“高变异测试生成”直接闭环接入 [E2E-SWE](e2e-swe.md) 式自主建仓流水线以检验自验证增益。
<!-- EVIDENCE:limitations:END -->
