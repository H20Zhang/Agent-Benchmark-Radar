# MI-MMSearch

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-10` · [原始来源](https://arxiv.org/html/2612.17347v1)<br>
> **ReAct 6-tool agent · Gemini-3-Flash-Preview — Overall Accuracy (%): 72.27%** (15 个模型最佳（3 图 67.01%，人类参考 83.19%）)；**ReAct 6-tool agent · Claude-4.7-Opus — Overall Accuracy (%): 69.61%** (次席专有模型（3 图 63.91%；开源最佳 Vision-DeepResearch-8B 仅 14.74%）)<br>
> <sub>表2：MI-MMSearch 全部 339 题（1 图 98、2 图 144、3 图 97）统一 6 工具 ReAct 代理框架（50 轮、SQLite 缓存、gpt-4o-1120 语义裁判）。<em>依赖实时商业 Serper/Jina 检索与单一 gpt-4o-1120 语义裁判，英文百科实体占比高且截至 2026-12-14 公开数据集尚未开放匿名下载。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mi-mmsearch.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mi-mmsearch.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-10` |
| **核心考察** | 以 339 道人工复核的 1/2/3 图视觉中心多跳搜索题，系统评测多模态搜索智能体的跨图视觉锚定、分布式证据聚合与图文交替工具检索能力。 |
| **评测维度** | `推理密集检索` · `迭代式搜索` · `多模态检索` · `网页与实时搜索` · `多源与异构数据` · `回答质量` · `检索质量` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.17347v1) · [📊 结构化结果 JSON](../data/results/mi-mmsearch.json) · [📚 引用 0](https://www.semanticscholar.org/paper/0c663cd932df58df3c0e703a267124720f05f7e6) |
| **相关评测** | [MC-Search](mc-search.md) · [MERRIN](merrin.md) · [CruxSearch](cruxsearch.md) · [GeoSeek](geoseek.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mi-mmsearch-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mi-mmsearch-light.svg" />
  <img alt="MI-MMSearch 主轨道成绩对比图（Overall Accuracy (%)）" src="../assets/charts/mi-mmsearch-light.svg" width="100%" />
</picture>

<sub>Overall Accuracy (%) · 30 条已记录结果 · 9 个骨干模型 · 已记录最佳：72.27%（ReAct 6-tool agent / Gemini 3 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mi-mmsearch.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 4 节与附录 A–G 关键评测细节（含三阶段 MasterGraph 构造、视觉优先重写与四级防泄露验证、主表 2 直接推理与代理推理对比、图 3 图像基数回归与失效分解、表 3 留一图消融、工具交替调用消融、附录 B 统计、附录 D 代理框架与缓存协议以及附录 E.1 人类基线）；核验截至 2026-12-14 官方公开数据集尚未开放匿名下载，未独立复现实验。

[arXiv:2612.17347v1](https://arxiv.org/html/2612.17347v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

MI-MMSearch 以**多图视觉中心型多模态智能体搜索（Multi-Image Vision-Centric Multimodal Agentic Search）**为测量对象，专门考察多模态大语言模型（MLLM）在必须联合解析多张互不冗余的实景图像、并交替调用反向识图与网页检索工具时的跨图证据聚合与多跳推理能力。

- **测量对象与三阶段构造**：全集共 **339 道**人工复核问答，按输入图像基数划分为 **1 图（98 题，28.9%）**、**2 图（144 题，42.5%）**与 **3 图（97 题，28.6%）**，多图题目占比 **71.1%**，覆盖地理与地点（36.9%）、文化与参考著作（24.8%）、政府与公民史（21.5%）、自然史与科学（9.7%）及体育（7.1%）五大领域 14 个子主题。构造流水线包含：（1）对本地 Wikidata 快照执行视觉锚定度与图丰富度打分并筛选种子实体；（2）围绕种子融合 Wikidata 关系、Wikipedia 超链接与 LLM 关系补全构建**拓扑增强主图（MasterGraph）**，再按链状、星状、收敛三角等子图拓扑生成多约束题干；（3）采用带 `text_search`/`web_visit` 工具的 ReAct **视觉优先重写**彻底剥离文本实体泄露，强制每张图像对应唯一真实实体且缺一不可、答案须在末图实体外再延伸 1–2 跳网络检索，随后依次通过规则实体名过滤、LLM 隐式泄露审计、唯一答案检验、无检索闭卷难度与可验证性双检以及人工复核。
- **相比既有基准**：相比仅依赖单图实体识别后即退化为纯文本检索的早期基准（InfoSeek、E-VQA、MMSearch、BrowseComp-VL、VDR-Bench），以及仅含少量多图子集且未强制跨图约束的 MMSearch-Plus（28.6% 多图）和 MM-BrowseComp（3.6% 多图），亦或侧重实时卫星影像因果定位的 [GeoSeek](geoseek.md) 与网页视觉证据采集的 [InSite-Bench](insite-bench.md)，MI-MMSearch 在统一基准内按 1/2/3 图受控递增图像基数，并通过配对工具顺序干预和留一图消融验证“多图联合约束”与“图文交替工具调用”均为解题刚需。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

MI-MMSearch 在同一工具栈、同一提示模板与检索缓存下对比专有前沿 MLLM、开源 Qwen3-VL 推理/指令模型及四套专有训练的多模态深度搜索智能体，并同步开展闭卷直推、留一图与工具交替受控实验。

- **评测协议与控制**：所有 15 个模型同时在**直接推理（Direct Inference，无工具）**与**代理推理（Agent Inference）**下评测。代理框架为统一 ReAct 原生函数调用循环（最多 `T=50` 轮，`temperature=0.6`，单轮最长 16,384 词元，检测重复调用与空操作并在两次违规后收回工具强制收束），统一配备 6 项工具：`text_search`（Serper Google Search，每次 1–3 条查询各返 10 条）、`image_search`（Serper Lens 前 5 匹配并经 Serper Scrape 摘要）、`crop_and_search`、`image_zoom_in`（归一化 `[0,1000]` 裁剪框，禁用全图空操作）、`web_visit`（Serper Scrape/Jina AI 抓取并按 `goal` 摘要）与受限 `python_code` 沙箱。所有网页与识图结果写入本地 SQLite 缓存以控制实时网络波动；最终自由长文本回答（均长 2,263 字符，剥离 `<think>` 后）统一由 `gpt-4o-1120`（`temperature=0`）按语义等价判定 `[CORRECT]`。
- **受控机制核验**：除全量主表外，作者用控制题目闭卷难度与模型固定效应的聚类自助法逻辑回归证实：3 图题正确率优势比降至 **OR = 0.53**（95% CI `0.38–0.78`，即排除题干固有难度后正确几率仍下降 47%）。留一图消融（表 3，Claude-4.6-Sonnet）显示遮蔽任意单张图均导致 3 图题暴跌 **29.21–35.21** 个百分点、2 图题暴跌 **36.13–39.43** 个百分点（McNemar 精确检验 `p ≤ 3.2×10⁻⁴`）；禁止在首次网页搜索后再调用图像工具使 `Qwen3-VL-30B-A3B-Instruct` 整体准确率从 `14.45%` 降至 `9.97%`（`-4.48` 个百分点，`p = 0.015`，在发生交替调用的 128 题上差距达 `+8.6` 个百分点）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2与表E.1：MI-MMSearch 全部 339 道人工复核多图搜索题（1 图 98 题、2 图 144 题、3 图 97 题），15 个多模态模型与搜索智能体共享同一 ReAct 代理框架（6 项工具：text_search、image_search、crop_and_search、image_zoom_in、web_visit、python_code；最多 50 轮、temperature=0.6、SQLite 检索缓存），以 gpt-4o-1120（temperature=0）判定语义等价准确率（%）；表末附附录 E.1 人类参考表现（2,135 次工具调用）。

| 模型 / 智能体 | Agent 总准确率 (%) | 1-Image (98) | 2-Image (144) | 3-Image (97) | Direct 总准确率 (%) |
|---|---|---|---|---|---|
| Gemini-3-Flash-Preview | 72.27 | 75.51 | 73.61 | 67.01 | 29.49 |
| Claude-4.7-Opus | 69.61 | 74.48 | 70.13 | 63.91 | 19.46 |
| Claude-4.6-Sonnet | 69.02 | 72.44 | 70.13 | 63.91 | 10.61 |
| gpt-5.2 | 57.52 | 57.14 | 61.11 | 52.57 | 6.19 |
| Gemini-2.5-Pro | 56.63 | 62.24 | 59.72 | 46.39 | 23.59 |
| Gemini-2.5-Flash | 46.31 | 52.04 | 48.61 | 37.11 | 13.56 |
| gpt-4o | 28.31 | 32.65 | 27.08 | 25.77 | 12.68 |
| Vision-DeepResearch-8B | 14.74 | 30.61 | 10.41 | 5.15 | — |
| Qwen3-VL-30B-A3B-Instruct | 14.45 | 20.40 | 13.88 | 9.27 | 3.83 |
| WebWatcher-7B | 14.15 | 24.48 | 11.80 | 7.21 | — |
| Qwen3-VL-30B-A3B-Thinking | 12.38 | 22.44 | 8.33 | 8.24 | 4.12 |
| Qwen3-VL-8B-Thinking | 8.84 | 13.26 | 5.55 | 9.27 | 8.55 |
| Qwen3-VL-8B-Instruct | 8.25 | 10.20 | 9.72 | 4.12 | 1.76 |
| MMSearch-R1-7B | 4.71 | 10.20 | 2.08 | 3.09 | — |
| DeepEyes-V2-7B | 3.83 | 6.12 | 3.47 | 2.06 | — |
| Human (reference) | 83.19 | 89.80 | 83.33 | 76.29 | — |

表 2 结果揭示三层清晰分化：（1）所有模型在无工具 Direct Inference 下仅得 `1.76%–29.49%`，接入多模态搜索工具后前沿专有模型飙升 40–58 个百分点（如 `Gemini-3-Flash-Preview` 从 `29.49%` 跃升至 `72.27%`，`Claude-4.6-Sonnet` 从 `10.61%` 跃升至 `69.02%`），证实外部视觉与网页检索不可或缺；（2）前沿专有模型与开源及专训搜索代理间存在逾 50 个百分点断层，且随着图像从 1 张增至 3 张，专门在单图数据上训练的 `Vision-DeepResearch-8B` 从 `30.61%` 断崖跌至 `5.15%`、`WebWatcher-7B` 从 `24.48%` 跌至 `7.21%`，即便最强模型 `Gemini-3-Flash-Preview`（`72.27%`）仍显著落后人类参考（`83.19%`，3 图 `67.01%` 对比 `76.29%`）；（3）图 3(b) 失效轨迹分解表明开源代理主要死于漏搜图像（`Qwen3-VL-30B-A3B-Instruct` 在 2/3 图错题中有 `84%/88%` 至少遗漏一图未搜，`Vision-DeepResearch-8B` 高达 `93%/96%`），而 `gpt-5.2` 已搜齐线索却在 `19%–23%` 错题中未能把检索轨迹里已出现的正确答案整合到最终回答。

[arXiv:2612.17347v1](https://arxiv.org/html/2612.17347v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

MI-MMSearch 首次在可控图像基数梯度上暴露了多模态搜索代理的跨图检索遗漏与证据聚合瓶颈，但评测样本规模、外部商业检索依赖与数据开放状态仍构成当前主要边界。

- **边界与混杂**：全集仅 **339 题**（每个基数子集约 97–144 题），单子集二项置信区间偏宽；全部种子源自英文 Wikipedia 与 Wikidata，知识分布集中于百科型实体且对非英语/长尾垂直网页覆盖有限；人工复核承认约 **5%–10%** 题目在人类解题中存在绕过部分约束的捷径路径；代理检索依赖 Serper Google/Lens 与 Jina AI 实时商业接口及外部目标摘要器，虽以 SQLite 缓存抑制同批运行漂移，但跨时间外部复现仍受实时网页变动与 API 成本混杂；最终评分采用单一 `gpt-4o-1120` 语义裁判且未报告跨家族裁判一致性或人工抽检误判率；此外截至 2026-12-14，论文未在正文中附带公开代码仓库链接且作者 Hugging Face 数据集尚不可匿名访问，限制了社区独立复现。
- **未覆盖缺口与下一步**：当前任务全部为静态百科多图短答案问答，尚未覆盖时变新闻/实时图表、含冲突或误导性图片的对抗跨图检索以及开放式长报告引用审计；下一步控制应尽快公开发布冻结版数据与缓存快照、补充双裁判/人工抽检误差界，并报告同等工具调用次数与美元成本下的多图准确率-效率前沿。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.17347v1](https://arxiv.org/html/2612.17347v1) · [Abstract](https://arxiv.org/abs/2612.17347v1)
