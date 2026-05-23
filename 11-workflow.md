# Workflow：为什么上线应用更需要流程感

> 这篇讲 Workflow 和 Agent 的区别，以及为什么商业落地经常先需要可控流程。

![Workflow 用稳定节点组织 AI 业务流程](./assets/images/11-workflow.png)

_图：Workflow 把 AI 节点放进可控流程里，让审批、重试、回退和审计都有明确位置。_

## 先说一个真实问题

你要做一个合同审查助手：上传合同、抽取条款、识别风险、生成修改建议、交给法务确认、归档审查记录。

这件事不一定需要一个完全自主的 Agent。相反，它更需要步骤清楚、权限明确、失败可重试、结果可审计。这里更适合 Workflow。

## 你可以先这样理解

Workflow 像一条流水线。

每个节点做一件事，节点之间有输入输出。AI 可以在某些节点发挥作用，但流程本身不是完全随模型自由发挥。

## 核心名词慢慢看

Workflow 或 AI Workflow 是把任务拆成多个步骤的流程。DAG 是有向无环图，适合表达“先做 A，再做 B 和 C，最后汇总 D”。Pipeline 更强调线性处理。

Node 是节点，Edge 是连接。State Machine 用状态变化描述流程，比如待处理、处理中、待审批、已完成。Trigger 是触发器，Webhook 是外部事件触发，Scheduler 是定时触发。

Queue 和 Task Queue 用来排队处理任务。Retry 是失败重试，Timeout 是超时控制，Fallback 是失败后的备用方案。Human Approval 是人工审批，Audit Log 是审计记录。

## 一个具体场景

客服工单分流可以这样设计：收到工单 -> AI 分类 -> 高风险工单转人工 -> 普通工单生成回复草稿 -> 人工确认 -> 发送 -> 写入日志。

这个流程里，AI 不是全权负责人，而是流程里的一个或多个节点。这样更容易控制质量，也更容易解释责任。

## 和其他概念的关系

Workflow 和 [Agent](./09-agent.md) 并不是谁更先进。Agent 更适合开放任务，Workflow 更适合稳定业务。复杂系统还会进入 [Orchestration](./12-orchestration.md)，把多个模型、工具和人工节点编排起来。

## 常见误区

### 误区一：Workflow 比 Agent 落后

不是。Workflow 的价值是可控、可审计、可复现。很多上线场景更需要这些特性。

### 误区二：AI Workflow 就是普通流程加一个模型节点

不够。AI 节点输出不稳定，必须考虑校验、重试、人工确认和评估。

### 误区三：流程画出来就等于系统做好了

真正麻烦的是状态管理、异常恢复、权限、日志和长期运维。

## 代表产品或框架

Dify、Coze、n8n、Make、Zapier、Flowise、LangFlow、Gumloop、Retool AI 适合搭建应用和自动化流程。LangGraph、Temporal、Airflow、Prefect 更偏工程化编排和任务调度。

## 如果只记住三点

- Workflow 适合步骤明确、责任清楚、需要审计的场景。
- AI 节点必须配合校验、重试、超时和人工审批。
- 商业落地里，Workflow 和 Agent 经常结合使用。

## 下一步读什么

下一篇读 [Orchestration：把模型、工具和流程组织起来](./12-orchestration.md)。当流程里有多个模型、工具、路由和状态时，就需要编排能力。
