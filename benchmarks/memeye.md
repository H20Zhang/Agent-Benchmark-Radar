# MemEye：视觉细节与状态变化的记忆诊断

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-05-14` · [原始来源](https://arxiv.org/abs/2605.15128)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memeye.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memeye.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-05-14†` |
| **核心考察** | 细粒度视觉证据、视觉状态变化，以及纯文本捷径检查。 |
| **评测维度** | `状态更新` · `多模态记忆` · `代码与研究仓库` · `多模态与 GUI` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.15128) · [💻 代码](https://github.com/MinghoKwok/MemEye) · [📊 结构化结果 JSON](../data/results/memeye.json) · [📚 引用 19](https://www.semanticscholar.org/paper/e5766ec08844810e4772beb40fffd7c4cc3576e9) |
| **相关评测** | [WorldMemArena](worldmemarena.md) · [Mem-Gallery](mem-gallery.md) · [MEMLENS](memlens.md) · [LongMemEval-V2](longmemeval-v2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memeye-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memeye-light.svg" />
  <img alt="MemEye 主轨道成绩对比图（MCQ EM）" src="../assets/charts/memeye-light.svg" width="100%" />
</picture>

<sub>MCQ EM · 7 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.6177 EM（SRAG(V) · main / GPT-5.4-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memeye.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读全部 46 页中的实质内容：第 1–6 节及附录 A–E，包括过滤条件、分类核查、实现预算、评判提示、自举分析、全部结果矩阵和全部 13 个案例；目视核对主结果、图像描述消融与状态更新图示。

[arXiv v1 / 2026-05-14](https://arxiv.org/pdf/2605.15128v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

MemEye 将视觉证据粒度（X1–X4）与记忆操作类型（Y1–Y3）交叉分层，用于区分视觉细节丢失与状态时间错误。

- **测量对象与构造**：视觉粒度 X1–X4 依次覆盖场景、局部区域、具体物体 / 人物实例及小字 / 颜色等像素细节（高 X 指 X3–X4）；记忆操作 Y1–Y3 依次覆盖单事实提取、跨会话关系关联及变化 / 冲突状态综合（Y3 需处理更新与覆盖）。候选题通过 GPT-5.4-mini 与 GPT-5.2 在四种答案位置上的检查去除选项、纯文本与极简描述捷径，并以原图检验可回答性后由人工裁定（附录 A.4）。
- **典型样例**：化石展柜识别标签跨会话变化时，即使新旧照片同时被召回，系统仍可能偏向出现次数更多的旧标签；任务要求读取当前有效状态而非统计出现频次（图 12）。

### 测量坐标的演进

- **相比既有基准**：相比扩展多会话视觉对话的 Mem-Gallery，MemEye 进一步加入显式证据粒度、视觉替换与状态变化对照，用于区分细节丢失与时间错误，而非证明所有图像描述天然不足。
- **未覆盖方向**：下一步应在独立采集的轨迹上，在匹配预算下检验信息保留与状态选择。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、题集规模与检索配置界定了主表与子集对照（附录 C）：

- **规模与题型**：371 道原始问题均配选择题（四种答案位置）与开放题形式，覆盖 221 个会话与 438 张图像。
- **评测协议与检索**：主实验 GPT-5.4-mini 温度为 0、最多输出 128 词元；完整上下文上限 128K 并按 FIFO 截断；SRAG 用 MiniLM 检索 10 个轮次，视觉版另用 SigLIP2，其余方法保留各自编码器或迭代预算（SimpleMem 检索 20 条记忆）。
- **图像描述与评判**：文本流采用 GPT-5.2 图像描述，开放回答亦由 GPT-5.2 按 0 至 1 五档评分。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

所选结果均使用 GPT-5.4-mini。主平均分对 12 个分类单元格等权平均，不是直接对 371 题计算准确率；选择题 EM 先平均四种答案位置。图像描述对照另用配对的 80 道高 X 题目；时间重排区间对原始问题进行 10,000 次自举。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| SRAG(V) / GPT-5.4-mini／主实验 | 371 题；12 个单元格宏平均 | 选择题 EM／开放题评判分（0–1） | 0.6177 / 0.4937 | 前 10 个原图轮次；GPT-5.2 评判 | 表 2, 第 8 页 |
| SRAG(T) / GPT-5.4-mini／主实验 | 371 题；12 个单元格宏平均 | 选择题 EM／开放题评判分（0–1） | 0.5484 / 0.3909 | 前 10 个描述文本轮次；GPT-5.2 描述／评判 | 表 2, 第 8 页 |
| SRAG(V)／高 X 原图 | 配对高 X 子集；80 道开放题 | 平均评判分（0–1） | 0.428 | 原图；固定回答模型 | 表 11, 第 30 页 |
| SRAG(T)／高 X 通用描述 | 配对高 X 子集；80 道开放题 | 平均评判分（0–1） | 0.235 | GPT-5.2 通用图像描述 | 表 11, 第 30 页 |
| SRAG(T)／高 X 任务导向描述 | 配对高 X 子集；80 道开放题 | 平均评判分（0–1） | 0.387 | GPT-5.4-mini 描述；通常长 2–3 倍 | 表 11, 第 30 页 |
| SRAG(V) 加时间重排／alpha=0.7／Y3 | Y3；60 道原始题目 | 配对评判分差／95% 区间（0–1 分单位） | +0.067 / [-0.042, +0.175] | 重新生成答案；lambda=0.02；固定候选池 | 表 14, 第 33 页 |

来源：[表 2, 第 8 页; 表 11, 第 30 页; 表 14, 第 33 页](https://arxiv.org/pdf/2605.15128v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

极简描述过滤不能排除详细描述的替代能力，且评判校准与时间重排统计显著性均有限。

- **图像描述与权重边界**：任务导向描述大幅缩小了与原图的差距；12 单元格宏平均赋予不同样本量单元格相同权重；时间重排的 95% 区间跨过零点，答案质量改善尚无确定统计证据。
- **评判与外推局限**：评判器验证仅由一名人工完成（排除 1 个边界案例后留 71 条预测），且一致性仅针对二值接受判断而非完整五档校准；图像预处理、方法特定预算与生成式视觉状态限制了纯架构归因与部署外推。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与预算对照**：在多个明确词元预算下对比原图与图像描述，同时冻结回答模型与评判器。
- **状态隔离与统计报告**：交叉加入给定最新线索与全部线索对照，区分状态定位与变化比较题，并同时报告按题加权与单元格宏平均分、按轨迹聚类的区间及写入成本。
<!-- EVIDENCE:next:END -->
