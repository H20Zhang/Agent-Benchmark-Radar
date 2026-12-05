# SWE-bench-Live：RepoLaunch 自动化防污染活水 SWE 基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-05-29` · [原始来源](https://arxiv.org/html/2505.23419v2)<br>
> **OpenHands + Claude 3.7 Sonnet — Full (1,319) % Resolved: 19.25%** (表4全集最佳)；**OpenHands / SWE-agent + Claude 3.7 Sonnet — Lite (300) % Resolved: 17.67%** (表3 Lite 并列最佳)<br>
> <sub>表3与表4，首发 93 个 Python 仓库 1,319 题 Full 集与 300 题 Lite 子集，对比 OpenHands、SWE-agent 与 Agentless 搭配四款旗舰模型（T=0.0）。<em>实时官网榜单随月度数据更新不断演化，且 2026 年高分提交（最高 71.00%）采用定制商业/开源代理与更新一代旗舰模型，须注意提交日期与 verified 复核状态差异。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-bench-live.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-bench-live.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2025-05-29` |
| **核心考察** | 基于自动构建 Docker 测试环境的 RepoLaunch 流水线，按月持续采集新鲜 GitHub Issue 的防污染动态 SWE 基准（首发 93 仓库 1,319 题，现已扩至多语言与 Windows）。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `调试与缺陷修复` · `多语言代码工程` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2505.23419) · [💻 代码](https://github.com/microsoft/SWE-bench-Live) · [📦 数据](https://huggingface.co/datasets/SWE-bench-Live/SWE-bench-Live) · [🏆 榜单](https://swe-bench-live.github.io/) · [📊 结构化结果 JSON](../data/results/swe-bench-live.json) · [📚 引用 115](https://www.semanticscholar.org/paper/ad6482acfc6678be76068a5476bf096b73c8bcb6) |
| **相关评测** | [SWE-bench Multilingual](swe-bench-multilingual.md) · [Multi-SWE-bench](multi-swe-bench.md) · [PatchBench](patchbench.md) · [SWE-bench Pro](swe-bench-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-live-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-live-light.svg" />
  <img alt="SWE-bench-Live 主轨道成绩对比图（Lite % Resolved）" src="../assets/charts/swe-bench-live-light.svg" width="100%" />
</picture>

<sub>Lite % Resolved · 17 条已记录结果 · 11 个骨干模型 · 已记录最佳：71%（TianxiCode / DeepSeek-V4.1-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-bench-live.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文 v2 全文（RepoLaunch 自动化 Docker 环境搭建流水线、93 仓库统计、表 1–6 与附录 F 局限），并核验官方 GitHub 与 swe-bench-live.github.io 实时 reports-0605.jsonl（163 条记录）；未复现实验。

[arXiv:2505.23419v2](https://arxiv.org/html/2505.23419v2) · [Official code](https://github.com/microsoft/SWE-bench-Live) · [Official Live Leaderboard](https://swe-bench-live.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

SWE-bench-Live（微软亚洲研究院与上海 AI 实验室，NeurIPS 接收）直击静态 SWE 基准的两大结构性死穴——**时间固化带来的数据污染**与**人工搭建 Docker 测试环境成本极高（如 SWE-Gym 耗费 200+ 小时）**——通过智能体化流水线 `RepoLaunch` 首次实现按月自动注入新鲜真实 GitHub Issue 的活水 SWE 基准。

- **RepoLaunch 自动化快照环境构建**：针对不同提交间依赖版本频繁冲突的痛点，`RepoLaunch` 模拟资深工程师上手陌生仓库的流程，自动定位 CI/CD 配置与 README、在容器内交互式安装源码依赖并跑通测试套件，随后通过多次重复执行验证至少存在稳定 `FAIL_TO_PASS` 跃迁且无脆弱测试抖动，自动产出带 `image_key`、`test_cmds` 与 `log_parser` 的可执行实例。
- **93 个仓库规模与持续多语言/Windows 扩张**：2025 年 5 月首发即覆盖 **93 个 Python 仓库**（原版 SWE-bench 仅 12 个）的 **1,319 个 2024 年后新鲜 Issue** 与 300 题 `Lite` 子集；此后官网按月滚动增补，并扩展出 `Verified`（500 题）、6 门非 Python 语言（C/C++、C#、Java、TS/JS、Go、Rust）以及罕见的 **Windows 原生环境**子集。
- **相比前代基准的演化**：将 LiveCodeBench 的“活水防污染”思想成功落地到高运维成本的仓库级 Docker 评测，并首次在表 5 量化验证了陌生仓库泛化退化（同为新鲜 Issue，来自原始 SWE-bench 12 仓库解决率 `22.96%` vs 非 SWE-bench 新仓库仅 `18.89%`，差距超 4 个百分点）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

阅读 SWE-bench-Live 榜单时必须严守三项协议边界，避免把不同时间快照或未复核的定制系统混作同条件比较：

- **首发受控实验（表 3–4）**：论文固定三套开源代理预算——`OpenHands` 最多 60 轮（T=0）、`SWE-agent` 最多 100 次 LLM 调用（T=0）、`Agentless` 省略回归重排做单次定位修复——在 4 款模型（GPT-4o、GPT-4.1、Claude 3.7 Sonnet、DeepSeek-V3）上报告解决率、补丁应用率与文件级定位成功率。
- **实时榜单的滚动快照与复核标记**：官网 `reports-0605.jsonl` 横跨 2025-05 至 2026-12，存在三类混杂：一是不同日期提交对应不同月度滚动池（且部分提交仅覆盖 267/300 题，主表已剔除以保证 300 题分母一致）；二是仅部分条目带有官方 `verified=true` 复核标记；三是定制商业/专有脚手架（TianxiCode、Slingshot、AMI Agent、agav-agent）与标准 `SWE-agent` 并存。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 swe-bench-live.github.io 实时 Python Lite 榜单（完整 300 题分母，剔除 267 题不全提交），同时标注官方轨迹复核标记与提交日期；论文表 3–4 首发基线及多语言/Windows 分榜在正文对照分析。

| 系统 / 模型 | Lite 解决率（%） | 解决题数（/300） | 官方复核 | 日期 |
|---|---|---|---|---|
| TianxiCode + DeepSeek-V4.1-Flash | 71.00 | 213 | — | 2026-10-08 |
| Slingshot-v3.4.0 + GPT-5.6-Sol | 70.33 | 211 | — | 2026-09-26 |
| AMI Agent + Claude 4.6 Opus | 63.00 | 189 | — | 2026-06-23 |
| agav-agent + GPT-5.5 (Medium) | 62.00 | 186 | Yes | 2026-09-03 |
| Slingshot-v3.3.0 + GPT-5.6-Sol | 44.67 | 134 | Yes | 2026-08-31 |
| SWE-agent + Claude 4.5 Sonnet | 36.00 | 108 | — | 2025-12-01 |
| AiWork.Code + Claude 4.8 Opus (xhigh) | 34.00 | 102 | Yes | 2026-09-09 |
| OpenHands + Qwen3-Coder-480B-A35B | 24.67 | 74 | — | 2025-07-25 |
| SWE-agent + GPT-5 (Medium) | 24.33 | 73 | — | 2025-11-01 |
| SWE-agent + Claude 3.7 Sonnet | 17.67 | 53 | — | 2025-05-01 |
| SWE-agent + GPT-4.1 | 16.33 | 49 | — | 2025-05-01 |

来源：[swe-bench-live.github.io/reports-0605.jsonl (Python Lite, n=300) & Paper Tables 3–4](https://swe-bench-live.github.io/)。

- **首发冷启动低至 17%–19%，2026 年定制智能体跃升至 62%–71%**：2025 年 5 月首发论文表 3–4 显示，同期在 SWE-bench Verified 达 60%+ 的 `Claude 3.7 Sonnet` 在 `SWE-bench-Live Lite` 上仅得 `17.67%`（Full 1,319 题 `19.25%`），`SWE-agent + GPT-4.1` 仅 `16.33%`（Full `18.57%`），`GPT-4o` 更是跌破 10%（Full `9.10%`），凸显新鲜仓库与防污染造成的剧烈落差。至 2026 年秋，Python `Lite` 榜单已攀升至 `TianxiCode + DeepSeek-V4.1-Flash` `71.00%`（213/300）与 `Slingshot-v3.4.0 + GPT-5.6-Sol` `70.33%`（211/300），通过官方复核的最高分则由 `agav-agent + GPT-5.5 (Medium)` 保持在 `62.00%`（186/300），仍较静态 Verified 存在 10–15 个百分点落差。
- **跨语言与 Windows 依然处于硬核前沿**：官方最新多语言与 Windows 分榜揭示极大不均衡——Go（`AMI Agent + Claude 4.6 Opus` `74.64%`）、Java（`TianxiCode + DeepSeek-V4.1-Flash` `68.12%`）与 TS/JS（`Slingshot-v3.4.0 + GPT-5.6-Sol` `68.04%`）进展迅速，但 Rust（`50.88%`）、C#（`44.87%`）、C/C++（`43.75%`）与 **Windows**（`Win-agent + Claude 4.5 Sonnet` 仅 `30.00%`，`GPT-5.5` `26.67%`）仍深陷低分区间。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

SWE-bench-Live 成功打破了静态 SWE 基准的污染困局，但其自动化活水机制也引入了新的方法学权衡。

- **边界与混杂因素**：第一，全自动 `RepoLaunch` 虽验证了测试可执行性与非抖动性，但默认 Lite/Full 集未经过类似 SWE-bench Verified 那样的人工三审歧义排查（`Verified` 子集目前榜单仅 2 条记录）；第二，随月度更新滚动切换题池虽防污染，却导致不同月份提交的系统实际评测在不完全相同的 300 题上，且缺少类似 LiveCodeBench 的“严格交集时间窗”强制对齐视图；第三，附录 F 指出高成本导致大多实验仅单次运行，模型调用随机性未通过多次重采样量化。
- **未覆盖缺口与下一坐标**：活水开源 Issue 之外，真正面向商业闭源架构、长程多文件特征开发的难题由 Scale AI 的企业级基准 SWE-bench Pro（GPL 强开源 + 18 家初创公司商业私有仓库）承接。
<!-- EVIDENCE:limitations:END -->
