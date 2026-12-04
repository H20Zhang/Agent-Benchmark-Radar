# StateMemBench：从找回旧事实到维护当前有效状态

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时诊断结果（历史参考）** · `2026-08-20 · 论文 v1 快照` · [原始来源](https://arxiv.org/abs/2608.19652)<br>
> **StateMem / DeepSeek — State score: 36.3%** (DeepSeek 同底座状态维护得分)<br>
> <sub>指定模型下的状态记忆配置；不声明跨模型或跨协议的完整榜首。<em>来自此前保存的原论文结果记录，仅作历史参考；本次未重跑实验，也不声明当前最佳。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](statemembench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/statemembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-08-20` |
| **核心考察** | 多会话状态修订中，能否区分当前与已被取代的状态、更新依赖，并避免沿用过期信息。 |
| **评测维度** | `长期召回` · `状态更新` · `对话与长期历史` · `回答质量` · `检索质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.19652) · [📊 结构化结果 JSON](../data/results/statemembench.json) · [📚 引用 10](https://www.semanticscholar.org/paper/98c0706a65d781a3b7b726811151d0176e1cefb6) |
| **相关评测** | [LongMemEval](longmemeval.md) · [membench (staleness)](membench-staleness.md) · [OmniMemBench](omnimembench.md) · [LongMemEval-V2](longmemeval-v2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/statemembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/statemembench-light.svg" />
  <img alt="StateMemBench 主轨道成绩对比图（State accuracy）" src="../assets/charts/statemembench-light.svg" width="100%" />
</picture>

<sub>State accuracy (%) · 11 条已记录结果 · 2 个骨干模型 · 已记录最佳：37.3%（StateMem (w/o dependency propagation) / DeepSeek-V4-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/statemembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读全文的方法、实验设置、结果及局限；未独立复现实验。

阅读全文第 1–7 节及附录 A–I，涵盖跨基准错误标注及真人审计、符号程序和场景过滤、StateMem 全部提示、回答包装器与匹配对照、成本和全部补充结果。核对 2026 年 8 月 20 日第一版；未复现代码。对不同表格冲突保留未解决状态。

[主论文全文](https://arxiv.org/pdf/2608.19652v1) · 2608.19652v1
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

StateMemBench 将“选中过时值（漂移）”与泛泛答错剥离，以确定性状态重放检验智能体维护当前有效状态的能力。

- **相比既有基准**：LongMemEval 已含知识更新、MemoryAgentBench 已测顺序事实修订，而本基准将过时漂移单独计分；与并行工作 STALE 相比，它显式给出依赖与冲突，避免把隐含关系发现混入状态维护；与传统对话状态跟踪相比，它不强制固定槽位表示，直接检验最终决策。
- **反陷阱设计与数据边界**：新增的反陷阱要求在旧值仍然有效时不贸然改写，使“总选最新提及”策略失效；此处仅作评测坐标比较，LongMemEval 与 LoCoMo 仅用于外部泛化测试，并非本基准题目的直接来源。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

基准先以符号事件程序与确定性重放计算当前真值，再通过多轮对话渲染与对抗筛题形成状态漂移压力集。

- **测量对象与构造**：由规则声明、值更新、局部例外、承诺与撤回构成符号事件程序，确定性重放产出当前答案；当“最近提及、最常提及或旧派生值”等简化策略偏离重放结果时即生成陷阱（状态变化、显著性竞争、依赖序列、复合错误、反陷阱五类）。公开研究、购物、个人财务材料仅提供表面实体与语言，数值与陷阱独立抽样；Sonnet-4.6 渲染多轮对话后经程序核查与强/弱模型过滤（强模型看相关会话 ≥2/3 答对、弱模型看完整历史 ≥3/5 落入陷阱），刻意筛出易诱导犯错的场景。
- **短长集规模与示例**：短集 A 含 190 个场景（各 18 段会话、中位 165 轮、约 3,000 词元、每场 1 题），长集 B 含 44 个场景（各融合 3 条陷阱线程、约 38 段会话、中位 599 轮、约 7,000–15,000 词元、每场 3 题），合计 234 场景、322 个评分探针。典型购物示例：每周 10 包推得两周 20 包，随后每周改为 7 包，正确两周总数应重算为 14 而非复述缓存值 20；隐藏候选池含当前正确值、目标过时值及其他合理干扰项，答题模型不可见选项。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与计分口径

StateMem 以每轮结构化编码加确定性依赖遍历维护状态，评测采用同骨干单次运行并同时报告正确率、漂移率与池外回答数。

- **StateMem 机制与调用开销**：每轮调用一次模型将事实、约束、来源与依赖解析为结构化状态单元；被取代单元留存审计但不再激活，确定性依赖遍历将受影响派生单元标为待复核（无额外模型调用），回答时一次性输入有效状态、优先级、来源及复核触发原因并要求重算；整场约 165–600 次编码调用，成本远高于单次长上下文调用。
- **协议与评审口径**：主实验分别固定 Qwen-3.5-9B 与 DeepSeek-V4-Flash（关闭推理、温度 0、单次运行），固定 DeepSeek-V4-Pro 评审，检索默认 StateMemBench `k=10`、外部 LongMemEval/LoCoMo `k=20`。
- **三项指标并读**：正确率 = 当前答案数 / 评分探针数；漂移率 = 目标过时答案数 / 全部探针数（而非错误内占比）；必须并报池外回答数以防大量不作答制造低漂移假象。确定性词边界匹配仅覆盖约 28% 回答（与模型评审一致率 94.1%），其余自由文本依赖评审模型。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 全量测试：正确、漂移与不作答一起看

DeepSeek-V4-Flash，关闭推理，温度 0，DeepSeek-V4-Pro 评审；190 个短探针与 132 个长探针，共 322。正确率为 0–1 比例；漂移分母也为 322。其他池内干扰答案未列，故所列计数不必相加为 322。

| 方法 | 正确数/322 | 正确率 | 漂移数/322 | 池外回答数 |
|---|---|---|---|---|
| 完整上下文 | 48 | 0.149 | 206 | 64 |
| Dense | 66 | 0.205 | 177 | 66 |
| A-Mem | 64 | 0.199 | 181 | 72 |
| StateMem | 117 | 0.363 | 158 | 36 |
| StateMem（移除依赖传播） | 120 | 0.373 | 157 | 36 |

来源：表 3、14 · [论文](https://arxiv.org/pdf/2608.19652v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 匹配输入后，状态链仍贡献多少

固定 60 个评分探针，短长各 30；长探针来自 22 个场景。单位为正确探针百分比，k=10；同一存储建一次、相同检索片段，固定 DeepSeek-V4-Pro 评审。对照和包装器都见完整转录加检索、用同一次回答调用和最多 250 词前置文本；仅后端只见检索内容。不能把后端到包装器的全部提升归因于状态结构。

| 骨干／后端 | 仅后端（%） | 匹配对照（%） | 状态包装器（%） |
|---|---|---|---|
| Qwen-3.5-9B / Mem0 | 25.0 | 28.3 | 56.7 |
| DeepSeek-V4-Flash / Mem0 | 28.3 | 56.7 | 71.7 |
| Qwen-3.5-9B / BM25 | 20.0 | 31.7 | 56.7 |
| DeepSeek-V4-Flash / BM25 | 21.7 | 48.3 | 70.0 |

来源：表 6、附录 F.2–F.5 · [论文](https://arxiv.org/pdf/2608.19652v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 证据支持的结论

显式状态维护在 DeepSeek 主实验上相对检索基线带来明显提升，但过半探针仍发生漂移，且组件增益与跨基准表现均存在权衡。

- **主实验与组件消融**：DeepSeek 上 StateMem 将全量正确率由最强检索基线的 0.205 提至 0.363，但仍有约一半探针选出过时目标；移除依赖传播反升至 0.373（说明传播会在反陷阱中过度失效）；Qwen 上 StateMem（0.233）与 GraphRAG（0.224）配对 `p=0.82`，未证实显著领先。
- **外部泛化权衡**：DeepSeek 上 StateMem / 完整上下文在 LongMemEval 为 0.656 / 0.666、LoCoMo 为 0.592 / 0.587，而 Qwen 在 LoCoMo 为 0.566 / 0.612，不支持无条件的“零召回损失”说法。
- **包装器受控增益与成本**：相比完整历史匹配对照，状态包装器在不增加调用次数的前提下增加约 155 输入词元与 169–188 输出词元；但相对裸后端引入完整历史使中位输入升至约 8,600 词元（LongMemEval 约 87,000），且 60 题子集反陷阱占比更高，不可与 322 题全量分数混排。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源缺口与下一步

基准与方法目标高度对齐、模型与渲染设置受限，且正文与附录表格存在未消解的数值冲突。

- **边界与混杂**：陷阱策略与 StateMem 设计目标共同定义，作者亦视本基准优势为乐观上界；短长集同时改变了线程混合与题型构成，无法分离纯长度效应；中小型骨干、同族 DeepSeek 评审、Claude 渲染与单次运行限制外推；LightMem 与 MemoryOS 异常低分可能源于集成缺口而非最佳能力；35B Qwen 长上下文因显存缩至 16,384 词元造成长集尾部截断；小样本人工审计标出的漂移低于模型裁判。
- **表格与口径冲突**：包装器子集实际为 30 短探针加来自 22 个长场景的 30 长探针（非 30 个完整长场景）；附录表 12 的 Dense 单后端按题型加权约 Qwen 5%、DeepSeek 0%，与表 6 同称 60 题却给出的 21.7% / 31.7% 冲突（此处不合并）；正文对 Qwen 丢弃评分的描述与全量分母亦未完全对齐，故主表选用分母清晰的 DeepSeek 行。
- **未覆盖缺口与下一步**：预注册未见修订机制，严格匹配完整输入与调用成本，并在未参与筛题的独立回答模型上验证。
<!-- EVIDENCE:limitations:END -->
