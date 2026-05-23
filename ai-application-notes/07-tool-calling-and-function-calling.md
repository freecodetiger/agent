# Tool Calling：给大模型一双能做事的手

> 这篇讲模型如何从“回答问题”走向“请求外部工具完成动作”。

![Tool Calling 让模型通过 Schema 调用外部工具](./assets/images/07-tool-calling.png)

_图：模型并不直接拥有外部能力，它通过工具描述、参数和结果来请求系统执行动作。_

## 先说一个真实问题

用户问：“帮我查一下这个客户最近三笔订单，如果有逾期发货就发邮件提醒销售。”

只靠模型回答不够。它需要查数据库、判断订单状态、生成邮件内容，甚至调用邮件系统。模型本身不会真的打开你的 CRM，也不会天然知道订单数据。它需要工具。

## 你可以先这样理解

Tool Calling 像给模型开通一组受控权限。

以前它只能坐在工位上说话。现在它可以申请调用“查订单”“发邮件”“搜网页”“创建日历”这些工具。但每个工具怎么用、需要什么参数、返回什么结果，都要提前说明。

## 核心名词慢慢看

Tool Calling、Function Calling 和 Tool Use 指的是模型根据任务选择外部工具并生成调用参数。Tool Schema 或 Function Schema 描述工具名称、用途、参数结构和类型。Arguments 是模型传给工具的参数。

API Calling 是工具背后真正调用外部系统。Tool Selection 是模型选择哪个工具。Tool Invocation 是发起调用。Tool Result 是工具返回结果，通常会再交给模型继续判断或生成回复。

Planner 更像决定“下一步做什么”，Executor 更像真正执行动作。复杂 Agent 里，这两个角色可能拆开，也可能由同一个模型和运行时共同完成。

## 一个具体场景

AI 销售助手收到一句话：“把上周没跟进的高意向线索整理出来，明早 9 点提醒我。”

它可能先调用 CRM 查询线索，再用结构化规则筛选“高意向”，然后调用日历工具创建提醒。模型不是自己拥有这些数据，而是通过工具请求系统执行。

## 和其他概念的关系

Tool Calling 需要 [Structured Output](./02-structured-output.md) 保证参数稳定。它是 [Agent](./09-agent.md)、[Workflow](./11-workflow.md) 和 [MCP](./13-mcp.md) 的基础。和 [Computer Use](./15-computer-use.md) 相比，它更偏 API，Computer Use 更偏操作界面。

## 常见误区

### 误区一：Tool Calling 等于模型真的会操作软件

不是。模型生成调用请求，真正执行的是你的程序、API 或运行时。

### 误区二：工具越多越智能

工具多会增加选择难度和安全风险。好的工具集应该边界清楚、参数简单、结果可验证。

### 误区三：让模型自己决定一切最省事

涉及付款、删数据、发邮件等高风险动作时，通常需要权限、审批、预览和审计。

## 代表产品或框架

OpenAI Function Calling、OpenAI Responses API、Claude Tool Use、Gemini Function Calling、LangChain Tools、LlamaIndex Tools、Semantic Kernel Plugins、Vercel AI SDK Tools、Composio、Zapier AI Actions 都提供了不同层次的工具接入方式。

## 如果只记住三点

- Tool Calling 让模型能请求外部动作，但动作由系统执行。
- Tool Schema 和 Arguments 决定调用是否稳定。
- 工具能力必须配合权限、校验和审计。

## 下一步读什么

下一篇读 [Code Interpreter：让 AI 用代码验证自己的想法](./08-code-interpreter-and-sandbox.md)。有些任务不是调一个 API，而是需要临时写代码、跑代码、看结果。
