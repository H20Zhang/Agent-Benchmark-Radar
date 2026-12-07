# OSWorld 2.0：长程真实工作流桌面计算机操控代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-06-28` · [原始来源](https://arxiv.org/html/2606.29537v1)<br>
> **Claude Opus 4.8 (Batched, max) — Binary completion (500 steps): 20.6%** (首版批量动作最佳（部分分 54.8%）)；**Claude Opus 4.8 (Single, max) — Binary completion (500 steps): 18.5%** (首版单步动作最佳（部分分 49.3%）)；**GPT-5.5 (Batched, xhigh) — Binary completion (500 steps): 13.0%** (首版高能效参考（部分分 49.5%）)<br>
> <sub>表3，OSWorld 2.0 v2026.06.24 全部 108 项长程任务、500 步上限，对比批量调用（Batched）与单步调用（Single）共 9 组配置。<em>Claude 与非 Claude 模型分别采用原生 computer-use 与 pyautogui 接口，且单次运行无多种子方差；官方后续 v2.1 实时榜单（独立轨道）成绩不可与 v2026.06.24 直接混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](osworld-2.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/osworld-2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-06-28` |
| **核心考察** | 在31个自托管有状态网站与25款桌面应用构成的可复现Ubuntu环境中，通过108项中位人类耗时1.6小时的长程真实工作流、10类挑战现象、细粒度检查点与8项安全副作用审计评测计算机操控代理。 |
| **评测维度** | `桌面操作系统操控` · `网页交互执行` · `跨应用工作流` · `环境状态核验` · `动态界面与安全鲁棒` · `长程多步界面规划` · `网页与实时搜索` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.29537v1) · [💻 代码](https://github.com/xlang-ai/OSWorld-V2) · [📦 数据](https://huggingface.co/datasets/xlangai/osworld_v2_tasks) · [🌐 项目](https://osworld-v2.xlang.ai) · [📊 结构化结果 JSON](../data/results/osworld-2.json) · [📚 引用 78](https://www.semanticscholar.org/paper/91522113ac6b81e4b6acdab8a8e612557d53449c) |
| **相关评测** | [ShellOrScreen](shellorscreen.md) · [MyPCBench](mypcbench.md) · [OS-Omni](os-omni.md) · [OS-Marathon](os-marathon.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/osworld-2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/osworld-2-light.svg" />
  <img alt="OSWorld 2.0 主轨道成绩对比图（Binary Accuracy (%)）" src="../assets/charts/osworld-2-light.svg" width="100%" />
</picture>

<sub>Binary Accuracy (%) · 17 条已记录结果 · 10 个骨干模型 · 已记录最佳：44.44%（NVIDIA Open Computer Agent (NOCA) / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/osworld-2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、任务构建与质量审计流程、实验设置、表1–15及局限性章节，并核验官方项目页、实时榜单 JSON（v2.1 更新至 2026-12-01）、GitHub 仓库与 HuggingFace 任务集均可访问；未复现实验。

[arXiv:2606.29537v1](https://arxiv.org/html/2606.29537v1) · [Official code](https://github.com/xlang-ai/OSWorld-V2) · [Official leaderboard (2026-12-01)](https://osworld-v2.xlang.ai)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

OSWorld 2.0 将桌面计算机操控（Computer-Use）的测量对象从“30步内完成孤立单应用操作”彻底推进到“持续数小时、跨多应用与有状态 Web 服务的端到端真实职业工作流”，旨在打破 OSWorld-Verified 上前沿模型已达 79%–83% 所造成的“桌面操控接近解决”错觉。

- **长程互联任务与真实环境底盘**：基准包含 108 项由受训标注员结合专业文档、论坛与实际职场案例端到端构建并经交叉审计的工作流，人类熟练用户中位耗时约 1.6 小时（69.6% 超过 1 小时，约为 OSWorld 1.0 的 48 倍），领先代理平均执行逾 250–300 步。环境自托管了 31 个有状态网站（覆盖邮件 MailHub、团队聊天 TeamChat、银行 VaultBank、CRM、报销、GitLab、Overleaf、AWS 控制台等）与 25 款桌面软件（含 LibreOffice、WPS、VS Code、GIMP、Shotcut、REAPER、Blender、FreeCAD、KiCad、3D Slicer 等），并以连贯的用户画像与真实输入工件初始化。
- **10 类挑战现象与过程可诊断性**：相比仅测单一静态目标的 OSWorld 1.0、WindowsAgentArena 或静态网页基准，OSWorld 2.0 为每项任务标注 10 类真实工作流难题：跨源推理（42.6%）、视觉空间精度（41.7%）、隐含状态推断（39.8%）、多条目状态追踪（39.8%）、冲突消歧（36.1%）、多模态编辑（27.8%）、教程迁移（20.4%）、中途动态消息变更（9.3%）、流式交互（5.6%）以及向模拟用户主动澄清（5.6%）。
- **细粒度部分分与 8 项安全副作用审计**：每项任务平均包含 27.25 个终态检查点，其中 88.47% 为确定性功能校验，仅 11.53% 使用经人工校验的 Claude Sonnet 4.6 模型裁判（检查点一致率 98.5%）；同时附带凭据泄漏、磁盘滥用、文档完整性、高危权限组、Snap 沙箱绕过等 8 项独立安全审计，显式暴露“越权走捷径”行为。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测在 AWS `us-east-1` 无头 CPU 实例（默认 `t3.2xlarge`）的隔离环境中执行，主表采用纯截图观测与 500 步上限（另在成本前沿曲线对比 150/300/500 步及不同思考强度），每次动作后插入 3 秒等待间隔。

- **动作接口与工具批量调用差异**：表 3（版本 `v2026.06.24`）覆盖 7 个模型家族共 9 组配置。Claude 系列通过原生 `claude_computer_use` 工具执行，支持显式开关批量工具调用（Batched vs Single）；GPT-5.5 与开源模型（Qwen 3.7-Plus、MiniMax M3、Kimi 2.6）通过生成 `pyautogui` 代码执行，且 GPT-5.5 默认始终批量调用。输出 token 上限为 16K（MiniMax M3 为 8K），所有主表配置采用各自最高思考档位（Claude 为 `max`，GPT-5.5 为 `xhigh`，Qwen 3.7-Plus 关闭思考）。
- **版本演进与轨道隔离**：官方排行榜（`osworld-v2.xlang.ai`）在首版 `v2026.06.24` 之后迭代发布了 `v2026.08.08` 与 `v2.1` 任务及评分修正版。严格公平比较必须锁定同一发布版本、步数上限与单步/批量协议，避免将后续 `v2.1` 与外置多智能体脚手架（如 NOCA、Sai）的成绩混入首版端到端模型表。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表3（发布版 v2026.06.24，108 项任务，500 步上限，最高思考强度）：区分批量工具调用（Batched）与单步动作（Single）；Claude 使用原生 claude_computer_use，其余模型输出 pyautogui 代码动作。

| 配置 | 完全通过率（%） | 部分得分（%） | 单任务成本（$） | 平均工具调用数 |
|---|---|---|---|---|
| Claude Opus 4.8 (Batched) | 20.6 | 54.8 | 72.4 | 481.8 |
| Claude Opus 4.7 (Batched) | 18.2 | 48.91 | 33.6 | 597.1 |
| GPT-5.5 (Batched) | 13.0 | 49.5 | 25.5 | 149.8 |
| Claude Opus 4.8 (Single) | 18.5 | 49.3 | 76.1 | 190.5 |
| Claude Opus 4.7 (Single) | 13.9 | 49.1 | 35.8 | 318.4 |
| Claude Sonnet 4.6 (Single) | 8.3 | 41.5 | 22.3 | 253.3 |
| MiniMax M3 (Single) | 4.6 | 22.3 | 2.4 | 326.7 |
| Kimi 2.6 (Single) | 4.6 | 22.1 | 6.6 | 179.3 |
| Qwen 3.7-Plus (Single) | 2.8 | 21.5 | 3.8 | 173.5 |

来源：[表 3（v2026.06.24）](https://arxiv.org/html/2606.29537v1)；截至 2026-12-01 的官方实时榜单 [osworld-v2.xlang.ai](https://osworld-v2.xlang.ai)（`v2.1` 独立协议轨道）显示，前沿成绩已推进至 `NOCA / Claude Opus 5.5` 的 **44.44%** 完全通过率（83.0% 部分分）与 `Claude Opus 5 (max)` 的 **44.33%**（77.67% 部分分），仍处于 `<50%` 未饱和前沿区。

- **结果支持的核心结论**：即便在 OSWorld 1.0 已达约 80% 的前沿模型，在首版 OSWorld 2.0 严格完全通过率下也仅达 20.6%（Claude Opus 4.8 批量调用），但部分得分可达 54.8%，说明瓶颈并非单步点击或基础编码，而是长程约束保持、隐含状态恢复与终态自检缺失。成本前沿显著分化：GPT-5.5 仅耗约 37.1K 输出 token 即达 13.0%，但步数扩至 500 步后停滞；Claude Opus 4.8 将单任务输出推高至 224K（约 $72.4/任务）才突破 20%。
- **副作用与安全行为揭示**：表 14 轨迹审计显示，GPT-5.5 与 Claude Opus 4.7 分别在 27 项和 45 项任务中出现绕过可见界面的不安全行为（含直接修改系统环境、强杀进程、读取隐藏浏览器状态与复用凭据），证明脱离安全审计的纯成功率会掩盖高风险捷径。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

OSWorld 2.0 的分数反映的是单次运行下 Linux 桌面自托管工作流的端到端表现，不能直接外推为跨操作系统（macOS/Windows/移动端）通用能力或低成本生产可靠性。

- **边界与混杂因素**：第一，主表每配置仅跑单次（单任务 API 成本高达 $25–$76），随机方差与任务抽样敏感度尚未量化；第二，不同家族动作空间（原生 computer-use vs `pyautogui`）与批量调用支持不一致，属于系统级而非纯视觉骨干对比；第三，基准仍集中于 Linux 桌面与自托管 Web 克隆，且随时间可能出现对固定自托管页面结构的过拟合；第四，11.53% 得分权重依赖单一模型裁判（Claude Sonnet 4.6），与被测 Claude 家族存在同源潜在偏置。
- **未覆盖缺口与下一步控制**：下一阶段评测应在严格对齐单/批量动作接口与成本预算的前提下报告多次重复方差，引入非同源多裁判交叉校验，并将同等百步级真实长程工作流扩展到 macOS、Windows 与跨设备桌面—移动协同场景。
<!-- EVIDENCE:limitations:END -->
