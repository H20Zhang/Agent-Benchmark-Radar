# GroupMemBench：合成工作群中的发言者条件问答

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-05-14 · 论文 v1` · [原始来源](https://arxiv.org/abs/2605.14498v1)<br>
> **Hindsight / GPT-5 — Micro-average QA accuracy: 46.01%**<br>
> <sub>v1 表 2 所比较系统中最佳；按附录 G，对技术、金融、医疗、制造四领域过滤后合集做微平均，排除无法解析的裁判输出，不是六类别宏平均。摄入使用 GPT-4o-mini，回答和判分使用 GPT-5。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](groupmembench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/groupmembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-05-14†` |
| **核心考察** | 多人群聊中的说话者信念、群体动态、术语差异和面向不同受众的表达。 |
| **评测维度** | `状态更新` · `用户状态与个性化` · `对话与长期历史` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.14498) · [💻 代码](https://github.com/UCSB-NLP-Chang/GroupMemBench) · [📊 结构化结果 JSON](../data/results/groupmembench.json) · [📚 引用 25](https://www.semanticscholar.org/paper/469cd86992948b1b4d4286d1bbf5a7e2a779ff33) |
| **相关评测** | [R²-MobileMemory](r2-mobilememory.md) · [Mem2ActBench](mem2actbench.md) · [OmniMemBench](omnimembench.md) · [MEMLENS](memlens.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/groupmembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/groupmembench-light.svg" />
  <img alt="GroupMemBench 主轨道成绩对比图（GPT-5-judged accuracy (%); unclear verdicts excluded）" src="../assets/charts/groupmembench-light.svg" width="100%" />
</picture>

<sub>GPT-5-judged accuracy (%); unclear verdicts excluded · 5 条已记录结果 · 1 个骨干模型 · 已记录最佳：46.01%（Hindsight / GPT-5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/groupmembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读第 1 版全部 24 页，包括正文第 1–5 节及附录 A–L：图结构、采样公式、已刊提示、生成参数、领域结果、成本计量、评判协议、八个系统的完整案例轨迹及局限；目视核对表 2 和检索失败图。5 月 16 日另有第 2 版，本次未将其结果混入第 1 版审查。

[arXiv v1 / 2026-05-14](https://arxiv.org/pdf/2605.14498v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

GroupMemBench 通过图遍历构建多发言者、带回复结构与受众关系的合成工作群消息，并围绕提问者身份设计对抗筛选问答。

- **测量对象与构造**：图遍历选择发言者、受众、项目阶段与被回复消息，由 GPT-5 按人物设定生成文本并偶尔加入噪声、分歧或决策反转；求解—评判—改写循环保留能难倒检索求解器的问题，且每条查询均附带提问者身份（第 3 节）。
- **典型样例**：金融案例中 User_13 询问格式规范需与哪些团队对齐（金标为 Finance 与 Data Engineering）；BM25 找回原请求，Hindsight 在重写笔记中保留了请求及发言者，其余系统则误取他人消息或合并多余团队（附录 J）——这区分了保留人物关系的有效压缩与有损重写，而非证明一切压缩有害。

### 测量坐标的演进

- **相比既有基准**：相比长历史问答先例 LoCoMo、LongMemEval 及更接近的多人对话前作 EverMemBench，GroupMemBench 新增可控回复结构、角色 / 受众措辞与提问者条件化问题。
- **解释边界**：这些机制将社会情境转为可测条件，但不证明类人心智理论，也不执行访问权限控制。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、消息规模与未完整列明项界定了 v1 表 2 的比较条件：

- **规模与模型**：4 个英语工作领域各含 30,000 条消息、覆盖 6 类问题；写入统一用 GPT-4o-mini，回答与评判用 GPT-5，支持的稠密组件采用 text-embedding-3-large。
- **评测协议与评分**：评判温度 1、输出上限 2,048，每条回答仅判一次，无法解析的判定移出分母；跨领域分数对筛选后题目作微平均。
- **未完整列明项**：总题数 / 各类数量、求解器身份 / 改写预算、作答解码与匹配检索词元上限未完整列出（案例中稠密检索取前 10 条，若干记忆轨迹仅展示 3 条）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下为第 1 版精选事实。总体分数不是六个类别百分比的算术平均；类别最高分来自不同方法，不能把摘要三个数字拼成同一个系统的能力画像。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Hindsight／全部类别 | 全部类别；四领域筛选后题目并集；未明确列出 N | GPT-5 评判准确率（%）；排除无法解析的判定 | 46.01 | 适用时由 GPT-4o-mini 写入；GPT-5 作答；沿用各检索预算 | 表 2, 第 7 页 |
| BM25／全部类别 | 全部类别；四领域筛选后题目并集；未明确列出 N | GPT-5 评判准确率（%）；排除无法解析的判定 | 43.22 | 适用时由 GPT-4o-mini 写入；GPT-5 作答；沿用各检索预算 | 表 2, 第 7 页 |
| HippoRAG／知识更新 | 知识更新；四领域筛选后题目并集；未明确列出 N | GPT-5 评判准确率（%）；排除无法解析的判定 | 27.10 | 适用时由 GPT-4o-mini 写入；GPT-5 作答；沿用各检索预算 | 表 2, 第 7 页 |
| Hindsight／知识更新 | 知识更新；四领域筛选后题目并集；未明确列出 N | GPT-5 评判准确率（%）；排除无法解析的判定 | 17.76 | 适用时由 GPT-4o-mini 写入；GPT-5 作答；沿用各检索预算 | 表 2, 第 7 页 |
| Hindsight／术语歧义 | 术语歧义；四领域筛选后题目并集；未明确列出 N | GPT-5 评判准确率（%）；排除无法解析的判定 | 37.74 | 适用时由 GPT-4o-mini 写入；GPT-5 作答；沿用各检索预算 | 表 2, 第 7 页 |

来源：[表 2, 第 7 页](https://arxiv.org/pdf/2605.14498v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

分类优胜者分化、对抗筛选偏差与成本口径缺口，限制了将总体分数外推为普遍记忆优势或生产适用性。

- **胜者分化与筛选边界**：表 2 中 Hindsight 获 v1 总体第一，但知识更新题最高为 HippoRAG（27.10 对 Hindsight 的 17.76）；对抗筛选衡量的是受求解器影响的困难分布，金标消息编号未命中时可能仍有重写替代证据，检索成功子集上的条件准确率亦非金标证据干预实验。
- **评判、成本与安全缺口**：100 项人工抽查 99 项一致，仍不能证明评判偏差对所有系统均等或排名不变；成本不含查询与失败调用，分摊数据库大小亦非纯记忆内容字节；基准未测试隐私、成员变更或生产工作流安全。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与控制设计**：固定回答模型与词元预算，对比原始消息、保留发言者的压缩与打乱发言者的存储；独立以完整金标证据替换检索，并保留未参与对抗筛选的查询集。
- **分项与成本报告**：分别衡量回答质量、发言者归属、知识更新与权限合规，保留精确评判分母及写入 / 查询成本。
<!-- EVIDENCE:next:END -->
