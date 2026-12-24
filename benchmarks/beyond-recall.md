# Beyond Recall

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-11` · [原始来源](https://arxiv.org/html/2612.18117v1)<br>
> **MuRAG · Qwen3.5-9B — Strict Accuracy (%): 45.6%** (9 套配置最高（CESA@10 73.21%，条件准确率 52.21%）)；**Mem0-A · Qwen3.5-9B — Strict Accuracy (%): 39.9%** (显式记忆框架最高（Full-MM 41.5%，A-Mem 38.7%）)<br>
> <sub>表2：Beyond Recall 全集 1,269 题（固定 Qwen3.5-9B 回答器、Qwen3.5-35B-A3B 提取与描述缓存、Qwen3.5-122B-A10B 裁判），严格微平均准确率（%）。<em>主表锁定 Qwen3.5-9B 中等回答骨干且原子任务注入 LoCoMo/MMDU 载体对话；Mem0 与 MIRIX 的完整获取率为会话级代理估计。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](beyond-recall.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/beyond-recall.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-11` |
| **核心考察** | 跨图像、图表、多页 PDF 与视频的细粒度多模态长期代理记忆基准，覆盖 1,163 条轨迹、23,775 段会话与 1,269 道问答共 11 项检索、推理与管理任务，揭示完整证据获取率 70.0% 但条件回答准确率仅 40.7%。 |
| **评测维度** | `长期召回` · `状态更新` · `多模态记忆` · `生命周期完整性` · `对话与长期历史` · `文档与语料库` · `多源与异构数据` · `回答质量` · `检索质量` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.18117v1) · [💻 代码](https://github.com/Moritze-Chenyu/BeyondRecall) · [📦 数据](https://huggingface.co/datasets/Moritze-Chenyu/BeyondRecall) · [🌐 项目](https://beyond-recall.github.io/) · [📊 结构化结果 JSON](../data/results/beyond-recall.json) · [📚 引用 0](https://www.semanticscholar.org/paper/0e6287190e15a2a18d1f213770f385fcea38ea6c) |
| **相关评测** | [HEAMS](heams.md) · [WorldMemArena](worldmemarena.md) · [OmniMemBench](omnimembench.md) · [LifeTrail](lifetrail.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/beyond-recall-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/beyond-recall-light.svg" />
  <img alt="Beyond Recall 主轨道成绩对比图（Strict Accuracy (%)）" src="../assets/charts/beyond-recall-light.svg" width="100%" />
</picture>

<sub>Strict Accuracy (%) · 13 条已记录结果 · 3 个骨干模型 · 已记录最佳：45.6%（MuRAG / Qwen3.5-9B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/beyond-recall.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部正文（Introduction、Related Work、Beyond Recall、Experimental Setup、Results and Analysis、Conclusion）及附录 A–J（含数据集规模表 A3、任务与维度分布表 A4、模态分布表 A5、模型配置表 A6、主结果表 2/A8、证据获取与条件准确率表 3、分模态表 4、渐进证据与 Oracle 对照表 5、多骨干稳健性表 A9 及盲评人工审计表 A23），并核验项目主页、GitHub 与 HuggingFace 数据集页面在线可访问；未独立复现实验。

[arXiv:2612.18117v1](https://arxiv.org/html/2612.18117v1) · [Project page](https://beyond-recall.github.io/) · [Official GitHub](https://github.com/Moritze-Chenyu/BeyondRecall) · [HuggingFace Dataset](https://huggingface.co/datasets/Moritze-Chenyu/BeyondRecall)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

Beyond Recall 以**跨会话、异构多模态长期代理记忆的细粒度检索、推理与管理能力**为测量对象，系统检验代理记忆系统在面对分散于多个历史时间戳会话中的图像、图表、多页 PDF 文档与视频证据时，能否做到“不仅找得到，而且用得对、能跨模态推理并正确维护记忆状态”。

- **三维十一任务体系与专家重建管线**：全集包含 **1,163 条长期对话轨迹、1,269 道问答、23,775 段带时间戳会话与 345,738 轮对话**（平均每轨迹 20.44 段会话、297.28 轮、10.4K 词元），底层真实多模态素材涵盖 **1,865 张独立图像、85 份多页 PDF 与 314 段视频（总计 7.52 小时）**（表 A3–A5，主证据桶含图像 828 题、视频 240 题、图表 70 题、PDF 55 题及文本/缺失对照 76 题）。评测划分为三大能力维度共 11 项细粒度任务：**记忆检索（493 题）**含属性状态检索（PSR）、高密度信息抽取（HDE）、跨模态语义匹配（CMM）、时间锚定（TA）；**记忆推理（370 题）**含时序逻辑与状态演化（TSE）、因果与意图推理（CII）、跨模态关系推理（CMR）；**记忆管理（406 题）**含长期语义摘要（LTMS）、冲突检测（CD）、拒绝作答（RA）与记忆更新（MU）。构造采用“专家定义边界与收集真实素材 -> 模型生成高阶剧情梗概 -> 丢弃模型草稿由人工专家从零重建细粒度记忆片段、时间戳、最小充分证据集与问答 -> 注入 LoCoMo/MMDU 载体对话作为干扰上下文 -> 媒体遮蔽人工核查”的人机协同闭环，使纯问题（6.15%）与纯文本（24.51%）基线远低于多模态输入（表 5）。
- **相比既有基准**：相比以文本对话为主的 [LoCoMo](locomo.md)、[LongMemEval](longmemeval.md) 与 [MemoryAgentBench](memoryagentbench.md)，以及仅覆盖单一图像模态的 [Mem-Gallery](mem-gallery.md) 和 [MEMLENS](memlens.md)，Beyond Recall 首次在统一时间轴多会话框架内整合自然图像、图表、多页 PDF 与长视频四类异构媒体，并同时记录端到端严格准确率、任意命中率（Any-Hit@10）、完整证据获取率（CESA@10）与完整获取条件下的回答准确率（Acc.|complete），直接把“检索遗漏”与“检索后多模态利用失败”拆解开来。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Beyond Recall 在统一端到端协议下同步比较三类范式共九套配置，并通过固定回答骨干、共享描述缓存与证据溯源追踪控制主要混杂变量。

- **统一骨干与三类配置**：九套配置涵盖全上下文基线（`Full-MM` 原生多模态、`Full-Cap` 描述文本）、检索增强基线（`RAG-D` BGE-small 稠密检索、`RAG-H` BGE+BM25 RRF 混合检索、`MuRAG` 文本 BGE + `Qwen3-VL-Embedding-8B` 视觉双路 RRF 检索）及显式代理记忆系统（`Mem0-A` 非图旧版、`Mem0-O` 新版、`A-Mem`、`MIRIX`）。主表（表 2）统一锁定 `Qwen3.5-9B`（温度 0、关闭显式思考）作最终回答、`Qwen3.5-35B-A3B` 作跨系统记忆提取/演进与图像/PDF/视频共享描述缓存、`Qwen3.5-122B-A10B` 作温度零统一语义裁判（150 题四位评审员人工效度核验），并固定 `K=10` 检索上限、对多题轨迹恢复写入后快照避免答案泄漏、所有解析或 API 失败均计入严格分母。
- **反证与骨干稳健性对照**：表 5 对比 Question-Only（6.15%）、Text-Only（24.51%）、Full-Context（37.04%–41.53%）与 Evidence-Only Oracle（60.22%–61.35%），验证多模态证据确属解题必需；附录表 A9 冻结同一检索/记忆输出仅替换回答骨干（`Qwen3.5-4B/9B/27B/35B-A3B`），显示 `Qwen3.5-27B` 虽将三法均值从 38.61% 提至 49.38%，但显式记忆压缩带来的上限约束依然显著（Mem0-A 仅升 4.26 个百分点，而 RAG-D 升 15.91 个百分点）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：Beyond Recall 主数据集全集（1,163 条多会话轨迹、1,269 道问答、23,775 段带时间戳会话，平均 10.4K 词元；覆盖 1,865 张图像、85 份多页 PDF 与 314 段视频），统一采用 Qwen3.5-9B 回答模型、Qwen3.5-35B-A3B 记忆提取与描述缓存、Qwen3.5-122B-A10B 温度零裁判，报告三次独立运行的严格微平均准确率（%）。

| 方法 | Retrieval (%) | Reasoning (%) | Management (%) | All (%) | Complete Access (%) | Acc. \| complete (%) |
|---|---|---|---|---|---|---|
| MuRAG | 52.7 | 41.4 | 40.9 | 45.6 | 73.21 | 52.21 |
| Full-MM | 39.4 | 34.3 | 50.7 | 41.5 | 98.55 | 41.11 |
| Mem0-A | 44.6 | 34.1 | 39.7 | 39.9 | 79.83 | 43.73 |
| A-Mem | 46.5 | 28.6 | 38.4 | 38.7 | 90.70 | 35.62 |
| Full-Cap | 40.2 | 26.8 | 42.6 | 37.0 | 100.00 | 37.04 |
| Mem0-O | 42.4 | 28.1 | 38.2 | 36.9 | 68.87 | 41.99 |
| RAG-D | 44.8 | 23.8 | 31.5 | 34.4 | 89.36 | 36.86 |
| MIRIX | 34.7 | 21.9 | 33.3 | 30.5 | 15.26 | 38.95 |
| RAG-H | 38.7 | 16.2 | 32.5 | 30.2 | 72.89 | 35.46 |

九套受测方法均未突破 **50%** 严格准确率，处于明显未饱和前沿：综合最佳的跨模态双路检索 `MuRAG` 仅达 **45.6%**，原生多模态全上下文 `Full-MM` 为 **41.5%**，显式记忆框架中最高的 `Mem0-A` 与 `A-Mem` 分别仅 **39.9%** 与 **38.7%**，而专面向多模态的 `MIRIX` 跌至 **30.5%**。更关键的是表 3 揭示的“找得到却用不对”剪刀差：七套检索与显式记忆系统平均任意命中率达 89.45%、完整证据获取率（CESA@10）达 **70.02%**，但在已拿齐全部证据的样本上条件准确率平均仅 **40.69%**（例如 `A-Mem` 完整获取率高达 90.70%，条件准确率却仅 35.62%）。分能力与分模态拆解（表 2、表 4）同样表明不存在全能方法：`Full-MM` 在记忆管理（50.7%，尤其拒答 RA 63.9%）领先，`A-Mem` 与 `RAG-D` 在依赖高密度文字转录的图表（82.9%、80.0%）与 PDF（36.4%、30.9%）表现较好，而原生多模态方案在视频（`MuRAG` 33.8%、`Full-MM` 32.5%）与跨会话推理（均值 32.52% 对比纯描述 26.29%）优势明显。

[arXiv:2612.18117v1](https://arxiv.org/html/2612.18117v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

Beyond Recall 首次把图像、图表、PDF 与视频纳入统一多会话长期记忆细粒度评测，并建立了可审计的证据获取溯源，但注入式载体语料、单一主表回答骨干与单模态代理口径仍界定了其结论边界。

- **边界与混杂**：原子任务注入自 LoCoMo/MMDU 改编的载体对话，盲评人工检验（表 A23）显示评审员对“注入 vs 纯人工编写”轨迹的识别平衡准确率达 61.33%，且连贯性与时间一致性略低（-0.25 至 -0.40 分，5 分制）；主表固定中等规模 `Qwen3.5-9B` 回答器，附录 F.3 的 550 题子集显示更强前沿服务（`gpt-6.1-sol`、`claude-opus-5-5` 等）可显著抬高单项分数，因此主表低分反映的是受控中小骨干与记忆架构的耦合表现；`Mem0` 与 `MIRIX` 缺少精确轮次级溯源接口，其表 3 的完整获取率为会话级代理估计；PDF 评测受渲染与负载上限影响（22 例长文档 Oracle 缺原生全页对照），且描述型系统的表现高度受限于单一 `Qwen3.5-35B-A3B` 缓存质量。
- **未覆盖缺口与下一步**：全集仅覆盖英文静态对话回放，未涵盖多语种、纯音频/实时传感器流、交互式网页/3D 环境，也未评测写入/检索延迟、存储开销、主动澄清追问以及用户触发的跨模态遗忘删除验证；下一步控制应在全量 1,269 题上扩展前沿多模态骨干的成本-准确率帕累托对比，并引入反事实视觉证据扰动以直接验证模型是否真正依据检索到的媒体作答而非依赖语言先验。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.18117v1](https://arxiv.org/html/2612.18117v1) · [Project](https://beyond-recall.github.io/) · [GitHub](https://github.com/Moritze-Chenyu/BeyondRecall) · [HuggingFace](https://huggingface.co/datasets/Moritze-Chenyu/BeyondRecall)
