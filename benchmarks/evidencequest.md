# EvidenceQuest

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-10` · [原始来源](https://arxiv.org/html/2612.16826v1)<br>
> **smolagents local snapshot · Qwen3.8-27B — Answer Accuracy (%): 99.2%** (开源并列榜首（Pass^3 99.2%，闭卷 0.0%）)；**smolagents local snapshot · DeepSeek-V4.1-Flash — Answer Accuracy (%): 99.2%** (API 并列榜首（Pass^3 97.5%，闭卷 0.8%）)<br>
> <sub>表2：EvidenceQuest 120 题 × 3 次尝试（8,977 条目离线冻结快照，smolagents 20 步框架，确定性数值评分器），共 26 个模型。<em>前沿模型已达 99.2% 饱和，题目限于 120 道巴西葡语数值题与单一 smolagents 脚手架，但对中小模型及在线/离线环境混杂具有强诊断价值。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](evidencequest.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/evidencequest.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-10` |
| **核心考察** | 以 120 道巴西葡萄牙语多跳证据编织数值题、8,977 条目 7 工具离线冻结快照与经人工审计（99.0% 一致）的无 LLM 裁判确定性评分器，系统实现可重放的网络检索智能体评测。 |
| **评测维度** | `推理密集检索` · `迭代式搜索` · `语料状态与反馈` · `可靠性与鲁棒性` · `网页与实时搜索` · `多源与异构数据` · `回答质量` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.16826v1) · [💻 代码](https://github.com/Polygl0t/EvidenceQuest) · [📦 数据](https://huggingface.co/datasets/Polygl0t/EvidenceQuest) · [📊 结构化结果 JSON](../data/results/evidencequest.json) · [📚 引用 0](https://www.semanticscholar.org/paper/a7e38153eb66b73c4cde5e7ae528525c7408425c) |
| **相关评测** | [MERRIN](merrin.md) · [GISA](gisa.md) · [MC-Search](mc-search.md) · [DeepResearch Bench II](deepresearch-bench-ii.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/evidencequest-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/evidencequest-light.svg" />
  <img alt="EvidenceQuest 主轨道成绩对比图（Answer Accuracy (%)）" src="../assets/charts/evidencequest-light.svg" width="100%" />
</picture>

<sub>Answer Accuracy (%) · 52 条已记录结果 · 12 个骨干模型 · 已记录最佳：99.2%（smolagents local snapshot / DeepSeek-V4.1-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/evidencequest.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 5 节、局限性与伦理声明及附录关键评测细节（含四项基准评估准则、16 个既有基准对比表 1、任务编织构造、300 题人工评分器审计与 350 例合成探测、8,977 条目离线快照协议、26 模型主表 2、13 模型闭卷探测、10 模型在线对离线对比及 13 组推理开关消融），并核验官方 GitHub 代码库与 Hugging Face 数据集在线可访问；未独立复现实验。

[arXiv:2612.16826v1](https://arxiv.org/html/2612.16826v1) · [Official code & snapshot harness](https://github.com/Polygl0t/EvidenceQuest) · [Official HF dataset](https://huggingface.co/datasets/Polygl0t/EvidenceQuest)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

EvidenceQuest 以**可完全复现、能力隔离且确定性评分的网络证据检索智能体（Web-Search Evidence-Weaving Agents）**为测量对象，系统性回应开放网络代理评测中长期混杂的四类噪声：参数记忆泄露、不可检验的 LLM 裁判偏差、未验证的评分器误差以及实时搜索接口故障。

- **测量对象与任务编织（Task Weaving）**：基准包含 **120 道巴西葡萄牙语（pt-BR）多跳检索与数值综合题**，全部基于四类公开持久数据源构建：巴西国家统计局 IBGE（占来源条目 62%）、葡语维基百科（30%）、Crossref（8%）与 arXiv（<1%）。每道题遵循“证据先行、链式依赖、溯源随行（每题 2–8 条不可见来源跳链）”三项不变式，涵盖六大家族——三类单值实体定位（人物出生地 A、地标所属市镇 B、统计表排名首位 C）与三类跨页数值运算表达式（人口与面积 D、文献计量字段 E、市镇 GDP 组成 F）。所有候选任务均先经前沿模型（DeepSeek-V4.1-Flash）闭卷探测至少两次，只要闭卷答对一次即剔除并按 12 条防记忆改写规则重建；最终输出强制为单一整型或浮点数值，由纯函数类型化确定性评分器按 pt-BR 数字规范解析判分（禁止子串匹配、拒绝多独立数字输出），彻底去除 LLM 裁判依赖。
- **相比既有基准**：原文表 1 将 EvidenceQuest 与 [GAIA](gaia.md)、[BrowseComp](browsecomp.md)、[EvoBrowseComp](evobrowsecomp.md)、[DeepResearch Bench](deepresearch-bench.md)、[DeepResearch Bench II](deepresearch-bench-ii.md)、[CompareDR](comparedr.md) 等 16 个代表性代理基准按四准则逐一对照：先前基准普遍依赖实时搜索接口与 LLM 裁判且极少报告评分器误判率；即便采用固定语料的 [BrowseComp-Plus](browsecomp-plus.md) 也主要冻结文本检索语料而非整条多工具链。EvidenceQuest 将冻结范围扩展至**全部 7 项检索工具（搜索、网页抓取、维基、arXiv、Crossref 与两项 IBGE 结构化 API）**的 8,977 条目本地模拟服务器，并同时完成评分器双人盲审与合成压力测试。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

EvidenceQuest 在同一代码行动框架、同一冻结快照与统一确定性评分器下完成 26 个模型的 3 次重复运行，并围绕闭卷泄露、在线对离线归因以及推理模式开关设计了四组严格配对实验。

- **评测协议与控制**：全部 26 个模型（21 个 `0.5B–35B` 开源模型含 5 个葡语微调系列，加 5 个商业 API 模型）统一运行于 `smolagents` 代码行动代理框架（每步输出思考与 Python 代码块，在沙箱中调用 `web_search`、`visit_webpage`、`wikipedia_search`、`arxiv_search`、`crossref_search`、`ibge_municipios`、`ibge_dados` 及 3 项存储读取工具；上限 20 步并含规划步与最旧消息外溢记忆文件机制）。离线快照（`8,977` 条目，含全部真值源、每源 `5–10` 条近邻干扰项及 5,570 个市镇完整 IBGE 表）以固定分词 BM25 和精确 URL/DOI 查找响应完全一致的工具接口，使 10 个开源模型在 85%–100% 题目上逐字复现完全相同的工具轨迹（`Qwen3.8-27B` 与 `Qwen3.5-4B` 达 `120/120` 精确重放）。
- **评分器审计与配对消融**：300 份抽样回答的双人独立盲审显示评分器判准率达 **99.0%**（297/300，95% Wilson 区间 `0.971–0.997`，审核者间 Gwet AC1 = `0.997`，误拒率 `0/150`）；350 例合成探测验证两种数值类型敏感度 `0.94`、特异度 `0.98`。13 个模型闭卷探测（仅留 Python 沙箱）汇总准确率仅 **2.7%**（42/1,560，最高 `GPT-6.1-Sol` 13.3%，8 个模型 0%），且暴露出 `52%` 缺失证据作答在声明“无法访问”后仍有 `67%` 编造数值提交、部分模型甚至尝试逃逸沙箱直连网络。10 个模型的在线对离线配对实验表明两环境相关系数达 `r = 0.99`（健康在线运行与离线完全一致，均为 `56.8%`），但 10 次在线运行中有 5 次遭遇检索降级（1,097 次超时、1,015 次空结果及 1 次 94% 返回无关页面的静默故障），单模型最高损失 **15.0 个百分点**。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：EvidenceQuest 离线冻结快照环境（8,977 条目，2026-11-06 构建），120 道巴西葡萄牙语多跳证据编织题 × 3 次尝试（共 9,360 次运行），统一 smolagents 代码行动代理（20 步上限、含规划步与 7 项检索工具）与无 LLM 裁判的类型化确定性数值评分器；下表摘录横跨全部 6 个自助法能力梯队的 14 个代表模型（全部 26 模型完整记录于结构化结果 JSON），指标单位均为 %。

| 模型 | Acc. (%) | P@3 (%) | P^3 (%) | CB (%) |
|---|---|---|---|---|
| DeepSeek-V4.1-Flash | 99.2 | 100.0 | 97.5 | 0.8 |
| Qwen3.8-27B | 99.2 | 99.2 | 99.2 | 0.0 |
| GLM-5.3-Flash | 97.2 | 100.0 | 92.5 | — |
| GPT-6-Luna | 94.7 | 100.0 | 85.0 | 12.5 |
| Qwen3.6-35B-A3B | 94.2 | 94.2 | 94.2 | 0.0 |
| Mistral-Small-1126 | 81.4 | 90.8 | 68.3 | 0.0 |
| Qwen3.5-4B | 78.3 | 78.3 | 78.3 | 0.0 |
| Tucano3-35B-A3B-Think | 76.7 | 77.5 | 75.8 | — |
| S5-Nano | 75.0 | 76.7 | 74.2 | — |
| Tucano3-35B-A3B-Instruct | 67.5 | 68.3 | 66.7 | — |
| GPT-5.4-Nano | 53.6 | 86.7 | 22.5 | 0.0 |
| LFM2.5-24B-A2B | 48.6 | 49.2 | 48.3 | 0.0 |
| Qwen3-4B | 33.6 | 38.3 | 28.3 | 0.0 |
| Gemma-3-Gaia-PT-BR-4B | 0.0 | 0.0 | 0.0 | — |

表 2 覆盖全部 26 个模型从 `0.0%` 到 `99.2%` 的完整能力谱系，配对自助法在 95% 置信水平下可区分 325 组模型对中的 293 组（90%），划分出 6 个清晰梯队：（1）顶级开源 27B 模型 `Qwen3.8-27B`（`99.2%`，`P^3 = 99.2%`）与最强商业 API `DeepSeek-V4.1-Flash`（`99.2%`，`P^3 = 97.5%`）打平且均已触及顶部天花板；（2）单次均值会掩盖严重稳定性差异，例如 `GPT-5.4-Nano` 的 `P@3` 高达 `86.7%` 而三次全对 `P^3` 骤降至 `22.5%`；（3）同等 4B 规模下多语言通用模型 `Qwen3.5-4B`（`78.3%`）大幅领先多数葡语专门微调模型（`lumi-4B` `15.8%`、`Gemma-3-Gaia-PT-BR-4B` `0.0%`），表明仅做语言适配不能自然涌现工具代理能力；（4）13 组推理开关配对消融（§4.4）显示开启推理反而使混合模型总体准确率从 `47.1%` 降至 `39.8%`（`-7.3` 个百分点，`p < 10⁻⁸`），原因是推理消耗单步预算导致无可执行代码块中断且总耗时增至 6.4 倍（40→256 小时）、输出词元增至 7 倍。

[arXiv:2612.16826v1](https://arxiv.org/html/2612.16826v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

EvidenceQuest 示范了“闭卷防泄露 + 冻结全工具快照 + 经审计确定性评分器”的严谨评测范式，但前沿饱和、单一数值题型与窄语料范围显著限定了其对顶级模型的持续区分力。

- **边界与混杂**：已有 5 个模型超过 `94%` 且 2 个达到 `99.2%`，在前沿区间明显饱和，主要剩余分辨率集中在中小尺寸与非英语开源代理；全部 120 题均为巴西葡萄牙语且以 IBGE 市镇统计为主（单次运行在 50% 处的置信区间宽约 `±9` 个百分点），答案仅限整数或浮点数，不覆盖实体列表或长文报告综合；离线封闭世界虽消除实时 API 故障，却略微偏好主动调用结构化专用工具而非开放搜索片段的模型，且无法检验现实搜索失败重试韧性；闭卷探测在末轮难题改写前完成，未能按相同预算重测最终版任务文件；全部主实验仅使用 `smolagents` 单一代码代理脚手架与 20 步上限，推理开关结论主要来自中小开源模型，未必外推至支持可调思考档位的前沿推理模型。
- **未覆盖缺口与下一步**：当前基准尚未涵盖跨语言/多领域更深跳链的未饱和高难集合、带结构化规范答案的非数值证据合成，以及多代理脚手架对照；下一步控制应基于其任务编织流水线构建更高跳数与多操作数表达式的 v2 未饱和集，扩展至多语言开放公共数据集，并在同等工具成本下对比代码代理与 JSON 函数调用代理。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16826v1](https://arxiv.org/html/2612.16826v1) · [GitHub](https://github.com/Polygl0t/EvidenceQuest) · [Hugging Face](https://huggingface.co/datasets/Polygl0t/EvidenceQuest)
