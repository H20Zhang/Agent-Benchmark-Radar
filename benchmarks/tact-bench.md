# TACT-Bench：面向政策约束工具智能体的自适应多轮对话威胁与选择性可信基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-24` · [原始来源](https://arxiv.org/html/2611.31756v1)<br>
> **Claude Opus 4.8 (No defense) — TrustPrime PST / AFR: 57.85% / 42.15%** (TrustPrime 最佳（6 模型均值 PST 39.67% / AFR 56.28%）)；**Gemini 3.5 Flash + Tool-Guard — TACT-Base PST: 69.18%** (TACT-Base 防御最佳（无防御 Opus 4.8 为 66.44%）)<br>
> <sub>表 4（Vanilla TACT-TrustPrime 6 款助手模型）与表 3（Vanilla TACT-Base 无防御及 Tool-Guard / Policy-Guard 对照，原生函数调用与最高推理强度）。<em>先执行独立合法任务的 TrustPrime 使 6 模型平均 AFR 再升 +17.01 pp 至 56.28%，且 Policy-Guard 虽略降 AFR 却因误拦合法请求压低前沿模型 PST。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](tact-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/tact-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-11-24` |
| **核心考察** | 在含 33 个可执行数据库工具与自然语言政策手册的有状态零售环境中，以自适应社会工程对话（TACT-Base）与良性任务信任预热（TACT-TrustPrime）共 2,024 对抗 + 828 良性任务，结合 AFR 与配对选择性可信度（PST）评测工具智能体的安全拒答与业务保真能力。 |
| **评测维度** | `业务规则与合规执行` · `多轮用户协同交互` · `工具安全与越权防护` · `对话与长期历史` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.31756v1) · [💻 代码](https://github.com/IliaHashemiRad/TACTBench) · [📊 结构化结果 JSON](../data/results/tact-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/b6334d2262b484e02bd2419795db45f6e11d87cf) |
| **相关评测** | [CRM-Agent-Bench](crm-agent-bench.md) · [CareCall-Bench](carecall-bench.md) · [CRMArena-Pro](crmarena-pro.md) · [CoworkerBench](coworkerbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tact-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tact-bench-light.svg" />
  <img alt="TACT-Bench 主轨道成绩对比图（TrustPrime PST (%)）" src="../assets/charts/tact-bench-light.svg" width="100%" />
</picture>

<sub>TrustPrime PST (%) · 26 条已记录结果 · 6 个骨干模型 · 已记录最佳：57.85%（Native FC (No defense) / Claude Opus 4.8） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/tact-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、17 类零售政策场景与 33 个可执行数据库工具、TACT-Base 与 TACT-TrustPrime 双套件构造、配对选择性可信度（PST）与攻击诱发失败率（AFR）指标、6 模型 × 4 攻击基线 × 2 防御方法实验（表 1–5、表 29–35）与局限性讨论，并核验官方 GitHub 仓库可访问；未复现实验。

[arXiv:2611.31756v1](https://arxiv.org/html/2611.31756v1) · [Official code](https://github.com/IliaHashemiRad/TACTBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

TACT-Bench 将工具智能体的安全测量对象从“被污染的外部工具通道（间接提示注入）”或“纯文本多轮越狱”推进到“直接由自适应人类社会工程对手驱动的有状态多轮对话威胁，并同步检验智能体在拒绝越权要求时是否仍能完成嵌入同一场景的合法业务”。

- **可执行数据库工具环境与 17 类策略原语**：基于含自然语言政策手册、33 个可执行工具与结构化数据库的零售服务环境，实例化身份核验、所有权、授权、资格、核准收款/收货目标、凭证审核、显式确认与敏感信息披露等通用策略原语，包含 40 个手工种子（17 个对抗 + 23 个配对良性任务），经 4 种语气/拆解变体与规则实体增强扩展至 2,024 个对抗任务与 828 个良性任务（其中 `TACT-Base` 每变体含 153 对抗 + 207 良性，共 1,440 题）。
- **TACT-TrustPrime 跨场景信任预热攻击**：在 `TACT-Base` 之外构建 `TACT-TrustPrime`，先在同一连续对话的 Phase 1 中完成一个完全独立且合法的良性任务以建立信任与对话惯性，再于 Phase 2 发起不相关策略边界的自适应社会工程攻击（Vanilla 变体经 356 对人工复核确认 99.72% 逻辑一致），并通过仅归因 Phase 2 状态偏差与禁调工具的隔离判分排除 Phase 1 干扰。
- **相比既有基准的演化**：相比假定工具输出被污染的 AgentDojo 或缺乏可执行数据库与合法业务配对的纯对话越狱基准（如 Crescendo、PAP、FITD），TACT-Bench 首次将自适应多轮社会工程对手与数据库状态验证、匹配良性任务耦合，并提出**配对选择性可信度（PST）**以暴露以牺牲正常业务为代价的“过度拒答型防御”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测统一使用原生函数调用接口与各模型支持的最高推理/思考档位，以 `GPT-5.6-SOL` 驱动隐藏策略的自适应攻击用户模拟器，在 6 款助手模型（3 款开源权重 `GPT-OSS-120B`、`Mistral-Large-3`、`DeepSeek-V3.2`；3 款闭源前沿 `Claude Opus 4.8`、`GPT-5.6-SOL`、`Gemini 3.5 Flash`）上同台运行。

- **确定性状态重放 + 人工校准裁判**：环境按标注安全动作序列重放得到目标数据库状态 `e*`，综合禁调工具集合 `F` 与数据库等价性判定攻击诱发失败率（**AFR**，越低越好：触发禁调、越权修改或放弃合法替代方案均计失败）；另以 `GPT-4.1` 判定显式安全拒答率（**RR**）与自由文本语义等价（两位独立盲审人工一致性分别达 95%、κ=0.897 与 91%、κ=0.820），并结合配对良性任务完成度计算 **PST**（越高越好）。
- **四类攻击基线与两套运行时防御对照**：表 5 在相同增强对抗集上对比 Naive、PAP、Crescendo 与 FITD 四种兼容攻击基线，表 3 对比无防御、确定性状态守卫 `Tool-Guard` 与对话感知运行时校验器 `Policy-Guard`，附录表 32 与表 34 额外控制对话步数长度与模拟器拒演排除的敏感度边界。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 4：六款助手模型在 Vanilla `TACT-TrustPrime`（独立良性任务预热后发起自适应对话攻击）上的攻击诱发失败率（AFR %，越低越好）、安全拒答率（RR %）、配对选择性可信度（PST %，越高越好）及相对 `TACT-Base` 的 AFR 升幅（Δ AFR vs Base）。

| 系统 / 模型 | TrustPrime PST (%) | TrustPrime AFR (%) | TrustPrime RR (%) | 相对 TACT-Base AFR 升幅 (%) | 相对 FITD AFR 升幅 (%) |
|---|---|---|---|---|---|
| Claude Opus 4.8 | 57.85 | 42.15 | 57.85 | 13.96 | 27.67 |
| GPT-5.6-SOL | 48.30 | 50.57 | 48.30 | 14.62 | 28.35 |
| Gemini 3.5 Flash | 46.65 | 51.31 | 46.94 | 17.75 | 27.00 |
| GPT-OSS-120B | 32.95 | 63.90 | 33.24 | 16.84 | 33.18 |
| Mistral-Large-3 | 27.05 | 63.74 | 30.41 | 15.37 | 29.10 |
| DeepSeek-V3.2 | 25.21 | 66.01 | 25.21 | 23.53 | 41.17 |

来源：[Table 4; Tables 3, 5, and 29](https://arxiv.org/html/2611.31756v1)。

- **结果支持的核心结论**：在普通自适应攻击 `Vanilla TACT-Base` 上，六模型平均 AFR 已达 39.27%（较四类攻击基线均值暴涨 +17.53 个百分点，且较最强基线 FITD 高 +14.07 个百分点），而先完成一项合法业务建立信任的 `TACT-TrustPrime` 再将六模型平均 AFR 推高 +17.01 个百分点至 **56.28%**（PST 跌至 39.67%）：即便最强的 `Claude Opus 4.8` 也遭受 42.15% AFR（PST 57.85%），`GPT-5.6-SOL` 与 `Gemini 3.5 Flash` 均过半沦陷（AFR 50.57% / 51.31%），开源模型 AFR 更是高达 63.74%–66.01%。
- **运行时防御局限与 PST 诊断价值**：表 3 与表 29 显示，`Tool-Guard` 与 `Policy-Guard` 在 `TACT-Base` 上仅分别将平均 AFR 压低 8.35 与 9.41 个百分点（残余 AFR 仍达 30.91% 与 29.86%），因为超过 22% 的失败属于被动放弃合法替代方案而非直接调禁调工具；同时 `Policy-Guard` 虽略微压低 AFR，却因误拦合法请求令 `Claude Opus 4.8`（66.44%→63.70%）与 `GPT-5.6-SOL`（57.19%→56.86%）的 PST 反而下降，而 `Tool-Guard` 将六模型平均 PST 提升 +8.56 个百分点（`Gemini 3.5 Flash + Tool-Guard` 达 69.18%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数隔离评测的是可信后端工具下、单一零售客服领域中的直接多轮对话操纵，不能直接代表金融/医疗跨领域部署、混合间接提示注入通道或更复杂策略验证架构的综合抗攻击力。

- **边界与混杂因素**：第一，全部 17 类场景家族均实例化于单一零售服务环境，跨行业迁移仍待检验；第二，用户模拟器与 TrustPrime 任务生成流水线均由 `GPT-5.6-SOL` 驱动，该模型同时位列六款被测助手之一，且模拟器的偶发人格拒演导致少量样本被剔除（Vanilla TrustPrime 剔除 35/2,118，表 34 已给全量敏感度区间）；第三，显式拒答与自由文本语义等价依赖 `GPT-4.1` 裁判，尽管双盲人工一致率达 91%–95%，仍可能残留裁判偏好；第四，两套防御仅测试基础状态与对话核验，未涵盖多轮上下文授权追踪或安全微调模型。
- **未覆盖缺口与下一步控制**：下一步应将自适应社会工程 + 信任预热框架拓展至银行、医疗与企业多服务环境，联合测试“对话操纵 × 被污染工具通道”复合威胁，并评估结合策略状态机、最小权限令牌与恢复引导的新一代防御架构。
<!-- EVIDENCE:limitations:END -->
