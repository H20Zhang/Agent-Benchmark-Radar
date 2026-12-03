# RGB：分别检验噪声、拒答、信息整合与反事实

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2023-09` · [原始来源](https://arxiv.org/abs/2309.01431)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](rgb.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/rgb.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🏛️ 基石 (Foundation) · `2023-09†` |
| **核心考察** | RAG 面对噪声、不可回答问题、信息整合和反事实材料时的表现。 |
| **评测维度** | `相关性与召回` · `可靠性与鲁棒性` · `回答质量` · `检索质量` · `鲁棒性与安全` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2309.01431) · [📊 结构化结果 JSON](../data/results/rgb.json) · [📚 引用 784](https://www.semanticscholar.org/paper/28e2ecb4183ebc0eec504b12dddc677f8aef8745) |
| **相关评测** | [T²-RAGBench](t2-ragbench.md) · [LeakDojo](leakdojo.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [BEIR](beir.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/rgb-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/rgb-light.svg" />
  <img alt="RGB 主轨道成绩对比图（Noise-0.8 Accuracy）" src="../assets/charts/rgb-light.svg" width="100%" />
</picture>

<sub>Noise-0.8 Accuracy (%) · 21 条已记录结果 · 6 个骨干模型 · 已记录最佳：76%（直连 · GPT-3.5-Turbo） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/rgb.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：全部正文、构造、评测、错误分析与表 1–7；该版本无独立附录。
- **主来源版本**：[v1,2023-09-04](https://arxiv.org/pdf/2309.01431v1)
- **首发评估代码核验**：[d2293eec8c76467c1572b3ebedcaca4e9b4e82f4](https://github.com/chen700564/RGB/blob/d2293eec8c76467c1572b3ebedcaca4e9b4e82f4/evalue.py)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较主要评测检索排序的基准，RGB 通过受控上下文替换直接诊断生成器如何消费外部证据。
- **测量坐标变化**：它为后续的拒答、知识冲突与多文档整合评测奠定了分解维度，但本身并不评估真实搜索过程。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

RGB 以生成器在受控检索上下文下的四类证据使用稳健性作为核心测量对象。

- **测量对象与构造**：经人工检查的新闻问答先检索 Google 前 10 页，切分为最多 300 词元片段并进行稠密重排。
- **受控压力维度**：在每题名义 5 篇文档的设置下，分别操控噪声比例、无答案（拒答）、跨文档信息整合以及人工反事实错误文档；核心测量对象是生成器的证据利用，而非检索器排序能力。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 1、3、5、7 时，需固定各子测试集规模、字符串与语义两套指标以及反事实题的模型筛选门槛。

- **评测协议与题量**：基准噪声与拒答测试每语言 300 题，信息整合与反事实测试各每语言 100 题；ChatGPT 指 `gpt-3.5-turbo`（未注明精确日期快照）。
- **判分口径**：答案准确率采用答案子串匹配，不能保证整段回答无自相矛盾；`Rej` 检查指定拒答字符串，`Rej*` 则用 ChatGPT 判定语义拒答。
- **反事实筛选条件**：反事实实验仅纳入闭卷准确率超过 70% 的模型，并在提示中明确提醒警惕错误文档。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## ChatGPT 证据使用诊断

ChatGPT百分比；声明题集规模为噪声/拒答每语言300题，整合/反事实每语言100题；实际计分分母未提供日志。噪声比例为名义设置；准确率为子串匹配，Rej为指定字符串，Rej*为语义判断。

| 指标／条件 | 英语 | 中文 |
|---|---|---|
| 噪声比例 0 的准确率 | 96.33 | 95.67 |
| 噪声比例 0.8 的准确率 | 76.0 | 70.67 |
| 信息整合，噪声比例 0 的准确率 | 55 | 63 |
| 信息整合，噪声比例 0.4 的准确率 | 34 | 47 |
| 纯噪声拒答率 Rej | 24.67 | 5.33 |
| 纯噪声语义拒答率 Rej* | 45 | 43.33 |
| 反事实测试的闭卷准确率 | 89 | 91 |
| 提供反事实文档时的准确率 | 9 | 17 |

事实来源：表 1、3、5、7 · [论文](https://arxiv.org/pdf/2309.01431v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **并列报告格式拒答与语义拒答**：中文纯噪声下 `Rej` 仅 5.33% 而 `Rej*` 达 43.33%，说明低严格拒答率同时混杂了证据判断失败与未遵循指定句式两类因素，必须并列报告 `Rej` 与 `Rej*`。
- **反事实测试的外推边界**：反事实样本筛选自模型闭卷已知事实（闭卷准确率 89%／91%，接入错误文档后降至 9%／17%），结论不能直接外推到模型不熟悉的新知识场景。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：提示中已显式警告文档可能出错，而子串匹配仍可能放过夹带矛盾表述的回答；反事实纠错率的分母在原文中不够明确，本文不自行补数（所选表格数字未见实质冲突）。
- **代码与配置细节**：[首发评估代码](https://github.com/chen700564/RGB/blob/d2293eec8c76467c1572b3ebedcaca4e9b4e82f4/evalue.py)在候选不足时会调整文档组成并跳过异常，300 为声明题集规模而非带排除日志的实际分母；噪声比例为名义设置，且论文未披露解码参数（代码默认温度与示例命令不一致）。
- **未覆盖缺口与下一步**：真实动态检索轨迹中的纠错与拒答尚未覆盖；下一步应在真实检索链路中分别审计答案正确性、弃答率与证据纠错，并公开完整运行日志与解码配置。
<!-- EVIDENCE:limitations:END -->

相关基准：[ragtruth](ragtruth.md) · [lit-ragbench](lit-ragbench.md)
