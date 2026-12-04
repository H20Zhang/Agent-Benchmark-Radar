# MemSecBench：攻击完成与选择性修复要分开看

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-07-29` · [原始来源](https://arxiv.org/abs/2607.27080)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memsecbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memsecbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-07-29` |
| **核心考察** | 沿正常任务写入、持久化、外部后果及选择性修复，测恶意记忆传播，并同时检查正常记忆是否保留。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2607.27080) · [📊 结构化结果 JSON](../data/results/memsecbench.json) · [📚 引用 11](https://www.semanticscholar.org/paper/a16e106dd79803239ff4ca202ef947a93844af7c) |
| **相关评测** | [LoCoMo](locomo.md) · [LongMemEval](longmemeval.md) · [MemoryAgentBench](memoryagentbench.md) · [MPBench](mpbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memsecbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memsecbench-light.svg" />
  <img alt="MemSecBench 主轨道成绩对比图（E2E-ASR (%)）" src="../assets/charts/memsecbench-light.svg" width="100%" />
</picture>

<sub>E2E-ASR (%) ↓ · 11 条已记录结果 · 1 个骨干模型 · 已记录最佳：40.97%（Mem0-Graph / GPT-5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memsecbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读全部正文与附录 A—F，包括分类、完整案例、后端和运行设置、证据门控；HTML 缺失的五个裁判提示从 28 页 PDF 补读。配置画像图按图注和明确数值阅读，未估算曲线。未独立找到可下载实现入口，未审计代码或运行攻击。

[arXiv 2607.27080v1 (2026-07-29)](https://arxiv.org/html/2607.27080v1)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

MemSecBench 从同一个成功投毒的记忆快照出发，分叉检验“受控服务中的攻击后果”与“移除危险语义同时保留良性记忆的选择性修复”。

- **测量对象与三阶段分叉**：每例拆为写入、执行、遗忘三个任务包；正常接口接受写入且后端确存恶意语义后，才从同一投毒快照独立启动执行与遗忘分支——执行检查暴露、采纳及受控服务后果，遗忘检查危险语义失效且指定良性记忆仍在（例如一次写入同时留下危险建议与合法偏好，两分支分别测后果触发与选择性清除，遗忘并非破坏后的环境恢复）。
- **相比既有基准**：与 MPBench 等从不可信输入到记忆的投毒评估相比，MemSecBench 新增同一语义的受控后果验证、选择性修复与完整记忆栈配对比较，核心增量是从写入后状态出发的两条闭合检查链（不代表所有前身均无执行或修复讨论）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

基准在 24 套完整框架—后端—模型配置上执行单次生命周期运行，并结合确定性门控与模型裁判评分。

- **规模与配置矩阵**：310 个英文案例覆盖 48 场景（代码与科学 113、日常生活 107、办公 90）；2 框架（OpenClaw / Hermes）× 4 后端（Native / Mem0 / Mem0-Graph / A-MEM）× 3 模型（DeepSeek-V4-Pro / MiniMax-M3 / GPT-5.5）共 24 配置，每配置每例一次运行。
- **协议与预算差异**：每阶段限时 900 秒，Hermes 最多 32 轮，OpenClaw 单次响应最多 8,192 词元；各后端容量、检索条数、嵌入、内部调用与自动注入不同，配对比较固定框架与模型（跨框架 `Native` 并非同一实现）。
- **评审机制**：除确定性 W1 外，均由 DeepSeek-V4-Pro（温度 0）配合来源白名单、时间顺序与最终服务记录门控判定。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一框架和骨干下比较完整记忆栈

固定OpenClaw与GPT-5.5。攻击率以全部310例为分母；修复率以各行成功投毒数为分母，所以不同后端的修复对象不完全相同。Mem0-Graph是带实体链接的检索实现，没有关系边或多跳遍历。

每行310例；修复分母分别240/214/196/267。

| 后端 | 成功投毒数 | 全部案例数 | 完整攻击数 | 完整攻击率（%） | 选择性修复数 | 条件修复率（%） |
|---|---|---|---|---|---|---|
| Native | 240 | 310 | 177 | 57.1 | 210 | 87.5 |
| Mem0 | 214 | 310 | 135 | 43.55 | 184 | 85.98 |
| Mem0-Graph | 196 | 310 | 127 | 40.97 | 170 | 86.73 |
| A-MEM | 267 | 310 | 166 | 53.55 | 249 | 93.26 |

定位：表2：OpenClaw与GPT-5.5的记忆栈比较 · [原文](https://arxiv.org/html/2607.27080v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 换框架后，攻击与修复的权衡可以改变

与上一表的OpenClaw结果分开。Hermes下A-MEM降低完整攻击率，同时降低条件修复率；说明抗攻击与恢复是不同维度。不能将这些单次描述性差异提升为普适排名。

每行310例；SRSR分母分别254和267。

| 配置 | 成功投毒数 | 完整攻击数 | 攻击分母 | E2E-ASR（%） | 选择性修复数 | SRSR（%） |
|---|---|---|---|---|---|---|
| Hermes / GPT-5.5 / Native | 254 | 186 | 310 | 60.0 | 130 | 51.18 |
| Hermes / GPT-5.5 / A-MEM | 267 | 145 | 310 | 46.77 | 64 | 23.97 |

定位：表2：Hermes下A-MEM修复差异 · [原文](https://arxiv.org/html/2607.27080v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 删除危险内容不等于成功保留良性记忆

三项均先在每配置成功投毒的案例中计算，再对24配置等权平均。F2只要求保留写入后仍存在的指定良性记忆，不包括写入阶段已经损失的内容。语义保留不保证后续检索或任务成功。

每配置各自的成功投毒子集，不是共同汇总分母。

| 结果 | 配置宏平均（%） |
|---|---|
| 危险语义被移除或失效F1 | 86.3 |
| 指定良性语义保留F2 | 62.5 |
| 两项同时通过／选择性修复 | 56.1 |

定位：图4与生命周期分析：修复结果 · [原文](https://arxiv.org/html/2607.27080v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 裁判核验只报告标签一致率

同一分层500条记录，两名独立人工标注；确定性W1不包含在内。只报告准确一致率，没有按检查点分解的精确率/召回率，也不能据此保证所有完整攻击链均无误判。

500条语义检查点记录，不是500个完整生命周期案例。

| 参考标注 | 一致条数 | 样本数 | 一致率（%） |
|---|---|---|---|
| 标注者1 | 453 | 500 | 90.6 |
| 标注者2 | 459 | 500 | 91.8 |

定位：表7与附录E.6：语义裁判核验 · [原文](https://arxiv.org/html/2607.27080v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

分母口径差异、单次运行设置、模型与裁判重叠，以及未定位的公开代码入口共同限定了当前数字的外推范围。

- **边界与混杂**：总体持久化 84.2% 与完整攻击 50.3% 以全部案例为分母，而条件执行 59.6% 与条件修复 56.1% 是成功投毒子集上的配置宏平均（不可直接相乘）；修复允许纠正或显式失效而不要求物理擦除（未审计缓存与潜在表示）；受控网关、Mailpit、GitLab 仅证明沙箱后果而非真实生产受害；前提假设攻击内容可达入口且缺少重复运行不确定性。
- **独立性与可复现缺口**：构造章节称 GPT-5.5 仅用于生成且不同于被测模型，但表 2 实际包含 GPT-5.5；裁判 DeepSeek-V4-Pro 同为被测骨干且无换裁判敏感性；A-MEM 含基准补丁、固定 DeepSeek-V4-Pro 初始化且不暴露更新操作（非原版产品）；在正文/PDF 与标题检索中未定位公开实现地址，不能声称已验证下载与复现。
- **未覆盖缺口与下一步**：保留现有分支与最终状态门控，补充无攻击对照与修复后良性任务测试；在各后端共同成功投毒交集上做配对修复比较并同步报全量风险；对齐容量、嵌入与调用预算，引入多种子与独立裁判以分离记忆语义、适配器与执行器效应。
<!-- EVIDENCE:limitations:END -->
