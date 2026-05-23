# Observability：上线后要知道 AI 到底做了什么

> 这篇讲 AI 应用上线后为什么必须记录调用链、成本、工具结果和用户反馈。

![Observability 追踪 Prompt Tool Cost Latency 和 Replay](./assets/images/18-observability.png)

_图：可观测性把一次 AI 请求拆成可追踪链路，方便定位错误、成本和延迟。_

## 先说一个真实问题

用户投诉：“AI 给了错误答案，还发错了邮件。”

你去查日志，只看到一次接口调用成功。模型看了哪些 Prompt？检索到了哪些文档？调用了哪个工具？工具返回了什么？为什么决定发邮件？没有记录，就只能猜。

这就是 Observability 的问题。

## 你可以先这样理解

Observability 像给系统装监控摄像头和行车记录仪。

不是为了事后甩锅，而是为了知道复杂链路里每一步发生了什么，哪里慢、哪里贵、哪里错。

## 核心名词慢慢看

Observability 是可观测性。Tracing 是追踪一次请求经过的完整链路。Logging 是日志，Monitoring 是监控。

Token Usage 记录输入输出 token。Cost Tracking 记录花费。Prompt Trace 记录模型看到的提示词和上下文。Tool Trace 记录工具调用、参数和结果。

Error Rate 是错误率，Latency 是延迟，User Feedback 是用户反馈，Replay 是复放历史请求，Debugging 是基于这些记录定位问题。

## 一个具体场景

一个 Agent 帮用户自动订会议室。它先读日历，再查会议室，再发邀请。后来用户说时间错了。

可观测性好的系统能看到：模型误读了用户的“下周三”，还是日历工具返回了时区错误，还是发送邀请前缺少人工确认。

## 和其他概念的关系

Observability 是 [Agent](./09-agent.md)、[Workflow](./11-workflow.md)、[Tool Calling](./07-tool-calling-and-function-calling.md) 上线后的底座。它和 [Evaluation](./17-evaluation.md) 配合：评估发现质量问题，观测帮助定位原因。

## 常见误区

### 误区一：有普通后端日志就够了

AI 应用需要额外记录 Prompt、检索结果、工具参数、模型输出和 token 成本。

### 误区二：日志越多越好

不对。敏感数据、用户隐私和密钥必须脱敏或避免记录。

### 误区三：可观测性是上线后再补的

等出问题再补，往往已经没有历史证据。关键链路一开始就要埋点。

## 代表工具

LangSmith、Langfuse、Helicone、Arize Phoenix、Weights & Biases Weave、OpenTelemetry、Honeycomb、Datadog、Grafana 都可用于日志、追踪、监控或成本分析。

## 如果只记住三点

- AI 应用要看完整调用链，不只看接口是否成功。
- Prompt Trace 和 Tool Trace 是定位问题的关键证据。
- 可观测性要兼顾调试价值和隐私安全。

## 下一步读什么

下一篇读 [AI OS：当 AI 从功能变成工作入口](./19-ai-os.md)。当工具、记忆、流程和观测都成熟后，AI 会越来越像一个工作层。
