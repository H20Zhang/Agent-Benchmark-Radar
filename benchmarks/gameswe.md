# GameSWE 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-29` · [原始来源](https://arxiv.org/html/2611.39516v1)<br>
> **Uniform Scaffold + Claude Opus 5.5 — Game avg. (150 tasks): 69.0%** (汇总 103/150 (68.7%)，修复 75.0%，构建 56.0%（各游戏 40.0%–93.3%）)；**Uniform Scaffold + GPT-6 Astra — Game avg. (150 tasks): 61.0%** (汇总 93/150 (62.0%)，修复 71.0%，构建 44.0%；3 款开源模型均 ≤25.0%)<br>
> <sub>表 2 与表 9，7 款闭源与开源模型在统一脚手架下、12 款游戏 150 项任务（100 修复 + 50 构建）上的 12 游戏等权解决率 Game avg. (%)。<em>求解阶段禁止智能体访问真实游戏客户端以测试盲写宿主适配能力，且商业游戏本体依赖与 NVFP4 量化差异影响复现与公平性。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](gameswe.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/gameswe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-11-29` |
| **核心考察** | 横跨 12 款真实热门游戏与 5 种语言的 150 项开源 Mod 修复与构建基准，零 Mock 零裁判地在真实游戏客户端/专服与锁定第三方 Mod 同载运行时内检验宿主边界适配，揭示 70% 失败运行自信交卷。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `调试与缺陷修复` · `多语言代码工程` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.39516v1) · [📊 结构化结果 JSON](../data/results/gameswe.json) · [📚 引用 0](https://www.semanticscholar.org/paper/51c2d1405d8977dcd56b5275fd9ebfce568598eb) |
| **相关评测** | [SWE-bench-Live](swe-bench-live.md) · [SWE-bench Multilingual](swe-bench-multilingual.md) · [SWE-GPU-Bench](swe-gpu-bench.md) · [Multi-SWE-bench](multi-swe-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/gameswe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/gameswe-light.svg" />
  <img alt="GameSWE 主轨道成绩对比图（Game avg. (%)）" src="../assets/charts/gameswe-light.svg" width="100%" />
</picture>

<sub>Game avg. (%) · 21 条已记录结果 · 7 个骨干模型 · 已记录最佳：69%（Uniform Text+Shell Scaffold / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/gameswe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2611.39516v1 摘要、12 款热门游戏与 5 种语言的 150 项真实开源 Mod 修复与构建任务、无 Mock 无 LLM 裁判的真机/专服实时运行时验证与第三方 Mod 同载协议、表 2 与表 9 七款前沿及开源模型主结果与置信区间、表 7–8 补充 P2P 与第三方 Mod 同载试点、表 10–13 统计稳健性与来源对比及第 5 节宿主机边界失败分析）；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2611.39516v1`）：[arXiv HTML](https://arxiv.org/html/2611.39516v1) / [arXiv Abstract](https://arxiv.org/abs/2611.39516v1)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
GameSWE（2026-11-29 发布）把仓库级软件工程评测推向了一个被传统单仓单元测试彻底遮蔽的真实世界维度：**当代码作为插件/扩展运行在开发者并不拥有的大型实时宿主程序（live host runtime）内部、并与独立第三方组件共生时，它能否在真实宿主机生命周期内真正跑通？** 相比自给自足的仓库内单元测试基准（[SWE-bench](swe-bench.md)、[SWE-Bench Pro V2](swe-bench-pro-v2.md)）或只测独立小游戏生成的评测，GameSWE 实现了三项决定性变化：
1. **12 款真实热门游戏 × 5 种语言的 150 项 Mod 工程任务**：覆盖 Minecraft（Java/Paper）、Stardew Valley（C#/SMAPI）、Garry's Mod（GLua）、Don't Starve Together（Lua）、Terraria（C#/tModLoader）、RimWorld（C#）、Mindustry（Java）、Palworld（Lua/UE4SS）、The Binding of Isaac（Lua）、Left 4 Dead 2（SourcePawn/Squirrel）、Balatro（Lua）与 Slay the Spire（Java/ModTheSpire），包含 **100 项修复任务**（45 回退历史修复 + 21 潜在上游契约缺陷 + 16 混合 + 18 全新注入缺陷）与 **50 项从零特性构建任务**。
2. **零 Mock、零 LLM 裁判的真机实时运行时预言机**：每份提交必须经真实 Mod 工具链编译、载入真实游戏客户端或专服并与版本锁定的依赖第三方 Mod 同载，随后在运行中的游戏内触发真实玩家/服务端事件（存档/读档、角色死亡重生、重载配置、重启服务端并持久化验证），通过所有手工编写的 F2P 与 P2P 实机夹具并洁净退出方计解决。
3. **直击“自测通过但上线即崩”的宿主边界断层**：评测期间刻意不向智能体开放实时游戏客户端与第三方 Mod，专门检验智能体仅凭源码与宿主接口文档写出“放进生产宿主能跑”的代码的真实能力。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **统一脚手架与严格统计稳健性**：7 款闭源与开源模型（`Claude Opus 5.5`、`GPT-6 Astra`、`Kimi K3.1 Pro`、`DeepSeek-V4.1-Flash`、`MiniMax M3.1 Flash`（NVFP4 量化）、`GLM-5.3-Flash`、`Qwen3.8-27B`）运行于同一文本+Shell 脚手架（单次尝试 `pass@1`，网络仅限模型接口，推理/思考模式全开）。主分数采用 12 款游戏等权均值（Game avg.），并按 60 个源仓库组做 10,000 次源组聚 Bootstrap 95% 区间与 Holm 校正精确 McNemar 检验（表 9–10）。
- **反污染与附加严格度审计**：表 12 证实从未在公开仓库出现过的纯注入缺陷（18 题）平均解决率（63.5%）甚至高于回退历史修复（58.7%），排除记忆主导；此外对 57 题原无 P2P 测试的任务追加 140 项补充 P2P 回归套件（表 7）并在 4 款游戏上开展 SHA-256 锁定热门第三方 Mod 同载试点（表 8，322 对中 3 对在 DST 构建任务上因同载改变结果）。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2611.39516v1](https://arxiv.org/html/2611.39516v1)，表 2（12 款游戏按 All/Repair/Construction 完整分项结果）、表 9（150 题汇总与 12 游戏均值 95% 置信区间）及第 5 节（1,050 次运行失败归因）。
- 实验条件：表2与表9（arXiv:2611.39516v1，12 款游戏、5 种语言、150 项任务 = 100 修复 + 50 构建；统一文本+Shell 脚手架、无外网且隐藏游戏运行时/测试，单次尝试 pass@1；任务须编译、载入真实游戏或专服并与依赖第三方 Mod 共存、全通所有 F2P/P2P 实机测试且正常退出）：7 款模型的 12 游戏等权均值 Game avg. (%)、全量汇总结算 Pooled (%)、修复 Repair (%) 与构建 Construction (%) 解决率。

| 模型（统一脚手架） | 12 游戏均值 (%) | 全量汇总 (%) | 解决题数 | 修复 Repair (%) | 构建 Con. (%) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `Claude Opus 5.5` | 69.0% | 68.7% | 103/150 | 75.0% | 56.0% |
| `GPT-6 Astra` | 61.0% | 62.0% | 93/150 | 71.0% | 44.0% |
| `Kimi K3.1 Pro` | 49.5% | 49.3% | 74/150 | 61.0% | 26.0% |
| `DeepSeek-V4.1-Flash` | 44.9% | 44.7% | 67/150 | 56.0% | 22.0% |
| `MiniMax M3.1 Flash` | 25.0% | 24.7% | 37/150 | 35.0% | 4.0% |
| `GLM-5.3-Flash` | 22.5% | 22.7% | 34/150 | 26.0% | 16.0% |
| `Qwen3.8-27B` | 17.2% | 16.7% | 25/150 | 24.0% | 2.0% |

核心实证发现：
1. **实时宿主运行时拉开 51.8 pp 三层断崖，且从零构建全面低于修复**：`Claude Opus 5.5` 以 **69.0%** 领跑（汇总 103/150 = 68.7%，领先第二名 `GPT-6 Astra` 61.0% 达 **+8.0 pp**，95% CI [2.2, 14.4]）；`Kimi K3.1 Pro`（**49.5%**）与 `DeepSeek-V4.1-Flash`（**44.9%**）居第二梯队；其余三款开源模型全面跌破 25%（`MiniMax M3.1 Flash` 25.0%、`GLM-5.3-Flash` 22.5%、`Qwen3.8-27B` 17.2%）。全员构建任务均远难于修复（如 `Opus 5.5` 56.0% vs 75.0%，`GPT-6 Astra` 44.0% vs 71.0%，后三名构建仅 2.0%–16.0%）。
2. **70.0% 的失败运行以“自信交卷”告终，31.0% 明确宣称自测通过**：在 617 次未解决尝试中，**427 次（69.2%）** 成功编译载入真实游戏后才在实机加载或测试中失败——脱离真实宿主的静态检查或自建 Mock 根本无法捕获；**432 次（70.0%）** 以智能体主动宣告完成结束，其中至少 **191 次（31.0%）** 明确汇报本地自检已通过。
3. **跨宿主生态高度不均衡**：即便是榜首 `Claude Opus 5.5`，在不同游戏宿主间仍横跨 **40.0%（Palworld）至 93.3%（Minecraft）**；在 Palworld 上 7 款模型中有 5 款直接吃零分，说明宿主 API 约定与生命周期知识无法跨生态自动迁移。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：GameSWE 刻意禁止智能体在开发阶段启动真实游戏运行时，因此分数衡量的是“**离线盲写并一次对接复杂宿主运行时的准确率**”，**不能**直接等同于人类开发者或拥有实时调试器/热重载反馈回路的智能体在真实 Mod 开发中的上限。
- **主要混杂因素**：(1) **部署/精度差异**——`MiniMax M3.1 Flash` 采用 NVFP4 量化服务，且模型间推理努力设置依赖各端点默认/高档能力；(2) **宿主商业二进制分发门槛**——12 款商业游戏本体与 Steam Workshop 依赖（且首版 arXiv HTML 尚未放出公开 GitHub/HF 下载直链）令第三方复现门槛远高于纯开源 Docker 基准；(3) 20 题显式加载依赖第三方 Mod（仅 7 题 P2P 路径穿过第三方 Mod），其余 130 题默认空 Mod 列表，多组件冲突尚未全面铺开；(4) 未涵盖 `GPT-6.2` 与 `Gemini 4` 家族。
- **还没有覆盖与下一步控制**：下一步应公开发布标准化评测 Harness 与开源/可复现容器规范，增加“允许智能体连接实时宿主调试日志”的交互对照轨道，并把多插件同载冲突（如 DST 试点）扩展至浏览器扩展、IDE 插件与数据库/内核扩展等非游戏宿主生态。
<!-- EVIDENCE:limitations:END -->
