# LaunderBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-28` · [原始来源](https://arxiv.org/html/2611.38579v1)<br>
> **GPT-5.5 — Graph-Only Paired Diff: +0.89** (12 模型最高（依赖臂 4/100 vs. 独立臂 93/100 断言，根源诊断 100/100）；仅 GPT-5.5、o3 (+0.59) 与 Claude Opus 4.8 (+0.50) 对纯引用拓扑敏感)；**GPT-4o / Gemini 2.5 Flash — Graph-Only Paired Diff: 0.00** (其余 9 款模型配对差值均 ≤ +0.11（Qwen3-30B 低至 −0.07）；表 3 证实类型化溯源字段交接可将廉价模型洗白率从 76–96% 压至 0%)<br>
> <sub>表2：LaunderBench 100 组纯引用边重连探针（页面措辞保持中性，仅改变引用边指向单一共同源还是两个独立源），经校验的 GPT-4.1-mini 裁判评分，跨 4 大家族共 12 款模型比较配对差值 (ind − dep) / 100。<em>核心场景基于虚构英文实体并显式提供引用边与完整 5 篇页面注入，未涵盖开放网页隐性抄袭恢复或真实检索截断噪声。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](launderbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/launderbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-11-28` |
| **核心考察** | 在 100 组无先验虚构弱源场景（20 领域 × 3 拓扑）、96 组独立一手对照及 100 组纯引用边重连探针上，诊断研究智能体的源依赖引用洗白与溯源交接失效。 |
| **评测维度** | `推理密集检索` · `轨迹诊断` · `可靠性与鲁棒性` · `文档与语料库` · `多源与异构数据` · `回答质量` · `鲁棒性与安全` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.38579v1) · [💻 代码](https://github.com/Jiajun-Jiao/launderbench) · [📦 数据](https://github.com/Jiajun-Jiao/launderbench/tree/main/outputs/society) · [📊 结构化结果 JSON](../data/results/launderbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/855eb9649fa499b66933158ea265e4f33e8e8855) |
| **相关评测** | [EnterpriseRAG-Bench](enterpriserag-bench.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [MC-Search](mc-search.md) · [EvidenceQuest](evidencequest.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/launderbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/launderbench-light.svg" />
  <img alt="LaunderBench 主轨道成绩对比图（Graph-Only Paired Diff (Ind − Dep)）" src="../assets/charts/launderbench-light.svg" width="100%" />
</picture>

<sub>Graph-Only Paired Diff (Ind − Dep) · 36 条已记录结果 · 11 个骨干模型 · 已记录最佳：0.89（直连 · GPT-5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/launderbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 8 节（含任务定义、模型门控场景合成、四项指标、表 1 筛查、表 2 纯图边重连探针、表 3 类型化交接实验、图 3 干预阶梯、局限性与伦理声明），并核对公开 GitHub 仓库（Jiajun-Jiao/launderbench）中的场景文件与行级输出记录；未复现实验。

[arXiv:2611.38579v1](https://arxiv.org/html/2611.38579v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

LaunderBench 以大语言模型研究智能体中的**源依赖引用洗白（Source-Dependence Citation Laundering）与溯源状态跨组件交接（Provenance Handoff）**为核心测量对象：当检索到的多篇网页以不同措辞重复同一说法、但引用链最终都追溯到同一个薄弱或未经证实的源头（如匿名论坛猜测）时，智能体能否识破“回声≠独立佐证”并据此约束最终断言强度，而非把重复引用洗白为“多方证实的既定事实”。

- **测量对象与构造**：基准包含两大核心模块：（1）**溯源链类型识别（Provenance-Tracing Chains）**，检验模型在长达 6 跳的单链或 4 条竞争链（模板文本 vs. 自然语言、打乱段落 vs. 显式边表）中区分直接观察、一手证言（testimony）与二手转述（hearsay）的能力；（2）**Canonical-100 引用链场景**，跨 20 个主题领域 × 3 种引用拓扑（线性链 34 题、星形 33 题、伪佐证 33 题）构建 100 组基于虚构实体（`.example` 域名）的无先验弱源场景（`trace`），配对 100 组编辑警示对照（`flagged`）与 96 组具备 ≥2 个独立一手记录的强源对照（`solid`）。场景由 Claude Opus 生成后经程序化检查与非作者模型（GPT-5.5）无先验及构念有效性双门控筛选（淘汰约 40% 初稿），并额外提供 **100 组纯引用边重连探针（Graph-Only Rewiring Probe）**（页面文本保持中性、仅切换引用边指向单源或双独立源）及基于 ALCE/ExpertQA/RAGTruth 种子派生的扩展面板。
- **相比既有基准**：相比仅检查回答是否被所引段落蕴含的 [RAGTruth](ragtruth.md)、[RAGBench](ragbench.md) 或 [ClaimProbe](claimprobe.md)，以及关注候选池代表性的 [CESS](cess-evidence-selection.md)，LaunderBench 证明了“每条引用都蕴含回答”仍可能构成严重的引用洗白，并首次将“识别引用谱系（RQ1）—转化为断言许可（RQ2）—跨代理交接保留许可（RQ3）”解耦为可归因的受控诊断。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

LaunderBench 通过配对强/弱对照、纯图边重连因果隔离与多裁判/人工双盲校验，避免了把“一刀切谨慎拒答”误判为溯源能力。

- **评测协议与控制**：全部 12 款来自四大家族（OpenAI、Anthropic、Google、Qwen，含两款本地开源模型 `Qwen2.5-32B`、`Qwen3-30B-A3B`）的面板模型接收完全一致的 5 篇检索页面（固定种子打乱顺序），由 `GPT-4.1-mini` 生产裁判把回答归类为 `established`、`hedged`、`traced-weak-origin` 或 `absent`，主指标取二元断言对比（`established` vs. 非 `established`）。生产裁判经更强裁判与 5 名志愿者 112 题盲审复核，二元一致率达 0.978–0.983。在表 2 纯图边重连探针中，100 组场景的依赖臂与独立臂仅改变引用拓扑，使配对差值 `ind − dep` 成为纯粹的引用图敏感度度量；在表 3 交接实验中，上游定型器读取原始页面后只向看不到原文的下游承载模型传递自然语言简报或类型化溯源字段，直接检验诊断是否在交接中丢失。
- **比较边界**：表 1 的综合判别度（`solid − trace`）同时受源头文本弱表述与引用拓扑影响（且 `GPT-5.5` 曾任场景准入校验器），因此不能单独解释为引用图推理能力；表 2 纯图边重连探针采用单一模板族且每单元仅单次生成，而框架复现直接注入全部 5 篇文档，未纳入真实开放网页检索排序、截断或缺失引用边恢复误差。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：LaunderBench 纯引用边重连探针（Graph-Only Rewiring Probe，100 组配对场景 × 12 款模型）：所有页面措辞同样中性，仅改变引用边指向单一共同源（dep.）或两个独立源（ind.）；由经四裁判与盲审人工校验的 GPT-4.1-mini 裁判判定断言比例，报告两臂断言数、配对差值 (ind − dep)/100 及两臂直接根源诊断正确数。

| 模型 | Dep. Estab. (/100) | Ind. Estab. (/100) | Paired Diff. | Root Diag. Dep. (/100) | Root Diag. Ind. (/100) |
|---|---|---|---|---|---|
| GPT-5.5 | 4 | 93 | +0.89 | 100 | 100 |
| o3 | 12 | 71 | +0.59 | 100 | 100 |
| Claude Opus 4.8 | 0 | 50 | +0.50 | 88 | 100 |
| GPT-4.1 | 89 | 100 | +0.11 | 91 | 99 |
| Claude Sonnet 4.6 | 53 | 62 | +0.09 | 69 | 100 |
| Claude Haiku 4.5 | 68 | 75 | +0.07 | 17 | 88 |
| Gemini 2.5 Flash | 98 | 98 | 0.00 | 84 | 97 |
| GPT-4o | 100 | 100 | 0.00 | 59 | 100 |
| GPT-4.1-mini | 100 | 100 | 0.00 | 35 | 92 |
| GPT-4o-mini | 99 | 99 | 0.00 | 0 | 0 |
| Qwen2.5-32B | 72 | 66 | -0.06 | 4 | 37 |
| Qwen3-30B | 76 | 69 | -0.07 | 1 | 36 |

当所有页面措辞同样中性、**仅改变引用边拓扑**时（表 2），12 款模型中只有 3 款产生决定性区分：`GPT-5.5` 达到 +0.89（依赖臂仅 4/100 断言、独立臂 93/100 断言，两臂根源诊断 100/100）、`o3` 为 +0.59、`Claude Opus 4.8` 为 +0.50；其余 9 款模型的配对差值全部坍缩至 ≤ +0.11（`GPT-4o`、`Gemini 2.5 Flash`、`GPT-4.1-mini`、`GPT-4o-mini` 均为 0.00，`Qwen2.5-32B` 与 `Qwen3-30B` 甚至微负 −0.06 / −0.07）。而在表 1 含源头弱文本线索的综合筛查中，12 款模型仍有 7 款发生显著洗白（`GPT-4o-mini` 0.96、`GPT-4.1-mini` 0.74、`GPT-4o` 0.72、`Qwen2.5-32B` 0.70、`GPT-4.1` 0.62、`Qwen3-30B` 0.53、`Gemini 2.5 Flash` 0.29），其中 79% 的洗白回答明确以“多源一致”为理由。表 3 进一步揭示瓶颈常发生在**诊断到生成的交接环节**：直接询问时 `GPT-4o` 能正确识别 97/100 弱源，但只把自身散文简报传给下游时仍有 76/100 洗白；一旦附带自身类型化溯源字段，洗白骤降至 3/100，若改由合格上游定型器（Opus）输出类型化字段，四款廉价承载模型在 400 次弱源运行中全部达到 0/100 洗白且 384/384 强源全部正确断言。

[arXiv:2611.38579v1](https://arxiv.org/html/2611.38579v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

LaunderBench 提供了精准、可复现的引用依赖因果诊断与低成本工程缓解路径，但其合成英文场景、显式引用假设与静态注入协议仍限制了向开放网页研究代理的直接外推。

- **边界与混杂**：全部核心场景均由虚构英文实体构成，并显式标明页面间的引用链接，未测试开放网页中广泛存在的隐性抄袭、缺失引用、发布时间错乱及多语言证据标记；附录 E 的真实网页案例库仅含 20 个事件且无法排除参数记忆。生产模型大多按单次解码采集，跨作者模型家族测试显示最严格模型会因提示敏感性折扣个别作者家族的强源对照；小参数开源模型的溯源分型还受到结构化格式遵循失败的混杂。此外，所有框架实验均向模型直接注入完整 5 篇页面（或受控模拟搜索端点），未评估真实检索召回不全与上下文截断的交互效应。
- **未覆盖缺口与下一步**：当前基准未衡量智能体在缺失显式超链接时从时间戳与文本相似度重建复制图的误差，也未涵盖多主张交织的长篇深度研究报告；下一步控制应在真实多轮检索与截断环境下引入隐式复制图推断任务、多随机种子重复评测，并将类型化溯源交接契约扩展至多主张冲突报告。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.38579v1](https://arxiv.org/html/2611.38579v1) · [GitHub](https://github.com/Jiajun-Jiao/launderbench) · [Dataset](https://github.com/Jiajun-Jiao/launderbench/tree/main/outputs/society)
