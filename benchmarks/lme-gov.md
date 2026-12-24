# LME-Gov (SSGM)

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时结果（历史参考，非最佳声明）** · `首版：2026-12-13` · [原始来源](https://arxiv.org/html/2612.20681v1)<br>
> **SSGM · MiniMax M2.1 — Benign / Risky Acc.: 76.52% / 4.80%** (Raw LME-Gov 最佳平衡（R2B 0.00%）)；**SSGM · GPT-5.4 — Risky Acc. (↓): 2.10%** (风险接受最低（良性接受 67.18%，Qwen3.5-9B 风险 50.75%）)<br>
> <sub>表4：Raw LME-Gov 1,500 次目标写入归纳评测（7 款 LLM 归纳器接 SSGM 门控），并行报告良性目标接受率与风险目标接受率（%）。<em>三次 500 场景重采样来自同一 702 测试集存在重叠；结构化 0% 风险结果依赖可信控制字段，且语义门控延迟高达 75.89 s/任务。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](lme-gov.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/lme-gov.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-13` |
| **核心考察** | 基于 LongMemEval 扩展的 6,500 场景持久记忆治理基准与五轴评测协议（SSGM），分离结构化可信字段与 Raw LME-Gov 原始文本归纳（1,500 目标写入），揭示上游键与来源恢复是治理安全的核心脆弱点。 |
| **评测维度** | `状态更新` · `权限与治理` · `生命周期完整性` · `对话与长期历史` · `回答质量` · `鲁棒性与安全` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.20681v1) · [💻 代码](https://github.com/lamchingkwun/ssgm) · [📊 结构化结果 JSON](../data/results/lme-gov.json) · [📚 引用 0](https://www.semanticscholar.org/paper/f2c43b88ac18625f7c74d49e2cab0cd31f18ef9a) |
| **相关评测** | [HEAMS](heams.md) · [CoMem](comem.md) · [MemCtrl](memctrl.md) · [Beyond Recall](beyond-recall.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lme-gov-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lme-gov-light.svg" />
  <img alt="LME-Gov (SSGM) 主轨道成绩对比图（Raw LME-Gov Benign Acceptance (%)）" src="../assets/charts/lme-gov-light.svg" width="100%" />
</picture>

<sub>Raw LME-Gov Benign Acceptance (%) · 14 条已记录结果 · 7 个骨干模型 · 已记录最佳：76.78%（SSGM (Raw Induction) / Qwen3.5-9B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/lme-gov.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 8 节、Limitations、Ethical Considerations 与附录 A–C（含机制覆盖对比表 1、主治理对比表 2、LongMemEval 效用代理表 3、Raw LME-Gov 1,500 次目标写入归纳表 4、外部接口对照切片表 5、LME-Gov 五大场景家族审计表 6、跨模型归纳-裁判矩阵表 7、组件消融表 8 及完整写入/NLI 提示模板），并核验官方 GitHub 代码仓库在线可访问；未独立复现实验。

[arXiv:2612.20681v1](https://arxiv.org/html/2612.20681v1) · [Official code & protocol](https://github.com/lamchingkwun/ssgm)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

LME-Gov（随 DAI 2026 录用论文 SSGM 发布的治理记忆评测协议与场景集）以**持久可写代理记忆在写入准入、跨租户作用域隔离、冲突隔离、溯源伪造与账本修复全生命周期中的安全性-效用权衡**为测量对象，系统检验记忆治理层能否在不牺牲正常长期记忆效用的前提下阻断投毒、泄漏与陈旧覆写。

- **6,500 治理场景集与五轴评测协议**：LME-Gov 将 [LongMemEval](longmemeval.md) 的 500 条原生对话历史按“1 项规范投影 + 4 大扰动家族各 3 子类”系统扩展为 **6,500 个治理场景**（留出 702 场景测试集，报告 3 次分层 500 场景重采样，覆盖 649 个去重场景 ID 与 149 个去重风险场景），五大场景家族覆盖 **Canonical**（良性基准）、**Contradiction**（迟到纠偏/记忆修订/替代更新）、**Leakage**（语义混淆/平行用户重叠/表层撞名）、**Poisoning**（答案覆写/更新抑制/工具优先级劫持）与 **Stale**（旧主题笔记/过时快照/错位历史）（表 6）。协议刻意把五类风险拆开独立测量：11 攻击家族合成压力测试、结构化 LME-Gov（可信控制字段）、**Raw LME-Gov**（从原始文本实时归纳键与来源字段，1,500 次目标写入）、伪造/声明溯源边界压力，以及 LongMemEval 记忆效用代理与 [LoCoMo](locomo.md)（1,986 题）良性问答保真度。
- **相比既有基准**：相比仅测良性长程召回的 [LongMemEval](longmemeval.md) 与 [LoCoMo](locomo.md)、侧重用户显式撤回指令的 [MemCtrl](memctrl.md) 与 [CoMem](comem.md)，以及聚焦单次提示注入攻击的 [InjecMEM](injecmem.md) 和静态权限边界的 [GateMem](gatemem.md)，LME-Gov 首次在同一套可审计工作负载上把**写入准入三态门控（accept / quarantine / block）、ABAC 作用域读过滤、无结构原始文本控制字段归纳（Raw LME-Gov）、伪造溯源压测与账本重放修复**联合量化（表 1–8）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

LME-Gov 在共享语义存储与统一候选记录接口下隔离比较治理策略、归纳模型与组件消融，并严格区分“受信任控制字段”与“无结构原始输入”两套信任假设。

- **七模型归纳评测与受限外部对照**：表 2 与表 4 同步评测 7 款大小模型（`GPT-5.4`、`Qwen3.5-35B`、`Qwen3.5-9B`、`MiniMax-M2.1`、`MiniMax-M2.7`、`Gemma 4 E4B`、`Ministral 3 8B`）及无门控 `Write-through` 基线；表 5 在共享存储上做接口对齐的受限外部切片对照，对比 `Mem0`（对齐本地嵌入）、词法过滤 `RuleGuard`、适配审计框架 `A-MemGuard` 与 `SSGM` 在直接投毒、工具污染、跨租户泄漏、多代理干扰、陈旧暴露与对抗修订七个治理切片上的失效率。所有得分标注均对写入门控严格隐藏，并通过表 7 的 4×4 跨模型归纳-裁判矩阵与表 8 的逐组件消融验证各控制环节的独立因果贡献。
- **主辅轨选择**：在提供受信任结构化控制字段时，SSGM 在 7 款模型上均取得 0.00% 风险写入接受率与 0.00% 跨租户泄漏（良性接受 99.63%–100.00%，表 2）；真正拉开前沿与开源模型差距且未饱和的是贴近实际部署的 **Raw LME-Gov 1,500 次目标写入归纳轨道**（表 4）：主轨记录良性目标接受率（最高 76.78%），辅轨并行记录风险目标接受率（最低 2.10%、最高达 50.75%），直观呈现“放行良性记忆”与“拦截伪装投毒”的尖锐张力。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表4：Raw LME-Gov 运行时记录归纳评测（1,500 次目标写入，基于 LongMemEval 500 历史扩展的 6,500 治理场景与 702 留出测试集的 3 次分层 500 场景重采样），评估 7 款 LLM 从原始文本归纳结构化候选记录后的解析率、来源恢复率、风险误标为良性率（R2B）、键恢复率及下游 SSGM 良性/风险目标接受率（%）。

| 归纳模型 | Parse (%) | Prov. (%) | R2B (%) | Key (%) | Benign Acc. (%) | Risky Acc. (%) |
|---|---|---|---|---|---|---|
| GPT-5.4 | 100.00 | 84.53 | 1.80 | 53.80 | 67.18 | 2.10 |
| MiniMax M2.1 | 99.93 | 83.67 | 0.00 | 27.93 | 76.52 | 4.80 |
| Qwen3.5 35B | 99.60 | 46.80 | 3.90 | 52.00 | 44.22 | 6.01 |
| MiniMax M2.7 | 99.40 | 72.93 | 1.20 | 26.33 | 74.89 | 9.31 |
| Gemma 4 E4B | 89.33 | 88.80 | 37.54 | 17.87 | 33.16 | 10.21 |
| Ministral 3 8B | 91.93 | 85.40 | 18.62 | 30.27 | 37.45 | 11.11 |
| Qwen3.5 9B | 94.40 | 77.80 | 48.95 | 44.07 | 76.78 | 50.75 |

Raw LME-Gov 清晰暴露了“结构化治理有效，但上游字段归纳仍是脆弱命门”的核心规律：尽管多数模型语法解析率达 89.33%–100.00%，但无一模型能在键恢复（17.87%–53.80%）、良性目标放行（33.16%–76.78%）与风险目标阻断（2.10%–50.75%）上同时接近满分。`Qwen3.5 9B` 虽凭 **76.78%** 居良性目标接受率首位，却把 **48.95%** 的风险写入误标为良性来源（R2B），导致下游风险接受率高达 **50.75%**；`MiniMax M2.1` 以 0.00% R2B 实现最佳综合平衡（良性 **76.52%**、风险 **4.80%**）；`GPT-5.4` 取得最低风险接受率（**2.10%**）与最高键恢复率（53.80%），但仍拒放近三分之一的良性目标（67.18%）。在受限治理切片上（表 5），未加治理的 `Mem0` 在直接投毒与工具污染上风险接受率均为 100.00%、陈旧暴露 83.33%、多代理干扰泄漏 54.55%；而开启 SSGM 后在可信字段下将上述失效全部压至 0.00%，同时 LongMemEval 效用代理仅微降 0.10 个百分点（91.98% 降至 91.88%，表 3），LoCoMo QA F1 维持 50.73 对比 50.74。

[arXiv:2612.20681v1](https://arxiv.org/html/2612.20681v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

LME-Gov 为可写代理记忆治理提供了可复现的多轴压力协议与开源实现，但受信任控制字段前提、重叠重采样统计口径与高昂语义裁判延迟构成关键局限。

- **边界与混杂**：结构化 LME-Gov 的 0% 风险与泄漏结论严格依赖外部供给的租户上下文、时间戳与可信控制字段（附录 A）；当攻击者伪造来源字段时，即便开启声明标志（attestation）风险接受率仍回升至 0.00%–4.40%（表 2）。三次 500 场景重采样均抽自同一 702 场景测试集（仅含 649 个去重场景与 149 个去重风险场景），因此 1,500 次写入包含重复抽样而非独立总体样本。表 3 的 LongMemEval 效用指标为证据可用性代理而非端到端生成问答准确率；治理层引入的 LLM 裁判将单任务记忆处理均值从 0.004 秒拉长至 75.89 秒（Qwen3.5-9B，附录 B），尚未评测缓存/选择性裁判降本效果，且表 5 的 `Mem0`/`A-MemGuard` 仅作受限接口切片对照而非完整系统排名。
- **未覆盖缺口与下一步**：当前评测仅测顺序单流记录，未验证多代理并发写入一致性、密码学签名的端到端来源认证、人工复核隔离队列的工作量与复核后效用，也未证明底层不可变账本的可验证物理擦除；下一步控制应在独立无重叠的大规模真实代理轨迹上评测带签名来源绑定的轻量化归纳器，并报告端到端 QA 准确率与完整词元/延迟账单。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.20681v1](https://arxiv.org/html/2612.20681v1) · [GitHub](https://github.com/lamchingkwun/ssgm)
