# Structured Output：让大模型按表格办事

> 这篇讲的是怎样让模型从“会写一段话”变成“能稳定返回业务系统能用的数据”。

![Structured Output 将自然语言转成可校验数据](./assets/images/02-structured-output.png)

_图：结构化输出的关键，是让模型结果经过 Schema、Parser 和校验后再进入系统。_

## 先说一个真实问题

你让模型从简历里提取姓名、工作年限和技能。它第一次返回 JSON，第二次多写一句“以下是结果”，第三次字段名变成中文，第四次少了一个数组括号。

对人来说，这些差异都能看懂；对程序来说，这就是事故。业务系统需要字段、类型和校验，不需要一段看起来差不多的自然语言。

## 你可以先这样理解

Structured Output 像让对方按表格填信息。

你不再只说“帮我总结一下”，而是明确要求：姓名放在 `name`，技能放在 `skills` 数组，工作年限必须是数字，置信度必须在 0 到 1 之间。

## 核心名词慢慢看

Structured Output 是结构化输出。它的目标是让模型返回稳定的数据结构，比如 JSON、字段表、分类标签或数组。

JSON Mode 是让模型尽量只输出合法 JSON。JSON Schema 更进一步，它定义字段名、类型、是否必填、枚举值和嵌套结构。Function Schema 与 Tool Calling 联系很紧，它描述一个函数或工具需要哪些参数。

Pydantic 常出现在 Python 项目里，用来定义数据模型并做校验。Output Parser 是把模型输出解析成程序对象的组件。Schema Validation 则负责检查输出是否满足结构要求。

Type-safe Output 强调类型安全。比如价格必须是数字，日期必须是日期，状态只能是 `pending`、`approved` 或 `rejected`。Constrained Decoding 和 Regex-constrained Generation 更偏生成阶段的约束：让模型在生成时就被限制在某些格式或正则范围内。

## 一个具体场景

假设你在做客服工单自动分流。模型需要返回：

```json
{
  "category": "refund",
  "priority": "high",
  "summary": "用户申请订单退款",
  "need_human": true
}
```

如果模型多写一段解释，工单系统可能解析失败。如果 `priority` 写成“比较急”，后面的 SLA 规则也无法执行。Structured Output 的价值就在这里：它让 AI 结果可以进入流程、数据库和 API。

## 和其他概念的关系

Structured Output 是 [Tool Calling](./07-tool-calling-and-function-calling.md) 的基础，因为工具调用本质上也要生成稳定参数。它也常和 [Workflow](./11-workflow.md) 搭配，让 AI 节点输出的数据能被后续节点使用。

## 常见误区

### 误区一：只要提示词写“请返回 JSON”就够了

这只能提高概率，不能保证稳定。上线系统需要 schema、解析、校验、重试和错误处理。

### 误区二：结构化输出只适合开发者

产品经理也需要理解它。很多 AI 功能能不能接入业务系统，关键就在输出是不是可消费。

### 误区三：字段越多越专业

字段越多，模型越容易漏填或乱填。先定义真正会被系统使用的字段，再逐步扩展。

### 误区四：校验失败就是模型不行

很多时候是 schema 设计过复杂、示例不足，或者输入本身缺信息。校验失败应该进入重试、降级或人工确认。

## 代表产品或框架

OpenAI、Claude、Gemini 都提供结构化输出或函数参数生成能力。Pydantic、Zod、LangChain Output Parser、Vercel AI SDK 和 Instructor 常用于工程化落地。

## 如果只记住三点

- 自然语言适合人读，结构化输出适合系统用。
- JSON Schema、Pydantic 和校验逻辑比一句“返回 JSON”可靠。
- AI 输出一旦进入业务流程，就必须考虑解析失败和类型错误。

## 下一步读什么

下一篇读 [Embedding：把文字变成可以搜索的坐标](./03-embedding.md)。当你不只想规范输出，还想让 AI 找到资料时，就进入了知识层。
