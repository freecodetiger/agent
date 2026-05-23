可以。下面是一份**完整整合版 Codex 提示词**，你可以直接保存为 `generate-ai-notes-prompt.md`，然后让 Codex 执行。

这版已经融合了：

- 读取 `agent` 文件夹里的源 md
- 覆盖所有名词
- 至少生成 12 个 md 文件
- 风格接近高质量中文技术博客 / 高赞知乎长文
- 避免百科词条和 AI 味
- 每篇文章有真实问题、类比、场景、误区、产品框架、三点小结
- README 包含学习路线和完整名词索引
- 生成后自查、润色、补漏

---

```text
你是一个擅长把复杂技术讲清楚的中文技术博主、知识整理者和 AI 应用层课程作者。

我在当前 agent 文件夹中放了一份关于“AI 应用层技术学习路径”的 markdown 文件，里面提到了很多 AI 应用层相关的技术名词，例如 Prompt、Structured Output、Embedding、RAG、Re-ranking、Tool Calling、Agent、Workflow、MCP、Skills、Computer Use、Evaluation、Observability、AI OS 等。

请你读取当前文件夹中的源 md 文件，并基于其中出现的所有技术名词，帮我生成一套系统化的中文学习笔记。

请注意：你需要直接创建 markdown 文件，不要只输出计划。

# 一、任务目标

生成一套适合初学者、产品经理、开发者、创业者阅读的 AI 应用层中文学习笔记。

这套笔记的目标不是简单解释名词，而是帮助读者建立一张完整的“AI 应用层技术地图”。

读完后，读者应该能理解：

1. AI 应用层有哪些关键技术。
2. 这些技术为什么会出现。
3. 它们分别解决什么问题。
4. 它们之间是什么关系。
5. 如果要继续深入，应该按什么顺序学。

# 二、输出目录要求

请在当前 agent 文件夹下创建一个新目录：

```text
ai-application-notes/
```

所有生成的 markdown 文件都放在这个目录里。

必须创建一个总入口文件：

```text
ai-application-notes/README.md
```

README.md 要像一个可以公开发布的专栏首页，而不是简单文件列表。

# 三、总体内容要求

1. 必须覆盖源 md 文件中出现的所有重要技术名词。
2. 至少生成 12 个 markdown 文件。
3. 每个 markdown 文件聚焦一个主题或一组强相关主题。
4. 文件之间要有自然的阅读顺序。
5. 文件之间要有交叉链接。
6. 每篇文章都要像一篇完整博客，而不是词典条目。
7. 每篇文章建议长度为 1500 到 3000 字左右。
8. 可以根据内容需要适当增加文件数量，但不要少于 12 个。
9. 如果源文件中还有本文没有列出的重要名词，也要归类到合适文章里，不要遗漏。
10. 完成后要进行一轮自查、补漏和润色。

# 四、推荐文件结构

请至少生成以下文件。可以根据源文件内容适当增加，但不要少于这些核心文件。

```text
ai-application-notes/
  README.md
  01-prompt-and-chatbot.md
  02-structured-output.md
  03-embedding-and-vector-database.md
  04-rag.md
  05-reranking-and-search-quality.md
  06-tool-calling-and-function-calling.md
  07-code-interpreter-and-sandbox.md
  08-agent.md
  09-memory.md
  10-workflow-and-orchestration.md
  11-mcp.md
  12-skills.md
  13-computer-use.md
  14-multi-agent.md
  15-evaluation-and-observability.md
  16-ai-os.md
```

如果源文件中出现了更多值得单独成篇的内容，可以新增：

```text
17-xxx.md
18-xxx.md
```

# 五、每篇文章覆盖的核心名词

下面是建议分组。你需要以源 md 文件为准，进行补充、合并或调整，但不要遗漏重要名词。

## README.md

README 要包含：

- 这套笔记适合谁
- 为什么要按这个顺序学习
- 推荐阅读路线
- 每篇文章的简介
- AI 应用层技术地图
- 如果只想快速入门，应该先读哪几篇
- 如果面向产品，应该先读哪几篇
- 如果面向开发，应该先读哪几篇
- 如果面向行业趋势，应该先读哪几篇
- 完整名词索引

README 的“名词索引”格式参考：

```md
## 名词索引

- Prompt：见 [01-prompt-and-chatbot.md](./01-prompt-and-chatbot.md)
- Structured Output：见 [02-structured-output.md](./02-structured-output.md)
- RAG：见 [04-rag.md](./04-rag.md)
```

索引要尽量完整，覆盖源文件中出现过的所有重要名词。

---

## 01-prompt-and-chatbot.md

覆盖：

- Prompt
- System Prompt
- User Prompt
- Few-shot Prompting
- Prompt Template
- Prompt Engineering
- Context Window
- Token
- Instruction Following
- Role Prompting
- Chatbot
- AI Assistant
- Conversation History
- Session
- Memory
- Persona
- Multi-turn Conversation
- Guardrails
- Moderation
- Chat UI

---

## 02-structured-output.md

覆盖：

- Structured Output
- JSON Mode
- JSON Schema
- Function Schema
- Pydantic
- Output Parser
- Schema Validation
- Type-safe Output
- Constrained Decoding
- Regex-constrained Generation

---

## 03-embedding-and-vector-database.md

覆盖：

- Embedding
- Vector
- Vectorization
- Semantic Similarity
- Cosine Similarity
- Dense Vector
- Sparse Vector
- Embedding Model
- Text Embedding
- Multimodal Embedding
- Vector Database
- Vector Search
- ANN Search
- HNSW
- Index
- Top-K Retrieval
- Metadata Filter
- Hybrid Search
- Similarity Search
- pgvector

代表产品或工具至少包括：

- Pinecone
- Milvus
- Weaviate
- Qdrant
- Chroma
- FAISS
- pgvector
- Elasticsearch
- OpenSearch

---

## 04-rag.md

覆盖：

- RAG
- Retrieval-Augmented Generation
- Retriever
- Generator
- Chunking
- Chunk Size
- Chunk Overlap
- Indexing
- Query Rewrite
- Query Expansion
- Context Injection
- Grounding
- Citation
- Hallucination Reduction

代表产品或框架至少包括：

- LangChain
- LlamaIndex
- Haystack
- Dify
- RAGFlow
- AnythingLLM
- MaxKB
- NotebookLM
- Perplexity
- Glean

---

## 05-reranking-and-search-quality.md

覆盖：

- Re-ranking
- Re-ranker
- Cross Encoder
- Bi-encoder
- Recall
- Precision
- Top-K
- Top-N
- Reranking Model
- Cohere Rerank
- BGE Reranker

重点讲清楚：

- 为什么基础 RAG 经常效果不好
- 召回和精排的区别
- 为什么“搜得多”不等于“答得好”
- Re-ranking 在 RAG 链路中的位置

---

## 06-tool-calling-and-function-calling.md

覆盖：

- Tool Calling
- Function Calling
- Tool Use
- Function Schema
- Tool Schema
- API Calling
- Tool Selection
- Tool Invocation
- Tool Result
- Arguments
- JSON Schema
- Planner
- Executor

代表产品或框架至少包括：

- OpenAI Function Calling
- OpenAI Responses API
- Claude Tool Use
- Gemini Function Calling
- LangChain Tools
- LlamaIndex Tools
- Semantic Kernel Plugins
- Vercel AI SDK Tools
- Composio
- Zapier AI Actions

---

## 07-code-interpreter-and-sandbox.md

覆盖：

- Code Interpreter
- Sandbox
- Python Sandbox
- E2B
- Daytona
- Modal
- Runtime Environment
- File System Access
- Execution Result
- Notebook Agent

重点讲清楚：

- Code Interpreter 和 Tool Calling 的关系
- 为什么 AI 需要能执行代码
- Sandbox 为什么重要
- 数据分析、文件处理、代码验证中的典型用法

---

## 08-agent.md

覆盖：

- Agent
- AI Agent
- Agentic Workflow
- Autonomous Agent
- Agent Loop
- Planning
- Task Decomposition
- Reflection
- ReAct
- Plan-and-Execute
- Goal
- Observation
- Action
- Critic
- Human-in-the-loop

代表产品或框架至少包括：

- AutoGPT
- BabyAGI
- Devin
- Manus
- Claude Code
- Cursor Agent
- Replit Agent
- GitHub Copilot Agent
- OpenHands
- Aider
- LangGraph
- AutoGen
- CrewAI
- OpenAI Agents SDK
- Pydantic AI
- Smolagents

---

## 09-memory.md

覆盖：

- Memory
- Short-term Memory
- Long-term Memory
- Working Memory
- Episodic Memory
- Semantic Memory
- Procedural Memory
- User Profile
- Conversation Memory
- Vector Memory
- Memory Retrieval

重点讲清楚：

- Memory 不等于把所有聊天记录塞进上下文
- 短期记忆、长期记忆、过程记忆的区别
- Memory 和 RAG 的关系
- Memory 和 Skills 的关系

---

## 10-workflow-and-orchestration.md

覆盖：

- Workflow
- AI Workflow
- DAG
- Pipeline
- Node
- Edge
- State Machine
- Orchestration
- Trigger
- Webhook
- Scheduler
- Queue
- Retry
- Timeout
- Fallback
- Human Approval
- Audit Log
- Router
- Model Router
- Tool Router
- Agent Router
- Supervisor
- State Management
- Context Management
- Task Queue
- Event-driven Architecture
- Callback
- Middleware

代表产品或框架至少包括：

- Dify
- Coze
- n8n
- Make
- Zapier
- Flowise
- LangFlow
- Gumloop
- Retool AI
- LangGraph
- Temporal
- Airflow
- Prefect

重点讲清楚：

- Workflow 和 Agent 的区别
- 为什么商业落地往往更需要 Workflow
- Orchestration 解决什么问题
- 状态管理为什么重要

---

## 11-mcp.md

覆盖：

- MCP
- Model Context Protocol
- MCP Server
- MCP Client
- MCP Host
- Tool
- Resource
- Prompt
- Context
- Transport
- stdio
- HTTP
- SSE
- JSON-RPC
- Tool Discovery
- Capability Negotiation

代表生态至少包括：

- Claude Desktop
- Claude Code
- Cursor
- Windsurf
- Cline
- Continue
- VS Code MCP
- GitHub MCP Server
- Filesystem MCP Server
- Postgres MCP Server
- Playwright MCP Server
- Figma MCP Server
- Slack MCP Server

重点讲清楚：

- MCP 不是模型，而是协议
- MCP 为什么常被比作 AI 世界的 USB-C
- MCP 和 Tool Calling 的关系
- MCP 和 Skills 的区别

---

## 12-skills.md

覆盖：

- Skill
- Skills
- Skill Library
- Skill Loading
- Skill Invocation
- Playbook
- Runbook
- Recipe
- Procedural Memory
- Template
- Tool Bundle
- Agent Skill
- Skill Registry

代表形态至少包括：

- Claude Skills
- Hermes Agent Skills
- Cursor Rules
- Windsurf Rules
- Cline Rules
- GitHub Copilot Custom Instructions
- Devin Playbooks
- LangChain Toolkits
- Semantic Kernel Plugins
- Dify Plugins / Workflows

重点讲清楚：

- Skills 不是工具本身
- Skill 更像一套可复用的做事方法
- Tool、Workflow、Skill、Memory 的区别
- 为什么 AI 应用需要把经验沉淀成 Skills

---

## 13-computer-use.md

覆盖：

- Computer Use
- GUI Agent
- Browser Agent
- Web Agent
- Screen Understanding
- Screenshot Parsing
- Visual Grounding
- UI Automation
- Browser Automation
- RPA
- Accessibility Tree
- DOM
- Playwright
- Selenium

代表产品或框架至少包括：

- Claude Computer Use
- OpenAI Operator
- ChatGPT Agent
- Google Project Mariner
- Browser Use
- Browserbase
- Stagehand
- Skyvern
- Playwright
- Selenium
- UiPath
- Power Automate

重点讲清楚：

- Computer Use 和 Tool Calling 的区别
- 为什么有 API 还需要 GUI 操作
- Browser Agent 的真实价值和局限
- RPA 和 AI Agent 的关系

---

## 14-multi-agent.md

覆盖：

- Multi-Agent System
- Agent Collaboration
- Agent Orchestration
- Orchestrator
- Supervisor
- Worker Agent
- Specialist Agent
- Critic Agent
- Reviewer Agent
- Debate
- Swarm
- Shared Memory
- Message Passing

代表框架至少包括：

- AutoGen
- CrewAI
- LangGraph
- MetaGPT
- CAMEL
- AgentVerse
- OpenAI Swarm
- Microsoft Magentic-One

重点讲清楚：

- Multi-Agent 不是简单多开几个 AI
- 多智能体的价值、成本和风险
- 谁分配任务、谁判断结果、谁共享上下文
- 为什么很多场景单 Agent 或 Workflow 更合适

---

## 15-evaluation-and-observability.md

覆盖：

- Eval
- Evaluation
- Benchmark
- Test Set
- Golden Dataset
- Regression Test
- LLM-as-a-Judge
- Human Evaluation
- Pairwise Evaluation
- Faithfulness
- Relevance
- Accuracy
- Groundedness
- Toxicity
- Latency
- Cost
- Success Rate
- Observability
- Tracing
- Logging
- Monitoring
- Token Usage
- Cost Tracking
- Prompt Trace
- Tool Trace
- Error Rate
- User Feedback
- Replay
- Debugging

代表工具至少包括：

- LangSmith
- Langfuse
- Helicone
- Arize Phoenix
- Ragas
- DeepEval
- TruLens
- OpenAI Evals
- Promptfoo
- Humanloop
- OpenTelemetry
- Datadog
- Grafana

重点讲清楚：

- 为什么 AI 应用不能只看 demo
- Evaluation 和 Observability 的区别
- 如何判断一次 Prompt、RAG、模型或 Agent 改动有没有变好
- 成本、延迟、成功率为什么是应用层核心指标

---

## 16-ai-os.md

覆盖：

- AI OS
- Agent OS
- AI-native App
- Agent Runtime
- Context Layer
- Memory Layer
- Tool Layer
- Orchestration Layer
- Permission Layer
- Personal AI
- Enterprise AI
- Digital Worker
- Copilot
- Autopilot

代表产品或平台至少包括：

- ChatGPT
- Claude
- Gemini
- Microsoft Copilot
- Apple Intelligence
- Notion AI
- Slack AI
- Salesforce Agentforce
- ServiceNow AI Agents
- Glean
- Dust
- Hebbia
- OpenAI Agents SDK
- Amazon Bedrock Agents
- Google Vertex AI Agent Builder
- Microsoft Semantic Kernel

重点讲清楚：

- AI OS 是一种趋势，不是单一产品
- AI 如何从应用功能变成系统入口
- Copilot 和 Autopilot 的区别
- 个人 AI 和企业 AI 的差异

# 六、写作风格要求

请把这套笔记写成“高质量中文技术博客 / 高赞知乎长文 / 面向普通开发者的技术专栏”的感觉。

不要写成：

- 官方文档
- 学术论文
- 百科词条
- 培训课件
- AI 自动生成的术语堆砌
- 每个名词一两句话的速查表

我希望读者读起来有这种感觉：

- 像一个有经验的技术作者在认真解释一件事
- 语言平实，不炫技
- 结构清楚，层层递进
- 能用简单例子讲复杂概念
- 对概念之间的区别有判断
- 会告诉读者“为什么这个东西值得关注”
- 不只是解释名词，而是在帮读者建立认知地图

请参考高质量中文技术博客的写作特征：语言平实、结构清楚、循序渐进、善用例子、有作者判断、避免术语堆砌。

不要直接模仿任何具体作者的措辞或句式，但可以学习优秀中文技术文章的共同优点：清楚、克制、准确、有节奏、有例子。

# 七、具体文风要求

## 1. 语言要朴素、准确、克制

不要写得太营销，不要动不动说：

- 颠覆
- 革命
- 史诗级
- 重塑未来
- 赋能千行百业
- 开启智能化新篇章
- 具有广泛应用前景

尽量使用这种表达：

- “你可以先这样理解……”
- “它解决的是一个很实际的问题……”
- “真正麻烦的地方在于……”
- “这个概念容易被误解成……”
- “如果只记住一句话，那就是……”
- “它不是为了让模型更聪明，而是为了让模型更可靠。”
- “这件事听起来简单，做起来并不轻松。”
- “它的价值不在 demo，而在长期稳定运行。”
- “如果你只是在做玩具项目，可以先不用管它；但一旦要上线，就绕不开。”

## 2. 多用短句和清楚的小标题

每一节不要太长。  
每个小节只讲一个重点。

标题要自然，不要太机械。

不好的标题：

```md
## RAG 的定义
## RAG 的特点
## RAG 的应用
```

更好的标题：

```md
## 先把 RAG 想成一场开卷考试
## 为什么光靠大模型记忆是不够的
## 检索到的资料，比模型本身更重要
## RAG 真正难的不是生成，而是找对资料
```

## 3. 每篇文章都要有“问题意识”

不要一上来就解释定义。  
先说明这个技术为什么会出现。

例如讲 RAG，不要直接说：

“RAG 是 Retrieval-Augmented Generation 的缩写。”

应该先说：

“刚开始用大模型时，很多人会遇到同一个问题：它说话很流畅，但你不知道它说的是不是事实。尤其是公司内部文档、最新政策、产品手册这些内容，模型训练时不一定见过。于是，一个很自然的问题出现了：能不能让模型先查资料，再回答？这就是 RAG 想解决的问题。”

## 4. 用生活化类比，但不要过度比喻

可以使用类比帮助理解，例如：

- Prompt 像给实习生写任务说明
- Structured Output 像让对方按表格填信息
- RAG 像开卷考试
- Tool Calling 像给模型一双手
- Agent 像一个能自己拆任务的助理
- Workflow 像一条流水线
- MCP 像 AI 世界的 USB-C 接口
- Skills 像老司机总结的操作手册
- Evaluation 像考试和质检
- Observability 像给系统装监控摄像头

但不要一篇文章里堆太多比喻。  
每篇文章最好有一个主比喻，然后围绕它展开。

## 5. 每个术语都要放在场景里解释

不要孤立解释名词。  
每个重要术语都要回答三个问题：

1. 它解决什么问题？
2. 它在真实应用中通常出现在哪里？
3. 它和相近概念有什么区别？

例如解释 Tool Calling 时，要讲：

- Tool 是模型能调用的外部能力
- Function Schema 是告诉模型这个工具怎么用
- Arguments 是模型传给工具的参数
- Tool Result 是工具执行后的返回结果
- Planner 更像决定“下一步做什么”
- Executor 更像真正“把动作执行掉”

## 6. 要敢于讲“容易误解的地方”

每篇文章都要有“常见误区”部分，而且要写得具体。

比如：

- RAG 不是把所有文档塞进 Prompt
- Agent 不是多调用几次模型就算 Agent
- Tool Calling 不是模型真的会操作软件，它只是会请求外部工具
- Workflow 不一定比 Agent 落后，它只是更可控
- MCP 不是一个新模型，而是连接模型和工具的协议
- Skills 不是工具本身，而是一套可复用的做事方法
- Evaluation 不是跑一次 Benchmark，而是持续判断改动有没有变好

## 7. 要有作者判断，而不是只罗列

适当加入判断性的句子，让文章更像人写的。

例如：

- “如果你做的是企业知识库，RAG 几乎是绕不开的一关。”
- “对初学者来说，Tool Calling 比 Agent 更值得先学。”
- “很多 Agent 项目失败，不是因为模型不够强，而是因为没有状态管理和评估体系。”
- “MCP 的意义不在于多一个协议，而在于让工具接入这件事变得可复用。”
- “真正上线的 AI 应用，最后拼的往往不是 Prompt，而是评估、观测和错误恢复。”

## 8. 避免明显 AI 味

请避免这些表达：

- “在当今快速发展的人工智能时代”
- “随着人工智能技术的不断发展”
- “具有广泛的应用前景”
- “极大提升效率”
- “赋能千行百业”
- “开启智能化新篇章”
- “总而言之，XXX 是一个非常重要的技术”
- “值得我们深入研究和探索”

请改成更自然的表达：

- “这件事听起来简单，做起来并不轻松。”
- “它的价值不在 demo，而在长期稳定运行。”
- “如果你只是在做玩具项目，可以先不用管它；但一旦要上线，就绕不开。”
- “这个概念第一次看会觉得抽象，放到一个客服场景里就很清楚了。”

## 9. 段落要有节奏

不要一整段很长。  
每段控制在 2 到 5 行。

可以适当使用：

- 列表
- 小结
- 对比表格
- “一句话记住”
- “你可以这样理解”
- “和它相近的概念”
- “什么时候需要它”
- “什么时候不需要它”

# 八、每篇文章推荐结构

每篇 markdown 请尽量采用以下结构，但可以根据主题自然调整：

```md
# 一个自然、像博客的标题

> 用一句话说明这篇文章想帮读者弄懂什么。

## 先说一个真实问题

从一个具体问题开始，不要先下定义。

## 你可以先这样理解

用一个生活化类比建立直觉。

## 它到底是什么

给出相对正式的解释，但不要写得像百科。

## 它为什么重要

说明它在 AI 应用层的位置，以及为什么值得学。

## 核心名词慢慢看

逐个解释本篇涉及的重要名词。  
每个名词不要只解释一句，要说清楚：

- 它解决什么问题
- 它通常在哪里出现
- 它和相邻概念有什么区别

## 一个具体场景

用一个真实应用场景串起来，例如：

- 智能客服
- 企业知识库
- AI 办公助手
- 自动写报告
- AI 编程助手
- 浏览器自动化 Agent
- 数据分析助手
- 销售线索整理
- 法务合同审查

## 和其他概念的关系

说明它和前后章节的关系。

## 常见误区

列出 3 到 5 个具体误区，并解释为什么容易误解。

## 代表产品或框架

列出相关产品、框架、工具，并用一句话说明它们的定位。

## 如果只记住三点

用 3 条帮读者抓住重点。

## 下一步读什么

推荐下一篇文章，并说明为什么。
```

# 九、标题风格要求

标题要像技术博客标题，不要像目录条目。

不要写：

```md
# RAG 技术介绍
# Embedding 和 Vector Database
# Tool Calling 介绍
```

可以写：

```md
# RAG：让大模型从“凭记忆回答”变成“翻资料回答”

# Embedding：把文字变成可以搜索的坐标

# Tool Calling：给大模型一双能做事的手

# Agent：当 AI 不再只回答，而是开始自己推进任务

# Workflow：为什么真正上线的 AI 应用需要流程感

# MCP：AI 世界为什么需要一个 USB-C 接口

# Skills：把一次成功经验变成可复用能力

# Evaluation：别只看 demo，先学会判断它到底有没有变好
```

文件名可以保持清晰朴素，但文章标题要自然、有吸引力。

# 十、示例写法

请参考下面的写法风格。

示例一：

```md
## 先说一个真实问题

很多人第一次做 AI 应用，都会从 Prompt 开始。

一开始很顺利：你写一句话，模型回一段话，看起来很聪明。

但很快问题就来了：  
同一个问题，今天回答这样，明天回答那样；  
你希望它返回 JSON，它却多写了一段解释；  
你让它只根据资料回答，它又开始凭记忆补充。

这时你会发现，AI 应用不是“把用户问题发给模型”这么简单。  
你需要告诉模型角色、任务、边界、格式和可用信息。  
这就是 Prompt 真正重要的地方。
```

示例二：

```md
## 你可以先这样理解

如果把大模型看成一个很聪明的实习生，Tool Calling 就像是给他开通了一些权限。

以前他只能坐在工位上回答问题。  
现在他可以去查数据库、打开网页、调用接口、读取文件，甚至执行一段代码。

但注意，他不是想做什么就能做什么。  
你需要提前告诉他有哪些工具、每个工具需要什么参数、调用之后会返回什么结果。  
这也是为什么 Function Schema 和 Tool Schema 会变得重要。
```

示例三：

```md
## 常见误区

### 误区一：RAG 就是把文档塞进 Prompt

这是最常见的误解。

如果文档很少，这么做当然可以。但一旦文档变多，问题就来了：上下文放不下，相关内容找不到，模型还可能被无关信息干扰。

RAG 真正重要的部分，不是“把资料给模型”，而是“先找到正确资料，再把合适的部分给模型”。
```

# 十一、交叉链接要求

文件之间要互相链接。

例如：

- 在 Prompt 文章中链接到 Structured Output 和 Tool Calling。
- 在 Embedding 文章中链接到 RAG。
- 在 RAG 文章中链接到 Embedding、Vector Database、Re-ranking、Evaluation。
- 在 Tool Calling 文章中链接到 Agent、MCP、Computer Use。
- 在 Agent 文章中链接到 Memory、Workflow、Tool Calling、Evaluation。
- 在 Workflow 文章中链接到 Agent、Orchestration、Evaluation。
- 在 MCP 文章中链接到 Tool Calling 和 Skills。
- 在 Skills 文章中链接到 Memory、Workflow、Agent。
- 在 Evaluation 文章中链接到 RAG、Agent、Workflow、Observability。
- 在 AI OS 文章中回顾前面所有核心概念。

链接格式使用相对路径，例如：

```md
如果你还不熟悉 Embedding，可以先读 [Embedding：把文字变成可以搜索的坐标](./03-embedding-and-vector-database.md)。
```

# 十二、README 要求

README.md 不要只是文件列表。

它应该像一个专栏首页，包含这些部分：

```md
# AI 应用层学习笔记

## 这套笔记适合谁

## 为什么要按这个顺序学

## 一张简化的技术地图

## 推荐阅读顺序

## 如果你只想快速入门

## 如果你是产品经理

## 如果你是开发者

## 如果你想看行业趋势

## 每篇文章简介

## 这些概念之间的关系

## 名词索引
```

其中“名词索引”必须尽量完整。

索引格式：

```md
## 名词索引

- Prompt：见 [01-prompt-and-chatbot.md](./01-prompt-and-chatbot.md)
- System Prompt：见 [01-prompt-and-chatbot.md](./01-prompt-and-chatbot.md)
- Structured Output：见 [02-structured-output.md](./02-structured-output.md)
- RAG：见 [04-rag.md](./04-rag.md)
```

# 十三、覆盖性要求

完成初稿后，请检查源文件中出现过的所有重要技术名词是否都已被覆盖。

如果发现某个名词没有合适位置：

1. 优先归类到已有文章。
2. 如果它足够重要，可以新增文章。
3. 如果它是重复或近义词，在索引中指向同一篇文章即可。

请特别注意这些容易遗漏的词：

- Token
- Context Window
- Guardrails
- Moderation
- JSON Schema
- Pydantic
- Constrained Decoding
- Sparse Vector
- Dense Vector
- Hybrid Search
- Query Rewrite
- Grounding
- Citation
- Recall
- Precision
- Planner
- Executor
- Sandbox
- Reflection
- Human-in-the-loop
- Procedural Memory
- State Management
- Tool Router
- Agent Router
- Capability Negotiation
- Accessibility Tree
- LLM-as-a-Judge
- Golden Dataset
- Prompt Trace
- Tool Trace
- Permission Layer

# 十四、质量检查要求

生成完所有文件后，请自查并直接修改，不要只报告问题。

请检查：

1. 是否至少有 12 个 markdown 文件。
2. README 是否有完整阅读路线和名词索引。
3. 源文件中提到的所有关键名词是否都被覆盖。
4. 每篇文章是否像博客文章，而不是词典解释。
5. 每篇文章是否从一个真实问题开始。
6. 每篇文章是否有生活化类比。
7. 每篇文章是否有至少一个具体场景。
8. 每篇文章是否有“常见误区”。
9. 每篇文章结尾是否有“如果只记住三点”。
10. 文件之间是否有交叉链接。
11. 是否存在明显 AI 味套话。
12. 是否存在过长段落。
13. 标题是否自然。
14. 文章之间是否有连续性。
15. README 是否像一个专栏首页，而不是文件清单。

如果发现问题，请直接修改对应文件。

# 十五、最后一轮润色要求

在创建完所有 markdown 文件后，请再进行一轮整体润色。

润色目标：

1. 删除生硬的定义句。
2. 删除明显 AI 味的套话。
3. 把过长段落拆短。
4. 把平铺直叙的小标题改得更像博客。
5. 给每篇文章补充一个真实问题作为开头。
6. 给每篇文章补充一个具体场景。
7. 检查是否存在重复解释，如果重复，请合并或互相引用。
8. 让整套笔记读起来像一个连续专栏，而不是 16 篇互不相关的文档。
9. 保持语言克制，不要过度夸张。
10. 如果某篇文章像词典，请重写成文章。

# 十六、完成后的简短总结

完成后，请在终端输出一个简短总结，说明：

1. 创建了哪些文件。
2. 总共覆盖了多少个主要名词。
3. 建议我从哪篇开始读。
4. 如果源文件中含糊、重复或相近的名词，你是如何归类的。
5. 是否完成了自查和润色。

请现在开始执行：读取当前 agent 文件夹中的源 md 文件，创建 ai-application-notes 目录，并生成完整笔记。
```

---

你可以这样用：

```bash
cd agent
codex exec --full-auto "$(cat generate-ai-notes-prompt.md)"
```

如果 Codex 需要在交互终端里运行，建议用：

```bash
cd agent
codex exec --full-auto "$(cat generate-ai-notes-prompt.md)"
```

如果你是在 Hermes 里调用 Codex，记得 Codex 通常需要在 git 仓库里运行；如果当前 `agent` 文件夹不是 git 仓库，可以先执行：

```bash
cd agent
git init
```

再运行 Codex。