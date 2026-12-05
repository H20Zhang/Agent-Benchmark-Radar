# W2T-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-02` · [原始来源](https://arxiv.org/html/2612.03623v1)<br>
> **P3 Adaptive RAG · GPT-6.1-Sol — Mean Cell Accuracy: 89.9%** (第 1 轮空表补全三数据集均值最高，整行完全正确率 56.0%，检索次数比 P1 少 41%)；**P1 Value-Wise RAG · GPT-6.1-Sol — Mean Cell Accuracy: 85.1%** (静态管线最优，显著高于 P2 Record-Wise 的 70.4%，但成本高达 $7.88/数据集)<br>
> <sub>表4：W2T-Bench 三个领域（Athlete、City、Product）共 150 个实体 × 8 属性（1,200 单元格，空表设置第 1 轮），统一采用 GPT-6.1-Sol 与 Exa top-5 检索（排除 Wikipedia/Wikidata 及各领域参考域名）并由确定性代码评估；比较三条网页 RAG 补全管线。<em>仅在单一骨干模型（GPT-6.1-Sol）与单一搜索引擎（Exa）上实测，依赖实时网页结果且未隔离模型参数知识泄露。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](w2t-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/w2t-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-02` |
| **核心考察** | 在三个领域 150 个实体 × 8 属性（1,200 单元格）的网页表格补全任务上，结合真值参考域名排除、2026 冬奥会截断后事实与无裁判确定性指标，诊断网页 RAG 管线的检索—匹配—抽取—融合全链路瓶颈。 |
| **评测维度** | `推理密集检索` · `迭代式搜索` · `实时与变化语料` · `网页与实时搜索` · `数据库与表格` · `回答质量` · `检索质量` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.03623v1) · [💻 代码](https://github.com/wbsg-uni-mannheim/web-to-table) · [📦 数据](https://github.com/wbsg-uni-mannheim/web-to-table/tree/main/data) · [📊 结构化结果 JSON](../data/results/w2t-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/57d83f569d47b56805769c0ed22cc1e24da1e0b7) |
| **相关评测** | [GISA](gisa.md) · [MERRIN](merrin.md) · [EvoBrowseComp](evobrowsecomp.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/w2t-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/w2t-bench-light.svg" />
  <img alt="W2T-Bench 主轨道成绩对比图（Mean Cell Accuracy (%)）" src="../assets/charts/w2t-bench-light.svg" width="100%" />
</picture>

<sub>Mean Cell Accuracy (%) · 9 条已记录结果 · 1 个骨干模型 · 已记录最佳：89.9%（P3 Adaptive RAG / GPT-6.1 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/w2t-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节基准设计、三领域覆盖与难度分层构造、参考域名排除策略、表 4 主结果、表 5 三轮实时鲁棒性、表 7 困难多跳属性分解及表 9 四阶段错误归因，并核对公开 Apache-2.0 GitHub 仓库中的 schema、ground truth 与空表/半填充输入文件；未复现实验。

[arXiv:2612.03623v1](https://arxiv.org/html/2612.03623v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

W2T-Bench（Web-to-Table）以**开放网页检索增强的结构化表格补全（Web-Based RAG Table Completion）**为核心测量对象，旨在暴露静态单次查询与多跳关系属性、时间敏感事实和实体消歧之间的结构性张力。

- **测量对象与构造**：基准包含 Product（手机产品）、City（城市人口与比较指标）与 Athlete（2026 年米兰—科尔蒂纳冬奥会运动员，刻意晚于主流模型训练截断期）三个领域，每领域 50 个实体 × 8 个模式定义属性，共 1,200 个目标单元格（含 24 个真值缺失单元格），并提供空表（Unfilled，1,200 单元格）与分层随机遮蔽 50% 的半填充表（Partially filled，600 待填单元格）两种输入形态。每个领域按覆盖度分为 20 头部 / 20 中腰 / 10 长尾实体并加入同名歧义实体，属性按难度分为 3 简单（单值定位）/ 3 中等（易混或需简单计算）/ 2 困难（跨实体比较或桥接多跳比较，如“是否高于国家 GDP 均值”或“同城最高建筑高度差”）。
- **相比既有基准**：相比主要在冻结本地文档/表格语料上做 QA 的 [T²-RAGBench](t2-ragbench.md) 或仅产出自然语言短答案的 [LiveBrowseComp](livebrowsecomp.md)，W2T-Bench 强制在检索阶段屏蔽参考真值来源域名（`wikipedia.org`、`wikidata.org`、`wikimedia.org`、`gsmarena.com`、`imf.org`、`worldpopulationreview.com`、`olympics.com`），并给出完全无 LLM 裁判的规则化评分与四阶段（检索→实体匹配→纯证据抽取→PyDI 确定性融合）归因框架。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

原文三条参考管线在严格一致的骨干模型、搜索引擎、匹配抽取提示与融合评估器下展开横向对比，同时把“空表补全”“50% 半填充补全”与“整行完全正确率”拆分为独立对比维度。

- **评测协议与控制**：所有管线统一使用 `GPT-6.1-Sol` 与 Exa 检索 API（每查询 top-5 网页、屏蔽参考域名），经统一的实体身份匹配与“仅允许依据检索网页抽取”约束后，通过 PyDI 投票/中位数规则完成多源融合，并由代码化模式校验（精确/数值容差/集合匹配）自动计算单元格准确率、输出密度、整行完全正确率、空值精度/召回、检索次数、token 消耗与美元成本。三条管线仅在检索调度策略上不同：P1（Value-Wise）对每个缺失单元格固定发起 1 次查询（空表 400 次/数据集）；P2（Record-Wise）对每个实体固定发起 1 次综合查询（50 次/数据集）；P3（Adaptive）按实体循环执行缺口规划与自适应检索（每实体上限 B=6 次检索、每轮至多 2 个查询，含早停）。
- **比较边界**：同轮次内三条管线共享同日网页环境（并额外在表 5 跨 3 轮新鲜检索验证排序稳定性，P3 赢得全部 27 个数据集 × 轮次 × 指标组合），但三者的搜索调用量与成本相差数倍（每数据集 50 vs. 235 vs. 400 次搜索、$1.61 vs. $5.82 vs. $7.88），且未测试跨骨干 LLM 或替代搜索引擎组合。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表4：W2T-Bench 第 1 轮评测三领域（Athlete、City、Product，共 150 实体 / 空表 1,200 单元格、50% 半填充 600 待填单元格）等权均值；全部管线共享 GPT-6.1-Sol、Exa top-5 检索（排除参考域名）与确定性代码评分（空表输出密度、整行完全正确率、每数据集搜索次数、成本与单格成本均对应空表设置）。

| 管线 | Unfilled Acc (%) | Partial Acc (%) | Output Density (%) | Fully-Correct (%) | Searches | Cost (USD) | Cost/Cell (ct) |
|---|---|---|---|---|---|---|---|
| P3 Adaptive RAG | 89.9 | 91.0 | 92.1 | 56.0 | 235 | 5.82 | 1.59 |
| P1 Value-Wise RAG | 85.1 | 84.6 | 87.9 | 36.0 | 400 | 7.88 | 2.24 |
| P2 Record-Wise RAG | 70.4 | 70.9 | 71.7 | 7.3 | 50 | 1.61 | 0.57 |

自适应规划管线 P3 在全部三个领域与空表/半填充双设置下均取得最高准确率（空表均值 89.9%、半填充 91.0%），不仅在整行完全正确率上把静态最佳基线 P1 甩开 20 个百分点（56.0% vs. 36.0%，P2 仅 7.3%），而且相比 P1 减少 41% 的网页检索次数（235 vs. 400）并把每数据集成本从 $7.88 降至 $5.82（总成本 $17.46 vs. $23.65，单格成本 1.59 vs. 2.24 美分）。表 7 进一步显示核心差距集中在需要多跳桥接或跨实体比较的困难属性上：P3 达到 75.0%，而 P1 仅 60.1%、P2 仅 25.5%。

[arXiv:2612.03623v1](https://arxiv.org/html/2612.03623v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

W2T-Bench 以紧凑、可复用、无裁判偏置的设计有效区分了静态与自适应网页表格补全，但当前基线广度、实时网页漂移与领域代表性仍构成显著边界。

- **边界与混杂**：实验仅测试了单一前沿模型（`GPT-6.1-Sol`）与单一商业检索接口（Exa），尚无法判断自适应增益在不同参数规模或开源模型上的迁移幅度；实时网页本身具有强时间漂移——作者报告使用 10 周前缓存的冬奥运动员网页时，P1 在 Athlete 上的准确率从 96.4% 骤降至 87.8%；三个领域（手机、城市、冬奥运动员）均属公开网页报道充分的主题，且表 4 显示 P3 在 24 个真值缺失单元格上仍偶发幻觉或误留空（半填充 City 空值召回降为 0%）；此外，尽管抽取提示要求“仅依赖网页证据”，但未通过对照消融完全剥离非时变属性上的模型参数记忆。
- **未覆盖缺口与下一步**：当前 P3 管线不跨检索轮次复用历史网页抽取片段，也未覆盖金融/科研等低网页覆盖或需登录表格场景；下一步控制应接入多骨干闭源/开源 LLM 矩阵、附带冻结网页快照以支持零漂移复现，并增加无检索参数记忆对照轨道与跨轮证据记忆机制评估。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.03623v1](https://arxiv.org/html/2612.03623v1) · [GitHub](https://github.com/wbsg-uni-mannheim/web-to-table) · [Dataset](https://github.com/wbsg-uni-mannheim/web-to-table/tree/main/data)
