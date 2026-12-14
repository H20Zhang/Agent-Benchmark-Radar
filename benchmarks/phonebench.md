# PhoneBench：戳破移动端基准饱和假象的日常跨应用与严格校验基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2611.41383v1)<br>
> **GLM-5.3-Flash — PhoneBench-Hard pass@1 (%): 10.5%** (3 次尝试均值最高（pass@3 22.6%，pass^3 1.1%）)；**Inkling-2-Small — PhoneBench-Hard pass@1 (%): 10.3%** (独立 Cross-App 最高（12.8%，pass^3 1.7%）)；**UI-Venus-2-9B — PhoneBench-Hard pass@1 (%): 8.4%** (GUI 专用模型最高（pass@3 19.1%，pass^3 0.6%）)<br>
> <sub>表 5，PhoneBench-Hard 178 题（每题 3 次尝试）在 7 款开源模型上的严格整机状态差分通过率 pass@1 与三次全通率 pass^3。<em>主表 5 仅涵盖 7 款开源权重模型（不含闭源 API），且单次采样波动可达 3 pp。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](phonebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/phonebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 基于 13 款原生与自托管开源应用构建的 Android 跨应用日常任务基准（338 题全集 / PhoneBench-Hard 178 题主榜），以 409 个近错终态实测校验器把关并审计出旧榜 14%–32% 误放行缺陷，令 AndroidWorld 69%–85% 开源模型暴跌至最高 10.5% pass@1（pass^3 ≤ 2.8%）。 |
| **评测维度** | `移动端 GUI 操控` · `跨应用工作流` · `环境状态核验` · `动态界面与安全鲁棒` · `长程多步界面规划` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.41383v1) · [📊 结构化结果 JSON](../data/results/phonebench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/76650867ad4c892cb87eb98671a7892c6ff2b66d) |
| **相关评测** | [DeepWork](deepwork.md) · [OSWorld 2.0](osworld-2.md) · [ShellOrScreen](shellorscreen.md) · [MobileWorld-Safety](mobileworld-safety.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/phonebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/phonebench-light.svg" />
  <img alt="PhoneBench 主轨道成绩对比图（PhoneBench-Hard pass@1 (%)）" src="../assets/charts/phonebench-light.svg" width="100%" />
</picture>

<sub>PhoneBench-Hard pass@1 (%) · 14 条已记录结果 · 7 个骨干模型 · 已记录最佳：10.5%（Direct (3-try mean) / GLM-5.3-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/phonebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部正文章节与附录 A–C（含 13 款应用 Docker 仿真环境、338 题 / PhoneBench-Hard 178 题任务构造、409 个近错终态校验门禁、表 1–9 的 7 款开源模型 3 次重复评测、3.3K 轨迹微调迁移实验与 AndroidWorld/MobileWorld 评测器审计），尚未发现公开代码库链接；未复现实验。

[arXiv:2611.41383v1](https://arxiv.org/html/2611.41383v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比已分别达 98%（AndroidWorld）和 82%（MobileWorld GUI）近乎饱和的传统移动端基准，PhoneBench 精准指出过往评测的两大结构性盲区：**指令过于直白**（直接点名应用、条目与目标值）以及**代码校验器未经反例测试**。PhoneBench 在可控 Android Docker 仿真器中引入 **13 款应用**（6 款自托管开源替代应用：Mattermost/Slack、Mastodon/X、Lemmy/Reddit、Pixelfed/Instagram、Navidrome/Spotify、Nextcloud/Google Drive，以及 7 款原生系统应用：Mail、Messages、Calendar、Clock、Contacts、Files、Settings），把难度推进到日常跨应用“找对值、避开旧值与形似陷阱、必要时向用户确认”的真实工作流。

- **338 项全集与 PhoneBench-Hard（178 题）榜单拆分**：榜单主集 **PhoneBench-Hard** 覆盖 12 款应用与 7 类日常难题（Share a contact、Ask the user [39 题]、Save a social contact、Send an event time、Set a pickup alarm、Settle trip money、Build a playlist），由 **66 项 Composed-Hard**（3–5 步跨应用组合请求，含 1 个携值难题 + 2–4 个常规操作，150–250 步上限）与 **112 项独立 Cross-App**（80 步上限）构成；全集另含 90 项 Composed 与 70 项 Single-App Hard。每道难题均在手机内埋设可信的过期版本或近似干扰项；39 题需主动提问澄清，而在答案明确在手机内的其余题目中提问会直接判负。
- **全机状态差分 + 经 409 个近错终态实测的校验器**：任务通过必须同时满足四条件：（1）所有目标改动到位；（2）整机与服务端状态 diff 无额外附带改动；（3）回答经格式归一化匹配；（4）未超步数预算。所有校验器发布前均经黄金轨迹双次通过及近错错误终态实测——409 个近错终态中拒绝 406 个（漏放 3 个仅缺末词）。作者用同一实测法审计旧基准（表 7），发现 **32.5%**（38/117）的 MobileWorld GUI 题、**20.2%**（17/84）非 GUI 题及 **14.3%**（13/91）经审 AndroidWorld 题会错误放行明显的错误终态。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主榜单在统一 vLLM 集群、统一提示词、动作空间（tap/long press/swipe/type/key/open app/wait/ask_user/answer/end）与历史窗口（当前截图 + 最多 19 帧历史截图，开启思考模式：Qwen3.8-27B 4,096 token，其余 16,384 token；temperature=1.0, top-p=0.95）下评测 **7 款开源模型**（4 款通用多模态：GLM-5.3-Flash、Inkling-2-Small、Qwen3.8-Flash-Next、DeepSeek-V4.1-Flash；1 款稠密模型 Qwen3.8-27B；2 款 GUI 专用模型：UI-Venus-2-9B、GUI-Owl-1.5-32B），每题在 PhoneBench-Hard 上独立重复 **3 次**。

- **主指标与可靠性双维追踪**：主指标为 3 次尝试均分 `pass@1`（单次波动可达 3 pp），同步报告 `pass@3`、`pass^3`（3 次全部通过率）与 Composed 部分分（按通过子步数计分）。
- **步骤解耦与生成数据迁移验证**：表 8 拆解 Composed-Hard 子步发现，顶级模型常规操作步成功率高达 **79.3%–89.2%**，但携值难题步仅 **5.6%–17.7%**；在 50 组双应用拆半实验中，单跑第二步执行达 40%–100%，单跑第一步读源值仅 14%–32%（54% 错读直接搬运了干扰值）。此外，用去污后的 3,313 条生成器代码校验轨迹微调 Qwen3.5-9B 一轮，可将 AndroidWorld 从 36.3% 提至 **64.1%**、MobileWorld 8.0%→**44.0%**、VenusBench-Mobile 4.7%→**22.2%**、PhoneBench-Hard 0%→**7.9%**（14 道通过题中 13 道属训练未见题型）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 5（PhoneBench-Hard 榜单 178 项任务：66 项 3–5 步 Composed-Hard + 112 项独立 Cross-App，vLLM 统一纯截图 + 19 帧历史，温度 1.0，每题 3 次尝试）：报告 pass@1（3 次均值，%）、pass@3（至少一次通过，%）、pass^3（三次全通过，%）与部分分（%）。

| 模型 | Composed-Hard（66） | Cross-App（112） | Total pass@1（178） | pass@3（%） | pass^3（%） | Composed 部分分（%） | Total 部分分（%） |
|---|---:|---:|---:|---:|---:|---:|---:|
| GLM-5.3-Flash | 10.1 | 10.7 | 10.5 | 22.6 | 1.1 | 67.7 | 31.9 |
| Inkling-2-Small | 6.1 | 12.8 | 10.3 | 20.2 | 1.7 | 61.5 | 30.8 |
| UI-Venus-2-9B | 4.0 | 11.0 | 8.4 | 19.1 | 0.6 | 55.5 | 27.5 |
| Qwen3.8-27B | 2.5 | 11.3 | 8.1 | 16.4 | 1.1 | 61.5 | 30.0 |
| Qwen3.8-Flash-Next | 4.0 | 8.9 | 7.1 | 14.6 | 1.1 | 68.1 | 30.9 |
| DeepSeek-V4.1-Flash | 0.5 | 9.8 | 6.4 | 10.7 | 2.8 | 44.7 | 22.8 |
| GUI-Owl-1.5-32B | 0.0 | 0.3 | 0.2 | 0.6 | 0.0 | 17.8 | 6.8 |

来源：[Table 5（PhoneBench-Hard 178 题主榜单，3 次尝试）](https://arxiv.org/html/2611.41383v1)；同模型在 AndroidWorld/MobileWorld 对比见表 6，校验器审计见表 7，全 338 题拆分见表 9。

- **旧榜 69%–85% 高分模型在新榜全线跌至 10.5% 以下**：表 6 显示，在 AndroidWorld 拿到 69.4%–84.5% 的四款同源模型切入 PhoneBench-Hard 后跌至 **0.2%–8.4%**；全榜最高 **GLM-5.3-Flash** 仅 **10.5%**（Inkling-2-Small 10.3%），且没有任何模型在 3 次重复中稳定解出超过 **2.8%** 的任务（`pass^3` 仅 0.0%–2.8%）。
- **会点屏幕却读错值、极少提问且问完仍错**：817 次必须向用户提问的回合中仅有 **3 次**成功；即便 Qwen3.8-27B 在 54/59 回合主动发问确认了联系人，仍有 49 次随后发出了过期或错误号码。这直接证明移动端瓶颈已从点击定位全面转移至跨应用事实核验与歧义消解。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

PhoneBench 通过严格近错审计与日常跨应用携值任务重新打开了移动端评测天花板，但其首版范围仍有明确边界。

- **边界与混杂因素**：第一，表 5 主榜单仅涵盖 7 款本地 vLLM 开源权重模型，未纳入闭源旗舰多模态 API（如 Claude Opus 5.5、GPT-6、Gemini 4），因此目前 10.5% 天花板仅代表开源模型上限；第二，虽然自托管开源替代应用确保了确定性与可复现性，但其界面复杂度与动态变迁弱于真实商用 App；第三，v1 技术报告尚未提供公开代码库与 Docker 镜像下载链接，外部复现仍待开源发布落地；第四，尚未报告人类基线参考分，且微调实验仅覆盖单尺度（9B）单轮并可能混入部分代理格式适应收益。
- **未覆盖缺口与下一步控制**：下一步亟需公开发布可执行镜像与校验器套件、补充人类基线与闭源旗舰模型受控评测，并将实测近错审计推广至桌面与跨设备（OS-Omni/OSWorld 2.0）校验器。
<!-- EVIDENCE:limitations:END -->
