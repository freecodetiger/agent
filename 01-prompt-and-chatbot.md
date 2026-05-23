# Prompt 与 Chatbot：AI 应用不是把问题丢给模型这么简单

> 这篇先讲清楚 AI 应用最底层的交互方式：你到底在给模型什么任务、什么上下文和什么边界。

![Prompt 与 Chatbot 的结构化对话示意图](./assets/images/01-prompt-and-chatbot.png)

_图：一次看似普通的对话，背后其实包含系统指令、用户问题、上下文和安全边界。_

## 先说一个真实问题

很多人第一次做 AI 应用，都会从一个聊天框开始。

一开始很顺利：用户问一句，模型答一段，看起来已经像产品了。但很快问题就来了：同一个问题今天回答这样，明天回答那样；你让它返回 JSON，它多写一段解释；你让它只根据资料回答，它又凭记忆补充。

这时你会发现，AI 应用不是“把用户问题发给模型”这么简单。你需要告诉模型角色、任务、边界、上下文、输出格式和安全规则。这就是 Prompt 和 Chatbot 真正重要的地方。

## 你可以先这样理解

Prompt 像给一位聪明但不了解你业务的实习生写任务说明。

说明写得模糊，他会自己猜；背景给得太少，他会补脑；限制没有写清楚，他可能做过头。Chatbot 则像一个前台窗口，它不只是转述用户问题，还要管理历史对话、用户状态、安全过滤和界面体验。

## 核心名词慢慢看

Prompt 是发给模型的指令和上下文。System Prompt 更像长期规则，告诉模型身份、边界和优先级；User Prompt 是用户这一次真正提出的问题。

Few-shot Prompting 是给几个示例，让模型模仿你的格式和判断标准。Prompt Template 是把常用提示词做成模板，把用户输入、资料、变量填进去。Prompt Engineering 不是玄学调咒语，而是把任务、约束和格式表达清楚。

Context Window 是模型一次能看到的上下文容量，Token 是模型处理文本的基本单位。上下文窗口越大，不代表越应该什么都塞进去；无关信息多了，模型反而更容易分心。

Instruction Following 指模型遵守指令的能力。Role Prompting 是让模型扮演某类角色，比如客服、法务助理、代码审查员。Persona 更偏产品体验，决定这个助手说话像谁、语气如何。

Chatbot、AI Assistant、Conversation History、Session 和 Multi-turn Conversation 放在一起看更清楚。Chatbot 是应用形态，AI Assistant 更强调任务帮助；Conversation History 是历史消息，Session 是一次会话范围，多轮对话则要求系统知道前文。

Guardrails 和 Moderation 是安全边界。前者约束模型能做什么、不能做什么，后者通常处理违规、敏感或有害内容。Chat UI 看似只是界面，实际上会影响用户如何表达问题、如何查看引用、如何纠错。

## 一个具体场景

做一个售后客服机器人时，System Prompt 要规定它只能回答售后政策，不能承诺退款；User Prompt 是用户当前问题；Conversation History 让它知道用户前面已经提供过订单号；Guardrails 防止它编造政策；Chat UI 则要让用户看到“转人工”和“查看来源”。

真正的难点不是让模型“会聊天”，而是让它在业务边界里稳定聊天。

## 和其他概念的关系

Prompt 是后面所有章节的地基。要让模型输出 JSON，需要读 [Structured Output](./02-structured-output.md)。要让模型根据资料回答，需要读 [RAG](./05-rag.md)。要让模型调用外部能力，需要读 [Tool Calling](./07-tool-calling-and-function-calling.md)。

## 常见误区

### 误区一：Prompt 写得越长越好

长不等于清楚。好的 Prompt 是把任务、边界和格式说准，而不是堆一堆口号。

### 误区二：Chatbot 就是模型接口加聊天 UI

真实 Chatbot 还需要会话管理、权限、审计、安全过滤、成本控制和错误兜底。

### 误区三：Memory 就是把历史消息全塞回去

这会浪费上下文，也会引入噪声。更好的做法是摘要、结构化、检索和按需注入。后面会在 [Memory](./10-memory.md) 里展开。

## 代表产品或框架

ChatGPT、Claude、Gemini、Kimi、豆包、通义千问和文心一言都是典型对话式 AI 产品。它们的差异不只在模型，也在会话体验、工具能力、记忆策略和安全边界。

## 如果只记住三点

- Prompt 是任务说明，不是神秘咒语。
- Chatbot 是一套对话系统，不只是一次模型调用。
- 上下文、历史、安全和输出格式，决定它能不能成为产品。

## 下一步读什么

下一篇读 [Structured Output：让大模型按表格办事](./02-structured-output.md)。当你希望 AI 不只是聊天，而是把结果交给业务系统时，它就会变得非常关键。
