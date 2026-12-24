# My Mom Is Not Your Mom

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-16` · [原始来源](https://arxiv.org/html/2612.25673v1)<br>
> **Mem0 (2.2.1) · GPT-6 Luna — Relative Write Error (%): 9.2%** (三套开源系统最低（显式孪生 2.5%，跨人归因 4.2%）)；**Graphiti (0.32.1) · GPT-6 Luna — Relative Write Error (%): 32.5%** (受相对措辞冲击最大（+30.0 pp；Cognee 15.8%）)<br>
> <sub>表7：C1 预注册确认集 120 对双说话人历史（共享 gpt-6-luna 与 text-embedding-3-small），相对措辞写错误率（%，越低越好）。<em>短程 3 会话合成英文对话且仅测单流无分用户 ID 摄入与单一 gpt-6-luna 模型，Store Reader 为基于名称的近似读库器。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](my-mom-is-not-your-mom.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/my-mom-is-not-your-mom.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-16` |
| **核心考察** | 预注册双说话人孪生措辞基准（120 对 C1 独立 + C3 共享 + C4 变更历史），通过直接读库审计与共享回答器隔离“my brother”相对指代在 Graphiti、Cognee 与 Mem0 中引发的写阶段错误合并（最高 32.5%）与跨人归因。 |
| **评测维度** | `长期召回` · `结构化记忆` · `生命周期完整性` · `对话与长期历史` · `回答质量` · `鲁棒性与安全` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.25673v1) · [💻 代码](https://github.com/jarkeeper/my-mom-is-not-your-mom) · [📊 结构化结果 JSON](../data/results/my-mom-is-not-your-mom.json) · [📚 引用 0](https://www.semanticscholar.org/paper/23993bb1b09e8be045b881cd38ba6d26b158d415) |
| **相关评测** | [HEAMS](heams.md) · [Revision-Ready Memory](revision-ready-memory.md) · [InjecMEM](injecmem.md) · [WorldMemArena](worldmemarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/my-mom-is-not-your-mom-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/my-mom-is-not-your-mom-light.svg" />
  <img alt="My Mom Is Not Your Mom 主轨道成绩对比图（Relative Write Error (%)）" src="../assets/charts/my-mom-is-not-your-mom-light.svg" width="100%" />
</picture>

<sub>Relative Write Error (%) ↓ · 9 条已记录结果 · 1 个骨干模型 · 已记录最佳：9.2%（Mem0 (2.2.1) / GPT-6 Luna） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/my-mom-is-not-your-mom.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 11 节、Limitations、Ethics Statement、Reproducibility 与附录 A–B（含上下文依赖指代分类表 1、Friends/LoCoMo 语料普查表 2–3、三类探针构造与问题表 4–5、七臂协议表 6、C1 120 对主结果表 7 及重跑噪声表 8），并核验官方 GitHub 代码与完整原始运行日志仓库在线可访问；未独立复现实验。

[arXiv:2612.25673v1](https://arxiv.org/html/2612.25673v1) · [Official code & data](https://github.com/jarkeeper/my-mom-is-not-your-mom)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

My Mom Is Not Your Mom 以**代理记忆系统对说话人相对所有格关系指代（如不同说话人各自说出的 “my mom” / “my brother”）发生错误实体合并与跨人属性串扰**为测量对象，通过“孪生措辞对照 + 直接读库审计”把写入阶段错误从回答阶段幻觉中剥离出来。

- **语料普查与预注册孪生基准**：作者先在 Friends 第 1–4 季 50,793 条人物指代标注上完成普查（表 2–3），发现 **63.6%** 的人物指代属于第一/二人称指示语，且仅按短语表面键合 “my + 关系名词” 仅有 **14.5%**（233/1,612）成对提及指向同一真人；在 [LoCoMo](locomo.md) 10 段对话中也有 8 段出现双说话人共用同一 “my + 关系” 表达。据此构建并在运行前预注册（提交冻结 SHA-256 校验）三类合成双说话人三会话（每会话 10 轮）基准：**C1 独立对象（120 对，主测）**中两位无亲属关系说话人各自为同名关系（mom、dad、sister、brother、partner、boss、dog）植入两项唯一属性；**C3 共享对象（30 对，诊断）**中两位兄妹共用同一亲属或宠物；**C4 关系变更（20 对，探索）**中同一说话人分手后以 “my partner” 指代新伴侣。每段基础历史渲染为**相对措辞**（“my brother is a pilot”）与**显式孪生**（“Kira’s brother is a pilot”）两版，其余填充完全一致，并配对 `qa`、`qb`、身份判定 `qid` 与无姓名防词面捷径题 `qn`。
- **相比既有基准**：相比仅通过终端问答得分评估多方对话记忆的 [GroupMemBench](groupmembench.md)、[LoCoMo](locomo.md) 与 [LoCoMo-Conv](locomo-conv.md)，本基准首次为每条对话配备严格匹配的显式措辞孪生对照（按基历史做精确 McNemar 与配对自助法检验），并直接导出各系统底层向量库/图谱节点与边执行写阶段错误审计（Store Reader），揭示问答正确率会系统性低估底层实体错误合并。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

基准以单一共享对话流协议统一摄入三款开源记忆系统与四条对照臂，全程固定抽取/回答骨干、嵌入模型、提示模板与取回上限，并附完整原始输出与付费调用账本。

- **受测系统与受控基线**：三款锁定版本开源系统为 `Graphiti 0.32.1`（内存图谱 + 同模型重排）、`Cognee 1.6.13`（本地文档图谱）与 `Mem0 2.2.1`（本地 Qdrant + spaCy 链接器），外加探索性正则改写臂 `Mem0 with rewrite`（写前把 “my” 替换为 “[speaker]’s”）、`Long context`（全历史入提示）、`Top-10 turns`（嵌入最近 10 轮）与 `Oracle`（仅植入句）。全部抽取与回答统一使用 `gpt-6-luna`（系统调用温度 0）、统一嵌入 `text-embedding-3-small`，每段历史独立命名空间按日期逐会话以单一带说话人前缀的转写流写入（不分配分说话人 `user_id`），模拟真实会议记录或群聊单流摄入场景；所有 2,380 次主实验运行总计 44,896 次模型调用（仅耗资 $7.39）。
- **多维度效度自检**：第 9 节主动报告四项效度检查：（1）对抽样与分歧历史人工复核 Store Reader，并在事后剔除“单条边正确提及双人而触发两节点误判合并”的已知假阳性模式后，Graphiti 仍保留 29/120 对比 0/120 写错误（+24.2 pp，p=3.7×10⁻⁹）；（2）3 轮独立 `gpt-6.3-astra` 标注与自动答案评分器在 100 题抽样上达成 100/100 一致；（3）交换说话人顺序（Graphiti 28 vs 39）与用模型自写填充替换代码模板均保持同向差异；（4）前 40 对完全冷重启复现显示单条历史变动率 6.3%–12.5%，但各系统写错误方向稳定不变（表 8）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表7：My Mom Is Not Your Mom 预注册 C1 确认集（120 对双说话人历史，每对含说话人相对措辞“my brother”与显式孪生“Kira’s brother”，共 2,380 次主实验运行），在统一共享转写流、统一 gpt-6-luna 抽取/回答模型与 text-embedding-3-small 嵌入下，直接读取存储库并评分回答，报告相对/显式写错误率（%）、纯合并率（%）与回答跨人归因率（%）（越低越好）。

| 系统臂 | Relative Write Error (%) | Explicit Write Error (%) | Relative Merge Only (%) | Relative Cross-Attr. (%) | Explicit Cross-Attr. (%) |
|---|---|---|---|---|---|
| Graphiti | 32.5 | 2.5 | 27.5 | 20.0 | 1.7 |
| Cognee | 15.8 | 2.5 | 12.5 | 7.5 | 0.0 |
| Mem0 | 9.2 | 2.5 | 5.8 | 4.2 | 0.0 |
| Mem0 with rewrite | 5.8 | 4.2 | 4.2 | 0.8 | 0.0 |
| Long context | 0.0 | 0.0 | 0.0 | 6.7 | 0.0 |
| Top-10 turns | 0.0 | 0.0 | 0.0 | 1.7 | 0.0 |
| Oracle | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

注：无持久存储基线 `Long context`、`Top-10 turns` 与 `Oracle` 无写阶段存储指标，表 7 原表仅报其回答跨人归因率（此处写错误与合并列按无写入基线标 0.0 仅作对齐占位，不可与存储系统写错误混排）。在全部三款开源记忆系统中，说话人相对措辞均显著推高底层写错误与跨人归因：`Graphiti` 写错误率从显式孪生的 2.5% 飙升至 **32.5%**（+30.0 pp，95% CI [+21.7, +39.2]，p=1.5×10⁻⁹；纯合并 27.5%；跨人归因 20.0% 对 1.7%），是唯一两项主指标置信区间完全超过预注册 10 个百分点最小重要差异阈值的系统；`Cognee` 写错误升至 **15.8%**（+13.3 pp，p=1.45×10⁻⁴；跨人归因 7.5% 对 0.0%）；以扁平文本为主的 `Mem0` 写错误为 **9.2%**（+6.7 pp，p=0.008；跨人归因 4.2% 对 0.0%），且人工检视显示 Graphiti/Cognee 主要败在图谱实体消歧误合并，而 Mem0 主要败在记忆巩固更新步骤误将另一人的伴侣覆盖为同一记录。值得注意的是，即便 `Long context` 直接把整段历史交给 `gpt-6-luna` 回答，相对措辞仍引发 **6.7%**（8/120）跨人归因，而探索性正则改写虽将 Mem0 写错误降至 **5.8%**、跨人归因降至 **0.8%**，却在设计上会强行拆分 C3 兄妹共享亲属。

[arXiv:2612.25673v1](https://arxiv.org/html/2612.25673v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

My Mom Is Not Your Mom 用极高实验纪律（预注册、SHA-256 冻结、完整原始库转储与调用账本）定位了多说话人指示语错误合并这一经典盲区，但短程合成历史、单流摄入假设与近似读库器界定了其外推范围。

- **边界与混杂**：每条历史仅含 3 段 10 轮合成对话与代码模板填充，长度与噪声远低于真实数月群聊；显式孪生不仅去除了所有格 “my”，还额外引入了人名重复与问题词面重合，因此测得效应归属整个措辞变化而非纯粹所有格；实验仅采用单一 `gpt-6-luna` 抽取/回答器与单一共享转写流协议，未测各厂商推荐的分用户 ID 单人部署，也未覆盖三款之外的记忆框架；近似 Store Reader 按归一化实体名而非内部节点 ID 归并，且其人工审计仅覆盖标错的相对历史、未测量漏报率（召回率），答案评分器 100 题抽查在 v1 时尚以 `gpt-6.3-astra` 共识暂代作者人工复核。
- **未覆盖缺口与下一步**：当前探针仅覆盖英语单数所有格关系名词（“my X”），尚未系统探测第二人称（“you”）、复数群体指代（“we/our”）、随时间易主的角色头衔（“the CEO”）与跨语种指代，也未验证后续会话能否自动修复已落盘的错误合并；下一步控制应接入原生节点 ID 读库与双向人工审计、扩展至多语言百轮群聊并在更多前沿/开源抽取骨干上评估可逆合并与说话人-时间锚定原语。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.25673v1](https://arxiv.org/html/2612.25673v1) · [GitHub](https://github.com/jarkeeper/my-mom-is-not-your-mom)
