# ICM-Bench：围绕同一人物组织跨时证据

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-03` · [原始来源](https://arxiv.org/abs/2609.04438)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](icm-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/icm-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-09-03` |
| **核心考察** | 在合成多模态生活相册中，测围绕同一人物的记忆召回、跨片段身份关联与长期画像推断。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.04438) · [💻 代码](https://github.com/Shidu-Ren/ICM-Bench) · [📦 数据](https://huggingface.co/datasets/ryanren0330/ICM-Bench) · [📊 结构化结果 JSON](../data/results/icm-bench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/9986817b7d76b625c7a864a02fa97307645a371b) |
| **相关评测** | [DynamicMem](dynamicmem.md) · [LoCoMo](locomo.md) · [LongMemEval](longmemeval.md) · [MemoryAgentBench](memoryagentbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/icm-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/icm-bench-light.svg" />
  <img alt="ICM-Bench 主轨道成绩对比图（Overall accuracy (%)）" src="../assets/charts/icm-bench-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 21 条已记录结果 · 5 个骨干模型 · 已记录最佳：74%（Caption-memory / Gemini 3.1 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/icm-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v2 正文第 1—5 节及附录 A—I，包括全部成绩表、构造和筛选记录、人工与裁判协议、完整描述/回答/评分提示及失败轨迹。PDF 补核提示；检查固定版本官方 README。未审计代码、逐片播放视频或独立复现。

[arXiv 2609.04438v2 (2026-09-08)](https://arxiv.org/html/2609.04438v2)

[辅助材料（2026-09-30查阅）](https://github.com/Shidu-Ren/ICM-Bench/blob/beeb816a21085e23b8d0c38097576c0f4c0aad7d/README.md)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

ICM-Bench 将六名反复出现的合成成年人物置入为期一年的视频生活相册，专门测量“围绕人物身份组织跨时多模态证据”的记忆能力。

- **测量对象与构造**：生成流水线先规划身份、场景与证据，再渲染图像/视频并固定人物声音，由两名作者逐题核验可回答性；839 个片段包含 1 个不透露姓名的共同人脸—声音校准片与 838 个带日期片段；Recall 与 Retrieval 仅允许读取截止片段以前内容，Profile 可读完整时间线；人物标准 ID、答案、证据标注与带姓名转录均不对回答器公开。典型任务需把跨日期活动归给正确人物再概括习惯，只认活动却串错人仍判错误。
- **相比既有基准**：与 M3-Bench 广义问答在删除人脸或声脸链接后分数几乎不变相比，ICM-Bench 让人物身份直接决定跨时证据选择；变化在于证据组织方式而非扩充 M3-Bench 数据，且总体正确率本身不能证明每题都依赖身份机制。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

评测在 141 分钟合成视频上运行 1,217 道开放式问答，但各系统的帧采样率、视觉编码与检索预算并不一致。

- **语料与题型规模**：总时长 141 分钟（主记忆 140.6 分钟），共 1,217 道开放题（Recall 400、Retrieval 500、Profile 317）。
- **协议与系统预算差异**：Gemini 直接基线为完整片段生成描述，Qwen 直接基线取 12 张均匀帧加无说话人姓名 ASR；Vgent 以 1 fps 建图、取前 5 节点并各给 12 帧；M3-Agent 记忆前端 2 fps、人脸路径 5 fps；HippoRAG2 按片段描述建图并过滤截止后记录；回答指令一致，但感知、检索与调用预算不等。
- **裁判与披露缺口**：Gemini 3 Flash 按回答是否蕴含参考含义作二元判定（温度 `0.000001`），但未完整报告所有系统的输出与上下文预算。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 总体改善可能掩盖画像推断退步

同一回答器与题集，但感知和记忆流程不等。两种框架都提高总体与事件检索成绩，却降低长期画像成绩；不是所有记忆能力一起改善。

总计1217题，三类分母400/500/317；总体按题数加权。

| 系统 | 总体正确率（%） | Recall（%） | Retrieval（%） | Profile（%） |
|---|---|---|---|---|
| Caption-memory / Qwen3.5-9B | 47.9 | 53.5 | 45.8 | 44.2 |
| Vgent / Qwen3.5-9B | 52.3 | 66.0 | 54.6 | 31.2 |
| HippoRAG2 / Qwen3.5-9B | 49.6 | 61.3 | 54.4 | 27.4 |

定位：表4：Qwen3.5-9B部分配置 · [原文](https://arxiv.org/html/2609.04438v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 非转录证据有用，但不是身份机制的单独证明

ASR控制移除全部图像、视觉描述和人脸线索，显示非转录证据有用，不能单独证明人脸身份识别是唯一原因。人工为两名独立评估者无时间限制的平均，不是可比计算预算或硬上限。

总体1217题，Profile为317题；人工取两份完整答题结果的均值。

| 配置 | 总体正确率（%） | Profile（%） |
|---|---|---|
| Caption-memory / Gemini 3.5 Flash | 73.4 | 50.8 |
| ASR-only / Gemini 3.5 Flash | 38.7 | 31.9 |
| Caption-memory / Gemini 3.1 Pro | 74.0 | 60.3 |
| 人工参考 | 93.8 | 89.6 |

定位：表4：视觉证据与强回答器参考 · [原文](https://arxiv.org/html/2609.04438v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 身份组件的作用依赖题集和类别

M3-Agent的相应组件删除；ICM使用原始Qwen2.5-Omni-7B SFT配置。两个基准分母不同，只比较各基准内部方向。删除链接降低ICM总体，却提高Profile，不支持每类任务都受益。未给重复运行置信区间。

M3-Bench Web为随机100视频对应的575题；ICM为总体1217题和317道Profile题。

| 配置 | M3-Bench Web正确率（%） | ICM总体（%） | ICM Profile（%） |
|---|---|---|---|
| M3-Agent 完整配置 | 52.5 | 45.4 | 24.3 |
| M3-Agent 移除人脸组件 | 55.3 | 41.0 | 24.3 |
| M3-Agent 移除声脸链接 | 53.0 | 42.9 | 27.1 |

定位：表1与表4：身份组件诊断 · [原文](https://arxiv.org/html/2609.04438v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 裁判核验覆盖两份完整答案

两个裁判各自与两份独立人工标签比较后平均；这是正确性标签一致率，不是所有模型的回答正确率。人工评估者先完成可回答性试验，再核验模型输出。

每运行1217回答，共2434条；每运行有两份人工标签。

| 被核验答案来源 | Gemini 3 Flash一致率（%） | GPT-5.4-mini一致率（%） |
|---|---|---|
| M3-Agent / Qwen2.5-Omni-7B SFT | 96.6 | 95.7 |
| Caption-memory / Gemini 3.1 Pro | 96.1 | 95.3 |

定位：附录F：两份答案的裁判—人工一致率 · [原文](https://arxiv.org/html/2609.04438v2)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

单组合成人物、生成与强基线同属 Gemini 家族，以及端到端答案指标未拆分身份链接，共同限制了机制归因与外部泛化。

- **边界与混杂**：评测仅覆盖单个合成人物组（30 片段剧场主题只验证生成流程）；构造模型与最强直接回答器同属 Gemini 家族，人工审查不能替代独立生成复核；回答提示禁止 `Unknown` 并允许合理猜测，弃答率仅反映该指令下的校准；最终指标只看答案而不直接评身份链接或证据覆盖，且缺少真实视频、长期外观变化与下游行动验证。
- **实现与任务细节核对**：官方 README 明确未发布直接描述记忆基线实现，限制最强比较的复现；多数问题给出人物姓名并依赖跨模态绑定，不能统称为未命名人脸识别任务（校准片仅连声脸不透露姓名）；Profile 可读完整时间线而 Recall/Retrieval 受前缀限制；95.3%—96.6% 裁判一致率仅覆盖两份被抽查运行。
- **未覆盖缺口与下一步**：固定感知前端、回答器与总预算，比较完整描述、检索片段与人物—事件结构；在现有人脸/链接消融外补充配对身份置换、证据移除与理想证据，将答案正确、身份链接正确与检索覆盖分开评分，并在获同意的真实视频与独立合成人物组上验证。
<!-- EVIDENCE:limitations:END -->
