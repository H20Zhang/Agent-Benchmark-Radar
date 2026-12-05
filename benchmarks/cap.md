# CAP：面向复杂动作与视觉感知的可扩展跨站浏览器代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-08-09` · [原始来源](https://arxiv.org/html/2608.08392v1)<br>
> **Comet (Gemini 3.1 Pro) — Partial Completion (%): 48.0%** (部分完成度与复杂动作/感知全场最高（严格成功率 6.0%）)；**Browser-Use + DeepSeek-V4-Flash — Partial Completion (%): 25.0%** (开源 Browser-Use 框架最高（严格成功率 2.9%）)；**Manus — Success Rate (%): 8.0%** (代理最高严格成功率（部分完成度 23.0%；人类 10.0% / 35.0%）)<br>
> <sub>表2，CAP 198 项跨站实时网页评测集（GPT-4o 可验证 Agent-as-a-Judge 裁判），对比 5 个商业浏览器代理、3 个开源 Browser-Use 代理与人类基线。<em>商业代理（官方产品黑盒与长输出）与 50 步开源 Browser-Use 存在脚手架与输出长度差异（Comet 平均 104.36k token vs 其余 3–8k），且严格合取条件使人类 1 小时成功率仅 10.0%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](cap.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/cap.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-08-09` |
| **核心考察** | 覆盖 108 个真实网站、24 个领域的 420 项跨站浏览器代理基准（192 公开 / 228 私有），基于 58 类复杂 UI 交互动作与 50 类视觉感知构建站点卡片，并以可验证 Agent-as-a-Judge 层级量规树（人工一致率 96%）联合诊断执行与感知瓶颈。 |
| **评测维度** | `网页交互执行` · `视觉定位与元素识别` · `跨应用工作流` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `可执行验证` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.08392v1) · [💻 代码](https://github.com/WarriorXu0302/CAP-Bench) · [📦 数据](https://huggingface.co/datasets/Warrior0302/CAP-Bench) · [🌐 项目](https://warriorxu0302.github.io/CAP-Bench/) · [🏆 榜单](https://warriorxu0302.github.io/CAP-Bench/leaderboard.html) · [📊 结构化结果 JSON](../data/results/cap.json) · [📚 引用 3](https://www.semanticscholar.org/paper/b125c45a36afd7126f279ecdc2ff08fb9cec8de2) |
| **相关评测** | [Odysseys](odysseys.md) · [OSWorld 2.0](osworld-2.md) · [MyPCBench](mypcbench.md) · [Online-Mind2Web](online-mind2web.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cap-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cap-light.svg" />
  <img alt="CAP 主轨道成绩对比图（Partial Completion (%)）" src="../assets/charts/cap-light.svg" width="100%" />
</picture>

<sub>Partial Completion (%) · 16 条已记录结果 · 4 个骨干模型 · 已记录最佳：48%（Comet / Gemini 3.1 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/cap.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文站点卡片分解—重组管线、58 类动作与 50 类感知分类表、可验证 Agent-as-a-Judge 量规树、表 1–2 与附录 A/F/I 人工一致性与跨裁判检验，并核验官方 GitHub、HuggingFace 数据集与排行榜页均可访问；未复现实验。

[arXiv:2608.08392v1](https://arxiv.org/html/2608.08392v1) · [Official code](https://github.com/WarriorXu0302/CAP-Bench) · [Official leaderboard](https://warriorxu0302.github.io/CAP-Bench/leaderboard.html)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

CAP 将跨站网页代理评测从“点击链接+输入文本+最终答案匹配”推进到同时显式刻画**复杂 UI 组件操控（Complex Actions）**与**动态视觉内容理解（Complex Perception）**的可诊断框架，填补了 Mind2Web 2 等跨站基准仅打最终分而无法定位“究竟是控件不会操作还是图表看不懂”的空白。

- **基于 Ant Design 的站点卡片分解—重组管线（420 项任务 / 108 个真实网站）**：作者先从 SimilarWeb 筛选 24 个功能领域共 108 个高流量免登录无反爬真实网站，参照 Ant Design 组件体系归纳出 **58 类复杂交互动作**（含多级联选、双滑块区间拖动、无限滚动、表格排序筛选、地图拖拽缩放、图表悬停等）与 **50 类视觉感知挑战**（含图表极值/趋势读数、日历价格标注、3D 地图遮挡、全景朝向、跨图对比等），为每个网站标注结构化站点卡片（人工抽检 36 张卡片总体准确率 92.3%，表 F.1），再经亲和度采样重组为 **420 项跨站任务**（192 公开 / 228 私有防污染），平均每题横跨 3 个网站（2–14 个）、涵盖 7 项复杂动作与 4 项感知考点。
- **可验证 Agent-as-a-Judge 层级量规树**：LLM 代码生成器依据受白名单约束的验证原语为每题生成 Python 评分脚本，物化出叶子节点分别绑定具体动作或感知考点的层级量规树，由评判代理核验来源 URL 与论断，直接输出部分完成度、严格成功率以及 `Complex-A` / `Complex-P` 能力分项。附录表 I.1 检验 100 条人工裁决达成 **96% 一致率（κ = 0.84）**，表 I.2 证明更换 GPT-4o、Claude-Opus-4.8、GLM、Qwen3-235B、DeepSeek-V4-Flash 五种裁判骨干后系统排序完全一致。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主表（表 2）在 198 项固定评测集上对比三类主体，全部由同一套 **GPT-4o** 驱动的可验证 Agent-as-a-Judge 评分，并报告均值与标准差（DeepSeek-V4-Flash 未列标准差与耗时/长度）：

- **商业浏览器代理 vs 同框架开源基线**：5 个商业产品（Comet [Gemini 3.1 Pro]、Fellou、Manus、Dia、Genspark）于 2025 年 11–12 月通过官方默认接口测试；3 个开源基线统一运行于 **Browser-Use 2** 框架（每题最多 50 步推理—动作循环），分别接入 DeepSeek-V4-Flash、Claude-4.5-Sonnet 与 GPT-5 以隔离骨干差异。
- **人类标定基线与主指标选取**：12 名计算机研究生在单题 1 小时限时下完成任务并接受同一裁判评分。由于任务跨越 2–14 个网站且要求所有执行、感知与格式叶子节点**全部合取满足**，人类严格成功率仅 10.0%、部分完成度 35.0%；作者在 5.2 节 Finding 1 明确指出 **Partial Completion（部分完成度）** 是比二元严格成功率更具区分度的主要对比指标。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2（198 项 CAP 固定评测集，GPT-4o 可验证 Agent-as-a-Judge 评分）：商业浏览器代理（2025年11–12月官方默认接口）与开源 Browser-Use 2 框架（50 步上限）及 12 名计算机研究生人类基线（1 小时限时）并列报告部分完成度、严格成功率、复杂动作（Complex-A）与复杂感知（Complex-P）。

| 系统 | 部分完成度（%） | 严格成功率（%） | 复杂动作 Complex-A（%） | 复杂感知 Complex-P（%） |
|---|---|---|---|---|
| Comet (Gemini 3.1 Pro) | 48.0 | 6.0 | 67.0 | 58.0 |
| Human (1h limit) | 35.0 | 10.0 | 35.0 | 34.0 |
| Browser-Use + DeepSeek-V4-Flash | 25.0 | 2.9 | 33.7 | 34.2 |
| Fellou | 24.0 | 7.0 | 28.0 | 25.0 |
| Manus | 23.0 | 8.0 | 33.0 | 29.0 |
| Browser-Use + Claude-4.5-Sonnet | 21.0 | 5.0 | 32.0 | 32.0 |
| Dia | 19.0 | 4.0 | 28.0 | 23.0 |
| Genspark | 16.0 | 5.0 | 30.0 | 28.0 |
| Browser-Use + GPT-5 | 15.0 | 2.0 | 29.0 | 23.0 |

来源：[表 2（主实验结果）](https://arxiv.org/html/2608.08392v1)；官方私有集排行榜见 [CAP Leaderboard](https://warriorxu0302.github.io/CAP-Bench/leaderboard.html)。

- **全员严苛低通过率与“中间强、收口弱”**：所有系统在严格成功率上均低于 8.0%（Manus 8.0%、Fellou 7.0%、Comet 6.0%）。**Comet（Gemini 3.1 Pro）** 在部分完成度（**48.0%**）、Complex-A（67.0%）与 Complex-P（58.0%）上均大幅领先其他代理乃至 1 小时限时人类（35.0%），但其平均输出高达 **104.36k tokens**（其余产品仅 3–8k），反映出它能收集大量中间证据却难以在最终回答中无遗漏地合取满足全部量规叶节点。在同框架开源基线中，DeepSeek-V4-Flash（25.0%）领先 Claude-4.5-Sonnet（21.0%）与 GPT-5（15.0%）。
- **视觉感知是比 UI 操作更严峻的短板**：全部 5 个商业产品及 Browser-Use + GPT-5 的 `Complex-P` 均低于 `Complex-A`（例如 Comet 58.0% vs 67.0%、GPT-5 23.0% vs 29.0%、Dia 23.0% vs 28.0%），证明从动态渲染图表、地图与复杂视觉控件中精准读取信息仍是当前浏览器代理的首要瓶颈。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

CAP 以结构化站点卡片和层级量规树实现了跨站动作与视觉感知的解耦诊断，但在严格合取天花板、评测时效性与自动化构建残余误差上仍需审慎解读。

- **边界与混杂因素**：第一，1 小时限时人类严格成功率仅 10.0%（部分完成度 35.0%），说明部分长链路合取格式要求超出常规人类单次操作耐受度，单看严格成功率易过度压缩区分度；第二，5 个商业产品采自 2025 年 11–12 月快照，除 Comet 标注 Gemini 3.1 Pro 外其余未披露底层模型版本，且 Comet 104k token 输出与 50 步开源 Browser-Use 属于不同资源约束的端到端系统对比；第三，自动生成站点卡片在复杂动作项的人工抽检准确率为 88.7%（表 F.1），且可验证量规树基于实时公网校验，仍受网页演化与评测时间窗口漂移影响。
- **未覆盖缺口与下一步控制**：后续需在官方私有集榜单持续刷新 2026 年新一代前沿模型，在统一输出长度/步数预算下分离骨干与浏览器脚手架贡献，并对人类频繁遗漏的非关键格式叶节点进行分层标定。
<!-- EVIDENCE:limitations:END -->
