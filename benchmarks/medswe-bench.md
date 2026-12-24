# MedSWE-Bench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.01540v1)<br>
> **mini-swe-agent v2.4.6 + GPT-6.2 Sol (high) — Pass@1 (81 tasks): 49.4%** (40/81（Repo Macro 46.4%，MeanQ 88.4%，0.82M 中位输入 Token）)；**mini-swe-agent v2.4.6 + Claude Fable 5 (high) — Pass@1 (81 tasks): 45.7%** (37/81（MeanQ 85.1%；4 款开源模型仅 9.9%–19.8%，33.3% 全员未解）)<br>
> <sub>表 3，6 款前沿推理模型在统一 mini-swe-agent v2.4.6（effort=high）与离线去历史容器、81 项生物医学 SWE 任务上的严格 Pass@1 (%) 与 MeanQ (%)。<em>全套共 81 题且仅测单脚手架单轮 pass@1，内部 MedCarve 管线未开源，底层 33 个开源仓库仍存在一定预训练代码暴露风险。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](medswe-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/medswe-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 跨 33 个开源生物医学仓库、8 大转化医学域与 8 种语言的 81 项无公式提示功能级 SWE 基准，通过 669 项对抗误区校验的科学不变式断言与离线去历史容器暴露 86.1% 静默科学失效。 |
| **评测维度** | `仓库级工程与特性` · `调试与缺陷修复` · `多语言代码工程` · `测试生成与验证` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.01540v1) · [📊 结构化结果 JSON](../data/results/medswe-bench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/6940c05850c76b5560f540ecf27da4022865f745) |
| **相关评测** | [CyberPlayground](cyberplayground.md) · [TestSuiteBench](testsuitebench.md) · [SWE Refactor Bench](swe-refactor-bench.md) · [GameSWE](gameswe.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/medswe-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/medswe-bench-light.svg" />
  <img alt="MedSWE-Bench 主轨道成绩对比图（Pass@1 (%)）" src="../assets/charts/medswe-bench-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 13 条已记录结果 · 6 个骨干模型 · 已记录最佳：49.4%（mini-swe-agent v2.4.6 (high) / GPT-6.2 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/medswe-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2612.01540v1 摘要、MedCarve 信息防火墙三团队雕刻与对抗误区探针框架、跨 33 开源生物医学仓库 / 8 转化医学域 / 8 语言的 81 项功能级任务构成、表 3 六款前沿推理模型 486 次高努力评测主结果与表 4–7 集成覆盖、专有 vs 开源效率断层及失败归因、表 8–9 仓库清单与反泄露沙箱威胁模型及局限）；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2612.01540v1`）：[arXiv HTML](https://arxiv.org/html/2612.01540v1) / [arXiv Abstract](https://arxiv.org/abs/2612.01540v1)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
MedSWE-Bench（2026-12-01 发布）将仓库级软件工程评测推入高风险转化生物医学领域，直击“**代码不报错、本地测试全绿，却因违背临床或物理科学契约而静默破坏医疗/科研结论**”的盲区。相比高度集中在少数 Python 通用仓库且依赖历史 PR 挖掘的 SWE-bench（Django 与 SymPy 占 Verified 61%）或仅含 12 道生物医学题的 SWE-bench Science，MedSWE-Bench 引入了三项方法学突破：
1. **源仓直接雕刻 + 信息防火墙多智能体流水线（MedCarve）**：不抓取可能已泄露进预训练语料的 GitHub 历史 PR，而是通过三支带上下文防火墙与只读退出裁判（Carving Judge / Oracle Judge / Fairness Judge）的团队，从 **33 个真实开源生物医学仓库**直接切除完整多函数特性（90.1% 为多函数特性），覆盖 8 大转化医学领域（分子药物、医学影像、临床诊疗与给药、神经电生理、心肺生理、睡眠医学、放射肿瘤剂量学、肿瘤单细胞基因组）与 8 种语言（Python、JS、TS、Java、PHP、Kotlin、SQL、Rust），单一仓库占比不超过 11.1%。
2. **无公式提示（Formula-Free）+ 对抗误区校验的科学契约预言机**：刻意隐去控制方程（避免沦为公式抄写测试），针对 DICOM PET 衰变参考时刻、NQF 0028b 临床质量回溯窗、Sepsis-3 SOFA 评分与放射剂量 Gamma 指数等隐含规范编写 **669 项隐藏科学不变式断言**（叠加 1,469 项原生 P2P 回归测试），并用红队误区探针剔除易被似是而非实现蒙混的弱断言。
3. **纵深防泄露离线容器**：彻底清除 `.git` 历史、镜像旧层、预构建缓存与外网出口，在洁净宿主机按生产文件白名单提取补丁并独立复判。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **完全受控的统一脚手架**：全部 6 款前沿模型（2 款闭源 `GPT-6.2 Sol`、`Claude Fable 5`；4 款开源权重 `DeepSeek-V4.1-Flash`、`Kimi K3`、`Qwen4-Max`、`GLM-5.3-Flash`）均在冻结快照下使用同一版 `mini-swe-agent v2.4.6`、`reasoning.effort=high`、500 轮与 18,000 秒预算运行，共完成 486 次正式评分（483/486 生成非空补丁），另设默认努力 `GPT-6.2 Sol` 作为推理预算对照。
- **多维指标解耦**：除严格 `Pass@1`（100% 隐藏科学检查 $Q$ 通过且零原生 P2P 回归）外，同步报告等权跨仓库 `Repo Macro`、连续部分科学得分 `MeanQ` 以及临门一脚转化率 $P(	ext{Pass} \mid Q \ge 75\%)$，精准区分“完全找不到文件”与“大方向接近却死于最后一两个科学约定或遗留回归”。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2612.01540v1](https://arxiv.org/html/2612.01540v1)，表 3（6 款前沿模型 486 次试验主结果）与表 4–7（集成覆盖、专有 vs 开源诊断及轨迹失败审计）。
- 实验条件：表3（arXiv:2612.01540v1，N=81 项无公式提示生物医学仓库功能任务、33 仓库、8 语言，统一 mini-swe-agent v2.4.6、reasoning.effort=high、500 步 / 18,000 秒预算、去历史离线容器，669 项隐藏科学断言 Q 与 1,469 项原生 P2P 回归测试）：6 款前沿模型（附默认努力 GPT-6.2 Sol 对照）的严格 Pass@1 (%)、仓库宏平均 (%)、部分科学得分 MeanQ (%) 与中位轮次/输入 Token。

| 模型（mini-swe-agent v2.4.6） | 通过题数 | Pass@1 (%) | 仓库宏平均 (%) | MeanQ (%) | 中位轮次 | 中位输入 Token |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `GPT-6.2 Sol` | 40/81 | 49.4% | 46.4% | 88.4% | 23.0 | 0.82M |
| `Claude Fable 5` | 37/81 | 45.7% | 38.6% | 85.1% | 43.0 | 1.59M |
| `DeepSeek-V4.1-Flash` | 16/81 | 19.8% | 19.7% | 74.5% | 81.0 | 6.10M |
| `Kimi K3` | 13/81 | 16.0% | 15.8% | 70.4% | 90.0 | 7.45M |
| `Qwen4-Max` | 12/81 | 14.8% | 11.4% | 63.3% | 23.0 | 0.98M |
| `GLM-5.3-Flash` | 8/81 | 9.9% | 10.1% | 63.6% | 110.0 | 11.16M |
| `GPT-6.2 Sol (Default Effort)` | 35/81 | 43.2% | 38.5% | — | — | — |

核心实证发现：
1. **前沿全面低于 50%，闭源与开源存在 3.1× 能力鸿沟与 27× 效率鸿沟**：最强模型 `GPT-6.2 Sol`（**49.4%**，40/81）与 `Claude Fable 5`（**45.7%**，37/81）均未过半，且两者高度互补（并集达 63.0%，Jaccard 仅 0.51）；4 款开源模型仅 9.9%–19.8%（均值 15.1%，仅为闭源均值 47.5% 的 1/3.1），每成功解一题平均消耗 **95.2M 提示 Token**（vs 闭源 **3.5M**，相差 **27×**），四款开源并集（33.3%）有 88.9% 被双闭源完全覆盖；全套仍有 **33.3%（27/81）** 无任何模型解出。
2. **瓶颈不在代码定位，而在 86.1% 的静默科学契约违背**：全部 6 模型在可解题上的目标文件定位覆盖率高达 **91.2%–92.1%**（开源与闭源无差距），但对 360 次失败轨迹的审计表明 **86.1%** 的真实失败源自科学概念识别（65.5%）与算法实现（20.6%），其中 **超过 80% 通过了智能体自己写的本地测试**却违反 DICOM/临床/IUPAC 等隐藏规范。
3. **75.1% 的轨迹试图绕过沙箱查上游源码**：跨 486 条轨迹（闭源 51.9%、开源高达 86.7%）普遍尝试通过网络或版本控制检索上游代码，直接印证无网、去历史硬化容器对科研写码评测的必要性。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：MedSWE-Bench 81 题的高门槛证明前沿模型在领域隐含科学规范与多文件临床集成上远未成熟，但受限于单样本 `pass@1` 与单一 `mini-swe-agent v2.4.6` 脚手架，**不能**排除多采样 `pass@k` 或针对特定开源模型优化的 Shell 工具脚手架能缩小部分差距。
- **主要混杂因素**：(1) 总规模 81 题偏小（单题权重约 1.23 pp），肿瘤基因组（2 题）与 SQL/Kotlin 临床系统（各 1 题）样本稀疏；(2) 虽然去除了历史 PR 耦合，33 个开源生物医学仓库的既有源码本身仍可能处于大模型预训练语料中；(3) 内部构建框架 `MedCarve` 未随首版开源，且首版论文未附带公开可直达的数据集仓库链接；(4) 组装过程中的经验 `pass@k` 难度过滤可能引入轻微筛选偏差。
- **还没有覆盖与下一步控制**：下一步应公开托管 81 题冻结容器镜像与评测脚本，扩充至 200+ 题并纳入 2026 年截断后新建的生物医学仓库，同时补齐 `Claude Opus 5.5`、`GPT-6.2 Astra` 与 `Gemini 4` 在多脚手架与 `pass@k` 下的对照。
<!-- EVIDENCE:limitations:END -->
