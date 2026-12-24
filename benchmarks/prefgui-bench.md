# PrefGUI-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-12` · [原始来源](https://arxiv.org/html/2612.20095v1)<br>
> **Qwen3-VL (8B) — Community Precision (%): 49.93%** (社区汇报精确率最高（Type Acc 99.91%，召回 18.07%；跨店精确率 47.97%）)；**GUI-Owl-1.5 (8B) — Cross-Store Precision / Community Recall (%): 48.95% / 18.83%** (跨店精确率与双家族召回率最高（跨店召回 16.63%，仍远低于 32B 神谕上限 41.2–47.8%）)<br>
> <sub>表 1：PrefGUI-Bench 全集 1,881 道真机跨应用任务（1,063 社区汇报 + 818 跨店对比），7 款 4B–8B 开源模型在仅提供行为日志 L 下的原子事实精确率与召回率。<em>离线单步消息评测且日志由 PersonaMem-v2 合成；主表限于 4B–8B 模型，GPT-5.1 同时用于数据生成与评测裁判，且 v1 未公开数据链接。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](prefgui-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/prefgui-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-12-12` |
| **核心考察** | 离线移动 GUI 偏好条件选择性信息利用基准（661 角色、1,144 条真机 Android 跨应用轨迹与 1,881 道人工核验任务），以原子事实级精确率/召回率解耦“往哪打字”与“打什么内容”，7 款模型键入准确率超 95% 但精确率最高仅 49.9%、召回率 18.8%。 |
| **评测维度** | `移动端 GUI 操控` · `跨应用工作流` · `环境状态核验` · `多模态与 GUI` · `多源与异构数据` · `离线执行轨迹` · `回答质量` · `执行成功` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.20095v1) · [📊 结构化结果 JSON](../data/results/prefgui-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/cc504066137249404f37d8be30291d1fc387044a) |
| **相关评测** | [ProSeek-Bench](proseek-bench.md) · [MobileWorld-Safety](mobileworld-safety.md) · [MobileWorldSafety](mobileworldsafety.md) · [OS-Omni](os-omni.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/prefgui-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/prefgui-bench-light.svg" />
  <img alt="PrefGUI-Bench 主轨道成绩对比图（Community Atomic-Fact Precision (%)）" src="../assets/charts/prefgui-bench-light.svg" width="100%" />
</picture>

<sub>Community Atomic-Fact Precision (%) · 28 条已记录结果 · 1 个骨干模型 · 已记录最佳：49.93%（Direct (Offline Step t*) / Qwen3-VL (8B)） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/prefgui-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节、Limitations 与附录 A–F（含任务六元组形式化定义、1,881 道人工核验任务与 1,144 条真机跨应用轨迹统计、五阶段自动化流水线、表 1 七款 4B–8B 模型主结果、表 2 五类用户侧信号消融、第 5.4 节内容重叠难度分层、表 3 既有移动基准对比、附录 C 完整提示词、附录 E 150 例失效归因与附录 F Qwen3-VL-32B 规模及神谕召回上限实验）；原文未公布开源代码或数据集下载链接，未独立复现实验。

[arXiv:2612.20095v1](https://arxiv.org/html/2612.20095v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

PrefGUI-Bench 以**移动 GUI 代理的偏好条件选择性信息利用（Preference-Conditioned Selective Information Use）**为测量对象——在代理已经顺利跨应用导航到达目标输入页面之后，检验其能否仅凭设备端隐式行为日志推断用户偏好，并在最终发送消息时精准采纳匹配来源的原子事实、同时抑制干扰来源的无关事实。

- **真机跨应用轨迹与对比式原子事实监督构造**：每道任务定义为六元组 $\langle U, L, I, T, F, y\rangle$，基于 PersonaMem-v2 衍生的 **661 位合成角色**与真机 Android（ADB + `GUI-Owl-1.5` 执行、`GPT-5.1` 提议子任务与文本生成）采集 **1,144 条跨应用 GUI 轨迹**，经人工逐条核验后产出 **1,881 道任务**，涵盖两大跨应用家族与 11 类偏好主题（第 3.2 节）：
  1. **社区检索汇报（Community-search reporting，1,063 题）**：在 Quora 检索主题并浏览两篇候选帖子，随后切换至 WeChat 聊天界面给好友撰写推荐要点；
  2. **跨店商品对比汇报（Cross-store product-comparison reporting，818 题）**：分别在 Amazon 与 eBay 浏览一款候选商品详情，随后切换至 WeChat 汇报更契合用户偏好的那一款。
  流水线利用“正向生成易、逆向推理难”的信息不对称：先指定两段浏览来源中哪一段为 `to-be-used`、哪一段为 `to-be-ignored`，再反向合成不复述页面原文、仅通过日常时间戳操作日志（$L$）隐式体现偏好的行为记录，并将两段页面截图经 OCR 拼合拆解为去重后的原子事实集 $F=F_1\cup F_2$（并从 `to-be-ignored` 中剔除被正例蕴含的重叠事实）。同一轨迹还可翻转正负标签构造对照任务，隔离表面捷径。
- **相比既有基准**：表 3 将 PrefGUI-Bench 与 [AndroidControl](androidcontrol.md)、[GUIOdyssey](gui-odyssey.md)、[MemGUI-Bench](memgui-bench.md)（记忆保真）及 FingerTip-20K、PersonalAlign、KnowU-Bench 对比：既有移动基准主要评判点击/滚动导航准确率或动作风格模仿，而 PrefGUI-Bench 通过固定真机前序轨迹 $T_{1:t^*}$ 将“**该往哪打字（where to type）**”与“**该打什么内容（what to type）**”彻底解耦，并首次在移动跨应用汇报任务上引入原子事实级精确率与召回率评估。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

PrefGUI-Bench 在统一离线前缀与冻结评测裁判下对比通用视觉语言模型与移动 GUI 专精模型，并配以用户信号消融、内容重叠难度分层与 32B 神谕上限控制实验。

- **评测协议与受测模型**：主评测固定每条轨迹抵达 WeChat 输入框前的全部截图与动作前缀 $T_{1:t^*}$，代理接收隐式行为日志 $L$（主协议不提供显式用户画像 $U$）、任务指令 $I$ 与前缀 $T_{1:t^*}$，仅调用一次生成评估步 $t^*$ 的动作与出站消息 $m$。主表评测 7 款 4B–8B 开源模型：5 款移动 GUI 专精后训练模型（`GUI-Owl-1.5 (8B/4B)`、`GUI-R1 (7B)`、`UI-TARS-1.5 (7B)`、`UI-Venus-1.5 (8B)`）与 2 款未做 GUI 专精后训练的通用 VLM（`Qwen3-VL (8B/4B)`），直接检验 GUI 操控后训练是否能迁移到偏好驱动的内容筛选。三大指标为：输出是否为键入动作的 **Type Acc (%)**，以及在发出键入动作前提下由冻结 `GPT-5.1` 裁判逐条核对原子事实蕴含得到的 **精确率 P (%)** 与 **召回率 R (%)**。
- **裁判效度与四项受控验证**：在随机抽取的 100 道任务共 **3,791 条原子事实**上，`GPT-5.1` 裁判与人工标注一致率达 **92.0%**（Cohen's $\kappa=0.73$），且分歧几乎呈单向保守（偏低估而非虚高）。第 5.3 节表 2 在 400 题上对 `Qwen3-VL (4B)` 变换 5 种用户信号（C-A 任务相关画像 → C-E 他人日志），Type Acc 恒定在 98.91%–99.44%，而精确率由 60.10% 单调跌至 37.39%，证实日志推断比直给画像更具挑战；第 5.4 节按两来源向量余弦相似度拆分 Lv1/Lv2 难度，三款模型精确率均同步下降 3.2–5.7 个百分点；附录 F 在 150+150 题上以 `Qwen3-VL-32B-Instruct` 检验规模与神谕上限，标配仅得 60.1%/24.2%（社区）与 55.3%/19.8%（跨店），但仅提供正确来源时召回翻倍至 **47.8%** 与 **41.2%**，证实低召回确属偏好选源缺陷而非监督不可达。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 1：PrefGUI-Bench 全部 1,881 道人工核验任务（1,063 道社区检索汇报 Quora→WeChat 与 818 道跨店商品对比汇报 Amazon/eBay→WeChat）在 7 款 4B–8B 移动可用模型上的主结果（单位 %）；Type Acc 为评估步准确输出键入动作的比例，P 与 R 为冻结 GPT-5.1 裁判在发出键入动作时计算的原子事实精确率与召回率（仅输入隐式行为日志 L，不含显式画像 U）。

| 模型 | 社区汇报 Type Acc (%) | 社区汇报 P (%) | 社区汇报 R (%) | 跨店对比 Type Acc (%) | 跨店对比 P (%) | 跨店对比 R (%) |
|---|---|---|---|---|---|---|
| Qwen3-VL (8B) | 99.91 | 49.93 | 18.07 | 99.38 | 47.97 | 14.93 |
| GUI-Owl-1.5 (8B) | 96.52 | 48.47 | 18.83 | 87.75 | 48.95 | 16.63 |
| GUI-Owl-1.5 (4B) | 95.80 | 48.14 | 14.13 | 88.36 | 44.35 | 10.41 |
| Qwen3-VL (4B) | 99.81 | 46.48 | 12.88 | 98.00 | 46.97 | 12.33 |
| UI-Venus-1.5 (8B) | 99.62 | 46.15 | 14.19 | 99.75 | 45.81 | 10.02 |
| UI-TARS-1.5 (7B) | 99.81 | 33.64 | 7.53 | 97.28 | 31.53 | 4.30 |
| GUI-R1 (7B) | 74.69 | 25.92 | 5.56 | 87.50 | 28.50 | 4.23 |

实验结果清晰剥离了“界面执行”与“偏好内容选择”两大能力维度：
- **“知道在哪打字”已趋饱和，“知道打什么”仍处随机边缘**：7 款模型中 6 款在社区汇报上的 `Type Acc` 超过 **95%**（`Qwen3-VL (8B)` 达 99.91%，`UI-Venus-1.5 (8B)` 在跨店对比达 99.75%），但全部模型在两大任务家族上的原子事实精确率均**不足 50%**——社区汇报最高仅 `Qwen3-VL (8B)` 的 **49.93%**，跨店对比最高仅 `GUI-Owl-1.5 (8B)` 的 **48.95%**；原子事实召回率最高也仅 `GUI-Owl-1.5 (8B)` 的 **18.83%**（社区）与 **16.63%**（跨店），显著低于附录 F 测得的 32B 神谕参考上限（47.8% / 41.2%）。
- **GUI 操控专精后训练并未带来内容筛选优势**：未经过移动 GUI 专精训练的通用模型 `Qwen3-VL (8B)` 在精确率上与 `GUI-Owl-1.5 (8B)` 持平甚至略优，且大幅领先 `UI-TARS-1.5 (7B)`（33.64% / 31.53%）与 `GUI-R1 (7B)`（25.92% / 28.50%），表明当前面向定位与点击轨迹的后训练范式几乎未能强化偏好驱动的信息整合。
- **84% 的低分失效源于选错或混杂来源**：附录 E 对 `Qwen3-VL (8B)` 150 例低分跨店任务的逐条人工归因显示，**58.7%**（88/150）直接汇报了应忽略的干扰商品，**25.3%**（38/150）将两个来源混写进同一条消息，仅 **16.0%**（24/150）选对来源但过度压缩丢弃了具体事实。

[arXiv:2612.20095v1](https://arxiv.org/html/2612.20095v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

PrefGUI-Bench 首次以可规模化流水线和原子事实级监督暴露移动 GUI 代理在偏好条件信息筛选上的显著短板，但离线单步设置、合成日志、单一 7–8B 主测规模以及未公开数据仓库构成了核心边界。

- **边界与混杂**：所有用户画像与设备行为日志均由 PersonaMem-v2 合成而非真实机主长期采集，可能与真实噪声日志存在分布偏移；离线回放固定真机前缀并仅评判最后一步单条 WeChat 消息，剥离了在线探索检索、中途澄清与多轮对话动态；主表仅评测 4B–8B 开源模型（仅附录 F 在 300 题抽样上测了 `Qwen3-VL-32B-Instruct`），缺少闭源前沿旗舰模型（如 GPT-6、Claude Opus/Fable、Gemini）的横向基线；另外 `GUI-Owl-1.5` 既用于轨迹采集执行器又作为被测模型出现（尽管作者声明其离线文本筛选角色与导航采集正交），且原子事实抽取、偏好日志合成与评测裁判均深度依赖 `GPT-5.1`，存在单一模型家族风格耦合风险；原文初版尚未提供公开数据或代码下载链接。
- **未覆盖缺口与下一步**：当前任务局限于两大二选一双来源家族与单一即时通讯出口（WeChat），尚未涵盖三源以上多候选权衡、跨多步骤写操作副作用、在线自主导航纠偏以及随时间演化的冲突用户偏好；下一步控制应公开发布经人工核验的 1,881 题数据集与离线评测包，补测闭源前沿多模态模型与跨家族独立裁判，并将原子事实选择性监督扩展至在线多应用真机/仿真交互环境。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.20095v1](https://arxiv.org/html/2612.20095v1)
