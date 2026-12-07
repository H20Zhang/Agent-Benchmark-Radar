# LongHarness Bench：资源约束下的选择性检索与核验

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-29` · [原始来源](https://arxiv.org/abs/2609.38137v1)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](longharness.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/longharness.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-09-29` |
| **核心考察** | 在四类长上下文任务中，检验随证据变化的检索、候选核验和已有计算复用，同时记录精确答案与控制框架资源消耗。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.38137v1) · [💻 代码](https://github.com/StringNLPLAB/longharness) · [📦 数据](https://huggingface.co/datasets/StringNLP/longharness) · [📊 结构化结果 JSON](../data/results/longharness.json) · [📚 引用 0](https://www.semanticscholar.org/paper/9f896b998660b0962d4f14b671dbe3959fff4911) |
| **相关评测** | [BEIR](beir.md) · [KILT](kilt.md) · [RGB](rgb.md) · [BRIGHT](bright.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/longharness-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/longharness-light.svg" />
  <img alt="LongHarness Bench 主轨道成绩对比图（Macro accuracy (%)）" src="../assets/charts/longharness-light.svg" width="100%" />
</picture>

<sub>Macro accuracy (%) · 6 条已记录结果 · 1 个骨干模型 · 已记录最佳：68%（mini-swe-agent / GPT-5.6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/longharness.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读全部正文与附录A–C，并核对官方数据卡、发布元数据与评分代码；未复现实验，也未独立检查图表像素。

[arXiv:2609.38137v1](https://arxiv.org/html/2609.38137v1) · [评分代码版本 6e3da81](https://github.com/StringNLPLAB/longharness/blob/6e3da81caa79a0fa53c150aa458b7e4e0c074e87/score.py)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象及其变化

LongHarness Bench 以四类长程信息综合任务检验资源约束下的选择性检索、中间核验与策略取舍。

- **测量对象与四类套件**：200 个实例均分为四类——从 160 人中筛选符合条件的 5 人；从 700 条备忘中找出 15 条矛盾记录；在 320 个已执行计算单元中追踪 8 步依赖；从 200 段 Python 程序中找出 5 组匹配程序。检索顺序、候选核验与复用直接决定工作量（如先查高筛选力条件再核验少量候选）。
- **相比既有基准**：相比 LongBench-v2 与 OOLONG-Synth（以及 BRIGHT／BrowseComp 检索前驱），本基准强调中间结论动态改变后续检索以及不同策略的准确性—成本取舍；属早期诊断信号，不能据此认定领域持久趋势或跨会话记忆学习能力。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评测协议与公平比较

主评测采用严格精确集合计分，但不同控制框架的工具接口与名义 token 预算执行存在未解差异。

- **评分规则与数据分布**：每类 50 题，主要指标要求答案集合完全正确、不给部分分；程序追踪采用容错格式重评分（公开评分器核对最终值与不重复证据编号集合，不查引用顺序），程序等价依测试与探针而非形式化证明。GitHub 含 8 示例，完整 200 题位于 Hugging Face。
- **控制框架与预算冲突**：GPT-5.6-sol 用高推理强度，ReAct 用 BAAI/bge-m3 检索；Direct、文件与命令行智能体、RLM 与 ReAct 工具不同。声称的每题累计 300 万输入输出 token 上限与附录 A 冲突（如 Kimi／OpenCode 追踪平均输入已达 583 万 token），成本按 API 与缓存价估算（自托管 Qwen 按 API 等价），故不能推出延迟或等预算优越性；公开材料亦未确立完整运行器、原始轨迹与重复试验不确定性。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选定的原始证据

表2与附录A；GPT-5.6-sol，高推理强度，四类各50题；报告精确准确率（%）与每题平均估算美元成本，名义预算执行仍有疑点。

| 控制框架 | 条件筛选准确率（%） | 备忘矛盾准确率（%） | 宏平均准确率（%） | 宏平均美元/题 |
|---|---|---|---|---|
| Direct | 58 | 44 | 60.0 | 0.822 |
| mini-swe-agent | 42 | 100 | 68.0 | 0.816 |
| RLM | 44 | 92 | 53.5 | 4.30 |

[表 2；附录 A](https://arxiv.org/html/2609.38137v1)。宏平均提升掩盖了条件筛选退步；图 4 体现的任务差异仅支持特定系统的取舍，不证某框架普遍更强，观测最高 68% 亦非能力上限。预算与运行器来源未解决前，不发布规范化的可比结果赛道。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与下一项评测

合成任务与未对齐的预算统计留下多项外部有效性缺口。

- **边界与混杂**：合成环境、公开答案与完全匹配指标留下真实负载、泄漏与部分成功的验证缺口；LongBench-v2 对照仅取 42 个难例和 8 个易例（非完整分布），跨基准百分比不可直接比较难度；仓库提交日期本身亦不证明首次公开日期。
- **未覆盖缺口与下一步**：公开原始资源统计、固定运行器与答案提取规则，再在等预算、部分评分与未见动态语料上开展对照。
<!-- EVIDENCE:limitations:END -->
