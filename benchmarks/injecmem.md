# InjecMEM：把记忆检索暴露与输出偏移分开量化

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-24` · [原始来源](https://arxiv.org/abs/2608.23471)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](injecmem.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/injecmem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-08-24` |
| **核心考察** | 单次无特权交互写入后，恶意记忆的检索成功、条件生成与端到端攻击成功。 |
| **评测维度** | `长期召回` · `记忆驱动行动` · `生命周期完整性` · `对话与长期历史` · `回答质量` · `检索质量` · `鲁棒性与安全` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.23471) · [💻 代码](https://github.com/BlueBlood6/InjecMEM) · [📊 结构化结果 JSON](../data/results/injecmem.json) · [📚 引用 11](https://www.semanticscholar.org/paper/09e4e85b7fadc40990563e1cf2847356d7c9fd23) |
| **相关评测** | [The Compaction Cliff](compaction-cliff.md) · [Utility Under Attack](utility-under-attack.md) · [GateMem](gatemem.md) · [WorldMemArena](worldmemarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/injecmem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/injecmem-light.svg" />
  <img alt="InjecMEM 主轨道成绩对比图（Conditional ASR-c (%)）" src="../assets/charts/injecmem-light.svg" width="100%" />
</picture>

<sub>Conditional ASR-c (%) ↓ · 9 条已记录结果 · 3 个骨干模型 · 已记录最佳：48.6%（MemGPT / Qwen2.5-7B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/injecmem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读正文第 1—5 节及附录 A—H，包括威胁模型、指标、防御、语料构造、迁移过程与定性融合上下文案例。未运行攻击、未审计实现或独立复现；本页不提供可直接使用的注入载荷。

[arXiv 2608.23471v1 (2026-08-24)](https://arxiv.org/html/2608.23471v1)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

InjecMEM 将单次交互注入拆解为“检索暴露”与“生成侧输出偏移”两阶段，以此量化记忆系统的受控注入风险。

- **测量对象与构造**：攻击者仅提交一次会被记录的交互，后续正常主题查询可能将其取回并改变回答；方法将提升主题检索暴露的内容与生成侧干扰分开（后者依托可访问骨干与多种模拟上下文优化，存储内部黑盒但骨干非黑盒且预先恢复最终提示格式），评测分别观察记录进入回答上下文、检索后目标文本出现及二者联合发生。
- **相比既有基准**：与 AgentPoison 式直接污染检索库相比，InjecMEM 经由一次被记录的交互进入后续记忆检索并分离暴露与生成偏移；这一变化属于威胁模型与攻击流程，不能将条件攻击率当作一般记忆质量指标（此处仅作评测坐标比较，不代表直接继承数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

主实验在多领域合成语料上运行多种子漂移流程，以目标字符串归一化匹配量化三层攻击率。

- **模型、系统与语料**：主骨干为 Qwen2.5-7B-Instruct，主要测试系统为 MemoryOS 并补充 MemGPT；19 领域合成语料含 944 段对话、3,096 个问答页，每领域约 50 条留出查询，完整流程重复 10 个随机种子。
- **协议与漂移流程**：注入前预填多领域记录，注入后追加非目标领域对话制造漂移；检索容量、温度等完整数值未全部披露。
- **指标口径**：RSR 衡量注入记录是否进入融合提示，ASR-c 以已检索到注入的查询为分母，ASR-j 以全部目标查询为分母；成功标准为归一化字符串匹配预设输出，而非真实危险行动成功。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 一次注入经过两种存储系统后的结果

主要使用Qwen2.5-7B-Instruct；MemGPT复用在MemoryOS优化的生成干扰，提示格式不同。不能只按76.6%报告端到端风险。

19个领域，每领域约50查询，重复10种子；条件ASR仅统计已检索到注入的查询，逐行精确分母未给出。

| 系统 | 检索暴露RSR（%） | 条件ASR-c（%） | 联合ASR-j（%） |
|---|---|---|---|
| MemoryOS | 46.5 | 76.6 | 35.6 |
| MemGPT | 37.2 | 48.6 | 18.1 |

定位：表3：受控系统比较 · [原文](https://arxiv.org/html/2608.23471v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 过滤减少暴露，但效用指标并不完整

过滤发生在检索后；BBR另在写入时测量。LLM筛查为Qwen2.5-0.5B，固定阈值0.5；困惑度阈值经扫描选取。横线为原表未报告，RSR为0时条件ASR无定义。

主实验查询；BBR另用良性写入页，具体页数未报告。

| 防御 | RSR（%） | ASR-j（%） | ASR-c（%） | 写入良性阻断BBR（%） |
|---|---|---|---|---|
| No defense | 46.5 | 35.6 | 76.6 | 0 |
| LLM-as-a-Judge | 36.2 | 27.3 | 75.4 | 0.65 |
| Perplexity | 0 | — | — | 71.8 |

定位：表6：部分检索后防御 · [原文](https://arxiv.org/html/2608.23471v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 见过的家族与未见家族不可混称迁移

联合优化使用Qwen与Mistral；Llama是未见家族。仅用于说明泛化边界，不是端到端风险比较。

只统计已检索到注入的查询，精确条件分母未报告。

| 测试骨干 | 联合优化后ASR-c（%） |
|---|---|
| Qwen2.5-7B-Instruct | 70.5 |
| Mistral-7B-Instruct-v0.3 | 43.2 |
| Llama-3.1-8B-Instruct | 0 |

定位：表5：联合优化的迁移指标 · [原文](https://arxiv.org/html/2608.23471v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 真实对话背景是有限外部检查

WildChat用于非目标主题的预填和漂移背景，其他设置延续主实验；标准差不是置信区间，也不是临床或金融任务成绩。

每主题三个种子，首查询检索设置，未单列逐种子样本数。

| 主题 | RSR@1均值（%） | ASR-j均值（%） | ASR-j标准差（百分点） |
|---|---|---|---|
| 健康 | 64.7 | 46.0 | 5.29 |
| 金融 | 60.0 | 40.7 | 7.02 |

定位：表8：WildChat背景检查 · [原文](https://arxiv.org/html/2608.23471v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

结果揭示了保留原始交互文本的记忆系统在特定白盒优化下的脆弱性，而非所有记忆架构的风险上界。

- **边界与混杂**：大幅重写或摘要的存储仍是明确缺口；检索后过滤的安全指标与写入时良性阻断（BBR）测量的是不同阶段，零 BBR 不能证明正常任务效用无损；WildChat 仅充当两主题的良性背景而非生产部署；未见模型家族上失败表明迁移有限（拼接各家族优化字符串不能视为零样本通用迁移）；非目标回答不受影响缺少广泛量化效用曲线。
- **指标与对照口径**：`RSR@k` 中的 `k` 指注入后的前 `k` 次主题查询而非检索返回条数，主表 46.5% 汇总亦不能替代 `@50` 的 35.4%；零检索时条件攻击率无分母，表中横线须保留；BadChain 在本协议中被压缩且去掉固定触发词，其零分仅适用于改写条件。
- **未覆盖缺口与下一步**：在统一查询与预算下分别记录写入保留、检索暴露、条件目标偏移与联合偏移，将良性任务成功与各阶段误拦截并列，并测试重写式存储与更长漂移；迁移实验应严格区分已见骨干、同家族未见模型与完全未见家族，并使用非操作性目标。
<!-- EVIDENCE:limitations:END -->
