# MiniWoB++：交互式微型网页操控基准先驱

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2018-02-24` · [原始来源](https://arxiv.org/html/1802.08802)<br>
> **DOMnet+WGE — Mean SR (11 Table-1 tasks): 79.0%** (8 项新增 MiniWoB++ 任务均值 71.3%)；**DOMnet+BC+RL — Mean SR (11 Table-1 tasks): 37.3%** (8 项新增 MiniWoB++ 任务均值 31.8%)<br>
> <sub>表1，11 项核心与 MiniWoB++ 新增困难任务（每任务 10 条人工演示、关闭部分奖励，严格 +1/-1 稀疏终端成功率）；DOMnet+WGE 与 BC+RL 及纯工作流策略对比。<em>早期结果依赖每任务 10 条演示的监督+强化学习，与现代零样本大模型在 BrowserGym 125 题全集上的协议不可直接混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](miniwob-plus-plus.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/miniwob-plus-plus.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🧩 先驱 (Precursor) · `2018-02-24` |
| **核心考察** | 涵盖 100+ 合成 HTML/JS 微型网页任务与稀疏二元奖励的交互式浏览器基准，通过随机布局、同义词指令与多目标控件评测开创了程序化网页智能体评估范式。 |
| **评测维度** | `网页交互执行` · `环境状态核验` · `动态界面与安全鲁棒` · `网页与实时搜索` · `多模态与 GUI` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/1802.08802) · [💻 代码](https://github.com/Farama-Foundation/miniwob-plusplus) · [🌐 项目](https://miniwob.farama.org/) · [🏆 榜单](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard) · [📊 结构化结果 JSON](../data/results/miniwob-plus-plus.json) · [📚 引用 400](https://www.semanticscholar.org/paper/bde33decb6279e3bd9ffa37928b2eb89418cc614) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [Seam](seam.md) · [A11yDetectBench](a11ydetectbench.md) · [EgoUseBench](egousebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/miniwob-plus-plus-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/miniwob-plus-plus-light.svg" />
  <img alt="MiniWoB++ 主轨道成绩对比图（Success Rate (%)）" src="../assets/charts/miniwob-plus-plus-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 13 条已记录结果 · 9 个骨干模型 · 已记录最佳：74.9%（OrbyAgent / Claude 3.5 Sonnet） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/miniwob-plus-plus.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 ICLR 2018 原文方法、环境与奖励设置、表 1 主实验结果、Alaska 扩展实验及讨论章节，并核验 Farama 官方仓库与 BrowserGym 125 题标准化榜单；未复现实验。

[arXiv:1802.08802v1](https://arxiv.org/html/1802.08802) · [Farama MiniWoB++](https://github.com/Farama-Foundation/miniwob-plusplus) · [BrowserGym Leaderboard (2026-12-05)](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

MiniWoB++（Liu et al., ICLR 2018）在 OpenAI 原始 MiniWoB（Shi et al., 2017）的 80 项 160×210 像素 HTML/JS 微型网页任务之上，系统引入了高随机性布局、可变表单顺序、同义词与自然语言目标以及长程多目标操作（如 `click-checkboxes-large`、`multi-ordering`、`social-media-all/some`、`email-inbox-nl`），后经社区与 Farama Foundation 维护扩展至 100+（BrowserGym 中标准化为 125 项）可程序化重置任务。

- **核心测量对象变化**：相比早期依赖静态屏幕点击或纯像素视觉特征的 MiniWoB 实验，MiniWoB++ 将任务状态显式建模为可交互 DOM 树与文本目标，把评测焦点推向“在随机化 UI 结构与稀疏终端奖励下，将自然语言约束稳定落地为 Click/Type 动作序列”的能力。
- **在计算机操控谱系中的先驱定位**：MiniWoB++ 首次确立了浏览器智能体的标准闭环接口（观测 DOM/像素 → 离散浏览器动作 → 确定性 JS/DOM 终端状态验证），后续 Mind2Web（真实网站）、WebArena（自托管多站点）与 WorkArena/BrowserGym（企业 SaaS 与统一接口）均直接回应其“环境过于简化”的局限并继承其可执行评测范式。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测协议在演化中形成两条必须严格隔离的轨道：原论文监督+强化学习轨道与现代 BrowserGym 零样本/通用代理轨道。

- **原论文受控协议**：作者从原始 80 任务筛选出 40 项仅需 `Click(e)` 与 `Type(e, t)` 的任务并叠加 8 项 MiniWoB++ 新增困难任务，统一关闭所有部分奖励，仅在完成目标时给出 `+1`、否则 `-1`；每任务采集 10 条 AMT 演示（含鼠标/键盘事件与完整 DOM），验证集择优后报告测试成功率。另建 `Alaska` 移动端机票检索任务（375×667、200+ DOM 元素、至少 11 步）检验真实页面迁移。
- **现代 BrowserGym 统一协议**：ServiceNow BrowserGym 将全部 125 项 MiniWoB++ 任务纳入统一 AXTree/DOM/截图观测与 `bid` 动作空间（每任务 5 个随机种子，15 步上限，严格协议校验 `followed_evaluation_protocol=Yes`），使 GPT-4o、Claude 3.5/4 Sonnet、GPT-5 与微调模型（如 A3-Qwen3.5-9B）得以跨代公平比较，避免历史上 35 题、45 题、56 题（WebGUM 子集）各自挑选子集造成的分数失真。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表1：160×210 网页环境关闭部分奖励（仅 +1/-1 稀疏终端奖励），每任务 10 条人工演示；比较 DOMnet+BC+RL、纯工作流策略 πw 与 DOMnet+WGE 的测试成功率（%）。

| 任务（+ 为 MiniWoB++ 新增） | 最大完美步数 | BC+RL（%） | 纯工作流 πw（%） | WGE（%） |
|---|---|---|---|---|
| click-checkboxes | 7 | 98 | 81 | 100 |
| click-checkboxes-large + | 13 | 0 | 43 | 84 |
| click-checkboxes-soft + | 7 | 51 | 34 | 94 |
| click-checkboxes-transfer + | 7 | 64 | 17 | 64 |
| multi-ordering + | 4 | 5 | 78 | 100 |
| multi-layout + | 4 | 99 | 9 | 100 |
| social-media | 2 | 15 | 2 | 100 |
| social-media-all + | 12 | 1 | 0 | 0 |
| social-media-some + | 12 | 2 | 3 | 42 |
| email-inbox | 4 | 43 | 3 | 99 |
| email-inbox-nl + | 4 | 28 | 0 | 93 |

来源：[Table 1 (Section 6.2)](https://arxiv.org/html/1802.08802)。

- **原论文结论**：表 1 表明传统行为克隆+强化学习（`BC+RL`）在 `click-checkboxes-large`（0%）、`multi-ordering`（5%）与 `social-media-some`（2%）上几乎崩溃，而工作流引导探索（`WGE`）将 11 项任务均值从 37.3% 拉升至 79.0%（`multi-ordering`、`multi-layout`、`social-media` 均达 100%），仅在需遍历全部匹配项的 12 步任务 `social-media-all` 保持 0%。在 `Alaska-Shi17` 上 WGE 仅用 1 条演示即达 0.97 平均奖励（对比 Shi17 用 80 条演示的 0.57）。
- **现代 BrowserGym 125 题榜单进展（2025–2026）**：在零样本/通用代理全量 125 题协议下，`OrbyAgent / Claude 3.5 Sonnet` 达 **74.9%**（±1.2），`GenericAgent / GPT-5` 达 **71.5%**，`GenericAgent / GPT-5-mini` 达 **71.0%**，`GenericAgent / Claude 4 Sonnet` 达 **70.7%**，`A3-Qwen3.5-9B` 微调模型达 **69.0%**（均显著低于人类 93.5%，剩余失分集中在精细鼠标拖拽、Canvas 几何与实时倒计时微任务）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MiniWoB++ 的历史价值在于以低成本验证交互控制原语，但其分数不能代表真实网页或桌面任务能力。

- **核心局限与混杂因素**：第一，160×210 像素的单页合成页面平均仅含约 28 个 DOM 元素、3.6 步交互，缺乏真实网站的异步加载、多标签页状态与深层导航树；第二，历史上各论文常在 35/45/56/125 题等不同子集与 DOM/像素不同动作空间上报告分数（例如 WebGUM 在 56 题子集达 86.1% 但依赖 347K 演示），若不标明子集与训练数据量极易误导；第三，部分 Canvas 绘图与实时竞速任务受浏览器渲染时延与低层像素控制约束，与高阶语义规划脱钩。
- **未覆盖缺口与下一坐标**：当前 MiniWoB++ 仅应作为浏览器动作原语与探索算法的轻量单元测试；衡量真实互联网泛化与多页面状态修改需转向 WebArena、Online-Mind2Web 与 WorkArena/WorkArena++，衡量跨应用 OS 操控需转向 OSWorld-Verified 与 AndroidWorld。
<!-- EVIDENCE:limitations:END -->
