如果你关注的是 **AI 应用层**，我建议不要从模型训练、Transformer、RLHF 这些底层开始，而是按下面这条线学习：

> **Prompt → Chatbot → RAG → Tool Calling → Agent → Workflow → MCP → Skills → Computer Use → Multi-Agent → AI OS**

下面是我推荐的学习顺序，每一项都值得单独了解。

---

# 1. Prompt / 提示词

这是 AI 应用层最基础的入口。

你需要先理解：如何把用户意图转化成模型能执行的指令。

### 重点名词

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

### 为什么先学它

因为后面所有 AI 应用，本质上都离不开：

> 给模型什么上下文、什么指令、什么约束、什么输出格式。

---

# 2. Chatbot / 对话式 AI

第二步看 Chatbot，因为它是最早大规模落地的应用形态。

### 重点名词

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

### 代表产品

- ChatGPT
- Claude
- Gemini
- Kimi
- 豆包
- 通义千问
- 文心一言

### 你要理解的问题

一个 Chatbot 不只是调用模型，它通常还需要：

- 用户管理
- 对话历史
- 上下文拼接
- 安全过滤
- 输出格式控制
- 计费与限流

---

# 3. Structured Output / 结构化输出

这是很多人容易跳过，但应用开发中特别重要的一层。

AI 如果只会输出自然语言，很难接入业务系统。  
所以你需要让 AI 输出稳定的 JSON、表格、字段、分类结果。

### 重点名词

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

### 为什么重要

比如你要让 AI 帮你：

- 提取简历信息
- 分类客服工单
- 生成数据库记录
- 返回商品字段
- 调用 API

你就不能只要一段自然语言，而是要结构化结果。

---

# 4. Embedding / 向量化

进入 RAG 之前，先理解 Embedding。

Embedding 是把文本、图片、代码等内容转成向量，用来做语义搜索。

### 重点名词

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

### 代表应用

- 语义搜索
- 相似文档推荐
- 知识库问答
- 去重
- 聚类
- 推荐系统

---

# 5. Vector Database / 向量数据库

理解了 Embedding，再看向量数据库。

它是 AI 应用连接知识库的核心基础设施之一。

### 重点名词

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

### 代表产品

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

# 6. RAG / 检索增强生成

这是 AI 应用层最值得重点学习的技术之一。

RAG 的核心是：

> 先检索资料，再让模型基于资料回答。

### 重点名词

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
- Re-ranking
- Hybrid Search
- Context Injection
- Grounding
- Citation
- Hallucination Reduction

### 代表框架 / 产品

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

### 为什么重要

RAG 是企业 AI 应用的基本盘。  
绝大多数“基于公司文档问答”“AI 知识库”“智能客服”“合同问答”都离不开它。

---

# 7. Re-ranking / 重排序

RAG 里特别值得单独拎出来学。

很多 RAG 效果差，不是模型不行，而是检索出来的内容质量不行。  
Re-ranking 用来提升召回内容的相关性。

### 重点名词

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

### 为什么重要

基础 RAG 是：

> 搜索 → 塞给模型 → 回答

更好的 RAG 是：

> 搜索更多候选 → 重排序 → 只把最相关内容给模型。

---

# 8. Tool Calling / Function Calling

这是从“回答型 AI”走向“行动型 AI”的关键。

Tool Calling 让模型可以调用外部函数或 API。

### 重点名词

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

### 代表能力

AI 可以：

- 查天气
- 查数据库
- 发邮件
- 创建日历
- 调用 CRM
- 搜索网页
- 执行代码
- 下订单
- 生成图片

### 代表产品 / 框架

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

# 9. Code Interpreter / Sandbox

这也是应用层很重要的一类能力。

它让 AI 不只是“想”，而是能运行代码验证结果。

### 重点名词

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

### 代表产品

- ChatGPT Code Interpreter / Advanced Data Analysis
- Claude Artifacts + code execution 类能力
- E2B
- Replit
- Modal
- Daytona

### 典型应用

- 数据分析
- 表格处理
- 生成图表
- 文件转换
- 代码运行
- 自动调试
- 批量处理

---

# 10. Agent / 智能体

理解 Tool Calling 后，再看 Agent 会更自然。

Agent 的本质是：

> AI 围绕目标，自主规划、多步执行、调用工具、观察结果、继续下一步。

### 重点名词

- Agent
- AI Agent
- Agentic Workflow
- Autonomous Agent
- Agent Loop
- Planning
- Task Decomposition
- Reflection
- Memory
- ReAct
- Plan-and-Execute
- Goal
- Observation
- Action
- Critic
- Human-in-the-loop

### 代表产品 / 框架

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

### 你要重点理解

Agent 不等于简单聊天机器人。

它通常包含：

- 目标理解
- 任务拆解
- 工具选择
- 执行循环
- 状态管理
- 错误恢复
- 结果验证

---

# 11. Memory / 记忆

Agent 应用里，Memory 非常关键。

### 重点名词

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

### 应用场景

- 记住用户偏好
- 记住项目背景
- 记住历史任务
- 记住工作流经验
- 个性化推荐
- 长周期任务执行

### 注意

Memory 不等于把所有聊天记录塞进上下文。  
更好的做法是：

> 摘要、结构化、检索、按需注入。

---

# 12. Workflow / 工作流

学完 Agent 后，建议立刻看 Workflow。

因为实际商业应用里，很多场景不需要完全自主的 Agent，而需要更稳定、可控的 Workflow。

### 重点名词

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

### 代表产品 / 框架

- Dify
- Coze / 扣子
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

### 关键区别

Agent 更像：

> 给一个目标，让 AI 自己想办法。

Workflow 更像：

> 预先定义步骤，让 AI 在某些节点发挥作用。

商业落地里，两者经常结合。

---

# 13. Orchestration / 编排

这是把多个模型、工具、Agent、工作流组织起来的能力。

### 重点名词

- Orchestration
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

### 代表框架

- LangGraph
- Semantic Kernel
- OpenAI Agents SDK
- AutoGen
- CrewAI
- LlamaIndex Workflows
- Haystack Pipelines
- Dify
- n8n

---

# 14. MCP / Model Context Protocol

MCP 是近几年非常值得关注的应用层协议。

它解决的问题是：

> AI 如何标准化连接工具、数据源和外部系统。

### 重点名词

- MCP
- Model Context Protocol
- MCP Server
- MCP Client
- MCP Host
- Tool
- Resource
- Prompt
- Transport
- stdio
- HTTP
- SSE
- JSON-RPC
- Tool Discovery
- Capability Negotiation

### 代表生态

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

### 为什么重要

过去接工具是：

> 每个 AI 产品各写一套插件。

MCP 想做的是：

> 工具接一次，多个 AI 客户端都能用。

---

# 15. Skills / 技能

Skills 是应用层很值得关注的新形态。

它解决的问题是：

> 如何把 AI 做某类任务的方法固化下来，变成可复用能力。

### 重点名词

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

### 代表形态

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

### Skills 和 Tools 的区别

Tool 是一个动作能力，比如：

> 查数据库、发邮件、搜索网页。

Skill 是一套做事方法，比如：

> 如何做代码审查、如何生成研究报告、如何创建 PR、如何调试线上问题。

---

# 16. Computer Use / 电脑操作

这是 AI 应用层非常重要的趋势。

它让 AI 不只是调 API，而是可以像人一样操作软件界面。

### 重点名词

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

### 代表产品 / 框架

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

### 为什么重要

现实里很多系统没有 API，或者 API 很难接。  
Computer Use 让 AI 可以直接操作：

- 浏览器
- 管理后台
- 表单
- Excel
- CRM
- ERP
- 设计工具
- 内部系统

---

# 17. Multi-Agent / 多智能体

这个可以稍微后面再看，不建议太早学。

因为很多 Multi-Agent 概念听起来很酷，但实际落地难度较高。

### 重点名词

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

### 代表框架

- AutoGen
- CrewAI
- LangGraph
- MetaGPT
- CAMEL
- AgentVerse
- OpenAI Swarm
- Microsoft Magentic-One

### 你要理解

Multi-Agent 不是简单地“多开几个 AI”。

真正的问题是：

- 谁分配任务？
- 谁判断结果？
- 共享什么上下文？
- 如何避免互相胡说？
- 如何控制成本？
- 如何验证最终结果？

---

# 18. Evaluation / 评估

如果你做 AI 应用，Evaluation 非常重要。

很多 AI 应用失败，不是因为 demo 不酷，而是因为无法稳定评估效果。

### 重点名词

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

### 代表工具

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

### 为什么重要

AI 应用需要持续迭代：

- 换模型有没有变好？
- 改 Prompt 有没有退化？
- RAG 检索是否准确？
- Agent 成功率是多少？
- 成本和延迟是否可接受？

没有 Eval，就很难工程化。

---

# 19. Observability / 可观测性

AI 应用上线后，必须知道它到底发生了什么。

### 重点名词

- Observability
- Tracing
- Logging
- Monitoring
- Token Usage
- Latency
- Cost Tracking
- Prompt Trace
- Tool Trace
- Error Rate
- User Feedback
- Replay
- Debugging

### 代表工具

- LangSmith
- Langfuse
- Helicone
- Arize Phoenix
- Weights & Biases Weave
- OpenTelemetry
- Honeycomb
- Datadog
- Grafana

---

# 20. AI OS / AI 原生操作层

最后再看 AI OS。

这是一个更宏观的概念，指 AI 成为应用入口、工作流入口和工具调度层。

### 重点名词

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

### 代表产品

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

---

# 推荐学习顺序总表

| 顺序 | 技术 / 名词 | 为什么值得先看 |
|---|---|---|
| 1 | Prompt | 所有 AI 应用的基础 |
| 2 | Chatbot | 最基本的应用形态 |
| 3 | Structured Output | 让 AI 能接业务系统 |
| 4 | Embedding | RAG 和语义搜索基础 |
| 5 | Vector Database | 知识库基础设施 |
| 6 | RAG | 企业 AI 应用核心技术 |
| 7 | Re-ranking | 提升 RAG 效果的关键 |
| 8 | Tool Calling | AI 从回答走向行动 |
| 9 | Code Interpreter / Sandbox | AI 能执行和验证 |
| 10 | Agent | 多步自主执行任务 |
| 11 | Memory | 个性化和长期任务基础 |
| 12 | Workflow | 商业落地更稳定 |
| 13 | Orchestration | 编排模型、工具和流程 |
| 14 | MCP | 标准化连接工具和数据 |
| 15 | Skills | 把能力封装成可复用模块 |
| 16 | Computer Use | 操作真实软件界面 |
| 17 | Multi-Agent | 多智能体协作 |
| 18 | Evaluation | 判断 AI 应用是否真的有效 |
| 19 | Observability | 上线后的调试和监控 |
| 20 | AI OS | AI 应用最终形态之一 |

---

# 如果只挑最值得优先看的 10 个

如果你时间有限，我建议按这个顺序：

1. **Prompt**
2. **Structured Output**
3. **Embedding**
4. **RAG**
5. **Re-ranking**
6. **Tool Calling**
7. **Agent**
8. **Workflow**
9. **MCP**
10. **Evaluation**

这 10 个掌握后，你基本就能看懂大多数 AI 应用层产品、框架和创业方向了。

---

# 如果你的目标是做产品

优先看：

1. Chatbot
2. RAG
3. Tool Calling
4. Agent
5. Workflow
6. MCP
7. Skills
8. Evaluation

---

# 如果你的目标是做开发

优先看：

1. Structured Output
2. Embedding
3. Vector Database
4. RAG
5. Re-ranking
6. Tool Calling
7. Agent
8. Workflow
9. Observability
10. Evaluation

---

# 如果你的目标是看懂行业趋势

优先看：

1. RAG
2. Tool Calling
3. Agent
4. Workflow
5. MCP
6. Skills
7. Computer Use
8. Multi-Agent
9. AI OS

---

我最推荐你的主线是：

> **Prompt → Structured Output → Embedding → RAG → Tool Calling → Agent → Workflow → MCP → Skills → Computer Use → Evaluation**

这条线基本就是当前 AI 应用层从入门到前沿的核心路径。
