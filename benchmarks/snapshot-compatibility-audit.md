# Snapshot Compatibility Audit：扣除重复噪声后审计改答

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-24` · [原始来源](https://arxiv.org/abs/2608.22856)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](snapshot-compatibility-audit.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/snapshot-compatibility-audit.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-24` |
| **核心考察** | 语料快照增长时，在扣除同一快照内的随机分歧后，已有答案会发生多少额外翻转。 |
| **评测维度** | `相关性与召回` · `实时与变化语料` · `轨迹诊断` · `语料状态与反馈` · `可靠性与鲁棒性` · `文档与语料库` · `网页与实时搜索` · `数据库与表格` · `回答质量` · `检索质量` · `鲁棒性与安全` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.22856) · [📊 结构化结果 JSON](../data/results/snapshot-compatibility-audit.json) · [📚 引用 4](https://www.semanticscholar.org/paper/b57acad4dcfb773ba69da1f92b72cdb595b36f03) |
| **相关评测** | [KBGym / Training a Knowledge Base](kbgym.md) · [RAG Collapse](rag-collapse.md) · [AgenticRAGTracer](agenticragtracer.md) · [MC-Search](mc-search.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/snapshot-compatibility-audit-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/snapshot-compatibility-audit-light.svg" />
  <img alt="Snapshot Compatibility Audit 主轨道成绩对比图（Excess answer churn (pp)）" src="../assets/charts/snapshot-compatibility-audit-light.svg" width="100%" />
</picture>

<sub>Excess answer churn (pp) ↓ · 14 条已记录结果 · 2 个骨干模型 · 已记录最佳：8.75 pp（DeepResearchGym RAG (NQ-100 subset) / DeepSeek-V4-Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/snapshot-compatibility-audit.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

正文第 1–7 节、公式 1–8、全部结果表图和伦理／有效性说明已全文阅读；PDF 无独立附录，详细可执行提示在另行发布工件，本次未运行或核验该工件。

[arXiv v1, 2026-08-24](https://arxiv.org/pdf/2608.22856v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比 RGB 等受控噪声测试以及仅报告扩库准确率的实验，本审计在变更固定语料访问范围时显式扣除同状态重复噪声，新增“行为兼容性”坐标——即便平均效用近乎不变，回答分布仍可能显著移动。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

本审计检验同一单轮检索—生成器在更换语料快照后是否保持回答稳定，并将状态内重复随机性显式扣除。

- **测量对象与统计量**：每题在小／大两个快照上各独立生成 2 次；计算两快照内部重复相似度的均值 w 与 4 种跨快照配对相似度的均值 c，逐题平均 w − c 得额外答案变动 D（是一致率差，而非改答题目比例）。
- **主核与事后翻转**：标准化字符串相等与盲语义等价为共同主指标；精确相等下总体 D 等于答案分布平方差的一半，而语义裁判未保证正半定或传递性，不能自动视作 MMD。事后定义的严格稳定翻转要求两端内部均语义一致且 4 种跨端配对全不同。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

实验固定 FineWeb 嵌套分片与单轮接口，采用先盲判等价、后解锁金标的两阶段评分协议。

- **评测协议与检索设置**：确认性 NQ 取排除 2,400 开发 ID 后哈希抽取的 400 题，支持性 TriviaQA 独立取 200 题。DeepResearchGym 暴露 FineWeb 的 0／1／3／7 分片嵌套前缀，非零状态以原问题取前 8 篇（每篇上限 1,200 压缩空白后字符），既非迭代代理也非真实时间刷新。
- **生成与裁判口径**：主生成器 deepseek-v4-flash 经 Claude CLI 的 DeepSeek 适配器单例运行（low、无工具／会话、每答上限 512 UTF-8 字节，温度与 top-p 未显式设置亦未记默认值）。语义裁判盲评每题匿名 8 答案的 28 对后再解锁金标算 EM／F1；50,000 次整题 bootstrap 保留组内重复，确认门槛要求精确 D ≥ 3 点且两核单侧 95% 下界均正。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 扣除重复噪声后的额外变动

NQ400题、TriviaQA200题；deepseek-v4-flash，1→7分片、每状态两次独立生成，整题50000次bootstrap。前两列是一致比例，后两列是差值百分点；TriviaQA仅支持性，不与NQ合并。

| 研究／相似度 | 状态内一致率（%） | 跨状态一致率（%） | 额外变动（百分点） | 双侧95%区间（百分点） |
|---|---|---|---|---|
| NQ／精确 | 25.25 | 18.813 | 6.438 | [4.188, 8.750] |
| NQ／语义 | 89.125 | 78.875 | 10.25 | [7.188, 13.438] |
| TriviaQA／语义 | 96.75 | 94.625 | 2.125 | [0.125, 4.500] |

事实来源：表 2 · [论文](https://arxiv.org/pdf/2608.22856v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 相近平均效用掩盖不同答案

EM为两次回答上的标准化精确匹配，变化/额外变动单位百分点；严格翻转是题数比例且为事后诊断。V4-Pro为事后同族模型与服务配置共同替换，EM差95%区间[-2.00,8.50]，不是显著改善的证明。

| 研究／生成器 | 题数 | EM变化（点） | 语义额外变动（点） | 严格语义翻转 |
|---|---|---|---|---|
| NQ／V4-Flash | 400 | -1.5 | 10.25 | 40/400 |
| TriviaQA／V4-Flash | 200 | 1.25 | 2.125 | 5/200 |
| NQ子集／V4-Pro | 100 | 3.0 | 8.75 | 6/100 |

事实来源：节 5.2–5.4; 表 4 · [论文](https://arxiv.org/pdf/2608.22856v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

小幅净 EM 变化掩盖了双向抵消与 EM 不可见的语义切换，但变动本身不自动等同于质量退化。

- **扣除重复噪声的变动**：NQ 跨状态语义不一致为 21.125%，同状态重复不一致已达 10.875%，差值才是 10.250 个百分点——既不能把全部 21.125% 归因扩库，也不能解读为恰有 10.25% 题目确定改答。
- **隐藏在 EM 下的切换**：EM 净降仅 1.50 点，实由 800 个同重复号配对中 46 次匹配→不匹配与 34 次反向抵消所致，另有 155 对在两个不同 EM 不匹配答案间切换；严格稳定语义翻转达 40/400（其中 35 题四答案全不匹配，EM 完全不可见）。变动涵括改善、别名、歧义与错误，不等同伤害或自动阻断发布。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

单一分片路径、最小重复次数与接口级配置留白限制了泛化与因果拆解。

- **边界与混杂**：单一固定分片路径将规模与新增文档身份／排名混在一起，两次重复仅满足最低可识别性而非精确分布估计；bootstrap 仅反映题目抽样不确定性。主配置所有检索状态的 EM 均低于闭卷（不代表优化后生产 RAG），EM 不匹配不等同错误，语义裁判亦受风格影响且无人工验证。
- **记录留白与对照注意**：主表未见决定性数值冲突，但提供商默认温度／top-p、分片绝对文档／token 量及检索编码／排序完整配置未在正文给出，不可泛化为普遍七倍语料效应；50 题跨模型裁判审计非人工验证且未留原始轨迹，V4-Pro 同时更换生成器、服务接口并将裁判输入包由 8 答案改为 4 答案，非纯模型消融。
- **未覆盖缺口与下一步**：随机化多条语料路径、增加重复次数并记录完整解码参数，跨模型家族与真实时间刷新复核，再由人工评估高影响翻转的事实与业务风险。
<!-- EVIDENCE:limitations:END -->

相关基准：[crag](crag.md) · [rag-collapse](rag-collapse.md)
