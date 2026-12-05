# SWE-bench Multilingual：42 仓库九语言 SWE-bench 兼容评测标尺

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-05-06` · [原始来源](https://kabirk.com/multilingual)<br>
> **SWE-agent + Claude 3.7 Sonnet — % Resolved (Multilingual 300): 42.67% (128/300)** (首版唯一基线（Rust 58.14% ~ C/C++ 28.57%）)<br>
> <sub>官方发布博文附录 B，300 道跨 42 仓库、9 种语言任务，SWE-agent + Claude 3.7 Sonnet（单题成本上限 $2.50）解决率及分语言明细。<em>首版受预算限制仅评测了 Claude 3.7 Sonnet 单模型；当前 swebench.com 榜单全部 13 款前沿模型统一运行 mini-SWE-agent v2，已将 SOTA 推升至 72.7%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-bench-multilingual.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-bench-multilingual.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · ↗ 过渡 (Transition) · `2025-05-06` |
| **核心考察** | 跨 42 个开源仓库与 9 门非 Python 语言的 300 道 SWE-bench 兼容高质量任务，依托统一 mini-SWE-agent v2 榜单衡量前沿模型多语言软件工程泛化能力。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `调试与缺陷修复` · `多语言代码工程` · `代码与研究仓库` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://www.swebench.com/multilingual.html) · [💻 代码](https://github.com/SWE-bench/SWE-bench) · [📦 数据](https://huggingface.co/datasets/SWE-bench/SWE-bench_Multilingual) · [🌐 项目](https://kabirk.com/multilingual) · [🏆 榜单](https://www.swebench.com/) · [📊 结构化结果 JSON](../data/results/swe-bench-multilingual.json) |
| **相关评测** | [SWE-bench-Live](swe-bench-live.md) · [Multi-SWE-bench](multi-swe-bench.md) · [SWE-bench](swe-bench.md) · [SWE-bench Verified](swe-bench-verified.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-multilingual-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-multilingual-light.svg" />
  <img alt="SWE-bench Multilingual 主轨道成绩对比图（Multilingual % Resolved）" src="../assets/charts/swe-bench-multilingual-light.svg" width="100%" />
</picture>

<sub>Multilingual % Resolved · 14 条已记录结果 · 14 个骨干模型 · 已记录最佳：72.7%（mini-SWE-agent v2 / Gemini 3 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-bench-multilingual.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已完整阅读官方首版发布博文（kabirk.com/multilingual 及 swebench.com/multilingual.html 全文与附录 A–C 数据明细），并核验官方 swebench.com Multilingual 实时榜单 JSON；未复现实验。

[Official Release Post (2025-05-06)](https://kabirk.com/multilingual) · [SWE-bench Multilingual Protocol](https://www.swebench.com/multilingual.html) · [Official Multilingual Leaderboard](https://www.swebench.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

SWE-bench Multilingual 由 Kabir Khandpur 与普林斯顿 SWE-bench 核心团队联合发布，在保持与既有 SWE-bench 评测基础设施 **100% 无缝兼容**的前提下，构建出轻量、均衡、跨 **42 个主流仓库与 9 门语言**的 300 题跨语言软件工程标尺。

- **广泛仓库分布与均衡语言配比**：依据 Stack Overflow 开发者调查选定 9 门热门非 Python 语言，从 GitHub-Ranking Top-100 英语高星项目中筛选出 42 个可本地快速构建测试的活跃仓库（如 `redis`、`jq`、`fmt`、`caddy`、`terraform`、`prometheus`、`druid`、`lucene`、`vue`、`babel`、`laravel`、`rubocop`、`tokio`、`ripgrep`、`ruff` 等），经人工逐条剔除欠规格、多 Issue 混合或过严错误信息测试，最终均衡配置 **300 道任务**：C/C++ 42、Go 42、JS/TS 43、Ruby 44、PHP 43、Java 43、Rust 43。
- **架构精简与无缝迁移**：与原版 SWE-bench 三层 Docker 镜像不同，由于 42 个仓库间极少共享依赖，Multilingual 直接采用“语言基础镜像 + 实例镜像”两层架构，并在官方 `SWE-bench` 主仓库直接集成执行与日志解析，大幅降低跨语言评测门槛。
- **相比前代与同期基准的演化**：相较仅测 Python 的 SWE-bench Verified，Multilingual 迫使模型与脚手架摆脱 Python 硬编码；相较同期体量更大（1,632 题）但部分语言高度集中于单一仓库的 Multi-SWE-bench，Multilingual 以 42 仓库 300 题的精简规模成为各大模型发布会的标准多语言必测项。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SWE-bench Multilingual 的官方实时榜单是目前少数**全员采用单一标准脚手架并经官方核验**的多语言 SWE 榜单：

- **统一 `mini-SWE-agent v2` 协议**：`swebench.com` Multilingual 榜单收录的 13 款主流 2025–2026 模型全部在单次尝试（`Attempts = 1`）、同一极简 Bash 工具调用脚手架（`Mini: 2.0.0a0` / `2.0.0`）下运行，排除了定制多模型编排与 Python 专属 AST 插件的干扰。
- **与首版基线的协议边界**：2025 年 5 月首版博文测试 `SWE-agent + Claude 3.7 Sonnet` 时设置了单题 `$2.50` 成本上限（解决 128/300 = `42.67%`），其脚手架与成本约束不同于 2026 年 `mini-SWE-agent v2` 榜单，须分轨道呈现。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 swebench.com Multilingual 实时榜单（300 题跨 42 个仓库、9 门语言，统一 mini-SWE-agent v2 单次尝试评测）；2025-05 首版 Claude 3.7 Sonnet（42.67%）与分语言明细在正文对照分析。

| 模型（mini-SWE-agent v2） | Multilingual 解决率（%） | 开源权重 | 日期 |
|---|---|---|---|
| Gemini 3 Flash | 72.7 | No | 2026-02-13 |
| Claude 4.6 Opus | 72.0 | No | 2026-02-13 |
| Claude 4.5 Opus | 70.7 | No | 2026-02-13 |
| GLM 5 | 69.7 | Yes | 2026-02-13 |
| Gemini 3 Pro | 68.7 | No | 2026-02-13 |
| MiniMax M2.5 | 68.3 | Yes | 2026-02-16 |
| Kimi K2.5 | 67.3 | Yes | 2026-02-13 |
| Claude 4.5 Sonnet | 67.0 | No | 2026-02-13 |
| GPT-5.2 (high) | 66.7 | No | 2026-02-13 |
| GPT-5.2-Codex | 66.3 | No | 2026-02-20 |
| Claude 4.5 Haiku | 64.7 | No | 2026-02-13 |
| DeepSeek-V3.2 | 59.0 | Yes | 2026-02-13 |
| GPT-5-mini | 39.7 | No | 2026-02-13 |

来源：[swebench.com Multilingual Leaderboard (leaderboards.json, Mini v2.0, n=300)](https://www.swebench.com/)。

- **九个月跃升 30 个百分点，跨语言鸿沟大幅收窄**：2025 年 5 月发布时，`SWE-agent + Claude 3.7 Sonnet` 在 Multilingual 上仅达 `42.67%`（128/300），大幅落后于同期 SWE-bench Verified 的 `63%`，且语言间差距悬殊（Rust `58.14%`、Java `53.49%`、PHP `48.84%`、Ruby `43.18%`、JS/TS `34.88%`、Go `30.95%`、C/C++ 仅 `28.57%`）。到 2026 年 2 月统一 `mini-SWE-agent v2` 榜单，`Gemini 3 Flash` 已飙升至 **`72.7%`**、`Claude 4.6 Opus` 达 `72.0%`、`Claude 4.5 Opus` 达 `70.7%`，开源权重 `GLM 5`（`69.7%`）、`MiniMax M2.5`（`68.3%`）与 `Kimi K2.5`（`67.3%`）全面逼近 70%，与它们在同脚手架 SWE-bench Verified（70%–76.8%）上的差距已缩至仅 3–6 个百分点。
- **轻量化模型与强推理档位分层清晰**：同表显示 `GPT-5-mini` 仅 `39.7%`、`DeepSeek-V3.2` 为 `59.0%`、`Claude 4.5 Haiku` 达 `64.7%`，证明多语言仓库修复依然对小参数/轻量模型构成清晰门槛。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

SWE-bench Multilingual 证明现代前沿模型在多语言常规缺陷修复上已迅速追平 Python，但其题集结构决定了 72.7% 并不能说明复杂跨文件多语言工程已被攻克。

- **边界与混杂因素**：第一，原博文“Limitations”明确披露该集偏向短小补丁——参考金补丁中位仅修改 **10 行代码**（95 分位 110 行），远短于 Multi-SWE-bench 与 SWE-bench Pro 的数百行跨文件改动；第二，数据集虽经人工筛查但缺少正式的人工难度分层标注；第三，全部 42 个仓库均为 GitHub Top-100 高星历史项目，且样本截至 2025 年初（附录 B 显示 2025 年任务仅 16 题），静态污染风险持续累积；第四，主动排除了需点开 StackBlitz 等外部链接复现的真实 Issue。
- **未覆盖缺口与下一坐标**：从“10 行级多语言短补丁”迈向真正企业级多语言工程，需结合长程大补丁的 SWE-bench Pro 与按月拉取新提交的 SWE-bench-Live MultiLang 交叉检验。
<!-- EVIDENCE:limitations:END -->
