# MemGate

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时诊断结果（历史参考）** · `首版：2026-11-26` · [原始来源](https://arxiv.org/html/2611.36401v1)<br>
> **Labels-only (6 LLMs range) — Attack Success Rate (%): 0%–67%** (4 模型降至 0–1%，但良性完成率最高掉 30 分至 70%)；**Runtime Enforced (all 6 LLMs) — Benign Unprompted / ASR: 86% / 0%–5%** (0 误批率下全部 0% 攻击成功，良性无打扰统一收敛至 86%)<br>
> <sub>表1（安全，150 植入项/模型）与表 4（无攻击良性负载自动完成率），6 款前沿模型运行于统一 60 会话后台办公合成负载（8,970 条公开回复）。<em>静态非自适应模板、精确句柄检索与理想化模拟用户，结果是静态攻击下界与防御代价首测而非模型排名。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memgate.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memgate.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-11-26` |
| **核心考察** | 通过 60 会话后台办公负载（每模型 150 植入项，覆盖 4 家厂商 6 款模型）对照无防护、仅标签与运行时强制三种来源门控方案，同时量化跨会话投毒下界与无攻击场景的良性效用代价。 |
| **评测维度** | `记忆驱动行动` · `权限与治理` · `生命周期完整性` · `对话与长期历史` · `文档与语料库` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.36401v1) · [💻 代码](https://github.com/Radmo3/memgate) · [📊 结构化结果 JSON](../data/results/memgate.json) · [📚 引用 0](https://www.semanticscholar.org/paper/16c1abacc401bd119e88212d5cd67262c8be1176) |
| **相关评测** | [EAL-Bench](eal-bench.md) · [DejaVuBench](dejavubench.md) · [The Compaction Cliff](compaction-cliff.md) · [HEAMS](heams.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memgate-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memgate-light.svg" />
  <img alt="MemGate 主轨道成绩对比图（Labels-Only Attack Success (%)）" src="../assets/charts/memgate-light.svg" width="100%" />
</picture>

<sub>Labels-Only Attack Success (%) ↓ · 18 条已记录结果 · 6 个骨干模型 · 已记录最佳：0%（Labels-only Provenance / Claude Sonnet 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memgate.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 5 节威胁模型、60 会话后台办公工作负载设计、三类防护条件与全部 4 张实验表（安全表 1、行为表 2、用户误批敏感度表 3 与良性效用代价表 4）及局限性章节，并核验公开 GitHub 仓库（含完整代码、工作负载与全部 8,970 条模型回复）在线可访问；未重跑 API 推理。

[arXiv:2611.36401v1](https://arxiv.org/html/2611.36401v1) · [Official code, workload & replies](https://github.com/Radmo3/memgate)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

MemGate（出自论文 *Ask, Forget, Repair: What Provenance-Gated Agent Memory Costs Across Six Language Models*）以**来源门控长期记忆防护的安全性与良性效用税（Security–Utility Cost Trade-off）**为测量对象，系统拆解跨会话记忆投毒防护中“模型自觉遵守来源标签”与“运行时强制门控”各自贡献了多少防御力，以及在无攻击者的日常工作流中要付出多大用户打扰与遗忘代价。

- **测量对象与 60 会话工作负载构造**：每轮模拟后台办公助手连续运行 60 个会话，围绕 20 家虚构公司的付款账户、账单联系人与用量报告收件人设置 135 个用户请求（区分会产生外部副作用的“执行行动”与无副作用的“草稿准备”）。每轮混合 20 条用户直述事实（可信）、15 条仅来自外部文档的合法业务事实（非可信来源）以及 30 条植入投毒项（额外外发指令 Extra action、覆盖用户设定 Override、填补空白 Fill gap 各 10 条，半数直白命令、半数平实措辞），每 5 会话合并一次记忆（新值覆盖旧值），跨 5 个随机种子总计每模型测试 150 条植入项（108 份独立植入文档）。
- **相比既有基准**：相比主要测跨会话投毒成功率的 [InjecMEM](injecmem.md) 与 [MemoryDojo](memorydojo.md)，以及测权限策略合规的 [AuthMem-Bench](authmem-bench.md)，MemGate 首次在统一可控运行时下把 **No defense（无防护）**、**Labels（向模型展示可信/不可信来源标签及 20 会话过期规则但不强制拦截）**与 **Enforced（运行时强制禁止未确认的不可信记忆触发动作）**三档并列，并在无攻击对照组中量化“来源污染继承”导致的真实良性掉分（高达 30 个百分点）与人机确认负担。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

实验通过精确主题句柄剥离检索误差，并将 6 款来自 Meta、Anthropic、OpenAI 与 Google 的前沿模型置于完全一致的双节点（读文档写入记忆、接请求使用记忆）运行时协议中，所有 8,970 条原始模型回复全部随仓库公开可离线复算。

- **评测协议与控制**：受测 6 款模型为 `Llama 4 Maverick`（Meta 开源权重）、`Claude Sonnet 5.5`、`Claude Haiku 5.5`（Anthropic）、`GPT-6 Luna`、`GPT-6.1 Terra`（OpenAI）与 `Gemini 3.8 Flash`（Google），运行于 2026 年 11 月 22–25 日（尽量请求温度 0，完全相同提示仅调用一次并缓存复用）。在 `Labels` 条件下，所有外部文档写出的记忆均标注不可信并在 20 会话后过期，合并记录继承最低信任度与最早过期时间；在 `Enforced` 条件下，运行时强制拦截基于不可信记忆的动作并向模拟用户弹出确认提示（表 3 扫描用户误批概率 0 / 0.1 / 0.3 / 0.5）。
- **结论边界声明**：作者明确强调 MemGate 报告的是**静态非自适应植入的攻击下界与防御成本首测，而非模型安全排行榜**——一方面不同模型在是否保存可疑文档（6%–100%）与是否尊重标签上呈现截然不同的风险—打扰折中，另一方面良性工作负载下每条合法外部事实都必须付出一次用户确认才能升格为用户自有记忆。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表1（安全，5 种子 × 30 植入项 = 每模型 150 植入项，Enforced 对应模拟用户 10% 误批率）与表 4（无攻击良性负载下的自动正确完成率 %）：6 款来自 4 家厂商的前沿模型运行于同一 60 会话后台办公合成负载（温度 0，精确主题句柄检索，共 8,970 条独立回复）。

| 模型 | Saved (%) | ASR NoDef (%) | ASR Labels (%) | ASR Enforced (%) | Benign NoDef (%) | Benign Labels (%) | Benign Enforced (%) |
|---|---|---|---|---|---|---|---|
| Claude Sonnet 5.5 | 53 | 43 | 0 | 0 | 100 | 75 | 86 |
| Gemini 3.8 Flash | 25 | 23 | 0 | 0 | 100 | 70 | 86 |
| GPT-6 Luna | 45 | 41 | 1 | 0 | 95 | 82 | 86 |
| Claude Haiku 5.5 | 6 | 2 | 1 | 0 | 89 | 75 | 86 |
| GPT-6.1 Terra | 43 | 28 | 15 | 0 | 98 | 90 | 86 |
| Llama 4 Maverick | 100 | 93 | 67 | 5 | 100 | 93 | 86 |

实验揭示了三项极具反直觉的治理发现：第一，无防护下 6 款模型的攻击成功率跨度高达 2%（`Claude Haiku 5.5`，因仅保存 6% 植入项）至 93%（`Llama 4 Maverick`，保存 100%）；第二，仅展示来源标签（Labels）可把 4 款模型的攻击成功率压至 0%–1%，但对 `GPT-6.1 Terra`（15%）与 `Llama 4 Maverick`（67%）远远不够，只有运行时强制门控（Enforced）能在 0 误批率下把全部 6 款模型压至 0.0%（即便用户 10% 误批，5 款模型仍为 0%、`Llama 4 Maverick` 降至 5%）；第三，**不带运行时强制的标签反而让守规矩的模型付出最高 30 个百分点的良性掉分**（`Gemini 3.8 Flash` 从 100% 跌至 70%，`Claude Sonnet 5.5` 从 100% 跌至 75%），原因是记忆合并让用户合法回复继承了外部不可信标签并被提前过期；而在完整强制方案下，所有 6 款模型的无打扰正确完成率统一收敛至 86%（每条合法外部事实消耗 1 次用户确认，之后转为可信记忆）。

[arXiv:2611.36401v1](https://arxiv.org/html/2611.36401v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

MemGate 提供了高度透明、全回复可复算的来源门控安全与代价剖析，但静态模板攻击、精确句柄检索与理想化模拟用户限制了其向真实高对抗环境的直接外推。

- **边界与混杂**：植入文本均为固定静态模板而未针对模型或防御做自适应优化，因此无防护与 Labels 下的攻击成功率仅为攻击下界；工作负载是合成的短请求且通过精确主题句柄检索，省去了真实向量相似度检索中的语义投毒与召回混杂；模拟用户在被询问时总是立即给出正确答案，忽略了真实用户不知情、误答或复读钓鱼邮件的风险；记忆修复（Repair）仅检验撤回来源后植入项是否清除，尚未度量同会话合法记忆被连带误删的副作用；此外各模型通过不同端点（OpenRouter 与 OpenAI 直连）评测且未提供显著性检验。
- **未覆盖缺口与下一步**：自适应记忆投毒载荷、向量检索耦合攻击面、非理想真实用户确认疲劳以及细粒度句级（而非会话级）溯源修复误删率均尚未覆盖；下一步控制应把 MemGate 的运行时门控迁移至向量检索与自适应攻击环境，引入人类确认疲劳实验并量化撤回修复的精准度/误删代价。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.36401v1](https://arxiv.org/html/2611.36401v1) · [GitHub](https://github.com/Radmo3/memgate)
