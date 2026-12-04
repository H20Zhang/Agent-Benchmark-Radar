# CUE-Mem：从反复出现的背景线索形成记忆

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-26` · [原始来源](https://arxiv.org/abs/2609.32574v1)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](cue-mem.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/cue-mem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-09-26` |
| **核心考察** | 在合成多会话历史中，根据反复出现的背景图像与环境声音线索回忆、归纳、个性化推荐，并在证据不足时拒答。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.32574v1) · [💻 代码](https://github.com/yulinlp/CUE-MEM) · [📦 数据](https://huggingface.co/datasets/Kkryptonite/CUE-Mem) · [📊 结构化结果 JSON](../data/results/cue-mem.json) · [📚 引用 0](https://www.semanticscholar.org/paper/a1d45498e894675aa8665b80ceb3145c88a89e36) |
| **相关评测** | [LongMemEval](longmemeval.md) · [DreamBench-SWE](dreambench-swe.md) · [GroupMemBench](groupmembench.md) · [MEMLENS](memlens.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cue-mem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cue-mem-light.svg" />
  <img alt="CUE-Mem 主轨道成绩对比图（Implicit Memory Avg. (%)）" src="../assets/charts/cue-mem-light.svg" width="100%" />
</picture>

<sub>Implicit Memory Avg. (%) · 4 条已记录结果 · 2 个骨干模型 · 已记录最佳：41.9%（Reflexion / GPT-5.4-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/cue-mem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读全文第1–6节与附录A–G，核对方法、设置、关键结果及局限；未独立复现实验。

[arXiv:2609.32574v1](https://arxiv.org/html/2609.32574v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与前身

CUE-Mem 将跨会话反复出现的非焦点背景线索（物体与环境声音）设为记忆证据，评测多模态外围线索的累积与运用。

- **测量对象与构造**：合成用户档案经脚本、媒体生成及人工检查形成多会话历史（例如多段语音背后的猫叫），再以四选一题目测回忆、长期规律、个性化推荐和拒答；共 20 名合成用户、648 个会话、2,674 道题，显式与隐式条件并非一一配对。
- **相比既有基准**：与 Mem-Gallery、MemLens 的多模态历史相比，本基准把反复出现于背景中的外围视觉物体与环境声音作为核心记忆线索。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 公平比较条件

评测基于中文合成多模态历史，默认将视觉与音频背景先转为模型描述，并以多次无历史测试过滤常识捷径。

- **协议与模型设置**：默认使用 GPT-5.4 的 Medium 图像描述与 Gemini 3.1 Pro 的 Hint 声音描述；RQ1/RQ2 设为温度 0、输出上限 1,024 词元；全局种子 42 仅传入兼容 Qwen 的 API，Qwen 关闭思考模式。
- **筛题、预算与计分口径**：两受测骨干各做 3 次无历史答题，6 次全对才过滤该非拒答题；Full Memory 仍设 4,096 词回忆上限；表 2 的记忆均分按 3 个非拒答任务等权平均，不能把总题数直接当成每个隐式单元格的分母。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 关键结果及解释边界

表2；隐式 Memory Avg.，准确率百分比，三个非拒答任务的宏平均；同一骨干内比较。Oracle 直接提供合成线索的源文本。

| 骨干 | 最强非Oracle方法 | 非Oracle（%） | Oracle（%） |
|---|---|---|---|
| Qwen3.6-35B-A3B | MemGPT | 38.5 | 80.8 |
| GPT-5.4-mini | Reflexion | 41.9 | 78.4 |

来源：[表 2、附录 C–D](https://arxiv.org/html/2609.32574v1)。非 Oracle 与 Oracle 的差距同时包含表征、检索与证据使用的影响，不能归因于记忆策略一项；图 5 显示更细描述带来额外输入成本，但其与附录 D.2 成本统计的对应口径尚未核实（不拼接比较），目前亦未建立可跨实现比较的标准化结果轨道。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 最强混杂与下一步

合成背景音轨、描述干预联动选项与小规模重跑审计限制了当前结论的泛化上限。

- **边界与混杂**：声音 Split 直接使用干净合成背景音轨，并非对混合录音完成源分离；图像描述干预同时改变选项描述；三次运行显著性审计仅覆盖 5 个固定用户（不能称全部结果均为三次均值）；合成数据、四选一格式与模型参与筛题共同限制外推。
- **未覆盖缺口与下一步**：目前还没有覆盖偏好变化、矛盾修复与遗忘；下一步应配平输入及选项表征，在真实混合声音与未见用户上验证。
- **谱系定位与工件**：作为背景线索记忆的早期信号，尚不足以改写整个领域的长期结论；[官方实现](https://github.com/yulinlp/CUE-MEM) 与 [数据](https://huggingface.co/datasets/Kkryptonite/CUE-Mem) 已定位，但示例配置不保证复现论文设置。
<!-- EVIDENCE:limitations:END -->
