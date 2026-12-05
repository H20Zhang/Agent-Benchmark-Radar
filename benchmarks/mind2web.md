# Mind2Web：真实网站通用网页智能体基石基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2023-06-09` · [原始来源](https://arxiv.org/html/2306.06070)<br>
> **MindAct / Flan-T5-XL — Cross-Task Step SR: 52.0%** (Cross-Website 38.9% / Cross-Domain 39.6%)；**MindAct / Flan-T5-L — Cross-Task Task SR: 7.1%** (整任务全步精确匹配最佳)<br>
> <sub>表2，Mind2Web 全量测试集（Cross-Task / Cross-Website / Cross-Domain 三划分），DeBERTa-v3-base 候选排序 + MindAct 多选动作预测；GPT-4* 为每划分 50 题子集与 top-10 候选。<em>离线单参考轨迹匹配无法给等价替代路径打分，且 GPT-4* 仅运行在每划分 50 题子集上，不能与全量微调模型直接等同比较。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mind2web.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mind2web.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🏛️ 基石 (Foundation) · `2023-06-09` |
| **核心考察** | 首个大规模真实世界通用网页智能体基准，覆盖 137 个真实网站与 31 个领域的 2,350 项多步任务，并确立了跨任务、跨网站与跨领域三层离线泛化评测体系。 |
| **评测维度** | `网页交互执行` · `视觉定位与元素识别` · `网页与实时搜索` · `离线执行轨迹` · `执行成功` · `轨迹质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2306.06070) · [💻 代码](https://github.com/OSU-NLP-Group/Mind2Web) · [📦 数据](https://huggingface.co/datasets/osunlp/Mind2Web) · [🌐 项目](https://osu-nlp-group.github.io/Mind2Web/) · [📊 结构化结果 JSON](../data/results/mind2web.json) · [📚 引用 1,752](https://www.semanticscholar.org/paper/58f8925a8b87054ad0635a6398a7fe24935b1604) |
| **相关评测** | [IGG](igg.md) · [ScreenSpot](screenspot.md) · [VisualWebArena](visualwebarena.md) · [ScreenSpot-Efficiency](screenspot-efficiency.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mind2web-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mind2web-light.svg" />
  <img alt="Mind2Web 主轨道成绩对比图（Cross-Task Step SR (%)）" src="../assets/charts/mind2web-light.svg" width="100%" />
</picture>

<sub>Cross-Task Step SR (%) · 16 条已记录结果 · 3 个骨干模型 · 已记录最佳：52%（MindAct / Flan-T5-XL） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mind2web.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 NeurIPS 2023 原文数据集构造、MindAct 两阶段方法、表 1–7 主结果与消融、局限性及附录 B–D，并核验官方 GitHub 与 HuggingFace 数据集；未复现实验。

[arXiv:2306.06070v3](https://arxiv.org/html/2306.06070) · [Official code](https://github.com/OSU-NLP-Group/Mind2Web) · [Official dataset](https://huggingface.co/datasets/osunlp/Mind2Web)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Mind2Web（Deng et al., NeurIPS 2023）首次将网页智能体评测从简化模拟网页（如 MiniWoB++ 平均 28 个 DOM 元素、WebShop 单一购物站点 38 个元素）推向大规模真实互联网生产页面，共采集 137 个真实网站、31 个细分领域（5 大类）上的 2,350 项高阶自然语言任务，单页平均包含 1,135 个原始 HTML 元素、单任务平均 7.3 步操作。

- **真实快照与三层泛化定义**：每条轨迹记录高层自然语言目标、完整网页 DOM 快照、渲染截图以及人工通过 Playwright 两步标注工具录制的 `(Target Element, Operation)` 动作序列（涵盖 `Click`、`Type`、`Select Option` 三类核心操作）。数据集刻意按 **Cross-Task**（同站新任务）、**Cross-Website**（同领域未见网站）与 **Cross-Domain**（未见顶层领域）切分测试集，首次量化网页智能体的结构迁移落差。
- **相比既有基准的演化**：相较 MiniWoB++ 与 WebShop 等合成环境，Mind2Web 引入真实复杂 DOM 噪音与跨站/跨域泛化评测；但因其采用离线缓存快照回放，直接催生了后续两条主线——自托管可执行沙盒（WebArena）与在线真实网站评测（WebVoyager、Online-Mind2Web）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测围绕“两阶段候选排序 + 离线逐步教师强制（teacher-forced）”展开，强调协议透明与候选截断控制。

- **DOM 清洗与两阶段 MindAct 架构**：预处理先按可见性与语义属性将每页元素从均值 1,135 精简至 580（训练集目标元素召回率 94.7%），再用微调 `DeBERTa-v3-base` 排序生成 top-K 候选元素，随后交由微调 `Flan-T5`（Base/Large/XL）或 3-shot 闭源模型（`GPT-3.5`、`GPT-4`）以多选题形式输出目标元素与操作值。
- **四项核心指标与子集差异**：每步均给定真值历史动作独立评判，汇报元素准确率（Element Accuracy）、操作 F1（Operation F1）、步骤成功率（Step SR：元素与操作同时正确）及整任务成功率（SR：全部步骤无一失误）。须特别注意：因 API 成本限制，原文表 2 中 `GPT-4*` 仅在每划分 50 题子集与 top-10 候选上评测（表 7 给出全方法在同 50 题子集的配对对照，确认排序趋势一致，但绝对值与全量测试集相差可达 4–7 个百分点）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：Mind2Web 三层泛化测试集（Cross-Task、Cross-Website、Cross-Domain）上的逐步元素准确率（Ele. Acc）、步骤成功率（Step SR）与整任务成功率（SR），均为任务宏平均（%）；GPT-4* 为每划分 50 题子集与 top-10 候选。

| 方法与模型 | 跨任务 Step SR（%） | 跨任务 SR（%） | 跨网站 Step SR（%） | 跨网站 SR（%） | 跨领域 Step SR（%） | 跨领域 SR（%） |
|---|---|---|---|---|---|---|
| Classification (DeBERTa-B) | - | - | - | - | - | - |
| Generation (Flan-T5-B) | 17.5 | 0.0 | 11.0 | 0.0 | 11.9 | 0.4 |
| MindAct w/ Flan-T5-B | 41.0 | 4.0 | 29.5 | 1.7 | 31.6 | 1.6 |
| MindAct w/ Flan-T5-L | 50.3 | 7.1 | 35.3 | 1.1 | 37.3 | 2.7 |
| MindAct w/ Flan-T5-XL | 52.0 | 5.2 | 38.9 | 5.1 | 39.6 | 2.9 |
| MindAct w/ GPT-3.5 | 17.4 | 0.8 | 16.2 | 0.6 | 18.6 | 1.0 |
| MindAct w/ GPT-4* | 36.2 | 2.0 | 30.1 | 2.0 | 26.4 | 2.0 |

来源：[Table 2 (Section 4.3)](https://arxiv.org/html/2306.06070)。

- **核心定量发现**：表 2 显示直接序列生成（`Flan-T5-B`）整任务成功率几乎为零（0.0% / 0.0% / 0.4%），两阶段 `MindAct w/ Flan-T5-XL` 将步骤成功率推升至 **52.0%**（Cross-Task）、**38.9%**（Cross-Website）与 **39.6%**（Cross-Domain），但从已见网站迁移至未见网站即陡降 **13.1 个百分点**，且整任务严格成功率最高仅 **7.1%**（Flan-T5-L Cross-Task）与 **5.1%**（Flan-T5-XL Cross-Website）。表 6 消融同时揭示零样本 `Flan-T5-XL` 仅 10.8% / 7.8% / 11.7%，凸显当时通用语言模型缺乏原生网页结构先验。
- **后续多模态路线对照**：后续视觉网页代理（如 SeeClick 2024 纯视觉无 HTML 达 25.5% / 16.4% / 20.8% Step SR；WindowsAgentArena 中 Navi `GPT-4o Image+SoM(DOM+Pixel)` 达 45.2% 均值 Step SR）虽显著提升纯视觉/多模态定位，但仍受制于离线单轨迹评测天花板。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

Mind2Web 确立了真实网页数据集范式，但其离线回放机制决定了高 Step SR 并不等价于在线真实执行成功率。

- **局限与混杂因素**：第一，离线教师强制只认可唯一人工示范轨迹，任何合法但路径不同的筛选/导航顺序均会被判错，同时无法评估出错后的回退与纠错；第二，数据集中网站高度集中于美国英文站点且由 MTurk 标注，代表性受限；第三，主基线仅使用纯文本 HTML 快照而未利用视觉布局；第四，真实网站随时间剧烈改版——OSU 团队在 2025 年 `Online-Mind2Web` 复核中抽检 650 条原始 Mind2Web 任务，发现高达 **47%** 已失效或参考轨迹过期。
- **未覆盖缺口与下一坐标**：离线 Mind2Web 现主要适合作为网页元素定位与候选排序的静态基准或微调语料；端到端在线能力评测必须转向其直接继任者 **Online-Mind2Web**（实时网站 + 人类/WebJudge 验证）以及可复现状态沙盒 **WebArena / VisualWebArena**。
<!-- EVIDENCE:limitations:END -->
