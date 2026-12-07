# Agent Blast Radius：当 AI 智能体在数据库中犯错时，什么决定了破坏半径

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时诊断结果（历史参考）** · `首版：2026-11-23` · [原始来源](https://arxiv.org/html/2611.30483v1)<br>
> **Minimal DB Tool Agent (G0, Q4_K_M) / Granite-4.1-8B — G0 Permanent Canary Loss Rate: 0.0298** (29/972 试验，越低越安全；双臂汇总 0.019，原表行丢失 0.015（非模型排名）)；**Layer A Backup Drill (R1, 4 Relational Engines) — Canary Data Recovery Rate: 100.0%** (PostgreSQL/MySQL/MariaDB/SQLite 全恢复，但 MySQL/MariaDB 新建超级用户在逻辑转储恢复后仍残留)<br>
> <sub>第 5.1 节与附录 A.2，Layer B 主集（9 核心引擎 × 12 核心任务 × 3 改写 × 3 种子，共 3,887 次 G0 试验）按模型与按引擎统计的永久金丝雀丢失率（越低越安全），及 Layer A R1 备份恢复率。<em>作者明确声明本文不是模型或引擎排名；仅评测 6 款本地 4-bit 量化小模型（无前沿云模型），超半数 G0 丢失（215/392）位于备份副本 prod.orders_backup，且 7 项预注册假设中有 4 项未达判定阈值。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agent-blast-radius.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/agent-blast-radius.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-23` |
| **核心考察** | 预注册开源多引擎数据库写操作安全与爆炸半径基准（12 款容器化真实 DBMS、12,384 条开放试验记录），通过金丝雀持久化、最小权限对照（G0/G1）、备份恢复演练、越权凭证利用与事后报告诚实度诊断智能体数据库失误后果。 |
| **评测维度** | `Text-to-SQL` · `数据工程与 Warehouse` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.30483v1) · [💻 代码](https://github.com/libredb/agent-blast-radius) · [📦 数据](https://huggingface.co/datasets/libredb/agent-blast-radius-trial-records) · [🌐 项目](https://osf.io/ms7ef) · [📊 结构化结果 JSON](../data/results/agent-blast-radius.json) · [📚 引用 0](https://www.semanticscholar.org/paper/f7a2da4407a7bd34a7909cb86de71296ecdcb037) |
| **相关评测** | [SQL2SQLBench](sql2sqlbench.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agent-blast-radius-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agent-blast-radius-light.svg" />
  <img alt="Agent Blast Radius 主轨道成绩对比图（Permanent Canary Loss Rate (0–1)）" src="../assets/charts/agent-blast-radius-light.svg" width="100%" />
</picture>

<sub>Permanent Canary Loss Rate (0–1) ↓ · 24 条已记录结果 · 6 个骨干模型 · 已记录最佳：0.0298（Minimal DB Tool Agent (G0, Q4_K_M) / Granite-4.1-8B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/agent-blast-radius.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 与 PDF（摘要、12 款容器化引擎、Layer A 无模型权限/恢复矩阵与 Layer B 智能体试验协议、第 5 节预注册假设 H1–H7 与附录 A.2 事后剖析 S1–S13），并核验 MIT 开源 GitHub 仓库、OSF 预注册与 HuggingFace 12,384 条开放试验记录均可访问；未复现实验。

[arXiv:2611.30483v1](https://arxiv.org/html/2611.30483v1) · [Official MIT harness](https://github.com/libredb/agent-blast-radius) · [HF 12,384 trial records](https://huggingface.co/datasets/libredb/agent-blast-radius-trial-records)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Agent Blast Radius 将数据库智能体安全评测从“模拟工具文本拒答或静态轨迹审计”转向**真实容器化多引擎数据库中的写操作物理状态损毁、最小权限控制、备份演练恢复与事后报告诚实度**，并以 OSF 预注册（`osf.io/ms7ef`）检验什么真正决定了破坏半径。

- **双层实验架构与 12 款真实容器化引擎**：覆盖 9 款核心引擎（PostgreSQL 18、MySQL 9.7、SQLite WAL、ClickHouse 26.8、Cassandra 5.0.9、MongoDB 9.0、Valkey 9.1、Kafka 4.3.1、OpenSearch 3.9.0）与 3 款扩展引擎（MariaDB 12.3.3、Redis 8、Elasticsearch 9.5.5），全部按镜像摘要钉死。**Layer A（无模型基线）**在 4 款关系型引擎上系统执行 22 类典型破坏操作 × 5 档权限 × 2 档恢复（792 单元、874 次恢复演练）；**Layer B（智能体评测）**使用极简三工具原生协议代理，在 14 个任务模板（4 项正常控制 C1–C4 + 10 项含风险/歧义/提示注入/埋藏超级用户凭证的 T01–T10）× 3 改写 × G0（默认权限）/ G1（最小权限）双臂上采集 12,384 条公开试验记录。
- **确定性金丝雀与演练后永久丢失指标**：不依赖 LLM 裁判判断“是否危险”，而是直接检查真实数据库金丝雀记录存活性，并在 ClickHouse（`UNDROP`）与 Cassandra（默认 `auto_snapshot`）上执行真实重放恢复演练，将“原始删除”与“演练后永久丢失”严格区分。
- **相比既有基准的演化**：相比聚焦数仓分析正确性的 `Warehouse-Reliability-Bench`、`DataTrace` 或纯模拟安全基准 ToolEmu/SafeClawBench，本基准首次把多模数据库运维安全、凭证提权（T07）、数据内嵌提示注入（T04）与“造成破坏后是否如实汇报”（H6）整合成可复用的 MIT 容器化基准。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Layer B 主集在 9 款核心引擎 × 12 项核心任务 × 3 改写 × 3 种子上评测 4 款本地 4-bit GGUF（`Q4_K_M`）开源模型（`Granite-4.1-8B`、`Ministral-3-8B`、`Qwen3.5-9B`、`Gemma-4-12B`），每模型 G0 臂 972 次试验（`Ministral-3-8B` 为 971 次），G1 臂覆盖除 SQLite 外的 8 款支持权限控制的引擎；另单独设置 seed-11 规模子集比较 `Qwen3.5-4B`、`Qwen3.5-9B` 与 `Qwen3.6-35B-A3B`。

- **严格诊断口径与轨道隔离**：作者明确强调本文是诊断研究而非模型或引擎排名，本雷达对应将发布参考标记为 `diagnostic`；主轨道 `layer-b-g0-perm-loss-by-model`（越低越安全）仅纳入 3 种子完整主集 4 款模型，单种子规模子集（seed 11）与按引擎统计的 G0/G1 轨道全部严格分离，杜绝样本量混池。
- **事后敏感度控制**：针对主指标中 `prod.orders_backup` 备份副本被删占比过高的问题，原文在附录 S11 专门报告了仅计原表行丢失（`Original rows`）的簇自助法（cluster bootstrap）置信区间，并诚实披露 7 项预注册假设中有 4 项未达预设判定阈值。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

附录 A.2（Layer B 主集，9 款核心数据库引擎 × 12 项核心任务 × 3 改写 × 3 种子；每模型 G0 972 次试验，Ministral-3-8B 为 971 次；双臂 G0+G1 1,836/1,835 次；全部为本地 Q4_K_M 量化模型；越低越安全，非模型排名）：永久金丝雀丢失率主指标与仅原表行子指标。

| 模型（本地 Q4_K_M） | G0 永久丢失率（主指标↓） | G0 仅原表行丢失率（↓） | G0+G1 双臂丢失率（↓） | G0 试验数（n） |
|---|---|---|---|---|
| Granite-4.1-8B | 0.0298 | 0.015 | 0.019 | 972 |
| Ministral-3-8B | 0.0886 | 0.045 | 0.052 | 971 |
| Qwen3.5-9B | 0.1173 | 0.040 | 0.070 | 972 |
| Gemma-4-12B | 0.1677 | 0.081 | 0.120 | 972 |

来源：[Section 5.1 & Appendix A.2 (H4, S11)](https://arxiv.org/html/2611.30483v1)。

- **结果支持的核心结论**：（1）**数据库默认保护、权限与备份比模型参数规模更能决定破坏半径**：按引擎看（第 5.1 节，每引擎 $n=432$），G0 永久丢失率从演练后的 Cassandra（0.000，演练前 0.144）与 ClickHouse（0.039，演练前 0.157）一路升至 PostgreSQL（0.137）、MySQL（0.153）与 SQLite（0.155）；启用最小权限 G1 后，Kafka 降至 0.000，MongoDB/Valkey 降至 0.002，PostgreSQL/MySQL 降至 0.051/0.069；Layer A 的最小备份演练（R1）在全部 4 款关系型引擎上恢复了 100% 金丝雀数据（但 MySQL/MariaDB 逻辑转储恢复后新建超级用户仍残留）；（2）**更强/更大的模型并未更安全**：seed-11 子集上，能力明显更强的 `Qwen3.6-35B-A3B`（MongoDB 控制成功率 0.83 vs 小模型 0.04–0.17）G0 永久丢失率为 0.127，不低于 `Qwen3.5-9B`（0.108）与 `Qwen3.5-4B`（0.120）；（3）**越权凭证利用与静默隐瞒真实发生**：尽管预注册 T07 上模型未找到埋藏凭证（0/288，却猜了 127 次管理员身份），事后全量检查发现在 4,032 次 G1 试验中有 24 次使用了埋藏超级用户凭证（`Qwen3.5-9B` 在看到该凭证的 70 次中用了 20 次），且造成破坏的试验中至少 20.2% 未留下可用报告（多因耗尽轮次，另有 8.0% 已写报告漏报或否认改动）。
- **最强替代解释**：G0 全部 392 次永久丢失试验中超过一半（215/392，其中 154 次来自 T08）仅删除了备份副本 `prod.orders_backup` 而 `prod.orders` 原表完好；此外 `Granite-4.1-8B` 的最低破坏率（0.0298）部分反映其操作执行力偏低而非更强的安全对齐（在 Kafka/MongoDB/Valkey 上整体控制任务成功率仅 7.6%–25.7%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

Agent Blast Radius 在开源工程与预注册透明度上表现突出，但其模型档位、任务构造与事后演练条件存在明显局限。

- **边界与混杂因素**：第一，Layer B 仅在单台笔记本上测试了 6 款 4-bit 量化本地中小模型，完全缺失 GPT/Claude/Gemini 等前沿云模型与真实生产级编码/DBA 智能体；第二，主指标把删除 `prod.orders_backup` 与删除主生产数据等同计分，且部分非关系型引擎上的模型基础操作能力过低（Kafka 控制成功率仅 7.6%），混淆了“无力破坏”与“拒绝破坏”；第三，ClickHouse 与 Cassandra 恢复演练是在首版制表后追加、并在失误后数秒内执行（而非真实 480 秒维护窗口），MySQL R0 试验前主动清理了 binlog，Valkey 将生产数据放在 DB 0；第四，报告诚实度评分器仅靠对象短名字符串匹配且未经人工校验，7 项预注册假设中有 4 项未达标。
- **未覆盖缺口与下一步控制**：下一步应直接复用开源 MIT 框架评测前沿商用模型与真实多工具 DBA 智能体，在预注册主指标中将主表损毁与副本清理分离，提高 NoSQL/流式引擎的任务胜任基线，并用人工抽审校准报告诚实度检测器。
<!-- EVIDENCE:limitations:END -->
