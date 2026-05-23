# Skills：把一次成功经验变成可复用能力

> 这篇讲 Skills 为什么不是工具本身，而是一套可复用的做事方法。

![Skills 将 Playbook Template 和 Tools 打包成可复用方法](./assets/images/14-skills.png)

_图：Skill 更像一套可复用做事方法，里面可以包含流程、模板、示例和工具。_

## 先说一个真实问题

你让 AI 做一次代码审查，效果很好。它知道先看安全和正确性，再看性能，最后才看风格。下次你还希望它这么做。

如果每次都重新写一大段 Prompt，很麻烦，也容易漏。你需要把这套方法沉淀下来，让 AI 在合适任务里自动加载。这就是 Skills 的价值。

## 你可以先这样理解

Skill 像老司机整理的操作手册。

Tool 是“能做什么动作”，比如查数据库、打开浏览器、执行命令。Skill 是“遇到这类任务该怎么做”，比如调试 bug、总结访谈、生成报告、审查代码。

## 核心名词慢慢看

Skill 或 Skills 是可复用能力包。Skill Library 是技能库，Skill Registry 是技能注册表。Skill Loading 是把技能加载进当前上下文，Skill Invocation 是触发技能。

Playbook、Runbook、Recipe 都强调步骤化经验：遇到什么情况，按什么顺序做。Template 是可复用模板。Tool Bundle 是技能可能依赖的一组工具。Agent Skill 是面向 Agent 的技能包。

Procedural Memory 是过程记忆，保存“怎么做”的经验。它和 Skills 很接近，但 Skills 更像被打包、命名、可分发的能力。

## 一个具体场景

一个“生成客户访谈总结”的 Skill 可以规定：先提取用户背景，再总结 Jobs-to-be-Done，再列满意和不满意信号，最后生成行动项。它可能还带有模板、示例和检查清单。

模型不是每次重新发明方法，而是复用这套流程。

## 和其他概念的关系

Skills 和 [Memory](./10-memory.md) 都涉及经验沉淀。Memory 更偏保存事实和历史，Skills 更偏封装方法。Skills 可以调用 [Tool Calling](./07-tool-calling-and-function-calling.md) 或 [MCP](./13-mcp.md) 工具，也可以嵌入 [Workflow](./11-workflow.md)。

## 常见误区

### 误区一：Skill 就是 Tool

Tool 是动作能力，Skill 是做事方法。一个 Skill 可能会用多个 Tool。

### 误区二：Skill 越大越好

太大的 Skill 会模糊触发边界。好的 Skill 应该解决一类清楚任务。

### 误区三：Skill 可以替代评估

不能。技能封装了经验，但仍然要用 Evaluation 判断效果。

## 代表形态

Claude Skills、Hermes Agent Skills、Cursor Rules、Windsurf Rules、Cline Rules、GitHub Copilot Custom Instructions、Devin Playbooks、LangChain Toolkits、Semantic Kernel Plugins、Dify Plugins 或 Workflows 都体现了类似思路。

## 如果只记住三点

- Skills 是可复用方法，不是单个工具。
- 它适合沉淀流程、模板、检查清单和领域经验。
- Skill、Tool、Workflow、Memory 经常一起出现，但职责不同。

## 下一步读什么

下一篇读 [Computer Use：让 AI 操作真实软件界面](./15-computer-use.md)。当工具没有 API，或者系统只能通过界面使用时，AI 需要另一种行动方式。
