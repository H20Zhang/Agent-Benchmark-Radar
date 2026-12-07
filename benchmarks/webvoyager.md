# WebVoyager：实时公网多模态网页智能体过渡基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-01-25` · [原始来源](https://arxiv.org/html/2401.13919)<br>
> **WebVoyager (GPT-4V) — Human-Evaluated SR: 59.1%** (人工专家主评测最佳)；**WebVoyager (GPT-4V) — GPT-4V Auto-Eval SR: 57.1%** (自动评测 3 次均值 ±0.2%)<br>
> <sub>表1，WebVoyager 15 个真实网站共 643 项任务的总成功率（%），区分人工专家评测（Human）与 GPT-4V 完整轨迹自动评测（3 次均值±标准差，κ=0.70）。<em>实时网站会随时间改版且后续商业团队常自行删减 50–90 道失效题并更换自动裁判，导致 85%–94% 区间自报分数缺乏统一可比分母。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](webvoyager.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/webvoyager.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · ↗ 过渡 (Transition) · `2024-01-25` |
| **核心考察** | 在 15 个真实公开网站（Amazon、Booking、GitHub、Google Flights/Maps 等）上构建 643 项在线免登录多模态网页任务，开创实时互联网视觉标记浏览与 GPT-4V 轨迹自动评测范式。 |
| **评测维度** | `网页交互执行` · `视觉定位与元素识别` · `动态界面与安全鲁棒` · `网页与实时搜索` · `多模态与 GUI` · `回答质量` · `执行成功` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2401.13919) · [💻 代码](https://github.com/MinorJerry/WebVoyager) · [📊 结构化结果 JSON](../data/results/webvoyager.json) · [📚 引用 573](https://www.semanticscholar.org/paper/19261c6ad20c6c1e5585a8afcb88196173cbc8a6) |
| **相关评测** | [Online-Mind2Web](online-mind2web.md) · [ScreenSpot-Efficiency](screenspot-efficiency.md) · [IGG](igg.md) · [VisualWebArena](visualwebarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/webvoyager-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/webvoyager-light.svg" />
  <img alt="WebVoyager 主轨道成绩对比图（Human-Evaluated SR (%)）" src="../assets/charts/webvoyager-light.svg" width="100%" />
</picture>

<sub>Human-Evaluated SR (%) · 7 条已记录结果 · 4 个骨干模型 · 已记录最佳：59.1%（WebVoyager (Multimodal SoM) / GPT-4V） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/webvoyager.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 ACL 2024 原文 15 站任务构造、人工与 GPT-4V 自动评测协议、表 1–4 结果及误差分析、局限性与伦理声明，并核验官方 GitHub 仓库；未复现实验。

[arXiv:2401.13919v4](https://arxiv.org/html/2401.13919) · [Official code](https://github.com/MinorJerry/WebVoyager)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

WebVoyager（He et al., ACL 2024）将网页智能体评测从 Mind2Web 的离线静态快照与 WebArena 的自托管克隆站点直接推进到 **15 个真实运行的公网网站**（Allrecipes、Amazon、Apple、ArXiv、BBC News、Booking、Cambridge Dictionary、Coursera、ESPN、GitHub、Google Flights、Google Maps、Google Search、Hugging Face、Wolfram Alpha），经 Self-Instruct 扩写与人工核验构建 643 项端到端免登录任务（每站 40–45 题）。

- **视觉标记实时交互与自动裁判**：系统在实时 Selenium 浏览器中通过注入 JavaScript 为可交互元素叠加 Set-of-Marks 编号边框，使 `GPT-4V` 同时基于截图与编号执行点击、输入、滚动、翻页与回答；由于真实开放网站无法编写固定数据库检查脚本，论文提出主人工轨迹评判 + `GPT-4V` 完整轨迹自动评测协议（与人工一致率 85.3%、Cohen's κ=0.70）。
- **相比既有基准的演化**：WebVoyager 首次把真实动态网页（如机票日期选择器、实时搜索、动态筛选栏）纳入多模态闭环评测，成为 2024–2025 年商业浏览器代理（OpenAI Operator、Browser Use 等）最常引用的实时公网试金石，同时也因网站漂移与裁判偏置直接催生了更严格的 **Online-Mind2Web**。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

WebVoyager 的可比性高度依赖运行时间点、任务分母完整性与裁判模型锁定。

- **原论文对照协议**：表 1 以 643 题全集评估 `GPT-4 (All Tools)`（依赖 Bing 抓取、无法直接交互网站）、`WebVoyager Text-only`（仅无障碍树）及 `WebVoyager`（GPT-4V 多模态），并在表 3 交叉检验 `GPT-4V`、`Claude-3-Opus` 与 `GPT-4o` 三款模型互作代理与裁判的矩阵，明确暴露了裁判自偏好现象（例如 `Claude-3-Opus` 评自己 61.6%，而 `GPT-4V` 评它仅 52.8%；`GPT-4o` 评自己 64.1%，而 `GPT-4V` 评它 55.5%）。
- **跨时间不可比风险**：由于实时公网站点不断变更 DOM、添加反爬 CAPTCHA 或令旧日期任务过期，2025–2026 年多家商业框架在自报 WebVoyager 分数（85%–94%）时各自删减了 50–90 道“不可行”题目且更换了裁判模型；因此本库主轨道严格锁定原文 643 题人工/同裁判可比基线，不将非统一分母的商业营销数字混排为官方 SOTA。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表1：15 个实时公网网站共 643 项任务（每站 40–45 题）上的任务成功率（%）；前 3 行为人工专家逐轨迹评判，后 4 行为 GPT-4V 完整轨迹自动评测 3 次运行均值。

| 系统与评测方式 | Amazon（%） | Booking（%） | GitHub（%） | Google Flights（%） | Google Search（%） | 总成功率（%） |
|---|---|---|---|---|---|---|
| GPT-4 (All Tools) [Human] | 17.1 | 22.7 | 48.8 | 2.4 | 60.5 | 30.8 |
| WebVoyager Text-only [Human] | 31.7 | 2.3 | 61.0 | 7.1 | 67.4 | 40.1 |
| WebVoyager (GPT-4V) [Human] | 58.5 | 43.2 | 63.4 | 59.5 | 76.7 | 59.1 |
| WebVoyager Text-only [GPT-4V Auto] | 43.1 | 2.3 | 63.4 | 7.1 | 75.2 | 44.3 |
| WebVoyager (GPT-4V) [GPT-4V Auto] | 52.9 | 32.6 | 59.3 | 51.6 | 77.5 | 57.1 |
| WebVoyager (Claude-3-Opus) [GPT-4V Auto] | 58.6 | 19.0 | 56.9 | 15.1 | 72.9 | 52.8 |
| WebVoyager (GPT-4o) [GPT-4V Auto] | 53.7 | 43.9 | 57.7 | 28.6 | 63.6 | 55.5 |

来源：[Table 1 (Section 5.2)](https://arxiv.org/html/2401.13919)。

- **多模态相对纯文本的压倒性优势**：在人工专家评测下，多模态 `WebVoyager (GPT-4V)` 取得 **59.1%** 总成功率，大幅领先纯无障碍树 `WebVoyager Text-only`（**40.1%**）与依赖搜索抓取的 `GPT-4 (All Tools)`（**30.8%**）。差异最悬殊的是复杂视觉控件密集站点：在 Booking（43.2% vs. 2.3%）与 Google Flights（59.5% vs. 7.1%）上，纯文本无障碍树几乎完全瘫痪。
- **失败归因与裁判瓶颈**：表 4 人工错误分析显示四大失因依次为导航卡死（44.4%）、视觉定位失误（24.8%）、模型幻觉（21.8%）与提示对齐失败（9.0%）；而表 2 显示仅看最后 1–3 张截图时自动裁判一致率跌至 75.3%–81.3%，即便看全轨迹也仅 85.3%，后续 Online-Mind2Web 审计更揭示 WebVoyager 自动评测器因轻信代理最终文本幻觉而产生大量假阳性。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

WebVoyager 是实时公网网页智能体的重要过渡坐标，但已不再适合作为无审计单分数排行榜。

- **局限与混杂因素**：第一，任务严格排除需登录与 CAPTCHA 网站，且动作空间不支持拖拽与视频解析；第二，仅 15 个公网网站且大量任务含相对/绝对日期，随时间产生严重环境漂移与反爬拦截；第三，原版 `GPT-4V` 自动裁判存在明显的模型自偏好与假阳性幻觉漏检；第四，缺乏官方持续维护的统一第三方核验榜单，导致各团队自删题目后分母失真。
- **未覆盖缺口与下一坐标**：实时公网网页智能体评估应迁移至覆盖 136 个网站、配备独立人工复核与高一致性 `WebJudge` 的 **Online-Mind2Web**；需确定性后端状态复现的多模态网页评测则应结合 **VisualWebArena**。
<!-- EVIDENCE:limitations:END -->
