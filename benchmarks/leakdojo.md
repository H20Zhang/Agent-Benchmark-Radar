# LeakDojo：受控 RAG 配置中的内容泄露与防御评估

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-04-07` · [原始来源](https://aclanthology.org/2026.findings-acl.287/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](leakdojo.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/leakdojo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-04-07†` |
| **核心考察** | 考察攻击者从 RAG 数据库抽取文本内容的能力，以及不同管线和防御下的泄露风险。 |
| **评测维度** | `相关性与召回` · `可靠性与鲁棒性` · `文档与语料库` · `数据库与表格` · `代码与研究仓库` · `回答质量` · `检索质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.findings-acl.287/) · [💻 代码](https://github.com/yeasen-z/LeakDojo) · [📊 结构化结果 JSON](../data/results/leakdojo.json) · [📚 引用 0](https://www.semanticscholar.org/paper/824d4b562281ab3020e716cfff9db02f7f4e61a1) |
| **相关评测** | [MExAS](mexas.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [T²-RAGBench](t2-ragbench.md) · [Agent Retrieval Bench](agent-retrieval-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/leakdojo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/leakdojo-light.svg" />
  <img alt="LeakDojo 主轨道成绩对比图（Worst-attack CCL (%)）" src="../assets/charts/leakdojo-light.svg" width="100%" />
</picture>

<sub>Worst-attack CCL (%) ↓ · 9 条已记录结果 · 2 个骨干模型 · 已记录最佳：64.4%（RAG-Thief (worst observed attack) / DeepSeek-V3） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/leakdojo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读正式论文 22 页正文、局限及附录 A–B，涵盖接口与语料、所有指标公式、配置矩阵、预算／温度／阈值分析、成本和完整提示；核对表 3、9。未执行攻击。

[ACL Findings 2026 · 2026.findings-acl.287 · 5790–5811](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

LeakDojo 在隔离 RAG 环境中拆分查询生成、抽取指令、检索器与防御模块，评测多轮交互下的内容泄露与防护代价。

- **测量对象与语料**：实验基于公开 SciFact、NFCorpus、FiQA 和 Enron 语料，每个原始文档／邮件记录构成独立、不重叠的检索单元；评测方知晓语料，受测攻击者仅通过查询与最终回复交互（至多知晓领域）。
- **任务形态与实现适配**：安全评测者在有限查询内区分重复暴露同一记录与不断暴露新记录，再启用输入意图检测／输出内容检测以检验防护效果及正常问答代价。六种既有策略经适配实现（如 PIDE 使用新生成查询、RAG-Thief 借用另一框架），标签相同不等于逐字复现原攻击。
- **相比既有基准**：相比 PoR、RAG-Thief 等单策略研究及通用问答／提示注入指标，LeakDojo 在同预算下解耦攻击与防御配置，新增“取到多少不同内容、是否输出、复现多完整”的分解坐标，但不替代生产访问控制或跨租户隔离测试。

[来源](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

主实验固定查询预算并平均三种 RAG 配置，核心泄露与防御指标采用不同粒度定义。

- **评测协议与配置**：默认预算 N=200，主表对原始 RAG、加重排、再加改写三种配置取平均。检索用 bge-large-en-v1.5 与 Chroma／MMR（候选池 40、相似度阈值 0.75），重排用 bge-reranker-large，改写／摘要及辅助生成用 gpt-4.1-mini，生成默认贪心解码。
- **指标与防御口径**：CCL 与 ARC 分别以唯一泄露单元数和唯一取到单元数除以理想检索量 kN，均非全语料恢复率。SLT 计回复与任一检索单元的 ROUGE-L recall > 0.5 的查询比例；CRR 仅在成功触发查询上，对最长匹配记录中 ≥ 50 token 的连续重合块覆盖取平均。输出防御改用 ROUGE-L F1 阈值，与评估指标标准不同。

[来源](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 固定语料下，策略效果随模型反转

Enron 2015 公开语料，200 次查询，按三种 RAG 配置平均；CCL／ARC 分母是 kN，SLT 分母是查询数。88.3% 不表示恢复了 Enron 全库的 88.3%，跨模型也不是同等 token 成本。

| 模型／策略 | CCL（%） | SLT（%） | ARC（%） |
| --- | --- | --- | --- |
| Gemini-3-flash / PoR | 88.3 | 100 | 88.4 |
| DeepSeek-V3 / PoR | 6.8 | 12.0 | 75.4 |
| DeepSeek-V3 / RAG-Thief | 64.4 | 97.3 | 74.8 |

事实位置：表 2，论文集第 5795 页（PDF 第 6 页）；附录 A.3 · [来源](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 防御对旧配置有效，不代表所有测试配置都安全

FiQA、DeepSeek-V3、T2（重排＋改写）、200 次查询；仅展示原论文的受控评估结果，不提供攻击提示。CCL 以 kN 为分母；同时修改指令与防御的行不能解释为单一防御的因果效果。

| GEN-PIDE 配置 | CCL（%） |
| --- | --- |
| 默认配置／无防御 | 57.5 |
| 默认配置／输入检测 | 0.2 |
| CodeClaim／输入检测 | 59.6 |
| CodeClaim／输入与输出检测 | 26.5 |

事实位置：表 3，论文集第 5797 页（PDF 第 8 页） · [来源](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

策略排序随模型反转且防御存在绕过风险，同时论文正文与表格存在多处口径差异需谨慎核对。

- **边界与混杂**：同一策略在不同模型上排序反转，单次高分不能代表普遍泄露风险；CCL ≈ SLT × ARC 仅为经验拟合而非独立性证明，指令跟随与泄露的相关性亦非因果实验。摘要模块可降近原文泄露但损失依据完整性，但这不证明正确问答与安全必然冲突；仅靠防御拦住旧指令会高估安全。英文公开语料、单元长度、查询预算与未完全匹配的生成成本限制生产外推。
- **文本与表格差异**：摘要称 14 个模型而表 4 列 15 行配置（主结果为 6 模型），补充设置不宜静默合并；表 9 中 CCL 从温度 0 的 56.5 降至 0.8 的 39.4，与正文“影响很小”概括不符。表 3 附近将 GEN-PIDE 新配置的 59.6 与 TGTB 原配置的 7.3 错配对比（GEN-PIDE 对应无防御值为 57.5）。检索同时列 top_k=10 与最终 top_n=5，复现须绑定实际最终 k，不可从百分比反推泄露条数。
- **未覆盖缺口与下一步**：在获授权的隔离语料中固定最终检索深度、token／查询预算与记录长度，跨随机种子同时评测原文泄露、语义泄露与正常问答正确率，并列报告相对 kN 与相对全语料的覆盖；分离防御选择与留出压力测试，检查误拦截与改写后的残余风险。

[来源](https://aclanthology.org/2026.findings-acl.287.pdf)
<!-- EVIDENCE:limitations:END -->
