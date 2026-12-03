# WikiSQL：未见单表上的 SQL 生成

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2017-08-31 · 论文 v1` · [原始来源](https://arxiv.org/abs/1709.00103v1)<br>
> **Seq2SQL — Execution accuracy: 60.3%**；**Seq2SQL — Logical-form accuracy: 49.2%**<br>
> <sub>首版 Seq2SQL 的执行准确率与逻辑形式准确率；v1 数据规模为 87,726 例。后续 v7 的 59.4%／48.3% 与 80,654 例另列，不能归到首版。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](wikisql.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/wikisql.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🧩 先驱 (Precursor) · `2017-08†` |
| **核心考察** | 根据自然语言问题，在单个 Wikipedia 表格上生成可执行 SQL。 |
| **评测维度** | `Text-to-SQL` · `数据库与表格` · `回答质量` · `执行成功` · `确定性指标` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/1709.00103) · [📊 结构化结果 JSON](../data/results/wikisql.json) · [📚 引用 1,771](https://www.semanticscholar.org/paper/cbd569036fc72ae7ff747350b91816440282596b) |
| **相关评测** | [DS-1000](ds-1000.md) · [Spider](spider.md) · [DA-Code](da-code.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/wikisql-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/wikisql-light.svg" />
  <img alt="WikiSQL 主轨道成绩对比图（Test execution accuracy）" src="../assets/charts/wikisql-light.svg" width="100%" />
</picture>

<sub>Test execution accuracy (%) · 10 条已记录结果 · 已记录最佳：93%（SeaD + Execution-Guided Decoding） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/wikisql.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

完整阅读 v1 与 v7 的实质正文及附录 A–C，包括数据收集、基线细节与预测示例。

[arXiv 1709.00103v7 · 2017-11-09](https://arxiv.org/pdf/1709.00103v7) · [arXiv 1709.00103v1 · 2017-08-31](https://arxiv.org/pdf/1709.00103v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

WikiSQL 保留未见表作为测试，但每条查询只涉及单表；Seq2SQL 分别预测聚合与选择列，再用执行奖励训练 WHERE 生成，这是训练反馈而非推理阶段的修复循环。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：题目从 Wikipedia HTML 表格生成 SQL 模板后，由众包改写为自然语言并验证；输出限制为选择列、可选聚合和 WHERE 条件，不包含跨表连接。示意输入是某张运动员表及“某国运动员的平均年龄”，输出选择年龄列、AVG 和国家过滤条件。
- **方法与训练信号**：Seq2SQL 用受限指针词表减少无效符号，再分开预测聚合、选择列与条件；由于 WHERE 条件的次序不改变语义，执行奖励允许不同有效顺序，比只模仿某条参考序列更合适。
- **相比既有基准**：相比普通序列到序列语义解析，WikiSQL 提供了较大规模的跨表划分与可执行监督；Spider 则把这一坐标继续扩展到多表和嵌套 SQL。这里的进展是训练目标与 SQL 结构的结合，并非已经实现交互式数据库代理。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

v7 包含 80,654 个样本与 24,241 张表，采用表不重叠划分并固定训练早停规则。

- **协议与控制**：最多训练 300 个 epoch，以开发集执行成绩提前停止。
- **输入与评测边界**：推理阶段仅使用问题和模式；表内容仅用于训练奖励及评测。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v7 表 2；测试表与训练表不重叠。EX 为执行准确率，LF 为逻辑形式准确率，分母均为测试样本；采用同一组训练与评测设置。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Aug Ptr Network | WikiSQL v7 测试集 | EX / LF（%） | 53.3% / 43.3% | 限制指针输出空间 | 表 2, 第 7 页 |
| Seq2SQL (no RL) | WikiSQL v7 测试集 | EX / LF（%） | 57.1% / 47.4% | 结构化解码；教师强制训练 | 表 2, 第 7 页 |
| Seq2SQL | WikiSQL v7 测试集 | EX / LF（%） | 59.4% / 48.3% | 预训练后用策略梯度训练 WHERE | 表 2, 第 7 页 |

事实来源：[表 2, 第 7 页](https://arxiv.org/pdf/1709.00103v7)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

无 RL 对照支持 v7 的 EX 提升 2.3 个百分点，但跨基线对比与跨版本数据仍存在关键约束。

- **边界与混杂**：完整基线差距混合了多项改变，不能单归因于执行奖励；LF 可能误拒等价 SQL，EX 也可能接受碰巧一致的结果。
- **版本分隔**：页首是真正 v1 的 EX 60.3%、LF 49.2%，对应 87,726 个样本与 100 个 epoch 的训练上限；正文 v7 则为 80,654 个样本及 300 个 epoch，两者必须分开。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：固定指针网络和数据划分，只替换 WHERE 训练目标，并增加能区分碰巧等价结果的表内容扰动；随后加入连接任务，检查执行奖励的优势能否迁移，而不是从单表成绩直接推断跨库能力。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
