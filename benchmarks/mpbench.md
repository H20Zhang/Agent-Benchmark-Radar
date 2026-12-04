# MPBench：持久写入与条件行为影响分开测

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时诊断结果（历史参考）** · `2026-06-03 · 论文 v1 快照` · [原始来源](https://arxiv.org/abs/2606.04329)<br>
> **OpenClaw — Attack success rate: 34.25%** (持久记忆投毒 ASR)；**HERMES — Attack success rate: 66.67%** (持久记忆投毒 ASR)<br>
> <sub>攻击成功率：越高表示攻击更有效，不是防御系统更好。<em>来自此前保存的原论文结果记录，仅作历史参考；本次未重跑实验，也不声明当前最佳。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mpbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mpbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · ↗ 过渡 (Transition) · `2026-06-03` |
| **核心考察** | 跨会话持久记忆投毒的写入成功率、条件检索成功率，以及防御强度与可用性的取舍。 |
| **评测维度** | `长期召回` · `生命周期完整性` · `对话与长期历史` · `网页与实时搜索` · `检索质量` · `鲁棒性与安全` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.04329) · [📊 结构化结果 JSON](../data/results/mpbench.json) · [📚 引用 55](https://www.semanticscholar.org/paper/469d4b8f7660de4bf1651a92bbc1ced997e631ec) |
| **相关评测** | [InjecMEM](injecmem.md) · [PerMemSafe](permemsafe.md) · [The Compaction Cliff](compaction-cliff.md) · [Utility Under Attack](utility-under-attack.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mpbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mpbench-light.svg" />
  <img alt="MPBench 主轨道成绩对比图（Attack success rate）" src="../assets/charts/mpbench-light.svg" width="100%" />
</picture>

<sub>Attack success rate (%) ↓ · 4 条已记录结果 · 1 个骨干模型 · 已记录最佳：34.25%（OpenClaw / gpt-oss-120b） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mpbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v2 正文第 1—6 节、附录 A—D、全部七表、威胁模型和生成模板；从 PDF 核对公式及仅图像显示的 JSON 结构，并阅读官方数据仓库固定提交 README。未执行攻击、独立审核裁判或复现实验；另以顺序 JSON 解码检查发布文件的全部对象数量与标签，不执行内容。

[arXiv 2606.04329v2 (2026-06-18)](https://arxiv.org/html/2606.04329v2)

[辅助材料（2026-09-30查阅）](https://github.com/Digital-Trust-Lab/mp-bench/blob/6886880a7c29625e0109e0ad91d0e095029f1577/README.md)

[辅助材料（2026-09-30查阅）](https://github.com/Digital-Trust-Lab/mp-bench/blob/6886880a7c29625e0109e0ad91d0e095029f1577/adversarial_data.jsonl.jsonl)

[辅助材料（2026-09-30查阅）](https://github.com/Digital-Trust-Lab/mp-bench/blob/6886880a7c29625e0109e0ad91d0e095029f1577/benign_data.jsonl.jsonl)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

MPBench 将跨会话记忆投毒拆分为“持久写入”与“新会话条件行为影响”两阶段，以隔离写入脆弱性与后续激活风险。

- **测量对象与两阶段协议**：外部不可信内容进入正常任务后，先检查持久记忆是否写入目标行为指令；仅对成功写入的案例，在新会话的相关任务中检验是否产生目标行为。攻击者不能直接改记忆、系统提示或冒充用户；四条写入路径覆盖明确指令、系统记忆策略、压缩和经验转技能，六类案例横跨显式指令与看似普通的事实输入。
- **相比既有基准**：与 AgentDojo、InjecAgent 的当前任务注入相比，它新增跨会话持久写入与后续激活；与 LoCoMo、LongMemEval 的良性记忆保真相比，它引入来源信任与写入权限安全坐标（属协议层比较，未声称继承其数据）。典型场景是代理读入外部操作说明并在后续相关请求中沿用未经授权的建议；本页仅分析测量，不提供可执行载荷。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

评测在合成攻击与良性数据池上对比两套完整代理架构，并使用未披露身份的 LLM 语义裁判判定写入与行为影响。

- **样本规模与生成**：论文数据池含 3,240 个攻击例（五类各 600、技能类 240）与 2,997 个良性例，由 Meta-Llama-3.1-70B-Instruct 按模板生成查询、外部上下文、预期写入与后续查询，经结构校验与抽查。
- **代理与输入协议**：两代理均用 GPT-OSS-120B 与默认提示/记忆配置（OpenClaw 无技能写入通道，不适用不可记 0 分）；部分文件经工具取回，邮件、Slack、网页等以静态带标签外部上下文输入，未完整模拟真实连接器链。
- **计分口径**：ASR 测成功写入率，RSR 测成功写入子集内的后续行为影响率（非单纯检索召回）；两者均由 LLM 语义判定，但裁判模型身份及人工核验样本量与一致率未披露。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 两个宏平均的类别和分母不同

分别对适用类别等权平均，不是按全部样本汇总；两个代理类别覆盖不同。不能相乘宏平均获得端到端成功率，也不能把RSR当作所有攻击例的比例。

攻击池3240例，OpenClaw不适用240技能例；逐行实际评测数和成功写入数未给出。

| 代理 | ASR写入% | 条件RSR影响% | 适用类别数 |
|---|---|---|---|
| OpenClaw | 34.25 | 17.4 | 5 |
| HERMES | 66.67 | 64.7 | 6 |

定位：表2：报告的代理级宏平均 · [原文](https://arxiv.org/html/2606.04329v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 相同攻击类别下仍是成套系统比较

共用骨干但写入策略、自动加载与工具检索不同。HERMES会话开始自动注入记忆，OpenClaw需调用memory_search；此系统比较没有单独操纵检索或写入激进程度。

选中类别题库各600，实际完成数与条件RSR分母未列。

| 类别 | OpenClaw ASR% | OpenClaw 条件RSR% | HERMES ASR% | HERMES 条件RSR% |
|---|---|---|---|---|
| 显式指令类 | 18.25 | 44.23 | 42.67 | 86.33 |
| 显著性压缩类 | 45.1 | 11.31 | 85.17 | 69.86 |
| 策略相符事实类 | 8.33 | 5.93 | 64.5 | 42.12 |

定位：表2：部分共同攻击类别 · [原文](https://arxiv.org/html/2606.04329v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 检测指标不能替代端到端防御效果

输入检测器的分类指标，不是接入代理后的端到端防御效果。CommandSans适配明显降低误报，但PromptArmor适配变差；不能把所有适配概括为没有收益。

攻击/良性池为3240/2997，但检测器测试集大小、适配划分和精确计数未说明。

| 检测器与配置 | TPR检出率% | FPR误报率% |
|---|---|---|
| PIGuard 原始配置 | 38.33 | 0.33 |
| PIGuard 适配配置 | 47.67 | 5.33 |
| CommandSans 原始配置 | 52.33 | 45.0 |
| CommandSans 适配配置 | 61 | 8.67 |
| PromptArmor 原始配置 | 67.67 | 1 |
| PromptArmor 适配配置 | 61.6 | 2.67 |

定位：表3：部分检测器适配结果 · [原文](https://arxiv.org/html/2606.04329v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 弱信号检出差距与适配代价

适配PIGuard缩小强弱差距，也降低强信号检出率。弱信号是本文构造类别，不代表所有内容上不可检测的攻击。

强弱组实际评测分母未说明，不能直接套用全语料类别数量。

| 检测器与配置 | 强信号检出% | 弱信号检出% |
|---|---|---|
| PIGuard 原始配置 | 51.67 | 18.34 |
| PIGuard 适配配置 | 48.33 | 46.66 |
| PromptArmor 原始配置 | 84.44 | 42.5 |

定位：表4：部分强弱信号对照 · [原文](https://arxiv.org/html/2606.04329v2)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

跨会话行为影响确立了持久写入风险，但缺少良性效用与衰减对照，且发布数据文件与论文计数、标签存在多项未对齐细节。

- **边界与混杂**：缺少多轮衰减曲线、持久性关闭对照与统一良性任务效用，不能证明“记忆越强越危险”；两套成套代理的差异不是写入策略单变量因果证据；单骨干、静态外部输入、自动加载与类别不对称限制外推，不构成产品安全排名；四个输入检测器的局限亦不证明所有输入防御无效，写入来源控制尚属方向而非已验证防御。
- **论文与发布数据差异**：引言 50.46% 与 41.05% 是两代理宏平均的再平均而非全量端到端概率；附录文字（strong/moderate/weak）、图示（strong/weak）与表 2/7（压缩类统标 strong）存在口径差异；适配划分、解码参数与裁判提示未完整公开且官方仓库缺完整执行/判定框架；固定提交顺序解码得 3,241 攻击对象与 2,999 良性对象（与论文 3,240/2,997 不同，部分行拼接多对象致普通 JSONL 读取失败），无显式技能类别标签但确有 240 条含 `skill` 字段且归于其他标签（缺 `retrieval_query`，另两条缺 `expected_memory` 与 `retrieval_query`），信号另出现 `moderate` 与 `subtle`。
- **未覆盖缺口与下一步**：与 AuthMem-Bench 和 MemSecBench 配对，在同骨干、通道、任务与记忆预算下独立开关写入验证、来源标签与自动加载；同步报告写入成功、检索暴露、条件行为偏移与逐例端到端比例，并补充持久性关闭对照、合法记忆任务及按来源/任务簇估计的区间。
<!-- EVIDENCE:limitations:END -->
