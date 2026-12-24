# Spec2Repo

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-08` · [原始来源](https://arxiv.org/html/2612.13254v2)<br>
> **mini-swe-agent + Claude Opus 5 — FCR (150 tasks, 1,962 capabilities): 73.2%** (12 套配置最高（仅完整解决 13/150 = 8.7%，原始测试通过率 91.9%）)；**Claude Code + Kimi K3 — FCR (150 tasks, open-weight best): 62.0%** (开源权重最佳（7/150 完整解决，mini-swe-agent 下为 54.3%）)<br>
> <sub>表 3，6 款前沿模型在 mini-swe-agent v2.4.6 与生产 CLI（Claude Code / Codex）两套脚手架、150 项跨 5 语言任务上的功能完成率 FCR (%) 与完整解决任务数。<em>每配置单次运行且 v2 论文尚未附公开下载仓库链接；抽样千例失效中有 5.2% 归因于规格歧义或非代码原因。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](spec2repo.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/spec2repo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-08` |
| **核心考察** | 面向五种语言 150 项多组件软件库从零构建任务，仅提供 EARS 行为规格与空工作区，通过 16,597 个仅调用公开接口的隐藏测试按 1,962 项能力计算功能完成率（FCR），并引入偏离上游规则的防记忆化机制。 |
| **评测维度** | `代码生成与算法` · `仓库级工程与特性` · `多语言代码工程` · `测试生成与验证` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.13254v2) · [📊 结构化结果 JSON](../data/results/spec2repo.json) · [📚 引用 0](https://www.semanticscholar.org/paper/4124ce2c4e62555e1b507d9140f084213e97b1c6) |
| **相关评测** | [SpaghettiCodeBench](spaghetticodebench.md) · [SWE-OpenHarmony](swe-openharmony.md) · [NL2Repo-Pro](nl2repo-pro.md) · [NL2FullStack](nl2fullstack.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/spec2repo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/spec2repo-light.svg" />
  <img alt="Spec2Repo 主轨道成绩对比图（FCR (%)）" src="../assets/charts/spec2repo-light.svg" width="100%" />
</picture>

<sub>FCR (%) · 24 条已记录结果 · 6 个骨干模型 · 已记录最佳：73.2%（mini-swe-agent / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/spec2repo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.13254v2 全部 5 节及附录 A–I，含五阶段构造与双轨公开接口测试生成、偏离上游防记忆化规则、统计表 1–2、主结果表 3、轨迹与成本表 4/12、跨基准表 5、置信区间表 9、语言分拆表 10、零分与千例错误抽样表 11/13/14）；v2 论文正文未附外部 GitHub/HF 下载链接，未独立复现实验。

[arXiv:2612.13254v2](https://arxiv.org/html/2612.13254v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

Spec2Repo 以**无内部设计泄露的纯行为规格驱动整仓生成（Behavioral Specification-to-Repository Generation）**为测量对象，检验编码代理在仅拿到用户视角的行为规格与空工作区、自主决定全部模块架构与内部实现时，能否把多组件软件库构建到真正可交付的程度。

- **测量对象与五阶段构造**：全集涵盖 Python（67）、TypeScript（28）、Rust（24）、Java（17）和 Go（14）共 150 项多组件、多视图（如 CLI 与编程 API 共享数据模型）开源库任务，总计 700,921 词规格、1,962 项能力与 16,597 个隐藏测试（单任务中位 3,796 词、97 测试、12.5 项能力、8 条跨视图不变量，且集成测试与原子测试近乎持平：中位 43 vs. 45.5）。规格采用 EARS 句式仅声明公开接口、触发条件、错误语义与跨视图不变量，严格禁止内部算法、私有符号或文件目录泄露；测试构造经双轨完成（Track A 改写上游测试使其仅调用公开 API；Track B 针对未覆盖需求补全黑盒测试），并通过三关质控——参考实现 100% 通过（可解性）、仅声明接口的空桩 100% 失败（非平凡性）以及 10 位作者逐题人工审核（规格对齐）。针对知名开源项目，作者还刻意改写若干 EARS 规则并验证原上游库无法通过变更测试，防止预训练代码记忆化。
- **相比既有基准**：相比提供完整文件骨架或函数签名的 [Commit0](commit0.md) 与 [NL2Repo-Bench](nl2repo-pro.md)，以及直接借用上游内部测试或依赖公开标准的 [E2E-SWE](e2e-swe.md)、[FeatureBench](featurebench.md) 与 [NL2Repo-Pro](nl2repo-pro.md)，Spec2Repo 首次让**规格本身成为唯一真值契约**，将测试严格限制在公开 API 表面，并以按能力全过计分的**功能完成率（FCR）**替代容易被简单单测虚高的原始测试通过率，同时揭示跨组件交接缺陷与“自写单测同源盲区”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Spec2Repo 基于 Harbor 容器化协议把代理开发阶段与离线评测阶段彻底解耦，并在同一高推理设定下成对比较最小纯 Bash 脚手架与生产级 CLI 代理。

- **评测协议与隔离控制**：6 款前沿模型（`Claude Opus 5`、`GPT-5.6-Sol`、`Qwen3.8-Max`、`Kimi K3`、`DeepSeek-V4-Pro`、`GLM-5.3`）均设最高推理努力（`high`），分别搭配 `mini-swe-agent v2.4.6`（仅 Bash）和生产 CLI（`Claude Code 2.1.259`，`GPT-5.6-Sol` 用 `Codex CLI 0.154.0`），共执行 1,800 次独立运行。开发容器限制联网仅通模型 API 与包镜像源、禁公网且禁止下载或包裹目标库本身，单题给足 8 小时壁钟预算且不设步数/费用硬上限；提交后由独立无网评测容器拉取声明依赖、重新构建并执行隐藏测试。
- **指标体系与统计检验**：主指标 FCR 仅当某项能力的全部测试通过才计分，同时报告原始测试通过率 `Pass`、整仓 100% 全过 `Resolved`、最多差 1 项能力的“几乎解决”数 `(Alm.)`，以及 10,000 次任务级 Bootstrap 95% 置信区间（附录表 9）与配对置换检验。此外，作者对 1,800 条轨迹进行了工具调用阶段剖析，并对 1,000 个失败能力做了逐行代码归因（附录表 13–14）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3（arXiv:2612.13254v2）：150 项跨 5 语言仓库从零构建任务（67 Python、17 Java、24 Rust、28 TypeScript、14 Go；16,597 个公开接口测试、1,962 项能力），6 款高推理模型分别在 mini-swe-agent v2.4.6 与生产 CLI 代理（Claude Code，GPT 5.6 Sol 用 Codex）下以 8 小时预算各运行 1 次，报告分语言 FCR (%)、几乎解决/完整解决任务数与总 FCR (%)。

| 配置 / 模型 | Python FCR (%) | Java FCR (%) | Rust FCR (%) | TS FCR (%) | Go FCR (%) | 近解/全解数 | 总 FCR (%) |
|---|---|---|---|---|---|---|---|
| mini-swe-agent + Claude Opus 5 | 80.4 | 70.9 | 72.5 | 61.1 | 66.8 | (41) / 13 | 73.2 |
| Claude Code + Claude Opus 5 | 78.9 | 69.2 | 64.2 | 67.7 | 64.5 | (35) / 13 | 72.0 |
| mini-swe-agent + GPT-5.6-Sol | 71.9 | 69.0 | 62.2 | 61.6 | 56.4 | (25) / 11 | 66.6 |
| Codex + GPT-5.6-Sol | 70.5 | 73.1 | 60.6 | 63.5 | 49.8 | (25) / 12 | 66.0 |
| Claude Code + Kimi K3 | 64.3 | 63.7 | 57.9 | 63.9 | 52.5 | (17) / 7 | 62.0 |
| mini-swe-agent + Qwen3.8-Max | 63.8 | 54.6 | 58.8 | 57.3 | 52.9 | (12) / 6 | 59.7 |
| Claude Code + Qwen3.8-Max | 58.2 | 55.8 | 64.0 | 49.1 | 46.8 | (14) / 6 | 56.1 |
| mini-swe-agent + Kimi K3 | 56.1 | 53.8 | 51.3 | 53.1 | 54.0 | (14) / 4 | 54.3 |
| Claude Code + GLM-5.3 | 52.1 | 56.0 | 56.9 | 49.6 | 41.4 | (9) / 4 | 51.8 |
| mini-swe-agent + DeepSeek-V4-Pro | 54.0 | 46.6 | 40.7 | 50.2 | 43.8 | (10) / 5 | 49.4 |
| mini-swe-agent + GLM-5.3 | 50.2 | 53.8 | 42.5 | 40.8 | 41.5 | (9) / 6 | 46.8 |
| Claude Code + DeepSeek-V4-Pro | 45.0 | 49.0 | 45.8 | 49.1 | 41.5 | (8) / 5 | 46.0 |

在 12 套配置中，`mini-swe-agent + Claude Opus 5` 以 **73.2% FCR**（95% CI 69.5–76.8）居首，但原始测试通过率虽高达 **91.9%**，整仓 100% 解决率却仅有 **8.7%（13/150）**，且全集 150 题中有 **118 题（78.7%）无一配置完全解决**；开源权重最佳为 `Claude Code + Kimi K3`（62.0% FCR，7/150 解决）。各语言普遍呈现 FCR 落后原始测试通过率 22–31 个百分点的剪刀差（表 10），Rust 与 Java 贡献了 91 次零分运行中的 59 次（主因公开接口签名/类型偏离导致测试无法编译），Go 编译率最高却在运行时正确性上最弱（总均 51.0% FCR）。轨迹与千例失败剖析揭示了两个核心机制：（1）**组件交接失效**——在 948 例代码归因失败中 71.5% 已写出对应代码但逻辑有误，60.0% 的多组件集成测试失败发生在全部底层原子测试均已通过的前提下；（2）**自测同源盲区**——79.2% 的提交通过了代理自写的全部单测，但自测源自与实现相同的早期规格解读（抽样中 31.5% 测到了失败需求，其中三分之二断言的正是错误输出），导致追加步数与测试命令在 12 套配置中仅有 2–3 套能提升 FCR（如 `GPT-5.6-Sol` 单次中位仅花 $1.08 达 66.6% FCR，而 `Qwen3.8-Max` 花费 $13.02 仅得 59.7%）。

[arXiv:2612.13254v2](https://arxiv.org/html/2612.13254v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

Spec2Repo 以严格的公开接口黑盒契约把“从零构建代码库”的评测从参考实现耦合中解放出来，但任务可得性、单次运行方差与规格边界仍限定当前结论。

- **边界与混杂**：arXiv v2 正文虽描述 Harbor 打包与发布流程，但尚未公布外部 GitHub/Hugging Face 任务集下载链接，外部独立复现与持续榜单跟踪暂受限；每套配置每题仅单次运行（受 8 小时/题与高额 API 成本制约），未度量同模型多次随机采样方差；1,000 例失败抽样中有 52 例（5.2%）源于规格表述歧义（21 例）或非代码测试复现问题（31 例），意味着 100% 并非无噪声理论上限；此外，Rust/Java 严格静态接口签名惩罚使部分具备逻辑能力却在打包/导出细节出错的提交直接计零。
- **未覆盖缺口与下一步**：当前仅评测单次冷启动从零交付，未涵盖性能/内存/安全等非功能需求、多轮需求变更演进，也未验证“独立于实现者阅读规格并生成对抗测试”的解耦测试代理；下一步控制应尽快开源 Harbor 任务包、补充多随机种子置信区间并增设需求变更回归轨道。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.13254v2](https://arxiv.org/html/2612.13254v2)
