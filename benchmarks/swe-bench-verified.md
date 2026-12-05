# SWE-bench Verified：人工三审 500 题与统一 Bash Only 黄金标尺

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-08-13` · [原始来源](https://openai.com/index/introducing-swe-bench-verified/)<br>
> **Agentless + GPT-4o — % Resolved (Verified 500): 33.2%** (首版最佳（较原版16.0%翻倍）)；**Moatless Tools + GPT-4o — % Resolved (Verified 500): 30.2%** (首版次佳)<br>
> <sub>OpenAI 发布报告，GPT-4o 搭配五种开源脚手架（Agentless、Moatless Tools、AutoCodeRover、Aider、SWE-Agent）在 500 道 SWE-bench Verified 上的解决率对比。<em>首版仅在单一模型 GPT-4o 上对比五套脚手架；当前 swebench.com 默认主榜单已切换为统一 mini-SWE-agent 的 Bash Only 赛道，须与开放系统赛道区分解读。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-bench-verified.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-bench-verified.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🏛️ 基石 (Foundation) · `2024-08-13` |
| **核心考察** | 由 93 名资深开发者三审筛选出的 500 道高质量 SWE-bench Python 黄金子集，结合 Docker 沙箱与标准化 Bash Only（mini-SWE-agent）榜单成为行业核心坐标。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `调试与缺陷修复` · `代码与研究仓库` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://openai.com/index/introducing-swe-bench-verified/) · [💻 代码](https://github.com/SWE-bench/SWE-bench) · [📦 数据](https://huggingface.co/datasets/princeton-nlp/SWE-bench_Verified) · [🌐 项目](https://www.swebench.com/verified.html) · [🏆 榜单](https://www.swebench.com/) · [📊 结构化结果 JSON](../data/results/swe-bench-verified.json) |
| **相关评测** | [SWE-bench](swe-bench.md) · [SWE-bench Multilingual](swe-bench-multilingual.md) · [SWE-Lancer](swe-lancer.md) · [SWE-bench-Live](swe-bench-live.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-verified-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-verified-light.svg" />
  <img alt="SWE-bench Verified 主轨道成绩对比图（Bash Only % Resolved）" src="../assets/charts/swe-bench-verified-light.svg" width="100%" />
</picture>

<sub>Bash Only % Resolved · 24 条已记录结果 · 16 个骨干模型 · 已记录最佳：76.8%（mini-SWE-agent v2.0.0 + (high) / Claude Opus 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-bench-verified.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已完整阅读 OpenAI 官方发布报告（93 名开发者三审标注规程、过滤统计与首版五脚手架图表）及 swebench.com/verified.html 协议规范，并核验官方 leaderboards.json 原始数据；未复现实验。

[OpenAI Release Report (2024-08-13)](https://openai.com/index/introducing-swe-bench-verified/) · [SWE-bench Verified Protocol](https://www.swebench.com/verified.html) · [Official Leaderboard (Bash Only v2.0.0)](https://www.swebench.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

SWE-bench Verified 是 OpenAI Preparedness 团队与普林斯顿 SWE-bench 原作者针对原始 SWE-bench 存在系统性假阴性问题而联合推出的**人工清洗 500 题黄金子集**，现已成为衡量基础大模型编码与自主修复能力最具行业共识的基准坐标。

- **93 名专业开发者三审清洗**：团队招募 93 名通过 50 题入职考试的资深 Python 工程师，对原始 SWE-bench 中随机抽取的 1,699 个实例实行每人独立三审，按 0–3 严重度分别标注“问题描述是否欠规格”与“`FAIL_TO_PASS` 单元测试是否不公平地排斥合法解”（例如 `scikit-learn-14520` 要求精确匹配 PR 讨论才定下的警告文案）。采取最保守的最大严重度集成规则（任意一名标注员判 ≥2 分即剔除），最终过滤掉高达 **68.3%** 的原始样本（其中 38.3% 欠规格、61.1% 测试过严），并优先保留 1–4 小时与 >4 小时高难题后抽样构成 500 题（196 道 <15 分钟简单题、45 道 >1 小时难题）。
- **Docker 容器化与 Bash Only 标准化**：除清洗题目外，发布配套容器化 Docker 评测框架消除环境安装报错，后续更在 `swebench.com` 推出默认 `Bash Only` 视图——所有模型统一运行极简 ReAct 循环 `mini-SWE-agent`，剥离五花八门的专用脚手架与多次采样重排，首次实现基础语言模型的横向净对比。
- **相比前代基准的演进**：相比原始 SWE-bench 完整集（68.3% 噪声样本）与通过启发式缩小难度分布的 SWE-bench Lite，Verified 证明同一难度分桶内解决率亦普遍提升（说明剔除的是“不可解噪声”而非仅挑软柿子），直接确立了 2024–2026 年代码大模型发布会的必测标杆。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

由于 SWE-bench Verified 被广泛引用，不同报告极易在**脚手架版本、单/多次尝试与开源/闭源工具链**上混用口径，阅读榜单必须严守三条控制边界：

- **Bash Only vs Full Systems 严格隔离**：`Bash Only` 赛道限定单一极简 Bash 终端循环（`Attempts = 1`），无自定义 AST 搜索或测试选择重排；而 `Verified Full Systems` 允许复杂多智能体编排、跨模型集成（如 Atlassian Rovo Dev 组合 Claude 4 Sonnet 与 GPT-5、TRAE 多次尝试）与外部检索。
- **`mini-SWE-agent` v1.x 与 v2.x 不可直接混排**：官方协议页 `swebench.com/verified.html` 明确警告，v1.x 通过解析模型输出文本执行动作且固定 `temperature=0.0`，而 v2.0.0 改用原生工具调用且不强设温度，两代结果不可直接横向对比。因此上表严格锁定 `Mini: 2.0.0` 同代 13 款模型，确保完全公平。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 swebench.com Bash Only 赛道（mini-SWE-agent v2.0.0，单次尝试，500 道人工验证实例）；开放定制系统赛道（最高 79.2%）与 2024-08 首版基线（33.2%）在正文单独分析。

| 模型（mini-SWE-agent v2.0.0） | Bash Only 解决率（%） | 开源权重 | 日期 |
|---|---|---|---|
| Claude 4.5 Opus (high) | 76.8 | No | 2026-02-17 |
| Gemini 3 Flash (high) | 75.8 | No | 2026-02-17 |
| MiniMax M2.5 (high) | 75.8 | Yes | 2026-02-17 |
| Claude 4.6 Opus | 75.6 | No | 2026-02-17 |
| GLM 5 (high) | 72.8 | Yes | 2026-02-17 |
| GPT-5.2 (high) | 72.8 | No | 2026-02-17 |
| GPT-5.2-Codex | 72.8 | No | 2026-02-19 |
| Claude 4.5 Sonnet (high) | 71.4 | No | 2026-02-17 |
| Kimi K2.5 (high) | 70.8 | Yes | 2026-02-17 |
| DeepSeek-V3.2 (high) | 70.0 | Yes | 2026-02-17 |
| Gemini 3 Pro | 69.6 | No | 2026-02-26 |
| Claude 4.5 Haiku (high) | 66.6 | No | 2026-02-17 |
| GPT-5-mini | 56.2 | No | 2026-02-17 |

来源：[swebench.com Verified / Bash Only track (leaderboards.json, Mini: 2.0.0, Attempts=1)](https://www.swebench.com/)。

- **从首版 33.2% 飙升至 76.8%（统一 Bash）与 79.2%（开放系统）**：2024 年 8 月首版测试中，`GPT-4o` 在五套脚手架上最高为 `Agentless 33.2%`（较原始 SWE-bench `16.0%` 翻倍；`Moatless Tools 30.2%`、`AutoCodeRover 28.8%`、`Aider 28.4%`、`SWE-Agent 23.0%`）。到 2026 年 2 月统一 `mini-SWE-agent v2.0.0` 赛道，第一梯队已密集冲上 70%–77%：`Claude 4.5 Opus (high)` `76.8%`、`Gemini 3 Flash (high)` 与开源权重 `MiniMax M2.5 (high)` 并列 `75.8%`、`Claude 4.6 Opus` `75.6%`，而 `GLM 5`（`72.8%`）、`Kimi K2.5`（`70.8%`）与 `DeepSeek-V3.2`（`70.0%`）等开源权重模型已全面突破 70%，与闭源旗舰差距缩至 1–4 个百分点。
- **开放系统赛道逼近 80% 饱和线**：在允许定制脚手架的 Full Systems 榜单上，`Sonar Foundation Agent + Claude 4.5 Opus` 与 `live-SWE-agent + Claude 4.5 Opus (medium)` 并列达到 `79.2%`，`TRAE + Doubao-Seed-Code` 达 `78.8%`（多次尝试），`live-SWE-agent + Gemini 3 Pro Preview` 达 `77.4%`——验证脚手架仍能带来约 2–4 个百分点增益，但整体 500 题池已逼近饱和天花板。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

SWE-bench Verified 75%–79% 的成绩表明前沿模型已能在熟悉且规格清晰的 Python 仓库中解决绝大多数中小型缺陷，但不能将其等同于具备企业级长周期工程自主性。

- **边界与混杂因素**：第一，清洗虽去除了欠规格噪声，但也导致难度进一步向短平快任务倾斜——500 题中超过 90% 估计耗时不到 1 小时，且后续 SWE-bench Pro 论文指出其中 161 题仅需改动 1–2 行代码；第二，12 个 Python 仓库均为多年静态开源项目，训练数据记忆与仓库习惯过拟合风险极高；第三，仅覆盖 Python 后端/科学计算库，不包含多语言构建系统、前端视觉交互或从零需求澄清。
- **未覆盖缺口与下一坐标**：突破 Verified 饱和天花板的明确下一步是跨语言覆盖（SWE-bench Multilingual、Multi-SWE-bench）、按月活水防污染（SWE-bench-Live）、以及强 Copyleft 与商业私有仓库的长程多文件难题（SWE-bench Pro）。
<!-- EVIDENCE:limitations:END -->
