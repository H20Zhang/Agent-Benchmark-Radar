# LexBench-Web-Fetch

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-17` · [原始来源](https://arxiv.org/html/2612.28703v1)<br>
> **Moli (v1.1.31) — TSR (%): 75.56%** (5 套配置最高（RSR 97.37%；ARW 72/100 远超次席，但 Documents 0/10）)；**Chromium (v156 + node-html-markdown) — TSR (%): 58.65%** (第二名且延迟最低（5,113 ms，RSR 97.37%，RSR-TSR 差 38.72 pp）)<br>
> <sub>表3：LexBench-Web-Fetch v5.0.0 全部 532 道实时网页获取任务（main-content 范围、45 秒超时、最多 1 次重试），程序化契约 TSR (%) 与 RSR (%)。<em>实时网页随时间漂移，领跑者 Moli 与基准维护方同属 Lexmount，且未公布 full-content 范围分数与商业抓取 API 对照。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](lexbench-web-fetch.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/lexbench-web-fetch.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-17` |
| **核心考察** | 面向搜索与 RAG 智能体的实时网页内容获取基准（Webstone v5.0.0 八类 532 题），通过无 LLM 裁判的程序化验收契约拆解请求成功率（94.9%–97.4% RSR）与真实可用内容交付率（43.4%–75.6% TSR）。 |
| **评测维度** | `实时与变化语料` · `可靠性与鲁棒性` · `网页与实时搜索` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.28703v1) · [💻 代码](https://github.com/lexmount/webstone) · [📦 数据](https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch) · [🏆 榜单](https://webstone.lexmount.io) · [📊 结构化结果 JSON](../data/results/lexbench-web-fetch.json) · [📚 引用 0](https://www.semanticscholar.org/paper/c75c53accacff6d4f0bafac6a0ecb334e4083c04) |
| **相关评测** | [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [EvidenceAgentBench](evidenceagentbench.md) · [MERRIN](merrin.md) · [EvidenceQuest](evidencequest.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lexbench-web-fetch-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lexbench-web-fetch-light.svg" />
  <img alt="LexBench-Web-Fetch 主轨道成绩对比图（TSR (%)）" src="../assets/charts/lexbench-web-fetch-light.svg" width="100%" />
</picture>

<sub>TSR (%) · 10 条已记录结果 · 已记录最佳：75.56%（Moli (v1.1.31, native Markdown) / Moli v1.1.31） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/lexbench-web-fetch.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 7 节（含表 1 v5.0.0 八类 532 题任务分布、表 2 四维程序化验收契约、表 3 五套浏览器抓取配置分项通过数与 TSR/RSR/延迟主结果，以及第 4.2 节 LB-WMB 静态抽取对照），并核验 Webstone GitHub、Hugging Face 数据集与公开排行榜在线可访问；未独立复现实验。

[arXiv:2612.28703v1](https://arxiv.org/html/2612.28703v1) · [Webstone framework](https://github.com/lexmount/webstone) · [Hugging Face dataset](https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch) · [Official leaderboard](https://webstone.lexmount.io)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

LexBench-Web-Fetch（LB-WF）是开放评测框架 Webstone 网页抓取轨道（Web Fetch Track）的核心基准，以**面向搜索与深度研究智能体的实时网页内容获取能力（Live-Web Content Acquisition）**为独立测量对象：它检验浏览器与网页抓取工具在面对真实互联网的动态渲染、访问限制、复杂文档和嵌入媒体时，能否把目标 URL 稳定转化为符合任务契约且可供 LLM 消费的可用文本、结构化记录或文件，而非仅仅返回一个 HTTP 200 空壳页面。

- **八大任务类别与四维程序化验收契约**：LB-WF 从初版 430 题持续迭代至 v5.0.0 的 **532 道实时 URL 任务**（表 1），涵盖静态网页（SW，102）、客户端动态渲染网页（DW，100）、主流热门网站（PW，100）、历史受限访问网站（ARW，100）、完整文档含表格/附录（D，10）、网页嵌入媒体链接与元数据（EWM，17）、直链媒体文件（DMF，3）与文章及指定评论（A，100）。每道题配对 `main`（主内容）与 `full`（全页含评论/元数据）双范围程序化验收契约（表 2），在 Body（稳定文本锚点与必含事实）、Structure（必含字段、关联、目标链接与去重记录数）、Resource（媒体 URL 对应）与 File（文件字节、签名与完整性）四个维度执行严格 0/1 判定，完全脱离 LLM 裁判主观误差。
- **相比既有基准**：相比仅在冻结静态 HTML 上测正文抽取的 CleanEval、WebMainBench 与 WCXB，以及把抓取故障与智能体推理耦合在一起的端到端搜索/浏览基准（如 [BrowseComp](browsecomp.md)、[EvoBrowseComp](evobrowsecomp.md)、[DeepResearch Bench](deepresearch-bench.md)），LB-WF 首次在基础设施层把“请求连通率（RSR）”与“任务合规交付率（TSR）”显式拆开，揭示出高达 52.63 pp 的虚假成功落差。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Webstone 框架解耦工具执行与版本化契约评测，在统一超时与重试上限下对比五套本地部署的面向智能体浏览器抓取配置，并辅以冻结静态抽取基准 LB-WMB（545 篇参考修正 HTML）对照解析质量。

- **五套本地浏览器配置与统一约束**：评测涵盖 `Moli (v1.1.31)`、`Chromium (v156.0.8078.108 + node-html-markdown)`、`Lightpanda (v1.0.6)`、`Obscura (v0.2.8)` 与 `Kitesurf (Beta, CDP)`；其中 `Moli`、`Lightpanda`、`Obscura` 使用原生 Markdown 抽取，`Chromium` 外接 `node-html-markdown`。全部配置在 `main-content` 范围下运行 v5.0.0 全部 532 题，严格对齐 45 秒单次请求超时与最多 1 次失败重试，同时记录平均抓取延迟（Mean Latency, ms）并留存原始交付物以供事后审计。
- **契约可靠性审计**：验收契约由多模型跨源交叉构建并优先绑定持久稳定内容（避开瞬时价格/热榜），作者对超过 10% 的任务执行人工复核，确认所有抽检机器生成验收标准均满足预期要求。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：LexBench-Web-Fetch (LB-WF) v5.0.0 全部 532 道实时网页内容获取任务（SW 102、DW 100、PW 100、ARW 100、D 10、EWM 17、DMF 3、A 100），在主内容范围（main-content scope）、45 秒单次超时与最多 1 次重试下评估 5 套本地浏览器网页抓取配置；采用无 LLM 裁判的程序化验收契约，报告任务成功率 TSR (%)、请求成功率 RSR (%)、各子类通过题数及平均延迟 Mean Latency (ms)。

| 配置 | SW (102) | DW (100) | PW (100) | ARW (100) | D (10) | EWM (17) | DMF (3) | A (100) | TSR (%) | RSR (%) | Mean Latency (ms) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Moli (v1.1.31) | 91 | 80 | 53 | 72 | 0 | 13 | 3 | 90 | 75.56 | 97.37 | 11,385 |
| Chromium (v156.0.8078.108) | 89 | 71 | 57 | 15 | 0 | 10 | 1 | 69 | 58.65 | 97.37 | 5,113 |
| Lightpanda (v1.0.6) | 83 | 57 | 55 | 24 | 0 | 9 | 3 | 77 | 57.89 | 95.11 | 15,621 |
| Obscura (v0.2.8) | 87 | 44 | 56 | 16 | 0 | 11 | 3 | 84 | 56.58 | 94.92 | 11,322 |
| Kitesurf (Beta) | 71 | 30 | 22 | 18 | 1 | 11 | 1 | 77 | 43.42 | 96.05 | 12,829 |

表 3 暴露了实时网页获取在检索与研究智能体底层栈中的三大严峻现实：第一，**HTTP 请求成功（RSR）严重掩盖内容交付失败（TSR）**——五套配置的 RSR 均高达 **94.92%–97.37%**，但 TSR 骤降至 **43.42%–75.56%**（`Kitesurf` 出现高达 **52.63 pp** 的 `RSR − TSR` 落差，`Chromium` 与 `Obscura` 也存在 38.72 pp 与 38.34 pp 缺口），证明返回 HTTP 200 却拿到空 JS 渲染壳、反爬拦截页或残缺 Markdown 是搜索代理证据丢失的重要隐藏根因；第二，**分项短板极度悬殊**——`Moli` 以 **75.56%** TSR 领先第二名 `Chromium`（58.65%）达 +16.91 pp（多通过 90 题），差距几乎集中在受限访问网站（ARW：`Moli` 72/100 vs. 其余四系统仅 15–24/100）与动态网页（DW：80/100 vs. 30–71/100），但在 **Documents（D，10 题）** 上五套系统几乎全军覆没（四套得 0/10，仅 `Kitesurf` 通过 1/10），且在热门网站（PW）上全部系统仅通过 22–57/100；第三，在配套静态抽取基准 `LB-WMB`（545 篇 HTML）上，即便领跑的 `Moli` 综合分也仅 **39.40**，显示表格结构与复杂代码/公式抽取仍有巨大提升空间。

[arXiv:2612.28703v1](https://arxiv.org/html/2612.28703v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

LexBench-Web-Fetch 补齐了搜索与 RAG 智能体“网页抓取基础设施”的可审计评测层，但实时互联网漂移、第一方工具领先偏置以及缺乏商业抓取 API/端到端 RAG 归因构成关键边界。

- **边界与混杂**：实时 URL 任务不可避免受目标网站改版、地理位置封锁、网络波动与反爬策略演化影响，跨时点复现存在环境漂移；排行榜头名 `Moli` 与 Webstone/LB-WF 均由同一机构（Lexmount）开发，存在潜在基准-工具协同优化偏置，亟需第三方独立复现与更多商业/开源抓取器（如 Firecrawl、Jina Reader、Crawl4AI、Playwright Stealth）加入对照；表 3 评估的是“浏览器 + Markdown 转换器”整套配置，未能剥离浏览器渲染与 Markdown 转换的各自贡献；且 Documents（10 题）与 Direct Media Files（3 题）子类样本量极小，统计精度有限，全文亦未报告 `full-content` 范围下的定量得分表。
- **未覆盖缺口与下一步**：当前评测聚焦单 URL 无状态抓取，尚未测量抓取失真向下游搜索智能体问答准确率（如 [BrowseComp](browsecomp.md) 或 [DeepResearch Bench](deepresearch-bench.md)）传导的因果损失，也未覆盖多步交互登录后内容获取与大规模 PDF/文档渲染；下一步控制应在第三方抓取生态上同步报告 `main` 与 `full` 双范围成绩及每千次抓取成本，并把抓取配置与下游固定检索-问答基准做配对因果联测。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.28703v1](https://arxiv.org/html/2612.28703v1) · [GitHub](https://github.com/lexmount/webstone) · [Hugging Face](https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch) · [Leaderboard](https://webstone.lexmount.io)
