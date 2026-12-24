# DreamBench-SWE：代码修改能否正确使用先前会话中的隐蔽证据

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-21` · [原始来源](https://arxiv.org/abs/2608.20664)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dreambench-swe.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dreambench-swe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-08-21` |
| **核心考察** | 通过隐藏的可执行判定规则，测多会话软件智能体的记忆保持、状态覆盖、作用域、权威冲突、组合、权威来源识别、错误经验拒绝与弃答。 |
| **评测维度** | `状态更新` · `对话与长期历史` · `数据库与表格` · `代码与研究仓库` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.20664) · [💻 代码](https://github.com/iroiro147/dreambench-swe) · [📦 数据](https://github.com/iroiro147/dreambench-swe/releases/tag/v2.1.0) · [📊 结构化结果 JSON](../data/results/dreambench-swe.json) · [📚 引用 2](https://www.semanticscholar.org/paper/b69469610ce26c20718cedca8389cc20a0b94ea8) |
| **相关评测** | [MemGUI-Bench](memgui-bench.md) · [membench (staleness)](membench-staleness.md) · [Agent Memory Bench (coding agents)](agent-memory-bench-coding.md) · [DejaVuBench](dejavubench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dreambench-swe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dreambench-swe-light.svg" />
  <img alt="DreamBench-SWE 主轨道成绩对比图（Success rate）" src="../assets/charts/dreambench-swe-light.svg" width="100%" />
</picture>

<sub>Success rate (%) · 4 条已记录结果 · 1 个骨干模型 · 已记录最佳：53.89%（Mem0 (pinned literal) / GPT-5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dreambench-swe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读全文的方法、实验设置、结果及局限；未独立复现实验。

阅读完整 67 页第一版论文，包括第 1–9 节与附录 A–H：逐陷阱审计、原始与后续实验身份、预注册、构念配额、聚类统计、运行和计分细节、完整术语及伦理边界。区分原始 v2.0.5 实验和追加 v2.1.0 审计；论文 arXiv 版本与实验版本不是同一编号。未运行代码或核验私有原始日志。

[主论文全文](https://arxiv.org/pdf/2608.20664v1) · 2608.20664v1
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

DreamBench-SWE 将软件工程评测从单次问题修复扩展为同一仓库的跨会话延续，用隐藏可执行测试检验代码修改是否用上了先前会话的隐蔽约定。

- **相比既有基准**：相对 SWE-bench，任务转向跨会话代码延续；MemoryArena、EvoMemBench 与 STATE-Bench 已覆盖多会话或执行型记忆，本基准更聚焦软件专属的作用域、过时事实、生成文件来源与错误经验，并与隐藏可执行判定结合。
- **数据与术语边界**：使用受控样例仓库而非 SWE-bench 问题的直接扩展；文中“睡眠”仅指离线处理轨迹，“梦”仅指派生的重放或修复产物。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

每个陷阱以 S1/S2 两次铺垫会话注入隐蔽约束、在 S3 以隐藏外部测试验收生产代码修改，并对比原始轨迹记忆与离线派生记忆管线。

- **测量对象与陷阱设计**：S1/S2 注入项目规则、审阅意见或失效证据（随机标记由密码学随机源填充，作者仅写骨架），S3 要求产出非空生产代码修改（例如在当前提示与文件系统中均不可见的私有导出标记）并由外部隐藏测试验收；记住标记仍需正确实现代码，而非复制完整补丁。
- **构念分布与继承模式**：原始 v2 含 60 个陷阱（22 个早期任务、8 个合成试验任务、30 个新任务），覆盖 10 类测量对象（原样保留、干扰下检索、过时替代、更新传播、作用域、来源冲突、跨会话合成、源文件工作流、错误经验拒绝、无关记忆下弃答）；普通任务延续先前生产代码，13 个干净起点陷阱则在 S3 重置原始仓库仅继承记忆；3 个种子是对同一陷阱的重复测量，并非 3 倍独立题目。
- **参考系统与对照**：参考系统保留不可变原始轨迹并离线维护带类型、来源、作用域、置信度、风险与有效期的派生记忆（整合、失败经验提取、证据约束反事实重放、矛盾修复、过时抑制；删除只改派生状态不毁原轨迹），读入前按预算过滤排序；`typed-only` 仅用派生、`raw-only` 仅用原始事件胶囊、`hybrid` 结合两者；`B5` 每轨迹确定性保存一条原样事件（非原版 Mem0），`B6` 亦为子任务记忆替代实现。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与计分口径

实验通过文件系统隔离阻止代理自测，并在原始 v2 与后续 v2.1 审计中采用按陷阱聚类的精确置换与 Holm 校正。

- **隔离与运行协议**：主执行与维护/诊断模型均为 GPT-5.5（Codex CLI 0.142.0，`node:22-slim` 镜像）；容器含 git 与 Codex 但无 Python/pytest，外部评分器应用补丁并运行隐藏判定，禁止编辑测试、Git 元数据与导入钩子且不挂载隐藏资产（属文件系统隔离而非断网；早期未隔离结果已作废，金丝雀与扫描检查不能证明绝对无外部泄漏）。
- **统计与准入口径**：每条件 60 陷阱 × 3 种子 = 180 个有效 S3 单元，Pass@1 与超时后通过分开；按 60 陷阱聚类做精确符号置换与 Holm 校正，原始 v2 的 6 个预注册比较与后续 v2.1 比较族严格分开。后续审计在见原始结果后设计、于自身结果前冻结，4 个准入条件完成 720/720 单元；Hosted Mem0 仅准入关闭事实推断的字面配置（`mem0ai 2.0.11`、隔离命名空间、最多 6 项检索、1,200 词元读入），原生 Mem0 与两套 Supermemory 在预评估一致性/修复门槛被拒（不可记零分）。正文未集中列出全部工具/生成停止上限，精确复现需冻结配置与私有评分资产。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 原始 v2：主要系统比较未拒绝

原始 v2，GPT-5.5/Codex 执行，隐藏可执行 S3 判定。60 陷阱×3 种子，Pass@1 为 0–1 比例；区间为陷阱聚类自助法。hybrid 对 B5 配对 21 胜/15 负，P1 聚类 p=0.518419、六比较 Holm p=1.000。

| 条件 | 通过数/180 | Pass@1 | 聚类 95% 区间 |
|---|---|---|---|
| B0（无外部记忆） | 21 | 0.117 | [0.050, 0.200] |
| B5（原样事件） | 89 | 0.494 | [0.378, 0.617] |
| DF（仅类型化派生） | 80 | 0.444 | [0.333, 0.556] |
| DF（仅原始事件） | 84 | 0.467 | [0.350, 0.578] |
| DF（混合） | 95 | 0.528 | [0.422, 0.633] |

来源：表 7、9 · [论文](https://arxiv.org/pdf/2608.20664v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 后续 v2.1：相对无记忆可区分，机制未识别

后续独立冻结审计，同一 60 陷阱、三重复种子，各 180 有效 S3 单元。通过率为 0–1 比例，精确置换按陷阱聚类；Family A 保留全部 6 槽位，三个未准入槽位 p=1。B0 横线表示不与自身比较，不是缺失或零 p 值。

| 条件 | 通过数/180 | 通过率 | 相对 B0 的 Holm p |
|---|---|---|---|
| B0（无外部记忆） | 21 | 0.1167 | — |
| B5（原样事件） | 82 | 0.4556 | 0.00129625 |
| DF-hybrid（混合参考系统） | 83 | 0.4611 | 9.36294e-06 |
| B5-MEM0-LIT | 97 | 0.5389 | 3.92602e-05 |

来源：表 12–13 · [论文](https://arxiv.org/pdf/2608.20664v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 证据支持的结论

原始 v2 未证明复杂维护管线优于原样事件记忆；后续 v2.1 虽显著区分出记忆条件相对无记忆的优势，但仍未识别出具体胜出的记忆机制。

- **原始 v2 比较与消融**：hybrid 虽比 B5 多通过 6 个单元，但 P1 聚类 `p=0.518419`、Holm `p=1`（其余五个预注册比较亦未拒绝，不证明等效）；描述性消融中去掉矛盾修复得 88/180，反高于 typed-only 的 80/180，不能将单个算子宣称为已证实机制。
- **后续 v2.1 区分度与边界**：三个准入记忆条件相对 B0 均在保留 6 槽位的 Holm 校正后显著；但 97/180 只刻画特定 Hosted Mem0 字面配置（不能读作产品冠军），其对 B5 原始 `p=0.0273438` 而陷阱多数折叠敏感性 `p=0.21875`，对 hybrid `p=0.162649`，且两项预注册机制对照因另一端未准入而缺失；历史 v2 低分与后续高分分属不同实验，不可拼成“修复带来”的因果收益。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源缺口与下一步

构念失灵、单一执行骨干、高昂维护开销与私有资产边界共同限定了当前证据的结论上限。

- **构念与指标边界**：原始 B0 铺垫通过率 287/360 = 0.797（略低于预注册 0.80），故 S3 失败不能全部归因于记忆；C9 错误经验拒绝（12/12）与 C10 弃答（6/6）均被 B0 全过，未产生预期无记忆难度；hybrid 有用记忆精确率 0.264 低于 B5 的 0.556，有害记忆率全条件为 0 无法声称降低危害，多项卫生指标共线或任务耦合。
- **模型、成本与版本口径**：仅覆盖单一执行模型、受控小仓库、三会话与固定读入预算（未完成第二骨干迁移），托管服务与模型别名变动会使重跑成为新实验；后续表显示 hybrid 消耗 12,655 次维护/诊断调用、约 1.74205 亿词元，对比 B5 约 220.936 万词元，且成本列不补算未知服务价格；需严格区分 arXiv v1 内并存的原始 v2 与追加 v2.1，留意表 8 “Cells”汇集多条件、表 10 部分分层仅含新任务，且公开包不含原始服务日志与隐藏评分资产。
- **未覆盖缺口与下一步**：重新验证 C9/C10 难度分层，引入允许代理自测的执行器，并预注册跨新模型与真实仓库的配对检验。
<!-- EVIDENCE:limitations:END -->
