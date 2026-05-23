# Code Interpreter：让 AI 用代码验证自己的想法

> 这篇讲为什么 AI 需要能执行代码，以及 Sandbox 为什么是安全边界。

![Code Interpreter 在 Sandbox 中运行代码并返回结果](./assets/images/08-code-interpreter.png)

_图：Code Interpreter 的价值在于执行和验证，Sandbox 则把执行风险隔离起来。_

## 先说一个真实问题

用户上传了一份 Excel，让 AI 分析销售趋势、找异常、画图并输出结论。

如果模型只靠读文件名和猜测，它很容易说得像真的。更可靠的方式是让它实际读取表格、运行 Python、计算结果、生成图表，再基于执行结果解释。

这就是 Code Interpreter 的价值。

## 你可以先这样理解

Code Interpreter 像给模型配了一个临时实验台。

模型可以写一小段代码，把数据跑一遍，看结果对不对，再继续下一步。Sandbox 则像实验室的隔离门，防止代码随便访问外部系统或破坏环境。

## 核心名词慢慢看

Code Interpreter 是让模型生成并执行代码的能力。Python Sandbox 是常见形态，因为 Python 适合数据分析、文件处理和快速验证。

Sandbox 是隔离执行环境。它限制文件系统、网络、权限、运行时间和资源消耗。E2B、Daytona、Modal 都提供不同形态的云端运行环境。Runtime Environment 是代码运行所需的语言、依赖和资源。

File System Access 指沙箱是否能读写文件。Execution Result 是代码执行后的输出、错误、图表或文件。Notebook Agent 更像能持续在 notebook 环境里分析、运行和解释结果的智能体。

## 一个具体场景

数据分析助手收到一份 CSV。它先读取字段，发现日期格式混乱；再写代码清洗；然后计算每月营收；接着画折线图；最后解释 3 月异常增长来自某个渠道。

这类任务只靠自然语言不可靠，必须让模型有执行和验证的机会。

## 和其他概念的关系

Code Interpreter 可以看作一种特殊 [Tool Calling](./07-tool-calling-and-function-calling.md)：工具不是固定 API，而是一个可运行代码的环境。它也常出现在 [Agent](./09-agent.md) 中，用于验证、调试和文件处理。

## 常见误区

### 误区一：能执行代码就一定安全

恰好相反，能执行代码才更需要 Sandbox。文件、网络、密钥和资源都要限制。

### 误区二：Code Interpreter 只适合写代码

它更常见的价值是数据分析、表格处理、图表生成、文件转换和结果验证。

### 误区三：模型跑出结果就一定正确

代码可能写错，数据可能脏，统计口径可能不对。关键步骤仍然需要检查。

## 代表产品或工具

ChatGPT Advanced Data Analysis、E2B、Daytona、Modal、Replit 等都提供了不同层次的代码运行能力。企业使用时，隔离、审计和依赖管理比 demo 更重要。

## 如果只记住三点

- Code Interpreter 让 AI 能用代码验证，而不是只靠语言猜。
- Sandbox 是安全底座，不是可有可无的包装。
- 数据分析、文件处理和自动调试是最典型场景。

## 下一步读什么

下一篇读 [Agent：当 AI 不再只回答，而是开始推进任务](./09-agent.md)。当工具调用和执行结果被组织成多步循环时，就接近 Agent 了。
