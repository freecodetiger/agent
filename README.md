# AI 应用层学习笔记

这是一套面向普通开发者、产品经理和 AI 创业者的中文专栏笔记。

它不从模型训练、Transformer 或 RLHF 开始，而是从真正做应用时最常遇到的问题开始：怎么写 Prompt，怎么让模型输出稳定结构，怎么接知识库，怎么调用工具，怎么把 Agent 做到可控，最后再看 MCP、Skills、Computer Use、多智能体和 AI OS。

## 这套笔记适合谁

- 想系统理解 AI 应用层地图的初学者。
- 正在做 AI 产品，需要判断技术边界的产品经理。
- 准备开发 RAG、Agent、Workflow 或 AI 助手的工程师。
- 想看懂 AI 应用层趋势，而不是只追新名词的人。

## 为什么要按这个顺序学

AI 应用不是一个孤立技术点。它更像一条逐步变复杂的链路：

> Prompt -> Structured Output -> Embedding -> Vector Database -> RAG -> Re-ranking -> Tool Calling -> Code Interpreter -> Agent -> Memory -> Workflow -> Orchestration -> MCP -> Skills -> Computer Use -> Multi-Agent -> Evaluation -> Observability -> AI OS

前面的概念解决“怎么让模型听懂、说稳、查资料”，后面的概念解决“怎么让模型行动、协作、长期运行、被评估和被治理”。如果顺序反过来，很容易一上来就被 Agent、Multi-Agent、AI OS 这些大词带偏。

## 一张简化的技术地图

| 层次 | 核心问题 | 代表主题 |
|---|---|---|
| 交互层 | 怎么和模型说话 | Prompt、Chatbot、Conversation History |
| 输出层 | 怎么接业务系统 | Structured Output、JSON Schema、Pydantic |
| 知识层 | 怎么找到外部资料 | Embedding、Vector Database、RAG、Re-ranking |
| 行动层 | 怎么让 AI 做事 | Tool Calling、Code Interpreter、Computer Use |
| 任务层 | 怎么推进多步任务 | Agent、Memory、Workflow、Orchestration |
| 接入层 | 怎么标准化连接能力 | MCP、Skills |
| 工程层 | 怎么稳定上线 | Evaluation、Observability |
| 趋势层 | AI 会变成什么入口 | AI OS、Agent OS、Digital Worker |

## 推荐阅读顺序

1. [Prompt 与 Chatbot：AI 应用不是把问题丢给模型这么简单](./01-prompt-and-chatbot.md)
2. [Structured Output：让大模型按表格办事](./02-structured-output.md)
3. [Embedding：把文字变成可以搜索的坐标](./03-embedding.md)
4. [Vector Database：让语义搜索真正跑起来](./04-vector-database.md)
5. [RAG：让大模型从凭记忆回答变成翻资料回答](./05-rag.md)
6. [Re-ranking：搜得多不等于答得好](./06-reranking-and-search-quality.md)
7. [Tool Calling：给大模型一双能做事的手](./07-tool-calling-and-function-calling.md)
8. [Code Interpreter：让 AI 用代码验证自己的想法](./08-code-interpreter-and-sandbox.md)
9. [Agent：当 AI 不再只回答，而是开始推进任务](./09-agent.md)
10. [Memory：让 AI 记住该记的，而不是塞满上下文](./10-memory.md)
11. [Workflow：为什么上线应用更需要流程感](./11-workflow.md)
12. [Orchestration：把模型、工具和流程组织起来](./12-orchestration.md)
13. [MCP：AI 世界为什么需要一个 USB-C 接口](./13-mcp.md)
14. [Skills：把一次成功经验变成可复用能力](./14-skills.md)
15. [Computer Use：让 AI 操作真实软件界面](./15-computer-use.md)
16. [Multi-Agent：不是多开几个 AI 就叫协作](./16-multi-agent.md)
17. [Evaluation：别只看 demo，先判断它有没有变好](./17-evaluation.md)
18. [Observability：上线后要知道 AI 到底做了什么](./18-observability.md)
19. [AI OS：当 AI 从功能变成工作入口](./19-ai-os.md)
20. [从概念到系统：把 AI 应用层拼成一张闭环地图](./20-learning-roadmap-and-architecture.md)

## 如果你只想快速入门

先读 01、02、05、07、09、11、17。它们覆盖了从对话到行动、从知识库到上线评估的主线。

## 如果你是产品经理

优先读 Chatbot、RAG、Tool Calling、Agent、Workflow、MCP、Skills、Evaluation。产品判断的关键不是知道每个算法细节，而是知道它解决什么问题、什么时候值得做、什么时候只是 demo。

## 如果你是开发者

优先读 Structured Output、Embedding、Vector Database、RAG、Re-ranking、Tool Calling、Workflow、Observability。真正落地时，稳定输出、检索质量、错误恢复、成本延迟和日志链路往往比“会不会写一个漂亮 Prompt”更重要。

## 如果你想看行业趋势

优先读 Agent、MCP、Skills、Computer Use、Multi-Agent、AI OS。它们描述的是 AI 从“一个聊天框”走向“一个工作入口”的过程。

## 这些概念之间的关系

Prompt 是所有交互的起点，Structured Output 让输出能接系统，Embedding 和 Vector Database 让知识可以被搜索，RAG 把搜索结果交给模型，Re-ranking 决定哪些资料最值得进入上下文。

Tool Calling 让模型能请求外部动作，Code Interpreter 让它能运行代码，Agent 把这些动作组织成多步循环。Memory 负责长期上下文，Workflow 负责可控流程，Orchestration 负责把多个模型、工具、Agent 和人工节点编排起来。

MCP 解决工具接入标准化，Skills 解决经验复用，Computer Use 解决没有 API 时的界面操作。Multi-Agent 尝试让多个角色协作。Evaluation 和 Observability 负责告诉你系统是不是真的变好、上线后到底发生了什么。AI OS 则是这些能力汇合之后的宏观形态。

## 名词索引

- Prompt：见 [01](./01-prompt-and-chatbot.md)
- System Prompt：见 [01](./01-prompt-and-chatbot.md)
- User Prompt：见 [01](./01-prompt-and-chatbot.md)
- Few-shot Prompting：见 [01](./01-prompt-and-chatbot.md)
- Prompt Template：见 [01](./01-prompt-and-chatbot.md)
- Prompt Engineering：见 [01](./01-prompt-and-chatbot.md)
- Context Window：见 [01](./01-prompt-and-chatbot.md)
- Token：见 [01](./01-prompt-and-chatbot.md)
- Instruction Following：见 [01](./01-prompt-and-chatbot.md)
- Role Prompting：见 [01](./01-prompt-and-chatbot.md)
- Chatbot、AI Assistant、Conversation History、Session、Persona、Multi-turn Conversation、Guardrails、Moderation、Chat UI：见 [01](./01-prompt-and-chatbot.md)
- Structured Output、JSON Mode、JSON Schema、Function Schema、Pydantic、Output Parser、Schema Validation、Type-safe Output、Constrained Decoding、Regex-constrained Generation：见 [02](./02-structured-output.md)
- Embedding、Vector、Vectorization、Semantic Similarity、Cosine Similarity、Dense Vector、Sparse Vector、Embedding Model、Text Embedding、Multimodal Embedding：见 [03](./03-embedding.md)
- Vector Database、Vector Search、ANN Search、HNSW、Index、Top-K Retrieval、Metadata Filter、Hybrid Search、Similarity Search、pgvector：见 [04](./04-vector-database.md)
- RAG、Retrieval-Augmented Generation、Retriever、Generator、Chunking、Chunk Size、Chunk Overlap、Indexing、Query Rewrite、Query Expansion、Context Injection、Grounding、Citation、Hallucination Reduction：见 [05](./05-rag.md)
- Re-ranking、Re-ranker、Cross Encoder、Bi-encoder、Recall、Precision、Top-K、Top-N、Reranking Model、Cohere Rerank、BGE Reranker：见 [06](./06-reranking-and-search-quality.md)
- Tool Calling、Function Calling、Tool Use、Tool Schema、API Calling、Tool Selection、Tool Invocation、Tool Result、Arguments、Planner、Executor：见 [07](./07-tool-calling-and-function-calling.md)
- Code Interpreter、Sandbox、Python Sandbox、E2B、Daytona、Modal、Runtime Environment、File System Access、Execution Result、Notebook Agent：见 [08](./08-code-interpreter-and-sandbox.md)
- Agent、AI Agent、Agentic Workflow、Autonomous Agent、Agent Loop、Planning、Task Decomposition、Reflection、ReAct、Plan-and-Execute、Goal、Observation、Action、Critic、Human-in-the-loop：见 [09](./09-agent.md)
- Memory、Short-term Memory、Long-term Memory、Working Memory、Episodic Memory、Semantic Memory、Procedural Memory、User Profile、Conversation Memory、Vector Memory、Memory Retrieval：见 [10](./10-memory.md)
- Workflow、AI Workflow、DAG、Pipeline、Node、Edge、State Machine、Trigger、Webhook、Scheduler、Queue、Retry、Timeout、Fallback、Human Approval、Audit Log：见 [11](./11-workflow.md)
- Orchestration、Router、Model Router、Tool Router、Agent Router、Supervisor、State Management、Context Management、Task Queue、Event-driven Architecture、Callback、Middleware：见 [12](./12-orchestration.md)
- MCP、Model Context Protocol、MCP Server、MCP Client、MCP Host、Tool、Resource、Prompt、Context、Transport、stdio、HTTP、SSE、JSON-RPC、Tool Discovery、Capability Negotiation：见 [13](./13-mcp.md)
- Skill、Skills、Skill Library、Skill Loading、Skill Invocation、Playbook、Runbook、Recipe、Template、Tool Bundle、Agent Skill、Skill Registry：见 [14](./14-skills.md)
- Computer Use、GUI Agent、Browser Agent、Web Agent、Screen Understanding、Screenshot Parsing、Visual Grounding、UI Automation、Browser Automation、RPA、Accessibility Tree、DOM、Playwright、Selenium：见 [15](./15-computer-use.md)
- Multi-Agent System、Agent Collaboration、Agent Orchestration、Orchestrator、Worker Agent、Specialist Agent、Critic Agent、Reviewer Agent、Debate、Swarm、Shared Memory、Message Passing：见 [16](./16-multi-agent.md)
- Eval、Evaluation、Benchmark、Test Set、Golden Dataset、Regression Test、LLM-as-a-Judge、Human Evaluation、Pairwise Evaluation、Faithfulness、Relevance、Accuracy、Groundedness、Toxicity、Latency、Cost、Success Rate：见 [17](./17-evaluation.md)
- Observability、Tracing、Logging、Monitoring、Token Usage、Cost Tracking、Prompt Trace、Tool Trace、Error Rate、User Feedback、Replay、Debugging：见 [18](./18-observability.md)
- AI OS、Agent OS、AI-native App、Agent Runtime、Context Layer、Memory Layer、Tool Layer、Orchestration Layer、Permission Layer、Personal AI、Enterprise AI、Digital Worker、Copilot、Autopilot：见 [19](./19-ai-os.md)

