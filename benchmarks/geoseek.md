# GeoSeek

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-02` · [原始来源](https://arxiv.org/html/2612.03873v1)<br>
> **Claude Fable 5.2 — vIoP (×100): 43.6** (AI 模型最高（Goal Progress 60.1、Cause 82.2），但仍显著落后非专业本科生基线 50.2（配对差 +6.6，Holm p=0.0022）)；**DeepSeek-V4.1-Flash — vIoP (×100): 24.6** (43 个开源模型最高（总测试成本 $1,167、65.3 张影像/题）；其余开源模型中位数 vIoP 仅 3.0，低于不搜索盲猜基线 4.7)<br>
> <sub>表4：GeoSeek 全部 1,019 道双专家复核测试题（8 类地球观测结果 × 17 类成因、5 颗卫星传感器实时影像后端，隐藏坐标/日期/地名/传感器名），分层宏平均 vIoP (×100)，覆盖 5 个闭源前沿模型、43 个开源视觉语言模型与 5 名非专业本科生参考基线。<em>前沿模型按厂商默认推理预算单次运行且成本跨度大（$33–$1,167），真实历史事件仍存在未暴露思维链的残余地理记忆风险，且人类基线为非专业本科生而非遥感专家。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](geoseek.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/geoseek.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-02` |
| **核心考察** | 在 1,019 道双专家复核的地球观测因果测试题与 5 颗卫星传感器实时影像档案上，以脱敏时空工具接口和确定性时空定位指标（vIoP）评测行星级多模态搜索智能体。 |
| **评测维度** | `推理密集检索` · `迭代式搜索` · `多模态检索` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `检索质量` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.03873v1) · [💻 代码](https://github.com/insait-institute/GeoSeek-interface) · [📊 结构化结果 JSON](../data/results/geoseek.json) · [📚 引用 0](https://www.semanticscholar.org/paper/90749c76eeaa4a37662ca5ce730a57bd81f1e8ba) |
| **相关评测** | [MC-Search](mc-search.md) · [MERRIN](merrin.md) · [CruxSearch](cruxsearch.md) · [InSite-Bench](insite-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/geoseek-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/geoseek-light.svg" />
  <img alt="GeoSeek 主轨道成绩对比图（vIoP (×100)）" src="../assets/charts/geoseek-light.svg" width="100%" />
</picture>

<sub>vIoP (×100) · 30 条已记录结果 · 10 个骨干模型 · 已记录最佳：43.6（GeoSeek Agent / Claude Fable 5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/geoseek.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 7 节（含第 3–4 节行星搜索定义与 57 源因果对构建、第 5 节 48 模型与人类配对实验、第 6 节讨论与局限）及附录 A.1 指标定义与表 1/3/4/5/6/9，并核对公开 GitHub 仓库（GeoSeek-interface）的环境工具说明；未复现实验。

[arXiv:2612.03873v1](https://arxiv.org/html/2612.03873v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

GeoSeek 以**行星级多模态时空因果搜索（Planetary Search）**为核心测量对象：给定轨道观测到的某一地球事件结果（如烟羽、油膜、洪水、森林损失、冰山漂移或航道/道路中断）及其起点位置与起始日期，要求智能体在无关键词索引的多传感器卫星档案中自主推理“去哪里看、看哪一天、用哪颗传感器”，逐步检索影像并定位导致该结果的物理成因类型、空间点位与时间窗口。

- **测量对象与构造**：作者融合 57 个机构与科研数据源的 220 万条异构记录，经由五阶段流水线构建出 10,239 组经权威来源声明或物理归因规则留出检验的真实因果对（覆盖 8 类结果 × 17 类成因，如野火/火山→烟羽、船只/海上设施→油膜、暴雨/溃坝/融雪/冰湖溃决→洪水、崩解→冰山漂移等），并由两名评审员在 5 颗卫星影像上复核抽样形成 **1,019 道测试题**（728 题双人一致、149 题分歧、142 题不确定）。环境实时接入 5 类公开卫星传感器档案：MODIS（250 m，2000 年起每日光学）、VIIRS（350 m，2018 年起每日光学）、Landsat 8/9（30 m，2013 年起）、Sentinel-2（10 m，2015 年起）与可穿透云层黑夜的 Sentinel-1 SAR 雷达（10 m，2015 年起）。
- **相比既有基准**：相比基于文本关键词检索的 [BRIGHT](bright.md) 与 [BrowseComp](browsecomp.md)，或依赖开放网页图文检索的 [CruxSearch](cruxsearch.md) 与 [InSite-Bench](insite-bench.md)，GeoSeek 的检索空间**无法通过文本关键词寻址**，只能靠地理坐标位移、时间回溯与传感器物理特性（光学分辨率 vs. 穿云雷达）进行主动多跳探索，且全程采用 100% 确定性几何—时间指标（`vIoP`、`Goal Progress`、`Cause Score`）评判，无需 LLM 裁判。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

GeoSeek 通过统一后端、防记忆脱敏接口与配对非专业人类对照，建立了高度可比的多模态主动搜索评测协议。

- **评测协议与控制**：所有模型与 5 名无遥感专业训练的计算机本科生共享完全相同的后端与三类工具（`catalogue` 查询区域影像覆盖与云量、`fetch` 按 2 m–4,000 km 矩形拉取至多 1,000 像素宽影像、`map` 绘制单日影像足迹），并阅读相同的搜索指南。为防止模型靠地名或历史新闻记忆作弊，任务彻底屏蔽绝对经纬度、公历日期、地名、底图与传感器名称，仅以相对起点的公里位移与天数偏移交互。评分包含三项确定性指标：`Cause`（+1 正确、0 弃权 `cannot tell`、−1 错误，剔除单成因类）、主指标 `vIoP`（回答时间窗内既选对成因又命中成因真实时空足迹的天数比例）与距离敏感指标 `Goal Progress`（起点到成因时空距离的推进比例）；全部指标按单题→成因类→8 类结果逐层等权宏平均。
- **比较边界**：论文共评测 48 个模型（5 个闭源前沿模型 + 9 大家族共 43 个 1B–1T 开源模型），并在 885 道事件上与人类做配对 bootstrap 检验（Holm 校正）；但各闭源模型按厂商默认思考预算执行、开源与闭源测试总成本跨度极大（$17–$1,234），且单题仅运行 1 次（无多随机种子方差）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表4：GeoSeek 全部 1,019 道双专家复核测试题（8 类地球观测结果 × 17 类物理成因、5 颗卫星传感器实时影像检索后端，隐藏坐标/日期/地名/底图/传感器名），展示非专业人类参考基线、全部 5 个前沿闭源模型及前 5 个最强开源视觉语言模型；所有得分按成因类型与结果类别逐层宏平均（×100），Cost 为完成全集测试的 API 或 H200 租用成本（美元），Images/Mpx 为单题平均请求影像数与百万像素。

| 求解器 | Cause | vIoP | Progress | Zero | Cost (USD) | Images | Mpx |
|---|---|---|---|---|---|---|---|
| Humans (Reference) | 87.3 | 50.2 | 66.7 | 0 | – | 16.8 | 9.2 |
| Claude Fable 5.2 | 82.2 | 43.6 | 60.1 | 0 | 112 | 11.7 | 9.7 |
| GPT-6 Astra | 75.7 | 42.7 | 56.0 | 0 | 187 | 14.8 | 10.4 |
| GPT-6.1 Sol | 71.9 | 42.5 | 54.4 | 0 | 50 | 17.4 | 11.4 |
| Claude Opus 5.5 | 78.8 | 36.7 | 53.3 | 1 | 37 | 11.4 | 8.8 |
| DeepSeek-V4.1-Flash | 50.0 | 24.6 | 35.2 | 1 | 1167 | 65.3 | 45.1 |
| Gemini 3.1 Pro | 63.3 | 23.1 | 34.3 | 0 | 48 | 24.0 | 12.1 |
| Qwen3.8-27B | 30.9 | 15.0 | 24.5 | 2 | 104 | 31.2 | 17.1 |
| Kimi-K2.6 | 42.2 | 11.6 | 23.8 | 4 | 873 | 26.7 | 15.7 |
| Gemma-4-31B | 27.4 | 10.6 | 20.2 | 2 | 104 | 15.2 | 9.6 |
| Muse-Glimmer-30B | 29.5 | 9.3 | 20.9 | 3 | 33 | 24.4 | 15.7 |

在全部 1,019 道测试题上，**没有任何前沿模型追平非专业本科生基线**：人类取得 50.2 `vIoP`、66.7 `Goal Progress` 与 87.3 `Cause`，而最强模型 `Claude Fable 5.2` 仅达 43.6 `vIoP`（与人类配对差 +6.6，Holm p = 0.0022），`GPT-6 Astra`（42.7）与 `GPT-6.1 Sol`（42.5）紧随其后，`Claude Opus 5.5` 为 36.7，`Gemini 3.1 Pro` 降至 23.1。43 个开源模型整体落后悬殊：最强开源模型 `DeepSeek-V4.1-Flash` 仅达 24.6 `vIoP`（且耗时耗费极高，单题平均拉取 65.3 张影像、总成本 $1,167），其余开源模型中位数 `vIoP` 低至 3.0，甚至不如完全不搜索的盲猜基线（4.7）。搜索归因与神谕消融（图 4–6）表明瓶颈核心在于**主动搜索与时间回溯**而非静态读图：当成因远离起点时人类会按难度把查看像素放大 8 倍，前沿模型仅放大 4 倍，开源模型不足 2 倍；而表 9 证明把人类搜索轨迹暴露给自主代码代理优化 `Qwen3.8-27B` harness 可在 633 题隐藏集上将 `vIoP` 从 17.8 提至 24.2，但仍只弥合了一小部分差距。

[arXiv:2612.03873v1](https://arxiv.org/html/2612.03873v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

GeoSeek 将代理式检索推进到无关键词索引的地球观测时空连续体，但真实历史事件的可记忆性、足迹重建噪声与人类对照基线层级仍构成关键边界。

- **边界与混杂**：尽管系统屏蔽了坐标、日期与地名，由于 10,239 组因果对均来自真实公开记录，模型仍可能通过辨认海岸线或地形轮廓回忆历史事件；作者的召回审计仅依赖闭源模型暴露的推理摘要（检出 GPT-6 Astra 0/1,019、Claude Fable 5.2 4/1,019），属于下界估计，无法排除隐藏思维链中的隐式记忆。其次，部分事件足迹由点锚或源精度估算并在缺测日期采用最近邻足迹，导致模型定位到真实成因却落出记录多边形的假阴性；在表 5 的复核分歧子集（149 题）与不确定子集（142 题）上，人类保留了 55% 的一致集 `vIoP`，而前沿模型降至 49%、开源模型低于 40%，说明证据歧义对所有模型都更脆弱。最后，人类基线为 5 名无遥感专业背景的本科生，且各模型仅单次运行、未在匹配美元或像素预算下受控比较。
- **未覆盖缺口与下一步**：GeoSeek 仅考察单跳“由果溯因”，尚未覆盖正向预测（由因推果）或多跳连锁级联事件；下一步控制应纳入 2026 年底后截断期新发灾害的滚动测试集、邀请专业遥感分析员建立专家上限，并在匹配图像/像素与美元预算下对比多轮搜索策略与自适应缩放算法。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.03873v1](https://arxiv.org/html/2612.03873v1) · [GitHub](https://github.com/insait-institute/GeoSeek-interface)
