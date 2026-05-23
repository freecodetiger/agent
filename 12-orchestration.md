# Orchestration：把模型、工具和流程组织起来

> 这篇讲编排解决什么问题，以及 Router、Supervisor、State Management 为什么重要。

![Orchestration 调度模型工具队列和状态](./assets/images/12-orchestration.png)

_图：编排层像调度中心，负责让模型、工具、队列、状态和监督者按规则协同。_

## 先说一个真实问题

一个 AI 办公助手可能同时需要：用便宜模型做分类，用强模型写报告，用工具查数据库，用浏览器搜网页，遇到高风险内容转人工。

如果这些能力都散落在代码里，系统很快会变成一团判断语句。你需要一层负责组织它们：什么时候用哪个模型、调用哪个工具、状态怎么传、失败怎么恢复。

这就是 Orchestration。

## 你可以先这样理解

Orchestration 像调度中心。

它不一定亲自完成每个任务，但它决定任务流向哪里、谁来处理、处理结果怎么接回来、出了问题走哪条备用路径。

## 核心名词慢慢看

Orchestration 是编排。Router 是路由器，用来选择路径。Model Router 选择模型，Tool Router 选择工具，Agent Router 选择哪个 Agent 处理任务。

Supervisor 是监督者，负责分配任务、检查结果或协调多个执行单元。State Management 是状态管理，记录任务当前阶段、上下文和中间结果。Context Management 是上下文管理，决定给模型看什么、不看什么。

Task Queue 负责排队执行。Event-driven Architecture 是事件驱动架构，适合“某事发生后触发下一步”。Callback 是回调，Middleware 是中间件，用于统一处理日志、鉴权、限流和错误。

## 一个具体场景

用户上传一份财务报表。系统先用 Router 判断任务类型，再让代码执行环境读取表格，让强模型生成解读，让审计规则检查风险，最后由 Supervisor 判断是否需要人工复核。

这不是单个 Prompt 能解决的问题，而是多组件协作。

## 和其他概念的关系

Orchestration 通常站在 [Workflow](./11-workflow.md) 和 [Agent](./09-agent.md) 之上，也会调度 [Tool Calling](./07-tool-calling-and-function-calling.md)、[MCP](./13-mcp.md) 工具和 [Computer Use](./15-computer-use.md) 能力。

## 常见误区

### 误区一：编排就是把节点连起来

连线只是表面。真正重要的是状态、错误恢复、权限、上下文和观测。

### 误区二：所有请求都用最强模型最省心

成本和延迟会失控。Model Router 的意义就是把不同任务交给合适模型。

### 误区三：Supervisor 一定是另一个大模型

不一定。Supervisor 可以是规则、代码、人工审核，也可以是模型。

## 代表产品或框架

LangGraph、Semantic Kernel、OpenAI Agents SDK、AutoGen、CrewAI、LlamaIndex Workflows、Haystack Pipelines、Dify、n8n 都提供不同层次的编排能力。

## 如果只记住三点

- Orchestration 负责组织模型、工具、Agent、流程和人工节点。
- Router、Supervisor、State Management 是常见核心部件。
- 没有编排，复杂 AI 应用很容易变成难维护的脚本堆。

## 下一步读什么

下一篇读 [MCP：AI 世界为什么需要一个 USB-C 接口](./13-mcp.md)。编排要调用工具，工具接入如果每家都重写，就会非常低效。
