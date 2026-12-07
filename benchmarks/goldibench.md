# GoldiBench：分离软件操作与视觉效果幅度判断的专业编辑基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-23` · [原始来源](https://arxiv.org/html/2611.31590v1)<br>
> **GPT-6.1 Sol — GUI L2 Pass Rate (%): 32.7%** (GUI L2/L3（32.7%/17.8%）与程序 L2/L3（19.0%/13.4%）双通道第一)；**Claude Opus 5.5 — GUI L2 Pass Rate (%): 13.7%** (GUI L1 达 98.8%，但 L2 跌至 13.7%、L3 仅 8.6%)；**GLM-5.3-Flash — GUI L2 Pass Rate (%): 4.7%** (开源模型 GUI L2 最高（GUI L1 60.1%，L3 1.6%）)<br>
> <sub>表 2，GoldiBench 五款专业软件等权均值（25 款模型 GUI 通道 100 步与 14 款模型 Program 通道 500 题，closeness>=0.75 且 ΔE<=4）。<em>Opus 5.5 与 GPT-6.1 在 GUI 通道采用不同脚手架，且 GUI 通道在 darktable（53）与 Inkscape（73）上仅测可回放子集。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](goldibench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/goldibench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-11-23` |
| **核心考察** | 覆盖 darktable、RawTherapee、GIMP、Inkscape、Blender 五款专业编辑软件的 500 项效果幅度判断基准（另含 160 项真实 PlayRaw 编辑），以原生重渲染 CIEDE2000/closeness 无裁判指标将 L1 纯操作（99%–100%）与 L2/L3 效果判断（GUI 最高 32.7%/17.8%，程序最高 19.0%/13.4%）彻底解耦。 |
| **评测维度** | `桌面操作系统操控` · `环境状态核验` · `长程多步界面规划` · `代码与研究仓库` · `多模态与 GUI` · `执行成功` · `轨迹质量` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.31590v1) · [💻 代码](https://github.com/uservan/GoldiBench) · [📦 数据](https://huggingface.co/datasets/VanWang/GoldiBench) · [🌐 项目](https://uservan.github.io/GoldiBench) · [📊 结构化结果 JSON](../data/results/goldibench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/f67f239bebadaa22c60c980c419e27d1e9ab5e21) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [MacAgentBench](macagentbench.md) · [OSWorld-Science](osworld-science.md) · [OSWorld](osworld.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/goldibench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/goldibench-light.svg" />
  <img alt="GoldiBench 主轨道成绩对比图（GUI L2 Pass Rate (%)）" src="../assets/charts/goldibench-light.svg" width="100%" />
</picture>

<sub>GUI L2 Pass Rate (%) · 49 条已记录结果 · 25 个骨干模型 · 已记录最佳：32.7%（Screenshot-to-PyAutoGUI (100s) / GPT-6.1 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/goldibench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部正文章节与附录 A–E（含 4 社区 960 帖实证动机、VLM 裁判压力测试、5 款专业编辑软件 500 生成题 + 160 PlayRaw 真实题构造、CIEDE2000 与 closeness 确定性指标、表 1–3 及附表 S1–S13 的 25 模型双通道评测与因果干预），并核验 GitHub、HuggingFace 数据集与项目页均可访问；未复现实验。

[arXiv:2611.31590v1](https://arxiv.org/html/2611.31590v1) · [Official code](https://github.com/uservan/GoldiBench) · [Official dataset](https://huggingface.co/datasets/VanWang/GoldiBench) · [Official project](https://uservan.github.io/GoldiBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比直接给出工具与具体参数的显式操作题（如 PSBench Easy 中 57% 显式给出数值）或仅用 VLM 裁判评模糊目标的编辑基准（作者压力测试显示无参考 VLM 裁判会放行 **55%** 的半倍强度与 **58%** 的三倍强度错图，在 darktable 上 GLM-5.3 甚至对半倍错图给出 98% 通过率，且文生图模型不打开软件也能在 PSBench Hard 骗过裁判拿 86%–96%），GoldiBench 把**“会操作软件”**与**“能判断该调多少（效果幅度判断）”**彻底解耦。

- **5 款开源专业编辑软件 × 500 生成题 + 160 真实 PlayRaw 题**：覆盖照片（darktable、RawTherapee）、栅格（GIMP）、矢量（Inkscape）与 3D（Blender）四领域共 417 份独立素材（每应用 100 题，含约 20 dev / 80 test，7,093 候选中经精确回放、可见性、每步必要性、非平凡性、×0.9/×1.1 通过而 ×0.5/×1.5 失败的幅度敏感性与合理性六关仅保留 9%）。每道题绑定同一隐藏编辑程序渲染出的 `START` 与 `TARGET` 图像，并以三个信息层级提出完全同一道题：**L1**（给工具与精确数值，测纯操作）、**L2**（给工具名与 `TARGET`，测调参幅度判断）、**L3**（仅给 `TARGET`，测选工具+调幅度）。
- **无 VLM 裁判的重渲染色彩空间判分与合法性门禁**：评测器从项目工程文件读取编辑状态并用原生渲染器重新渲染结果 $R$，以 CIEDE2000 计算相对进展 $\text{closeness} = 1 - \Delta E(R,T)/\Delta E(S,T)$，仅当 $\text{closeness} \ge 0.75$ 且 $\Delta E(R,T) \le 4$ 且通过合法工具检查（禁止直接贴目标图或软件外改像素）才判通过。913 对人类标注验证显示该确定性指标与人类一致率达 72.5%（非边界区 82%，真实代理输出 90%，对 $\Delta E > 6$ 坏图 0% 误放行），且在 160 道真实 PlayRaw darktable 编辑上与生成集相关性达 Spearman $\rho = 0.78$。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

实验统一评测 **25 款模型**（12 款开源 VLM：Qwen3.5 0.8B–397B 八档、GLM-5.3-Flash、DeepSeek-V4.1-Flash、Step-3.7-Flash、Nemotron-3.5-Super-VL；11 款 GUI 专用代理：UI-TARS 四档、OpenCUA 三档、GUI-Owl-1.5-32B、EvoCUA-32B、Holo4 27B/35B；2 款闭源模型：Claude Opus 5.5 与 GPT-6.1 Sol 高推理档），并严格区分两条通道：

- **Program 通道（14 款通用模型，全 500 题，最多 4 次渲染）**：代理输出参数程序并查看每次渲染图，开源模型取 5 种子均值、闭源取 1 次运行（32k 输出上限，vLLM）。
- **GUI 通道（全部 25 款模型，OSWorld 100 步上限）**：覆盖可在界面回放的子集（darktable 53、RawTherapee 100、GIMP 100、Inkscape 73、Blender 100）；Qwen3.5 与 GUI 代理取 3 种子均值，其余取 1 次，软件卡死计失败。5 款应用等权平均，95% 自助置信区间在程序通道 ±3 pp、GUI 通道 ±4.6 pp 内。
- **表 3 因果干预实验定位失败根因**：给软件手册或工具说明卡片对 L2 几乎无助（开源 -1.0 至 +1.1 pp，GPT-6.1 最多 +8.0 pp）；但给出 `TARGET - START` 实测数值统计后 L2 立刻翻倍以上（开源 5.7%→14.9%、Opus 5.5 12.7%→34.0%、GPT-6.1 17.3%→47.3%），而把同一差值画成图像给开源模型几乎无效（+1.2 pp）。此外，允许 4 轮渲染时闭源模型在 99.8%–100% 的 L2 回合第一轮就停手，强制进行 4 轮视觉比对后 GPT-6.1 跃升至 50.4%（附加 ΔE 反馈达 62.2%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2（GoldiBench 5 款专业软件等权均值：darktable、RawTherapee、GIMP、Inkscape、Blender；L1 给定工具与数值、L2 仅给工具+目标图、L3 仅给目标图；程序通道 500 题/4 轮渲染，GUI 通道 OSWorld 100 步，表列 14 款代表模型）：同步报告双通道 L1/L2/L3 通过率（%）。

| 模型 | Program L1（%） | Program L2（%） | Program L3（%） | GUI L1（%） | GUI L2（%） | GUI L3（%） |
|---|---:|---:|---:|---:|---:|---:|
| GPT-6.1 Sol | 100.0 | 19.0 | 13.4 | 89.5 | 32.7 | 17.8 |
| Claude Opus 5.5 | 100.0 | 13.4 | 6.8 | 98.8 | 13.7 | 8.6 |
| GLM-5.3-Flash | 100.0 | 4.2 | 0.4 | 60.1 | 4.7 | 1.6 |
| Qwen3.5-397B-A17B | 100.0 | 10.5 | 2.2 | 14.2 | 1.0 | 0.1 |
| Qwen3.5-27B | 100.0 | 7.7 | 0.6 | 16.3 | 0.7 | 0.2 |
| DeepSeek-V4.1-Flash | 100.0 | 5.4 | 2.6 | 8.1 | 1.2 | 0.4 |
| Step-3.7-Flash | 100.0 | 7.4 | 0.6 | 0.0 | 0.0 | 0.0 |
| Nemotron-3.5-Super-VL | 100.0 | 6.8 | 0.6 | 0.0 | 0.0 | 0.0 |
| Holo4-27B | - | - | - | 52.6 | 2.3 | 2.0 |
| Holo4-35B | - | - | - | 36.7 | 1.8 | 0.2 |
| EvoCUA-32B | - | - | - | 17.6 | 0.8 | 0.0 |
| OpenCUA-72B | - | - | - | 16.2 | 0.9 | 0.2 |
| GUI-Owl-1.5-32B | - | - | - | 12.3 | 0.7 | 0.0 |
| UI-TARS-1.5-7B | - | - | - | 9.8 | 1.0 | 0.0 |

来源：[Table 2（25 款模型在 Program 与 GUI 双通道上的主结果，此处展示 14 款代表模型）](https://arxiv.org/html/2611.31590v1)；完整 25 模型与分应用细分见表 2 及附表 S10–S11。

- **从 L1 近满分到 L2/L3 断崖下跌，且参数扩容无法弥合**：程序通道上 4B 以上模型在 L1 全员 99.1%–100.0%，GUI 通道上 Opus 5.5 与 GPT-6.1 亦达 98.8% 与 89.5%；一旦隐藏数值（L2），所有开源与 GUI 代理在 GUI 通道跌至 **0.0%–4.7%**，最强闭源 **GPT-6.1 Sol** 亦仅 32.7%（程序 19.0%，L3 仅 17.8%/13.4%）。Qwen3.5 参数扩大近 500 倍（0.8B→397B），程序 L2 仅从 1.4% 缓慢爬至 10.5%，GUI L2 停留在 1.0%。
- **操作能力与效果判断高度解耦**：GUI 专用代理 Holo4-27B 虽把 GUI L1 抬高至 52.6%，但 L2 仅 2.3%；而 GPT-6.1 在 GUI L1（89.5%）低于 Opus 5.5（98.8%），却在 GUI L2（32.7% vs 13.7%）与 L3（17.8% vs 8.6%）大幅反超。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

GoldiBench 建立了专业创意软件领域首个无裁判、可分层归因的定量效果判断基准，但视觉重渲染范式与实验覆盖范围决定了其适用边界。

- **边界与混杂因素**：第一，色彩空间指标（CIEDE2000/closeness）仅适用于输出为渲染图像的全局单图编辑任务，无法直接评测音频混音、视频剪辑时间轴或需要局部蒙版笔刷的交互编辑；第二，主表 2 仅包含两款闭源模型（Claude Opus 5.5 与 GPT-6.1 Sol）且二者采用不同 GUI 脚手架（Opus 5.5 用原生 computer-use 工具，GPT-6.1 用通用 screenshot-to-pyautogui），且仅单次运行；第三，GUI 通道在 darktable（53 题）和 Inkscape（73 题）上仅覆盖可脚本回放的子集，与程序通道全 500 题分母不同，跨通道对比需结合附表 S10–S11；第四，held-out 测试集参考程序随基准公开发布，未来模型存在潜在数据污染风险。
- **未覆盖缺口与下一步控制**：后续需扩展至局部选区/图层蒙版编辑与非视觉专业软件（如音频/物理仿真）的定量目标校验，并在统一 GUI 代理接口下补测更多闭源多模态旗舰模型及私密留出集。
<!-- EVIDENCE:limitations:END -->
