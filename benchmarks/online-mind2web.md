# Online-Mind2Web：136 站点实时网页与 WebJudge 自动裁判基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-04-02` · [原始来源](https://arxiv.org/html/2504.01382)<br>
> **OpenAI Operator (CUA) — Human Eval SR: 61.3%** (首版最佳；WebJudge(o4-mini) 58.3%)；**Claude Computer Use 3.7 — Human Eval SR: 56.3%** (第二；多数 GPT-4o 代理仅 28%–31%)<br>
> <sub>表2，Online-Mind2Web 136 个真实网站 300 项任务上的首版人工核验成功率（Human Eval SR %）与 WebJudge（GPT-4o / o4-mini / 7B）自动评测对比。<em>截至 2026-12 官方人工核验榜已飙升至 97.7%（Hark Handoff）与 97.3%（Navigator n1.5），开源权重 MolmoWeb2-27B 达 72.7%；不同自动裁判（o4-mini vs. GPT-6-Luna）分数不可直接混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](online-mind2web.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/online-mind2web.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · ↗ 过渡 (Transition) · `2025-04-02` |
| **核心考察** | Mind2Web 的在线实时演进基准，在 136 个真实热门网站上精选 300 项无 CAPTCHA 的分层任务（Easy/Medium/Hard），配套独立人工核验榜单与关键截图自动裁判 WebJudge。 |
| **评测维度** | `网页交互执行` · `视觉定位与元素识别` · `动态界面与安全鲁棒` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `回答质量` · `执行成功` · `效率与成本` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2504.01382) · [💻 代码](https://github.com/OSU-NLP-Group/Online-Mind2Web) · [📦 数据](https://huggingface.co/datasets/osunlp/Online-Mind2Web) · [🏆 榜单](https://huggingface.co/spaces/osunlp/Online_Mind2Web_Leaderboard) · [📊 结构化结果 JSON](../data/results/online-mind2web.json) · [📚 引用 224](https://www.semanticscholar.org/paper/e17d67990721add9597890e777cb337ef9a20973) |
| **相关评测** | [Odysseys](odysseys.md) · [WebVoyager](webvoyager.md) · [CAP](cap.md) · [VisualWebArena](visualwebarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/online-mind2web-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/online-mind2web-light.svg" />
  <img alt="Online-Mind2Web 主轨道成绩对比图（Human-Verified SR (%)）" src="../assets/charts/online-mind2web-light.svg" width="100%" />
</picture>

<sub>Human-Verified SR (%) · 21 条已记录结果 · 7 个骨干模型 · 已记录最佳：97.7%（Hark / Hark Handoff） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/online-mind2web.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 300 题实时筛选流程、WebJudge 关键点与关键截图裁判框架、表 1–5 主结果与 AgentRewardBench 泛化检验及附录 A–H，并直接抓取解析 HuggingFace 官方排行榜全部 CSV（人工榜、o4-mini 榜与 GPT-6-Luna 榜，2026-12-05）；未复现实验。

[arXiv:2504.01382v4](https://arxiv.org/html/2504.01382) · [Official code](https://github.com/OSU-NLP-Group/Online-Mind2Web) · [Official HF Leaderboard (2026-12-05)](https://huggingface.co/spaces/osunlp/Online_Mind2Web_Leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Online-Mind2Web（Xue et al., OSU NLP & UC Berkeley, 2025-04-02）直面 2025 年初网页智能体圈“虚假繁荣”的核心质疑：作者抽查 650 条原始离线 Mind2Web 任务，发现高达 **47%** 已失效或参考轨迹过期，同时指出被广泛引用的 WebVoyager 自动裁判因轻信最终文本幻觉而产生大量假阳性。

- **136 站点 300 题实时构建**：团队系统剔除歧义任务、失效任务与强 CAPTCHA 站点，从 Mind2Web 精选 167 题、改写 24 题、纳入 Mind2Web-Live 34 题并基于 SimilarWeb 高流量站点新建 75 题，形成横跨 **136 个真实网站、12 大领域**的 **300 项**高质量实时任务，并按参考轨迹长度细分为 Easy / Medium / Hard 三档。
- **相比前身的演化与 WebJudge 裁判**：相比离线 Mind2Web 与仅 15 站点的 WebVoyager，Online-Mind2Web 将实时网站多样性扩展约 9 倍，并针对长轨迹（如 Operator 常超 100 张截图）塞满上下文导致传统自动裁判失灵的问题，提出三阶段 `WebJudge`（识别任务关键要求 → 从全轨迹筛出高相关关键截图 → 结合动作历史做综合判定），在 6 支代理上取得 **85.7%**（`o4-mini`）与 **87.0%**（开源 `WebJudge-7B`）人工一致率，显著高于 WebVoyager 裁判（73.9%–78.7%）与 AgentTrek（66.9%）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Online-Mind2Web 官方 Hugging Face 排行榜是实时网页领域协议纪律最严密的公共榜单之一。

- **多裁判分轨与 Verified 审核标识**：榜单分别维护独立的 **Human-Verified 人工核验榜**（由 OSU NLP、Halluminate 与 Careerflow.ai 第三方人工逐轨审核）、**WebJudge (o4-mini) 榜**与 2026-11 新增的 **WebJudge (GPT-6-Luna) 榜**，并在自动榜中通过 `Verified=True/False` 清晰隔离官方/第三方验证提交与厂商自报分数（例如 `GPT-5.4` 92.8% 与 `Eko-V2` 78.0% 标注为 `Verified=False`，本库仅将 `Verified=True` 收录进核验轨道）。
- **搜索约束混杂**：附录表 B.3 显示允许代理绕道 Google Search 可将 Browser-Use 成功率直接从 26% 抬升至 31%（+5pp），因此在跨系统对照时须留意是否强制起始页内交互及执行时间窗口。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：Online-Mind2Web 136 个实时网站 300 项任务上的首版人工核验成功率（Human Eval SR %），及三种 WebJudge 裁判（GPT-4o、o4-mini、WebJudge-7B）测得的成功率与人工一致率（AR %）。

| 网页智能体 | 人工核验 SR（%） | WebJudge(o4-mini) SR（%） | o4-mini 一致率 AR（%） | WebJudge-7B SR（%） | 7B 一致率 AR（%） |
|---|---|---|---|---|---|
| OpenAI Operator | 61.3 | 58.3 | 83.7 | 59.0 | 86.3 |
| Claude Computer Use 3.7 | 56.3 | 47.3 | 82.3 | 48.7 | 84.3 |
| SeeAct (GPT-4o) | 30.7 | 30.0 | 85.3 | 28.0 | 86.0 |
| Browser Use (GPT-4o) | 30.0 | 26.0 | 89.3 | 24.3 | 88.3 |
| Claude Computer Use 3.5 | 29.0 | 24.0 | 87.0 | 26.0 | 89.7 |
| Agent-E (GPT-4o) | 28.0 | 27.0 | 86.3 | 26.0 | 87.3 |

来源：[Table 2 (Section 4.2)](https://arxiv.org/html/2504.01382)。

- **2025 发布期戳破“90% 幻觉”**：首版人工核验表 2 中，此前在 WebVoyager 上高歌猛进的 GPT-4o 代理在 136 站点真实任务上集体回落至 ~30%（`SeeAct` **30.7%**、`Browser Use` **30.0%**、`Claude 3.5 CUA` **29.0%**、`Agent-E` **28.0%**，Hard 档仅 6.8%–14.9%）；唯有原生计算机操控模型 `OpenAI Operator`（**61.3%**）与 `Claude 3.7 CUA`（**56.3%**）突破 55%。
- **2025 下半年至 2026 年迅速逼近天花板**：官方人工核验榜在一年半内实现跨越式跃升：`Google Computer Use / Gemini 2.5`（**69.0%**，2025-09）→ `Navigator / n1-preview`（**78.7%**，2025-11）→ `ACT-2 / GPT-5.4`（**92.7%**，2026-08）→ `Navigator / n1.5-latest`（**97.3%**，2026-06）→ `Hark / Hark Handoff`（**97.7%**，Easy/Hard 均 100.0%，2026-08）；开源权重方面，Allen AI `MolmoWeb2-27B` 于 2026-12-02 达到 **72.7%** 人工核验（WebJudge GPT-6-Luna 75.3%），显示开源与顶尖商业系统仍存在约 25 个百分点差距。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

Online-Mind2Web 成功建立了高质量实时公网评估规范，但在 2026 年商业系统达 97.7% 后已显露明确天花板。

- **边界与混杂因素**：第一，全部 300 题均为免登录、非强反爬公开网站上的单会话浏览/查询任务，不包含需身份认证的真实交易、跨站状态修改或强验证阻断场景；第二，不同提交横跨 2025-03 至 2026-12 共 21 个月，期间 136 个实时网站发生持续页面演进与局部变更；第三，即便是当前最优自动裁判 `WebJudge`，与人工的一致率上限仍停留在 ~85%–87%，在 90%+ 高分段容易被裁判误差掩盖细微差异；第四，商业系统（如 Hark Handoff、Navigator n1.5）的内部多模型与重试机制不透明。
- **未覆盖缺口与下一坐标**：未来实时网页前沿需转向含真实账号权限、复杂表单交易与长程跨会话记忆的动态互联网评测，并保留 Online-Mind2Web 人工核验榜作为开源权重网页模型（如 MolmoWeb2）的公开季度标尺。
<!-- EVIDENCE:limitations:END -->
