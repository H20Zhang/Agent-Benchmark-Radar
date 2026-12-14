# OSWorld-Verified：云端并行审计与分轨核验的桌面 CUA 标准榜

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-07-28` · [原始来源](https://xlang.ai/blog/osworld-verified)<br>
> **GTA1 / o3 (100 steps, code=Yes) — Verified SR: 53.10%** (首发 2025-07-28 含代码动作最佳)；**Jedi-7B / o3 (100 steps, code=No) — Verified SR: 51.00%** (首发纯截图代理框架最佳)；**Claude Sonnet 4 (50 steps, code=No) — Verified SR: 43.90%** (首发通用基础模型最佳)<br>
> <sub>OSWorld-Verified 2025-07-28 首发官方 AWS 重跑验证榜（361 题，a11y=No、single rollout），区分含代码动作（code=Yes）与纯截图 GUI（code=No）及通用模型轨道。<em>首发博文正文中提及同步评测的 CoACT-1（60.76%）与 Agent S2.5 w/ o3（56.0%）属同期后续入表；截至 2026-08 纯截图已升至 85.96%（Claude Fable 5）、含代码动作升至 90.19%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](osworld-verified.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/osworld-verified.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · ↗ 过渡 (Transition) · `2025-07-28` |
| **核心考察** | XLANG Lab 针对原始 OSWorld 系统修复 300+ 项任务、评测脚本、字体与时序缺陷并迁移至 AWS 50× 并行云平台的 361 题验证版桌面基准，确立纯截图与代码增强分轨核验榜单。 |
| **评测维度** | `桌面操作系统操控` · `视觉定位与元素识别` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `文档与语料库` · `网页与实时搜索` · `代码与研究仓库` · `多模态与 GUI` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://xlang.ai/blog/osworld-verified) · [💻 代码](https://github.com/xlang-ai/OSWorld) · [🌐 项目](https://os-world.github.io/) · [📊 结构化结果 JSON](../data/results/osworld-verified.json) |
| **相关评测** | [OSWorld](osworld.md) · [TerminalWorld Multimodal](terminalworld-multimodal.md) · [OSWorld 2.0](osworld-2.md) · [WindowsAgentArena](windowsagentarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/osworld-verified-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/osworld-verified-light.svg" />
  <img alt="OSWorld-Verified 主轨道成绩对比图（Verified SR (Pure GUI, %)）" src="../assets/charts/osworld-verified-light.svg" width="100%" />
</picture>

<sub>Verified SR (Pure GUI, %) · 28 条已记录结果 · 19 个骨干模型 · 已记录最佳：85.96%（Direct (100 steps) / Claude Fable 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/osworld-verified.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已完整阅读 XLANG Lab 官方 OSWorld-Verified 技术发布报告（35K 字符，涵盖 300+ 项修复分类、AWS 基础设施、验证规则与局限展望），并直接解析官方实时排行榜原始数据表 osworld_verified_results.xlsx（149 条验证记录，2026-12-05）；未复现实验。

[XLANG Lab Release Report (2025-07-28)](https://xlang.ai/blog/osworld-verified) · [Official OSWorld-Verified Leaderboard (2026-12-05)](https://os-world.github.io/) · [Official code](https://github.com/xlang-ai/OSWorld)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

OSWorld-Verified（XLANG Lab，2025-07-28）是对原始 OSWorld 的系统性质量审计与基础设施重建工程，耗时约两个月、由约十人团队联合 Moonshot AI、OpenAI、Anthropic、ByteDance Seed、Simular 等社区机构核查并修复了 **300 余项**真实反馈，确立了 **361 项**高信噪比 Ubuntu 桌面任务与官方公开验证平台。

- **五大类系统级修复**：针对原始 OSWorld 随时间暴露的信号退化，团队逐条修复了（1）网页改版与 DOM 变更（改为 URL 近似校验与挥发性标记）；（2）反爬与 CAPTCHA（引入代理、固定 IP 与替代站点如 SeatGeek → Ticketek）；（3）时效性任务过期（延长预订窗口并动态化相对日期）；（4）指令歧义与过严单解评判（引入 `compare_docx_files` 连续分、感知哈希图像比对、多合法公式/段落间距等价认可）；（5）基础设施与时序脆弱性（将 `open_file` 改为同步阻塞、安装全量 LibreOffice 字体、压缩镜像 50GB → 25GB 并从易限流的 Google Drive 全面迁移至 Hugging Face）。
- **相比既有基准的演化**：相较原始 OSWorld 本地 VMware 耗时 10+ 小时且各家私改环境导致分数不可比，OSWorld-Verified 借鉴 WindowsAgentArena 云端思路构建 **AWS 50× 并行评测平台**（将全套耗时压缩至数十分钟），并强制要求官方上榜提交公开代理代码或由维护方独立复核轨迹，成为 2025–2026 年桌面 CUA 的权威“苹果对苹果”主战场。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

OSWorld-Verified 官方数据表（`osworld_verified_results.xlsx`）最大的协议贡献在于将四个核心混杂变量显式列为硬字段，杜绝混排失真。

- **四维硬协议控制字段**：每条验证记录均严格标明 `Max steps`（15 / 50 / 100）、`Additional a11y tree used`（No / Yes）、`Additional coding-based action`（No / Yes，即是否允许智能体直接调用 Bash/Python 代码工具绕过纯 GUI 点击）以及 `Multiple rollout`（No / Yes，如 Simular Agent S3 的 Best-of-N `bBoN N=10` 多次采样择优）。
- **严格分轨原则**：本库结构化结果严格将 **纯截图 GUI 轨道**（`code=No, a11y=No, multi=No, <=100 steps`）设为主轨道，将 **截图 + 代码/终端混合动作轨道**（`code=Yes, a11y=No, multi=No, <=100 steps`）与 **多采样 bBoN / 自报轨道**独立置于次级轨道——例如纯视觉 `Claude Fable 5 [1m]`（85.96%）与调用终端/代码工具的 `Intelligence-Indeed Agent`（90.19%）或 10 次采样 `Agent S3 bBoN N=10`（72.58%）绝不混为一谈。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 osworld_verified_results.xlsx 验证榜精选代表条目（361 题、无障碍树 a11y=No、单次采样 multi=No、max_steps<=100），显式区分纯截图 GUI（code=No）与附加代码/终端动作（code=Yes）两类协议。

| 模型 / 代理系统（机构） | 最大步数 | 附加代码动作 | 验证日期 | 成功率（%） |
|---|---|---|---|---|
| Intelligence-Indeed Agent (code=Yes) | 100 | Yes | 2026-07-25 | 90.19 |
| Claude Fable 5 [1m] (pure GUI) | 100 | No | 2026-08-01 | 85.96 |
| Pointer Agent w/ Opus 4.7 (code=Yes) | 100 | Yes | 2026-05-21 | 83.64 |
| Claude Opus 5 [1m] (pure GUI) | 100 | No | 2026-08-01 | 83.39 |
| Coasty CUA v1 (code=Yes) | 100 | Yes | 2026-07-01 | 82.81 |
| Holo3-35B-A3B (pure GUI, open) | 100 | No | 2026-04-20 | 82.56 |
| Muse Spark 1.1 (pure GUI) | 100 | No | 2026-07-09 | 80.67 |
| OpenAPA w/ Gemini 3.1 Pro (code=Yes) | 100 | Yes | 2026-04-17 | 78.34 |
| MiniMax M3 (pure GUI) | 100 | No | 2026-06-08 | 75.19 |
| Qwen 3.7 Plus (pure GUI) | 100 | No | 2026-05-25 | 73.30 |
| Kimi K2.6 (pure GUI) | 100 | No | 2026-04-20 | 73.06 |
| Claude Sonnet 4.6 (pure GUI) | 100 | No | 2026-03-08 | 72.11 |
| GTA1 w/ o3 (2025-07 launch, code=Yes) | 100 | Yes | 2025-07-28 | 53.10 |
| Claude Sonnet 4 (2025-07 launch, pure GUI) | 50 | No | 2025-07-28 | 43.90 |

来源：[osworld_verified_results.xlsx (Eval Results, 2026-12-05)](https://os-world.github.io/)。

- **一年内从 44% 飙升至 86%–90% 饱和区间**：2025-07-28 首发重跑时，通用基础模型最高仅 `Claude Sonnet 4`（**43.90%**，50 步），开源专用模型 `OpenCUA-32B` **35.70%**，`OpenAI computer-use-preview` **31.40%**，纯截图代理 `Jedi-7B / o3` **51.00%**，含代码动作 `GTA1 / o3` **53.10%**。仅一年后（2026 春夏），纯截图 GUI-only 轨道即全面跨过 72.36% 人类参考与 80% 饱和线：`Claude Sonnet 4.6` **72.11%**（2026-03）→ `Kimi K2.6` **73.06%** → `Qwen 3.7 Plus` **73.30%** → `MiniMax M3` **75.19%** → `Muse Spark 1.1` **80.67%** → 开源权重 `Holo3-35B-A3B` **82.56%**（2026-04）→ `Claude Opus 5 [1m]` **83.39%** → `Claude Fable 5 [1m]` **85.96%**（2026-08）。
- **代码动作外挂红利**：允许 Bash/Python 代码执行的混合轨道进一步拉高上限：`Agent S3 / Opus 4.5 (N=1)` **67.46%** → `HIPPO / Opus 4.5` **74.48%** → `OpenAPA / Gemini 3.1 Pro` **78.34%** → `Coasty CUA v1` **82.81%** → `Pointer Agent / Opus 4.7` **83.64%** → `Intelligence-Indeed Agent` **90.19%**（2026-07-25），证实结合终端脚本与视觉点击在真实 OS 上具备显著稳定性优势。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

OSWorld-Verified 成功挽救了原始 OSWorld 的评测信度，但在 2026 年下半年突破 85%–90% 后正迅速逼近天花板。

- **边界与混杂因素**：第一，XLANG Lab 在发布报告中坦承，当前 361 题刻意回避了超长耗时、深度专业软件（如复杂 Photoshop/CAD 工程）、视频理解、实时高频交互与异步等待任务；第二，高分高度依赖大规模人类电脑操作轨迹训练数据，难以区分真正零样本泛化与已知 Ubuntu 常见办公套路记忆；第三，仍有少量联网任务受外部站点代理与动态变化影响；第四，100 步与 15/50 步及含代码动作与纯 GUI 之间若不做分轨极易造成榜单误读。
- **未覆盖缺口与下一坐标**：鉴于 361 题基础套件已跨过 80% 饱和线，后续桌面 CUA 前沿评测需向 **2026 年长程多会话与深度专业软件环境**（如 OSWorld 2.x 系列、高密度专业软件定位 **ScreenSpot-Pro** 及多平台企业安全场景）推进。
<!-- EVIDENCE:limitations:END -->
