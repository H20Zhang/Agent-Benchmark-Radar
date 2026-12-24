# WebSearchActions

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-16` · [原始来源](https://arxiv.org/html/2612.26861v1)<br>
> **Rerank (BM25+Dense -> Qwen3-Reranker-4B) — Site Selection nDCG@10: 0.669** (全集 583 题最高（真实英语切片 0.677；BM25 仅 0.276）)；**Dense (Octen-Embedding-8B) — Site Selection nDCG@10: 0.503** (一阶段单编码器最高（较原始首页正文高 +0.079）)<br>
> <sub>表3：WebSearchActions 583 道已评站点选择查询（覆盖 130,484 个已验证标注站点核心），三家族 LLM 裁判多数决 0–3 分 nDCG@10。<em>仅验证 1.6% 声明端点且仅测一阶段站点选择（未测跨站结果融合与端到端代理问答增益），20% 通过 HTTP 200 站点实际忽略查询。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](websearchactions.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/websearchactions.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-16` |
| **核心考察** | 从开放网页 schema.org SearchAction 标记构建 794 万站内搜索端点注册表与 13 万已验证站点核心，实证 Brave 通用搜索漏检 64% 站内前十结果，并发布 586 题联邦站点选择基准（BM25 仅 0.276 vs. LLM 重排 0.669 nDCG@10）。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `实时与变化语料` · `网页与实时搜索` · `多源与异构数据` · `检索质量` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.26861v1) · [💻 代码](https://github.com/AAIRE-Agents-AI-and-Retrieval/websearchactions) · [📦 数据](https://huggingface.co/datasets/aaire/websearchactions) · [📊 结构化结果 JSON](../data/results/websearchactions.json) · [📚 引用 0](https://www.semanticscholar.org/paper/a22104669e555f00d3ce6d7d21aa8a9b518cd4ff) |
| **相关评测** | [MERRIN](merrin.md) · [EvoBrowseComp](evobrowsecomp.md) · [LiveBrowseComp](livebrowsecomp.md) · [BrowseComp-Plus](browsecomp-plus.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/websearchactions-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/websearchactions-light.svg" />
  <img alt="WebSearchActions 主轨道成绩对比图（nDCG@10）" src="../assets/charts/websearchactions-light.svg" width="100%" />
</picture>

<sub>nDCG@10 · 8 条已记录结果 · 已记录最佳：0.669（Rerank (BM25+Dense top-50 -&gt; Qwen3-Reranker-4B) / Qwen3-Reranker-4B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/websearchactions.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 7 节（含表 1 站内端点连通测试、表 2 核心站点类型与语言分布、表 3 四类站点选择器在五组切片上的 nDCG@10 主结果，以及第 4.3 节 Brave 覆盖缺口与第 5.3 节站点表征消融），并核验官方 GitHub、Hugging Face 数据集与在线联邦检索服务可访问；未独立复现实验。

[arXiv:2612.26861v1](https://arxiv.org/html/2612.26861v1) · [Official code](https://github.com/AAIRE-Agents-AI-and-Retrieval/websearchactions) · [Hugging Face dataset](https://huggingface.co/datasets/aaire/websearchactions) · [Live search service](https://websearchactions.ourrs.eu)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

WebSearchActions 以**面向开放网页的代理式联邦检索与站点资源选择（Federated Site Selection over Open-Web Search Endpoints）**为测量对象，解决当前搜索智能体过度依赖单一通用搜索引擎而漏检大量网站自有站内搜索内容的盲区：论文先从 schema.org `SearchAction` 结构化标记挖掘出 794 万个网站自带搜索端点，再构建 13 万可用站点的资源选择基准，测试选择器能否根据信息需求精准挑出最适合下发站内查询的目标站点。

- **794 万端点注册表与覆盖缺口实证**：团队从 2024 年 10 月 Common Crawl 的 Web Data Commons（WDC）2,194 份文件中抽取 1,008 万条 `SearchAction` 记录，按可注册域名与规范化 URL 模板去重得到 **7,941,993 个端点（覆盖 6,713,767 域名）**。从中选取 Tranco 百万热门集（186,776 站点，每域上限 3 端点）与 50,000 均匀随机站点构成 235,589 核心集，严格遵守 `robots.txt` 执行首页与测试查询连通校验（随机集 63.1%、热门集 53.3% 通过 HTTP 200，表 1），并用 `gemma4-31b-it` 基于首页标题/元描述/正文生成英文类型（26 类）、主题与搜索步骤摘要，形成 **130,484 个已验证标注站点**。在 62 个可读随机站点上与 Brave Search API `site:` 限制检索前 20 条对比，发现网站自身前 10 结果中平均 **64%**（95% CI 56%–71%）未出现在通用搜索引擎结果中（用站点母语重写查询后仍缺失 60%）。
- **相比既有基准**：相比仅含约 150 个人工筛选引擎的经典 TREC FedWeb、用 BEIR 语料拼装的 FeB4RAG、或侧重单站点状态门控交互的 [SGR-Bench](sgr-bench.md) 与通用网页搜索基准 [Q2D-Web](q2d-web.md)，WebSearchActions 首次把联邦资源选择扩展至十万级真实开放网站端点，并配套发布 MCP 服务器、REST API、Agent Skill 与独立评分工具。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

基准将 130,484 个已验证站点表示为“首页标题 + 元描述 + LLM 站点摘要”的短文档，在 586 条跨真实日志与多语需求查询上对比 4 类零调优基线选择器，并通过跨家族三裁判多数决与双独立基准验证控制评审偏倚。

- **查询构成与反泄露控制**：586 条查询由两部分组成：（1）300 条真实英语查询（全部 75 条 TREC FedWeb 2014 + 225 条非导航型 ORCAS-I 查询，天然避免与 `gemma4-31b-it` 标注词汇重合）；（2）286 条由 `gemma4-31b-it` 从留出站点首页生成的 44 语种信息需求（评分时屏蔽该源站点所属整个可注册域名，防止简单回溯源站）。四类选择器统一使用默认参数且零基准调优：`Popularity` 按 Tranco 排名重排 BM25 前 50；`BM25`（`k1=1.2, b=0.75`）；`Dense` 采用 `Octen-Embedding-8B` 余弦检索；`Rerank` 用 `Qwen3-Reranker-4B` 对 BM25 与 Dense 前 50 并集重排。
- **跨家族三裁判与一致性审计**：池化 4 套选择器与 6 套表征消融运行的 top-10（共 33,075 对），由不同于标注模型的三大家族开源模型（`gpt-oss-120b`、`DeepSeek-V4-Flash`、`Mistral-Medium-3.5`）按 0–3 分多数决打分（583 题含 ≥1 相关站点）。抽样 200 对与 `Claude Opus 5.5` 对比的二次加权 `κ=0.812 [0.765, 0.848]`，抽样 100 对与人类 IR 专家对比 `κ=0.685 [0.573, 0.787]`（甚至高于 Opus 与专家的 0.600）；且 Opus 基于原始首页 vs. LLM 摘要打分一致率达 `κ=0.949`，排除了“裁判仅迎合摘要措辞”的担忧。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：WebSearchActions 站点选择基准（130,484 个已验证且由 gemma4-31b-it 标注的可用站点核心；586 题中 583 道至少含一个相关已评站点：300 道真实英语查询含 75 道 TREC FedWeb 2014 + 225 道非导航 ORCAS-I，另 286 道覆盖 44 种语言生成需求）；由三大家族开源裁判（gpt-oss-120b、DeepSeek-V4-Flash、Mistral-Medium-3.5）按 0–3 分多数决标注 33,075 对（与 Claude Opus 5.5 加权 κ=0.812、与 IR 专家 κ=0.685），报告五组切片的 nDCG@10（范围 0–1，越高越好）。

| 选择器 | All (583) | Popular (581) | Random (507) | Real (298) | Generated (285) |
|---|---|---|---|---|---|
| Rerank (Qwen3-Reranker-4B) | 0.669 | 0.662 | 0.649 | 0.677 | 0.661 |
| Dense (Octen-Embedding-8B) | 0.503 | 0.506 | 0.507 | 0.476 | 0.531 |
| BM25 | 0.276 | 0.272 | 0.276 | 0.287 | 0.264 |
| Popularity (Tranco on BM25-50) | 0.193 | 0.199 | 0.276 | 0.217 | 0.168 |

表 3 呈现出高度一致且跨切片稳健的层级跃迁（两两配对随机化检验均 `p<0.001`）：在全部 583 道已评查询上，仅靠词法匹配的 `BM25` 在十万级多语站点描述上仅获 **0.276** nDCG@10（在非英语查询匹配英文摘要时进一步跌至 0.197 vs. 英语 0.319），热门度基线 `Popularity` 仅 **0.193**；切换至 `Octen-Embedding-8B` 稠密向量检索把分数跃升至 **0.503**（+0.227），而引入 `Qwen3-Reranker-4B` 对 BM25+Dense 前 50 并集重排后再大幅提升至 **0.669**（真实英语查询达 **0.677**，跨 44 语种生成查询达 **0.661**，热门/随机切片均稳定领先）。表征消融（第 5.3 节）进一步证明站点摘要至关重要：若退回原始首页正文前 1,500 字符，`Dense` 与 `Rerank` 的 nDCG@10 分别显著下降 `-0.079` 与 `-0.088`；若改用经典探测查询采样（Query-Based Sampling，仅 57.8% 站点返回有效结果），则分别暴跌 `-0.147` 与 `-0.180`（`p_Holm<0.001`）。

[arXiv:2612.26861v1](https://arxiv.org/html/2612.26861v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

WebSearchActions 首次把开放网页联邦站内搜索从理论带入可评测基础设施与实时 MCP 服务，但仅覆盖 1.6% 声明端点、缺乏端到端结果融合与多步代理任务增益度量构成了主要边界。

- **边界与混杂**：130,484 核心站点仅占 794 万声明端点的 **1.6%**，且底层 Common Crawl/WDC 天生偏向英语站点（42.7%）；HTTP 200 校验只是必要非充分条件——抽样 100 站点中仍有 20% 虽返回 200 却实际忽略查询词；286 条多语生成查询未经逐条人工核验，且站点覆盖缺口（64%）仅相对单一搜索引擎 Brave 测得；由于采用池化评测，未入池的新选择器若不运行官方配套裁判工具会被低估 0.040–0.127 nDCG@10，且当前在线服务为保速度默认仅运行较弱的 BM25 选择器。
- **未覆盖缺口与下一步**：当前基准仅评测联邦搜索的第一步“站点选择（Resource Selection）”，尚未覆盖第二步的跨站点异构结果解析、跨源结果合并排序（Result Merging）以及端到端深度研究智能体接入站内端点后的真实问答收益；下一步控制应把评测闭环扩展到端到端代理问答准确率与检索延迟-成本权衡，并验证全量 794 万端点与反爬退化下的动态路由稳定性。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.26861v1](https://arxiv.org/html/2612.26861v1) · [GitHub](https://github.com/AAIRE-Agents-AI-and-Retrieval/websearchactions) · [Hugging Face](https://huggingface.co/datasets/aaire/websearchactions) · [Website](https://websearchactions.ourrs.eu)
