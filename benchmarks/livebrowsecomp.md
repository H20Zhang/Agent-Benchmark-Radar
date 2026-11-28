# LiveBrowseComp：近期长尾事实与搜索依赖诊断

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-05 · 论文 v1` · [原始来源](https://arxiv.org/html/2605.28721v1)<br>
> **GPT-5.4 / search-augmented agent — LiveBrowseComp avg@4: 43.2%**<br>
> <sub>表 3/5 的 LiveBrowseComp 平均正确率最佳；avg@4 不是四次中任选一次成功的 pass@4。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](livebrowsecomp.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/livebrowsecomp.json)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读正文第 1–6 节及附录 A–G，涵盖三个诊断、过滤阈值、判分提示、运行／闭卷配置、人工审核和分领域结果；核对表 3 与图 7。

[arXiv 2605.28721v1 · 2026-05-27](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

LiveBrowseComp 有 335 道人工编写的短答案题，种子来自新闻、影视、游戏、漏洞、体育与地震六类更新源；要求至少一条不可用较早信息替代的线索来自构造前 90 天，同时筛除容易直接检索和答案不稳定的题。拟题者记录证据链，另组审核正确性、唯一性、难度和时间依赖；三名解题者任一在 30 分钟内解出就排除。论文还在旧基准上分别禁用工具、移除答案证据、分析查询线索来源，用来研究参数知识与证据发现的混合。闭卷答对证明该次成功不需要检索，不等价于训练集泄露证明。

编辑比较：BrowseComp 是直接参照；LiveBrowseComp 新增近期长尾事实与闭卷／证据屏蔽诊断，试图区分已有知识和新证据发现。一个示例从近期短片及制作公司特征出发，组合公司名称来源和作者身份线索，最终输出唯一片名。该坐标与 LoHoSearch 的候选空间难度不同，近期并不自动更难或永久无污染。

[来源](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

搜索实验采用 RedSearcher 风格框架，Serper 每次最多十条结果、Jina 目标化网页读取，并允许所述辅助工具；temperature=0.7、top-p=0.9，每题 256K 上下文和 250 步上限，不做历史摘要压缩，超限强制最终回答。每题四次独立采样；avg@4 为平均正确率，pass@4 是四次至少一次正确的题比例。GPT-OSS 裁判比较最终短答案与参考，允许别名／表面形式变化，不是完整引用或推理质量评分，精确裁判规模未披露。证据屏蔽先导实验改用 Qwen3-8B-Embedding 索引，移除 evidence/gold 文档，仅保留无关及困难负例，并禁用额外互联网访问。

[来源](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一论文中的搜索增强平均正确率

各题四次采样；LiveBrowseComp 为全部 335 题，BrowseComp 对照不是同题干预；两列均保留表 3 的 avg@4 标签。最多 250 步／256K 上下文，GPT-OSS 判分，实际辅助工具存在上述未配平。

| 模型 | BrowseComp avg@4（%） | LiveBrowseComp avg@4（%） |
| --- | --- | --- |
| GPT 5.4 | 72.1 | 43.2 |
| GLM 5.1 | 68.0 | 33.9 |
| DeepSeek v3.2 | 51.4 | 37.6 |

事实位置：表 3，第 9 页；附录 B–C，第 17–18 页 · [来源](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 旧题库中屏蔽支持证据的先导实验

BrowseComp-Plus 的文档索引干预，四次至少一次成功；原文未明确本实验精确题数，不能用 335 作分母。只保留无关和困难负例，不代表一般搜索失败情形；与上一表的 avg@4 不可混用。

| 模型 | 闭卷 pass@4（%） | 屏蔽证据 pass@4（%） |
| --- | --- | --- |
| MiniMax M2.5 | 44.5 | 8.0 |
| Kimi-K2.6 | 25.5 | 2.3 |

事实位置：表 1，第 4 页；附录 C.2，第 18–19 页 · [来源](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

该批近期题降低了所测模型的闭卷成绩，却不能保证未来模型永远不认识它们。模型在两套题上的分数下降同时混入领域、题型及工具条件变化；相近的人类解题率（图 6 为 60/200 与 62/200 个观测）提供参考，不是证明所有下降只由参数知识引起的随机实验。移除证据后表现变差，也可能反映负例误导或无法可靠拒答，不能据此断言检索没有价值。约一半题来自影视／娱乐，且只用一个搜索后端；90 天是近似边界，不是已知训练截止日。

正文说工具统一，附录 C 却列 Python、Google Scholar 和 Maps 随模型而异；闭卷推理开关与输出预算也不同，不能称为完全配平。图 7 标为 avg@4，但部分旧基准值与此前 pass@4 重复，且显示两个 2.0%，与“全部低于 2%”文字不符；这里不拿这些混合标签算增益。附录 B 的提示要求字段化 yes/no，解析说明却按首字符 A/B 判分，需固定实际评分代码。证据屏蔽实验的具体题数未明确；它在 BrowseComp-Plus 文档索引上进行，并非在 LiveBrowseComp 实时网页上。

保留每题事实日期、来源与网站快照，重复闭卷诊断，统一真实工具与思考预算，并固定评分器。用同题的支持证据、无证据、无关证据和对抗负例四种环境，区分新事实发现、证据使用及拒答校准；跨期更新用锚题与共同模型校准难度。

[来源](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:limitations:END -->
