# LifeTrail

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-05` · [原始来源](https://arxiv.org/html/2612.09085v1)<br>
> **A-MEM · GPT-6 Luna — Overall Accuracy (%): 70.2** (全集 7 套系统最佳（金证上界 85.7%）)；**Kimi K3.1 Pro · Agentic RAG — LifeTrail-Hard Accuracy (%): 75.0** (表 S4 高难 100 题最佳推理努力)<br>
> <sub>表2：LifeTrail 1,327 题完整集（154 位用户、最长 3 个月多模态生活轨迹），对比 7 套记忆/RAG 系统与 3 款回答模型（GPT-6 Luna 金证上界 85.7%）。<em>单设备穿戴记录缺失手机端交互且音频仅保留转写，历史按锚点冻结且 LifeTrail-Hard 仅 100 题（±10 点区间）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](lifetrail.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/lifetrail.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-05` |
| **核心考察** | 基于 154 位真实用户长达 3 个月的 18 万余条穿戴式多模态生活记录（LifeAtlas），通过 1,327 道涵盖 16 项任务的选择题与 100 题高难子集评测个人助手的多模态记忆、个性化推断与主动协助能力。 |
| **评测维度** | `长期召回` · `状态更新` · `多模态记忆` · `记忆驱动行动` · `用户状态与个性化` · `多源与异构数据` · `离线执行轨迹` · `回答质量` · `检索质量` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.09085v1) · [🌐 项目](https://wangzixuan-looki.github.io/lifetrail.github.io) · [📊 结构化结果 JSON](../data/results/lifetrail.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d09d2ccd21c4f653e44c832d60d466313456bdec) |
| **相关评测** | [R²-MobileMemory](r2-mobilememory.md) · [AstroMemBench](astromembench.md) · [HEAMS](heams.md) · [LongMemEval-V2](longmemeval-v2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lifetrail-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lifetrail-light.svg" />
  <img alt="LifeTrail 主轨道成绩对比图（Overall Accuracy）" src="../assets/charts/lifetrail-light.svg" width="100%" />
</picture>

<sub>Overall Accuracy (%) · 31 条已记录结果 · 10 个骨干模型 · 已记录最佳：70.2%（A-MEM / GPT-6 Luna） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/lifetrail.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节与附录 A–G（含 LifeAtlas 真实生活轨迹规模、16 项任务分类表 S1、种子题表示例表 S2、主结果表 2 与置信区间表 S3、LifeTrail-Hard 推理努力扩展表 S4、每题输入词元表 S5 及附录 G 局限性讨论），并核验官方项目页在线可访问；未独立复现实验。

[arXiv:2612.09085v1](https://arxiv.org/html/2612.09085v1) · [Project page](https://wangzixuan-looki.github.io/lifetrail.github.io)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

LifeTrail 以**真实多月穿戴式多模态生活轨迹上的个人记忆、个性化推断与主动协助（Proactive Assistance）**为测量对象，检验个人 AI 助手能否跨越数周至三个月的异构记录（照片、音频转写、地点、时间戳与助手对话），在给定锚点时刻之前准确召回细节、跟踪状态更新、推断稳定偏好并判断何时主动介入。

- **真实底库与四维任务构造**：作者首先采集 **LifeAtlas**——来自 154 位在 2026 年 7 月中旬至 10 月中旬佩戴记录相机的真实用户的 18 万余条多模态生活记录（含 9.5 万余个连续活动片段 `moment` 与 25 万余张照片，每条记录按结束时间严格因果截断，仅暴露锚点时间 `t_q` 之前的历史）。在其上通过“证据包采样 → 多模型写作 → 交叉盲审与人工核验”构建 **LifeTrail**（1,327 道四选一/二选一选择题，覆盖 154 位用户）与高难度子集 **LifeTrail-Hard**（100 题、57 位用户，覆盖全部 16 类任务）。16 项任务划分为四大能力：个性化（Personalization，410 题，含产品设计/生活方式/沟通偏好、心理倾向推断、场景建议与幻觉探针）、记忆（Memory，430 题，含单跳/多跳、更新事实与 7 日习惯聚合）、主动协助（Proactive，264 题，含是否打扰 `should-disturb`、消息择优与下一行为预测）与多模态锚定（Grounding，223 题，含照片像素细节、图像定位与音频摘要细节）。
- **相比既有基准**：相比基于合成对话或短周期记录的 [LoCoMo](locomo.md)、[LongMemEval](longmemeval.md)、[Mem-Gallery](mem-gallery.md)、[MemEye](memeye.md) 与 [LifeBench](lifebench.md)，LifeTrail 首次把 3 个月跨度的真实多模态穿戴记录、显式事实更新/幻觉克制与“是否应该打扰用户”的主动协助决策统一到同一因果截断评测接口下，并通过无证据下界与真值证据上界直接分离“检索定位瓶颈”与“基于证据的推理瓶颈”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

LifeTrail 在完全冻结的因果截断历史与统一 MCQ 计分口径下，横向对比两类截然不同的证据访问范式：查询无关的预构建记忆系统与查询感知的按需检索系统，并进一步在 LifeTrail-Hard 上分离推理努力与工具调用预算的边际收益。

- **评测协议与受控对比**：全集 1,327 题对比 3 套查询无关记忆系统（`A-MEM`、`Mem0`、`MemFit`，在提问前基于可见历史构建记忆库）与 4 套查询感知检索系统（`Naive RAG` 基于文本与图片描述嵌入返回 Top-10 含照片记录；`MM RAG w/o rerank` 与 `MM RAG w/ rerank` 使用图文融合嵌入；`Agentic RAG` 在最多 15 次工具调用内自主搜索与打开记录），另设 `No evidence` 下界与 `Gold evidence` 上界。全部设置共享三款回答模型：`Qwen3.8-Flash`（关闭思考）、`DeepSeek-V4.1-Flash`（关闭思考）与 `GPT-6 Luna`（medium 思考）；空答或无法解析均判错，表 S3 给出万次自助抽样 95% 置信区间（全集在 ±2.7 百分点以内）。因 `GPT-6.1 Sol` 参与出题与难度筛选，作者明确将其排除出评测名单以防出题模型自利偏差。
- **推理努力与成本控制**：在 100 题 `LifeTrail-Hard` 上，作者评测来自 11 家提供方的 22 款前沿模型在 `Agentic RAG` 下的默认与最高推理努力，并汇报每题美元成本与工具上限（4 至 32 次）扩展曲线，证明提高推理努力（如 `Qwen3.8-Max` 提升 +46 百分点、`GPT-6 Luna` +37 百分点）远比把工具调用上限从 16 翻倍到 32（至多 +2 百分点）更有效。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：LifeTrail 完整 1,327 题多模态生活轨迹评测集（154 位真实用户、最长 3 个月记录），比较 7 套记忆/RAG 系统与无证据下界、真值证据上界在 Qwen3.8-Flash（关闭思考）、DeepSeek-V4.1-Flash（关闭思考）与 GPT-6 Luna（medium 思考）上的准确率（%），同时报告平均每题输入词元数（千词元）。

| 系统与回答模型 | 个性化推断 (%) | 记忆召回 (%) | 主动推断 (%) | 视觉锚定 (%) | 音频锚定 (%) | 总体准确率 (%) | 输入 (k tok) |
|---|---|---|---|---|---|---|---|
| A-MEM · GPT-6 Luna | 78.2 | 67.1 | 53.6 | 71.3 | 86.0 | 70.2 | 47.8 |
| Mem0 · GPT-6 Luna | 75.0 | 66.6 | 58.6 | 51.5 | 80.9 | 68.1 | 101.2 |
| Naive RAG · GPT-6 Luna | 75.1 | 61.1 | 52.5 | 69.8 | 73.8 | 65.3 | 13.8 |
| MemFit · GPT-6 Luna | 65.3 | 54.6 | 56.7 | 60.3 | 72.9 | 62.3 | 20.2 |
| MM RAG w/ rerank · GPT-6 Luna | 73.4 | 47.9 | 51.7 | 50.0 | 57.0 | 58.9 | 5.8 |
| MM RAG w/o rerank · GPT-6 Luna | 68.8 | 49.6 | 49.6 | 47.4 | 52.3 | 56.1 | 4.5 |
| Mem0 · DeepSeek-V4.1-Flash | 67.8 | 58.7 | 26.7 | 46.1 | 69.0 | 56.0 | 98.8 |
| A-MEM · Qwen3.8-Flash | 66.6 | 58.4 | 19.2 | 44.7 | 78.7 | 54.0 | 49.0 |
| Agentic RAG · DeepSeek-V4.1-Flash | 57.8 | 55.5 | 31.1 | 63.8 | 64.5 | 52.3 | 48.7 |
| Agentic RAG · GPT-6 Luna | 52.0 | 59.7 | 34.9 | 61.2 | 65.4 | 51.8 | 23.3 |
| No evidence · GPT-6 Luna (lower) | 53.2 | 37.8 | 41.2 | 34.5 | 41.1 | 44.2 | 0.1 |
| Gold evidence · GPT-6 Luna (upper) | 90.2 | 93.3 | 54.2 | 91.4 | 93.5 | 85.7 | 14.1 |

全集 1,327 题上，查询无关的整合式记忆系统整体领先检索基线：`A-MEM` 与 `Mem0` 在 `GPT-6 Luna` 下分别取得 **70.2%** 与 **68.1%** 总体准确率，领先 `Naive RAG`（65.3%）与 `Agentic RAG`（51.8%），但**每一套记忆与 RAG 系统仍落后对应真值证据上界至少 15 个百分点**（`Gold evidence` 下 `GPT-6 Luna` 达 85.7%、`Qwen3.8-Flash` 74.6%、`DeepSeek-V4.1-Flash` 74.5%），表明检索定位关键记录仍是核心瓶颈（`MM RAG w/ rerank` Top-10 金证召回仅 20.1%，`Qwen3.8-Flash` Agentic RAG 仅打开 31.1%）。此外，`Agentic RAG` 虽在记忆召回与视觉锚定上优于重排多模态 RAG，却在个性化与更新事实任务上显著拉低准确率（把无证据时原本答对的个性化题目翻错 2–3 倍）；而在主动推断任务上，即便给出真值证据，`GPT-6 Luna` 也仅 54.2%（随机基线 36.1%）。在 `LifeTrail-Hard`（表 S4）上，开源模型 `Kimi K3.1 Pro` 以 75%（正文主图汇报 74%，最高努力表 S4 达 75%）居首，其次为 `GPT-6 Sol`（70%）与 `Qwen3.8-Max`（62%）。

[arXiv:2612.09085v1](https://arxiv.org/html/2612.09085v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

LifeTrail 以真实多月穿戴轨迹大幅提升了个人助手评测的生态效度，但单设备人群样本、音频模态降维、冻结静态查询与难度筛选偏差限制了绝对分数的外推范围。

- **边界与混杂**：LifeAtlas 采集自 154 位佩戴单一穿戴式相机的用户（最长 91 天），仅覆盖镜头前场景，缺失手机交互、私密活动及跨人群代表性；音频仅提供转写与摘要，无法评测声纹说话人识别或声学记忆；历史在锚点时刻完全冻结，不检验记忆系统在持续部署中的自演化写入/遗忘能力；题目由 LLM 从真实记录生成并偏向筛选出筛题模型答错的高难样本，因此绝对准确率低于自然随机分布，且 `LifeTrail-Hard` 仅 100 题导致单模型 95% 置信区间宽约 ±10 个百分点；实验也未纳入带内置记忆的商业助手产品或端侧用户微调系统。
- **未覆盖缺口与下一步**：当前评测仍为静态选择题与只读历史，尚未覆盖跨应用手机行为日志、在线自演化记忆写入与用户主动删除/权限撤回交互；下一步控制应在同等隐私保护前提下补充开放式主动介入任务、持续写入更新流与商业记忆产品对照评测。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.09085v1](https://arxiv.org/html/2612.09085v1) · [Project Page](https://wangzixuan-looki.github.io/lifetrail.github.io)
