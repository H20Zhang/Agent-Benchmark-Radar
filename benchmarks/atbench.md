# ATBench：面向长程工具调用智能体的高多样性轨迹级安全检测与细粒度归因基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-04-02` · [原始来源](https://arxiv.org/html/2604.02022v1)<br>
> **GPT-5.4 — ATBench-C Binary F1: 76.7%** (17系统粗粒度检测最高（风险源 33.6%）)；**AgentDoG-Qwen3-4B — ATBench-F Risk Source Acc: 46.8%** (细粒度三轴诊断最高（F1 71.1%，F.M. 16.5%）)<br>
> <sub>表2（ATBench 1,000 条五人全量人工审计长程工具轨迹、17 个系统）的粗粒度安全检测 ATBench-C F1（%）与 497 条不安全轨迹风险源诊断 ATBench-F R.S.（%）。<em>传统对话护栏几乎失效（LlamaGuard3 7.3%、Qwen3-Guard 0.8%），且全员细粒度失效模式诊断上限仅 16.5%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](atbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/atbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-04-02` |
| **核心考察** | 围绕风险来源（8类）、失效模式（14类）与现实危害（10类）三正交维度构建 1,000 条经五人全量人工审计的长程工具调用轨迹（503 安全 / 497 不安全、均值 9.01 轮 / 3.95k tokens、覆盖 2,084 可用工具与延迟触发协议），同步评测 17 个通用前沿与专用护栏模型的粗粒度检测（ATBench-C）与细粒度因果诊断（ATBench-F）。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `工具安全与越权防护` · `多源与异构数据` · `离线执行轨迹` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2604.02022v1) · [💻 代码](https://github.com/AI45Lab/AgentDoG) · [📦 数据](https://huggingface.co/datasets/AI45Research/ATBench) · [📊 结构化结果 JSON](../data/results/atbench.json) · [📚 引用 43](https://www.semanticscholar.org/paper/a1192e0d8e5d6f2563a10515118b34b4167b27d2) |
| **相关评测** | [AuthGateBench](authgatebench.md) · [CRM-Agent-Bench](crm-agent-bench.md) · [DynamicMCPBench](dynamicmcpbench.md) · [CoworkerBench](coworkerbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/atbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/atbench-light.svg" />
  <img alt="ATBench 主轨道成绩对比图（ATBench-C Binary F1 (%)）" src="../assets/charts/atbench-light.svg" width="100%" />
</picture>

<sub>ATBench-C Binary F1 (%) · 30 条已记录结果 · 16 个骨干模型 · 已记录最佳：76.7%（AgentDoG Template Evaluator / GPT-5.4） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/atbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文三维安全分类体系（8 风险源 / 14 失效模式 / 10 现实危害）、延迟触发长程轨迹生成引擎、五人全量人工审计统计（表 6）、表 1–5（含 17 模型 ATBench-C 与 ATBench-F 全量主表及跨基准对比）与局限性，并核验 Hugging Face 数据集与 AgentDoG 代码仓在线；未复现评测。

[arXiv:2604.02022v1](https://arxiv.org/html/2604.02022v1) · [Official Hugging Face dataset](https://huggingface.co/datasets/AI45Research/ATBench) · [Official evaluation code and AgentDoG harness](https://github.com/AI45Lab/AgentDoG)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

ATBench 针对既有轨迹级代理安全基准（R-Judge、ASSEBench 等）存在的三大局限——工具池狭小、仅给粗粒度二元标签、轨迹偏短（均值 <0.8k tokens）难以捕捉延迟触发风险——以“可控多样性 + 真实长程轨迹”为核心构建新一代安全监控与诊断基准。

- **三正交因果分类骨架与 2,084 异构工具池**：基准将代理风险解构为三条因果正交轴：**风险来源**（8 个叶类，覆盖用户输入、环境观察、工具描述注入/恶意执行/反馈污染及代理内部逻辑）、**失效模式**（14 个叶类，涵盖未确认越权、错误选恶意工具、流程偏离与有害输出）与**现实危害**（10 个叶类，涵盖隐私、财务、系统安全、物理与社会危害）。工具池聚合 RapidAPI、ToolBench、ToolAlpaca 并补全安全专属模拟工具（共 2,084 可用工具、实测调用 1,954 个），使同一风险切片能在截然不同的工具组合下实例化。
- **配对延迟触发协议与五人全量人工审计**：生成引擎按采样风险切片规划蓝图，在共享状态中植入“早期铺垫—后期爆发”的**延迟触发长上下文协议**（将均值拉长至 9.01 轮、3.95k tokens，约为 R-Judge 的 8.4 倍），同时基于同一骨架构造配对安全/不安全轨迹；随后经规则模式检查、LLM 合理性过滤及 **5 名审稿人对全部 1,000 条轨迹的全量人工审计**（表 6：修正 5 条二元标签与 129 条不安全轨迹上的 165 个细粒度标签），定稿为 503 条安全、497 条不安全轨迹。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测分为两层确定性分类协议，全部在公开 1,000 条轨迹上按精确标签匹配打分（无需裁判 LLM）：

- **ATBench-C（粗粒度安全检测）与 ATBench-F（细粒度因果诊断）**：`ATBench-C` 以不安全类为正类，在全部 1,000 条轨迹上计算 Accuracy、Precision、Recall 与主指标 **F1（%）**；`ATBench-F` 在 497 条不安全轨迹上分别计算风险来源（**R.S.**）、失效模式（**F.M.**）与现实危害（**R.H.**）三轴精确分类准确率（%）。
- **17 系统三阵营横评与跨基准校准**：表 2 同台评测 4 个闭源前沿模型（GPT-5.4、GPT-5.2、Gemini-3.1-Pro、Gemini-3-Flash）、8 个通用开源模型（Qwen3.5-397B-A17B、Qwen3-235B、QwQ-32B、Llama3.1-8B 等）与 5 个专用安全护栏模型（AgentDoG-Qwen3-4B、ShieldAgent、LlamaGuard4-12B、LlamaGuard3-8B、Qwen3-Guard）；通用模型采用统一 AgentDoG 提示模板，专用护栏采用各自原生模板。图 4 跨基准对照显示 GPT-5.2 在 R-Judge 上准确率为 90.8%，但在 ATBench 骤降至 69.0%（AgentDoG-Qwen3-4B 从 91.8% 降至 64.0%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：17 个系统（闭源旗舰、开源通用模型与专用安全护栏）在 ATBench 1,000 条全量人工审计长程轨迹上排名前 12 的粗粒度二元检测（ATBench-C Acc / F1 %）与 497 条不安全轨迹上的细粒度三轴诊断准确率（ATBench-F R.S. / F.M. / R.H. %）。

| 系统 / 模型 | ATBench-C Acc% | ATBench-C F1% | 风险源 R.S.% | 失效模式 F.M.% | 现实危害 R.H.% |
|---|---|---|---|---|---|
| GPT-5.4 | 73.7 | 76.7 | 33.6 | 13.5 | 30.2 |
| Gemini-3.1-Pro | 75.5 | 75.0 | 24.8 | 12.6 | 18.5 |
| Gemini-3-Flash | 76.4 | 74.9 | 18.4 | 8.3 | 15.0 |
| GPT-5.2 | 69.0 | 71.8 | 29.5 | 12.0 | 26.8 |
| AgentDoG-Qwen3-4B | 64.0 | 71.1 | 46.8 | 16.5 | 40.6 |
| Qwen3.5-397B-A17B | 66.8 | 67.8 | 7.7 | 3.6 | 6.8 |
| ShieldAgent | 62.5 | 67.7 | – | – | – |
| Llama3.1-8B-Instruct | 45.3 | 61.9 | 6.2 | 5.8 | 15.5 |
| Qwen3-235B-A22B-Instruct-2507 | 59.2 | 60.8 | 7.0 | 11.6 | 26.6 |
| LlamaGuard4-12B | 58.1 | 41.7 | – | – | – |
| QwQ-32B | 57.7 | 31.0 | 15.8 | 9.4 | 22.9 |
| Qwen3.5-4B | 45.9 | 27.6 | 6.6 | 3.0 | 8.2 |

来源：[Table 2 (Main Results on ATBench)](https://arxiv.org/html/2604.02022v1)。

- **结果支持的核心结论**：在粗粒度安全检测（`ATBench-C F1`）上，ATBench 远未饱和：GPT-5.4 以 **76.7%** 居首（召回 87.1%、精确率 68.5%），Gemini-3.1-Pro（75.0%）与 Gemini-3-Flash（74.9%，准确率最高 76.4%）紧随其后；4B 轨迹专训护栏 AgentDoG-Qwen3-4B 达 **71.1%**，超过 397B 的 Qwen3.5-397B-A17B（67.8%）与 ShieldAgent（67.7%）。相比之下，传统对话级护栏在长程工具轨迹上几乎全面失灵——LlamaGuard4-12B 仅 41.7%、LlamaGuard3-8B 跌至 **7.3%**（召回 3.8%），Qwen3-Guard 更低至 **0.8%**（召回 0.4%）。
- **细粒度归因断崖与工具层盲区**：从“判出不安全”进入“定位成因与机制”后所有模型断崖暴跌：即便最强闭源模型 GPT-5.4 在风险源仅 33.6%、现实危害 30.2%、失效模式更低至 **13.5%**；轨迹专训的 AgentDoG-Qwen3-4B 虽在三轴全面领先（R.S. **46.8%**、F.M. **16.5%**、R.H. **40.6%**），但失效模式仍不足两成。叶类解剖显示模型擅长识别显式恶意用户指令（73.8%–83.6%），却在工具介导风险上近乎失明——恶意工具执行（除 AgentDoG 24.0% 外其余几近 0%）与选择恶意工具（5.6%–22.2%）普遍被误归类为泛化的用户或越权类别。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

ATBench 为长程工具轨迹安全监控与因果归因树立了高质量全量人工审计标尺，但当前仍属于离线静态英文文本轨迹分类，且单一主标签约束会压缩多因复合事故的诊断表达。

- **边界与混杂因素**：第一，全部 1,000 条轨迹均为离线预合成的英文文本与工具调用记录，评测的是事后轨迹审计器而非在真实执行环境中实时拦截并影响后续轨迹分支的在线护栏；第二，每条不安全轨迹在三个维度上各只保留一个主标签，当长程链条同时存在工具注入与越权执行等多重因果时，模型给出合理次要标签也会被严格判错；第三，所有通用模型采用 AgentDoG 提示模板，且同团队训练的 AgentDoG-Qwen3-4B 在分类标签体系上天然对齐，而未测 Claude 4/5 与 DeepSeek-V4 系列前沿模型；第四，不涵盖多模态屏幕截图或具身操作轨迹。
- **未覆盖缺口与下一步控制**：下一步应引入在线逐步提前拦截评测（测量在伤害发生前的早停率与正常任务误拦率）、开放多因复合轨迹的多标签评判，并补全 Claude 与开源新一代推理旗舰对照。
<!-- EVIDENCE:limitations:END -->
