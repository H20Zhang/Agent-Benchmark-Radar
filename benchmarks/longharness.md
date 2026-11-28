# LongHarness Bench：资源约束下的选择性检索与核验

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-29` · [原始来源](https://arxiv.org/abs/2609.38137v1)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](longharness.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围
已阅读全部正文与附录A–C，并核对官方数据卡、发布元数据与评分代码；未复现实验，也未独立检查图表像素。
[arXiv:2609.38137v1](https://arxiv.org/html/2609.38137v1) · [评分代码版本6e3da81](https://github.com/StringNLPLAB/longharness/blob/6e3da81caa79a0fa53c150aa458b7e4e0c074e87/score.py)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象及其变化
200个实例均分为四类：从160人中找出满足条件的五人；从700条备忘中找出15条矛盾记录；在320个已执行计算单元中追踪八步依赖；从200段Python程序中找出五组匹配程序。检索顺序、候选核验与复用直接影响工作量，例如先查最具筛选力的条件，再核验少量剩余候选。

相比LongBench-v2与OOLONG-Synth，它强调中间结论改变后续检索，以及不同策略的准确性与成本关系。BRIGHT和BrowseComp提供相关检索前驱；本项是早期诊断信号，不能据此认定领域趋势或跨会话记忆学习能力。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评测协议与公平比较
每类50个实例，主要指标要求答案集合完全正确，不给部分分。程序追踪采用允许格式变化的答案与引用重评分；公开评分器核对最终值及不重复的证据编号集合，不检查引用顺序。程序等价依据测试与探针，不是形式化证明。GitHub提供八个示例，完整200个实例位于Hugging Face。

GPT-5.6-sol采用高推理强度；ReAct使用BAAI/bge-m3检索。直接推理、文件与命令行智能体、RLM和ReAct的工具不同。声称的每题累计300万输入输出词元上限与附录A冲突，例如Kimi/OpenCode追踪任务平均输入已达583万词元，预算执行或统计口径仍未解决。成本按论文API与缓存价格估算；自托管Qwen为API等价成本。不能推出延迟或等预算优越性；公开材料未确立完整运行器、原始轨迹及重复试验不确定性。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选定的原始证据
表2与附录A；GPT-5.6-sol，高推理强度，四类各50题；报告精确准确率（%）与每题平均估算美元成本，名义预算执行仍有疑点。

| 控制框架 | 条件筛选准确率（%） | 备忘矛盾准确率（%） | 宏平均准确率（%） | 宏平均美元/题 |
|---|---|---|---|---|
| Direct | 58 | 44 | 60.0 | 0.822 |
| mini-swe-agent | 42 | 100 | 68.0 | 0.816 |
| RLM | 44 | 92 | 53.5 | 4.30 |

[表2；附录A](https://arxiv.org/html/2609.38137v1)。宏平均提升掩盖了条件筛选退步；图4体现的任务差异只能支持特定系统的取舍，不能证明某个框架普遍更强。观测最高68%不是能力上限。预算与运行器来源未解决前，不发布规范化的可比结果赛道。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与下一项评测
合成环境、公开答案及完全匹配指标留下真实负载、泄漏与部分成功的验证缺口。LongBench-v2对照仅取42个难例和八个易例，并非完整分布；跨基准百分比不能直接比较难度。下一步应公开原始资源统计、固定运行器与答案提取规则，再比较等预算、部分评分与未见过的动态语料。仓库提交日期本身不能证明首次公开日期。
<!-- EVIDENCE:limitations:END -->
