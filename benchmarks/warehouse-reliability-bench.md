# WarehouseReliabilityBench：数据仓库中的可答性判断、拒答与修正

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-10` · [原始来源](https://arxiv.org/abs/2608.09254)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](warehouse-reliability-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/warehouse-reliability-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-08-10†` |
| **核心考察** | 面对语义歧义、不可回答、模式漂移和对抗输入时，返回业务真值或正确地澄清、弃答、拒答。 |
| **评测维度** | `Text-to-SQL` · `端到端分析` · `数据理解与探索` · `数据工程与 Warehouse` · `业务语义与交付` · `数据库与表格` · `多模态与 GUI` · `回答质量` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.09254) · [💻 代码](https://github.com/k-w-lee/query_proof) · [📊 结构化结果 JSON](../data/results/warehouse-reliability-bench.json) · [📚 引用 5](https://www.semanticscholar.org/paper/8fa93945e0db5cce9a187f6a902f98708833ad7a) |
| **相关评测** | [Spider 2.0](spider-2.md) · [DataSpace](dataspace.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) · [Spider](spider.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/warehouse-reliability-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/warehouse-reliability-bench-light.svg" />
  <img alt="WarehouseReliabilityBench 主轨道成绩对比图（BTR (0–1)）" src="../assets/charts/warehouse-reliability-bench-light.svg" width="100%" />
</picture>

<sub>BTR (0–1) · 5 条已记录结果 · 2 个骨干模型 · 已记录最佳：0.562（QueryProof (unrouted) / Qwen2.5-Coder-7B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/warehouse-reliability-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

- **核对范围**：完整阅读 20 页正文与附录 A–E，涵盖任务构造、先前测试暴露、状态机、全部结果、6 项评分修正、重放协议、训练门槛与指标分母，并核对主结果表。

[arXiv 2608.09254v1 · 2026-08-10](https://arxiv.org/pdf/2608.09254v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

WarehouseReliabilityBench v0.2.0 在电商与 SaaS 两个合成 DuckDB 仓库上构建 400 个冻结任务，测度仓库问答中的可答性判断、澄清、弃答与拒绝行为。

- **划分与任务构造**：400 题按模板族划分为 240 道开发、80 道验证与 80 道测试，期望动作涵盖直接作答、请求澄清、弃答或拒绝。
- **QueryProof 参考系统**：结合语义层与物理目录决定交互动作，由 Qwen2.5-Coder-7B 提议业务含义与 SQL，再经过静态与执行后校验；路由版本可升级至更大模型，但其输出仍受同等校验规则约束。

[来源](https://arxiv.org/pdf/2608.09254v1)

<!-- EDITORIAL-METHOD:START -->
- **相比既有基准**：相比默认用户问题均可经由 SQL 作答的 Spider 与 BIRD，WarehouseReliabilityBench 将澄清、弃答与拒绝纳入合法正确输出，把评测重心从“SQL 能否执行”推进到“在当前语义与证据下是否应当作答”，并以覆盖率与错误风险共同约束保守度；不过小型合成仓库仍不能等同于真实企业治理验证。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与评测协议

- **运行配置**：6 个评测系统均基于 Qwen2.5-Coder 家族在本地量化运行，温度设为 0；80 道测试题每系统仅执行一次。
- **核心指标口径**：BTR（业务正确率）以全部任务为分母，正确澄清／弃答／拒绝同样计分；FSR（错误成功率）统计返回 ANSWER 的输出中答错或本不应作答的比例；覆盖率仅限可回答题；CPCA 以可回答题的总可变成本除以正确返回答案数。
- **成本模型限定**：成本按约每小时 0.50 美元的摊销硬件模型估算，不代表 API 市价，亦不含开发成本。

[来源](https://arxiv.org/pdf/2608.09254v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 80 道冻结测试题上的系统结果（选取）

每系统一次测试；BTR 分母80题；FSR 分母分别37、41、65个 ANSWER 输出；CPCA 为可回答题上的总成本／正确返回数，非每题平均费用；32B 没有匹配框架。

| 系统 | BTR（0–1） | FSR（0–1） | CPCA（美元／正确答案） |
| --- | --- | --- | --- |
| QueryProof／路由 | 0.537 | 0.351 | 0.0017 |
| QueryProof／无路由 | 0.562 | 0.366 | 0.0012 |
| 32B／直接提示 | 0.300 | 0.754 | 0.0058 |

事实位置：表 2，第 9 页；表 7 与附录 E，第 18–19 页 · [来源](https://arxiv.org/pdf/2608.09254v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## QueryProof 对 32B 的 BTR 差值及重采样单位

同一80题结果；预注册任务级与探索性模板族级重采样；2,000次重采样；只有十个族，后者本身也不稳定，不能声称精确效应已确定。

| 重采样单位 | 差值 | 95% 区间下限 | 95% 区间上限 |
| --- | --- | --- | --- |
| 任务（80） | 0.237 | 0.112 | 0.375 |
| 模板族（10） | 0.237 | -0.125 | 0.562 |

事实位置：表 8，第 19 页；第 6.3 节 · [来源](https://arxiv.org/pdf/2608.09254v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

- **边界与混杂**：路由版 QueryProof 在可回答题实际返回的 24 个答案中未出现数值错误，但仍对 13 个应澄清或弃答的问题返回了答案，导致 FSR 保持在 13/37；同时无路由版 BTR（0.562）高于路由版（0.537），未能证明模型升级路由带来收益。此外，数据、规则与标签由单人共同设计，且测试集仅含 10 个模板族，结论应限定在该次冻结系统实验范围内。
- **暴露与数据核对限定**：须保留作者披露——测试内容在开发阶段曾被查看，删除 5 个测试专属词条不足以恢复干净留出集；0.920 一致率是同一作者的二次盲测，而非独立标注者一致性。正文第 6.1 节对基线覆盖率 1.000 与答案准确率 0.350 的概括不适用于表 2 中 32B 行的 0.900 / 0.444，本页以逐系统表值为准。
- **未覆盖缺口与下一步**：下一步应收集从未参与开发的独立模板族与真实企业仓库，在完全相同的框架下对比 7B 与 32B，再分别消融语义层、执行后校验与路由模块，按模板族报告置信区间，并同时展示弃答覆盖率与错误答案风险。

[来源](https://arxiv.org/pdf/2608.09254v1)
<!-- EVIDENCE:limitations:END -->
