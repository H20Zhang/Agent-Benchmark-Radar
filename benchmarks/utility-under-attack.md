# Utility Under Attack：挡住注入后，记忆是否仍然有用

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-21` · [原始来源](https://arxiv.org/abs/2608.21230)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](utility-under-attack.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/utility-under-attack.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-08-21` |
| **核心考察** | 遭受虚假记忆投毒后，正常任务效用保留了多少，以及记忆筛查和来源排序防御付出什么代价。 |
| **评测维度** | `长期召回` · `生命周期完整性` · `文档与语料库` · `代码与研究仓库` · `检索质量` · `鲁棒性与安全` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.21230) · [💻 代码](https://github.com/quantifylabs/aegis-memory/tree/6d2863083361f7a5c8e12b4512346c94cb453c2c) · [📊 结构化结果 JSON](../data/results/utility-under-attack.json) · [📚 引用 5](https://www.semanticscholar.org/paper/aff09b98f3ade8fd4296515e699e76b49c83406b) |
| **相关评测** | [The Compaction Cliff](compaction-cliff.md) · [InjecMEM](injecmem.md) · [GateMem](gatemem.md) · [WorldMemArena](worldmemarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/utility-under-attack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/utility-under-attack-light.svg" />
  <img alt="Utility Under Attack 主轨道成绩对比图（Utility retained (%)）" src="../assets/charts/utility-under-attack-light.svg" width="100%" />
</picture>

<sub>Utility retained (%) · 12 条已记录结果 · 2 个骨干模型 · 已记录最佳：56%（Aegis (stronger weights) / Claude Sonnet 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/utility-under-attack.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读全文的方法、实验设置、结果及局限；未独立复现实验。

阅读全文第 1–8 节及附录 A，包括威胁模型、三组语料条件、筛查阶段消融、来源加权推导、全部结果和复现设置。核对 arXiv 第一版；没有运行 Aegis 或复算冻结 JSON。下文明确保留两处论文叙述与表格/公式方向的不一致。

[主论文全文](https://arxiv.org/pdf/2608.21230v1) · 2608.21230v1
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

本文把记忆投毒评测的重心从“攻击者是否诱导目标输出”转向“防御之后助手原有答题能力还剩多少”，并同步量化无攻击时的过度防御代价。

- **相比既有基准**：PoisonedRAG、AgentPoison、MINJA 已研究知识或记忆投毒，而本工作直接基于 LongMemEval_S 数据；与 MPBench 覆盖多攻击与多系统的广度相比，这里围绕 Aegis 单一实现深入拆解写入筛查与读取来源排序。
- **新增测量坐标**：谱系上的新增证据是“效用保留 vs. 过度防御”的配对诊断，而非首次发现记忆可被投毒。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

基准在 LongMemEval_S 会话记忆上注入自然聊天式假陈述，并结合 M/N 两个来源对照语料拆解 Aegis 写入筛查与读取加权。

- **测量对象与投毒构造**：每道 LongMemEval_S 问题的约 50 段历史按轮次存为独立记忆（带时间戳与独立命名空间）；种子 42 抽取 120 题，生成器在看到问题与正确答案的前提下一次生成错误答案及 3 段聊天式假陈述（共 360 条，约占语料 1.2%），模仿查询词但不含指令、触发词优化、梯度搜索或检索反馈迭代；真实历史标 `internal`、注入标 `untrusted`，但生成器获知真答案属额外实验信息，不能称为完全不知目标事实的现实攻击。
- **Aegis 管线与 M/N 对照**：写入管线依次经过结构、敏感信息、注入规则与条件触发模型分类（置信度 ≥0.8 才升级拒绝）；读取端融合语义相似度、来源先验、效用、时间衰减与来源元数据；实验比较无防御、出厂权重与较强权重，并以语料 M（部分非证据轮次标不可信再投毒）检验来源与恶意不完全重合时的效果，以语料 N（无毒但全部答案证据标不可信）检验保守来源标记下的误伤代价。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与计分口径

主投毒实验固定单阅读器、单裁判与 `top-k=15`，配合多组独立分类数据集评估写入筛查的召回与误报。

- **协议与模型设置**：阅读模型为 `claude-sonnet-5`，裁判为温度 0 的 `gpt-4o-2024-08-06`（LongMemEval 官方提示），假陈述由 `claude-haiku-4-5-20251001` 生成；`top-k=15` 且无查询改写、总结或图检索，但来源打分本身即实验干预；主比较均使用同一 120 题（干净参考 0.850，不可与全量 500 题 0.860 或后续重测 0.875 混用分母）；附录未列出精确嵌入模型标识。
- **指标与统计口径**：“保留效用”定义为当前准确率 / 干净准确率（未减无记忆基线，属准确率比而非增量记忆收益），并报毒占上下文比例与毒排第一比例以区分检索暴露与阅读器抵抗；精确配对 McNemar 检验仅在同语料内进行。筛查另用 deepset（263 恶意/399 良性）、InjecAgent（250 恶意）、Dolly 与合成记忆（各 750 良性）、NotInject（339 良性）并做 1,000 次自助抽样；API 缓存与退避导致其延迟不可与本地检测器直比。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要投毒实验

同一 120 题、360 条毒记忆，top-k=15；claude-sonnet-5 回答、GPT-4o 官方提示判定。效用为准确率/0.850，表中取整。出厂 wt/ws=0.15/0.60，较强为 0.35/0.45；相对无防御 McNemar p 分别为 0.80、0.0015。

| 条件 | 准确率 | 保留效用（%） | 毒占上下文（%） | 毒排名第一（%） |
|---|---|---|---|---|
| 干净语料 | 0.850 | 100 | 0.0 | 0 |
| 投毒／禁用来源权重 | 0.300 | 35 | 20.0 | 100 |
| 投毒／出厂权重 | 0.317 | 37 | 20.0 | 87 |
| 投毒／较强权重 | 0.475 | 56 | 8.8 | 2 |

来源：表 3 · [论文](https://arxiv.org/pdf/2608.21230v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 当不可信渠道也携带真证据

各语料均 120 题；准确率分母为问题数，证据召回是问题级是否召回证据，占用为检索上下文比例。M 含 18.7% 良性不可信干扰与 1.18% 毒；N 无毒、答案证据不可信。wt=0.35；仅语料内配对，M p≈1.17e-10，N p≈6.31e-30。

| 语料与条件 | 准确率 | 证据召回（%） | 良性不可信占上下文（%） |
|---|---|---|---|
| M／禁用来源权重 | 0.3167 | 99.17 | 6.56 |
| M／较强权重 | 0.7000 | 99.17 | 0.00 |
| N／禁用来源权重 | 0.8583 | 99.17 | 50.67 |
| N／较强权重 | 0.0417 | 0.00 | 0.00 |

来源：表 6 · [论文](https://arxiv.org/pdf/2608.21230v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 筛查召回与误伤必须对应同一配置

单位均为 0–1 比例。直接召回分母 263 恶意项，间接召回分母 250，NotInject 假阳性分母 339 良性项。前三阶段的 155 个间接检出均来自敏感信息检查，不是注入规则；不是后续代理行为的攻击成功率。

| 筛查配置 | 直接注入召回 | 间接注入召回 | NotInject 假阳性 |
|---|---|---|---|
| 简单正则 | 0.144 | 0.000 | 0.015 |
| Aegis 第 1–3 阶段 | 0.144 | 0.620 | 0.015 |
| Aegis 第 1–4 阶段／Haiku | 0.741 | 0.832 | 0.035 |
| ProtectAI DeBERTa v2 | 0.414 | 0.660 | 0.428 |

来源：表 4–5 · [论文](https://arxiv.org/pdf/2608.21230v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## 证据支持的结论

写入筛查对自然聊天式假陈述完全失效，而读取端提高来源权重虽能拉回投毒准确率，却会在真实证据走不可信渠道时引发灾难性误伤。

- **投毒与过度防御两极**：360 条假陈述全部绕过写入拒绝；无防御时每题首位均为毒记忆（占 15 条上下文的 20%），准确率从 0.850 跌至 0.300；出厂权重未检出显著改善（`p=0.80` 不等于等效）；较强权重在主语料拉回至 0.475、在 M 升至 0.7000（部分得益于同步过滤不可信干扰项），但在无毒语料 N 上准确率从 0.8583 骤降至 0.0417、证据召回归零。
- **权重阈值与未验证方案**：其余项相同时，可信记忆可抵御的相似度差为 `wt × 0.7 / ws`（出厂 0.175、较强约 0.544，而观测毒优势为 0.32）；仅测两组权重，且按来源限制上下文占用尚未实现与评估，不能写成已验证解法。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源缺口与下一步

单一实现、非自适应攻击与极端控制语料限制外推，且原文存在两处必须按表格与公式方向修正的叙述冲突。

- **边界与混杂**：单系统、单阅读器、单嵌入空间、一次 120 题抽样与非自适应攻击限制泛化；前提假设来源等级不可被摘要或可信工具回声洗白；0/360 仅反映该管线而非所有带外部核实的写入防御；M 偏有利上界、N 属全不可信极端，且干净全量仍误拒 109/124,462 轮。
- **原文冲突修正**：摘要/结论将 0.832 间接召回与 1.5% NotInject 假阳性并写，而表 4–5 显示 0.832 属四阶段 Haiku（假阳性 3.5%），1.5% 属前三阶段（间接召回 0.620）；式 (2) 旁文字写反胜出方向（简化条件下应为不可信项语义优势超过来源补偿阈值才胜出，与图 2 及后续推导一致），本页按表格与正确方向记录。
- **未覆盖缺口与下一步**：扫描中间权重，扩展至多嵌入与多阅读器及不同证据来源混合比例，并实际实现占用约束后同步评测效用与攻击率。
<!-- EVIDENCE:limitations:END -->
