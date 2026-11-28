# Agent Memory Bakeoff：写入扩展能否弥补查询词汇变化

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-21` · [原始来源](https://github.com/JaysonRawlins/agent-memory-bakeoff)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agent-memory-bakeoff.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/agent-memory-bakeoff.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-08-21` |
| **核心考察** | 交叉比较检索策略与写入时的信息增强，评测合成组织记忆中的跨词汇检索。 |
| **评测维度** | `长期召回` · `结构化记忆` · `文档与语料库` · `代码与研究仓库` · `检索质量` · `确定性指标` |
| **原始资源** | [📦 仓库](https://github.com/JaysonRawlins/agent-memory-bakeoff) · [📊 结构化结果 JSON](../data/results/agent-memory-bakeoff.json) |
| **相关评测** | [MEMPROBE](memprobe.md) · [WorldMemArena](worldmemarena.md) · [The Compaction Cliff](compaction-cliff.md) · [ImplicitMemBench](implicitmembench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agent-memory-bakeoff-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agent-memory-bakeoff-light.svg" />
  <img alt="Agent Memory Bakeoff 主轨道成绩对比图（MRR@10）" src="../assets/charts/agent-memory-bakeoff-light.svg" width="100%" />
</picture>

<sub>MRR@10 · 4 条已记录结果 · 已记录最佳：0.783（Write-enriched memory / BM25） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/agent-memory-bakeoff.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读固定版本的官方协议、设置、结果记录与局限；未独立复现实验。

完整阅读固定提交的 README、语料和查询生成器、主题种子、检索与评分脚本；解析已发布数据计数并检查一个完整场景及同场景文档。未独立运行检索，提交树没有完整原始检索矩阵。

[固定版本 57585be8bcf7](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/README.md)

[辅助材料（2026-09-30查阅）](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/gen/generate_corpus.py)

[辅助材料（2026-09-30查阅）](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/gen/generate_queries.py)

[辅助材料（2026-09-30查阅）](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/runners/retrieve.py)

[辅助材料（2026-09-30查阅）](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/eval/score.py)

[辅助材料（2026-09-30查阅）](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/data/queries/queries.jsonl)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

Agent Memory Bakeoff 是一项聚焦“写入时索引扩展能否弥补查询词汇偏移”的检索组件实验，不接入下游回答模型。

- **测量对象与构造**：每个虚构运维场景生成 1—3 篇不同角度的记忆，再分别构建原文索引与扩展索引（扩展仅补充 2—3 条未来搜索表达与 1 条症状描述）；BM25、向量与分数融合共享同一组文档和查询，仅测量可访问性，不评估最终回答或修复行动质量。
- **查询词汇偏移示意**：文档以内部缓存模块名记录故障，后续查询仅描述“更新后仍显示旧值”；扩展索引在写入期补入症状表达，评分只检查是否找回同场景文档。
- **相比既有基准**：这是围绕作者私有记忆系统经验构造的公开合成复核，并非 LoCoMo 或 LongMemEval 的数据派生；与下游 QA 基准相比，其停止点提前至检索命中（找到同场景任一文档即成功），且私有系统的盲评与低延迟叙述缺乏公开轨迹，不计作本实验已验证结论。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

固定提交包含合成运维文档与三桶查询，通过同一模型生成数据并在测试集上直接扫描混合融合权重。

- **数据规模与生成**：固定提交实数为 225 个场景、497 篇文档、390 条查询（来自 130 个场景，每场景含标识符、概念、症状各 1 条）；文档、扩展与查询均由 claude-haiku-4-5 生成，查询仅见隐藏场景而不见文档或搜索短语（减少照抄但仍保留同源模型与场景相关性）。
- **协议与检索配置**：BM25 采用 bm25s 默认设置与英文停用词，向量采用本地 nomic-embed-text 余弦相似度；混合分数先逐查询 min-max 归一化，再以 `α` 加权 BM25、`1−α` 加权向量，`α` 遍历 0.1 至 0.9 且无独立调参集。
- **计分口径**：MRR 取前 10 中首个同场景文档的倒数名次；Recall@1/@5 实际是查询级“任一金文档命中率”，而非全部金文档覆盖率。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 写入扩展在两种检索器上分别比较

同文档内容、查询与金集合，扩展增加索引文本，未匹配存储或写入计算预算。MRR为0—1，其余为百分比。

总390查询，三桶各130；每三条共享一个场景。

| 系统 | MRR@10 | Recall@1% | Recall@5% | 症状Recall@5% |
|---|---|---|---|---|
| bm25-plain | 0.678 | 58.7 | 79.7 | 60 |
| bm25-enriched | 0.783 | 70.3 | 89.7 | 83.8 |
| vector-plain | 0.565 | 46.7 | 69.7 | 39.2 |
| vector-enriched | 0.625 | 52.1 | 76.7 | 63.1 |

定位：固定版README：写入表示对照 · [原文](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/README.md)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 调融合系数要保留留出边界

最佳α在同一查询集上挑选；0.806比0.783高0.023，但Recall@5未提高，概念桶反而下降。不能把该最优值当成留出泛化增益。

390查询，标识符与概念各130；无重复运行或按场景区间。

| 系统 | MRR@10 | Recall@5% | 标识符Recall@5% | 概念Recall@5% |
|---|---|---|---|---|
| bm25-enriched | 0.783 | 89.7 | 99.2 | 86.2 |
| hybrid α=0.5 enriched | 0.801 | 90.5 | 99.2 | 86.9 |
| hybrid α=0.6 enriched | 0.806 | 89.7 | 99.2 | 84.6 |

定位：固定版README：扩展与融合对照 · [原文](https://github.com/JaysonRawlins/agent-memory-bakeoff/blob/57585be8bcf735ef783fc0b8134e809b943d9695/README.md)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

结果支持该合成语料上写入扩展对 BM25 的检索收益，但不能推出嵌入普遍无用，也不能将私有系统成本叙述视为公开量化结论。

- **边界与混杂**：扩展与查询均刻意采用症状词汇，且同场景全部文档均记作金答案而未经人工核验是否逐篇可答；发布数据固定但 LLM 重新生成并非确定性；缺少稳定模型摘要、全矩阵原始检索输出、置信区间与公开延迟表。
- **叙述与实现细节核对**：README 称增益全部集中于症状桶，但概念桶命中率亦从 79.2% 升至 86.2%，标识符桶则从 100% 降至 99.2%；盲查仅代表不看文档，不等于查询统计独立（每三条共享同一场景与生成模型）；向量缓存仅按文件名与行数校验，修改内容而行数不变时需清缓存以防旧向量污染。
- **未覆盖缺口与下一步**：与 LongMemEval 或 InMind 配对，在自然且按场景留出的查询上比较等额外词元预算的写入扩展、查询扩展与重排，并补充答案效用与错误扩展检测；按场景聚类自助抽样、独立开发集调 `α`，并保存模型摘要与完整排名。
<!-- EVIDENCE:limitations:END -->
