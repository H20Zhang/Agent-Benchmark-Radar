# RePin

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.01173v1)<br>
> **GPT-6.1 Sol — E→P Place Tracking (unif. 64): 67.8%** (闭源最高（搬动三题全对率仅 28.0%）)；**Qwen3.6-27B — E→P Place Tracking (unif. 64): 38.8%** (开源最高（搬动三题全对率仅 3.0%）)<br>
> <sub>表3（Uniform 64 帧 E→P 位置追踪，人类 90.8%）与表 5（物体搬动三题全对率 U: all 3）；9 款 VLM（2 闭源抽样自由生成，7 开源全量首词元打分）。<em>仅限 HD-EPIC 厨房四选一任务，闭源抽样自由生成与开源全量首词元打分协议不对称。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](repin.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/repin.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 基于 HD-EPIC 第一视角视频构建 5,669 题与 20,653 组指代组合，通过实例识别—位置追踪—方向估计链式配对问题与物体搬动追踪，诊断视觉语言模型的动态物体记忆更新盲区。 |
| **评测维度** | `长期召回` · `状态更新` · `多模态记忆` · `多模态与 GUI` · `回答质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.01173v1) · [🌐 项目](https://vjwq.github.io/RePin) · [📊 结构化结果 JSON](../data/results/repin.json) · [📚 引用 1](https://www.semanticscholar.org/paper/4bc99e2cd00e184d04cd27ef05254c6d4c8f10b4) |
| **相关评测** | [LongMemEval-V2](longmemeval-v2.md) · [LifeTrail](lifetrail.md) · [AstroMemBench](astromembench.md) · [Beyond Recall](beyond-recall.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/repin-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/repin-light.svg" />
  <img alt="RePin 主轨道成绩对比图（E→P Place Tracking Accuracy (%)）" src="../assets/charts/repin-light.svg" width="100%" />
</picture>

<sub>E→P Place Tracking Accuracy (%) · 18 条已记录结果 · 9 个骨干模型 · 已记录最佳：67.8%（直连 · GPT-6.1 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/repin.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 8 节任务链定义（E→I→P→D）、HD-EPIC 构建与人工审核、主实验表 3、帧预算与选帧消融表 4、跨物体移动追踪表 5 及局限讨论，并核验项目主页在线可访问；未复现实验。

[arXiv:2612.01173v1](https://arxiv.org/html/2612.01173v1) · [Project page](https://vjwq.github.io/RePin)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

RePin（Benchmarking Interaction-Grounded Object Memory in Egocentric Video）以**第一视角长视频中基于过往交互事件的物体实例记忆与动态空间更新**为测量对象，通过配对的链式任务诊断模型能否在物体离开视野且被多次搬动后，持续追踪特定实例的最新停放位置与相对方位。

- **测量对象与 E→I→P→D 链式构造**：基于高分辨率第一视角厨房视频语料 HD-EPIC，RePin 构建了 **5,669 道问题与 20,653 组问题—指代配对组合**，围绕同一物体的 `使用事件(E) → 具体实例(I) → 最新停放位置(P) → 当前视角方向(D)` 链条设计三项紧耦合四选一任务：**实例识别 ID**（1,203 题，1,061 物体，从外观相似物体中辨认曾经使用的特定实例）、**位置追踪 PT**（2,880 题，1,066 物体，物体已离开当前视野）与**方向估计 DE**（1,586 题，880 物体，四方向宏召回）。通过固定选项并系统替换指代入口（事件文本/实例裁剪图/位置图）与视频输入（无视频 `none` / 64 帧均匀采样 `unif.` / 标注关键帧 `key`），RePin 支持受控因果对照、跨任务联合正确率评测以及物体搬动前后的记忆更新检验。
- **相比既有基准**：相比直接给出目标物体裁剪框、不区分同类相似实例或把子任务割裂评分的 Ego4D VQ3D、HD-EPIC VQA 与 [MemEye](memeye.md)，RePin 首次把“从自然使用事件定位特定实例”与“物体移动后的旧位置覆写及跨视角方位推算”绑定到同一物体的配对问题组中，并给出同一 64 帧输入下的人类上限（89.2%–90.8%）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验横向评测 2 个闭源前沿模型与 7 个 8B–31B 开源视觉语言模型，并通过无视频基线、关键帧上限与搬动前后配对检验，将“视觉记忆更新失败”与“选帧缺失”或“常识猜题”区分开来。

- **评测协议与控制**：全部视频帧统一缩放至 `448×448` 并附时间戳按时序输入。三种主视觉条件固定问题与选项顺序：`none`（纯文本无视频，暴露先验猜题率）、`unif.`（在查询时刻前均匀采样 64 帧并含查询帧）与 `key`（标注关键帧上限：ID 取事件周围 32 帧，PT/DE 各取事件与末次放下周围 16 帧）。表 4 进一步扩展至 256 帧及固定 16 帧下的 MEMO / CLIP 帧检索消融；表 5 专门分析含物体搬动的三题组（报告误选旧位置比例 `U: old`、选对新位置比例 `U: new` 与三题全对率 `U: all 3`）。
- **跨组比较边界**：7 个开源模型（`Qwen3.6-27B`、`Gemma 4 31B/12B`、`Qwen3.5-9B`、`GLM-4.6V-Flash`、`Qwen3-VL-8B`、`InternVL3.5-8B`）在全量 5,669 题上采用无思维链的首词元对数概率零样本评测；2 个闭源模型（`GPT-6.1 Sol`、`Gemini 3.8 Flash`）则在 ID/PT 各 600 题分层随机抽样与 DE 挑战子集上自由生成答案，因此开源组与闭源组对比须注意样本规模与推理方式差异。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3（Uniform 64 帧、通用事件描述，四选一随机基线 25%）：ID/PT 为准确率（%），DE 为四方向宏召回（%）；7 个开源模型测全量 5,669 题（零样本首词元对数概率），2 个闭源模型测分层抽样（ID/PT 各 600 题及 DE 挑战子集，自由生成）；人类 64 帧/全视频基线为 ID 89.2/96.7、PT 90.8/96.7、DE 90.0/97.5。

| 模型 | E→I unif. (%) | E→P unif. (%) | E→P key (%) | I→P unif. (%) | E→D unif. (%) | P→D unif. (%) | Move all 3 (%) |
|---|---|---|---|---|---|---|---|
| GPT-6.1 Sol | 75.0 | 67.8 | 95.3 | 72.7 | 59.1 | 72.9 | 28.0 |
| Gemini 3.8 Flash | 75.8 | 65.2 | 88.0 | 65.7 | 48.3 | 58.1 | 23.5 |
| Qwen3.6-27B | 53.6 | 38.8 | 59.7 | 41.9 | 22.7 | 29.1 | 3.0 |
| GLM-4.6V-Flash | 37.0 | 35.3 | 57.0 | 37.3 | 26.2 | 26.1 | 1.8 |
| Gemma 4 31B | 48.3 | 35.1 | 55.2 | 38.2 | 26.1 | 30.2 | 2.9 |
| Qwen3-VL-8B | 41.4 | 34.9 | 53.2 | 37.5 | 23.0 | 24.9 | 1.6 |
| Qwen3.5-9B | 47.9 | 33.3 | 54.2 | 35.5 | 25.9 | 24.7 | 1.8 |
| InternVL3.5-8B | 28.4 | 30.5 | 49.3 | 28.6 | 23.8 | 22.8 | 0.6 |
| Gemma 4 12B | 37.4 | 29.6 | 37.9 | 30.5 | 23.9 | 24.3 | 1.3 |

在相同的 64 帧均匀采样输入下，人类在 ID/PT/DE 上均达 89.2%–90.8%，远超最强闭源模型 `GPT-6.1 Sol`（E→P 67.8%、E→D 59.1%，落后最高达 31.7 个百分点）与最强开源模型 `Qwen3.6-27B`（E→P 38.8%，DE 全部接近 25% 随机猜测）。关键帧上线（`key`）可把闭源 E→P 推升至 88.0%–95.3%，但一到表 5 的物体搬动追踪场景，8/9 个模型在搬动后准确率骤降 13–34 分，7 个开源模型中有 6 个选择旧位置的频率甚至高于新位置，搬动三题全对率在闭源最高仅 28.0%、开源最高仅 3.0%；即便在 PT 给定实例图、DE 给定正确位置图，跨三任务联合全对率闭源仍不超过 38.9%、开源不超过 3.1%。

[arXiv:2612.01173v1](https://arxiv.org/html/2612.01173v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

RePin 通过匹配同物体多入口问答与搬动追踪把第一视角物体记忆的更新盲区量化得极为清晰，但场景单一、闭源抽样评测与未开放原始代码仓库仍是当前限制。

- **边界与混杂**：全部录像取材自 HD-EPIC 厨房家务场景且采用四选一多项选择，尚未检验办公、户外或开放式生成回答；闭源模型仅在 600 题抽样集与 DE 挑战子集上允许自由生成答案，而开源模型采用全量无思维链首词元打分，二者评测协议存在推理与抽样不对称；此外当前项目页尚未附带公开 GitHub 代码或下载镜像链接，也未测试显式外挂 3D/情景记忆代理架构。
- **未覆盖缺口与下一步**：跨房间多日佩戴长视频、开放式空间坐标回答与可交互主动回头确认尚未覆盖；下一步控制应公开发布完整数据集与评测脚本，在一致抽样与思维链协议下对齐开闭源模型，并引入外挂空间情景记忆框架测试搬动后的显式状态覆写。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.01173v1](https://arxiv.org/html/2612.01173v1) · [Project](https://vjwq.github.io/RePin)
