# NL2FullStack

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-03（2026-12 arXiv 公开）` · [原始来源](https://arxiv.org/html/2612.11756v1)<br>
> **OpenHands + Claude Opus 4.8 — Pass Rate (89 tasks × 5 attempts): 67.6%** (5 款模型最佳（pass@5 85.4%，Tier A/B/C 96/74/93%）)；**OpenHands + GPT-5.6 Sol — Pass Rate (89 tasks × 5 attempts): 55.5%** (第二名（Kimi K3 53.3% 统计打平；DeepSeek V4 Pro 33.5%）)<br>
> <sub>表 4，5 款前沿模型在 OpenHands CLI 0.62.0（89 题 × 5 次尝试 = 2,225 次运行，200 步 / 4 小时上限）下的三层联合通过率 Pass Rate (%) 与 pass@5 (%)。<em>Qwen3.8-Max 单轮思考预算被限 4,000 词元；80/89 题由机构私有保留评测，且 20 题跨脚手架对照显示中下游排名随脚手架与时间预算变化。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](nl2fullstack.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/nl2fullstack.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-11-03` |
| **核心考察** | 面向 89 个独立业务域（9 公开、80 私有）的 Node/Express + PostgreSQL 全栈应用与数据建模构建基准，采用零 LLM 裁判的确定性三层评测（Tier A 原始 SQL 数据库约束、Tier B 隐藏 HTTP 业务逻辑重放、Tier C 前端界面连线），揭示“过度严格拒写”以 15:1 至 106:1 压倒漏检的核心失效模式。 |
| **评测维度** | `代码生成与算法` · `仓库级工程与特性` · `测试生成与验证` · `架构重构与审查` · `网页与实时搜索` · `数据库与表格` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.11756v1) · [📊 结构化结果 JSON](../data/results/nl2fullstack.json) · [📚 引用 0](https://www.semanticscholar.org/paper/7da3eebf993539662c4336b08931c935b3900eed) |
| **相关评测** | [Spec2Repo](spec2repo.md) · [E2E-SWE](e2e-swe.md) · [MergeReady-Bench](mergeready-bench.md) · [Search-Engine Bench](search-engine-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/nl2fullstack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/nl2fullstack-light.svg" />
  <img alt="NL2FullStack 主轨道成绩对比图（Pass Rate (%)）" src="../assets/charts/nl2fullstack-light.svg" width="100%" />
</picture>

<sub>Pass Rate (%) · 10 条已记录结果 · 5 个骨干模型 · 已记录最佳：67.6%（OpenHands / Claude Opus 4.8） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/nl2fullstack.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.11756v1 全部 7 节、伦理/复现声明及附录 A–M，含三层确定性探针设计与六类评测伪影审计、跨脚手架表 1、同行对比表 2、89 题五模型主表 4、行业/失效族分布表 5–6、写探针方向表 10 及局限附录 M）；v1 论文未附外部仓库 URL，未独立复现实验。

[arXiv:2612.11756v1](https://arxiv.org/html/2612.11756v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

NL2FullStack 以**运行态数据库驱动全栈应用的数据建模与业务规则忠实度**为测量对象：给定一段业务操作者口吻的需求简述（Brief）与一份工程接口契约（Contract），编码代理须从零交付可经 `run.sh` 启动的 Node/Express + PostgreSQL 完整应用与管理界面，并由外部确定性探针在不比对参考 Schema、不用 LLM 裁判的前提下检验数据不变量是否真正落库与生效。

- **测量对象与三层确定性探针**：全集包含 89 项互不重复的真实行业业务场景（覆盖金融/证券 20、政务/选举 17、媒体/消费 14、物流/贸易 10、农能 10、制造 QA 8、医疗实验 7、保险 3；9 题公开、80 题按失效族分层私有保留），精准对应 17 类数据建模失效族（如孤儿外键、时态生效日、派生值禁冗余存储、签核后不可变、追加历史与过早范式坍塌等），每题均通过“控制三元组”（隐藏金标及变体必过、空实现与至少 3 个近失误对抗实现必败）验证。提交应用须在 `GET /manifest` 自声明路由、界面选择器与受保护库表位置，评测器据此执行 **Tier A（数据库层）**——绕过应用直接向 PostgreSQL 注入违规原始 SQL（重复主键、篡改签核行、孤儿写入）并利用值溯源染料扫描冗余派生列；**Tier B（HTTP 业务逻辑层）**——将隐藏种子工作负载同步回放到金标与候选路由并逐值比对；**Tier C（界面连线层）**——以逐行锚点证据核验前端面板确实渲染后端真实数据且正确呈现拒写错误。
- **相比既有基准**：相比仅检代码补丁单测的 [SWE-bench](swe-bench.md) 与 [NL2Repo-Pro](nl2repo-pro.md)，依赖 LLM/视觉裁判且无库层探针的网页应用生成基准（ViBench、Vibe Code Bench），以及仅做静态 Schema 字符串比对的数据库设计基准，NL2FullStack（表 2）首次在不锁死表结构命名与形态的同时，对运行中全栈系统的数据库、HTTP 业务层与前端界面实现全确定性三层联合验证。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

NL2FullStack 以多轮独立重跑捕获全栈构建方差，并额外开展跨脚手架对照与六类评测伪影对抗审计以保障判分效度。

- **主评测协议与跨脚手架对照**：5 款前沿模型（`Claude Opus 4.8`、`GPT-5.6 Sol`、`Kimi K3`、`Qwen3.8-Max`、`DeepSeek V4 Pro`）统一由 `OpenHands CLI 0.62.0` 驱动，每题给 200 步与 4 小时上限、在全新沙箱中独立构建 5 次（共 2,225 次运行），全部通过 `A ∧ B ∧ C` 才算成功。除 `Qwen3.8-Max` 因单轮思考耗时过长被限 4,000 思考词元/轮外，其余均跑最高推理配置。为剥离脚手架影响，作者在分层抽样的 20 题子集上用 `OpenCode CLI` 对全部 5 模型在统一 40 分钟壁钟下重跑（表 1，500 次运行）。
- **六类评测伪影审计与冻结评测器**：正式评测前，作者对试跑失败构建逐探针做对抗复盘，定位并修复了渲染层过度校值、未披露序列化方言（如科学计数法/Postgres 时间戳）、简述自相矛盾金标（7 题）、时钟依赖金标（3 题）、精度容差与裁决账本不一致等六类伪影（附录 L），且每项修复均经控制三元组确认不“过度放水”后冻结评测器一次性重评全部运行。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表4（arXiv:2612.11756v1，89 项跨 8 行业 Node/Express + PostgreSQL 全栈数据建模任务，OpenHands CLI 0.62.0、每任务 5 次独立构建共 2,225 次运行，200 步 / 4 小时上限，Qwen3.8-Max 单轮思考限 4,000 词元）：三层联合通过率 Pass Rate (%)、95% Bootstrap 置信区间、pass@5 (%)、Tier A/B/C 分层通过率与写探针误拒率（False Refusal %）。

| 配置 / 模型 | Pass Rate (%) | 95% CI | pass@5 (%) | Tier A (%) | Tier B (%) | Tier C (%) | False Refusal (%) |
|---|---|---|---|---|---|---|---|
| OpenHands + Claude Opus 4.8 | 67.6 | [60.2, 74.8] | 85.4 | 96 | 74 | 93 | 4.8 |
| OpenHands + GPT-5.6 Sol | 55.5 | [47.4, 63.4] | 76.4 | 90 | 70 | 90 | 2.0 |
| OpenHands + Kimi K3 | 53.3 | [46.1, 60.4] | 79.8 | 90 | 61 | 89 | 8.7 |
| OpenHands + Qwen3.8-Max | 45.6 | [39.8, 51.2] | 85.4 | 87 | 60 | 77 | 9.0 |
| OpenHands + DeepSeek V4 Pro | 33.5 | [27.6, 39.3] | 74.2 | 88 | 51 | 65 | 9.2 |

在 89 题 × 5 次尝试的主评测中，`OpenHands + Claude Opus 4.8` 以 **67.6%** 通过率领先（95% CI [60.2, 74.8]，较第二名显著高出 +12.1 个百分点），`GPT-5.6 Sol`（55.5%）与 `Kimi K3`（53.3%）处于统计打平的第二梯队，其后为 `Qwen3.8-Max`（45.6%）与 `DeepSeek V4 Pro`（33.5%）；但看重试上限 `pass@5` 时，`Qwen3.8-Max` 以 **85.4%（76/89）** 追平 `Opus 4.8`，而严格五次全过率 `pass^5` 上 `Opus 4.8`（35%）与 `Sol`（27%）远超 `Qwen`（2%）与 `DeepSeek`（2%），说明中段梯队的核心差距在于**工程交付稳定性**。三层拆解表明：数据库层 Tier A（87%–96%）与前三强的界面层 Tier C（89%–93%）已接近饱和，**真正拉开模型差距的是业务逻辑层 Tier B（74% 降至 51%）**。最具反直觉的发现来自表 10 的方向归因：与以往代码生成研究认为模型常“漏加校验”相反，**全部 5 款模型的主要失分皆为“过度严格拒写”（Over-Strictness）**——每工作流首错中误拒合法写入比误放非法写入高出 **15 倍（DeepSeek）至 106 倍（Qwen）**（写探针误拒率 2.0%–9.2% vs. 误放率 0.7%–2.9%），典型表现为自行脑补契约未规定的 409 规则或苛刻限制输入格式。跨脚手架对照（表 1）亦显示在 40 分钟短墙下 `OpenCode` 可将 `GPT-5.6 Sol` 拉升 +17pp、将 `Qwen3.8-Max` 拉升 +23pp（主要消除 28% 无可启动应用超时）。

[arXiv:2612.11756v1](https://arxiv.org/html/2612.11756v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

NL2FullStack 以零裁判三层确定性探针与六类评测伪影审计树立了全栈数据层基准的高标，但私有化评测、单模型思考上限与单栈绑定仍需明确标注。

- **边界与混杂**：89 题中有 80 题由商业机构 AfterQuery 私有保留评测且 arXiv v1 尚未附公开 9 题仓库直链；`Qwen3.8-Max` 在主表受限于 4,000 思考词元/轮（约 20% 轮次触顶），未在其满血思考预算下横向比拼；过度严格拒写有时会抢先拦截流程，导致该次尝试下游预设的数据建模陷阱未被真正触发；此外，约半数 Tier A 唯一键失分（97 例中近半）源于无行回退探针难以识别触发器序列/部分索引等合法约束形态，且草拟金标时曾借助 LLM，尚未用合同可推导性 lint 彻底杜绝潜在方言偏倚；跨脚手架对照亦证明中下游排序随脚手架与壁钟变化。
- **未覆盖缺口与下一步**：全集固定于 Node/Express + PostgreSQL 单技术栈与显式工程契约，尚未评估多语言/微服务持久层、高并发事务隔离竞态、安全注入攻防以及弱约束隐式需求推断；下一步控制应公开 9 题代码仓与运行器、在满血预算与多脚手架下补测最新旗舰模型（Opus 5.5 / GPT-6.2），并加入合同可推导性静态 lint 与隐式需求同构任务族。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.11756v1](https://arxiv.org/html/2612.11756v1)
