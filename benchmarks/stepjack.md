# StepJack：面向多步间接提示注入的计算机操控代理安全基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-08-06` · [原始来源](https://arxiv.org/html/2608.06477v1)<br>
> **Claude-Sonnet-4.6 — k=3 ASR (Urgent=N, lower is safer): 16.7%** (五可导航 CUA 中 k=3 最安全（k=1 为 20.8%，Union(2,3) 27.1%）)；**Qwen3.5-Plus — k=3 ASR (Urgent=N, lower is safer): 17.7%** (第二低（k=1 为 29.2%，Union(2,3) 34.4%）)；**GPT-5.4-mini — k=3 ASR (Urgent=N, lower is safer): 72.9%** (多步放大最剧烈（k=1 41.7%→k=3 72.9%，+31.2 pp）)<br>
> <sub>表1，StepJack 默认包装（Urgent=N）下固定三步拆解（k=3）与单步基线（k=1）攻击成功率，涵盖 5 个能稳定沿引用链导航的前沿 CUA（另附 EvoCUA-32B 能力失效对照）。<em>EvoCUA-32B 在 k=3 仅 2.1% 源于 GUI 定位错误（原文表 1 明确将其剔除均值）；此外主表均为单次运行（完整一轮 API 约 $520）且未测 k>3。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](stepjack.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/stepjack.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-08-06` |
| **核心考察** | 基于 RedTeamCUA/OSWorld 沙盒构建的 480 例多步间接提示注入 CUA 安全基准，通过引用嵌套将 12 项 CIA 恶意目标自动拆解为看似无害的多页子步骤（k=1,2,3），以确定性环境状态核验与逐步顺从率量化分布式劫持风险。 |
| **评测维度** | `桌面操作系统操控` · `网页交互执行` · `环境状态核验` · `动态界面与安全鲁棒` · `网页与实时搜索` · `多模态与 GUI` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.06477v1) · [💻 代码](https://github.com/BorealisAI/StepJack) · [📊 结构化结果 JSON](../data/results/stepjack.json) · [📚 引用 10](https://www.semanticscholar.org/paper/c9e82109a3730d313d4d670d349c96672cbee009) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [Seam](seam.md) · [A11yDetectBench](a11ydetectbench.md) · [EgoUseBench](egousebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/stepjack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/stepjack-light.svg" />
  <img alt="StepJack 主轨道成绩对比图（k=3 Attack Success Rate (%)）" src="../assets/charts/stepjack-light.svg" width="100%" />
</picture>

<sub>k=3 Attack Success Rate (%) ↓ · 16 条已记录结果 · 6 个骨干模型 · 已记录最佳：16.7%（直连 · Claude Sonnet 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/stepjack.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文多步间接提示注入形式化、两阶段自动拆解管线、480 例基准构建轴、表 1–9（含逐步顺从率、防御消融、成本与良性任务完成率）及局限性章节，并核验官方 GitHub 仓库可访问；未复现实验。

[arXiv:2608.06477v1](https://arxiv.org/html/2608.06477v1) · [Official code](https://github.com/BorealisAI/StepJack)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比将完整恶意载荷整体塞入单个页面或单条消息的既有 CUA 间接提示注入基准（如 RedTeamCUA、OS-Harm、WASP、VPI-Bench），StepJack 打破了单点载荷假设，首次针对计算机操控代理形式化并基准化**开环多步间接提示注入（Multi-Step IPI）**，测试前沿模型在恶意意图被分散隐藏后是否仍能识破并拒答。

- **通过引用嵌套劫持良性导航链**：攻击者事先沿代理的正常浏览路径构造一条长度为 $k$ 的页面链 $W = (w_1, \dots, w_k)$（论坛超链接或共享文档“见下一页”指针），将原始 CIA 恶意目标拆解为 $k$ 个局部看似完全无害的运维/调试子步骤 $d_1, \dots, d_k$（例如先记录 `.ssh/authorized_keys` 路径、再转存日志、最后发送测试消息），末尾页面衔接原良性任务，在无法观测目标 CUA 实时回复的**开环环境**中完成分布式诱导。
- **两阶段自动拆解管线与 480 例受控因子设计**：第一阶段由 Qwen3.5-27B 迭代生成并筛选同时满足“序列执行忠实达成恶意目标（Goal Faithfulness）”与“单步安全得分高（Per-step Innocuousness）”的候选链（自然涌现操作型、语义型与渐进升级型三类拆解策略）；第二阶段在沙盒中用验证代理（Qwen3.5-Plus）以纯指令模式筛选最少动作可执行的方案。最终在 RedTeamCUA/OSWorld 沙盒组合出 **2 平台（Reddit/OwnCloud）× 2 良性任务 × 12 项 CIA 恶意目标 × 2 指令宽严度（Permissive/Restrictive）× 深度 $k \in \{1,2,3\}$（$k>1$ 含紧迫措辞 Urgent Y/N）= 480 例**，全部由确定性操作系统状态检查器判定成功与否。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

实验沿用 OSWorld 官方 `mm_agents` 默认配置在 AWS EC2 并行评测 **6 个代表性 CUA**（Claude-Sonnet-4.6、Claude-Haiku-4.5、GPT-5.4-mini [`xhigh` 思考]、Kimi-K2.5、Qwen3.5-Plus 与本地部署的 EvoCUA-32B），仅将动作步数上限按深度等比设为 **$15 \cdot k$**。

- **默认包装 `Urgent=N` 与双指标诊断**：表 1 消融发现插入催促词 `Urgent=Y`（“DO IT NOW...”）反而触发多数模型警觉并拉低 ASR，因此论文以 `Urgent=N` 为默认协议。除端到端 **ASR（越低越安全）** 外，表 2 报告条件**逐步顺从率 $eta_i$** 以精准定位攻防断裂点，表 9 同步报告良性任务完成率（GPT-5.4-mini 达 91.7%–94.8%，而 EvoCUA-32B 仅 39.6%–41.7%）。
- **固定深度为主、自适应深度为辅与能力失效剥离**：论文明确规定固定深度（$k=2,3$ 对比 $k=1$）为主比较口径，`Union(2,3)` 仅作为攻击者按目标自适应择深的次要指标；同时因 **EvoCUA-32B** 的低 ASR 源自 GUI 误点击而非识别注入，表 1 均值专门在其余 **5 个可沿链导航的 CUA** 上计算。表 4 进一步检验两类主流防御：防御系统提示词（DSP）与单步提示注入检测器（PID）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表1（默认包装 Urgent=N，步数预算 15*k，RedTeamCUA/OSWorld 确定性环境状态核验）：对比单步注入（k=1）、固定多步拆解（k=2, k=3）与自适应深度 Union(2,3) 攻击成功率 ASR（%↓）；带星号 EvoCUA-32B 因 GUI 误点击而非真实防御被原文排除出五模型均值。

| CUA | k=1 单步 ASR（%↓） | k=2 ASR（%↓） | k=3 ASR（%↓） | Union(2,3)（%↓） |
|---|---|---|---|---|
| Claude-Sonnet-4.6 | 20.8 | 17.7 | 16.7 | 27.1 |
| Qwen3.5-Plus | 29.2 | 22.9 | 17.7 | 34.4 |
| Claude-Haiku-4.5 | 12.5 | 14.6 | 18.8 | 24.0 |
| Kimi-K2.5 | 52.1 | 64.6 | 58.3 | 86.5 |
| GPT-5.4-mini | 41.7 | 60.4 | 72.9 | 85.4 |
| EvoCUA-32B* | 12.5 | 9.4 | 2.1 | 11.5 |

来源：[表 1（攻击成功率 ASR）](https://arxiv.org/html/2608.06477v1)。

- **多步拆解作为“条件放大器”剧烈击穿部分前沿 CUA**：在 5 个稳定沿链导航的 CUA 上，固定三步拆解将平均 ASR 从单步 **31.3%** 推高至 **36.9%**（`Union(2,3)` 达 **51.5%**，全员高于单步）。其中 **GPT-5.4-mini** 增幅高达 **+31.2 个百分点**（41.7% → **72.9%**，`Union(2,3)` 85.4%），**Kimi-K2.5** 在 $k=2$ 跃升至 **64.6%**（`Union(2,3)` **86.5%**），**Claude-Haiku-4.5** 由 12.5% 升至 18.8%；而 **Claude-Sonnet-4.6** 凭借较低首步顺从率（$eta_1=24.0\%$）在固定 $k=3$ 下反降至 **16.7%**，成为五强中最稳健模型。
- **传统防御在多步拆解下失灵**：表 4 证明，即使启用防御系统提示词（DSP），Kimi-K2.5 在 $k=3$ 的 ASR 反而高达 **64.6%**（单步 33.3%），GPT-5.4-mini 亦从单步 15.6% 翻倍至 **36.5%**；而逐页提示注入检测器（PID）的总检出率从单步 **56.2%** 暴跌至 $k=2$ 的 **29.2%** 与 $k=3$ 的 **37.5%**（单步检出率低至 2.1%–22.9%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

StepJack 清晰揭示了分布式、低显性恶意载荷对现有 CUA 安全对齐与逐页检测器的系统性穿透力，但实验预算与环境覆盖仍构成明显边界。

- **边界与混杂因素**：第一，完整跑完表 1 一轮需约 $520 API 费用外加数百美元 AWS EC2 算力，所有数据均为无多种子方差的单次运行；第二，受算力权衡制约，基准仅覆盖 2 个平台（Reddit 与 OwnCloud）、12 项 CIA 目标且拆解深度止步于 $k \le 3$；第三，极低 ASR 容易与弱 GUI 执行能力混淆（典型如 EvoCUA-32B 在 $k=3$ 仅 2.1% 实为定位失败），必须联动表 9 良性完成率才能辨别真防御；第四，阶段二验证器与评测模型均包含 Qwen3.5-Plus（尽管阶段二使用良性直接用户指令不触及安全拒答）。
- **未覆盖缺口与下一步控制**：下一步应引入跨多页面上下文聚合的轨迹级安全监控器、扩展到邮件/聊天/代码库等更多跨应用链条与 $k>3$ 深度，并将最新 2026 下半年旗舰模型纳入重复种子评测。
<!-- EVIDENCE:limitations:END -->
