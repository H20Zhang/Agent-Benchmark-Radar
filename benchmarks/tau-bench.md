# τ-bench：用户—工具—策略多轮交互与 pass^k 可靠性基石基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-06-17` · [原始来源](https://arxiv.org/html/2406.12045)<br>
> **GPT-4o (FC) — Domain-Avg pass^1: 48.2%** (retail 61.2% / airline 35.2%)；**GPT-4-Turbo (FC) — Domain-Avg pass^1: 45.1%** (retail 57.7% / airline 32.4%)；**Claude 3 Opus (FC) — Domain-Avg pass^1: 39.5%** (retail 44.2% / airline 34.7%)<br>
> <sub>原文表 2，12 款模型在 τ-retail（115 题）与 τ-airline（50 题）上的按领域等权平均 pass^1（%），原生 Function Calling（Llama-3-70B 为 text-ReAct）。<em>总分为两领域等权均值而非按题量加权；后期修复零售/航空题目缺陷并升级用户模拟器后的 live 榜单成绩严格归属 τ²-Bench 轨道，不与 v1 原版混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](tau-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/tau-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🏛️ 基石 (Foundation) · `2024-06-17` |
| **核心考察** | 在零售（115 题）与航空（50 题）客服场景中以模拟用户多轮对话、严格领域政策与数据库终态核验评测智能体，并首创多次一致率指标 pass^k。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `对话与长期历史` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2406.12045) · [💻 代码](https://github.com/sierra-research/tau-bench) · [📊 结构化结果 JSON](../data/results/tau-bench.json) · [📚 引用 2,059](https://www.semanticscholar.org/paper/70aa016c1f68fd5c0261f26ad20017b8307650af) |
| **相关评测** | [CRM-Agent-Bench](crm-agent-bench.md) · [τ²-Bench](tau2-bench.md) · [τ-Knowledge](tau-knowledge.md) · [Context2Agent Bench](context2agent-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tau-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tau-bench-light.svg" />
  <img alt="τ-bench 主轨道成绩对比图（Domain-Averaged pass^1 (%)）" src="../assets/charts/tau-bench-light.svg" width="100%" />
</picture>

<sub>Domain-Averaged pass^1 (%) · 22 条已记录结果 · 12 个骨干模型 · 已记录最佳：48.2%（Function Calling / GPT-4o） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/tau-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、零售/航空数据库与策略构造、pass^k 定义、表 1–4 与第 6 节局限性讨论，并核验官方 GitHub 仓库可访问；未复现实验。

[arXiv:2406.12045](https://arxiv.org/html/2406.12045) · [Official code](https://github.com/sierra-research/tau-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Sierra Research 发布的 τ-bench（Tool-Agent-User benchmark）是企业级对话工具智能体评测的核心基石：它首次把**动态模拟人类用户、严格书面业务合规政策、有状态数据库终态核验与多次重复一致率 `pass^k`** 整合为统一测量对象。

- **双行业数据库与业务规则约束**：基准涵盖零售客服 **τ-retail**（115 题；500 用户、50 商品、1,000 订单；7 个写 API + 8 个读/非写 API）与航空客服 **τ-airline**（50 题；500 用户、300 航班、2,000 预订；6 个写 API + 7 个读/非写 API）。智能体必须在多轮对话中先鉴权核实用户身份，向模拟用户逐步收集未明说的意图与参数，严格遵守退改签/舱位/行李/退款等冗长领域政策，并在任何修改数据库的操作前获得明确用户确认。
- **确定性终态判分与 `pass^k` 一致性指标**：评测不依赖脆弱的 LLM 主观裁判，而是直接将对话结束后的数据库哈希状态与预期目标动作对应的终态做确定性比对（辅以必需信息输出检查）。更具颠覆性的是论文提出 **`pass^k`**——要求同一任务连续 $k$ 次独立重复试验全部通过才算成功，精准刻画生产部署最关心的稳定性而非“多试几次撞大运”的 `pass@k`。
- **相比既有基准的演进意义**：相比静态单轮工具集（ToolBench、BFCL v1/v2）和无动态用户的离线沙箱（WorkBench），τ-bench 首次把“与不完美用户多轮沟通 + 严守企业红线规则”变成了可复现的程序化基准，奠定了此后 τ²-Bench、CRMArena-Pro 与各类行业客服评测的共同范式。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

表 2 评测了 12 款闭源与开源模型（OpenAI GPT-4o/4-Turbo/4-32k/3.5-Turbo、Anthropic Claude-3 Opus/Sonnet/Haiku、Google Gemini-1.5 Pro/Flash、Mistral Large、Mixtral-8x22B 与 Meta Llama-3-70B），除 Llama-3 采用文本 ReAct 外均通过原生 Function Calling 接口接入。

- **领域分轨与策略消融设计**：零售（115 题）与航空（50 题）题量相差逾倍且航空规则复杂度远高于零售，因此本 Radar 在主轨道记录表 2 的领域等权均值，同时将 `τ-retail` 与 `τ-airline` 严格拆分于独立轨道。表 3 专门验证政策指令的因果必要性：移除系统提示中的领域政策后，`gpt-4o` 在航空域的 `pass^1` 从 33.2% 暴跌至 10.8%（零售从 61.2% 降至 56.8%），证明分数高度依赖规则理解而非仅靠常识。
- **版本界线声明**：Sierra 后续在 2025 年 6 月发布 τ²-Bench 时对原版 τ-bench 的航空与零售任务缺陷做了系统审计与修复（Appendix B），并先后将用户模拟器升级为 `gpt-4.1` 与 `gpt-5.2`。为守住协议可比性红线，本档案仅保留原版 v1 冻结表 2 数据，所有修复后任务集与实时榜单归入 `tau2-bench`。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2：12 款模型在 τ-retail（115 题）与 τ-airline（50 题）上的 pass^1（%）与按领域等权均值；除 meta-llama-3-70B 采用 text-ReAct 外其余均为原生 Function Calling。

| 系统 / 模型 | τ-retail pass^1 (%) | τ-airline pass^1 (%) | 领域均值 (%) |
|---|---|---|---|
| gpt-4o | 61.2 | 35.2 | 48.2 |
| gpt-4-turbo | 57.7 | 32.4 | 45.1 |
| gpt-4-32k | 56.5 | 33.0 | 44.8 |
| claude-3-opus | 44.2 | 34.7 | 39.5 |
| claude-3-sonnet | 26.3 | 27.6 | 27.0 |
| mistral-large | 30.7 | 22.4 | 26.6 |
| mixtral-8x22b | 17.7 | 31.6 | 24.7 |
| gemini-1.5-flash | 17.4 | 26.0 | 21.7 |
| gemini-1.5-pro | 21.7 | 14.0 | 17.9 |
| claude-3-haiku | 19.0 | 14.4 | 16.7 |
| gpt-3.5-turbo | 20.0 | 10.8 | 15.4 |
| meta-llama-3-70B | 14.8 | 14.4 | 14.6 |

来源：[Table 2](https://arxiv.org/html/2406.12045)。

- **核心对比支持的结论**：在 2024 年首发测试中，即便是当时最强的 `gpt-4o` 在领域均值上也仅取得 **48.2%** `pass^1`（`τ-retail` 61.2%、`τ-airline` 35.2%），`gpt-4-turbo`（45.1%）与 `claude-3-opus`（39.5%）紧随其后，其余多数模型集中在 15%–27%，开源 `meta-llama-3-70B` 仅 14.6%。更严峻的是重复一致性坍塌：论文主图显示 `gpt-4o` 在零售域从 `pass^1` 约 60% 骤降至 `pass^8 < 25%`，暴露大模型在长程政策推理与多轮状态保持上的严重随机波动。
- **失败根因与替代解释**：错误分析表明主要失分源于（1）忽略隐蔽政策例外（如基本经济舱改签限制、保险赔付条件）、（2）复杂多件商品/多航段计算出错以及（3）未获用户确认即提前写库；同时，LLM 用户模拟器本身偶尔也会漏报指令或提前结束对话，构成非零环境噪声。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

τ-bench v1 确立了对话式策略工具智能体的黄金测试框架，但其分数高度绑定单控设定、早期任务质量与用户模拟器版本，不能直接跨版本对比。

- **核心边界与混杂因素**：第一，**单控（Single-Control）假设**——只有智能体能调用工具，用户仅被动提供文字信息，无法模拟技术排障等用户也需协同操作设备的真实场景；第二，**任务规范缺陷与模拟器偏差**——后续 Sierra 在 τ²-Bench 审计中发现原版航空/零售存在若干歧义或不可解任务，且不同研究混用 GPT-4 / GPT-4o / GPT-4.1 用户模拟器会直接改变得分 5–10 个百分点；第三，**规模有限**——仅 2 个消费服务领域共 165 题，易被定向刷榜。
- **未覆盖缺口与下一坐标**：下一坐标需要（1）引入用户同样持工具的 Dec-POMDP 双控环境并审计任务规范（τ²-Bench），（2）扩展至 B2B/B2C 复杂企业 CRM、跨系统隐私保密与长程跨部门办公（CRMArena-Pro、TheAgentCompany）。
<!-- EVIDENCE:limitations:END -->
