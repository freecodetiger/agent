# MCP：AI 世界为什么需要一个 USB-C 接口

> 这篇讲 MCP 不是模型，而是一种让 AI 标准化连接工具和数据源的协议。

![MCP 在 AI Host 和外部 Server 之间提供标准连接](./assets/images/13-mcp.png)

_图：MCP 的重点是标准化连接，让工具和资源能被不同 AI Host 复用。_

## 先说一个真实问题

你写了一个 GitHub 工具，希望 Claude 能用、Cursor 能用、VS Code 里的 Agent 也能用。

如果每个 AI 客户端都要写一套插件，工具生态会很碎。开发者重复接入，用户重复授权，客户端重复适配。MCP 想解决的就是这个问题。

## 你可以先这样理解

MCP 常被比作 AI 世界的 USB-C。

不是因为它能解决所有问题，而是因为它试图定义一种标准接口：工具和数据源按统一方式暴露，AI 客户端按统一方式发现和调用。

## 核心名词慢慢看

MCP 是 Model Context Protocol。MCP Server 暴露工具、资源和提示词。MCP Client 负责连接服务器。MCP Host 是承载客户端的应用，比如桌面助手、IDE 或 Agent 平台。

Tool 是可调用动作，Resource 是可读取资料，Prompt 是可复用提示模板，Context 是模型执行任务时需要的上下文。

Transport 是通信方式，常见有 stdio、HTTP、SSE。JSON-RPC 是消息协议形式。Tool Discovery 是发现工具能力，Capability Negotiation 是客户端和服务端协商支持哪些能力。

## 一个具体场景

一个 Postgres MCP Server 可以暴露“查询表结构”“执行只读 SQL”“查看慢查询”等工具。Claude Desktop、Claude Code 或 Cursor 连接后，就能在权限范围内使用这些能力。

开发者不需要为每个客户端重写一套数据库插件。

## 和其他概念的关系

MCP 和 [Tool Calling](./07-tool-calling-and-function-calling.md) 很近，但层次不同。Tool Calling 是模型调用工具的能力，MCP 是工具如何标准化暴露给客户端的协议。它也不同于 [Skills](./14-skills.md)：MCP 更像接口，Skills 更像做事方法。

## 常见误区

### 误区一：MCP 是一个新模型

不是。MCP 是协议，不负责生成文本，也不让模型本身变聪明。

### 误区二：接了 MCP 就万事大吉

还要考虑权限、认证、审计、错误处理和工具设计。协议只是起点。

### 误区三：MCP 和插件完全一样

插件通常绑定某个产品，MCP 更强调跨客户端复用。

## 代表生态

Claude Desktop、Claude Code、Cursor、Windsurf、Cline、Continue、VS Code MCP 都在使用或支持 MCP 生态。常见 Server 包括 GitHub、Filesystem、Postgres、Playwright、Figma、Slack 等。

## 如果只记住三点

- MCP 是连接工具和上下文的协议，不是模型。
- 它的价值在于让工具接入可复用。
- MCP 仍然需要权限、审计和良好的工具边界。

## 下一步读什么

下一篇读 [Skills：把一次成功经验变成可复用能力](./14-skills.md)。MCP 解决“接什么工具”，Skills 更关心“怎么把任务做好”。
