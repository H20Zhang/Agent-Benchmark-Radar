# WorkArena：真实企业 SaaS 原子工作流与 BrowserGym 标准基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-03-12` · [原始来源](https://arxiv.org/html/2403.07718)<br>
> **BrowserGym GenericAgent / GPT-4o — WorkArena L1 SR: 42.7% (±1.5)** (纯 AXTree 最佳)；**BrowserGym GenericAgent / GPT-4o-V — WorkArena L1 SR: 41.8% (±1.7)** (多模态截图+AXTree)<br>
> <sub>表2，WorkArena L1 全部 33 类任务 × 10 种子（共 330 回合，每回合最多 15 步，BrowserGym `bid` 动作空间与分层自助法标准误）。<em>BrowserGym 榜单中后期 79.1%（GPT-5）与 90.3%（IpaziaHPA / Gemini 3 Flash）均将 max_steps 从 15 放宽至 30（followed_evaluation_protocol=No），不可与严格 15 步协议混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](workarena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/workarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · ↗ 过渡 (Transition) · `2024-03-12` |
| **核心考察** | 基于真实 ServiceNow 企业平台的 33 类原子知识工作任务（19,912 个参数化实例），覆盖表单、列表筛选排序、仪表盘与服务目录，并同步推出统一网页智能体框架 BrowserGym。 |
| **评测维度** | `网页交互执行` · `环境状态核验` · `网页与实时搜索` · `多模态与 GUI` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2403.07718) · [💻 代码](https://github.com/ServiceNow/WorkArena) · [🌐 项目](https://servicenow.github.io/WorkArena/) · [🏆 榜单](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard) · [📊 结构化结果 JSON](../data/results/workarena.json) · [📚 引用 499](https://www.semanticscholar.org/paper/fa96417f8766568ba570088513940bbf14e3b356) |
| **相关评测** | [WorkArena++](workarena-plus-plus.md) · [WebArena](webarena.md) · [VisualWebArena](visualwebarena.md) · [DeepWork](deepwork.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/workarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/workarena-light.svg" />
  <img alt="WorkArena 主轨道成绩对比图（Success Rate (%)）" src="../assets/charts/workarena-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 12 条已记录结果 · 11 个骨干模型 · 已记录最佳：63.3%（GenericAgent / Claude Sonnet 4） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/workarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 ICML 2024 原文 ServiceNow 企业任务设计、BrowserGym 统一接口、表 1–6 主结果与消融及附录 A–B，并核验官方 GitHub 与 HuggingFace BrowserGym 实时排行榜（2026-12-05）；未复现实验。

[arXiv:2403.07718v5](https://arxiv.org/html/2403.07718) · [Official code](https://github.com/ServiceNow/WorkArena) · [BrowserGym Leaderboard (2026-12-05)](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

WorkArena（Drouin et al., ICML 2024）将网页智能体评测推进到真实商业企业软件——运行在 ServiceNow 个人开发者实例（PDI）上的 **33 类常见白领原子任务**（12 类列表筛选/排序、5 类表单创建、9 类服务目录采购、4 类图表仪表盘读数、2 类导航菜单/身份模拟、1 类知识库检索），通过参数化模板生成 **19,912 个独立实例**，每类任务均附带 Playwright 专家 Oracle 与后端数据库确定性验证脚本。

- **企业界面复杂度与 BrowserGym 生态**：相比消费级网站，企业 SaaS 包含庞大的无障碍树、自动补全下拉框、折叠标签页、日期控件与多条件组合筛选器；同期开源的 **BrowserGym** 更将 MiniWoB++、WebArena、VisualWebArena 与 WorkArena 统一至同一 Gymnasium 观测/动作与交互聊天接口，极大提升了跨基准对照实验的复现性。
- **相比既有基准的演化**：相较 WebArena 聚焦消费/社区/代码四类站点，WorkArena 首次将企业级知识工作 UI 纳入可执行评测；而其原子任务（L1）偏显式指令、少高阶规划的特性，又在四个月后直接演化出组合推理升级版 **WorkArena++（L2/L3）**。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

WorkArena 的实验协议以步数预算与严格协议标记为核心分水岭。

- **原论文与严格 BrowserGym 协议**：全部 33 类任务各采样 10 个随机种子（共 330 回合），通过分层自助重采样 1,000 次估计标准误，**单回合步数严格限制在 15 步以内**（表 6 显示许多 FilterList 与 CreateHardwareAsset 任务的 Oracle 步数高达 16–47 步，意味着严格 15 步下若不开多动作或更强规划，复杂列表/表单任务极易超时）。
- **步数预算敏感性（必须分轨）**：BrowserGym 官方排行榜通过 `followed_evaluation_protocol` 显式区分是否改动步数上限——严格 15 步轨道（`Yes`）中最高为 `GenericAgent / Claude 4 Sonnet`（63.3%）、`GPT-5-mini`（60.6%）与 `o1-mini`（56.7%）；一旦将 `max_steps` 从 15 放宽至 30（`followed_evaluation_protocol=No`），`GenericAgent / GPT-5` 即跃升至 **79.1%**，`IpaziaHPA / Gemini 3 Flash` 更达 **90.3%**。这雄辩地证明了步数预算在企业 UI 评测中的决定性混杂效应。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：WorkArena（L1）33 类原子任务 × 10 随机种子（15 步上限、BrowserGym 统一 `bid` 动作空间）上的任务成功率（%），按 7 大企业 UI 子类分解。

| 任务类别（任务数） | GPT-4o（%） | GPT-4o-V（%） | GPT-3.5（%） | Llama3（%） |
|---|---|---|---|---|
| WorkArena Overall (33) | 42.7 | 41.8 | 6.1 | 17.9 |
| Dashboard (4) | 62.5 | 72.5 | 20.0 | 37.5 |
| Form (5) | 40.0 | 34.0 | 2.0 | 32.0 |
| Knowledge (1) | 80.0 | 70.0 | 0.0 | 30.0 |
| List-filter (6) | 0.0 | 0.0 | 0.0 | 0.0 |
| List-sort (6) | 10.0 | 13.3 | 8.3 | 1.7 |
| Menu (2) | 60.0 | 90.0 | 5.0 | 0.0 |
| Service catalog (9) | 77.8 | 65.6 | 5.6 | 26.7 |

来源：[Table 2 (Section 5.3)](https://arxiv.org/html/2403.07718)。

- **发布期子类断层**：原文表 2 中 `GPT-4o` 虽在 Knowledge（80.0%）与 Service catalog（77.8%）上表现良好，但在需要连续添加多条条件的 **List-filter**（6 类任务）上全员 **0.0%**，List-sort 最高仅 13.3%（`GPT-4o-V`），拉低总体成功率至 **42.7%**；`GPT-4o-V` 借助截图在仪表盘读数（72.5% vs. 62.5%）与菜单导航（90.0% vs. 60.0%）优于纯文本，但在表单填写上略逊（34.0% vs. 40.0%）。
- **2025–2026 榜单演化**：在严格 15 步协议下，模型持续爬升至 `Claude 4 Sonnet` **63.3%**、微调开源 `A3-Qwen3.5-9B` **51.5%**、开源权重 `GPT-oss-120b` **50.9%**；在放宽至 30 步后，前沿模型已跨过 90%（`IpaziaHPA / Gemini 3 Flash` 90.3%），表明 L1 原子 UI 操控本身正趋于解决，真正挑战已转移至 L2/L3 组合规划。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

WorkArena L1 成功验证了企业级复杂前端 UI 的交互能力，但无法反映真实职场所需的多步规划、数据计算与隐式规程推理。

- **局限与混杂因素**：第一，全部 33 类任务均为原子操作且提示词显式给出所有字段值，缺少信息检索后的跨步决策与异常处理；第二，单一 ServiceNow 云端 PDI 实例存在网络延迟、休眠唤醒与平台版本演进差异；第三，严格 15 步限制导致部分长表单/筛选任务在单动作模式下客观无法完成，容易把“步数上限”与“UI 理解能力”混为一谈；第四，未涵盖安全越权与多软件协作。
- **未覆盖缺口与下一坐标**：企业组合工作流与隐式知识库规程执行应转向直接继任者 **WorkArena++（L2/L3）**，跨应用多软件办公自动化应结合 **OSWorld-Verified** 与 **WindowsAgentArena**。
<!-- EVIDENCE:limitations:END -->
