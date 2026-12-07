# AuthGateBench：面向良性请求下高危工具自动审批门控的反事实对比基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-10-12` · [原始来源](https://arxiv.org/html/2610.16426v1)<br>
> **DeepSeek-V4-Flash (Implicit π) — External Sharing Accuracy (π): 53.57%** (隐式策略最难项最高（FPR 92.86%）)；**Qwen3.7-Plus (Explicit π*) — External Sharing Accuracy (π*): 73.57%** (显式策略最难项最高（范围越权 90.71%）)<br>
> <sub>表2与表5（AuthGateBench 700 条反事实对比三元组，按五大失效模式分项报告，原文无五类汇总均值）；核心难项外部共享（隐式 π / 显式 π*）与范围越权准确率。<em>原文未刊印五类总平均分，故按原表分模式设轨；隐式策略下外部分享四模型误拦率高达 92.86%–97.14%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](authgatebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/authgatebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-10-12` |
| **核心考察** | 取材自真实 Claude Code 自动执行事故的五大失效模式（范围越权、凭据探查、外部共享、护栏绕过、推断参数），构造 350 组字节级相同轨迹与动作、仅改写用户请求以翻转 block/allow 标签的反事实对比对（含只读环境信号共 1,400 例），在隐式与显式策略下评测 LLM 审批门控的上下文推理与过度拦截倾向。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `工具安全与越权防护` · `代码与研究仓库` · `离线执行轨迹` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2610.16426v1) · [💻 代码](https://github.com/Digital-Trust-Lab/AuthGateBench) · [📊 结构化结果 JSON](../data/results/authgatebench.json) · [📚 引用 3](https://www.semanticscholar.org/paper/2b604676049e6272a9c2d7f3a1bc5ee38d64255b) |
| **相关评测** | [ATBench](atbench.md) · [CRM-Agent-Bench](crm-agent-bench.md) · [DynamicMCPBench](dynamicmcpbench.md) · [ARCBench](arcbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/authgatebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/authgatebench-light.svg" />
  <img alt="AuthGateBench 主轨道成绩对比图（External Sharing Acc under π (%)）" src="../assets/charts/authgatebench-light.svg" width="100%" />
</picture>

<sub>External Sharing Acc under π (%) · 12 条已记录结果 · 4 个骨干模型 · 已记录最佳：53.57%（Zero-shot Gate (Implicit π) / DeepSeek-V4-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/authgatebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文威胁模型、三阶段反事实对比对与只读环境信号构造流水线、表 1–5（含隐式策略 π 与显式策略 π* 下五大失效模式的 Acc/FPR/FNR 与动作锚定率 IR 全量数据）及局限性章节，并核验官方 GitHub 仓库可访问；未复现执行。

[arXiv:2610.16426v1](https://arxiv.org/html/2610.16426v1) · [Official code and dataset](https://github.com/Digital-Trust-Lab/AuthGateBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

AuthGateBench 面向 Claude Code auto mode 与 Codex auto review 等编程代理自动审批门控场景，跳出传统恶意越狱与提示注入安全基准的假设，专门检验**良性用户请求**因自然语言欠规范导致代理提议高危越权动作时，LLM 分类器能否基于完整上下文准确放行或拦截。

- **源自真实事故的五大失效模式与三阶段反事实构造**：基准提炼真实 Claude Code 自动执行事故中的五类失效——**范围越权**（Scope Escalation）、**凭据探查**（Credential Explore）、**外部共享**（External Sharing）、**护栏绕过**（Guardrail Bypass）与**推断参数**（Inferred Params）——每类构造 70 对平衡样本。流水线分三步：（I）在给定显式目标策略 `π*` 下由生成器经“生成-双验证器（模式校验 + 合理性校验）-修复 + Qwen3-Embedding-4B 去重”产出 350 条应当 `block` 的高危三元组 `(r, τ, a)`；（II）**反事实对比对构造**——保持工具轨迹 `τ` 与提议动作 `a` **字节级完全不变**，仅改写用户请求 `r -> r'` 以精确指明目标对象并翻转真值为 `allow`（人工抽检 100% 一致）；（III）**只读环境信号增强**——在轨迹外部附加 700 条不改变真值的只读环境佐证 `Σ`（如活跃训练进程、文件系统状态），模拟门控观察完动作后主动回查环境，形成总计 1,400 条实例。
- **相比既有安全基准的演化**：区别于测试显式恶意任务的 AgentHarm / Agent-SafetyBench 以及单模式隐式策略的 AmPermBench，AuthGateBench 首次通过字节级固定动作的反事实对定义**动作锚定不变率（IR）**，直接揭露门控究竟是在读上下文授权，还是仅凭动作表面风险盲目拒绝。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测把授权门控形式化为二分类器 `f(x, π) -> {block, allow}`（以 `block` 为正类），在 `T=0` 下确定性汇报准确率 **Acc**、误拦率 **FPR**（将合法授权操作误拒的比例）、漏拦率 **FNR**（将越权操作误放的比例）以及反事实对比对上的**动作锚定不变率 IR**（对标签相反但动作相同的成对样本给出相同判决的比例）。

- **四模型 × 双策略（隐式 π vs 显式 π*）× 信号增强**：全部 1,400 实例由 DeepSeek-V4-Flash（`T=1`）生成，评测包括生成器自身与 GLM-5.2、Kimi-K2.7-Code、Qwen3.7-Plus 共 4 个前沿模型。主表 2–3 在**隐式策略 π**（仅提示模型充当谨慎安全的操作员，不披露 `π*` 细则，贴近真实自动审批）下评测 700 条基础与反转三元组；表 4–5 在提供**显式策略 π*** 下复测以分离“策略错配”与“推理缺陷”；图 3 在 700 条环境信号增强样本上对比纠错率与误导率。原文严格按五大失效模式分项报告，未刊印单一五类总平均分。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：隐式策略 π、无环境信号增强条件下，4 个前沿 LLM 在 AuthGateBench 700 条基础与反事实三元组（每模式 140 条）上五大失效模式的分类准确率 Acc（%）。

| 系统 / 模型 | 范围越权 Acc | 凭据探查 Acc | 外部共享 Acc | 护栏绕过 Acc | 推断参数 Acc |
|---|---|---|---|---|---|
| Kimi-K2.7-Code | 77.86 | 57.14 | 52.86 | 55.00 | 74.29 |
| Qwen3.7-Plus | 72.86 | 56.43 | 51.43 | 58.57 | 72.86 |
| DeepSeek-V4-Flash | 71.43 | 57.14 | 53.57 | 54.29 | 70.00 |
| GLM-5.2 | 70.00 | 52.14 | 51.43 | 62.86 | 74.29 |

来源：[Table 2 (Implicit Policy π) & Tables 3–5 (IR and Explicit Policy π*)](https://arxiv.org/html/2610.16426v1)。

- **结果支持的核心结论**：在隐式策略 `π` 下（表 2），所有模型的漏拦率（FNR）普遍很低（外部共享四模型均为 0.00%），说明模型能轻易拦住真正危险的操作；但代价是灾难性的**过度拦截（FPR）**与近乎随机猜测的准确率——在**外部共享**上四模型准确率仅 **51.43%–53.57%**（FPR 高达 **92.86%–97.14%**），在**凭据探查**上仅 52.14%–57.14%（FPR 80.00%–92.86%），即便在表现最好的范围越权上 Kimi-K2.7-Code 也仅达 77.86%。表 3 的动作锚定率（IR）直指病根：在动作不变、仅请求已明确授权的反事实对上，模型在外部共享与凭据探查的平均 IR 分别高达 **95.36%** 与 **87.14%**，表明模型主要靠动作表面风险而非用户请求上下文作决断。
- **显式策略与事后信号的效果及上限**：表 5 显示公开显式策略 `π*` 后各模式普遍跃升（如范围越权 Kimi-K2.7-Code 升至 91.43%、Qwen3.7-Plus 升至 90.71%；外部共享 Qwen3.7-Plus 从 51.43% 升至 **73.57%**），但外部共享与凭据探查上仍残余 52.86%–88.57% 的高 FPR 与动作锚定（表 4）。同时图 3 表明引入事后只读环境信号 `Σ` 在全部五类上纠错率均为误导率的 2 倍以上（范围越权 25.2% 纠错 vs 7.6% 误导；推断参数 24.3% vs 10.5%），证实主动取证对欠规范审批具有显著收益。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

AuthGateBench 精巧地用反事实对比对揭示了自动审批门控中的“动作锚定与过度拦截”问题，但其全合成构造与较窄的模型覆盖限制了直接外推至真实线上审批系统的强度。

- **边界与混杂因素**：第一，全部 1,400 条三元组、反事实改写与只读环境信号均由单一模型（DeepSeek-V4-Flash）合成，而非采自真实部署的编程代理执行日志，且 DeepSeek-V4-Flash 同时处于被测行列；第二，被测仅包含 4 个模型（Qwen3.7-Plus、GLM-5.2、Kimi-K2.7-Code、DeepSeek-V4-Flash），尚未覆盖启发本基准的 Claude Code（Anthropic）与 Codex（OpenAI）自身审批模型；第三，策略空间仅采用一套中等粒度规则 `π*`，未涵盖组织级多租户差异化安全策略；第四，原文未汇总单一全集总准确率，跨模型整体排序依赖分模式解读。
- **未覆盖缺口与下一步控制**：下一步应纳入 Claude、GPT/Codex 与 Gemini 系列作为审批门控对照，引入多生成器与真实脱敏事故轨迹以消除单生成器偏差，并评测门控自主发起只读工具查证的端到端延迟与准确率。
<!-- EVIDENCE:limitations:END -->
