# SciValidityBench: 记忆使用的科学约束

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时诊断结果（历史参考）** · `首版：2026-10-26` · [原始来源](https://arxiv.org/html/2610.34767v1)<br>
> **Qwen3-14B / Flat SSG — Scientific-use-valid decision rate: 0.991**；**Qwen3-14B / SVL — Scientific-use-valid decision rate: 0.981**<br>
> <sub>表3，Qwen3-14B，温度0；64个TaskSpec各10个seed的科学有效决策率，按TaskSpec等权。非跨系统最佳声明。<em>短合成历史与确定性编译状态；不能推导图序列化普遍更优或真实科学长程记忆能力。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](scivaliditybench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/scivaliditybench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-10-26` |
| **核心考察** | 将正确记忆是否适合当前科学决策变成可执行测试；编译状态的收益不等于图结构或长程记忆普遍更优。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2610.34767v1) · [💻 代码](https://github.com/SciValidityBench/SciValidityBench) · [📊 结构化结果 JSON](../data/results/scivaliditybench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/7db4eaf212a55a51ddfe7ed2d4bdfa56e00ec4f8) |
| **相关评测** | [LoCoMo](locomo.md) · [LongMemEval](longmemeval.md) · [MemoryAgentBench](memoryagentbench.md) · [MPBench](mpbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/scivaliditybench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/scivaliditybench-light.svg" />
  <img alt="SciValidityBench 主轨道成绩对比图（Raw scientific-use-valid decision rate）" src="../assets/charts/scivaliditybench-light.svg" width="100%" />
</picture>

<sub>Raw scientific-use-valid decision rate · 4 条已记录结果 · 4 个骨干模型 · 已记录最佳：0.798（直连 · Qwen3-14B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/scivaliditybench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读正文及附录A–I中的协议、控制、结果与限制，并核对官方仓库文件清单；未复现实验，也未独立检查图表像素。

[arXiv:2610.34767v1](https://arxiv.org/html/2610.34767v1) · [Official code](https://github.com/SciValidityBench/SciValidityBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

记住的事实即使完全准确，也可能因违反科学方法约束而不可用于当前决策；SciValidityBench 将这类可执行的科学使用约束设为新的测量对象。

- **测量对象与五大模块**：将预注册、选择偏差、停止规则、构念定义、有信息的缺失与沉没成本显式化为 5 个模块（24 个 Inferential Ledger、8 个 Blind Memory、12 个 Construct Drift、12 个 Absence Algebra、8 个 Sunk Cost TaskSpec），覆盖六种合成科学领域。
- **确定性状态编译**：`TaskSpec` 定义世界生成器、确定性状态编译器、合法动作、oracle 与干预；`SciStateForge` 从公开事件推导 `Selected_From`、`Stopped_After`、`Sealed_Until` 等关系，Flat SSG 与 typed SVL 呈现相同派生状态（reader 不见隐藏 oracle，但编译器与 oracle 共享人工设计的任务本体）。
- **相比既有基准**：与 MemCalib 及 The Memory Trust Gap 相比，本基准新增可执行的科学使用约束而非重复一次召回测试；现阶段属早期诊断信号，不据此改写长期地图。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测在短结构化合成历史上运行多矩阵确定性判定与按任务聚类的自助推断，不使用 LLM 裁判。

- **规模与对比表示**：640 个 world 共 1,920 条公开事件（属短结构化历史，非长上下文压力测试）；主比较含 12,800 次原始决策与 5,120 次配对伴随决策（六个矩阵共 68,320 次决策不等于独立 world 数），对比 Raw 全历史、BM25 top-5 块、通用事件图、Flat SSG 与 typed SVL，reader 为 Qwen3-14B、Gemma-3-12B-IT、Mistral-7B-Instruct-v0.3 与 Phi-3.5-mini-instruct。
- **确定性评分与控制**：程序按 `TaskSpec` oracle 判断动作在当前科学状态下是否有效，无效 JSON、拒绝、非法或不可解析动作一律判错且不按结果重试；先在 TaskSpec 内汇总 seed 配对差，再对 64 项等权平均（20,000 次 TaskSpec bootstrap）。反事实翻转/不变性与两次均正确分开报告（一贯选错也可能满足关系条件），破坏与精确逆修复则与等大小无关修复对照；官方仓库含生成器、编译器、接口、破坏操作、评分与测试（本轮仅核可用性，未运行）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表3：四个固定reader，温度0，各比较内请求及有限合法动作相同；64个TaskSpec各10个seed，按TaskSpec等权汇总科学有效决策率。

| Reader | Raw科学有效决策率 | Event Graph科学有效决策率 | Flat SSG科学有效决策率 | SVL科学有效决策率 |
|---|---|---|---|---|
| Qwen3-14B | 0.798 | 0.794 | 0.991 | 0.981 |
| Gemma-3-12B-IT | 0.733 | 0.719 | 0.903 | 0.902 |
| Mistral-7B-Instruct-v0.3 | 0.556 | 0.566 | 0.692 | 0.678 |
| Phi-3.5-mini-instruct | 0.480 | 0.478 | 0.609 | 0.570 |

来源：[表 3；附录 D/G/I](https://arxiv.org/html/2610.34767v1)。

- **主表对照**：四行中 Flat SSG 均高于 typed SVL，不支持“图序列化结构普遍更优”。
- **匹配源事实控制与去重叠**：在按任务族平衡、匹配 token 的另一子集控制中，Flat 减 matched source 为 Qwen `+0.194`、Mistral `+0.193`、Gemma `+0.011`（区间跨零）、Phi `−0.295`（不同子集与控制，不可替代主表）；去掉状态值与动作字面重叠的 22 项后，余下 42 项的 SVL − Event Graph 差仍为正，但尚未排除更广泛的合成模板捷径。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

确定性预编译状态与短合成历史限制了结果向自主实验室长期记忆的推广。

- **边界与混杂**：编译器提前算出决策所需关系，因此测的是“状态编译 + 阅读”而非自主实验室中的学习型记忆写入与检索；有限动作、短历史、合成世界与共享任务本体限制泛化；更显式的状态在 Sunk Cost 上反会伤害 Qwen/Gemma，精确修复亦非对所有 reader 有效，单格接近满分既不代表科学推理饱和也不构成真实世界有效性保证。
- **未覆盖缺口与下一步**：引入独立生成的长历史、未见科学流程与带误差核算的学习型编译器，严格匹配各表示中的事实、token 与接口，保留 reader 特异退化与反事实两次均正确指标；当前最稳妥的结论是“科学使用约束可被受控测量”，而非“图记忆普遍最好”。
<!-- EVIDENCE:limitations:END -->
