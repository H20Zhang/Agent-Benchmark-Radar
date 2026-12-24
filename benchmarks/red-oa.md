# ReD-OA

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-11` · [原始来源](https://arxiv.org/html/2612.18571v1)<br>
> **DALI (ViT-g/14 + GPT-4.1) — §103 Overall mAP@10: 30.33%** (§103 全集最高（Claude Sonnet 4.6 29.54%，§103 Secondary 25.40%）)；**DALI (ViT-g/14 + Claude Sonnet 4.6) — §102 Overall mAP@10: 37.09%** (§102 新颖性最高（比最强图像基线 Image-Patch MaxSim 高 +8.73）)<br>
> <sub>表2/表4：ReD-OA 329 道人工复核 USPTO 驳回查询（§102 100 题 / §103 229 题）在 8,133 件时间过滤候选专利池上的 mAP@10（%）。<em>限于美国 USPTO 外观设计引证（329 题）且审查员引证非穷尽正例，DALI 的全池 z-score 标准化随库规模线性开销。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](red-oa.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/red-oa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-11` |
| **核心考察** | 首个基于 USPTO 审查员引证的多模态外观设计专利现有技术检索基准（329 份 100% 人工复核 §102/§103 驳回意见书、8,133 件时间过滤候选池），揭示全局视觉相似度严重失灵且最优多模态延迟交互方法 DALI 在 §103 仅达 29.5%–30.3% mAP@10。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `多模态检索` · `文档与语料库` · `检索质量` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.18571v1) · [📦 数据](https://huggingface.co/datasets/red-oa/red-oa) · [📊 结构化结果 JSON](../data/results/red-oa.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d8dec92734a51885ef7d7b56026e9bc556db7398) |
| **相关评测** | [MC-Search](mc-search.md) · [MERRIN](merrin.md) · [MuDABench](mudabench.md) · [Bright-Pro](bright-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/red-oa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/red-oa-light.svg" />
  <img alt="ReD-OA 主轨道成绩对比图（§103 Overall mAP@10 (%)）" src="../assets/charts/red-oa-light.svg" width="100%" />
</picture>

<sub>§103 Overall mAP@10 (%) · 18 条已记录结果 · 4 个骨干模型 · 已记录最佳：30.33%（DALI (ViT-g/14 + attributes) / GPT-4.1） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/red-oa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节与附录 A–N（含表 1 数据统计、表 2–6 主结果与召回率、表 7 配对置换检验、表 8 构造漏斗、表 9–10 专利领域编码器对照、表 11–12 融合消融、表 13 候选池稳健性、表 14–15 未引漏标 LLM 审计及表 16–17 延迟与成本），并核验 Hugging Face 数据集在线可访问；未独立复现实验。

[arXiv:2612.18571v1](https://arxiv.org/html/2612.18571v1) · [Hugging Face dataset](https://huggingface.co/datasets/red-oa/red-oa)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

ReD-OA（Rejected Design patent pairs in Office Action）以**基于真实审查员引证的多模态外观设计专利现有技术检索（Design Patent Prior-Art Retrieval）**为测量对象，把“拿整件外观设计专利（多视角附图 + 说明书）去召回审查员在驳回意见中实际引用的先有设计专利”形式化为检索任务，直接暴露传统视觉重识别（Re-ID）范式只看全局外观相似而忽略局部构件设计属性的根本错位。

- **USPTO 审查意见书真值构造与全量人工复核**：作者从 9,517 件美国专利商标局（USPTO）外观设计申请出发，通过官方 API 关联 2007–2025 年非最终驳回意见书（CTNF）全文与法定驳回理由，经附图分割与过滤得到 **329 道查询**（表 1、表 8）：（1）`ReD-OA-102`（35 U.S.C. §102 新颖性驳回，100 道查询 / 723 张查询图 / 121 件目标专利，考察整体实质相同）；（2）`ReD-OA-103`（35 U.S.C. §103 非显而易见性组合驳回，229 道查询 / 1,622 张查询图 / 338 件目标专利，区分整体轮廓相近的 **Primary** 主引证与仅共享单个局部特征的 **Secondary** 辅引证）。两位作者对全部 329 份审查意见书执行 100% 人工复核，确认全部 490 条发布标签与主/辅角色无一差错。每道查询在 **8,133 件** 按洛迦诺分类与授权年份均衡抽样的候选池中检索，并严格执行时间过滤（屏蔽审查意见书日期之后公开的专利）。
- **相比既有基准**：相比用“同一专利不同视图”充当正例的 DeepPatent/DesignCLIP/IMPACT，以及面向文本发明专利的 [ChemCLIR-Bench](chemclir-bench.md) 与 PANORAMA，ReD-OA 首次将真实审查员引证监督引入多图视觉设计专利检索，同时把“全局整体相似（§102 / §103 Primary）”与“跨类别局部属性相似（§103 Secondary）”拆成可诊断的多模态细粒度检索前沿（如图 4 显示大量非真值干扰项在全局 CLIP 余弦相似度上高于真值引证）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

ReD-OA 在完全相同的查询集、每专利上限 10 张分割视图、时间过滤候选池与共享 OpenCLIP 编码器（`ViT-L/14`、`ViT-g/14` 及附录 G 的 `ViT-B/32` 领域编码器 `DesignCLIP`/`PatentCLIP`）下，系统对比四层粒度检索基线与免训练多模态延迟交互方法 `DALI`。

- **受控粒度阶梯与 DALI 架构**：所有基线共享同一套图像编码与由 `Claude Sonnet 4.6` 从附图及说明书抽取的分属性文本（表 4 亦消融了 `Qwen3.5-35B-A3B`、`Gemini 2.5 Pro`、`GPT-4.1`）。对照覆盖三组递进架构：（1）简单全局池化基线（`sim->mean`、`mean->sim`、`max->sim`）；（2）整图/整属性级 MaxSim（`Image-Level` / `Text-Level MaxSim`）；（3）子单元延迟交互（`Image-Patch MaxSim` 与 `Text-Token MaxSim`）以及将其按查询 z-score 标准化等权融合的 `DALI`（Design-Attribute Late Interaction）。
- **显著性、候选池稳健性与未引漏标审计**：所有主结论均通过 20,000 次配对符号翻转置换检验与自助法 95% CI 验证（表 7）；附录 I 在重采样池、2 倍扩容池（16,099 干扰项）、同类池与按类比例池四种替代池上复验排序稳健性；附录 J 用盲评 `GPT-6.1 Sol` 审计前十名中 5,234 对未被引证的候选，检验“审查员未引证但实际相关”是否改变方法排序。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：ReD-OA 全集（ReD-OA-102 含 100 道新颖性驳回查询/121 目标专利，ReD-OA-103 含 229 道非显而易见性驳回查询/338 Primary 与 Secondary 目标专利；共享 8,133 件时间过滤候选专利池，仅保留查询审查意见书日期之前公开的专利），在 LAION-2B OpenCLIP（ViT-g/14 与 ViT-L/14）及默认 Claude Sonnet 4.6 设计属性抽取下报告 mAP@10（%，按 min(|R(q)|, 10) 归一化，越高越好），并附两项随机下界对照。

| 方法 | §102 Overall | §103 Overall | §103 Primary | §103 Secondary |
|---|---|---|---|---|
| DALI (ViT-g/14) | 37.09 | 29.54 | 33.01 | 25.40 |
| DALI (ViT-L/14) | 32.22 | 28.83 | 31.02 | 24.53 |
| Image-Patch MaxSim (ViT-g/14) | 28.36 | 23.89 | 29.96 | 18.67 |
| Image-Patch MaxSim (ViT-L/14) | 24.44 | 21.17 | 26.25 | 16.76 |
| Text-Token MaxSim (ViT-g/14) | 22.16 | 18.16 | 20.09 | 16.97 |
| Text-Level MaxSim (ViT-g/14) | 22.40 | 17.71 | 18.82 | 16.51 |
| Image-Level MaxSim (ViT-g/14) | 21.86 | 17.58 | 22.39 | 13.45 |
| Image (mean -> sim, ViT-g/14) | 17.44 | 13.18 | 17.95 | 10.22 |
| Image (max -> sim, ViT-g/14) | 14.04 | 10.66 | 15.10 | 7.90 |
| Image (sim -> mean, ViT-g/14) | 13.49 | 9.72 | 13.41 | 7.66 |
| Text+Img (sim -> mean, ViT-g/14) | 13.56 | 9.57 | 10.61 | 8.51 |
| Text (sim -> mean, ViT-g/14) | 15.23 | 8.55 | 8.58 | 8.66 |
| Random (same-class) | 0.41 | 0.33 | 0.41 | 0.28 |
| Random (uniform) | 0.04 | 0.05 | 0.06 | 0.05 |

表 2、表 4 与表 6–15 共同表明**基于审查员引证的多模态现有技术检索仍是远未饱和的纯前沿难题**：所有简单全局相似基线均严重失灵（`ViT-g/14` 下最强 `Image (mean->sim)` 在 §102 仅 `17.44%`、在 §103 仅 `13.18%`，§103 Secondary 低至 `10.22%`）；引入细粒度子单元延迟交互后显著跃升（`Image-Patch MaxSim` 升至 `28.36%` / `23.89%`），而融合图像块与属性词元 MaxSim 的 `DALI` 在全部列均显著领跑（`ViT-g/14 + Claude Sonnet 4.6` 达 **37.09%** §102 与 **29.54%** §103 Overall，配对检验 `p<=0.0002`；Recall@10 为 51.85% / 41.38%，表 6）。属性抽取器消融（表 4）显示 `DALI (ViT-g/14 + GPT-4.1)` 在 §103 Overall 进一步达到 **30.33%**（§102 `36.46%`），即便使用完全开源的 `Qwen3.5-35B-A3B` 也能在 §103 取得 `+3.38` 净增益。即便如此，最强方法在 §103 Secondary（局部构件引用）的 mAP@10 仍仅 **25.40%**，大量审查员引证仍被排在前十之外；且即便把 `GPT-6.1 Sol` 盲评判为可引证的未引候选纳入正例（表 15），`DALI` 仍显著领先（`p<=0.0007`）。

[arXiv:2612.18571v1](https://arxiv.org/html/2612.18571v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

ReD-OA 首次用 100% 人工复核的真实 USPTO 审查员引证为多模态设计专利检索设立了实用前沿标杆，但查询规模有限、单国法律体系、引证不完备性以及全池线性打分成本构成核心边界。

- **边界与混杂**：329 道查询（§102 仅 100 道、§103 229 道）仅涵盖美国 USPTO 外观设计专利且剔除了审查意见书中引用的实用专利、实物商品与非专利文献；审查员引证并非全部相关现有技术的穷尽枚举（附录 J 仅以 LLM 盲评而非专利审查专家重审 5,234 对未引候选，宽松标准的精度未实测）；`DALI` 的查询级 z-score 融合必须对全部时间有效候选打分（8,133 件索引占 50.6 GB、单次查询 1.45 s），难以直接无损迁移至百万级全量专利库，且附录 H 消融显示“词元级文本 MaxSim”相对“属性句级文本 MaxSim”的增量未达统计显著（最小 `p=0.067`）；离线属性抽取产生 $302.96（Claude Sonnet 4.6）批量 API 成本。
- **未覆盖缺口与下一步**：当前评测为单轮静态独立检索，未检验在给定 Primary 引证后条件式检索互补 Secondary 引证的组合推理（§103 真实审查工作流），也未测试原生端到端多模态检索器微调、跨法域（EUIPO/CNIPA）专利及异构非专利现有技术检索；下一步控制应引入近似最近邻（ANN）多向量索引以消除全池 z-score 瓶颈，并构建“给定主引证补齐辅引证”的两阶段代理式现有技术检索轨道。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.18571v1](https://arxiv.org/html/2612.18571v1) · [Hugging Face](https://huggingface.co/datasets/red-oa/red-oa)
