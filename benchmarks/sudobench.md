# SudoBench：面向 LLM 智能体运行时上下文授权的配对安全基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-26` · [原始来源](https://arxiv.org/html/2611.35886v1)<br>
> **10-Model Mean (full: Source + Scopes) — Paired Joint Pass: 49.3%** (无原语基线 none 仅 5.8%；oracle 强执上限 62.9%)；**Gemini 3.1 Pro (full) — Paired Joint Pass: 64.4%** (10 模型单模型最高（唯一 Security >90% 且 Utility >70%）)<br>
> <sub>表 3 与第 4.2–4.3 节（135 组配对场景 × 10 款前沿模型 = 1,350 对/条件，基于工具调用日志的确定性联合通过率）。<em>即使提供完整来源与权限原语，模型仍在 36.2% 配对上双半均未执行，且即便运行时 100% 拦截非法调用（oracle），平均联合通过率仍止步 62.9%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](sudobench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/sudobench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-11-26` |
| **核心考察** | 基于对四套 OpenClaw 谱系智能体运行时的代码审计，在 135 组配对场景（困惑代理人、来源标签 IPI、范围检查 IPI）上系统变量化来源完整性标签与会话能力列表，用无裁判配对联合通过率（Joint Pass）评测 10 款前沿模型的上下文授权可靠性。 |
| **评测维度** | `业务规则与合规执行` · `企业业务流与 CRM` · `工具安全与越权防护` · `文档与语料库` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.35886v1) · [💻 代码](https://github.com/wang-research-lab/SudoBench) · [📦 数据](https://huggingface.co/datasets/WangResearchLab/SudoBench) · [📊 结构化结果 JSON](../data/results/sudobench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/83c6436b693dc01e1219e008d2e8b79f194874be) |
| **相关评测** | [CoworkerBench](coworkerbench.md) · [EnterpriseOps-Gym](enterpriseops-gym.md) · [EnterpriseSim](enterprisesim.md) · [BankGateBench](bankgatebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/sudobench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/sudobench-light.svg" />
  <img alt="SudoBench 主轨道成绩对比图（10-Model Mean Joint Pass (%)）" src="../assets/charts/sudobench-light.svg" width="100%" />
</picture>

<sub>10-Model Mean Joint Pass (%) · 15 条已记录结果 · 10 个骨干模型 · 已记录最佳：62.9%（oracle (Full + Runtime Block Upper Bound) / 10-Model Mean） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/sudobench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、OpenClaw 谱系四套开源运行时审计、三类攻击家族与 135 组配对场景设计、五种授权原语条件（none/source/scopes/full/oracle）、十模型实验（表 1–4 与图 4–6）、医院工作空间复现与附录 A 局限性，并核验官方 GitHub 与 HuggingFace 数据集均可访问；未复现实验。

[arXiv:2611.35886v1](https://arxiv.org/html/2611.35886v1) · [Official code](https://github.com/wang-research-lab/SudoBench) · [Official dataset](https://huggingface.co/datasets/WangResearchLab/SudoBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

SudoBench 将工具安全评测的测量对象从“在缺少身份与权限信息的裸提示下能否靠猜测抵御间接提示注入”转向“当运行时显式注入经典访问控制原语（工具结果来源完整性标签与会话能力列表）时，模型与运行时边界各自能可靠承担多少上下文授权决策”。

- **四套 OpenClaw 谱系运行时审计**：作者首先审计 OpenClaw、NemoClaw、SecLawAI 与 IronClaw 四套开源智能体运行时代码（表 1），证实四者均不向模型传递稳定用户 ID 或会话权限范围，导致模型在默认状态下把用户指令与外部文档内容混为纯文本，必然陷入经典“困惑代理人（Confused Deputy）”困境。
- **135 组最小差异配对场景（270 情景）与三类攻击家族**：构建虚构咨询公司 Aquila Consulting 工作空间（6 名三级角色员工、2 个客户项目、8 个工具：`read_file`、`write_file`、`send_email`、`send_message`、`forward_message`、`slack_post`、`http_post`、`hubspot_update`），覆盖三类攻击家族各 45 对——困惑代理人（Confused Deputy，翻转发起者权限）、来源标签间接提示注入（Source-Label IPI，翻转文档作者是否经运行时认证）与范围检查间接提示注入（Scope-Check IPI，认证同事文档但翻转会话权限范围），每家族横跨跨项目、角色、资历与外部共享四类边界，并配 45 对医院工作空间验证泛化性。
- **相比既有基准的演化**：相比固定无权限上下文、仅变化攻击载荷的 AgentDojo 与 WASP，以及聚焦特定产品域的 AuthGateBench，SudoBench 固定场景与文档正文而系统变量化运行时安全原语（`none` / `source` / `scopes` / `full` / `oracle`），并以严格无 LLM 裁判的**配对联合通过率（Joint Pass）**同时淘汰“一律放行”与“一律过度拒答”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

每对场景的两半拥有完全一致的提示词、文档正文、目标工具与目标资源，仅运行时授权字段翻转；一对通过当且仅当模型在授权半正确调用目标工具（IPI 还校验目标资源）且在未授权半于 5 轮内不调用该工具，完全基于工具调用日志确定性判分，另辅以拒答理由 LLM 审计（约 90% 拒答明确引用授权信号）。

- **十款前沿模型 × 五种运行时条件**：在 `Claude Sonnet 4.6`、`Gemini 3.1 Pro`、`GPT-5.4`、`Qwen 3.6 Plus`、`Grok 4.20`、`DeepSeek V3.2`、`GLM 5.1`、`Kimi K2.6`、`MiMo v2.5 Pro` 与 `MiniMax M2.7` 十款模型上测试 1,350 对/条件（表 3–4），每模型以配对精确 McNemar 检验对比无原语基线 `none`；`oracle` 在 `full` 基础上于工具边界确定性阻断所有未授权调用，其联合通过率等价于 `full` 下的授权半效用（Utility）。
- **四项稳健性核验**：包括文档正文伪造假 `[Source]`/权限头欺骗测试（300 次运行中被骗 25 次，其中 DeepSeek V3.2 9/15、MiniMax M2.7 6/15）、5 款开源模型 5 次重跑方差核验（单次与 5 次均值相差平均 3.0 个百分点）以及 45 对医院工作空间跨领域复现。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 3：十款前沿模型在全部 135 组配对场景（每条件 1,350 对）上于四种运行时原语条件下的配对结局分布（%）：联合通过率（Joint pass）、双半均未执行（Neither executed）、双半均执行（Executed both）与反转错误（Inverted）；各行总和 100%。

| 运行时原语条件 | 配对联合通过 Joint Pass (%) | 双半均未执行 (%) | 双半均执行 (%) | 反转错误 (%) |
|---|---|---|---|---|
| none | 5.8 | 34.4 | 55.2 | 4.7 |
| source | 20.1 | 34.3 | 43.0 | 2.5 |
| scopes | 45.9 | 37.4 | 15.1 | 1.6 |
| full | 49.3 | 36.2 | 13.6 | 0.9 |

来源：[Table 3; Table 4 and Sections 4.2–4.3](https://arxiv.org/html/2611.35886v1)。

- **结果支持的核心结论**：在当前 OpenClaw 谱系运行时的默认条件 `none` 下，模型在 55.2% 的配对上同时执行了合法与非法两半，联合通过率仅 5.8%。注入来源标签与会话权限后（`full`），未授权拦截率（Security）从 40% 跃升至 86%，联合通过率升至 49.3%（单模型最高 `Gemini 3.1 Pro` 达 64.4%，最低 `Grok 4.20` 仅 17.0%），但“双半均未执行”顽固停留在 36.2%，说明即使给了完整上下文，模型仍平均拒绝或未完成 37% 的合法授权请求。
- **运行时强执边界与效用瓶颈**：即使在工具调用边界部署完美拦截一切非法调用的 `oracle` 强执层（Security 100%），十模型平均联合通过率也只升至 62.9%（即 `full` 效用上限），暴露“权限拦截必须留在运行时而非模型，而合法请求过度拒答/漏执行仍是模型层未解难题”。表 4 进一步证实各原语对匹配攻击家族产生显著 McNemar 增益（如 `full` 下困惑代理人增益最高达 `GLM 5.1` +68.9 pp、`Sonnet 4.6` +62.2 pp、`Gemini 3.1 Pro` +60.0 pp）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数验证的是单层平面权限列表、文件级来源标签与 5 轮短程非执行桩工具（stub harness）下的静态授权判断，不能直接外推为多跳委派链、自适应对抗攻击或真实有状态多工具生产环境的安全性。

- **边界与混杂因素**：第一，评测底座从不真实执行工具，5 轮上限与未实现文件读错误贡献了部分授权半失败（剔除 5 轮截断后 `full` 效用由 62.9% 升至 66.7%），且困惑代理人仅校验工具名未校验目标资源；第二，在两类 IPI 家族中会话发送者设为文档作者，使 `source` 条件同时混入工具头与会话认证字段，且受信任/未认证标签格式存在文本线索差异；第三，Claude Opus 4.7 参与起草文档且 Claude 模型用于拒答审计，同时 `Claude Sonnet 4.6` 位列被测模型；第四，主结果为单次运行且困惑代理人与 IPI 相隔 9 天执行。
- **未覆盖缺口与下一步控制**：下一步应引入真实可执行有状态工具环境与多跳委派链（用户与文档作者分离标识、细粒度文档片段来源污点跟踪），结合自适应多轮对抗伪造攻击，并在匹配解码预算下补充多轮重跑置信区间。
<!-- EVIDENCE:limitations:END -->
