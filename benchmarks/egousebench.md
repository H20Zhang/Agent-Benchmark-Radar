# EgoUseBench：面向动态演进第一视角穿戴情境的计算机使用基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-25` · [原始来源](https://arxiv.org/html/2611.34466v2)<br>
> **GPT-6.1 Terra — Online Ego Use SR (%): 87.0%** (总榜与三类动态任务全第一（对照 Computer-Use 94.0%）)；**Gemini 3.8 Flash — Online Ego Use SR (%): 76.0%** (第二（93 项复合变化任务达 77.4%，表 4）)；**DeepSeek-V4.1-Flash — Online Ego Use SR (%): 62.5%** (开源权重模型最高（复合变化任务跌至 40.9%）)<br>
> <sub>表 1–2，EgoUseBench 同源 200 题 Online Ego Use（142 Graft / 30 Refresh / 28 Clarify，BrowserGym 20 步）在 6 款模型上的终态成功率。<em>共享 BrowserGym JSON 接口对纯像素模型（UI-TARS-1.5-7B 记 0.0%）不适配；且为单次运行。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](egousebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/egousebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-11-25` |
| **核心考察** | 依托 74+ 小时真实第一视角穿戴视频与本地持久化 Amazon/YouTube/Google Maps 仿真构建的 693 项 Ego Use 基准，以同源 200 题三元组对比显式 Computer-Use（均值 86.1%）、离线（64.2%）与在线动态演进（63.4%，相对降 26.3%），揭示跨帧状态修订与开源闭源 48 pp 断层。 |
| **评测维度** | `网页交互执行` · `环境状态核验` · `动态界面与安全鲁棒` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.34466v2) · [📦 数据](https://huggingface.co/datasets/yurun-chen/EgoUseBench) · [📊 结构化结果 JSON](../data/results/egousebench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/fad092e2f4d6e7310a60bdca4e2daad82ce3f63f) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [GUITAR-Bench](guitar-bench.md) · [OS-Omni](os-omni.md) · [PhoneBench](phonebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/egousebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/egousebench-light.svg" />
  <img alt="EgoUseBench 主轨道成绩对比图（Online Ego Use SR (%)）" src="../assets/charts/egousebench-light.svg" width="100%" />
</picture>

<sub>Online Ego Use SR (%) · 19 条已记录结果 · 7 个骨干模型 · 已记录最佳：87%（BrowserGym (20 steps) / GPT-6.1 Terra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/egousebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部正文章节与附录 A–E（含 >74 小时第一视角视频构建的 693 项三设定任务、Graft/Refresh/Clarify 九类动态演变协议、本地持久化 Amazon/YouTube/Google Maps 仿真环境、表 1–4 与附表 S4–S8 的 6 主力模型 + UI-TARS-1.5-7B 实验及失败归因），并核验 HuggingFace 数据集可访问；未复现实验。

[arXiv:2611.34466v2](https://arxiv.org/html/2611.34466v2) · [Official dataset](https://huggingface.co/datasets/yurun-chen/EgoUseBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比以静态显式文字指令驱动的网页/桌面基准（WebArena、Online-Mind2Web、OSWorld）以及仅提供执行前离线视频上下文的多模态任务，EgoUseBench 面向智能眼镜等 AI 穿戴设备的真实交互范式——**Ego Use（第一视角驱动的计算机使用）**：数字任务直接源于用户正在进行的物理世界活动，而随穿戴视角推移不断抵达的新画面与新需求，可能使代理先前已经执行并持久化的网页状态（例如已加入购物车的商品）失效并要求在线修订。

- **693 项任务 × 74+ 小时真实第一视角视频 × 三种递进设定**：视频素材源自 Ego2Web、CaptainCook4D、HD-EPIC、EgoOops、EgoLife、HoloAssist 与 EgoSchema 七大真实第一视角数据集，在本地高保真持久化模拟的 **Amazon、YouTube 与 Google Maps** 网站上构建 **293 项 Online Ego Use 任务**（200 项主评测 + 93 项复合变化任务），并为全部 200 项主任务构造严格锁定同一网站与最终目标的 **200 项显式 Computer-Use** 与 **200 项 Offline Ego Use**（执行前给完视频）配对三元组。双人独立抽检 40 题通过率达 90%。
- **三类信息演变（Graft / Refresh / Clarify）与持久化状态修订**：主集 200 题按执行中途的信息变化分为 **Graft**（142 题：用户中途修改需求，细分为 Refine 73、Augment 47、Replace 14、Drop 8，支持提前完成后待机唤醒）、**Refresh**（30 题：指令不变但后续新画面带来新视觉证据，分 Replace 15 推翻旧选与 Retain 15 保持有效）与 **Clarify**（28 题：开场视角存在多个候选对象，代理可发问获取固定审核回复，分 Position 12、Sequence 11、Variant 5）。终态评分对规范化后的网站持久化状态集合（实体、数量与包装单位换算）做确定性等值校验，中间犯错若在结束前成功修订仍予通过。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主评测在统一 **BrowserGym** 文本/结构化动作接口下运行 **6 款多模态模型**（3 款闭源：GPT-6.1 Terra、Gemini 3.8 Flash、Doubao Seed 2.1 Pro；3 款开源：DeepSeek-V4.1-Flash、Qwen3.5-27B、Kimi K2.6），并在附录表 S4 补充测试开源 GUI 模型 UI-TARS-1.5-7B。每题单次运行，上限 **20 个决策步**，主指标为终态成功率（SR，%），辅以 95% 录屏级 Bootstrap 置信区间与 Token 成本统计。

- **三设定同题配对隔离“第一视角感知”与“在线演变”代价**：在完全相同的 200 个最终目标上，6 款模型等权平均成功率从显式 **Computer-Use 86.1%** 骤降至 **Offline Ego Use 64.2%** 与 **Online Ego Use 63.4%**——Online Ego Use 较显式 Computer-Use 相对下降 **26.3%**（绝对下降 22.7 pp），证明把物理第一视角画面绑定到网页实体并动态维护持久化状态本身造成巨大落差。
- **在线到达时机、历史压缩与复合变化压力测试（表 3–4）**：在 Graft 任务上，若代理提前结束再被后续需求唤醒（Wake-up），三款代表模型表现比执行中途并行抵达（Concurrent）大幅下降 8.2–20.4 pp（表 3）；在 93 项同时叠加多种动态变化的复合任务上（表 4），DeepSeek-V4.1-Flash 从主集 62.5% 跌至 **40.9%**（Clarify+Refresh 仅 **23.8%**）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 1 与表 2（EgoUseBench 同源 200 题三元组匹配评测：142 Graft、30 Refresh、28 Clarify，统一 BrowserGym 接口、每题单次运行、上限 20 步、终态规范化确定性判分）：同步报告显式 Computer-Use、Offline Ego Use 与 Online Ego Use 成功率（%）及 Online 各子类表现（%）。

| 模型 | Computer-Use（%） | Offline Ego Use（%） | Online Ego Use（%） | Online Graft Refine（%） | Online Refresh Replace（%） | Online Refresh Retain（%） | Online Clarify Position（%） |
|---|---:|---:|---:|---:|---:|---:|---:|
| GPT-6.1 Terra | 94.0 | 84.0 | 87.0 | 86.3 | 86.7 | 80.0 | 75.0 |
| Gemini 3.8 Flash | 89.5 | 76.5 | 76.0 | 72.6 | 73.3 | 80.0 | 75.0 |
| Doubao Seed 2.1 Pro | 92.0 | 76.5 | 75.0 | 76.7 | 53.3 | 73.3 | 66.7 |
| DeepSeek-V4.1-Flash | 89.0 | 66.0 | 62.5 | 69.9 | 53.3 | 33.3 | 41.7 |
| Qwen3.5-27B | 74.5 | 41.5 | 41.0 | 37.0 | 26.7 | 46.7 | 58.3 |
| Kimi K2.6 | 77.5 | 40.5 | 39.0 | 39.7 | 6.7 | 46.7 | 16.7 |

来源：[Table 1（Online 子类成功率）与 Table 2（同源 200 题三设定对比）](https://arxiv.org/html/2611.34466v2)；UI-TARS-1.5-7B 在统一 JSON 接口下三设定均为 0.0%（附表 S4/S8）。

- **闭源与开源在动态第一视角对齐上急剧分化**：显式 Computer-Use 上 6 款模型差距仅 19.5 pp（74.5%–94.0%），切入 Online Ego Use 后差距骤扩至 **48.0 pp**——**GPT-6.1 Terra** 仍保持 **87.0%**（95% CI [82.0, 91.5]），**Gemini 3.8 Flash**（76.0%）与 **Doubao Seed 2.1 Pro**（75.0%）紧随其后，而 **Qwen3.5-27B**（41.0%）与 **Kimi K2.6**（39.0%）跌去逾 33–38 pp。
- **旧网页状态残留与指代歧义是核心失误**：在 Refresh Replace 上 Kimi K2.6 跌至 **6.7%**、Qwen3.5-27B 仅 26.7%；轨迹错误归因显示，模型经常在看到新需求或新画面后虽然找到了新商品，却忘了删除先前加入购物车的过时选项，导致终态校验失败。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

EgoUseBench 首次将穿戴设备流式第一视角感知与持久化网页动作状态修订结合进可控对比基准，但仿真网站规模与接口格式带来清晰的使用边界。

- **边界与混杂因素**：第一，交互环境限于本地模拟的 Amazon、YouTube 与 Google Maps 三个基于 BM25 检索的简化网页（每题上限 20 步），任务复杂度低于全功能桌面操作系统或真实多站工作流；第二，评测采用统一 BrowserGym 结构化 JSON 接口，导致原生像素动作模型 UI-TARS-1.5-7B 因格式与元素 ID 不兼容全部记 0.0%（附表 C.1 明确提示该结果反映共享接口而非原生适配器）；第三，Clarify 任务的提问返回预写固定文本，只测“是否发问”而不区分提问措辞质量；第四，Refresh Retain 子类仅靠终态正确无法区分代理是否真的利用了后续帧，且 200 题主评测均为单次运行。
- **未覆盖缺口与下一步控制**：后续需将动态第一视角上下文扩展至原生像素 GUI 动作空间与跨应用桌面/移动工作流（衔接 GlassGround 与 PhoneBench），并引入基于语义理解的动态澄清用户模拟器与多次重复可靠性指标。
<!-- EVIDENCE:limitations:END -->
