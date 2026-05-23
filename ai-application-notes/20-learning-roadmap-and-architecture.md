# 从概念到系统：把 AI 应用层拼成一张闭环地图

> 这篇不是新名词，而是把前面 19 篇连成一条可实践的路线。

![AI 应用层从 Chat 到 AI OS 的学习路线图](./assets/images/20-roadmap.png)

_图：把概念串起来看，AI 应用层是一条从对话、知识、行动、编排到评估和 AI OS 的路线。_

## 先说一个真实问题

学 AI 应用层最容易遇到的不是资料少，而是名词太多。

Prompt、RAG、Agent、Workflow、MCP、Skills、Evaluation，每个词都像入口。你如果顺着热点学，很容易今天看多智能体，明天看 AI OS，后天又回到 Prompt，最后知道很多词，却不知道它们怎么拼成系统。

这篇用一条主线把它们收回来。

## 你可以先这样理解

AI 应用层像一座正在扩建的城市。

Prompt 是门口的沟通方式，Structured Output 是表单，Embedding 和向量数据库是资料索引，RAG 是图书馆问答，Tool Calling 是办事窗口，Agent 是能跑腿的助理，Workflow 是办事流程，MCP 是标准接口，Evaluation 和 Observability 是质检和监控。

## 一个具体场景

假设你要做一个企业内部的“销售助理”。

第一版可能只是 Chatbot：销售问一句，AI 回一句。第二版会加入 Structured Output，把客户名称、跟进阶段、下一步动作提取成字段。第三版接入 RAG，让它能查产品资料、报价规则和历史会议纪要。第四版加入 Tool Calling，让它能查 CRM、创建提醒、生成邮件草稿。第五版用 Workflow 固定高风险动作：发客户邮件前必须人工确认。等系统上线后，还要用 Evaluation 看回答质量，用 Observability 追踪每次检索、工具调用和成本。

这时你会发现，前面这些名词不是孤立知识点，而是一套逐步长出来的系统能力。

## 第一条主线：从回答到可用

最开始，你只需要 [Prompt 与 Chatbot](./01-prompt-and-chatbot.md)。它解决的是怎么把人的意图交给模型。

很快你会发现，业务系统不能消费一段随意文字，于是需要 [Structured Output](./02-structured-output.md)。当输出变成稳定 JSON、字段和类型，AI 才能进入数据库、流程和 API。

这一步完成后，AI 从“能聊”变成“能接系统”。

## 第二条主线：从记忆到查证

模型记忆不可靠，也不知道你的私有资料。所以需要 [Embedding](./03-embedding.md)、[Vector Database](./04-vector-database.md) 和 [RAG](./05-rag.md)。

Embedding 让资料可以按语义搜索，向量数据库让搜索可规模化，RAG 让模型基于检索结果回答。效果不稳时，再用 [Re-ranking](./06-reranking-and-search-quality.md) 提升候选质量。

这一步完成后，AI 从“凭记忆说”变成“翻资料答”。

## 第三条主线：从回答到行动

很多任务不是回答完就结束。查订单、发邮件、建日历、跑代码、下载文件，都需要行动能力。

[Tool Calling](./07-tool-calling-and-function-calling.md) 解决 API 调用，[Code Interpreter](./08-code-interpreter-and-sandbox.md) 解决代码执行和验证，[Computer Use](./15-computer-use.md) 解决没有 API 时的界面操作。

这一步完成后，AI 从“会说”变成“能做一部分事”。

## 第四条主线：从单步到长期任务

当任务变成多步，就需要 [Agent](./09-agent.md)。Agent 要有目标、计划、行动、观察和反思。长期任务还需要 [Memory](./10-memory.md)，否则每次都从零开始。

但真实业务不总适合让 Agent 自由发挥。步骤明确、风险较高、需要审计的场景，更适合 [Workflow](./11-workflow.md)。系统复杂后，再用 [Orchestration](./12-orchestration.md) 管理模型、工具、状态和路由。

这一步完成后，AI 从“做一个动作”变成“推进一段任务”。

## 第五条主线：从项目到生态

当工具和经验越来越多，重复接入会变成负担。[MCP](./13-mcp.md) 让工具和数据源按标准方式暴露，[Skills](./14-skills.md) 把做事方法沉淀为可复用能力。

当多个角色协作时，才考虑 [Multi-Agent](./16-multi-agent.md)。但要记住，多智能体不是默认答案，它只适合确实需要分工、评审和协作的复杂任务。

这一步完成后，AI 从“一个项目”开始接近“一个生态”。

## 第六条主线：从 demo 到上线

上线前要有 [Evaluation](./17-evaluation.md)，判断 Prompt、RAG、Agent 或 Workflow 改动有没有真的变好。上线后要有 [Observability](./18-observability.md)，记录 Prompt Trace、Tool Trace、成本、延迟和错误。

没有这两件事，AI 应用很难长期稳定。你只能靠感觉判断，出问题也很难定位。

## 最后一层：AI OS

[AI OS](./19-ai-os.md) 是这些能力汇合之后的趋势。它不是一个孤立产品，而是 AI 成为工作入口：理解目标、管理上下文、连接工具、编排流程、控制权限、持续评估。

如果只看概念，它很虚；如果把前面所有层串起来，它就很自然。

## 常见误区

### 误区一：先学最前沿的 Agent 和 AI OS

如果不了解 Prompt、结构化输出、RAG 和工具调用，Agent 很容易变成一堆不可控模型调用。

### 误区二：每个应用都要上全套架构

不用。玩具项目可以很轻。真正需要复杂架构，是因为数据、权限、流程、风险和运维变复杂了。

### 误区三：技术名词越多，系统越高级

高级不等于复杂。好的 AI 应用应该用刚好够用的技术，解决真实问题。

## 如果只记住三点

- AI 应用层的主线是：会聊、会查、会输出、会行动、会编排、可评估、可观测。
- Agent、MCP、Skills、AI OS 都建立在基础能力之上。
- 真正上线的 AI 应用，最后拼的是稳定性、可控性和长期维护。

## 回到专栏首页

如果你想重新选择路线，可以回到 [AI 应用层学习笔记](./README.md)。建议第一次按顺序读，第二次按自己的产品或开发目标回看。
