# ChemCLIR-Bench：区分化学专利的同语与跨语检索

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-19` · [原始来源](https://arxiv.org/abs/2609.23231)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](chemclir-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

官方HTML正文第1–5节及附录A.1–A.4全部阅读；HTML漏掉的S.5–S.9提示正文已从同版PDF补齐，图2–3经渲染核验。未复现或独立审查专利语言版本等价性。

[arXiv v1, 2026-09-19](https://arxiv.org/pdf/2609.23231v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

相较MIRACL的各语言内检索和ChemTEB的英文领域表示，这里用同一专利的语言版本控制目标身份，单独测跨语路线与候选深度。它是平行文档诊断，尚非完整专利查新或最终科研问答。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

把来源专利的各语言版本设为相关文档，检验同语与跨语召回。Google Patents为23787份标题/摘要语言版本、524查询，EPO为11315份标题/摘要/首条权利要求版本、198查询。五种查询语言中，EPO只覆盖英德法三种；Google数据中文原无覆盖，另用GPT-5.5翻译400份。gpt-5-mini每文档生成三问，Sonnet4.6依支持性和技术/概念查询质量选最好。查询可用已有语言、缺失语言或全语言生成，因此部分无同语金标。标签只认源专利版本，不是所有主题相关专利的穷尽标注。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

八个小于10亿参数的嵌入模型，未完整列精确检查点、输入前缀、最大长度和近邻索引参数。R@10分别在有同语/跨语金标的查询上计算，并先语言内再语言间平均；Google同语261查询与跨语524查询不能直接当完全配对。配对检验用Google261+EPO198双金标题。深度指标合并这459题：找首个同语、首个跨语及两者较深秩的80百分位，超过1000右删失；±是2000次bootstrap标准误而非95%区间。XRC为相同覆盖率下跨语/同语深度比，RRC@K为前K有至少一跨语金标的比例，ARI为前K缺口中前1000仍缺失的占比。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同语强不代表跨语强

0–1语言宏平均；Google同语261、跨语524查询，EPO198双金标题；相关对象为源专利语言版本。不同路由分母须保留，不能把差值直接当同题效应。

| 模型 | Google同语R@10 | Google跨语R@10 | EPO同语R@10 | EPO跨语R@10 |
|---|---|---|---|---|
| embeddinggemma | 0.74 | 0.54 | 0.7 | 0.52 |
| bge-m3 | 0.64 | 0.47 | 0.71 | 0.47 |
| e5-large-instruct | 0.73 | 0.09 | 0.63 | 0.12 |

事实来源：表 2 · [论文](https://arxiv.org/pdf/2609.23231v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

embeddinggemma跨语R@10为Google0.54/EPO0.52；e5-large-instruct同语接近前列却跨语0.09/0.12，说明不能用同语榜单代替跨语验证。但“前1000找不到”的7%仅是固定截断下重排救不回，不证明永久不可检索或唯一病因是对齐。扩大首阶段深度、翻译查询、混合检索和核验版本等价性都可能改变这一余量，不能把alignment-only当作已识别因果机制。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

来源版本并非逐权利要求保证等价，Google语言标签不保证母语原作，也未使用Google机器翻译研究表；仅中文400篇是作者新增翻译。40篇中文审查仅34篇接受，不能称翻译全通过。97例评分几乎全在高质量区，96.9%一致/AC1=0.97不证明能识别差题，且只有一位人工评分者。深度比不是实际阅读时间、token或成本，没运行真实重排器。建议先公布准确配置与语言/专利族分母，再做同族等价核验、配对同内容查询、翻译/稀疏/混合对照和更深候选曲线。

人工审查正文106例/8.40均分，图S.2为106例/8.33，一致性及局限写97例，队列差异未说明。每指标五语言平均的概括不适用于仅72英/58德/68法查询的EPO。EPO正文11315个专利各三语与表1单语言文档单位混淆，本文不乘三。e5因跨语<0.10剔除但EPO为0.12，排除规则所用聚合范围不明。所谓对齐不可救余量实际只表示前1000漏检。
<!-- EVIDENCE:limitations:END -->

相关基准：[beir](beir.md) · [ontologybench](ontologybench.md) · [commercial-tax](commercial-tax.md)
