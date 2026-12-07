# Mr.LHDR：检验长链研究回答中的前提依赖一致性

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-10` · [原始来源](https://arxiv.org/abs/2609.11318)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mr-lhdr.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mr-lhdr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-09-10` |
| **核心考察** | 测长程多模态研究的最终答案，以及受前置依赖约束的中间结论覆盖。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.11318) · [💻 代码](https://github.com/minghaoguo20/Mr-LHDR) · [📦 数据](https://huggingface.co/datasets/Henryeahhh/Mr-LHDR) · [📊 结构化结果 JSON](../data/results/mr-lhdr.json) · [📚 引用 0](https://www.semanticscholar.org/paper/b3756de559be1c40f7a91d5c83e63eff187e45e8) |
| **相关评测** | [LoHoSearch](lohosearch.md) · [BrowseComp](browsecomp.md) · [GISA](gisa.md) · [LiveBrowseComp](livebrowsecomp.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mr-lhdr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mr-lhdr-light.svg" />
  <img alt="Mr.LHDR 主轨道成绩对比图（OA percent）" src="../assets/charts/mr-lhdr-light.svg" width="100%" />
</picture>

<sub>OA percent (%) · 6 条已记录结果 · 4 个骨干模型 · 已记录最佳：43.1%（search+image / GPT-5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mr-lhdr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

40 页正文第 1–6 节及附录 A–H 全部阅读，包括完整配置、裁判提示、所有分层／稳健性结果及三个案例；未复现、人工重判或核验隐藏依赖图和当前网页。

[arXiv v1, 2026-09-10](https://arxiv.org/pdf/2609.11318v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比 MM-BrowseComp 的较短清单与 MC-Search 的本地证据路径，Mr.LHDR 在开放网页任务上为中间结论施加前置依赖门控，衡量回答是否陈述了依赖一致的结论；但仍须结合引用与轨迹证据才能延伸至真实研究过程验证。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

Mr.LHDR 构造 102 道长链多模态开放网页短答案题，并用有向无环前提图（DAG）检验中间结论的依赖一致性。

- **测量对象与规模**：六名研究生研究者先建实体—关系图，再经 AI 扩展候选与人工删减审核，形成 8 类 102 题、1,231 个中间结论（每题 10–21 结论、均值 12.1；最长前置依赖路径均值 10.4 节点）。每题至少标注一种改变实体／约束状态的非文本证据（101 题附图，1 题靠源 URL 非文本材料），仅向模型提供问题与可用图像。
- **四项评分层级**：OA 仅判末答案，SA 要求末答案及全部清单结论正确，CS 逐题算结论覆盖再平均；DACS 仅当该结论及其全部祖先前提均正确陈述时计分，同时保留独立分支信用。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

25 个系统经由异构路由与非等预算运行，且主裁判仅依据文本陈述而非回源核查打分。

- **评测协议与路由差异**：25 系统于 2026-04-30 至 05-05 经 OpenRouter 或 DeerFlow 单请求运行（无额外系统提示、无显式采样设置，服务内部自搜且 token／工具／时延未配平），含 11 组图像 + 原生搜索、7 组仅图像、4 个研究端点（图片仅作文本 URL 传入，与附图不等价）及 3 组 DeerFlow。
- **裁判与统计口径**：主裁判 Qwen3-VL-235B-A22B-Instruct-FP8 仅看问题／参考／清单／回答而不验证来源，失败／缺失记零（固定分母 102）。10,000 次整题 bootstrap 估不确定性，另有 12 模型裁判复核但无人工标签校准——因此 DACS 测的是公开回答的依赖一致性，不证实际浏览或潜在思维。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 末答案与依赖一致陈述的差异

固定102题，失败记零；CS/DACS先题内平均再题间平均，不是1231节点直接微平均。不同输入与工具配置不等预算。GPT-5.5 OA95%区间[33.3,52.9]，SA[25.5,44.1]，邻近排名不宜过度解读。

| 系统／路线 | OA（%） | SA（%） | CS（%） | DACS（%） |
|---|---|---|---|---|
| GPT-5.5／搜索＋图像 | 43.1 | 34.3 | 73.6 | 70.3 |
| Gemini3.1 Pro／仅图像 | 34.3 | 31.4 | 73.2 | 70.1 |
| o3 Deep Research／图片URL | 32.4 | 19.6 | 56.1 | 49.8 |

事实来源：表 4 与 9 · [论文](https://arxiv.org/pdf/2609.11318v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 同模型图像消融及不确定性

Qwen3-VL-235B直接回答同102题，不是DeerFlow组；同题/同裁判、10000次整题bootstrap。12裁判均给DACS正增益，但SA仅7个为正；参考图/答案/清单固定。

| 指标 | 不给图像（%） | 提供图像（%） | 增益（点） | 配对95%区间（点） |
|---|---|---|---|---|
| OA | 3.9 | 7.8 | 3.9 | [0.0,8.8] |
| SA | 2.0 | 4.9 | 2.9 | [0.0,6.9] |
| DACS | 21.6 | 34.2 | 12.6 | [6.9,18.9] |

事实来源：图 5; 附录表 12 · [论文](https://arxiv.org/pdf/2609.11318v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

末答案命中常落后于严格全清单通过，但高 DACS 并不自动证明执行了真实检索，且图像增益在严格指标上并不稳健。

- **末答案与陈述分叉**：GPT-5.5（OA 43.1／SA 34.3）与 o3 研究端点（32.4／19.6）显示答对末答案不保证写全清单结论；而无搜索 Gemini 3.1 Pro 亦达 DACS 70.1，凸显该指标不核实来源、允许视觉与已有知识得分。
- **图像消融边界**：同模型 Qwen 图像消融使 DACS 从 21.6 升至 34.2（+12.6 点，95% 区间 [6.9, 18.9]），但 SA 仅增 2.9 点且跨 12 裁判仅 7 个为正，不能将全部四指标宣称为稳健显著。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

102 题小样本、实时网页与路由漂移、宽松裁判以及多处内部披露冲突约束了结论泛化。

- **边界与混杂**：小样本、人为长链与实时网页／路由漂移限制外推；SA 随清单变长机械收紧，三模型趋势非普遍长度因果。主裁判相对宽松且缺人工验证；错误分析另用 Qwen3.5-Flash 定义失败、Qwen3.6 Plus 分类并按失败步骤微平均，不可与主表 CS 直接相减。
- **来源细节冲突**：附录 E.1 将 72.7% 误称为“超过八成”；正文称隐藏路径与完整来源链不发布，H.1 又承诺公开清单、URL 与验证 DAG（实际可用性待查）。重评分 2,065 回答与池参考 2,157 回答队列关系未完全交代（702 为平衡交集）；表 20 满分案例中 1935 与 Angus Hyland 等细节未在展示回答中写明，且“图像必要／不可缩减”属标注判断而非逐题无捷径证明。
- **未覆盖缺口与下一步**：统一图像接口与资源，留存执行日志与引用并人工核验关键节点，允许经验证的替代证明路径，多次重复运行并分离服务故障。
<!-- EVIDENCE:limitations:END -->
