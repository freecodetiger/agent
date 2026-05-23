# Multi-Agent：不是多开几个 AI 就叫协作

> 这篇讲多智能体的价值、成本和风险，以及为什么很多场景单 Agent 或 Workflow 更合适。

![Multi-Agent 通过编排者共享记忆和角色协作](./assets/images/16-multi-agent.png)

_图：多智能体不是多开几个窗口，而是需要分工、消息传递、共享记忆和结果裁决。_

## 先说一个真实问题

你想让 AI 写一份市场分析报告。一个模型负责调研，一个模型负责写作，一个模型负责审稿，一个模型负责挑错。听起来很合理。

但很快问题来了：谁分配任务？谁判断调研够不够？审稿意见冲突听谁的？多个 Agent 互相引用错误信息怎么办？成本翻倍之后效果是否真的变好？

这就是 Multi-Agent 必须认真设计的原因。

## 你可以先这样理解

Multi-Agent 像一个小团队。

团队不是人越多越好。需要负责人、分工、沟通方式、交付标准和冲突处理。否则只是几个人同时说话。

## 核心名词慢慢看

Multi-Agent System 是多智能体系统。Agent Collaboration 是智能体协作。Agent Orchestration 是对多个智能体的编排。

Orchestrator 或 Supervisor 负责分配任务和汇总结果。Worker Agent 是执行者。Specialist Agent 是专家角色，比如法务、财务、代码审查。Critic Agent 和 Reviewer Agent 负责挑错、评审和改进。

Debate 是让多个 Agent 辩论。Swarm 强调去中心化协作。Shared Memory 是共享记忆，Message Passing 是消息传递。

## 一个具体场景

做一个投研报告系统时，可以让 Research Agent 收集资料，Analyst Agent 建立判断，Writer Agent 写初稿，Reviewer Agent 检查数据来源和逻辑漏洞。

这套结构有价值，但前提是每个 Agent 的职责、输入输出和验收标准都很清楚。否则它们只是在制造更多文本。

## 和其他概念的关系

Multi-Agent 通常建立在 [Agent](./09-agent.md)、[Memory](./10-memory.md) 和 [Orchestration](./12-orchestration.md) 之上。它比单 Agent 更复杂，因此更需要 [Evaluation](./17-evaluation.md) 和 [Observability](./18-observability.md)。

## 常见误区

### 误区一：多智能体就是多开几个聊天窗口

真正的多智能体要有分工、通信、状态共享和结果裁决。

### 误区二：Agent 越多越聪明

Agent 多会增加成本、延迟和错误传播。很多任务一个好 Workflow 更可靠。

### 误区三：让 Agent 互评就能保证正确

如果多个 Agent 基于同样错误资料推理，它们可能一致地错。互评不是事实校验。

## 代表框架

AutoGen、CrewAI、LangGraph、MetaGPT、CAMEL、AgentVerse、OpenAI Swarm、Microsoft Magentic-One 都探索了多智能体协作的不同组织方式。

## 如果只记住三点

- Multi-Agent 的核心是协作机制，不是数量。
- 它适合复杂分工任务，但成本和不确定性更高。
- 很多场景单 Agent 或 Workflow 更简单、更稳。

## 下一步读什么

下一篇读 [Evaluation：别只看 demo，先判断它有没有变好](./17-evaluation.md)。越复杂的系统，越需要严肃评估。
