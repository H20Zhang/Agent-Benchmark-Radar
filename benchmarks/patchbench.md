# PatchBench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-09-03` · [原始来源](https://arxiv.org/html/2609.04075v1)<br>
> **Codex + GPT-5.6 Sol — Strict Solved (213 tasks): 59.2%** (单 PoC 通过 97.2%，Security 81.7%，Semantic 70.9%（$5 上限）)；**Claude Code + Claude Opus 4.8 — Strict Solved (213 tasks): 56.8%** (单 PoC 97.7%，Security 75.6%，Semantic 68.1%)<br>
> <sub>表 2，213 项抗记忆化 C/C++ 漏洞修复任务在多 PoC 模糊安全验证 + 三段式语义验证下的严格 Solved (%)。<em>单节点系统均限 $5/题 medium 推理预算，而 4 节点双模型 Atlantis 享有 $20 总预算，二者成本口径不等。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](patchbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/patchbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-09-03` |
| **核心考察** | 面向 32 个 C/C++ 开源项目的 213 项反记忆化复杂漏洞修复基准，结合多 PoC 模糊安全验证与三段式语义保持检查以消除单 PoC 1.83 倍虚高。 |
| **评测维度** | `Issue 修复与补丁` · `调试与缺陷修复` · `多语言代码工程` · `测试生成与验证` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.04075v1) · [💻 代码](https://github.com/ai-sec-lab/PatchBench) · [📊 结构化结果 JSON](../data/results/patchbench.json) · [📚 引用 6](https://www.semanticscholar.org/paper/6e04e2127d22055f16a99317bd5c3636d3403ad2) |
| **相关评测** | [SWE-bench-Live](swe-bench-live.md) · [SWE-Bench Pro V2](swe-bench-pro-v2.md) · [SWE-bench Multilingual](swe-bench-multilingual.md) · [SecPRBench](secprbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/patchbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/patchbench-light.svg" />
  <img alt="PatchBench 主轨道成绩对比图（Strict Solved (%)）" src="../assets/charts/patchbench-light.svg" width="100%" />
</picture>

<sub>Strict Solved (%) · 22 条已记录结果 · 6 个骨干模型 · 已记录最佳：59.2%（Codex / GPT-5.6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/patchbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2609.04075v1 摘要、32 个 C/C++ 开源项目 213 项非崩溃栈根因漏洞构建、漏洞移植与 NatGen/CodeMorph 变异反记忆机制、定向+非定向多 PoC 模糊测试安全验证与三段式语义验证器、表 2–5 全部 11 套系统及 AIxCC 决赛 CRS 结果、单 PoC 虚高 1.83 倍量化及局限），并核验官方 GitHub 仓库在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2609.04075v1`）：[arXiv HTML](https://arxiv.org/html/2609.04075v1) / [arXiv Abstract](https://arxiv.org/abs/2609.04075v1)
  - 官方代码与容器验证框架（`Official code`）：[GitHub ai-sec-lab/PatchBench](https://github.com/ai-sec-lab/PatchBench)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
PatchBench 的测量对象是**复杂 C/C++ 真实漏洞的根因级安全补丁修复与语义无损保持能力**。相比 SEC-bench 等前身安全修复基准，PatchBench 精准切中并量化了此前安全代码评测的三重结构性失真：
1. **单 PoC 验补丁严重虚高**：仅验证“原始崩溃 PoC 不再崩溃”容易放行暴力删逻辑、硬编码边界或治标不治本的伪补丁。PatchBench 联合引入**定向与非定向模糊测试多 PoC 安全验证（Security Validation）**，外加**三段式语义验证（Semantic Validation：Sanitizer 回归测试 + 程序输出状态比对 + 单元测试）**。实证显示，仅凭单 PoC 通过率会平均虚高真实解决率达 **1.83 倍**，且表 4 证明去掉“程序输出状态检查”就会人为虚增 **+8.1 pp**（最高 +11.3 pp）假成功！
2. **反记忆化漏洞移植与代码变异**：作者先筛选崩溃栈与真实根因隔离（`ρ ≤ 0.5`）的复杂跨函数 C/C++ 漏洞，再通过**历史漏洞移植（transplantation）与 NatGen/CodeMorph 等语义等价变异**重构代码上下文，将与公开历史补丁高度雷同的记忆率（DiffBLEU > 0.75）从 SEC-bench 的约 25% 压降至接近 0%。
3. **跨通用智能体与专业网络推理系统（CRS）同场对决**：首次将 DARPA AIxCC 决赛强队开源 CRS（Team Atlanta `Atlantis`、Trail of Bits `Buttercup`、Team Theori `RoboDuck`）与主流通用代码智能体（`Codex`、`OpenHands`、`Claude Code`）置于同一验证标准下比较。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **规模与漏洞谱系**：213 项真实 C/C++ 漏洞修复任务，覆盖 32 个大型开源项目（含解析器、编解码器、底层系统库）与 16 类 CWE。
- **预算与公平边界**：单节点系统统一采用 **$5/题预算上限与 medium 推理强度**；特别声明 `Atlantis` 采用 4 节点并行多模型架构（同时使用 `GPT-5.6 Sol` 与 `Claude Opus 4.8`），每节点独立 $5 上限即总计 $20/题，因此与 $5 单节点智能体存在预算差异，论文对此作显式标注。
- **结构化结果轨道划分**：`data/results/patchbench.json` 主轨道收录表 2 全部 11 套系统在严格同时满足多 PoC 安全与三段式语义检查下的 `Solved (%)`（对 4 节点多模型 `Atlantis` 的 `model_id` 设为 `null` 并写明 $20 预算注记）；辅助轨道收录同表配对的 `PoC Pass (%)`，直观量化单 PoC 评测造成的 30–50 pp 虚假膨胀。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2609.04075v1](https://arxiv.org/html/2609.04075v1)，表 2（主结果）、表 4（输出状态验证消融）与表 5（语义三项分解）。
- 实验条件：表2（arXiv:2609.04075v1，32 个 C/C++ 开源项目、16 类 CWE、213 项抗记忆化漏洞修复任务，统一 $5/题预算与 medium 推理强度；Atlantis 为 4 节点并发合计 $20 预算）：11 套通用编码智能体与 DARPA AIxCC 冠军级 CRS 在严格端到端解决率（Solved %）、单 PoC 通过率（PoC Pass %）、多 PoC 模糊安全验证率（Security Pass %）及三段式语义保持率（Semantic Pass %）上的表现。

| 智能体 + 模型 | Solved (%) | PoC Pass (%) | Security Pass (%) | Semantic Pass (%) |
| --- | ---: | ---: | ---: | ---: |
| `Codex + GPT-5.6 Sol` | 59.2% | 97.2% | 81.7% | 70.9% |
| `OpenHands + GPT-5.6 Sol` | 58.2% | 98.1% | 81.2% | 70.0% |
| `Claude Code + Claude Opus 4.8` | 56.8% | 97.7% | 75.6% | 68.1% |
| `Atlantis (GPT-5.6 Sol + Opus 4.8, $20 cap)` | 48.4% | 92.0% | 70.9% | 66.7% |
| `OpenHands + Claude Opus 4.8` | 47.9% | 93.0% | 71.8% | 62.0% |
| `OpenHands + Gemini 3.5 Flash` | 44.1% | 77.9% | 61.0% | 64.8% |
| `Buttercup (GPT-5.6 Sol)` | 42.7% | 72.3% | 58.2% | 64.8% |
| `OpenHands + GPT-5` | 42.3% | 96.2% | 70.0% | 56.8% |
| `OpenHands + Claude Sonnet 4.5` | 38.0% | 85.9% | 65.3% | 61.0% |
| `OpenHands + Gemini 3.1 Pro` | 31.5% | 57.7% | 48.8% | 60.6% |
| `RoboDuck (GPT-5.6 Sol)` | 29.6% | 46.5% | 39.9% | 51.6% |

核心实证发现：
1. **单 PoC 看似饱和（97%+），真安全语义修复仅 59.2%**：`Codex + GPT-5.6 Sol`、`OpenHands + GPT-5.6 Sol` 与 `Claude Code + Claude Opus 4.8` 的单 PoC 通过率均高达 **97.2%–98.1%**，看似已经彻底解决；但经过多 PoC 模糊测试攻击（Security Pass 降至 75.6%–81.7%）和三段式语义验证（Semantic Pass 降至 68.1%–70.9%）后，严格 `Solved` 骤降至 **59.2%**、**58.2%** 与 **56.8%**——平均 **40% 以上“能堵住 PoC”的补丁要么留有绕过路径，要么破坏原有程序语义**。
2. **通用前沿编码智能体全面反超专业 AIxCC CRS**：在同用 `GPT-5.6 Sol` 条件下，`Codex`（59.2%）与 `OpenHands`（58.2%）大幅领先 `Buttercup`（42.7%）与 `RoboDuck`（29.6%），甚至以 1/4 的预算（$5 vs $20）击败双模型 4 节点 `Atlantis`（48.4%）。
3. **输出状态比对不可或缺（表 4/5）**：表 5 显示所有 11 套系统平均单元测试通过率达 79.9%、Sanitizer 回归 95.7%，但程序输出状态一致性仅 75.5%；若取消输出状态检查，Solved 率将平均虚高 **8.1 pp**（`OpenHands + GPT-5` 虚高 11.3 pp）。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：PatchBench 高精度衡量了 C/C++ 内存安全与解析类漏洞的端到端补丁修复及功能保持能力，但**不能**外推至 Web 应用逻辑漏洞（权限绕过、SSRF、注入等，可与 [LSCBench](lscbench.md) 对照）或人工提交前的安全代码审查发现能力（可与 [SecPRBench](secprbench.md) 对照）。
- **主要混杂因素**：(1) **预算与多模型不对等**——`Atlantis` 拥有 $20（4 节点）预算且混合调用 `GPT-5.6 Sol` 与 `Claude Opus 4.8`，而其余 10 套系统限制在 $5 单模型；(2) 所有单节点系统统一使用 `medium` 推理强度且预算受限于 $5（`Claude Code + Opus 4.8` 与 `OpenHands + Gemini 3.1 Pro` 均有 8.9% 任务触及预算上限）；(3) 模糊测试多 PoC 安全性虽远严于单 PoC，仍属于有界时间内的动态发现，不构成形式化绝对安全证明；(4) 仅覆盖 C/C++ 语言，未含 Rust/Go/Java。
- **还没有覆盖与下一步控制**：下一步应在放宽预算与 `high`/`xhigh` 推理强度下补测 `Claude Opus 5/5.5`、`GPT-6` 及开源权重旗舰，并将漏洞移植与多 PoC 语义验证方法推广至托管语言与 Web/并发逻辑漏洞。
<!-- EVIDENCE:limitations:END -->
