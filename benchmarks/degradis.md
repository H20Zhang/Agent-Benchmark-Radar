# Degradis

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-13` · [原始来源](https://arxiv.org/html/2612.20428v1)<br>
> **Nemotron-ColEmbed-v2 (reduced grid) — R (defocus s4): 0.215** (财务难集强失焦最高（全网格 V10 最佳 ColPali v1.3 0.163，车队均值仅 0.097）)；**GME / ColQwen2 — Hard Split Flat mean R: 0.930** (财务难集 48 条件均值 R 并列最高（Ops-Colqwen3-4B 洁净分最高 0.682/0.836 且 ViDoRe V1 retr-mCE 最佳 0.220）)<br>
> <sub>表7：Degradis 财务难集（D1 年报 + D2 财报幻灯片共 5,222 页、1,361 题），在 12 类 × 4 强度退化网格上报告 12 款视觉检索器的无损洁净 nDCG@5、全网均值保留率 R 与最强失焦模糊 s4 保留率。<em>单因子参数化合成退化（每页单一种子）与拉丁/英文校准引擎偏置；Nemotron 与 Tomoro 仅跑 s2/s4 减缩网格。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](degradis.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/degradis.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-13` |
| **核心考察** | 首个经独立 OCR 可读性标定的视觉文档检索退化鲁棒性基准，在 13,551 页文档（ViDoRe V1、财务难集与 1,600 张相似模板页）上施以 12 类 × 4 强度网格并评测 15 套系统，揭示财务页失焦模糊下 nDCG@5 暴跌 90.3% 与单向量模型模板盲区。 |
| **评测维度** | `相关性与召回` · `多模态检索` · `可靠性与鲁棒性` · `文档与语料库` · `检索质量` · `鲁棒性与安全` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.20428v1) · [💻 代码](https://github.com/utkarsh-lal/degradis) · [📦 数据](https://huggingface.co/datasets/utkarsh-lal/degradis) · [📊 结构化结果 JSON](../data/results/degradis.json) · [📚 引用 0](https://www.semanticscholar.org/paper/321d23d7d4c2f4b50bd31edc04dfa721f216b848) |
| **相关评测** | [MERRIN](merrin.md) · [BEIR](beir.md) · [LeakDojo](leakdojo.md) · [MExAS](mexas.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/degradis-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/degradis-light.svg" />
  <img alt="Degradis 主轨道成绩对比图（R (defocus s4)）" src="../assets/charts/degradis-light.svg" width="100%" />
</picture>

<sub>R (defocus s4) · 35 条已记录结果 · 已记录最佳：0.215（Nemotron-ColEmbed-v2† / Nemotron-ColEmbed-v2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/degradis.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 7 节与附录 0.A–0.D（含表 1 评测范围、表 2 十二款视觉检索器清单、表 3 验证性假设 H1–H7、表 4–5 退化跌幅、表 6 ViDoRe V1 总榜、表 7 财务难集总榜、表 8 退化参数与表 9 基线对照），并核验官方 GitHub、Hugging Face 数据集与 Zenodo 存档在线可访问；未独立复现实验。

[arXiv:2612.20428v1](https://arxiv.org/html/2612.20428v1) · [Official code](https://github.com/utkarsh-lal/degradis) · [Hugging Face dataset](https://huggingface.co/datasets/utkarsh-lal/degradis) · [Zenodo archive](https://doi.org/10.5281/zenodo.24406003)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

Degradis 以**视觉文档检索在索引侧页面退化下的分级鲁棒性（OCR-Calibrated Corruption Robustness）**为测量对象，将同一批真实与合成文档页面系统性地置于 12 类退化 × 4 个受控强度（共 49 个条件）的统一网格中，并用独立留出 OCR 引擎（`docTR`）测得的字符错误率增量 `ΔCER` 标定每个退化梯度的可读性损伤，从而分离“像素外观改变”与“文本可读性受损”对视觉文档检索器的因果影响。

- **三层语料与 12 类受控退化网格**：语料覆盖 13,551 张独立页面：（1）固定上游版本的 10 个 ViDoRe V1 子集（6,729 张唯一页面、3,943 题）；（2）**财务难集（Hard Split）**，含 ViDoRe V3 英文年报 D1（2,942 张高密 10-K 页面、309 题）与 REAL-MM-RAG 财报幻灯片 D2（2,280 张幻灯片、1,052 题）；（3）**模板坍缩相似页（TC）**，由 200 个家族 × 8 张仅印刷数值不同的同模板页面构成（1,600 页、4,800 主查询，随机猜测准确率 1/8 = 0.125）。12 类核心退化跨越五大族（光度、几何、压缩、模糊、物理伪影，表 8），每张图由坐标哈希决定随机种子并记录像素校验和，且在 175 页校准面板上全部 13 条梯度的 `docTR ΔCER` 均单调不减（Holm `p<0.001`）。
- **相比既有基准**：相比仅测无损洁净页的 ViDoRe 系列以及多跳推理基准 [VisDocAgentBench](visdocagentbench.md)，也相比把不同文档混入不同质量等级（导致文档身份与退化强度混淆）的天然退化研究，或每页仅随机抽一种退化的 RobustVisRAG，Degradis 首次提供**同页全网格 + 留出 OCR 标定尺度 + 强/弱 OCR 管线对照 + 锁定的全量 fp16 分数矩阵**，并验证了“视觉检索器更像读者而非看图者（readers, not lookers）”的核心解耦规律。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Degradis 同步评测 12 行视觉检索系统（来自 11 个固定 40 位提交哈希的检查点，其中 `jina-v4` 同时导出多向量与单向量两路）与 3 条 OCR+文本检索管线，严格区分预注册验证性检验（H1、H3–H7，Holm 族错误率控制）与探索性分析（Benjamini–Hochberg FDR）。

- **受控对照与隔离实验**：10 款核心视觉模型（V10）跑满 ViDoRe V1 与 Hard Split 全部 49 个条件（单套 ViDoRe 约 33 万次编码），`Nemotron-ColEmbed-v2` 与 `Tomoro-ColQwen3-8B` 跑 `clean + s(2, 4)` 减缩网格。为消除 JPEG 存储容器混杂，Hard Split 与 TC 的相对保留率 `R = m_corr / m_clean` 统一以 JPEG-q85 洁净页为分母（附录 0.B 同步报告无损洁净页对照，确认全部验证性结论不变）。OCR 侧通过固定 `BM25` 替换 `Tesseract 4.1.1` vs. `Surya 0.17.1`（49 个共享单元格）隔离转录引擎质量，通过固定 `Surya` 替换 `BM25` vs. `BGE-M3` 隔离文本检索机制。
- **可复现分数矩阵与靶向重组**：所有 5,952 条 ViDoRe 单元格与 1,683 条难集/相似页单元格的 fp16 查询-页面分数矩阵均附 SHA-256 指纹存档于 Zenodo，使得 H3（仅破坏金标页 vs. 仅破坏干扰页）可在无 GPU 条件下精确重组，同时新模型接入后无需重跑已有 15 套基线即可逐条件对齐比较。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表7：Degradis 财务难集（Hard split，含 ViDoRe V3 英文年报 D1 2,942 页/309 题与 REAL-MM-RAG 财报幻灯片 D2 2,280 页/1,052 题，两子集等权宏平均）；Clean D1/D2 为无损洁净页 nDCG@5，Flat mean R 为全部 48 种退化条件（12 类 × 4 强度，† 标记系统仅测 s2/s4 减缩网格）相对洁净 JPEG 基线的 nDCG@5 保留率均值，R (defocus s4) 为最强失焦模糊（s4）下的保留率，末列附 ViDoRe V1 全网均值 R（表 6）作对照。

| 系统 | Clean D1 | Clean D2 | Flat mean R | R (defocus s4) | ViDoRe V1 R |
|---|---|---|---|---|---|
| Nemotron-ColEmbed-v2† | 0.677 | 0.897 | 0.921 | 0.215 | 0.982 |
| ColPali v1.3 | 0.429 | 0.656 | 0.885 | 0.163 | 0.960 |
| GME | 0.478 | 0.633 | 0.930 | 0.127 | 0.979 |
| ColQwen2 | 0.498 | 0.569 | 0.930 | 0.122 | 0.984 |
| DSE | 0.514 | 0.675 | 0.927 | 0.114 | 0.984 |
| Tomoro-ColQwen3-8B† | 0.676 | 0.900 | 0.902 | 0.099 | 0.980 |
| Ops-Colqwen3-4B | 0.682 | 0.836 | 0.929 | 0.095 | 0.983 |
| jina-v4 (single) | 0.487 | 0.605 | 0.908 | 0.084 | 0.977 |
| ColQwen2.5 | 0.584 | 0.758 | 0.899 | 0.081 | 0.976 |
| Qwen3-VL-Embedding-2B | 0.546 | 0.621 | 0.903 | 0.079 | 0.987 |
| jina-v4 (multi) | 0.603 | 0.832 | 0.914 | 0.062 | 0.978 |
| ColModernVBERT | 0.498 | 0.639 | 0.886 | 0.039 | 0.947 |

Degradis 揭示了视觉文档检索在真实退化与数值精细区分上的三大硬瓶颈：第一，**检索损失追随可读性而非像素变化**——在 V10 全部 4,800 个 ViDoRe 退化单元上，`R` 与留出 `docTR ΔCER` 相关系数达 `r=-0.574`，在财务难集上进一步加深至 `r=-0.776`（每单位 ΔCER 损失 -37.1 nDCG 点），而固定 ΔCER 后像素相似度 SSIM 偏相关为负（不提供保护）；第二，**强失焦模糊在真实财务文档上引发雪崩**——表 5 显示 s4 失焦模糊在 ViDoRe V1 削去 44.6% nDCG@5，而在财务难集暴跌 **90.3%**（V10 均值 `R` 仅 **0.097**，即便减缩网格最佳的 `Nemotron-ColEmbed-v2` 也仅剩 **0.215**，全网格最佳 `ColPali v1.3` 仅 **0.163**，`ColModernVBERT` 跌至 **0.039**），且年报中表格答案在模糊下比正文答案更脆弱（H5 `ΔR=-0.163`, `p=0.004`）；第三，**单向量模型在相似模板页上几乎彻底失明（H6）**——所有单向量视觉检索器（`DSE` 0.125、`GME` 0.128、`jina-v4 single` 0.131、`Qwen3-VL-Embedding-2B` 0.145）与 `Surya -> BGE-M3`（0.142）均贴近 0.125 随机底线，而多向量检索器（`Nemotron` 0.994、`Ops-Colqwen3-4B` 0.686）与 `Surya -> BM25`（0.942）可有效区分，直至强模糊抹除字形；同时 OCR 管线相对鲁棒性取决于引擎强弱（换用 `Surya` 比 `Tesseract` 在共享单元提升 +17.2 R 点，在 10/12 退化上追平视觉车队，仅在光学模糊下明显落后）。

[arXiv:2612.20428v1](https://arxiv.org/html/2612.20428v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

Degradis 提供了目前最严谨的视觉文档退化测量仪器与统计检验框架，但合成单因子退化、拉丁语系偏置、固定像素核尺寸及部分子集的许可限制构成了主要边界。

- **边界与混杂**：12 类退化均为单因子参数化合成且每页仅用单一种子，未测试现实扫描件中模糊+歪斜+低压缩叠加的复合退化与跨种子方差；校准引擎 `docTR` 与弱基线 `Tesseract` 均偏向拉丁/英文文本（ViDoRe V1 含 8/10 英文子集），且 `docTR` 对 12° 旋转敏感（高 ΔCER 却仅致视觉车队跌 3.1%），表明可读性标定具引擎相对性；固定像素半径的模糊核对分辨率较小的 D2 幻灯片打击远大于大图模板页（削弱 H7 检验效力）；D2 的模型自动标注答案位置未通过人工一致性门槛（`κ=0.60 < 0.85`），仅作参考；受上游图像版权约束，10 个 ViDoRe 子集中仅 `tatdqa`、`shiftproject` 与 1,600 张合成相似页可直接分发退化图，其余需通过确定性加载脚本在本地重建（且不同 CPU/OpenCV 底层优化在 19/336 校验和上存在 ≤1 灰度级平台差异）。
- **未覆盖缺口与下一步**：当前评测聚焦单轮静态页面检索，尚未覆盖非拉丁文字（中文/阿拉伯文/手写体）退化、真实物理折痕/卷边/阅读顺序错乱、复合退化链以及多步代理式视觉缩放/裁剪（如 [VisDocAgentBench](visdocagentbench.md) 或 ViBES 机制）能否通过局部放大恢复模糊表格数值；下一步控制应在复合退化与多语文档上引入迭代裁剪代理并报告等延迟预算下的鲁棒性前沿。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.20428v1](https://arxiv.org/html/2612.20428v1) · [GitHub](https://github.com/utkarsh-lal/degradis) · [Hugging Face](https://huggingface.co/datasets/utkarsh-lal/degradis) · [Zenodo](https://doi.org/10.5281/zenodo.24406003)
