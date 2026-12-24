# RetailBridge

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-10-18` · [原始来源](https://arxiv.org/abs/2610.25096v1)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](retailbridge.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/retailbridge.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-10-18` |
| **核心考察** | 测试模拟零售数据库与文本之间的来源路由和证据串联，分开观察推理深度、多源性与证据模态。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2610.25096v1) · [💻 代码](https://github.com/DISL-Lab/RetailBridge) · [📦 数据](https://github.com/DISL-Lab/RetailBridge/tree/main/data/benchmark) · [📊 结构化结果 JSON](../data/results/retailbridge.json) · [📚 引用 0](https://www.semanticscholar.org/paper/c1a84cd1dc87dc9562f54b8033f51a58e67c02ab) |
| **相关评测** | [BEIR](beir.md) · [KILT](kilt.md) · [RGB](rgb.md) · [BRIGHT](bright.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/retailbridge-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/retailbridge-light.svg" />
  <img alt="RetailBridge 主轨道成绩对比图（Containment accuracy）" src="../assets/charts/retailbridge-light.svg" width="100%" />
</picture>

<sub>Containment accuracy · 22 条已记录结果 · 8 个骨干模型 · 已记录最佳：0.349（RetailRAG / Qwen3.6-Plus） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/retailbridge.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文构造方法、评测、基线设置及评审审计部分，并核对官方仓库说明与文件清单；未复现实验，也未独立检查图表像素。

[arXiv:2610.25096v1](https://arxiv.org/html/2610.25096v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

RetailBridge 基于角色驱动的零售模拟环境构造 1,680 道跨表与跨文本组合问答，要求代理连接异构证据作答。

- **测量对象与构造**：模拟生成 5 张结构化表与 3 类文本，通过共享实体或中间答案组合原子问题（如先找买家的最大订单，再定位对应评论解释），并保留参考答案背后的 SQL 或检索链；3 个生成模型等量贡献 1,680 题，均标注深度、来源与模态。
- **相比既有基准**：相比从单篇文档直接作答的检索问答，本基准强调跨结构化表格与非结构化文本的多源连接；配套方法 RetailRAG（先模式概述、再按源规划与局部修复）不是基准名称，二者须区分。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主框架对照固定共享主干、嵌入与语义评审，但各基线的控制流程与专属设置仍保持各自实现。

- **评测协议与控制**：固定 GPT-oss-120B（基础模型）、Qwen3-Embedding-8B（嵌入模型）与 Qwen3.6-Plus（语义评审），表格走 SQLite、文本走稠密索引，统一 top-10 检索；官方仓库提供数据、RetailRAG、脚本与 `evaluate.py`（可获得不代表本次运行）。
- **双指标边界**：Acc 为字符串包含判定，语义评审判语义等价，两者并非同一种精确正确率，不可互相替代。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：共享GPT-oss-120B基础模型，全部1,680题；平均字符串包含准确率、语义评审准确率与每题API调用次数。

| 设置 | 包含准确率 | 评审准确率 | API调用/题 |
|---|---|---|---|
| RetailRAG | 0.298 | 0.429 | 7.45 |
| HetaRAG | 0.149 | 0.293 | 25.21 |

这组比较支持所测整套框架的结果更好，不支持检索策略的普遍排名。较高的评审分数不能替换包含准确率；API 调用较少也不意味着成本按比例下降，因为每次调用的提示长度、输出 token、缓存与服务延迟均可能不同。

[arXiv:2610.25096v1](https://arxiv.org/html/2610.25096v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

模拟分布与作者同步提出配套框架带来解耦需求，尚属异构证据编排的早期测量信号。

- **边界与混杂**：模拟人群与组合构造代表受控分布而非真实生产需求；作者同时设计 RetailRAG，须将基准设计与方法选择分开检验；评审一致性审计亦不等同独立证明所引证据支持全部结论，且构造链不应意外泄露给受测代理。
- **未覆盖缺口与下一步**：固定工具、模式暴露与总资源，同时保留双答案指标并在新模式上测试人工编写问题，切勿把早期信号误读为“单靠模型扩展无法解决企业检索”的定论。
<!-- EVIDENCE:limitations:END -->

[arXiv:2610.25096v1](https://arxiv.org/html/2610.25096v1) · [Official repository](https://github.com/DISL-Lab/RetailBridge)
