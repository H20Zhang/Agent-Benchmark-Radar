# MTRAG-UN：检验多轮问答中的不可答与信息不足

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02-26` · [原始来源](https://aclanthology.org/2026.findings-acl.503/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mtrag-un.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mtrag-un.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-02-26†` |
| **核心考察** | 评测多轮 RAG 对不可回答、需要澄清、依赖上下文和含糊回复的处理。 |
| **评测维度** | `相关性与召回` · `可靠性与鲁棒性` · `对话与长期历史` · `回答质量` · `检索质量` · `LLM Judge` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.findings-acl.503/) · [💻 代码](https://github.com/IBM/mt-rag-benchmark) · [📊 结构化结果 JSON](../data/results/mtrag-un.json) · [📚 引用 35](https://www.semanticscholar.org/paper/f5354cb3ee53a1048c9fe60e5b50e12bcb8cdab6) |
| **相关评测** | [EnterpriseRAG-Bench](enterpriserag-bench.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [SpreadRAG](spreadrag.md) · [UniCoRn](unicorn.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mtrag-un-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mtrag-un-light.svg" />
  <img alt="MTRAG-UN 主轨道成绩对比图（R@5）" src="../assets/charts/mtrag-un-light.svg" width="100%" />
</picture>

<sub>R@5 · 11 条已记录结果 · 4 个骨干模型 · 已记录最佳：0.49 R@5（Elser + Query Rewrite / gpt-oss-20b） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mtrag-un.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：7 页全文、附录 A–B 及所有图表；另定向查阅原 MTRAG 第 6.3–8 节以解释继承指标（未将其记作原 MTRAG 全文复读）。
- **主来源与补充来源**：[ACL 2026 Findings，第 10363–10369 页](https://aclanthology.org/2026.findings-acl.503.pdf) · [TACL 2025，第 6.3–8 节定向核对指标](https://aclanthology.org/2025.tacl-1.36.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：MTRAG-UN 直接扩展原 MTRAG 多轮企业问答，集中加入不可回答与信息不足两类真实对话边界请求。
- **测量坐标变化**：评测重点把“缺事实应拒答”与“缺条件应明确追问”清晰拆开，不再仅以通用答案相似度衡量所有对话轮次。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

MTRAG-UN 将多轮对话中的上下文改写检索、不可答拒答与信息不足主动澄清设为联合测量对象。

- **测量对象与构造**：从 666 段对话中各抽取一个目标评测轮次并保留此前历史，聚焦不可答、信息不足、依赖上下文与用户澄清等难题，覆盖 6 个领域（原有 4 个语料新增银行与电信网页）。
- **信息不足构造与双轨对照**：部分信息不足题由人工问题拼接至既有对话（75% 同／近主题、25% 跨主题）并经人工确认歧义成立；检索在 468 道可答／部分可答题上比较最后一问与 `GPT-OSS-20B` 改写，生成则对比最多 10 个标准段落与 Elser 改写检索前 5 段（限 150 词内，信息不足题须明确索取缺失条件）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 2–4 时，必须严格保留各任务子集分母、可答性条件化规则以及裁判替换关系。

- **检索分母与评测协议**：检索评测仅覆盖 468 道可答／部分可答题（六领域宏平均），其中依赖历史 214 题、可独立理解 254 题。
- **生成指标与条件化**：`RBalg` 为 BERT 参考召回、相对证据 BERT 知识精度与 ROUGE-L 的调和平均；`RBllm` 对照参考答案与证据评估忠实、合适与完整；`RLF` 为 RAGAS 无参考忠实度。三者均按可答性与 IDK 条件化（不可答且拒答记 1，可答却拒答记 0）。
- **澄清裁判与版本变化**：信息不足题改用独立裁判检测是否明确索取缺失条件（80 条抽样验证一致率 96.2%）；本版以 `GPT-OSS-120B` 替换原协议中的 `GPT-4o-mini` 裁判，其余继承原协议。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 最后一问与对话改写

R@5 为 0–1；全体 468 题按六领域宏平均，非独立/独立子集分别 214/254 题；改写使用 GPT-OSS-20B。

| Elser 子集 | 最后一问 R@5 | 改写 R@5 |
|---|---|---|
| 全部可答／部分可答 | 0.4 | 0.49 |
| 依赖历史的问题 | 0.39 | 0.52 |
| 可独立理解的问题 | 0.4 | 0.46 |

事实来源：表 2–3 · [论文](https://aclanthology.org/2026.findings-acl.503.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 生成分数与证据条件

三个指标均为 0–1、按可答性/IDK 条件化；信息不足用另一个裁判，各项精确分母未明确报告。参考最多 10 段，对照只取检索前 5 段。

| GPT-OSS-120B 证据条件 | RLF | RBllm | RBalg |
|---|---|---|---|
| 最多 10 个标准段落 | 0.65 | 0.76 | 0.46 |
| Elser 改写检索前 5 段 | 0.59 | 0.65 | 0.37 |

事实来源：表 4；指标定义继承自原 MTRAG 第 6.3 节 · [论文](https://aclanthology.org/2026.findings-acl.503.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **对话改写带来明确的配对检索增益**：Elser `R@5` 从 0.40 提升至 0.49，其中依赖历史的问题增幅更大（0.39 → 0.52，对比可独立问题的 0.40 → 0.46）。
- **生成差距含段落数量混杂，拒答与澄清不可混淆**：标准证据（最多 10 段）与检索证据（前 5 段）同时改变段落数量，差值不能全部归因为检索噪声；此外不可答题应拒答，而信息不足题仅说“信息不够”不算通过，必须明确追问缺失条件。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：语料限定不可答依赖标注者未找到相关段落，不代表现实世界无答案；数据采集依赖 Elser 与 `Mixtral 8×7B` 初始回答，可能偏向该检索管线；澄清裁判仅查是否发出追问，未评追问信息量或用户补充后的最终求解；`GPT-OSS-120B` 既被测又作裁判，需要异模型裁判复核。
- **来源内部冲突**：图 3 统一标注 `RBalg`，但信息不足题实际采用独立澄清裁判（需单读红色柱）；摘要“超过 2,800 轮”与正文“666 段对话平均 8 轮”的计数单位／截断关系不清；排除信息不足题后各生成指标的精确分母未披露；正文泛称 `GPT-OSS-120B` 最优，但 RAG `RBalg` 为 0.37 而 Granite-4-small 与 Llama-3.3-70B 达 0.38。
- **未覆盖缺口与下一步**：等段落数量对照与用户补充信息后的闭环求解尚未覆盖；下一步应匹配参考与检索段落数，人工审计追问实用性，并在用户补充缺失条件后评测端到端闭环完成率。
<!-- EVIDENCE:limitations:END -->

相关基准：[rgb](rgb.md) · [longmemeval](longmemeval.md)
