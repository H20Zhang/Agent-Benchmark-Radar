# MyPCBench：面向个性化个人智能体的全桌面计算机操控基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-06-15` · [原始来源](https://arxiv.org/html/2606.16748v1)<br>
> **Claude Opus 4.6 (computer+bash) — Perfect task rate: 55.4%** (唯一过半模型（量表分 81.8%，效率 3.61）)；**GPT-5.5 (computer+bash) — Perfect task rate: 29.3%** (非 Claude 最佳（量表分 54.1%）)；**Qwen 3.5 35B-A3B (computer+bash) — Perfect task rate: 7.6%** (开源最佳（cua-only 达 10.3%）)<br>
> <sub>表2，MyPCBench 184 项个性化个人电脑任务（computer+bash、100 轮上限、Gemini 3.1 Flash-Lite 量表裁判），6 个闭源与开源模型对比。<em>单一虚构人物设定（Michael Scott）存在一定预训练先验风险，Claude 原生独占 str_replace_based_edit_tool，且量表评分依赖单一 Gemini 裁判。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mypcbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mypcbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-06-15` |
| **核心考察** | 在预置 17 款已登录 Next.js 消费级应用与约 4.2 万条跨应用一致个人历史记录的 Ubuntu 桌面上，通过 184 项源于 OpenClaw 社区的真实个人助理请求评测计算机操控代理的个性化跨应用规划与执行。 |
| **评测维度** | `桌面操作系统操控` · `网页交互执行` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `网页与实时搜索` · `数据库与表格` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.16748v1) · [💻 代码](https://github.com/ljang0/MyPCBench) · [📦 数据](https://huggingface.co/datasets/ljang0/mypcbench-qemu-baseline) · [🌐 项目](https://mypcbench.com) · [📊 结构化结果 JSON](../data/results/mypcbench.json) · [📚 引用 14](https://www.semanticscholar.org/paper/c7319bf318f09a0e7a429e98045856e240b25bc5) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [OS-Omni](os-omni.md) · [OS-Marathon](os-marathon.md) · [HealthOpsBench](healthopsbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mypcbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mypcbench-light.svg" />
  <img alt="MyPCBench 主轨道成绩对比图（Perfect Task Rate (%)）" src="../assets/charts/mypcbench-light.svg" width="100%" />
</picture>

<sub>Perfect Task Rate (%) · 10 条已记录结果 · 5 个骨干模型 · 已记录最佳：55.4%（CUA + Bash / Claude Opus 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mypcbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 17 款应用数据一致性生成、184 项任务人工审核、computer+bash 与 cua-only 消融、表 1–10 及失败模式分析，并核验官方项目页、GitHub 仓库与 HuggingFace 镜像均可访问；未复现实验。

[arXiv:2606.16748v1](https://arxiv.org/html/2606.16748v1) · [Official code](https://github.com/ljang0/MyPCBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

MyPCBench 将桌面计算机操控代理的评测对象从“空白系统中的非个性化指令”推进到“充满持久个人历史与已登录生活账号的个人电脑”，专门检验代理在不把用户画像外挂进提示词的前提下，直接从完整桌面生态中发现、核对并运用个人上下文的能力。

- **17 款全栈应用克隆与 4.2 万条跨应用一致历史**：环境封装为可确定性快照复位的 Ubuntu 24.04 QEMU/KVM 镜像，运行 17 款完整 Next.js 消费级应用克隆（涵盖银行 Gringotts/Chase、邮件 HooliMail/Gmail、日历 HooliCalendar、聊天 HooliChat/WhatsApp、职场 HooliWork/Slack、外卖 HangryDash/DoorDash、打车 eTaxi/Uber、订座 TableFind、网购 HooliShop、航空 Dinoco、报税 SpeedTax、券商 BatBucks、预测市场 OddsMarket 等），以及预载 10,746 条浏览历史与 35 个书签的 Firefox 与 LibreOffice。所有 226 张 SQLite 数据表（约 42,000 行记录，含 1,812 笔流水、2,398 封邮件、2,526 条消息、679 项日程）均围绕单一连贯用户画像（Michael Scott）跨应用对齐生成，且运行时副作用自动跨应用联动（如点外卖自动在银行记账并发邮件确认）。
- **源于真实社区的 184 项任务与六类行为切分**：作者从 OpenClaw Discord 社区筛选 2,749 条真实个人助理需求，人工核验保留 184 题（68% 跨多应用、40% 跨两类及以上 SimilarWeb 领域），细分为受限写操作（35%）、多步编排（26%）、跨源核对（14%）、聚合报表（12%）、个人查询（7%）与历史习惯模式推断（6%，如从历史订单推断小费惯例）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测通过 OSWorld 兼容的 HTTP 控制接口（端口 5000）驱动各厂商计算机操控代理，所有任务均在全新 QEMU 快照下以 100 轮 LLM 调用为上限运行单次规范轨迹。

- **双工具表面与消融控制**：主表（表 2）启用 `computer + bash` 双工具表面（Claude 原生另带 `str_replace_based_edit_tool`），附录表 5 单独报告 OpenAI 与 Qwen 在纯 GUI（`cua-only`）下的对照消融。
- **三级指标与裁判机制**：沿用 Odysseys 评分量表格式，每题配备经两位作者人工核验的截图可查细粒度量表，由固定裁判 `gemini-3.1-flash-lite-preview` 打分，报告严格全量表通过率（`Perfect`）、平均量表部分分（`Rubric score`）及每步得分效率（`Traj. Eff.`）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2（MyPCBench 全部 184 项任务，computer + bash 双工具接口，100 轮 LLM 调用上限，gemini-3.1-flash-lite-preview 逐项评分量表裁判，每题单次规范运行）。

| 模型 | 完全通过率 Perfect（%） | 量表部分分（%） | 平均步数 | 轨迹效率 Traj. Eff.（%） |
|---|---|---|---|---|
| Claude Opus 4.6 | 55.4 | 81.8 | 46.5 | 3.61 |
| Claude Sonnet 4.6 | 39.1 | 65.4 | 45.8 | 3.03 |
| GPT-5.5 | 29.3 | 54.1 | 45.8 | 1.45 |
| GPT-5.4 mini | 19.0 | 48.8 | 43.7 | 1.65 |
| Qwen 3.5 35B-A3B | 7.6 | 42.5 | 66.0 | 1.41 |
| Qwen 3.5 9B | 2.7 | 7.0 | 69.2 | 0.65 |

来源：[表 2、表 5、表 7 与表 8](https://arxiv.org/html/2606.16748v1)。

- **结果支持的核心结论**：`Claude Opus 4.6` 是唯一完全通过率过半的模型（55.4% Perfect、81.8% Rubric、效率 3.61），领先次名 `Claude Sonnet 4.6`（39.1%）1.4 倍、近乎两倍于 `GPT-5.5`（29.3%）。开源模型在个人多应用生态中落后悬殊，`Qwen 3.5 35B-A3B` 仅 7.6%（9B 仅 2.7%）。随着涉及应用数从 1 款增至 7+ 款（表 7），Opus 4.6 的 Perfect 率从 66% 跌至 36%，而 GPT-5.5 暴跌至 4.5%，GPT-5.4 mini 与 Qwen 均归零。
- **工具表面与家族失败模式**：表 5 消融显示增加 `bash` 使 GPT-5.5 的 Perfect 率提升 +5.4 点（23.9%→29.3%），却导致小模型 `Qwen 3.5 9B` 在双工具模式下崩溃（Rubric 分由 20.2% 骤降至 7.0%）。表 8 失败归因显示，提前宣布完成（354 次）与漏访必要应用（323 次）是最主要败因；且表 10 指出 GPT-5.5 有 51.9% 动作落在 bash，却常在界面可见副作用落盘前提前结束。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MyPCBench 为“个人智能体桌面操控”建立了极高真实度的可复现基准，但人物设定、评分工具与厂商接口差异仍构成解读边界。

- **边界与混杂因素**：第一，全环境绑定单一知名影视角色（《办公室》Michael Scott），模型可能利用预训练记忆推断人物关系或背景习惯，削弱对纯环境证据检索的隔离度；第二，动作空间存在厂商非对称（Claude 独有 `str_replace_based_edit_tool` 与 `triple_click`），属于系统级评测；第三，全套 184 题均为单次运行且依赖单一视觉裁判 `gemini-3.1-flash-lite-preview` 依据截图量表评判，未全面利用底层 226 张 SQLite 表的确定性终态校验。
- **未覆盖缺口与下一步控制**：后续版本应利用其 JSON 画像生成器批量合成非虚构陌生人物以消除参数先验泄漏，结合 SQLite 数据库终态确定性断言交叉验证视觉量表裁判，并补充安全隐私越权与长周期跨天持续演化的个人电脑任务。
<!-- EVIDENCE:limitations:END -->
