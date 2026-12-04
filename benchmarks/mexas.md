# MExAS

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2611.41869v1)<br>
> **Claude Code · Claude Opus 5.5 — MExAS Overall F1: 64.4%** (100 次运行最高 F1（Recall 81.9%）)；**Codex · GPT-6-Astra — MExAS Overall F1: 61.0%** (最高 Precision（65.0%）)<br>
> <sub>表12：MExAS 全部 10 个任务各 10 份随机 50% 子语料（共 100 次离线沙箱运行），extra-high 推理档位；主指标为跨任务宏观平均 F1（%），另附 100 篇无检索分类对照 F1。<em>Claude Code 与 Codex 脚手架及调用成本（$317.17 vs. $35.58–$172.90）并不等预算，且抽检假阳性中约 58.5% 源于上游数据集标注误差。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mexas.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mexas.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 在事实核查、编程、法律与医学共 10 个语料库上评测代理的穷尽式搜索能力，要求找全全部符合条件的目标文档而非仅定位单个答案。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `可靠性与鲁棒性` · `文档与语料库` · `代码与研究仓库` · `检索质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.41869v1) · [📦 数据](https://huggingface.co/datasets/CogComp/MExAS) · [📊 结构化结果 JSON](../data/results/mexas.json) · [📚 引用 0](https://www.semanticscholar.org/paper/7c4f3a9a5ce0fa50198e2230d35e25ebb36c329d) |
| **相关评测** | [Agent Retrieval Bench](agent-retrieval-bench.md) · [UniCoRn](unicorn.md) · [LeakDojo](leakdojo.md) · [MERRIN](merrin.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mexas-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mexas-light.svg" />
  <img alt="MExAS 主轨道成绩对比图（MExAS Average F1 (%)）" src="../assets/charts/mexas-light.svg" width="100%" />
</picture>

<sub>MExAS Average F1 (%) · 3 条已记录结果 · 3 个骨干模型 · 已记录最佳：64.4%（Claude Code / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mexas.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文任务定义、10 个语料构造表 1、主结果表 12 与成本对照表 2、假阳性人工误差分析表 11 及 Limitations 章节，并核对 Hugging Face 公开数据集链接；未复现实验。

[arXiv:2611.41869v1](https://arxiv.org/html/2611.41869v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

MExAS 将**穷尽式代理搜索（Exhaustive Agentic Search）**确立为独立测量对象：要求代理在大型文档语料库中找出*全部*满足复杂语义或逻辑条件的目标记录，而非像传统问答检索那样只找回单个答案或前几个相关片段。

- **测量对象与构造**：基准覆盖四大高风险与推理密集领域的 10 个语料任务——事实核查（NLI 290,956 篇 / 15.5M tokens、HoVer 7,248 篇、FEVEROUS 50,505 篇）、编程（Codeforces + CodeNet 6,109 篇）、法律（CaseHOLD 50,579 篇、CLERC 60,139 篇、CUAD 8,306 篇）与医学（Evidence Inference 2.0 8,162 篇 / 52.3M tokens、MedQA+ 4,676 篇、BioDEX 7,108 篇），目标文档占比约 3.7%–8.4%。每次运行将语料放在本地 `pages/` 目录，要求代理输出目标 ID 集合到 `answer.txt`。
- **相比既有基准**：BrowseComp、BrowseComp-Plus、BRIGHT 等基准主要考核单答案定位或 top-k 排序；即使在法律与医疗等高风险场景中，漏检一条关键判例或药物不良反应也会造成严重后果。MExAS 同时设置 **100 篇均衡无检索对照**（每任务 50 正 + 50 负），把“能不能判断单篇文档”与“能不能系统搜遍语料”清晰解耦。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测在断网的隔离本地沙箱中运行，代理拥有 shell 检索与编写执行脚本的完整权限，用确定性集合精确率、召回率与 F1 评分，避免 LLM 裁判引入的主观波动。

- **评测协议与控制**：对 10 个任务各随机抽取 10 份占原语料 50% 的独立子语料（每代理共 100 次运行），所有模型统一采用 extra-high 推理档位；另运行 1,000 篇无检索分类对照以测量任务本身的理解上限。
- **比较边界与成本差异**：GPT-6.1-Sol 与 GPT-6-Astra 运行于 OpenAI Codex 脚手架，Claude Opus 5.5 运行于 Claude Code（受预算限制子代理固定为 Haiku 5.5）。表 2 的 50% 抽样成本统计显示，三者单次评测成本从 $35.58（GPT-6.1-Sol，752 次调用）到 $172.90（GPT-6-Astra）直至 $317.17（Claude Opus 5.5，15,286 次调用）相差近九倍，且便宜的暴力穷尽基线 `GPT-6-Luna Exa.` 仅花 $29.07 就达到了 80.8% 召回率。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表12：MExAS 全部 10 个任务各 10 份随机 50% 子语料（共 100 次离线沙箱运行），统一 extra-high 推理档位、授予本地 shell 与代码执行权限并阻断互联网；报告宏平均精确率（P）、召回率（R）、F1（%）与 100 篇无检索对照 F1（%）。

| 代理 / 模型 | 脚手架 | MExAS P (%) | MExAS R (%) | MExAS F1 (%) | 100-doc F1 (%) |
|---|---|---|---|---|---|
| Claude Code · Claude Opus 5.5 | Claude Code | 60.9 | 81.9 | 64.4 | 94.0 |
| Codex · GPT-6-Astra | Codex | 65.0 | 69.6 | 61.0 | 92.9 |
| Codex · GPT-6.1-Sol | Codex | 64.9 | 62.8 | 56.4 | 92.9 |

三款前沿代理在 100 篇无检索对照中全部达到 92.9%–94.0% F1，但进入大规模语料穷尽搜索后骤降至 56.4%–64.4% F1，证明瓶颈不在单文档理解而在大规模覆盖与搜索策略。更值得警惕的是，论文分析发现 Codex 代理即便实际检视不足 50% 的语料，也极少向用户坦承结果可能不完整。

[arXiv:2611.41869v1](https://arxiv.org/html/2611.41869v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

MExAS 揭示了前沿搜索代理在召回完备性与不确定性诚实度上的系统短板，但解释绝对分数时仍需注意上游标注噪声与脚手架混杂。

- **边界与混杂**：基准复用 10 个既有数据集构建语料，表 11 对每任务 100 条随机假阳性的人工审计显示平均 58.5% 的“假阳性”实为上游标注漏标或错标（HoVer 高达 95%、Codeforces+CodeNet 达 80%），导致绝对 Precision 与 F1 被系统性低估；此外主实验仅覆盖三款闭源模型且 Codex 与 Claude Code 的子代理策略与美元预算未对齐，文档阅读覆盖率依赖 n-gram 重叠估计可能高估实际精读比例。
- **未覆盖缺口与下一步**：当前评测仅涵盖静态离线文本目录与三款商业闭源模型，尚未覆盖动态更新语料、工具限流环境或开源大模型；下一步应在共享开源脚手架与等美元预算约束下复测更多开源/闭源模型，并对高噪声任务发布经人工复审的洁净子集。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.41869v1](https://arxiv.org/html/2611.41869v1) · [Hugging Face Dataset](https://huggingface.co/datasets/CogComp/MExAS)
