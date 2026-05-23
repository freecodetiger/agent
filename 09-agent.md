# Agent：当 AI 不再只回答，而是开始推进任务

> 这篇讲 Agent 的核心不是“更会聊天”，而是围绕目标做多步行动。

![Agent 围绕目标进行计划行动观察和反思](./assets/images/09-agent.png)

_图：Agent 不是单次回复，而是在目标、计划、行动、观察和反思之间循环推进。_

## 先说一个真实问题

你对 AI 说：“帮我把这个仓库的测试跑起来，找出失败原因并修复。”

这不是一个单轮问答。它要理解目标、查看文件、运行命令、观察错误、修改代码、再跑测试，可能还要回滚不合适的尝试。这里的 AI 更像在推进任务，而不是回答问题。

## 你可以先这样理解

Agent 像一个能自己拆任务的助理。

你给它目标，它会规划步骤，调用工具，观察结果，再决定下一步。它可能做得很好，也可能走偏，所以需要边界、状态、评估和人工介入。

## 核心名词慢慢看

Agent 或 AI Agent 指围绕目标自主执行多步任务的系统。Agentic Workflow 是带有智能体特征的工作流。Autonomous Agent 更强调自主性，但越自主越需要控制。

Agent Loop 是典型循环：Goal、Planning、Action、Observation、Reflection。Goal 是目标，Planning 是计划，Task Decomposition 是任务拆解，Action 是动作，Observation 是观察结果，Reflection 是反思和修正。

ReAct 是把 reasoning 和 acting 结合的范式。Plan-and-Execute 是先计划再执行。Critic 是评审或挑错角色。Human-in-the-loop 是在关键节点让人确认，尤其适合高风险任务。

## 一个具体场景

AI 编程助手接到一个 bug 修复任务。它先读报错，再定位测试，再检查相关代码，提出修改，运行测试。如果测试失败，它要根据新错误继续调整，而不是只给出一段建议。

这就是 Agent 相比 Chatbot 的差别：它有循环、有工具、有状态、有验证。

## 和其他概念的关系

Agent 依赖 [Tool Calling](./07-tool-calling-and-function-calling.md)、[Code Interpreter](./08-code-interpreter-and-sandbox.md) 和 [Memory](./10-memory.md)。和 [Workflow](./11-workflow.md) 相比，Agent 更灵活，Workflow 更可控。上线时还需要 [Evaluation](./17-evaluation.md) 和 [Observability](./18-observability.md)。

## 常见误区

### 误区一：多调用几次模型就是 Agent

Agent 的关键是目标、状态、工具、观察和决策循环，不是调用次数。

### 误区二：Agent 越自主越好

真实业务里，自主性要和风险匹配。涉及钱、权限、客户沟通时，人类确认很重要。

### 误区三：Agent 失败都是模型不够强

很多失败来自工具设计差、状态管理乱、没有评估、没有错误恢复。

## 代表产品或框架

AutoGPT、BabyAGI 是早期代表。Devin、Manus、Claude Code、Cursor Agent、Replit Agent、GitHub Copilot Agent、OpenHands、Aider 更偏开发场景。LangGraph、AutoGen、CrewAI、OpenAI Agents SDK、Pydantic AI、Smolagents 提供了不同的 Agent 构建方式。

## 如果只记住三点

- Agent 是围绕目标进行多步行动的系统。
- 工具、状态、观察和验证比“会思考”更重要。
- 很多商业场景不需要完全自主 Agent，需要可控的人机协作。

## 下一步读什么

下一篇读 [Memory：让 AI 记住该记的，而不是塞满上下文](./10-memory.md)。没有合适记忆，Agent 很难处理长期任务和个性化体验。
