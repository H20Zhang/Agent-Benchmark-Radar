# Spider 2.0：企业数据库中的交互式工作流

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时结果（历史参考，非最佳声明）** · `2024-11-12 · 论文 v1` · [原始来源](https://arxiv.org/abs/2411.07763v1)<br>
> **o1-preview + paper code-agent framework — Task success: 17.0%**<br>
> <sub>首版摘要中的代码智能体结果，对应原版任务集合；不与后来的 Lite、Snow 或修改后的任务集混比。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](spider-2.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/spider-2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · ↗ 过渡 (Transition) · `2024-11†` |
| **核心考察** | 在大规模数据库模式、多种 SQL 方言、元数据、代码库和云数据库中完成企业 SQL 工作流。 |
| **评测维度** | `Text-to-SQL` · `端到端分析` · `数据理解与探索` · `业务语义与交付` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `执行成功` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2411.07763) · [📊 结构化结果 JSON](../data/results/spider-2.json) · [📚 引用 437](https://www.semanticscholar.org/paper/ab649ecce8e85a7ac00e1cce9c1e4b605c1d8d0a) |
| **相关评测** | [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [Spider](spider.md) · [FDABench2](fdabench2.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/spider-2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/spider-2-light.svg" />
  <img alt="Spider 2.0 主轨道成绩对比图（Official Score）" src="../assets/charts/spider-2-light.svg" width="100%" />
</picture>

<sub>Official Score (%) · 56 条已记录结果 · 26 个骨干模型 · 已记录最佳：96.7%（Genloop's Sentinel Agent v2 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/spider-2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

完整阅读 45 页 v1，包括附录 A、B.1–B.8、C.1–C.6 中的评测、标注、数据库、文档、框架、成本、案例与提示词。

[arXiv 2411.07763v1 · 2024-11-12](https://arxiv.org/pdf/2411.07763v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

Spider 2.0 结合代码、文档与执行反馈评测企业数据库工作流，而 Lite 是单独的 SQL 输出赛道；评测器检查任务指定的输出部分，并非统一比较整张结果表。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：任务将自然语言请求置于包含数据库、文档和项目文件的工作区中，代理须查阅模式与方言说明、检查数据值、编辑 SQL 或项目代码、运行并依错误调整后提交指定产物（Lite 则仅要求 SQL）。
- **评测流程与判分边界**：典型流程包括阅读指标定义、定位多表连接键、编写查询、修正方言错误并输出目标文件；参考流程将“生成单条 SQL”与“发现完成任务所需上下文”区分开来，但指定输出检查仍可能忽略未覆盖的副作用或多余内容。
- **相比既有基准**：相比 Spider 与 BIRD 的静态问题加模式输入，Spider 2.0 将评测坐标扩展到文档利用、项目定位与执行反馈。不同轨道与旧基准的分数不能拼成同模型难度曲线，工作流需求本身的变化才是更可靠的比较依据。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

原始 agent 赛道报告 632 题，Lite 赛道为 547 题，两者各自采用不同的交互与上下文设置。

- **协议与控制**：Agent 提示要求约 30 步，连续三次重复结果或单动作超过 120 秒时终止。
- **Lite 轨道设定**：使用温度 0 与 128K 上下文，省略 BigQuery 取值链接。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v1；只作赛道内比较。SR 是指定输出的任务成功率，Lite EX 是指定执行结果的一致率。参考计划属于额外提供的特权输入。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Spider-Agent + o1-preview | 原始赛道；报告为 632 题 | SR（%；计数分母不自洽） | 17.01% | 代码、文档与工具；温度设置冲突 | 表 4, 第 7 页; C.1, 第 35 页 |
| Spider-Agent + GPT-4o | 原始赛道；报告为 632 题 | SR（%） | 10.13% | 同名框架 | 表 4, 第 7 页 |
| DAIL-SQL + GPT-4o | Spider2.0-lite；547 题 | EX（%） | 5.68% | T=0；采样值与文档；无参考计划 | 表 5/10, 第 7/9 页 |
| DAIL-SQL + GPT-4o + 参考计划 | Spider2.0-lite；547 题 | EX（%） | 8.78% | T=0；人工参考计划 | 表 10, 第 9 页 |

事实来源：[表 4, 第 7 页; C.1, 第 35 页; 表 4, 第 7 页; 表 5/10, 第 7/9 页; 表 10, 第 9 页](https://arxiv.org/pdf/2411.07763v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

论文中的跨代对比与内部数值报告存在多处未解决冲突，解读成绩时必须保留这些差异。

- **边界与混杂**：91.2 / 73.0 / 17.0 将先前 GPT-4 方法与 Spider-Agent + o1-preview 并列，不属于匹配迁移实验；表 4 的 17.01% 与结论中的 18.8% 冲突，且在 632 题上无法还原一致的整数成功数；正文温度 0 与 agent 附录 C.1 的 1.0、top-p 0.9 亦相冲突。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：在同一代理轨道固定模型与预算，依次提供正确文件、相关文档或参考计划，并分类记录发现、执行与产物错误；参考计划带来增益的替代解释是直接泄露任务分解，而非可迁移规划能力。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
